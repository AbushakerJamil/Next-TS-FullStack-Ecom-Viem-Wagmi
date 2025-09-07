"use client";

import InputField from "@/component/ui/InputField";
import { useMemo, useState } from "react";
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/component/constants";
import { readContract } from "wagmi/actions";
import config from "@/rainbowKitConfig";
import { useChainId, useAccount } from "wagmi";

export default function AirDropForm() {
  const [tokenAddress, setTokenAddress] = useState("");
  const [recipents, setRecipents] = useState("");
  const [amounts, setAmounts] = useState("");
  const chainId = useChainId();
  const account = useAccount();

  async function getApprovedAmount(
    tSenderAddress: string | null
  ): Promise<number> {
    if (!tSenderAddress) {
      alert("No address found, please use a support chain");
      return 0;
    }

    const respose = await readContract(config, {
      abi: erc20Abi,
      address: tokenAddress as `0x${string}`,
      functionName: "allowance",
      args: [account.address, tSenderAddress as `0x${string}`],
    });

    return respose as number;
  }

  async function handleSubmit() {
    const tSenderAddress = chainsToTSender[chainId]["tsender"];
    const approvedAmount = await getApprovedAmount(tSenderAddress);

    console.log(approvedAmount);

    console.log(`"tSenderAddress": ${tSenderAddress}`);
    console.log(`"chainId": ${chainId}`);
  }

  return (
    <div>
      <InputField
        label="Token Address"
        placeholder="0x"
        value={tokenAddress}
        onChange={(e) => setTokenAddress(e.target.value)}
      />
      <InputField
        label="Recipients"
        placeholder="0x12345"
        value={recipents}
        onChange={(e) => setRecipents(e.target.value)}
        large={true}
      />
      <InputField
        label="amount"
        placeholder="100"
        value={amounts}
        onChange={(e) => setAmounts(e.target.value)}
        large={true}
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
      >
        Send
      </button>
    </div>
  );
}
