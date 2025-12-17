import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Props } from "../types";

export function AmountSelector({ options, value, onChange, readOnlyAmount, amount, onAmountChange, error }: Props) {
    const [open, setOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const selected = options.find((o) => o.value === value);

    const filteredOptions = options.filter((option) =>
        option.label
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    )

    return (
        <>
            <div className={cn("p-6 w-full rounded-[30px] border border-border-2 space-y-2",
                error && "border-destructive"
            )}>
                <p className="font-medium text-grey">You pay</p>
                <div className="flex items-center justify-between gap-3">
                    {readOnlyAmount ? (
                        <p className="text-xl font-semibold">{amount}</p>
                    ) : (
                        <Input
                            value={amount}
                            onChange={(e) => onAmountChange?.(e.target.value)}
                            className="border-none shadow-none p-0 text-2xl! font-semibold! text-black-101 focus-visible:ring-0"
                        />
                    )}

                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                type="button"
                                variant="outline"
                                className={cn(
                                    "w-fit py-2 px-3 rounded-4xl gap-1 bg-currency-bg-color border-border-2"
                                )}
                            >
                                {selected && (
                                    <>
                                        <Image src={selected.image!} alt={selected.label} width={selected.imgWidth} height={selected.imgHeight} className="object-cover aspect-square" />
                                        <p className="text-sm font-medium text-primary">{selected.label}</p>
                                    </>
                                )}
                                <ChevronDown size={20} className="text-primary" />
                            </Button>
                        </PopoverTrigger>

                        <PopoverContent align="end" className="w-66 py-4 px-3 rounded-4xl space-y-2">
                            <Input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="rounded-4xl border-border-2 w-full h-11 py-3 px-4 text-sm placeholder:text-grey" placeholder="Search" />
                            {filteredOptions.map((option) => (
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
                </div>
            </div>
            {error && <p className="text-xs text-destructive">{error}</p>}
        </>
    )
}