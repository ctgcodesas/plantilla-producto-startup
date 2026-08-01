import type { ProductoData } from '../data';

export const dataEn: ProductoData = {
  brand: {
    name: 'Cobralia',
    initial: 'C',
    tagline: 'Invoice, collect, and grow',
  },
  nav: [
    { label: 'Product', href: '#producto' },
    { label: 'How it Works', href: '#como-funciona' },
    { label: 'Pricing', href: '#precios' },
    { label: 'FAQ', href: '#faq' },
  ],
  navCta: { label: 'Get Started Free', href: '#precios' },
  hero: {
    eyebrow: 'DIAN E-Invoicing Platform',
    title: 'Invoice, collect payments, and stay compliant',
    titleAccent: 'in minutes.',
    subtitle:
      'The simplest way for entrepreneurs and small businesses in Colombia to handle electronic invoicing and collections. No middlemen, no complex software.',
    primaryCta: { label: 'Get Started Free', href: '#precios' },
    secondaryCta: { label: 'See How it Works', href: '#como-funciona' },
    socialProof: 'Over 2,400 businesses issue invoices with Cobralia',
  },
  trustedBy: {
    label: 'Trusted by teams at',
    // Nombres inventados a propósito: el producto es ficticio y poner marcas
    // reales insinuaría que lo usan.
    logos: ['Distrimar', 'Kaviva', 'Nodo Verde', 'Almacenes Solar', 'Textiles Yuma', 'Grupo Sabana'],
  },
  features: {
    eyebrow: 'Product',
    title: 'Everything you need for hassle-free invoicing',
    subtitle: 'Built from the ground up for modern Latin American businesses.',
    items: [
      {
        icon: 'file-check-2',
        title: 'DIAN Electronic Invoicing',
        description: 'Issue official electronic invoices and credit notes compliant with Resolution 0042. Instant validation.',
      },
      {
        icon: 'credit-card',
        title: 'Collect via PSE, Nequi & Daviplata',
        description: 'Your customers pay with one click right from the email invoice. Funds arrive in your account next business day.',
      },
      {
        icon: 'bell-ring',
        title: 'Automated Payment Reminders',
        description: 'Cobralia follows up on overdue balances automatically via email and WhatsApp so you don\'t have to.',
      },
      {
        icon: 'chart-column',
        title: 'Clear Financial Reports',
        description: 'Track sales, accounts receivable, and revenue with intuitive visual charts. Export to Excel anytime.',
      },
      {
        icon: 'users',
        title: 'Multi-User Team Access',
        description: 'Invite your business partners, accountant, or assistants with role-based access permissions.',
      },
      {
        icon: 'smartphone',
        title: 'iOS & Android Mobile App',
        description: 'Create and send invoices on the go directly from your smartphone, even when offline.',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'How it Works',
    title: 'Three simple steps to issue your first invoice',
    subtitle: 'Up and running in less than 15 minutes.',
    steps: [
      {
        title: 'Create your account',
        description: 'All you need is an email address. No credit card, no long-term contracts.',
      },
      {
        title: 'Set up your business',
        description: 'Upload your logo, link your tax authority ID, and add your products or services.',
      },
      {
        title: 'Send and collect',
        description: 'Generate invoices, dispatch via email or WhatsApp, and receive payments straight to your bank.',
      },
    ],
  },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Transparent pricing with zero hidden fees',
    subtitle: 'Start free. Upgrade as your business expands.',
    tiers: [
      {
        name: 'Essential',
        price: '$0',
        period: '/ forever',
        description: 'For solo founders and early-stage projects.',
        features: [
          'Up to 10 invoices per month',
          '1 team seat',
          'DIAN compliant e-invoicing',
          'PSE payment gateway link',
          'Email customer support',
        ],
        cta: { label: 'Start Free', href: '#empezar' },
      },
      {
        name: 'Pro',
        price: '$40,000',
        period: '/ month',
        description: 'For growing businesses and SMBs.',
        features: [
          'Unlimited electronic invoices',
          'Up to 5 team seats',
          'All Essential features included',
          'Nequi & Daviplata collection',
          'Automated WhatsApp reminders',
          'Advanced analytics & reporting',
          'Priority customer support',
        ],
        cta: { label: 'Start 14-Day Free Trial', href: '#empezar' },
        highlighted: true,
        badge: 'Most Popular',
      },
    ],
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Everything you need to know',
    items: [
      {
        q: 'Do I need prior DIAN registration to use Cobralia?',
        a: 'No. We assist you in registering as an electronic invoicer with the tax authority in under 24 hours—100% free of charge.',
      },
      {
        q: 'What happens if I exceed the Essential plan limit?',
        a: 'We will notify you before you reach the limit. You can seamlessly upgrade to Pro or pay a small fee per additional invoice. Zero surprise bills.',
      },
      {
        q: 'Does Cobralia integrate with Colombian banks?',
        a: 'Yes. We connect directly with all major banks via PSE as well as digital wallets Nequi and Daviplata. Funds settle next business day.',
      },
      {
        q: 'What happens to my data if I cancel?',
        a: 'You can export all your invoices, client data, and records to Excel with a single click. Your data belongs to you.',
      },
      {
        q: 'Does Cobralia replace my accountant?',
        a: 'No. Cobralia streamlines billing and collection operations, while generating clean audit logs and reports your accountant can use for tax filings.',
      },
    ],
  },
  ctaFinal: {
    title: 'Start invoicing smarter today',
    subtitle: '14-day free trial on the Pro plan. No credit card required.',
    primaryCta: { label: 'Create Free Account', href: '#empezar' },
    secondaryCta: { label: 'Talk to Sales', href: '#contacto' },
  },
  footer: {
    description: 'Simple, powerful electronic invoicing and billing automation for modern businesses.',
    socials: [
      { type: 'linkedin', url: 'https://linkedin.com' },
      { type: 'twitter', url: 'https://twitter.com' },
      { type: 'instagram', url: 'https://instagram.com' },
    ],
    copyright: '© 2026 Cobralia Inc. All rights reserved.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'Features', href: '#producto' },
          { label: 'Pricing', href: '#precios' },
          { label: 'Changelog', href: '#' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Us', href: '#' },
          { label: 'Blog', href: '#' },
          { label: 'Contact', href: '#' },
        ],
      },
      {
        title: 'Legal',
        links: [
          { label: 'Terms of Service', href: '#' },
          { label: 'Privacy Policy', href: '#' },
          { label: 'Data Protection', href: '#' },
        ],
      },
    ],
  },
};
