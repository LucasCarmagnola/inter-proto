import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.carmagnola.interproto', 
  appName: 'InterProto',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchAutoHide: false, 
      backgroundColor: "#152336", 
      showSpinner: false, 
      androidScaleType: "CENTER_CROP"
    }
  }
};

export default config;
