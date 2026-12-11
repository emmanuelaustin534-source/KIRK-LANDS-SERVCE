import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/ui/LegalPage";
import { siteConfig } from "@/data/site";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms that apply when you use the Kirkland JP Services website and book our chauffeur services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" path="/terms" updated="To be set at launch">
      <p>By using this website or booking with {siteConfig.name}, you agree to these terms.</p>
      <h2>Services</h2>
      <p>
        We provide airport transfers, corporate travel and private chauffeur service across California. Descriptions on this
        website are for information and may change.
      </p>
      <h2>Bookings and quotes</h2>
      <ul>
        <li>Pricing is provided as a quote based on your trip details.</li>
        <li>A booking is confirmed when you receive confirmation from us or our booking system.</li>
        <li>Please provide accurate pickup, drop-off, date, time and passenger details.</li>
      </ul>
      <h2>Changes and cancellations</h2>
      <p>Please contact us as early as possible if your plans change. Applicable terms are shared with your booking.</p>
      <h2>Passenger conduct</h2>
      <p>Please treat chauffeurs and vehicles with respect. We may decline or end service where safety is a concern.</p>
      <h2>Liability</h2>
      <p>
        To the extent permitted by law, we are not responsible for delays caused by events outside our control, such as traffic,
        weather or flight changes.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a className="text-blue-600 underline" href={siteConfig.emailHref}>
          {siteConfig.email}
        </a>{" "}
        or call {siteConfig.phoneDisplay}.
      </p>
    </LegalPage>
  );
}
