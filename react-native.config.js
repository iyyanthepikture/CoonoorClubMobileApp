module.exports = {
  dependencies: {
    'react-native-permissions': {
      platforms: {
        android: {}, // ✅ valid
      },
    },
    'react-native-webview': {
      platforms: {
        android: {}, // ✅ remove codegenConfig
      },
    },
  },
};
