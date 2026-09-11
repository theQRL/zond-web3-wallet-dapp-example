// List of methods that can be called by the dApp without user interaction
export const UNRESTRICTED_METHODS = Object.freeze({
  WALLET_GET_CALL_STATUS: "wallet_getCallsStatus",
  WALLET_GET_PERMISSIONS: "wallet_getPermissions",
  WALLET_REVOKE_PERMISSIONS: "wallet_revokePermissions",
  WEB_3_CLIENT_VERSION: "web3_clientVersion",
  ZOND_ACCOUNTS: "qrl_accounts",
  ZOND_BLOCK_NUMBER: "qrl_blockNumber",
  ZOND_CALL: "qrl_call",
  ZOND_CHAIN_ID: "qrl_chainId",
  ZOND_ESTIMATE_GAS: "qrl_estimateGas",
  ZOND_FEE_HISTORY: "qrl_feeHistory",
  ZOND_GAS_PRICE: "qrl_gasPrice",
  ZOND_GET_BALANCE: "qrl_getBalance",
  ZOND_GET_BLOCK_BY_HASH: "qrl_getBlockByHash",
  ZOND_GET_BLOCK_BY_NUMBER: "qrl_getBlockByNumber",
  ZOND_GET_BLOCK_TRANSACTION_COUNT_BY_HASH:
    "qrl_getBlockTransactionCountByHash",
  ZOND_GET_BLOCK_TRANSACTION_COUNT_BY_NUMBER:
    "qrl_getBlockTransactionCountByNumber",
  ZOND_GET_CODE: "qrl_getCode",
  ZOND_GET_FILTER_CHANGES: "qrl_getFilterChanges",
  ZOND_GET_FILTER_LOGS: "qrl_getFilterLogs",
  ZOND_GET_LOGS: "qrl_getLogs",
  ZOND_GET_PROOF: "qrl_getProof",
  ZOND_GET_STORAGE_AT: "qrl_getStorageAt",
  ZOND_GET_TRANSACTION_BY_BLOCK_HASH_AND_INDEX:
    "qrl_getTransactionByBlockHashAndIndex",
  ZOND_GET_TRANSACTION_BY_BLOCK_NUMBER_AND_INDEX:
    "qrl_getTransactionByBlockNumberAndIndex",
  ZOND_GET_TRANSACTION_BY_HASH: "qrl_getTransactionByHash",
  ZOND_GET_TRANSACTION_COUNT: "qrl_getTransactionCount",
  ZOND_GET_TRANSACTION_RECEIPT: "qrl_getTransactionReceipt",
  ZOND_NEW_BLOCK_FILTER: "qrl_newBlockFilter",
  ZOND_NEW_FILTER: "qrl_newFilter",
  ZOND_NEW_PENDING_TRANSACTION_FILTER: "qrl_newPendingTransactionFilter",
  ZOND_SEND_RAW_TRANSACTION: "qrl_sendRawTransaction",
  ZOND_SUBSCRIBE: "qrl_subscribe",
  ZOND_SYNCING: "qrl_syncing",
  ZOND_UNINSTALL_FILTER: "qrl_uninstallFilter",
  ZOND_UNSUBSCRIBE: "qrl_unsubscribe",
});

// List of methods that require user interaction (Approval/Rejection by the user)
export const RESTRICTED_METHODS = Object.freeze({
  PERSONAL_SIGN: "personal_sign",
  WALLET_ADD_ZOND_CHAIN: "wallet_addQRLChain",
  WALLET_GET_CAPABILITIES: "wallet_getCapabilities",
  WALLET_REQUEST_PERMISSIONS: "wallet_requestPermissions",
  WALLET_SEND_CALLS: "wallet_sendCalls",
  WALLET_SWITCH_ZOND_CHAIN: "wallet_switchQRLChain",
  WALLET_WATCH_ASSET: "wallet_watchAsset",
  ZOND_REQUEST_ACCOUNTS: "qrl_requestAccounts",
  ZOND_SEND_TRANSACTION: "qrl_sendTransaction",
  ZOND_SIGN_TYPED_DATA_V4: "qrl_signTypedData_v4",
});
