import LegalDocument from '@/components/LegalDocument';
import { PRIVACY_POLICIES } from '@/lib/legal/privacyPolicies.mjs';

export const metadata = {
  title: 'GDPR Privacy Policy · Taskmaverick',
  description: 'The privacy policy for the European Union and the European Economic Area, under the GDPR.',
};

// The company's GDPR supplement (lib/legal/privacyPolicies.mjs, word for word). The Terms (app/terms/page.jsx 6.5) link here. A public page: proxy.js lists it.
export default function GdprPrivacyPage() {
  return (
    <LegalDocument
      policy={PRIVACY_POLICIES['privacy-policy-gdpr']}
      title="Privacy Policy under the GDPR"
      updated="Last updated: July 2, 2021"
      related={[['/privacy-policy', 'Privacy Policy'], ['/privacy-policy-california', 'California Privacy Notice'], ['/terms', 'Terms of Service']]}
    />
  );
}
