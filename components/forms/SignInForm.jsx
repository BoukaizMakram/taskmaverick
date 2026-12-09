// SIGN IN GOES TO THE PRODUCT (security and legal audit of 2026-12-08, L2): this page used to show an email and password form that sent nothing ("this is a
// preview"), so visitors could type their real password into a page that was not the product's. The website keeps no accounts: signing in is done on the
// Taskmaverick app itself, at APP_URL, which this button opens.
export const APP_URL = 'https://app.taskmaverick.com/';

export default function SignInForm() {
  return (
    <div className="auth-form">
      <p className="auth-note">
        Your workspace is on the Taskmaverick app. Sign in there with your work email.
      </p>
      <a className="auth-submit auth-submit-link" href={APP_URL} rel="noopener">
        Continue to Taskmaverick
      </a>
    </div>
  );
}
