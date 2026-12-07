import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Delete your account — Saavi",
  description:
    "How to delete your Saavi account and the data that goes with it, in the app or by email. Saavi is published by IBP Labs LLC.",
};

const link = "text-accent underline underline-offset-2";

export default function SaaviDeleteAccount() {
  return (
    <LegalPage title="Delete your account — Saavi" effectiveDate="7 December 2026">
      <LegalSection title="About this page">
        <p>
          This page explains how to delete your account in Saavi, the home
          record app published by IBP Labs LLC, and what happens to your data
          when you do. You can delete it in the app, or ask us by email if you
          no longer have the app.
        </p>
      </LegalSection>

      <LegalSection title="Delete in the app">
        <ol className="list-decimal pl-6 space-y-1">
          <li>Open Saavi.</li>
          <li>Go to Settings → Account.</li>
          <li>Tap Delete account and confirm.</li>
        </ol>
        <p>
          The account and its data are deleted straight away, on iPhone and
          Android.
        </p>
      </LegalSection>

      <LegalSection title="Ask us to delete it">
        <p>
          If you can&apos;t open the app, email{" "}
          <a
            href="mailto:hello@ibp-labs.com?subject=Delete%20my%20Saavi%20account"
            className={link}
          >
            hello@ibp-labs.com
          </a>{" "}
          with the subject &quot;Delete my Saavi account&quot;. Send it from the
          email address linked to your Saavi sign-in (Apple or Google) so we can
          find the account. We may ask you to confirm the request, and we
          delete the account within 30 days of confirming it.
        </p>
      </LegalSection>

      <LegalSection title="What gets deleted">
        <ul className="list-disc pl-6 space-y-1">
          <li>Your login and the Apple or Google identity linked to it.</li>
          <li>
            Your home record: things, reminders, habits, classes, expenses,
            subscriptions, notes, and the people you added.
          </li>
          <li>Photos and PDFs you attached.</li>
          <li>Your recovery code and its saved copy.</li>
          <li>The copy of your record on the phone you delete from.</li>
        </ul>
      </LegalSection>

      <LegalSection title="What we keep, and for how long">
        <ul className="list-disc pl-6 space-y-1">
          <li>
            Deleted data can stay in encrypted database backups for up to 30
            days before those backups are replaced.
          </li>
          <li>
            Usage counts for Talk and Ask, such as minutes and cost, with no
            content of what you said or asked, are kept for up to 90 days for
            billing and to prevent abuse.
          </li>
          <li>
            Apple and Google keep their own purchase records, as their policies
            describe.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Subscriptions">
        <p>
          Deleting your account does not cancel a Pro subscription. Cancel it
          in the store you bought it from: on iPhone, Settings → your name →
          Subscriptions; on Android, Google Play → Profile → Payments and
          subscriptions → Subscriptions.
        </p>
      </LegalSection>

      <LegalSection title="Delete some data without deleting the account">
        <p>
          You can delete any item, note, photo, or file in the app at any
          time. It is removed from your account when the app next syncs.
        </p>
      </LegalSection>

      <LegalSection title="More">
        <p>
          See the{" "}
          <a href="/saavi/privacy" className={link}>
            Saavi privacy policy
          </a>{" "}
          for what Saavi stores and why. Questions:{" "}
          <a href="mailto:hello@ibp-labs.com" className={link}>
            hello@ibp-labs.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
