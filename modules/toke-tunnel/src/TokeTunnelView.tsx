import React from 'react';
import { requireNativeViewManager } from 'expo-modules-core';
import { TokeTunnelViewProps } from './types';

const NativeView: React.ComponentType<TokeTunnelViewProps> = requireNativeViewManager('TokeTunnel');

export default function TokeTunnelView(props: TokeTunnelViewProps) {
  return <NativeView {...props} />;
}