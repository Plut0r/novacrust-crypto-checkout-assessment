# Crypto Checkout Experience

This project is a simple responsive crypto checkout experience built as part of Novacrust frontend assessment.

## Live Demo

[View deployed project on Vercel](https://novacrust-crypto-checkout-assessmen.vercel.app/)

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- React Hook Form
- Zod (schema-based validation)

## Features

- Multi-step checkout flow
- Reusable and composable UI components
- Form state management with React Hook Form
- Schema validation with Zod
- Inline error messages and validation feedback
- Simulated loading states for async-like interactions
- LocalStorage persistence between steps
- Searchable dropdowns with selected state handling

## State Management

Local component state is used where appropriate. LocalStorage is used to persist checkout data between steps. On successful completion of the flow, stored data is cleared.

**Note:** For a production-grade application, I would use a global state manager such as Zustand to handle checkout state across routes more predictably.

## UX Decisions & Assumptions

### Account Name Resolution

The account name field is only shown after a bank and valid account number are provided. A loading spinner is displayed before revealing the account name. This mimics real-world Nigerian banking flows where account details are resolved after validation.

### Dropdown Search

- Dropdown options are filtered when a search term is provided
- When the search field is empty, the full list is displayed
- A selected state is visually indicated for clarity
- Default values are included as part of the options to simplify state handling

## Tradeoffs Made

- LocalStorage was used instead of a global store for simplicity

## Running the Project

```bash
npm install
npm run dev
```
