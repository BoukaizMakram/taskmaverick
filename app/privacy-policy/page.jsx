import LegalDocument, { WEBSITE_NOTICE } from '@/components/LegalDocument';
import { PRIVACY_POLICIES } from '@/lib/legal/privacyPolicies.mjs';

export const metadata = {
  title: 'Privacy Policy · Taskmaverick',
  description: 'How Taskmaverick collects, uses and protects your personal information.',
};

// The company's Privacy Policy (lib/legal/privacyPolicies.mjs, word for word), with what this website itself collects on top (WEBSITE_NOTICE).
// The Terms (app/terms/page.jsx 6.3) link here. A public page: proxy.js lists it.
export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      policy={PRIVACY_POLICIES['privacy-policy']}
      title="Privacy Policy"
      updated="Last updated: July 2, 2021"
      notice={WEBSITE_NOTICE}
      related={[['/privacy-policy-california', 'California Privacy Notice'], ['/privacy-policy-gdpr', 'GDPR Privacy Policy (EU / EEA)'], ['/terms', 'Terms of Service']]}
    />
  );
}
