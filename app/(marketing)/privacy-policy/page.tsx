import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How LuxeEstate Africa collects, uses, and protects your personal information.",
  alternates: { canonical: "/privacy-policy" }
};

export default function PrivacyPolicyPage() {
  return (
    <Section className="!pt-36">
      <Container className="max-w-3xl">
        <h1 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-muted">Last updated: January 2026</p>

        <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-muted">
          <p>
            LuxeEstate Africa (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) respects your privacy and is
            committed to protecting the personal information you share with us when you use our website, submit an
            enquiry, register for an account, or engage our real estate services. This Privacy Policy explains what
            information we collect, how we use it, and the choices available to you.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">1. Information We Collect</h2>
          <p>
            We collect information you provide directly, such as your name, email address, phone number, and any
            details submitted through enquiry, registration, appointment, or career application forms. We also
            collect information automatically, including pages visited, device and browser type, and general
            location data, to help us improve our platform.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">2. How We Use Your Information</h2>
          <p>
            We use your information to respond to enquiries, process account registrations, match you with agents
            and listings, schedule appointments, send requested newsletters and market updates, and improve our
            website and services. We do not sell your personal information to third parties.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">3. Sharing of Information</h2>
          <p>
            We may share your information with agents, legal partners, or surveyors directly involved in fulfilling
            your request, and with service providers who help us operate our platform under confidentiality
            obligations. We may also disclose information where required by Ghanaian law or to protect our legal
            rights.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">4. Data Security</h2>
          <p>
            We apply industry-standard technical and organisational safeguards, including encrypted password
            storage and access-controlled dashboards, to protect your personal information against unauthorised
            access, loss, or misuse.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">5. Your Rights</h2>
          <p>
            Under the Ghana Data Protection Act, 2012 (Act 843), you have the right to access, correct, or request
            deletion of your personal information, and to withdraw consent to marketing communications at any time
            by using the unsubscribe link in our emails or contacting us directly.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">6. Cookies</h2>
          <p>
            We use cookies and similar technologies to keep you signed in, remember your preferences, and understand
            how our website is used. You can control cookies through your browser settings.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">7. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Material changes will be reflected by an updated
            revision date at the top of this page.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">8. Contact Us</h2>
          <p>
            For questions about this Privacy Policy or to exercise your data rights, contact us at
            privacy@luxeestate.africa.
          </p>
        </div>
      </Container>
    </Section>
  );
}
