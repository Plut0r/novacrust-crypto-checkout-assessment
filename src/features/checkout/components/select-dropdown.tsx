"use client"

import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import Image from "next/image"
import { useState } from "react"
import { Props } from "../types"
import { CheckoutLabel } from "./checkout-label"

export function SelectDropdown({
    label,
    placeholder,
    value,
    options,
    onChange,
    error,
}: Props) {
    const [open, setOpen] = useState(false);

    const selected = options.find((o) => o.value === value);

    return (
        <div className="space-y-4">
            <CheckoutLabel label={label} />

            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        type="button"
                        variant="outline"
                        className={cn(
                            "w-full h-15 p-6 rounded-[30px] justify-between bg-white border-border-2 text-primary",
                            error && "border-destructive"
                        )}
                    >
                        {selected ? selected.label : placeholder}
                        <ChevronDown size={20} className="text-primary" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-84 sm:w-116 md:w-116 py-4 px-3 rounded-4xl space-y-2">
                    {options.map((option) => (
                        <div
                            key={option.value}
                            onClick={() => (
                                onChange(option.value),
                                setOpen(false)
                            )}
                            className={cn("cursor-pointer p-3 flex items-center gap-2 hover:bg-hover-color rounded-2xl text-primary",
                                selected?.value === option.value && 'bg-primary hover:bg-primary text-white'
                            )}
                        >
                            {option.image && (
                                <Image src={option.image} alt={option.label} width={option.imgWidth} height={option.imgHeight} className="object-cover aspect-square" />
                            )}
                            <p className="text-sm font-medium">{option.label}</p>
                        </div>
                    ))}
                </PopoverContent>
            </Popover>

            {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
    )
}
