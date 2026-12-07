import { DeviceEventEmitter, NativeModules, Platform } from 'react-native';

import { DirectCall } from '../libs/DirectCall';
import NativeBinder, { CallsEvent, DefaultEventType, DirectCallEventType } from '../libs/NativeBinder';
import SendbirdCallsModule from '../libs/SendbirdCallsModule';
import type { DirectCallProperties } from '../types';

jest.mock('react-native', () => {
  const emitter = new (jest.requireActual('events').EventEmitter)();
  return {
    NativeModules: {
      RNSendbirdCalls: { initialize: jest.fn(), setAudioAutoRecovery: jest.fn(), recoverAudio: jest.fn() },
    },
    NativeEventEmitter: jest.fn(() => emitter),
    DeviceEventEmitter: emitter,
    Platform: { ...jest.requireActual('react-native').Platform, OS: 'ios' },
  };
});

const native = NativeModules.RNSendbirdCalls;

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  DeviceEventEmitter.removeAllListeners();
  Platform.OS = 'ios';
});
afterEach(() => {
  jest.useRealTimers();
});

it('dispatches explicit recovery requests on iOS and returns void on both platforms', () => {
  const calls = new SendbirdCallsModule(new NativeBinder());
  calls.initialize('test-app');
  expect(native.setAudioAutoRecovery).not.toHaveBeenCalled();
  expect(calls.ios_setAudioAutoRecovery(true)).toBeUndefined();
  expect(calls.ios_setAudioAutoRecovery(false)).toBeUndefined();
  expect(native.setAudioAutoRecovery.mock.calls).toEqual([[true], [false]]);
  expect(calls.ios_recoverAudio()).toBeUndefined();
  expect(native.recoverAudio).toHaveBeenCalledTimes(1);

  Platform.OS = 'android';
  expect(calls.ios_setAudioAutoRecovery(true)).toBeUndefined();
  expect(calls.ios_recoverAudio()).toBeUndefined();
  expect(native.setAudioAutoRecovery).toHaveBeenCalledTimes(2);
  expect(native.recoverAudio).toHaveBeenCalledTimes(1);
});

it('delivers each start error unchanged and keeps ringing on its existing path', () => {
  const calls = new SendbirdCallsModule(new NativeBinder());
  const onAudioStartFailed = jest.fn();
  const onRinging = jest.fn();
  calls.setListener({ onAudioStartFailed, onRinging });
  calls.initialize('test-app');
  const error = { errorCode: -1, errorMessage: 'Cannot start audio' };
  for (let i = 0; i < 2; i++) {
    DeviceEventEmitter.emit(CallsEvent.DEFAULT, { eventType: DefaultEventType.ON_AUDIO_START_FAILED, data: error });
  }
  DeviceEventEmitter.emit(CallsEvent.DEFAULT, { eventType: DefaultEventType.ON_RINGING, data: { callId: 'ringing' } });
  jest.runAllTimers();
  expect(onAudioStartFailed.mock.calls).toStrictEqual([[error], [error]]);
  expect(onRinging).toHaveBeenCalledWith(expect.objectContaining({ callId: 'ringing' }));
});

it('delivers a stall only to the matching direct call and respects listener removal', () => {
  const binder = new NativeBinder();
  const call = new DirectCall(binder, { callId: 'one' } as DirectCallProperties);
  const onAudioStallDetected = jest.fn();
  const unsubscribe = call.addListener({ onAudioStallDetected });
  const emit = (callId: string) =>
    DeviceEventEmitter.emit(CallsEvent.DIRECT_CALL, {
      eventType: DirectCallEventType.ON_AUDIO_STALL_DETECTED,
      data: { callId },
    });
  emit('two');
  emit('one');
  jest.runAllTimers();
  unsubscribe();
  emit('one');
  jest.runAllTimers();
  expect(onAudioStallDetected.mock.calls).toEqual([[call]]);
});
