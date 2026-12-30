import type { Metadata } from 'next'
import { PolicyPage } from '@/components/privacy/PolicyPage'

export const metadata: Metadata = {
  title: 'Dasar Privasi Raya Rumble',
  description:
    'Cara permainan mudah alih Raya Rumble menggunakan maklumat: tiada akaun, tiada iklan, pakej Supporter pilihan, dan apa yang diterima oleh Epic Online Services dan Unity.',
  alternates: {
    canonical: '/privacy/raya-rumble/ms',
    languages: { en: '/privacy/raya-rumble', ms: '/privacy/raya-rumble/ms' },
  },
}

export default function RayaRumblePrivacyPageMs() {
  return <PolicyPage lang="ms" label="Dasar Privasi" other={{ href: '/privacy/raya-rumble', name: 'English' }} />
}
