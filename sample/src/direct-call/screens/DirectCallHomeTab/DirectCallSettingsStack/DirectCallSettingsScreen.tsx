import React from 'react';

import { SendbirdCalls } from '@sendbird/calls-react-native';

import SettingsView from '../../../../shared/components/SettingsView';
import { useAuthContext } from '../../../../shared/contexts/AuthContext';
import AuthManager from '../../../../shared/libs/AuthManager';
import TokenManager from '../../../../shared/libs/TokenManager';
import { AppLogger } from '../../../../shared/utils/logger';
import { DirectRoutes } from '../../../navigations/routes';
import { useDirectNavigation } from '../../../navigations/useDirectNavigation';

const DirectCallSettingsScreen = () => {
  const { navigation } = useDirectNavigation<DirectRoutes.SETTINGS>();
  const { currentUser, setCurrentUser } = useAuthContext();

  if (!currentUser) return null;

  const unregisterToken = async () => {
    const token = await TokenManager.get();
    if (token) {
      switch (token.type) {
        case 'apns':
        case 'fcm': {
          await SendbirdCalls.unregisterPushToken(token.value);
          break;
        }
        case 'voip': {
          await SendbirdCalls.ios_unregisterVoIPPushToken(token.value);
          break;
        }
      }
      await TokenManager.set(null);
    }
  };

  const deauthenticate = async () => {
    await Promise.all([AuthManager.deAuthenticate(), SendbirdCalls.deauthenticate()]);
    setCurrentUser(undefined);
  };

  return (
    <SettingsView
      userId={currentUser.userId}
      nickname={currentUser.nickname}
      profileUrl={currentUser.profileUrl}
      onPressApplicationInformation={() => navigation.navigate(DirectRoutes.APP_INFO)}
      onPressSignOut={async () => {
        try {
          await unregisterToken();
        } catch (e) {
          // For example, push notifications are turned off for the application. Sign out anyway.
          AppLogger.warn('Failed to unregister the push token:', e);
        }
        await deauthenticate();
      }}
    />
  );
};

export default DirectCallSettingsScreen;
