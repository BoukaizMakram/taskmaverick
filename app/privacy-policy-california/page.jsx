import LegalDocument from '@/components/LegalDocument';
import { PRIVACY_POLICIES } from '@/lib/legal/privacyPolicies.mjs';

export const metadata = {
  title: 'California Privacy Notice · Taskmaverick',
  description: 'The privacy notice for California residents, under the California Consumer Privacy Act.',
};

// The company's California supplement (lib/legal/privacyPolicies.mjs, word for word). The Terms (app/terms/page.jsx 6.5) link here. A public page: proxy.js lists it.
export default function CaliforniaPrivacyPage() {
  return (
    <LegalDocument
      policy={PRIVACY_POLICIES['privacy-policy-california']}
      title="Privacy Statement — California"
      updated="Revised Date: July 2, 2021"
      related={[['/privacy-policy', 'Privacy Policy'], ['/privacy-policy-gdpr', 'GDPR Privacy Policy (EU / EEA)'], ['/terms', 'Terms of Service']]}
    />
  );
}
