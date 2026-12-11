import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Kirkland JP Services collects, uses and protects the information you share with us.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="To be set at launch">
      <p>
        {siteConfig.name} respects your privacy. This policy explains what information we collect when you use this website,
        how we use it and the choices you have.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you send us through our contact and quote forms, such as your name, email, phone number and trip details.</li>
        <li>Details you give on our booking page, which is provided by a third-party booking service.</li>
        <li>Basic technical information that browsers share automatically, such as device type and pages visited.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry and provide quotes.</li>
        <li>To arrange and confirm your transportation.</li>
        <li>To keep our website secure and working well.</li>
      </ul>
      <h2>Sharing</h2>
      <p>
        We use trusted providers to run our forms and booking. They process information only to provide those services. We do not
        sell your personal information.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the information you have shared. Contact us at{" "}
        <a className="text-blue-600 underline" href={siteConfig.emailHref}>
          {siteConfig.email}
        </a>
        .
      </p>
      <h2>Contact</h2>
      <p>
        {siteConfig.name}, {siteConfig.phoneDisplay}, {siteConfig.email}.
      </p>
    </LegalPage>
  );
}
