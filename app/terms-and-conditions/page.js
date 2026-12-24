import TermsAndConditionsPageClient from '../TermsAndConditionsPageClient';

export const metadata = {
  title: 'Terms & Conditions - Studio Michi',
  description: 'Read the terms and conditions governing Studio Michi flower orders, event inquiries, and website use.',
  alternates: { canonical: '/terms-and-conditions/' },
};

export default function TermsAndConditionsPage() {
  return <TermsAndConditionsPageClient />;
}
