"use client"

import { cn } from "@/lib/utils"
import { TABS } from "../constants/data";

interface Props {
    activeTab: string;
    setActiveTab: React.Dispatch<React.SetStateAction<string>>
}

export function CheckoutTabs({ activeTab, setActiveTab }: Props) {
    return (
        <div className="w-full flex gap-1 rounded-[30px] bg-tab-inactive-bg p-1">
            {TABS.map((tab) => {
                const isActive = activeTab === tab.value

                return (
                    <button
                        key={tab.value}
                        type="button"
                        disabled={tab.disabled}
                        onClick={() => setActiveTab(tab.value)}
                        className={cn(
                            "flex-1 rounded-[30px] px-4 py-2 text-sm font-medium transition",
                            isActive
                                ? "bg-primary text-tab-active-color shadow-sm"
                                : "text-tab-inactive-color hover:text-foreground",
                        )}
                    >
                        {tab.label}
                    </button>
                )
            })}
        </div>
    )
}
