"use client"

import { useEffect, useMemo, useState } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
    Form,
    FormField,
} from "@/components/ui/form"
import { Button } from "@/components/ui/button"
import { checkoutSchema, CheckoutFormValues } from "./lib/checkout-schema"
import { SelectDropdown } from "./components/select-dropdown"
import { CheckoutTabs } from "./components/checkout-tabs"
import { AmountSelector } from "./components/amount-selector"
import { ComingSoon } from "./coming-soon"
import { cryptoAssetOptions, fiatCurrencyOptions, payFromOptions, payToOptions } from "./constants/data"
import { Loader2 } from "lucide-react"
import { CHECKOUT_STORAGE_KEY, getDetailsFromStorage, saveDetailsToStorage } from "./lib/storage"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
    const [activeTab, setActiveTab] = useState("crypto-cash");
    const router = useRouter();

    const form = useForm<CheckoutFormValues>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            payAmount: "1",
            payFrom: "",
            payTo: "",
            payCurrency: 'eth',
            receiveCurrency: 'ngn',
        },
    })

    const payAmount = useWatch({ control: form.control, name: "payAmount" });
    const payCurrency = useWatch({ control: form.control, name: "payCurrency" });
    const receiveCurrency = useWatch({ control: form.control, name: "receiveCurrency" });

    const receiveAmount = useMemo(() => {
        const value = Number(payAmount)
        if (isNaN(value)) return ""
        return (value * 1500).toFixed(2)
    }, [payAmount])

    useEffect(() => {
        const stored = getDetailsFromStorage<CheckoutFormValues>(CHECKOUT_STORAGE_KEY)

        if (stored) {
            form.reset({
                ...form.getValues(),
                ...stored,
            })
        }
    }, [form])


    async function onSubmit(values: CheckoutFormValues) {
        //  Save to localStorage
        saveDetailsToStorage({
            ...values,
            receiveAmount,
        }, CHECKOUT_STORAGE_KEY);

        // Mimic API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        router.push('/bank-details');
    }

    return (
        <>
            <CheckoutTabs activeTab={activeTab} setActiveTab={setActiveTab} />

            {activeTab === 'crypto-cash' && (
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="mt-10 flex flex-col gap-6">
                        {/* You pay */}
                        <FormField
                            control={form.control}
                            name="payAmount"
                            render={({ field, fieldState }) => (
                                <AmountSelector
                                    label="You pay"
                                    amount={field.value}
                                    onAmountChange={field.onChange}
                                    value={payCurrency}
                                    onChange={(currency) => form.setValue("payCurrency", currency)}
                                    options={cryptoAssetOptions}
                                    error={fieldState.error?.message}
                                />
                            )}
                        />

                        {/* You receive */}
                        <AmountSelector
                            label="You receive"
                            amount={`${receiveAmount}`}
                            value={receiveCurrency}
                            onChange={(currency) => form.setValue("receiveCurrency", currency)}
                            options={fiatCurrencyOptions}
                            readOnlyAmount
                        />

                        {/* Pay from */}
                        <FormField
                            control={form.control}
                            name="payFrom"
                            render={({ field, fieldState }) => (
                                <SelectDropdown
                                    label="Pay from"
                                    placeholder="Select an option"
                                    value={field.value}
                                    options={payFromOptions}
                                    onChange={field.onChange}
                                    error={fieldState.error?.message}
                                />
                            )}
                        />

                        {/* Pay to */}
                        <FormField
                            control={form.control}
                            name="payTo"
                            render={({ field, fieldState }) => (
                                <SelectDropdown
                                    label="Pay to"
                                    placeholder="Select an option"
                                    value={field.value}
                                    options={payToOptions}
                                    onChange={field.onChange}
                                    error={fieldState.error?.message}
                                />
                            )}
                        />

                        <Button
                            type="submit"
                            className="w-full font-instrument-sans py-5 h-fit rounded-[30px] font-bold bg-primary text-button-color mt-4"
                            disabled={form.formState.isSubmitting}
                        >
                            {form.formState.isSubmitting && (
                                <span>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                </span>
                            )}
                            Convert now
                        </Button>
                    </form>
                </Form>
            )}

            {activeTab === 'cash-crypto' && (
                <ComingSoon title="Cash to Crypto" />
            )}

            {activeTab === 'crypto-fiat' && (
                <ComingSoon title="Crypto to Fiat Loan" />
            )}
        </>
        // <Card className="w-160 rounded-[30px] border-border-1 bg-white pt-10 px-16 pb-14 gap-0">
        // </Card>
    )
}
