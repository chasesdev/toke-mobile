package expo.modules.toketunnel

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.Promise
import expo.modules.kotlin.records.Field
import expo.modules.kotlin.records.Record
import org.webrtc.*
import kotlinx.coroutines.*
import java.util.*

// Android implementation of Toke Tunnel using WebRTC
class TokeTunnelModule : Module() {
  private val connections = mutableMapOf<String, TunnelConnection>()
  private val peerConnections = mutableMapOf<String, PeerConnection>()
  private val peerConnectionFactory: PeerConnectionFactory by lazy {
    initializePeerConnectionFactory()
  }

  override fun definition() = ModuleDefinition {
    Name("TokeTunnel")

    // Events that can be sent to JavaScript
    Events("tunnelConnectionChanged", "tunnelStatusChanged", "tunnelMessageReceived")

    // Async function to connect to tunnel
    AsyncFunction("connectToTunnel") { config: TunnelConfigRecord, promise: Promise ->
      GlobalScope.launch {
        try {
          val connection = connectToTunnel(config)
          promise.resolve(connection.toRecord())
        } catch (e: Exception) {
          promise.reject("TUNNEL_CONNECTION_ERROR", e.message, e)
        }
      }
    }

    // Async function to disconnect from tunnel
    AsyncFunction("disconnectFromTunnel") { sessionId: String, promise: Promise ->
      GlobalScope.launch {
        try {
          disconnectFromTunnel(sessionId)
          promise.resolve(null)
        } catch (e: Exception) {
          promise.reject("TUNNEL_DISCONNECT_ERROR", e.message, e)
        }
      }
    }

    // Function to get active tunnels
    AsyncFunction("getActiveTunnels") { promise: Promise ->
      try {
        val activeTunnels = getActiveTunnels()
        promise.resolve(activeTunnels.map { it.toRecord() })
      } catch (e: Exception) {
        promise.reject("GET_TUNNELS_ERROR", e.message, e)
      }
    }

    // QR code scanning
    AsyncFunction("scanQRCode") { promise: Promise ->
      GlobalScope.launch {
        try {
          val config = scanQRCode()
          promise.resolve(config)
        } catch (e: Exception) {
          promise.reject("QR_SCAN_ERROR", e.message, e)
        }
      }
    }

    // Voice commands
    AsyncFunction("sendVoiceCommand") { audioData: String, promise: Promise ->
      GlobalScope.launch {
        try {
          val result = sendVoiceCommand(audioData)
          promise.resolve(result)
        } catch (e: Exception) {
          promise.reject("VOICE_COMMAND_ERROR", e.message, e)
        }
      }
    }

    // Send message through tunnel
    AsyncFunction("sendMessage") { sessionId: String, message: String, promise: Promise ->
      GlobalScope.launch {
        try {
          val result = sendMessage(sessionId, message)
          promise.resolve(result)
        } catch (e: Exception) {
          promise.reject("SEND_MESSAGE_ERROR", e.message, e)
        }
      }
    }
  }

  // MARK: - Connection Management

  private suspend fun connectToTunnel(config: TunnelConfigRecord): TunnelConnection {
    println("🚀 Connecting to tunnel (Android): ${config.sessionId}")

    // Create RTCConfiguration with STUN servers
    val rtcConfig = PeerConnection.RTCConfiguration(
      listOf(
        PeerConnection.IceServer.builder("stun:stun.l.google.com:19302").createIceServer(),
        PeerConnection.IceServer.builder("stun:stun1.l.google.com:19302").createIceServer()
      )
    )

    // Create peer connection
    val peerConnection = peerConnectionFactory.createPeerConnection(
      rtcConfig,
      object : PeerConnection.Observer {
        override fun onSignalingChange(signalingState: PeerConnection.SignalingState) {}
        override fun onIceConnectionChange(iceConnectionState: PeerConnection.IceConnectionState) {}
        override fun onIceConnectionReceivingChange(receiving: Boolean) {}
        override fun onIceGatheringChange(iceGatheringState: PeerConnection.IceGatheringState) {}
        override fun onIceCandidate(iceCandidate: IceCandidate) {}
        override fun onIceCandidatesRemoved(iceCandidates: Array<IceCandidate>) {}
        override fun onAddStream(mediaStream: MediaStream) {}
        override fun onRemoveStream(mediaStream: MediaStream) {}
        override fun onDataChannel(dataChannel: DataChannel) {}
        override fun onRenegotiationNeeded() {}
      }
    )

    peerConnections[config.sessionId] = peerConnection!!

    // Create tunnel connection
    val connection = TunnelConnection(
      id = config.sessionId,
      sessionId = config.sessionId,
      deviceId = config.deviceId,
      deviceName = config.deviceName,
      localUrl = "http://${config.localHost ?: "localhost"}:${config.localPort ?: 3000}",
      publicUrl = "https://p2p.toke.sh/webrtc/${config.sessionId.take(12)}",
      backend = "webrtc",
      status = "connecting",
      isP2P = true,
      isSecure = true,
      createdAt = Date(),
      lastActivity = Date()
    )

    connections[config.sessionId] = connection

    // Simulate connection process
    GlobalScope.launch {
      delay(2000)
      connection.status = "connected"
      sendEvent("tunnelConnectionChanged", mapOf("connection" to connection.toRecord()))
    }

    return connection
  }

