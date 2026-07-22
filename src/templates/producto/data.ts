import type { BrandConfig, CtaItem, NavItem, SocialLink } from '../_shared/types';
import { dataEs } from './locales/es';
import { dataEn } from './locales/en';

export interface FeatureItem {
  icon: string;
  title: string;
  description: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: CtaItem;
  highlighted?: boolean;
  badge?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ProductoData {
  brand: BrandConfig;
  nav: NavItem[];
  navCta?: CtaItem;
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    primaryCta: CtaItem;
    secondaryCta?: CtaItem;
    socialProof: string;
  };
  trustedBy: {
    label: string;
    logos: string[];
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tiers: PricingTier[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  ctaFinal: {
    title: string;
    subtitle: string;
    primaryCta: CtaItem;
    secondaryCta?: CtaItem;
  };
  footer: {
    description: string;
    socials: SocialLink[];
    copyright: string;
    columns: { title: string; links: { label: string; href: string }[] }[];
  };
}

export const currentLocale = import.meta.env.PUBLIC_LOCALE === 'en' ? 'en' : 'es';
export const data: ProductoData = currentLocale === 'en' ? dataEn : dataEs;
