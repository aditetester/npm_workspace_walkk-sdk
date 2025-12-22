# Walkk SDK

A React Native SDK for Walkk integration.

## Installation

```bash
npm install walkk-sdk
# or
yarn add walkk-sdk
```

## Peer Dependencies

Ensure you have the following peer dependencies installed in your project:

- `react`
- `react-native`

## Usage

Import the SDK and initialize it in your application, typically in your root component or initialization logic.

```typescript
import WalkkSDK from 'walkk-sdk';

// Initialize the SDK
await WalkkSDK.initialize();
```

## API

### `WalkkSDK`

#### `initialize(): Promise<void>`

Initializes the Walkk SDK. This method must be called before using other features of the SDK.
