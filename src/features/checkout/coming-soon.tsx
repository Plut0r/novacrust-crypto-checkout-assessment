import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";

export function ComingSoon({ title }: { title: string }) {
    const [email, setEmail] = useState('');

    return (
        <div className="mt-20">
            <h3 className="text-primary text-[32px] font-medium text-center">Coming Soon!</h3>
            <p className="mt-4 text-[20px] text-grey-101 text-center">{title} is almost here.<br />
                Enter your email and we&apos;ll let you know the moment it&apos;s live.</p>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    toast.info("Thanks for submitting your email. We'll notify you as soon as this feature is live. Stay tuned!");
                    setEmail("")
                }}
                className="mt-7.5"
            >
                <Label className="text-primary font-medium">Email</Label>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-4 py-4 px-6 rounded-[30px] border-border-2 h-15 text-primary placeholder:text-grey" placeholder="Enter your email" />

                <Button disabled={!email || !email.includes('@')} className="mt-20 w-full h-fit rounded-[30px] bg-primary py-5 font-bold text-button-color">Update me</Button>
            </form>
        </div>
    )
}