'use client';

import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Header } from "./components/header";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { RecipientDetailsFormValues, recipientDetailsSchema } from "./lib/checkout-schema";
import { cn } from "@/lib/utils";
import { getDetailsFromStorage, RECIPIENT_DETAILS_STORAGE_KEY, saveDetailsToStorage } from "./lib/storage";
import { useRouter } from "next/navigation";
import { CheckoutLabel } from "./components/checkout-label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";

export function RecipientDetailsPage() {
    const router = useRouter();

    const form = useForm<RecipientDetailsFormValues>({
        resolver: zodResolver(recipientDetailsSchema),
        defaultValues: {
            recipientEmail: '',
            recipientNumber: ''
        },
    });

    /* Restore from localStorage */
    useEffect(() => {
        const stored = getDetailsFromStorage<RecipientDetailsFormValues>(RECIPIENT_DETAILS_STORAGE_KEY)
        if (stored) {
            form.reset({ ...form.getValues(), ...stored })
        }
    }, [form])

    async function onSubmit(values: RecipientDetailsFormValues) {
        // mimic account name resolution
        const payload = {
            ...values,
        }

        saveDetailsToStorage(payload, RECIPIENT_DETAILS_STORAGE_KEY)

        // mimic loading
        await new Promise((resolve) => setTimeout(resolve, 1500));

        router.push('/payment-confirmation');
    }


    return (
        <>
            <Header title="Recipient Page" />

            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className={cn(
                        "mt-10 flex-1 flex flex-col space-y-8",
                        form.formState.isSubmitting && "pointer-events-none opacity-70"
                    )}
                >
                    {/* Email */}
                    <FormField
                        control={form.control}
                        name="recipientEmail"
                        render={({ field }) => (
                            <FormItem>
                                <CheckoutLabel label="Recipient phone number" />
                                <FormControl>
                                    <Input
                                        {...field}
                                        placeholder="Enter recipient email"
                                        className="rounded-[30px] border-border-2 h-15 px-4 text-sm"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Phone Number */}
                    <FormField
                        control={form.control}
                        name="recipientNumber"
                        render={({ field }) => (
                            <FormItem>
                                <CheckoutLabel label="Recipient phone number" />
                                <FormControl>
                                    <Input
                                        {...field}
                                        inputMode="numeric"
                                        maxLength={11}
                                        placeholder="000-000-00000"
                                        className="rounded-[30px] border-border-2 h-15 px-4 text-sm"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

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