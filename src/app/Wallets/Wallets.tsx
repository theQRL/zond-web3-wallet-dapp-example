import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DetectedWallets } from "./DetectedWallets/DetectedWallets";
import { SelectedWallet } from "./SelectedWallet/SelectedWallet";
import { WalletError } from "./WalletError/WalletError";
import { WalletResponse } from "./WalletResponse/WalletResponse";

export const Wallets = () => {
  return (
    <Card className="mx-4 my-8 w-full max-w-[80rem] sm:mx-8">
      <CardHeader>
        <CardTitle>Wallets Detected</CardTitle>
        <CardDescription>
          The web3 wallet extensions detected on this browser
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DetectedWallets />
        </div>
        <div className="space-y-6 lg:sticky lg:top-6 lg:col-span-1 lg:self-start">
          <SelectedWallet />
          <WalletResponse />
          <WalletError />
        </div>
      </CardContent>
    </Card>
  );
};
