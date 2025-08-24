import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: number;
  lastModified: Date;
  path: string;
}

export default function FilesScreen() {
  const [currentPath, setCurrentPath] = useState('/Users/developer/workspace');
  const [files] = useState<FileItem[]>([
    {
      id: '1',
      name: 'toke-mobile',
      type: 'folder',
      lastModified: new Date(),
      path: '/Users/developer/workspace/toke-mobile',
    },
    {
      id: '2',
      name: 'vs-toke',
      type: 'folder',
      lastModified: new Date(),
      path: '/Users/developer/workspace/vs-toke',
    },
    {
      id: '3',
      name: 'package.json',
      type: 'file',
      size: 2048,
      lastModified: new Date(),
      path: '/Users/developer/workspace/package.json',
    },
    {
      id: '4',
      name: 'README.md',
      type: 'file',
      size: 1024,
      lastModified: new Date(),
      path: '/Users/developer/workspace/README.md',
    },
  ]);

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (item: FileItem) => {
    if (item.type === 'folder') {
      return 'folder';
    }
    
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return 'logo-javascript';
      case 'json':
        return 'document-text';
      case 'md':
        return 'document';
      case 'png':
      case 'jpg':
      case 'jpeg':
        return 'image';
      default:
        return 'document-outline';
    }
  };

  const getFileIconColor = (item: FileItem) => {
    if (item.type === 'folder') return '#7c3aed';
    
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return '#f7df1e';
      case 'json':
        return '#10b981';
      case 'md':
        return '#3b82f6';
      case 'png':
      case 'jpg':
      case 'jpeg':
        return '#ef4444';
      default:
        return '#9ca3af';
    }
  };

  const renderFileItem = (item: FileItem) => (
    <TouchableOpacity key={item.id} style={styles.fileItem}>
      <View style={styles.fileIcon}>
        <Ionicons
          name={getFileIcon(item) as any}
          size={24}
          color={getFileIconColor(item)}
        />
      </View>
      
      <View style={styles.fileDetails}>
        <Text style={styles.fileName}>{item.name}</Text>
        <View style={styles.fileInfo}>
          <Text style={styles.fileInfoText}>
            {item.lastModified.toLocaleDateString()}
          </Text>
          {item.size && (
            <>
              <Text style={styles.separator}>•</Text>
              <Text style={styles.fileInfoText}>
                {formatFileSize(item.size)}
              </Text>
            </>
          )}
        </View>
      </View>
      
      <Ionicons
        name="chevron-forward"
        size={20}
        color="#6b7280"
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Files</Text>
        <Text style={styles.subtitle}>Browse your VS Toke workspace</Text>
      </View>

      {/* Connection Status */}
      <View style={styles.connectionStatus}>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: '#ef4444' }]} />
          <Text style={styles.statusText}>Not connected to VS Toke</Text>
        </View>
        <TouchableOpacity style={styles.connectButton}>
          <Ionicons name="link" size={16} color="#7c3aed" />
          <Text style={styles.connectButtonText}>Connect</Text>
        </TouchableOpacity>
      </View>

      {/* Path Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Ionicons name="folder-open" size={20} color="#7c3aed" />
        <Text style={styles.pathText} numberOfLines={1}>
          {currentPath}
        </Text>
      </View>

      <ScrollView style={styles.filesList}>
        {files.map(renderFileItem)}
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="add" size={24} color="#ffffff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e0e0e',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
  },
  connectionStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#1a1a1a',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#2e2e2e',
    marginBottom: 16,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    color: '#e5e7eb',
    fontSize: 14,
  },
  connectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'transparent',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#7c3aed',
  },
  connectButtonText: {
    color: '#7c3aed',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  breadcrumb: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  pathText: {
    color: '#e5e7eb',
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
    fontFamily: 'monospace',
  },
  filesList: {
    flex: 1,
    paddingHorizontal: 20,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#2e2e2e',
  },
  fileIcon: {
    marginRight: 12,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 2,
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileInfoText: {
    fontSize: 12,
    color: '#9ca3af',
  },
  separator: {
    fontSize: 12,
    color: '#6b7280',
    marginHorizontal: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#7c3aed',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
});