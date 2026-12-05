import Link from "next/link";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalPageProps {
  title: string;
  summary: string;
  sections: LegalSection[];
}

const legalLinks = [
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export default function LegalPage({
  title,
  summary,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#121824]">
      <header className="border-b border-[#E4DDD1] bg-[#F4F0E8]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#183B74]">
            Open 4Cs · Governance
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0E1A2B] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475162] sm:text-lg">
            {summary}
          </p>
          <p className="mt-5 text-xs text-[#5B6474]">
            Last updated: December 5, 2026
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8 lg:py-14">
        <nav aria-label="Legal pages" className="lg:sticky lg:top-8 lg:self-start">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#5B6474]">
            Related policies
          </p>
          <ul className="flex flex-wrap gap-2 lg:flex-col">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-lg border border-[#E4DDD1] bg-white px-3 py-2 text-sm font-medium text-[#183B74] transition hover:border-[#183B74] hover:bg-[#EDF2FA]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-[#5B6474]">
            Questions? Contact{" "}
            <a
              className="font-semibold text-[#183B74] underline underline-offset-2"
              href="mailto:info@cags.lk"
            >
              info@cags.lk
            </a>
            .
          </p>
        </nav>

        <article className="divide-y divide-[#E4DDD1] rounded-2xl border border-[#E4DDD1] bg-white px-5 sm:px-8">
          {sections.map((section) => (
            <section key={section.heading} className="py-7 sm:py-8">
              <h2 className="font-display text-xl font-bold text-[#0E1A2B] sm:text-2xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-sm leading-7 text-[#475162] sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-[#475162] sm:text-base">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
