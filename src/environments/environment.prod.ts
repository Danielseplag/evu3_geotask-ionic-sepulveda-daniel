// Entorno de PRODUCCIÓN.
// Firebase Authentication configurado (proyecto evu3-firebase).
// allowLocalFallback=false: en producción solo se acepta autenticación real de Firebase.
export const environment = {
  production: true,
  allowLocalFallback: false,
  appName: 'TaskMaster Pro EVU3',
  apiBaseUrl: 'https://jsonplaceholder.typicode.com',
  weatherEnrichmentUrl: 'https://api.open-meteo.com/v1/forecast',
  firebase: {
    apiKey: 'AIzaSyAefmfqeSBHQ4mLKab9xAzBAt4047KbMFs',
    authDomain: 'evu3-firebase.firebaseapp.com',
    projectId: 'evu3-firebase',
    storageBucket: 'evu3-firebase.firebasestorage.app',
    messagingSenderId: '1090988542421',
    appId: '1:1090988542421:web:266f2aa366e90686ae555c'
  },
  security: {
    pbkdf2Iterations: 150000,
    sessionTimeoutMinutes: 15,
    enforceIntegrityCheck: true
  },
  realtimeSyncSeconds: 30
};
