import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hw3238.aioffice',
  appName: 'AI 오피스',
  webDir: 'dist-apk',
  android: {
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
    backgroundColor: '#FAF7F2',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
