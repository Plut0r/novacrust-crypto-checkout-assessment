"use client"

import { useEffect, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Header } from "./components/header"
import { CheckoutLabel } from "./components/checkout-label"
import { SelectDropdown } from "./components/select-dropdown"
import { nigerianBanksOptions } from "./constants/data"
import { cn } from "@/lib/utils"
import { BankDetailsFormValues, bankDetailsSchema } from "./lib/checkout-schema"
import { BANK_DETAILS_STORAGE_KEY, getDetailsFromStorage, saveDetailsToStorage } from "./lib/storage"
import { useRouter } from "next/navigation"

export function BankDetailsPage() {
    const [showAccountName, setShowAccountName] = useState(false);
    const [loadingName, setLoadingName] = useState(false);

    const router = useRouter();

    const form = useForm<BankDetailsFormValues>({
        resolver: zodResolver(bankDetailsSchema),
        defaultValues: {
            bank: "",
            accountNumber: "",
            accountName: "",
        },
    });

    const bank = useWatch({
        control: form.control,
        name: "bank",
    });

    const accountNumber = useWatch({
        control: form.control,
        name: "accountNumber",
    });


    /* Restore from localStorage */
    useEffect(() => {
        const stored = getDetailsFromStorage<BankDetailsFormValues>(BANK_DETAILS_STORAGE_KEY)
        if (stored) {
            form.reset({ ...form.getValues(), ...stored })
        }
    }, [form])

    useEffect(() => {
        if (bank && accountNumber?.length === 10) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setLoadingName(true)
            setShowAccountName(false)

            const timer = setTimeout(() => {
                form.setValue("accountName", "ZAINAB OGUNOLA")
                setLoadingName(false)
                setShowAccountName(true)
            }, 1200)

            return () => clearTimeout(timer)
        }

        // reset if user edits
        setShowAccountName(false)
        setLoadingName(false)
        form.setValue("accountName", "")
    }, [bank, accountNumber, form])

    async function onSubmit(values: BankDetailsFormValues) {
        // mimic account name resolution
        const payload = {
            ...values,
            accountName: values.accountName || "ZAINAB OGUNOLA",
        }

        saveDetailsToStorage(payload, BANK_DETAILS_STORAGE_KEY)

        // mimic loading
        await new Promise((resolve) => setTimeout(resolve, 1500));

        router.push('/recipient-details');
    }

    return (
        <>
            <Header title="Bank Details" />

            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className={cn(
                        "mt-10 flex-1 flex flex-col space-y-8",
                        form.formState.isSubmitting && "pointer-events-none opacity-70"
                    )}
                >
                    {/* Bank */}
                    <FormField
                        control={form.control}
                        name="bank"
                        render={({ field, fieldState }) => (
                            <SelectDropdown
                                label="Bank"
                                placeholder="Select an option"
                                options={nigerianBanksOptions}
                                value={field.value}
                                onChange={field.onChange}
                                error={fieldState.error?.message}
                            />
                        )}
                    />

                    {/* Account Number */}
                    <FormField
                        control={form.control}
                        name="accountNumber"
                        render={({ field }) => (
                            <FormItem>
                                <CheckoutLabel label="Account number" />
                                <FormControl>
                                    <Input
                                        {...field}
                                        inputMode="numeric"
                                        maxLength={10}
                                        placeholder="Enter your account number"
                                        className="rounded-[30px] border-border-2 h-15 px-4 text-sm"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Loading spinner */}
                    {loadingName && (
                        <div className="flex items-center justify-center gap-2 py-4">
                            <Loader2 className="h-5 w-5 animate-spin text-primary" />
                            <span className="text-sm text-grey">
                                Resolving account name…
                            </span>
                        </div>
                    )}

                    {/* Account name field */}
                    {showAccountName && (
                        <FormField
                            control={form.control}
                            name="accountName"
                            render={({ field }) => (
                                <FormItem>
                                    <CheckoutLabel label="Account name" />
                                    <FormControl>
                                        <Input
                                            {...field}
                                            readOnly
                                            className="rounded-[30px] border-border-2 h-15 px-4 text-sm bg-tab-inactive-bg uppercase"
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    )}

                    <Button
                        type="submit"
                        className="w-full mt-auto h-fit font-instrument-sans py-5 rounded-[30px] font-bold bg-primary text-button-color"
                        disabled={form.formState.isSubmitting}
                    >
                        {form.formState.isSubmitting ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Processing...
                            </span>
                        ) : (
                            "Next"
                        )}
                    </Button>
                </form>
            </Form>
        </>
    )
}
