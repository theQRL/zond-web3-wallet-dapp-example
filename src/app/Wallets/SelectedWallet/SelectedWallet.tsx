import { Unplug, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useWalletProvider } from "@/hooks/useWalletProvider";

export const SelectedWallet = () => {
  const { selectedWallet, selectedAccount, disconnectWallet } =
    useWalletProvider();

  const formattedAccountAddress = selectedAccount
    ? `${selectedAccount.slice(0, 8)}…${selectedAccount.slice(-8)}`
    : "";

  return (
    selectedAccount && (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="w-5" />
            Selected Wallet
          </CardTitle>
          <CardDescription>
            The wallet you've connected to this dApp
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4 items-center">
              <img
                src={selectedWallet?.info.icon}
                alt={selectedWallet?.info.name}
              />
              <div className="flex flex-col">
                <div className="text-xs">{selectedWallet?.info.name}</div>
                <div className="font-bold text-xl">
                  {formattedAccountAddress}
                </div>
              </div>
            </div>
            <div>
              <strong>uuid:</strong> {selectedWallet?.info.uuid}
            </div>
            <div>
              <strong>rdns:</strong> {selectedWallet?.info.rdns}
            </div>
            <Button variant="destructive" onClick={disconnectWallet}>
              <Unplug /> Disconnect wallet
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  );
};
