import { useWalletProvider } from "@/hooks/useWalletProvider";
import { CheckCheck } from "lucide-react";

export const Connected = () => {
  const { selectedWallet } = useWalletProvider();

  return (
    <div className="space-y-4">
      <div className="flex gap-2 text-constructive">
        <CheckCheck size="16" />
        <span>Connected to {selectedWallet?.info.name}</span>
      </div>
    </div>
  );
};
