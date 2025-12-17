import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function Header({ title }: { title: string }) {
    const router = useRouter();
    return (
        <div onClick={() => router.back()} className="flex justify-between items-center">
            <ArrowLeft size={24} />
            <p className="text-primary text-[20px] font-medium">{title}</p>
            <div></div>
        </div>
    )
}