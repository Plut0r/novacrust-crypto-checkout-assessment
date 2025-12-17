import { z } from "zod";

export const checkoutSchema = z.object({
  payAmount: z
    .string()
    .min(1, "Enter an amount")
    .refine((v) => !isNaN(Number(v)), "Amount must be a number"),
  payFrom: z.string().min(1, "Select a payment source"),
  payCurrency: z.string().min(1),
  receiveCurrency: z.string().min(1),
  payTo: z.string().min(1, "Select a destination"),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const bankDetailsSchema = z.object({
  bank: z.string().min(1, "Please select a bank"),

  accountNumber: z
    .string()
    .min(10, "Account number must be 10 digits")
    .max(10, "Account number must be 10 digits")
    .regex(/^\d+$/, "Account number must be numeric"),

  accountName: z.string().min(1),
});

export type BankDetailsFormValues = z.infer<typeof bankDetailsSchema>;

export const recipientDetailsSchema = z.object({
  recipientEmail: z
    .string()
    .min(1, "Email must be valid")
    .refine((v) => v.includes("@"), "Email must include '@'"),
  recipientNumber: z
    .string()
    .min(11, "Phone number must be 11 digits")
    .max(11, "Phone number must be 11 digits")
    .regex(/^\d+$/, "Phone number must be numeric"),
});

export type RecipientDetailsFormValues = z.infer<typeof recipientDetailsSchema>;