  private fun disconnectFromTunnel(sessionId: String) {
    peerConnections[sessionId]?.let { peerConnection ->
      peerConnection.close()
      peerConnections.remove(sessionId)
    }

    connections[sessionId]?.let { connection ->
      connection.status = "disconnected"
      connections.remove(sessionId)
      sendEvent("tunnelConnectionChanged", mapOf("connection" to connection.toRecord()))
    }
  }

  private fun getActiveTunnels(): List<TunnelConnection> {
    return connections.values.toList()
  }

  // MARK: - QR Code Scanning

  private suspend fun scanQRCode(): TunnelConfigRecord {
    // TODO: Implement QR code scanning using CameraX
    // For now, return a mock configuration
    return TunnelConfigRecord(
      sessionId = "mock-session-${UUID.randomUUID().toString().take(8)}",
      deviceId = "mock-device",
      deviceName = "Mock Desktop",
      localPort = 3000,
      localHost = "localhost",
      enableP2P = true,
      enableE2E = true
    )
  }

  // MARK: - Voice Commands

  private suspend fun sendVoiceCommand(audioData: String): String {
    // TODO: Implement voice command processing
    println("🎤 Processing voice command (Android)")
    return "Voice command processed on Android"
  }

  // MARK: - Messaging

  private suspend fun sendMessage(sessionId: String, message: String): String {
    val connection = connections[sessionId] ?: throw Exception("Connection not found")

    // TODO: Send message through WebRTC data channel
    println("📤 Sending message via tunnel: $message")
    return "Message sent successfully"
  }

  // MARK: - WebRTC Initialization

  private fun initializePeerConnectionFactory(): PeerConnectionFactory {
    val initializationOptions = PeerConnectionFactory.InitializationOptions.builder(appContext.reactContext)
      .createInitializationOptions()
    PeerConnectionFactory.initialize(initializationOptions)

    val options = PeerConnectionFactory.Options()
    return PeerConnectionFactory.builder()
      .setOptions(options)
      .createPeerConnectionFactory()
  }
}

// Data structures for communication with JavaScript

data class TunnelConnection(
  val id: String,
  val sessionId: String,
  val deviceId: String,
  val deviceName: String,
  val localUrl: String,
  val publicUrl: String,
  val backend: String,
  var status: String,
  val isP2P: Boolean,
  val isSecure: Boolean,
  val createdAt: Date,
  val lastActivity: Date
) {
  fun toRecord() = TunnelConnectionRecord(
    id = id,
    sessionId = sessionId,
    deviceId = deviceId,
    deviceName = deviceName,
    localUrl = localUrl,
    publicUrl = publicUrl,
    backend = backend,
    status = status,
    isP2P = isP2P,
    isSecure = isSecure,
    createdAt = createdAt,
    lastActivity = lastActivity
  )
}

class TunnelConfigRecord : Record {
  @Field val sessionId: String = ""
  @Field val deviceId: String = ""
  @Field val deviceName: String = ""
  @Field val localPort: Int? = null
  @Field val localHost: String? = null
  @Field val relayUrl: String? = null
  @Field val enableP2P: Boolean? = null
  @Field val enableE2E: Boolean? = null
  @Field val stunServers: List<String>? = null
  @Field val turnServers: List<String>? = null
  @Field val authToken: String? = null
}

class TunnelConnectionRecord : Record {
  @Field val id: String = ""
  @Field val sessionId: String = ""
  @Field val deviceId: String = ""
  @Field val deviceName: String = ""
  @Field val localUrl: String = ""
  @Field val publicUrl: String = ""
  @Field val backend: String = ""
  @Field val status: String = ""
  @Field val isP2P: Boolean = false
  @Field val isSecure: Boolean = false
  @Field val createdAt: Date = Date()
  @Field val lastActivity: Date = Date()
}