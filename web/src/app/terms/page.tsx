import type { Metadata } from "next";
import LegalPage, { LEGAL_CONTACT_EMAIL } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use — Learn Python",
  description:
    "The rules for using Learn Python: acceptable use, content, AI features, and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <section>
        <h2>The service</h2>
        <p>
          Learn Python is a free learning platform offering Python lessons,
          video courses, a browser code editor and AI study help. By using
          the site you agree to these terms and to our{" "}
          <a href="/privacy">Privacy Policy</a>. If you do not agree, do not
          use the site.
        </p>
      </section>
      <section>
        <h2>Your account</h2>
        <ul>
          <li>Keep your password and two-factor codes to yourself.</li>
          <li>You are responsible for activity under your account.</li>
          <li>
            If you connect GitHub or save an API key, you confirm you have
            the right to use it.
          </li>
          <li>
            You can delete your account at any time in{" "}
            <a href="/settings">Settings</a>.
          </li>
        </ul>
      </section>
      <section>
        <h2>Acceptable use</h2>
        <ul>
          <li>No attacking, scraping at abusive rates, or bypassing rate limits or access controls.</li>
          <li>No using the AI features to generate unlawful, harmful or infringing content.</li>
          <li>No impersonating others or misrepresenting your identity.</li>
          <li>No uploading or committing content you do not have rights to.</li>
        </ul>
        <p>We may suspend or remove accounts that break these rules.</p>
      </section>
      <section>
        <h2>Content</h2>
        <p>
          Lessons, videos and other course material belong to their
          respective creators and are provided for personal learning. Code
          you write in the editor is yours. AI-generated answers may be
          wrong — verify before relying on them, especially for exams or
          production use.
        </p>
      </section>
      <section>
        <h2>Copyright complaints</h2>
        <p>
          If you believe content on the site infringes your copyright, email{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>{" "}
          with the work, the URL, and your contact details, and we will
          review and remove infringing material where appropriate.
        </p>
      </section>
      <section>
        <h2>No warranty; liability</h2>
        <p>
          The site is provided &quot;as is&quot;, free of charge, without
          warranties of any kind. To the extent permitted by law, we are not
          liable for indirect or consequential loss arising from use of the
          site, including lost work — keep your own copies of code that
          matters to you.
        </p>
      </section>
      <section>
        <h2>Changes and governing law</h2>
        <p>
          We may update these terms or the service at any time; the date at
          the top shows the latest version. These terms are governed by the
          laws of India. Questions:{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
