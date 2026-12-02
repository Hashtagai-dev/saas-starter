export type Feature = 'api' | 'export' | 'sso' | 'audit_export';
export type Limit = 'projects' | 'members';

export interface Plan {
  code: 'free' | 'pro' | 'scale';
  features: Feature[];
  /** null = unlimited */
  limits: Record<Limit, number | null>;
  /** Provider price ids per interval; prices themselves live in the provider. */
  priceIds: { month?: string; year?: string };
}

export const PLANS: Record<Plan['code'], Plan> = {
  free: { code: 'free', features: [], limits: { projects: 3, members: 2 }, priceIds: {} },
  pro: {
    code: 'pro',
    features: ['api', 'export'],
    limits: { projects: 50, members: 20 },
    priceIds: { month: process.env.PRICE_PRO_MONTH, year: process.env.PRICE_PRO_YEAR },
  },
  scale: {
    code: 'scale',
    features: ['api', 'export', 'sso', 'audit_export'],
    limits: { projects: null, members: null },
    priceIds: { month: process.env.PRICE_SCALE_MONTH },
  },
};
