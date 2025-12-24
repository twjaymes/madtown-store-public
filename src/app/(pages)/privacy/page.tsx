import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPage() {
  return (
    <article className="space-y-6">
      <h1 className="font-headline text-4xl font-bold">Privacy Policy</h1>
      <p>
        Your privacy is important to us. It is Liminal Threads' policy to respect your privacy
        regarding any information we may collect from you across our website.
      </p>
      <h2 className="text-2xl font-bold pt-4">1. Information we collect</h2>
      <p>
        We only ask for personal information when we truly need it to provide a service to you. We
        collect it by fair and lawful means, with your knowledge and consent. We also let you know
        why we’re collecting it and how it will be used.
      </p>
      <h2 className="text-2xl font-bold pt-4">2. How we use your information</h2>
      <p>
        We only retain collected information for as long as necessary to provide you with your
        requested service. What data we store, we’ll protect within commercially acceptable means
        to prevent loss and theft, as well as unauthorized access, disclosure, copying, use or
        modification.
      </p>
      <h2 className="text-2xl font-bold pt-4">3. Cookies</h2>
      <p>
        We use cookies to help improve your experience of our website. This cookie policy is part
        of Liminal Threads' privacy policy, and covers the use of cookies between your device and
        our site.
      </p>
      <h2 className="text-2xl font-bold pt-4">4. Third-party services</h2>
      <p>
        We may employ third-party companies and individuals on our websites - for example,
        analytics providers and content partners. These third parties have access to your
        personal information only to perform specific tasks on our behalf, and are obligated not
        to disclose or use it for any other purpose.
      </p>
      <h2 className="text-2xl font-bold pt-4">5. Links to other sites</h2>
      <p>
        Our website may link to external sites that are not operated by us. Please be aware that
        we have no control over the content and practices of these sites, and cannot accept
        responsibility or liability for their respective privacy policies.
      </p>
      <p>This policy is effective as of 1 January 2024.</p>
    </article>
  );
}
