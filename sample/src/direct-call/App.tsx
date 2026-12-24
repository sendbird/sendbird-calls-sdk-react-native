import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import RNVoipPushNotification from 'react-native-voip-push-notification';

import { SendbirdCalls, SoundType } from '@sendbird/calls-react-native';

import { useAuthContext } from '../shared/contexts/AuthContext';
import CallHistoryManager from '../shared/libs/CallHistoryManager';
import { AppLogger } from '../shared/utils/logger';
import {
  setFirebaseMessageHandlers,
  setNotificationForegroundService,
  startRingingWithNotification,
} from './callHandler/android';
import { endCallKitCall, setupCallKit, startRingingWithCallKit } from './callHandler/ios';
import { DirectRoutes } from './navigations/routes';
import DirectCallHomeTab from './screens/DirectCallHomeTab';
import DirectCallSignInScreen from './screens/DirectCallSignInScreen';
import DirectCallVideoCallingScreen from './screens/DirectCallVideoCallingScreen';
import DirectCallVoiceCallingScreen from './screens/DirectCallVoiceCallingScreen';

if (Platform.OS === 'android') {
  setFirebaseMessageHandlers();
  setNotificationForegroundService();
}

if (Platform.OS === 'ios') {
  setupCallKit();
}

// use ringtone sound of CallKit on iOS
Platform.OS === 'android' && SendbirdCalls.addDirectCallSound(SoundType.RINGING, 'ringing.mp3');
SendbirdCalls.addDirectCallSound(SoundType.DIALING, 'dialing.mp3');
SendbirdCalls.addDirectCallSound(SoundType.RECONNECTED, 'reconnected.mp3');
SendbirdCalls.addDirectCallSound(SoundType.RECONNECTING, 'reconnecting.mp3');
// SendbirdCalls.setDirectCallDialingSoundOnWhenSilentOrVibrateMode(true);

SendbirdCalls.setListener({
  async onRinging(call) {
    const directCall = await SendbirdCalls.getDirectCall(call.callId);

    if (!SendbirdCalls.currentUser) {
      // This sample doesn't store the access token, so it can't log in here and ends the call.
      // In production, get a token from your server and authenticate before you accept the call.
      if (Platform.OS === 'ios') {
        endCallKitCall(call);
      }
      return directCall.end();
    }

    const unsubscribe = directCall.addListener({
      onEnded({ callId, callLog }) {
        AppLogger.info('[onRinging/onEnded] add to call history manager');
        callLog && CallHistoryManager.add(callId, callLog);
        unsubscribe();
      },
    });

    // Show interaction UI (Accept/Decline)
    if (Platform.OS === 'android') startRingingWithNotification(call);
    if (Platform.OS === 'ios') startRingingWithCallKit(call);
  },
});

export const Stack = createNativeStackNavigator();

const DirectCallApp = () => {
  const { currentUser } = useAuthContext();

  // iOS delivers VoIP pushes only after this call. Register at launch, not only after login,
  // so that a call that starts the app is always reported to CallKit.
  // It runs in an effect because index.js initializes SendbirdCalls after it imports this file.
  useEffect(() => {
    if (Platform.OS === 'ios') {
      RNVoipPushNotification.registerVoipToken();
    }
  }, []);

  return (
    <Stack.Navigator>
      {!currentUser ? (
        <Stack.Screen
          name={DirectRoutes.SIGN_IN}
          component={DirectCallSignInScreen}
          options={{ headerTitleAlign: 'center', headerTitle: 'Sign in' }}
        />
      ) : (
        <>
          <Stack.Screen name={DirectRoutes.HOME_TAB} component={DirectCallHomeTab} options={{ headerShown: false }} />
          <Stack.Group screenOptions={{ headerShown: false, gestureEnabled: false }}>
            <Stack.Screen name={DirectRoutes.VIDEO_CALLING} component={DirectCallVideoCallingScreen} />
            <Stack.Screen name={DirectRoutes.VOICE_CALLING} component={DirectCallVoiceCallingScreen} />
          </Stack.Group>
        </>
      )}
    </Stack.Navigator>
  );
};

export default DirectCallApp;
