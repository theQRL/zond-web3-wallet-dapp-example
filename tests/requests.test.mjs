import assert from "node:assert/strict";
import { test } from "node:test";
import {
  readMethods,
  readRequest,
  revokePermissions,
} from "../src/functions/unrestrictedMethods.ts";
import {
  requestAccounts,
  requestPermissions,
  sendTransaction,
  signMessage,
  switchToRc1,
} from "../src/functions/restrictedMethods.ts";

const calls = [];
const provider = {
  provider: {
    request: async (request) => {
      calls.push(request);
      return "ok";
    },
  },
};
const account = `Q${"a".repeat(128)}`;

test("read requests use the connected account and latest block", () => {
  assert.deepEqual(readRequest(readMethods.balance, account), {
    method: "qrl_getBalance",
    params: [account, "latest"],
  });
  assert.deepEqual(readRequest(readMethods.transactionCount, account), {
    method: "qrl_getTransactionCount",
    params: [account, "latest"],
  });
  assert.deepEqual(readRequest(readMethods.chainId, null), {
    method: "qrl_chainId",
    params: [],
  });
  assert.throws(() => readRequest(readMethods.balance, null));
});

test("wallet actions use v2.0 method names and permissions", async () => {
  calls.length = 0;
  await requestAccounts(provider);
  await requestPermissions(provider);
  await switchToRc1(provider);
  await signMessage(provider, account);
  await revokePermissions(provider);
  assert.deepEqual(calls.map((call) => call.method), [
    "qrl_requestAccounts",
    "wallet_requestPermissions",
    "wallet_switchQRLChain",
    "personal_sign",
    "wallet_revokePermissions",
  ]);
  assert.deepEqual(calls[1].params, [{ qrl_accounts: {} }]);
  assert.deepEqual(calls[2].params, [{ chainId: "0x7e7e" }]);
  assert.deepEqual(calls[3].params[1], account);
  assert.deepEqual(calls[4].params, [{ qrl_accounts: {} }]);
});

test("transaction converts QRL units and rejects malformed inputs", async () => {
  calls.length = 0;
  await sendTransaction(provider, account, account, "0.0001");
  assert.deepEqual(calls[0], {
    method: "qrl_sendTransaction",
    params: [{ from: account, to: account, value: "0x5af3107a4000", gas: "0x5208" }],
  });
  assert.throws(() => sendTransaction(provider, account, "Z123", "1"));
  assert.throws(() => sendTransaction(provider, account, account, "0"));
  assert.throws(() => sendTransaction(provider, account, account, "0.0000000000000000001"));
});
