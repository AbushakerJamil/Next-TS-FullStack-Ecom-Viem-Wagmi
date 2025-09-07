"use client";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export function CustomBtn() {
  return (
    <header>
      <ConnectButton.Custom>
        {({ account, openConnectModal }) => {
          return (
            <button
              onClick={openConnectModal}
              style={{
                backgroundColor: "#4ade80", // green
                color: "white",
                padding: "8px 16px",
                borderRadius: "8px",
              }}
            >
              {account ? account.displayName : "Connect Wallet"}
            </button>
          );
        }}
      </ConnectButton.Custom>
    </header>
  );
}
