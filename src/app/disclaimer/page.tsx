import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer | Open 4Cs",
  description:
    "Important limitations on Open 4Cs gemstone evaluation, pricing estimates, reference information, and public verification.",
};

const sections: LegalSection[] = [
  {
    heading: "Decision-support information only",
    paragraphs: [
      "Open 4Cs provides educational information and software-generated gemstone assessment and market estimates. Its outputs are decision-support tools only. They are not a professional gemmological opinion, laboratory report, gemstone certificate, authentication, appraisal, insurance valuation, legal advice, or a recommendation to buy, sell, lend against, or invest in a gemstone.",
      "An assessment is calculated from information entered by a user, configured evaluation rules, available reference records, and any exchange-rate data used at the time. The system cannot independently verify every input or inspect a physical stone through the website.",
    ],
  },
  {
    heading: "Estimates are not guaranteed prices",
    paragraphs: [
      "Any suggested price or range is indicative, time-sensitive, and dependent on the stated evidence and assumptions. It is not an offer, a promise of sale proceeds, or a guarantee of market value. Actual transaction prices can differ materially because of factors including stone characteristics, treatment, origin, documentation, market conditions, negotiation, location, and buyer demand.",
    ],
  },
  {
    heading: "Independent examination",
    paragraphs: [
      "Do not rely on an Open 4Cs result as a substitute for in-person examination by a suitably qualified gemmologist or testing by an appropriately equipped, independent gem laboratory. Obtain a current independent report and professional advice where a purchase, sale, insurance, lending, customs, legal, or other consequential decision requires verified information.",
    ],
  },
  {
    heading: "Reference data and third-party material",
    paragraphs: [
      "Reference records, market observations, currency conversions, educational content, and linked third-party resources may be incomplete, delayed, or contain errors. Sources and methodologies may change. Open 4Cs does not warrant that third-party information is current, exhaustive, or suitable for a particular purpose.",
    ],
  },
  {
    heading: "Use of public verification",
    paragraphs: [
      "A public verification page confirms that a corresponding record exists in the Open 4Cs registry; it does not independently certify the physical gemstone or guarantee the accuracy of submitted information. Verification pages display a limited assessment snapshot. Anyone with a verification link or identifier may be able to view the information shown there, so do not include personal or confidential information in gemstone fields, image URLs, or supporting material.",
    ],
  },
  {
    heading: "No professional relationship",
    paragraphs: [
      "Using the website does not create a client, advisory, agency, or professional relationship between you and Ceylon Academy of Gemmological Science (CAGS). Seek advice from an appropriately qualified professional for your specific circumstances.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about this disclaimer or the Open 4Cs service, contact CAGS at info@cags.lk.",
    ],
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      summary="Understand the limits of Open 4Cs information and gemstone assessment outputs before relying on them."
      sections={sections}
    />
  );
}
