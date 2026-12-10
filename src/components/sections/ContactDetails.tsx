import { Placeholder } from "@/components/ui/Placeholder";
import { business, fullAddress } from "@/content/site";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="eyebrow pt-1 text-mist">{label}</dt>
      <dd className="text-lg text-white">{children}</dd>
    </div>
  );
}

export function ContactDetails() {
  return (
    <dl id="contactgegevens" className="scroll-mt-28 border-t border-white/10">
      <Row label="Telefoon">
        {business.phoneE164 ? (
          <a href={`tel:${business.phoneE164}`} className="transition-colors hover:text-red">
            {business.phone}
          </a>
        ) : (
          <Placeholder>Telefoonnummer volgt</Placeholder>
        )}
      </Row>
      <Row label="E-mail">
        {business.email ? (
          <a href={`mailto:${business.email}`} className="break-all transition-colors hover:text-red">
            {business.email}
          </a>
        ) : (
          <Placeholder>E-mailadres volgt</Placeholder>
        )}
      </Row>
      <Row label="Adres">
        {fullAddress ? <address className="not-italic">{fullAddress}</address> : <Placeholder>Bedrijfsadres volgt</Placeholder>}
      </Row>
      <Row label="Openingstijden">
        {business.openingHours ? (
          <table className="w-full text-base">
            <tbody>
              {business.openingHours.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className="py-1 pr-6 text-left font-normal text-silver">
                    {row.label}
                  </th>
                  <td className="py-1 text-right tabular-nums">{row.hours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <Placeholder>Openingstijden volgen</Placeholder>
        )}
      </Row>
    </dl>
  );
}
