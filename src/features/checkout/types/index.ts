export type Tab = {
    label: string
    value: string
    disabled?: boolean
}

export type Option = {
    label: string;
    value: string;
    image?: string;
    imgWidth?: number;
    imgHeight?: number;
}

export type Props = {
    label: string;
    placeholder?: string;
    value?: string;
    options: Option[];
    onChange: (value: string) => void;
    error?: string;
    readOnlyAmount?: boolean;
    amount?: string;
    onAmountChange?: (value: string) => void;
}