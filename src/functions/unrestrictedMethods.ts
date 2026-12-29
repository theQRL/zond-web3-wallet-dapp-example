export const readMethods = {
  accounts: "qrl_accounts",
  chainId: "qrl_chainId",
  blockNumber: "qrl_blockNumber",
  gasPrice: "qrl_gasPrice",
  balance: "qrl_getBalance",
  transactionCount: "qrl_getTransactionCount",
  permissions: "wallet_getPermissions",
  clientVersion: "web3_clientVersion",
} as const;

export const readRequest = (method: string, account: string | null) => {
  if (method === readMethods.balance || method === readMethods.transactionCount) {
    if (!account) throw new Error("Connect an account first.");
    return { method, params: [account, "latest"] };
  }
  return { method, params: [] };
};

export const revokePermissions = (provider: EIP6963ProviderDetail) =>
  provider.provider.request({
    method: "wallet_revokePermissions",
    params: [{ qrl_accounts: {} }],
  });
