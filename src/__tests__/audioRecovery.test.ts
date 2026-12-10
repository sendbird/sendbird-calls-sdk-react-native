import { readFileSync } from 'fs';
import { join } from 'path';
import { DeviceEventEmitter, NativeModules, Platform } from 'react-native';

import { DirectCall } from '../libs/DirectCall';
import NativeBinder, {
  CallsEvent,
  DefaultEventType,
  DirectCallEventType,
  GroupCallEventType,
} from '../libs/NativeBinder';
import SendbirdCallsModule from '../libs/SendbirdCallsModule';
import { SendbirdError } from '../libs/SendbirdError';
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

it('uses the event names that the iOS bridge emits', () => {
  const swift = readFileSync(join(__dirname, '../../ios/Helpers/CallsEvents.swift'), 'utf8');
  const nativeEventTypes = (enumName: string, eventName: CallsEvent) => {
    expect(swift).toContain(`return "${eventName}"`);
    const body = new RegExp(`enum ${enumName}: String, CaseIterable \\{([^}]*)\\}`).exec(swift)?.[1] ?? '';
    // An explicit raw value would change the emitted name without changing the case name.
    expect(body).not.toContain('=');
    const cases = body.match(/case \w+/g) ?? [];
    return cases.map((line) => `${eventName}.${line.replace('case ', '')}`).sort();
  };
  expect(nativeEventTypes('DefaultEventType', CallsEvent.DEFAULT)).toEqual(Object.values(DefaultEventType).sort());
  expect(nativeEventTypes('DirectCallEventType', CallsEvent.DIRECT_CALL)).toEqual(
    Object.values(DirectCallEventType).sort(),
  );
  expect(nativeEventTypes('GroupCallEventType', CallsEvent.GROUP_CALL)).toEqual(
    Object.values(GroupCallEventType).sort(),
  );
});

it('delivers each start error as a SendbirdError and keeps ringing on its existing path', () => {
  const calls = new SendbirdCallsModule(new NativeBinder());
  const onAudioStartFailed = jest.fn();
  const onRinging = jest.fn();
  calls.setListener({ onAudioStartFailed, onRinging });
  calls.initialize('test-app');
  const payload = { errorCode: 2003329396, errorMessage: 'Cannot start audio' };
  for (let i = 0; i < 2; i++) {
    DeviceEventEmitter.emit(CallsEvent.DEFAULT, { eventType: DefaultEventType.ON_AUDIO_START_FAILED, data: payload });
  }
  DeviceEventEmitter.emit(CallsEvent.DEFAULT, { eventType: DefaultEventType.ON_RINGING, data: { callId: 'ringing' } });
  jest.runAllTimers();
  expect(onAudioStartFailed).toHaveBeenCalledTimes(2);
  for (const [error] of onAudioStartFailed.mock.calls) {
    expect(error).toBeInstanceOf(SendbirdError);
    expect(error.code).toBe(payload.errorCode);
    expect(error.message).toBe(payload.errorMessage);
  }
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
