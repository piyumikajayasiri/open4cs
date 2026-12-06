import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Open 4Cs",
  description:
    "Contact the Ceylon Academy of Gemmological Science in Malabe for course enquiries, campus visits, and Open 4Cs project feedback.",
};

const contactDetails = [
  {
    label: "Email",
    value: "info@cags.lk",
    href: "mailto:info@cags.lk",
    description: "Email CAGS for course schedules, admission details, and general enquiries.",
    Icon: Mail,
  },
  {
    label: "Phone",
    value: "+94 777 572 970",
    href: "tel:+94777572970",
    description: "Call the academy during office hours to arrange classes or a campus visit.",
    Icon: Phone,
  },
  {
    label: "Campus Address",
    value: "No. 867/9, Kaduwela Road, Malabe, Sri Lanka",
    href: "https://maps.app.goo.gl/iWEwi6E2p98wfNBt8",
    description: "Open Google Maps directions to the Malabe training facility.",
    Icon: MapPin,
  },
];

const enquiryTopics = [
  {
    title: "Courses and Enrolment",
    description:
      "Ask about upcoming gemmology intakes, fees, prerequisites, and whether classes run in person or online.",
    Icon: BookOpen,
  },
  {
    title: "Campus & Lab Visits",
    description:
      "Contact the academy ahead of time to schedule a guided tour of the practical optics and microscope lab in Malabe.",
    Icon: MapPin,
  },
  {
    title: "Open 4Cs Project Feedback",
    description:
      "Report bugs or valuation questions by mentioning the page route, gemstone variety, and steps taken.",
    Icon: MessageSquare,
  },
];

export default function ContactPage() {
  return (
    <main className="bg-[#FAF8F4] text-[#121824]">
      {/* 1. SPLIT INSTRUMENTAL HEADER */}
      <section className="border-b border-[#E4DDD1] bg-[#F4F0E8] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6 animate-atelier-rise">
              <div className="inline-flex items-center gap-2 border-l-2 border-[#183B74] pl-3 text-xs font-bold uppercase tracking-[0.18em] text-[#183B74]">
                Malabe · Sri Lanka
              </div>

              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#0E1A2B] sm:text-5xl lg:text-6xl">
                Contact &amp; Academy Enquiries
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#475162]">
                Reach the Ceylon Academy of Gemmological Science (CAGS) in Malabe for gemmology training enquiries, lab visits, or Open 4Cs system feedback.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://cags.lk/contact-us/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0E1A2B] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#183B74]"
                >
                  Open CAGS enquiry form
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D6CEC0] bg-white px-6 py-3.5 text-sm font-semibold text-[#0E1A2B] transition hover:bg-[#FAF8F4]"
                >
                  Read About Open 4Cs
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 animate-editorial-curtain">
              <div className="overflow-hidden rounded-2xl border border-[#DFD6C7] bg-white p-3 shadow-md">
                <div className="relative h-64 sm:h-72 w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src="/images/editorial/Contacuspage.jpg"
                    alt="Portable professional gemmological microscope and optical analysis instruments"
                    fill
                    sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                    className="object-cover object-[center_55%]"
                    priority
                  />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#EFE9DC] pt-3 px-1 text-xs text-[#5B6474]">
                  <span className="font-semibold text-[#0E1A2B]">Practical Optical Lab</span>
                  <span>Malabe Training Centre</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DIRECT CONTACT LEDGER */}
      <section aria-labelledby="contact-details-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8532E]">
            Direct Channels
          </span>
          <h2 id="contact-details-heading" className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#0E1A2B]">
            Academy Contact Details
          </h2>
        </div>

        <dl className="grid gap-6 md:grid-cols-3">
          {contactDetails.map(({ label, value, href, description, Icon }) => (
            <div
              key={label}
              className="atelier-card rounded-2xl border border-[#E4DDD1] bg-white p-6"
            >
              <div className="inline-flex rounded-xl bg-[#EDF2FA] p-3 text-[#183B74]">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>

              <dt className="mt-4 font-display text-xl font-bold text-[#0E1A2B]">{label}</dt>
              <dd className="mt-2 text-sm leading-relaxed">
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="font-semibold text-[#183B74] hover:underline break-words"
                >
                  {value}
                </a>
                <p className="mt-2 text-xs text-[#5B6474]">{description}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. ENQUIRY TOPICS */}
      <section className="border-t border-[#E4DDD1] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0E1A2B] mb-8">
            How Can We Help?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {enquiryTopics.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#E4DDD1] bg-[#FAF8F4] p-6 space-y-3"
              >
                <div className="inline-flex rounded-xl bg-[#FDF1EB] p-3 text-[#B8532E]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0E1A2B]">{title}</h3>
                <p className="text-xs sm:text-sm text-[#5B6474] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
