import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { readMethods, readRequest } from "@/functions/unrestrictedMethods";
import {
  RC1_CHAIN_ID,
  RC1_RPC_URL,
  requestPermissions,
  sendTransaction,
  signMessage,
  switchToRc1,
} from "@/functions/restrictedMethods";
import { useWalletProvider } from "@/hooks/useWalletProvider";
import { ConnectWallet } from "./ConnectWallet/ConnectWallet";

type WalletContentProps = { provider: EIP6963ProviderDetail };

const errorText = (error: unknown) =>
  error instanceof Error
    ? error.message
    : typeof error === "object" && error !== null && "message" in error
      ? String(error.message)
      : String(error);

export const WalletContent = ({ provider }: WalletContentProps) => {
  const {
    selectedWallet,
    selectedAccount,
    writeResponse,
    clearResponse,
    writeError,
    clearError,
  } = useWalletProvider();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("0.0001");
  const [busy, setBusy] = useState(false);
  const connected = selectedWallet?.info.rdns === provider.info.rdns;
  const account = connected ? selectedAccount : null;

  const run = async (label: string, request: () => Promise<unknown>) => {
    clearResponse();
    clearError();
    setBusy(true);
    try {
      const result = await request();
      writeResponse(`${label}: ${JSON.stringify(result, null, 2) ?? "null"}`);
    } catch (error) {
      writeError(`${label}: ${errorText(error)}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <ConnectWallet provider={provider} />
      <Card>
        <CardHeader>
          <CardTitle>Read from QRL v2.0</CardTitle>
          <CardDescription>
            Requests go through this wallet's provider on its active network.
            RC1 uses chain ID {RC1_CHAIN_ID} and {RC1_RPC_URL}.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          {Object.values(readMethods).map((method) => (
            <Button
              key={method}
              variant="outline"
              disabled={busy || (!account && (method === readMethods.balance || method === readMethods.transactionCount))}
              onClick={() =>
                run(method, () => provider.provider.request(readRequest(method, account)))
              }
            >
              {method}
            </Button>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Wallet actions</CardTitle>
          <CardDescription>
            These requests may open a wallet approval window. Check the active chain
            and transaction details there before approving.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" disabled={busy} onClick={() => run("wallet_switchQRLChain", () => switchToRc1(provider))}>
              Switch to RC1
            </Button>
            <Button variant="outline" disabled={busy} onClick={() => run("wallet_requestPermissions", () => requestPermissions(provider))}>
              Request account permission
            </Button>
            <Button variant="outline" disabled={busy || !account} onClick={() => run("personal_sign", () => signMessage(provider, account!))}>
              Sign example message
            </Button>
          </div>
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (account) run("qrl_sendTransaction", () => sendTransaction(provider, account, recipient.trim(), amount.trim()));
            }}
          >
            <label className="block text-sm font-medium" htmlFor={`recipient-${provider.info.uuid}`}>Recipient QRL address</label>
            <input
              id={`recipient-${provider.info.uuid}`}
              className="w-full rounded-md border border-input bg-background px-3 py-2 font-mono text-sm"
              placeholder="Q followed by 128 hex characters"
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
            />
            {account && (
              <Button type="button" variant="outline" onClick={() => setRecipient(account)}>
                Use my address for a test transfer
              </Button>
            )}
            <label className="block text-sm font-medium" htmlFor={`amount-${provider.info.uuid}`}>Amount (QRL)</label>
            <input
              id={`amount-${provider.info.uuid}`}
              className="w-full rounded-md border border-input bg-background px-3 py-2"
              inputMode="decimal"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <Button type="submit" disabled={busy || !account}>Send QRL transaction</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
