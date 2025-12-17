'use client';

import { Copy, Info, Loader2 } from "lucide-react";
import { Header } from "./components/header";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { clearDetailsStorage } from "./lib/storage";

export const DetailsSection = ({ title, value, isCopy = false }: { title: string; value: string; isCopy?: boolean }) => {
    return (
        <div className="flex items-center justify-between">
            <p className="text-sm text-grey-101">{title}</p>
            <div className="flex items-center gap-2 text-primary">
                <p>{value}</p>
                {isCopy && (
                    <div className="cursor-pointer"><Copy size={24} /></div>
                )}
            </div>
        </div>
    )
}

export function PaymentConfirmationPage() {
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();

    return (
        <>
            <Header title="Send ETH to the address below" />

            <div className="mt-8 w-fit mx-auto bg-button-color rounded-[30px] py-2 px-4 border border-border-1 flex items-center gap-2 text-primary">
                <p className="font-medium">4LiV4YjbxsL6739MKghUd</p>

                <div className="cursor-pointer"><Copy size={24} /></div>
            </div>

            <div className="mt-16 py-4 px-6 rounded-[10px] bg-currency-bg-color flex flex-col gap-6">
                <DetailsSection title="Amount to send" value="100 ETH" isCopy />
                <DetailsSection title="Network" value="ETH" />
                <DetailsSection title="Wallet" value="Other" />
            </div>

            <div className="mt-6 flex gap-2">
                <Info size={24} className="text-primary" />
                <p className="text-sm text-grey-101">Only send {"{USDT}"} to this address. Ensure the sender is on the {"{CELO}"} network otherwise you might lose your deposit</p>
            </div>

            <Button
                type="submit"
                className="w-full mt-auto h-fit font-instrument-sans py-5 rounded-[30px] font-bold bg-primary text-button-color"
                disabled={isLoading}
                onClick={() => {
                    setIsLoading(true);
                    setTimeout(() => {
                        setIsLoading(false);
                        clearDetailsStorage();
                        router.push('/success');
                    }, 1500)
                }}
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Processing...
                    </span>
                ) : (
                    "I have sent it"
                )}
            </Button>
        </>
    )
}