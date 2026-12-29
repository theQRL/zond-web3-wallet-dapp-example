export const RC1_CHAIN_ID = "0x7e7e";
export const RC1_RPC_URL = "https://rc1-rpc.qrl.dev:8545";
const QRL_TRANSFER_GAS_LIMIT = "0x5208"; // 21,000 gas for a plain QRL transfer.

export const requestAccounts = (provider: EIP6963ProviderDetail) =>
  provider.provider.request({ method: "qrl_requestAccounts", params: [] });

export const requestPermissions = (provider: EIP6963ProviderDetail) =>
  provider.provider.request({
    method: "wallet_requestPermissions",
    params: [{ qrl_accounts: {} }],
  });

export const switchToRc1 = (provider: EIP6963ProviderDetail) =>
  provider.provider.request({
    method: "wallet_switchQRLChain",
    params: [{ chainId: RC1_CHAIN_ID }],
  });

export const signMessage = (provider: EIP6963ProviderDetail, account: string) =>
  provider.provider.request({
    method: "personal_sign",
    params: ["QRL v2.0 dApp example", account],
  });

export const sendTransaction = (
  provider: EIP6963ProviderDetail,
  from: string,
  to: string,
  amount: string,
) => {
  if (!/^Q[0-9a-fA-F]{128}$/.test(to)) {
    throw new Error("Recipient must be a QRL v2.0 address (Q plus 128 hex characters).");
  }
  if (!/^(?:0|[1-9]\d*)(?:\.\d{1,18})?$/.test(amount)) {
    throw new Error("Enter a QRL amount with at most 18 decimal places.");
  }
  const [whole, fraction = ""] = amount.split(".");
  const value = BigInt(whole) * 10n ** 18n + BigInt(fraction.padEnd(18, "0"));
  if (value === 0n) throw new Error("Amount must be greater than zero.");
  return provider.provider.request({
    method: "qrl_sendTransaction",
    params: [{ from, to, value: `0x${value.toString(16)}`, gas: QRL_TRANSFER_GAS_LIMIT }],
  });
};
