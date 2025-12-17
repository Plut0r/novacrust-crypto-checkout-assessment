import { Tab } from "../types";

export const TABS: Tab[] = [
  { label: "Crypto to cash", value: "crypto-cash" },
  { label: "Cash to crypto", value: "cash-crypto" },
  { label: "Crypto to fiat", value: "crypto-fiat" },
];

export const payFromOptions = [
  {
    label: "Metamask",
    value: "metamask",
    image: "/images/metamask.svg",
    imgWidth: 24,
    imgHeight: 24,
  },
  {
    label: "Rainbow",
    value: "rainbow",
    image: "/images/rainbow.svg",
    imgWidth: 24,
    imgHeight: 24,
  },
  {
    label: "WalletConnect",
    value: "walletconnect",
    image: "/images/wallet-connect.svg",
    imgWidth: 32,
    imgHeight: 32,
  },
  {
    label: "Other Crypto Wallets (Binance, Conibase, Bybit etc)",
    value: "others",
    image: "/images/other-crypto.svg",
    imgWidth: 24,
    imgHeight: 24,
  },
];

export const payToOptions = [
  { label: "Bank Transfer", value: "bank" },
  { label: "Mobile Money", value: "mobile" },
];

export const cryptoAssetOptions = [
  {
    label: "ETH",
    value: "eth",
    image: "/images/eth.svg",
    imgWidth: 20,
    imgHeight: 20,
  },
  {
    label: "USDT - CELO",
    value: "usdt_celo",
    image: "/images/usdt-celo.svg",
    imgWidth: 24,
    imgHeight: 24,
  },
  {
    label: "USDT - TON",
    value: "usdt_ton",
    image: "/images/usdt-ton.svg",
    imgWidth: 24,
    imgHeight: 24,
  },
  {
    label: "USDT - BNB",
    value: "usdt_bnb",
    image: "/images/usdt-bnb.svg",
    imgWidth: 32,
    imgHeight: 32,
  },
];

export const fiatCurrencyOptions = [
  {
    label: "NGN",
    value: "ngn",
    image: "/images/ngn.svg",
    imgWidth: 20,
    imgHeight: 20,
  },
  {
    label: "USD",
    value: "usd",
    image: "/images/ngn.svg",
    imgWidth: 20,
    imgHeight: 20,
  },
];

export const nigerianBanksOptions = [
  { label: "Access Bank", value: "access_bank" },
  { label: "First Bank of Nigeria", value: "first_bank" },
  { label: "Guaranty Trust Bank (GTBank)", value: "gtbank" },
  { label: "United Bank for Africa (UBA)", value: "uba" },
  { label: "Zenith Bank", value: "zenith_bank" },
  { label: "Fidelity Bank", value: "fidelity_bank" },
  { label: "Union Bank of Nigeria", value: "union_bank" },
  { label: "Stanbic IBTC Bank", value: "stanbic_ibtc" },
  { label: "Ecobank Nigeria", value: "ecobank" },
  { label: "Polaris Bank", value: "polaris_bank" },
];
