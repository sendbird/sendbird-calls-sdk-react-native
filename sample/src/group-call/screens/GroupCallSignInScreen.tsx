import React, { useReducer, useRef } from 'react';
import { Alert, Platform, ScrollView } from 'react-native';

import { SendbirdCalls } from '@sendbird/calls-react-native';

import { APP_ID } from '../../env';
import SignInForm from '../../shared/components/SignInForm';
import { useAuthContext } from '../../shared/contexts/AuthContext';
import { useLayoutEffectAsync } from '../../shared/hooks/useEffectAsync';
import AuthManager from '../../shared/libs/AuthManager';
import Palette from '../../shared/styles/palette';
import { AppLogger } from '../../shared/utils/logger';

type Input = {
  applicationId: string;
  userId: string;
  accessToken: string;
};
const GroupCallSignInScreen = () => {
  const { setCurrentUser } = useAuthContext();
  const [state, setState] = useReducer((prev: Input, next: Partial<Input>) => ({ ...prev, ...next }), {
    userId: __DEV__ ? 'GroupCall_' + Platform.OS : '',
    applicationId: APP_ID,
    accessToken: '',
  });

  const isEdited = useRef(false);
  const onChange = (value: Partial<Input>) => {
    isEdited.current = true;
    setState(value);
  };

  useLayoutEffectAsync(async () => {
    const credential = await AuthManager.getSavedCredential();
    if (credential && !isEdited.current) setState({ userId: credential.userId });
  }, []);

  const authenticate = async (value: Input) => {
    const user = await SendbirdCalls.authenticate(value);
    try {
      await AuthManager.authenticate(value);
    } catch (e) {
      // The user is logged in, so continue. Only the user ID isn't filled in next time.
      AppLogger.warn('Failed to save the user ID:', e);
    }

    AppLogger.info('sendbird user:', user);
    return user;
  };

  const onSignIn = async (value: Input) => {
    if (!value.userId || !value.accessToken) {
      Alert.alert('Sign in', 'Enter a user ID and an access token.');
      return;
    }

    try {
      const user = await authenticate(value);
      setCurrentUser(user);
    } catch (e) {
      Alert.alert('Failed to sign in', e instanceof Error ? e.message : String(e));
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: Palette.background50,
      }}
      keyboardShouldPersistTaps={'always'}
    >
      <SignInForm {...state} hideApplicationId onChange={onChange} onSubmit={onSignIn} />
    </ScrollView>
  );
};

export default GroupCallSignInScreen;
