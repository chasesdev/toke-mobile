import React from 'react';
import { View, Text } from 'react-native';
import { TokeTunnelViewProps } from './types';

export default function TokeTunnelView(props: TokeTunnelViewProps) {
  return (
    <View style={[{ backgroundColor: '#1a1a1a', padding: 20, borderRadius: 8 }, props.style]}>
      <Text style={{ color: '#ffffff', fontSize: 16 }}>
        🌍 Toke Tunnel View (Web) - {props.name}
      </Text>
      <Text style={{ color: '#9ca3af', fontSize: 14, marginTop: 8 }}>
        Web tunnel visualization will be implemented here
      </Text>
    </View>
  );
}