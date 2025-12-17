import Image from "next/image";
import { DetailsSection } from "./payment-confirmation";
import Link from "next/link";

export function SuccessPage() {
    return (
        <>
            <Image src="/images/logo.svg" alt="Novacrust logo" width={177} height={24} className="mx-auto" />
            <Image src={'/images/check-icon.svg'} alt="a check icon" width={80} height={80} className="aspect-square mt-16.5 mx-auto" />
            <h3 className="mt-8 text-2xl font-medium text-black-101 text-center">
                Your transaction is processing.
            </h3>
            <p className="mt-2 text-[20px] text-grey-101 text-center">The recipient will receive it shortly.</p>
            <div className="mt-10 mb-15 rounded-[10px] py-4 px-6 bg-currency-bg-color">
                <DetailsSection title="Transaction ID" value="NC123456789" isCopy />
            </div>
            <Link href={'/'} className="font-instrument-sans text-primary font-bold text-center">Go back to home</Link>
        </>
    )
}