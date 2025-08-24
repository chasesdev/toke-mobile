import ExpoModulesCore
import Network
import WebRTC

// iOS implementation of Toke Tunnel using WebRTC
public class TokeTunnelModule: Module {
  private var connections: [String: TunnelConnection] = [:]
  private var peerConnections: [String: RTCPeerConnection] = [:]
  private let rtcEngine = RTCPeerConnectionFactory()
  
  // Define module name
  public func definition() -> ModuleDefinition {
    Name("TokeTunnel")
    
    // Events that can be sent to JavaScript
    Events("tunnelConnectionChanged", "tunnelStatusChanged", "tunnelMessageReceived")
    
    // Async function to connect to tunnel
    AsyncFunction("connectToTunnel") { (config: TunnelConfigRecord) -> TunnelConnectionRecord in
      return try await self.connectToTunnel(config: config)
    }
    
    // Async function to disconnect from tunnel
    AsyncFunction("disconnectFromTunnel") { (sessionId: String) in
      try await self.disconnectFromTunnel(sessionId: sessionId)
    }
    
    // Function to get active tunnels
    AsyncFunction("getActiveTunnels") { () -> [TunnelConnectionRecord] in
      return self.getActiveTunnels()
    }
    
    // QR code scanning (requires camera permission)
    AsyncFunction("scanQRCode") { () -> TunnelConfigRecord in
      return try await self.scanQRCode()
    }
    
    // Voice commands
    AsyncFunction("sendVoiceCommand") { (audioData: String) -> String in
      return try await self.sendVoiceCommand(audioData: audioData)
    }
    
    // Send message through tunnel
    AsyncFunction("sendMessage") { (sessionId: String, message: String) -> String in
      return try await self.sendMessage(sessionId: sessionId, message: message)
    }
  }
  
  // MARK: - Connection Management
  
  private func connectToTunnel(config: TunnelConfigRecord) async throws -> TunnelConnectionRecord {
    print("🚀 Connecting to tunnel (iOS): \(config.sessionId)")
    
    // Create RTCConfiguration with STUN servers
    let configuration = RTCConfiguration()
    configuration.iceServers = [
      RTCIceServer(urlStrings: ["stun:stun.l.google.com:19302"]),
      RTCIceServer(urlStrings: ["stun:stun1.l.google.com:19302"])
    ]
    
    // Create peer connection
    let peerConnection = rtcEngine.peerConnection(with: configuration, constraints: RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil), delegate: nil)
    
    self.peerConnections[config.sessionId] = peerConnection
    
    // Create tunnel connection record
    let connection = TunnelConnection(
      id: config.sessionId,
      sessionId: config.sessionId,
      deviceId: config.deviceId,
      deviceName: config.deviceName,
      localUrl: "http://\(config.localHost ?? "localhost"):\(config.localPort ?? 3000)",
      publicUrl: "https://p2p.toke.sh/webrtc/\(String(config.sessionId.prefix(12)))",
      backend: "webrtc",
      status: "connecting",
      isP2P: true,
      isSecure: true,
      createdAt: Date(),
      lastActivity: Date()
    )
    
    self.connections[config.sessionId] = connection
    
    // Simulate connection process
    DispatchQueue.main.asyncAfter(deadline: .now() + 2.0) {
      connection.status = "connected"
      self.sendEvent("tunnelConnectionChanged", ["connection": connection.toRecord()])
    }
    
    return connection.toRecord()
  }
  
  private func disconnectFromTunnel(sessionId: String) async throws {
    if let peerConnection = peerConnections[sessionId] {
      peerConnection.close()
      peerConnections.removeValue(forKey: sessionId)
    }
    
    if let connection = connections[sessionId] {
      connection.status = "disconnected"
      connections.removeValue(forKey: sessionId)
      sendEvent("tunnelConnectionChanged", ["connection": connection.toRecord()])
    }
  }
  
  private func getActiveTunnels() -> [TunnelConnectionRecord] {
    return connections.values.map { $0.toRecord() }
  }
  
  // MARK: - QR Code Scanning
  
  private func scanQRCode() async throws -> TunnelConfigRecord {
    // TODO: Implement QR code scanning using AVCaptureSession
    // For now, return a mock configuration
    return TunnelConfigRecord(
      sessionId: "mock-session-\(UUID().uuidString.prefix(8))",
      deviceId: "mock-device",
      deviceName: "Mock Desktop",
      localPort: 3000,
      localHost: "localhost",
      enableP2P: true,
      enableE2E: true
    )
  }
  
  // MARK: - Voice Commands
  
  private func sendVoiceCommand(audioData: String) async throws -> String {
    // TODO: Implement voice command processing
    print("🎤 Processing voice command (iOS)")
    return "Voice command processed on iOS"
  }
  
  // MARK: - Messaging
  
  private func sendMessage(sessionId: String, message: String) async throws -> String {
    guard let connection = connections[sessionId] else {
      throw TunnelError.connectionNotFound
    }
    
    // TODO: Send message through WebRTC data channel
    print("📤 Sending message via tunnel: \(message)")
    return "Message sent successfully"
  }
}

// MARK: - Data Structures

class TunnelConnection {
  var id: String
  var sessionId: String
  var deviceId: String
  var deviceName: String
  var localUrl: String
  var publicUrl: String
  var backend: String
  var status: String
  var isP2P: Bool
  var isSecure: Bool
  var createdAt: Date
  var lastActivity: Date
  
  init(id: String, sessionId: String, deviceId: String, deviceName: String, localUrl: String, publicUrl: String, backend: String, status: String, isP2P: Bool, isSecure: Bool, createdAt: Date, lastActivity: Date) {
    self.id = id
    self.sessionId = sessionId
    self.deviceId = deviceId
    self.deviceName = deviceName
    self.localUrl = localUrl
    self.publicUrl = publicUrl
    self.backend = backend
    self.status = status
    self.isP2P = isP2P
    self.isSecure = isSecure
    self.createdAt = createdAt
    self.lastActivity = lastActivity
  }
  
  func toRecord() -> TunnelConnectionRecord {
    return TunnelConnectionRecord(
      id: id,
      sessionId: sessionId,
      deviceId: deviceId,
      deviceName: deviceName,
      localUrl: localUrl,
      publicUrl: publicUrl,
      backend: backend,
      status: status,
      isP2P: isP2P,
      isSecure: isSecure,
      createdAt: createdAt,
      lastActivity: lastActivity
    )
  }
}

// Records for data exchange with JavaScript
struct TunnelConfigRecord: Record {
  @Field var sessionId: String
  @Field var deviceId: String
  @Field var deviceName: String
  @Field var localPort: Int?
  @Field var localHost: String?
  @Field var relayUrl: String?
  @Field var enableP2P: Bool?
  @Field var enableE2E: Bool?
  @Field var stunServers: [String]?
  @Field var turnServers: [String]?
  @Field var authToken: String?
}

struct TunnelConnectionRecord: Record {
  @Field var id: String
  @Field var sessionId: String
  @Field var deviceId: String
  @Field var deviceName: String
  @Field var localUrl: String
  @Field var publicUrl: String
  @Field var backend: String
  @Field var status: String
  @Field var isP2P: Bool
  @Field var isSecure: Bool
  @Field var createdAt: Date
  @Field var lastActivity: Date
}

enum TunnelError: Error {
  case connectionNotFound
  case invalidConfiguration
  case webrtcError(String)
}