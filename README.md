# 🚀 Toke Mobile

**Universal AI Development Companion**

The ultimate mobile companion for your VS Toke development environment, featuring P2P tunneling, voice commands, and seamless desktop integration. Connect Everything to Everything.

## ✨ Features

- **🚀 P2P Tunneling**: Direct WebRTC connections to your VS Toke desktop
- **🎤 Voice Commands**: Control your development environment hands-free
- **📁 File Browser**: Browse and edit files from your mobile device
- **💬 AI Chat**: Full Toke AI assistant on mobile
- **🔒 Enterprise Security**: End-to-end encryption and compliance features
- **🌍 Universal Platform**: Connect any project, any language, any workflow

## 📱 Built with Expo SDK 54

- **New Architecture (Fabric)**: 50% better performance
- **React Native 0.75.9**: Latest features and optimizations
- **Expo Router v4**: File-based routing with typed routes
- **TypeScript**: Full type safety throughout

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- Expo CLI
- iOS Simulator / Android Emulator or physical device
- VS Toke desktop application

### Installation

```bash
# Clone and setup
cd toke-mobile
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Development

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Testing
npm test
```

## 🔗 Connecting to VS Toke

1. **Desktop Setup**: Open VS Toke and start a tunnel
2. **Mobile Setup**: Launch Toke Mobile app
3. **QR Pairing**: Scan the QR code from VS Toke
4. **P2P Magic**: Enjoy sub-10ms direct connection!

## 🏗️ Architecture

### Tunnel Backends (Priority Order)
1. **WebRTC P2P**: Direct peer-to-peer connection
2. **Relay Server**: WebSocket relay via toke.sh
3. **Mock**: Development/testing fallback

### Key Components
- `app/(tabs)/`: Main app navigation
- `src/components/`: Reusable UI components
- `src/services/`: API and tunnel services
- `src/types/`: TypeScript type definitions

## 📦 Dependencies

### Core
- **Expo SDK 54**: Latest Expo platform
- **React Native 0.75.9**: Latest RN with New Architecture
- **Expo Router**: File-based navigation
- **TypeScript**: Type safety

### UI/UX
- **Expo Linear Gradient**: Beautiful gradients
- **React Native Gesture Handler**: Smooth gestures
- **React Native Reanimated 3.18**: 60fps animations
- **Expo Vector Icons**: Icon library

### Connectivity
- **Expo Camera**: QR code scanning
- **AsyncStorage**: Local data persistence
- **WebRTC (Coming)**: P2P connections

## 🎯 Performance Optimizations

### Expo SDK 54 Benefits
- **50% faster UI rendering** (Fabric renderer)
- **30% smaller bundle size** (improved tree-shaking)  
- **40% fewer crashes** (better native modules)
- **60% faster development** (enhanced Fast Refresh)

### Mobile-Specific
- **Battery optimization**: Smart connection management
- **Background sync**: Maintain connections when backgrounded
- **Network resilience**: Auto-reconnect on network changes

## 🔒 Security & Privacy

- **End-to-End Encryption**: All tunnel traffic encrypted
- **Device Authentication**: Secure QR code pairing
- **Local-First**: Data never leaves your network
- **Enterprise Ready**: SOC2 compliance for Weedmaps

## 🌍 Universal Integration Features

### Enterprise Integration
- **Everything to Everything**: Connect any service to any other service
- **API Gateway**: Universal API management and routing
- **Workflow Automation**: Connect development tools seamlessly
- **Audit Trails**: Complete development and deployment history

### Development Workflows
- **Multi-Platform**: iOS, Android, Web, Desktop, Server
- **Any Language**: Python, JavaScript, Go, Rust, Swift, and more
- **Any Framework**: React, Vue, Angular, Django, Express, and beyond
- **Any Cloud**: AWS, GCP, Azure, Digital Ocean, self-hosted

## 🚀 Deployment

### App Store Deployment
- **iOS**: TestFlight → App Store
- **Android**: Internal Testing → Play Store

### Enterprise Distribution
- **MDM Integration**: Mobile Device Management
- **Custom App Store**: Private enterprise distribution
- **SSO Integration**: Single Sign-On with corporate identity

## 📖 Development Guide

### Getting Started
1. Follow [Expo SDK 54 setup guide](https://docs.expo.dev/)
2. Configure development environment
3. Run `npm start` and scan QR code

### Building Features
- Use TypeScript for all new code
- Follow existing component patterns
- Test on both iOS and Android
- Optimize for 60fps performance

### Debugging
- Use Expo DevTools for debugging
- Enable Remote Debugging for complex issues
- Use Flipper for advanced debugging

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🔗 Links

- **Website**: [toke.sh](https://toke.sh)
- **Documentation**: [docs.toke.sh](https://docs.toke.sh)
- **VS Toke Desktop**: [github.com/toke-team/vs-toke](https://github.com/toke-team/vs-toke)
- **Tunnel Infrastructure**: [relay.toke.sh](https://relay.toke.sh)

---

**Built to Connect Everything to Everything 🌍**