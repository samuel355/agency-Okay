import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms governing your use of the LuxeEstate Africa website and services.",
  alternates: { canonical: "/terms-and-conditions" }
};

export default function TermsPage() {
  return (
    <Section className="!pt-36">
      <Container className="max-w-3xl">
        <h1 className="font-serif text-3xl font-semibold text-navy-950 md:text-4xl">Terms and Conditions</h1>
        <p className="mt-2 text-sm text-slate-muted">Last updated: January 2026</p>

        <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-muted">
          <p>
            These Terms and Conditions (&ldquo;Terms&rdquo;) govern your access to and use of the LuxeEstate Africa
            website and platform. By accessing our site, creating an account, or submitting an enquiry, you agree to
            be bound by these Terms.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">1. Use of the Platform</h2>
          <p>
            You may use our platform to browse property and land listings, submit enquiries, schedule appointments,
            and manage your account. You agree to provide accurate information and not to misuse the platform for
            unlawful purposes, including submitting false listings or fraudulent enquiries.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">2. Listings and Accuracy</h2>
          <p>
            While we take reasonable steps to verify listing information, including title status and land
            boundaries, all listings are subject to change and independent verification before any transaction.
            LuxeEstate Africa does not guarantee the availability, condition, or final price of any listed property
            or land parcel.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">3. Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all activity
            under your account. Notify us immediately of any unauthorised use of your account.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">4. Fees and Services</h2>
          <p>
            Fees for brokerage, legal, surveying, valuation, and advisory services are agreed separately with our
            team prior to engagement and are not determined by use of the website alone.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">5. Intellectual Property</h2>
          <p>
            All content on this platform, including text, images, logos, and software, is owned by or licensed to
            LuxeEstate Africa and may not be reproduced without our prior written consent.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">6. Limitation of Liability</h2>
          <p>
            LuxeEstate Africa shall not be liable for any indirect, incidental, or consequential damages arising
            from your use of the platform, to the fullest extent permitted under Ghanaian law.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">7. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the Republic of Ghana, and any disputes shall be subject to the
            exclusive jurisdiction of the Ghanaian courts.
          </p>

          <h2 className="font-serif text-xl font-semibold text-navy-950">8. Contact Us</h2>
          <p>For questions about these Terms, contact us at legal@luxeestate.africa.</p>
        </div>
      </Container>
    </Section>
  );
}
