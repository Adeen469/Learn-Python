import type { Metadata } from "next";
import LegalPage, { LEGAL_CONTACT_EMAIL } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy — Learn Python",
  description:
    "What data Learn Python collects, why, who processes it, and your rights to access, export and delete it.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>Who we are</h2>
        <p>
          Learn Python (learnpythonprogram.vercel.app) is a free Python
          learning platform run by Ansari Mohammed Adeen Sufyan, India. For
          any privacy question or grievance, contact{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>.
          We aim to respond within 30 days.
        </p>
      </section>
      <section>
        <h2>What we collect and why</h2>
        <ul>
          <li>
            <strong>Account data</strong> — your name and email address, and
            (if you sign in with Google) your Google profile name, email and
            picture. Used only to sign you in and identify your account.
          </li>
          <li>
            <strong>Learning progress</strong> — lessons watched/completed,
            test results, daily study time and streaks, so your progress
            syncs across devices.
          </li>
          <li>
            <strong>Security data</strong> — a hashed password (never the
            password itself), two-factor secrets and backup codes (encrypted
            or hashed), one-time email codes, and sign-in timestamps.
          </li>
          <li>
            <strong>Keys you choose to save</strong> — if you save your own AI
            provider API key (BYOK) or connect a GitHub token, it is stored
            encrypted (AES-256-GCM) and used only for the feature you saved
            it for. You can remove it at any time in the app.
          </li>
          <li>
            <strong>Technical data</strong> — IP address and request metadata
            used for rate limiting and abuse prevention, and cookieless,
            aggregate page-view analytics. We do not use advertising or
            cross-site tracking cookies.
          </li>
          <li>
            <strong>On your device</strong> — settings, offline lessons and
            guest progress are stored in your browser (localStorage and
            cache). Clearing your browser data removes them.
          </li>
        </ul>
        <p>
          We do not sell personal data, and we do not use it for advertising.
        </p>
      </section>
      <section>
        <h2>AI features</h2>
        <p>
          When you use the editor AI or Virtual Tutor, your prompt (and code
          you include) is sent to the AI provider that answers it — Google
          Gemini, Groq, or OpenRouter — or to the provider whose key you
          saved. Voice features send the text to be spoken, or your speech
          for recognition, to the relevant provider. Do not paste passwords
          or secrets into AI prompts.
        </p>
      </section>
      <section>
        <h2>Who processes data for us</h2>
        <ul>
          <li>Vercel — website hosting and cookieless analytics.</li>
          <li>Supabase — account and progress database.</li>
          <li>Upstash — rate-limit counters.</li>
          <li>Google — Google sign-in and some video embeds (YouTube).</li>
          <li>AI/TTS providers listed above — only when you use those features.</li>
          <li>Sentry — error reports, if enabled, to fix crashes.</li>
        </ul>
        <p>
          Some of these providers process data outside India. By using the
          site you consent to that processing for the purposes above.
        </p>
      </section>
      <section>
        <h2>How long we keep it</h2>
        <p>
          Account and progress data is kept while your account exists.
          One-time codes and reset tokens expire within minutes to an hour.
          Rate-limit counters expire automatically. When you delete your
          account, your account row, progress, saved keys and tokens are
          deleted from our database.
        </p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 (and,
          where applicable, the GDPR), you may access, correct, export and
          erase your personal data, and withdraw consent. Signed-in users can
          do the two most important things directly in{" "}
          <a href="/settings">Settings</a>: <strong>export your data</strong>{" "}
          as JSON and <strong>delete your account</strong> permanently. For
          anything else, email{" "}
          <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>.
        </p>
      </section>
      <section>
        <h2>Children</h2>
        <p>
          The site is a general-audience learning resource. If you are under
          18, use it with a parent or guardian&apos;s consent. We do not
          knowingly collect data from children without such consent; contact
          us to have such data removed.
        </p>
      </section>
      <section>
        <h2>Security</h2>
        <p>
          Passwords are hashed with scrypt, sessions use signed HttpOnly
          cookies, saved keys are encrypted, and access to the database is
          restricted to the server. No system is perfectly secure; report a
          vulnerability to the contact email above.
        </p>
      </section>
      <section>
        <h2>Changes</h2>
        <p>
          We may update this policy as the site changes. The date at the top
          shows the latest version; continued use after an update means you
          accept it.
        </p>
      </section>
    </LegalPage>
  );
}
