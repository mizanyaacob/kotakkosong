import type { Metadata } from 'next'
import { PolicyPage } from '@/components/privacy/PolicyPage'

export const metadata: Metadata = {
  title: 'Raya Rumble Privacy Policy',
  description:
    'How the Raya Rumble mobile game uses information: no account, no ads, optional Supporter packages, and what Epic Online Services and Unity receive.',
  alternates: {
    canonical: '/privacy/raya-rumble',
    languages: { en: '/privacy/raya-rumble', ms: '/privacy/raya-rumble/ms' },
  },
}

export default function RayaRumblePrivacyPage() {
  return <PolicyPage lang="en" label="Privacy Policy" other={{ href: '/privacy/raya-rumble/ms', name: 'Bahasa Melayu' }} />
}
