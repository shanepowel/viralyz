export const flags = {
  /**
   * Shows the credit packs on /pricing. Set NEXT_PUBLIC_PAYMENTS_LIVE=true
   * once Stripe is configured in the app (viralyzapp STRIPE_* env vars).
   */
  paymentsLive: process.env.NEXT_PUBLIC_PAYMENTS_LIVE === "true",
  apiDocsLive: false,
  helpCenterLive: false,
} as const;
