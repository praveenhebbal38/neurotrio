# **App Name**: NeuroTrio

## Core Features:

- User Authentication: Secure user login with Firebase Auth (Phone OTP or Google Sign-In) and OAuth2.0 support for third-party account linking (mock for demo).
- AI Finance Chat: Chat interface powered by a Large Language Model to answer user's finance-related questions. The LLM will use its tool to fetch user data and will incorporate that data into its response when relevant.
- Financial Insights: Provide actionable financial advice (e.g., Can I afford a loan? How much can I save?) using AI.
- Chart Visualization: Display financial data (savings growth, expenses vs income, loan projections) using charts and graphs.
- Quick Action Buttons: Provide quick buttons for common finance tasks (Check Credit Score, Plan Loan, View SIP Growth, Monthly Budget).
- Financial Jargon Explainer: AI-powered explanations of financial terms in plain English.
- Data Encryption: All sensitive data (tokens, balances, PII) encrypted with Google Cloud KMS.

## Style Guidelines:

- Primary color: Soft blue (#90CAF9) for trustworthiness and tranquility.
- Background color: Very light blue (#E3F2FD).
- Accent color: Pale violet (#B39DDB) for highlights and calls to action.
- Body and headline font: 'Inter' sans-serif font to ensure legibility and a modern look. Note: currently only Google Fonts are supported.
- Use clean and modern icons to represent financial concepts and actions.
- Mobile-friendly responsive layout that adapts to different screen sizes.
- Subtle animations and transitions to enhance user experience.