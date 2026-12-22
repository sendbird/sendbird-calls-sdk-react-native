# This is a sample for Call SDK development

Please check our official quickstart from here: https://github.com/sendbird/sendbird-calls-groupcall-quickstart-react-native

---

# Sendbird Calls for React-Native Quickstart

![Platform](https://img.shields.io/badge/platform-React--Native-black.svg)
![Languages](https://img.shields.io/badge/language-Typescript-blue.svg)

## Introduction

Sendbird Calls SDK for React-Native is used to initialize, configure, and build voice and video calling functionality into your React-Native client app. In this repository, you will find the steps you need to take before implementing the Calls SDK into a project, and a sample app which contains the code for implementing voice and video call.

### More about Sendbird Calls for React-Native

Find out more about Sendbird Calls for React-Native on Calls for React-Native doc. If you need any help in resolving any issues or have questions, visit [our community](https://community.sendbird.com).

<br />

## Before getting started

This section shows you the prerequisites you need for testing Sendbird Calls for React-Native sample app.

### Requirements

The minimum requirements for Calls SDK for React-Native sample are:

- React-Native 0.60 +
- yarn or npm
- Xcode
- Android Studio
- Physical device (Android 7.0 (API 24)+, iOS 15.1+)

For more details on **installing and configuring the Calls SDK for React-Native**, refer to Calls for React-Native doc.

### Environment setup

Run these commands from the repository root to install the SDK dependencies and set up the sample.

```shell
yarn install
yarn --cwd sample install
yarn pods
```

On macOS, the root `yarn install` downloads and verifies the pinned iOS frameworks. `yarn pods` reuses the cached archives and downloads any missing or invalid archive. On other platforms, `yarn pods` skips iOS setup.

<br />

## Getting started

If you would like to try the sample app specifically fit to your usage, you can do so by following the steps below.

### Create a Sendbird application

1. Login or Sign-up for an account on [Sendbird Dashboard](https://dashboard.sendbird.com).
2. Create or select a calls-enabled application on the dashboard.
3. Note your Sendbird application ID for future reference.

### Create test users

1. On the Sendbird dashboard, navigate to the **Users** menu.
2. Create at least two new users.
3. Note the `user_id` of each user for future reference.

### Specify the Application ID

To run the sample React-Native app on the Sendbird application specified earlier, your Sendbird application ID must be specified. On the sample client app’s source code, replace `SAMPLE_APP_ID` with `APP_ID` which you can find on your Sendbird application information.

```ts
SendbirdCalls.initialize('SAMPLE_APP_ID');
```

### Allow the sample to connect
For security, new Sendbird applications turn off logging in without an access token by default. To run this sample with only a user ID, turn it on only in a **test application**. If you enter an access token when you sign in, you don't need this setting.

In the [Sendbird Dashboard](https://dashboard.sendbird.com), select your application, go to **Settings > Application > Security**, and set **Access token permission** to **Read & Write** (shown as **Call and answer** in the **Calls** column). Then select **Save**.

Or use the [Sendbird CLI](https://tools.docs.sendbird.com/readme/quickstart) 0.7.0 or later, which requires Node.js 22.23.4+ (22.x) or 24.22.1+ (24.x). In `sendbird setup`, select your **test application** and save it as the default, because the next command changes that application.

```bash
npm install -g @sendbird/cli@latest
sendbird setup
sendbird app auth-policy set --guest-user-policy 0 --yes
```

To turn it off again, run the last command with `--guest-user-policy 2`.

A user who has been issued a token always needs it, so to log in without a token, use a user ID that has none.

> **Warning**: With this setting, anyone who has your application ID can log in as any user who has no token. Don't use it in production. Select **Deny login**, and authenticate users with a token.

### Build and run the sample app

1. Open IDE (Xcode or Android Studio)
2. Build and run the sample app on your device.
3. Install the application onto at least two separate devices for each test user you created earlier.
4. If two devices are available, repeat these steps to install the sample app on each device.

<br />

## Making your first group call

### How to make a group call

1. Log in to the sample app on one of the prepared devices with the `user_id` of one of the created users.
2. Log in to the sample app on another device using another `user_id` of the user.
3. On one of the devices, create a room and check the `room_id` of the created room.
4. On the other device, enter the room using the `room_id` checked before.
5. If the two testing devices are near each other, use headphones to make a call to prevent audio feedback.

### preview video view before entering a room

In the sample, [react-native-camera-kit](https://github.com/teslamotors/react-native-camera-kit) is used to create a preview on the screen before entering the room. You can check how the view looks on the screen when muting or unmuting audio and when turning the video on or off.

> **NOTE**: The camera library doesn't matter if you use another library.

<br />

## Reference

For further detail on Sendbird Calls for React-Native, refer to Sendbird Calls SDK for React-Native README.

<br />
