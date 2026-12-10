# Sendbird GroupCall Internal

## Setting `APP_ID` and Call type

To specify APP_ID and change the Call type which is whether is DirectCall or GroupCall, you must copy `env.sample.ts` to create `env.ts` file and then enter `APP_ID` and `INITIAL_ROUTE` you want to run

```ts
export const APP_ID = '<APP_ID>';
export const INITIAL_ROUTE: 'group-call' | 'direct-call' = 'group-call';
```

<br />

## Install packages

Run these commands from the repository root to install the SDK dependencies and set up the sample.

```shell
yarn install
yarn --cwd sample install
yarn pods
```

On macOS, the root `yarn install` downloads and verifies the pinned iOS frameworks. `yarn pods` reuses the cached archives and downloads any missing or invalid archive. On other platforms, `yarn pods` skips iOS setup.

_NOTE : The below libraries were installed for GroupCall._

- [@react-native-clipboard/clipboard](https://github.com/react-native-clipboard/clipboard)
- [react-native-camera-kit](https://github.com/teslamotors/react-native-camera-kit)

<br />

## File Structure

- assets
- direct-call : `DirectCall` files
- group-call : `GroupCall` files
- shared: shared files

```
 📂 src
 ┣ 📂 assets
 ┣ 📂 direct-call
 ┃ ┣ 📂 callHander
 ┃ ┣ 📂 components
 ┃ ┣ 📂 hooks
 ┃ ┣ 📂 navigations
 ┃ ┣ 📂 screens
 ┃ ┗ App.tsx
 ┣ 📂 group-call
 ┃ ┣ 📂 components
 ┃ ┣ 📂 hooks
 ┃ ┣ 📂 navigations
 ┃ ┣ 📂 screens
 ┃ ┗ App.tsx
 ┗ 📂 shared
   ┣ 📂 components
   ┣ 📂 contexts
   ┣ 📂 hooks
   ┣ 📂 libs
   ┣ 📂 styles
   ┣ 📂 types
   ┣ 📂 utiles
   ┗ constants.ts
```
