# QRL Web3 Wallet dApp Example

A small React dApp that discovers EIP-6963 wallets and demonstrates EIP-1193 requests against the [QRL Web3 Wallet](https://github.com/theQRL/qrl-web3-wallet/releases/latest) on QRL v2.0.

## Run locally

Requires Node.js 22.18 or later on the Node 22 line, or Node.js 23.6 or later, for the test script's direct TypeScript imports.

Use a Chromium browser with the latest QRL Web3 Wallet installed. The wallet includes the **QRL v2.0 RC1 Testnet** (chain ID `32382`, or `0x7e7e`). Its public RPC URL is `https://rc1-rpc.qrl.dev:8545`.

```sh
npm install
npm run dev
```

Open `http://localhost:5173` in that browser. Unlock the extension, expand **QRLWeb3Wallet**, and click **Connect**. The dApp uses the account the wallet grants; it does not contain recovery phrases or private keys.

The read buttons demonstrate `qrl_accounts`, `qrl_chainId`, `qrl_blockNumber`, `qrl_gasPrice`, `qrl_getBalance`, `qrl_getTransactionCount`, `wallet_getPermissions`, and `web3_clientVersion`. Balance and transaction count use the connected account and the `latest` block.

The action buttons demonstrate `wallet_switchQRLChain`, `wallet_requestPermissions`, `personal_sign`, and `qrl_sendTransaction`. To send, enter a QRL v2.0 address (`Q` plus 128 hexadecimal characters) and an amount in QRL. For a simple test, **Use my address for a test transfer** fills the recipient with the connected account. The request includes a 21,000 gas limit for a plain QRL transfer. The wallet presents the request for approval. A successful send returns a transaction hash; check its receipt on [the RC1 explorer](https://explorer.qrl.dev/).

**Disconnect wallet** revokes this site's `qrl_accounts` permission. The app does not persist the account address; on reload it asks the provider which accounts are still authorized.

## Checks

```sh
npm run build
npm run lint
npm test
```

For the wallet's current method list, see its [request constants](https://github.com/theQRL/qrl-web3-wallet/blob/main/src/scripts/constants/requestConstants.ts). This example focuses on the requests listed above.
