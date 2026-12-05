import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | Open 4Cs",
  description:
    "Terms governing access to and use of the Open 4Cs gemstone evaluation and decision-support service.",
};

const sections: LegalSection[] = [
  {
    heading: "Agreement and operator",
    paragraphs: [
      "These Terms of Use apply to your access to and use of Open 4Cs, operated by Ceylon Academy of Gemmological Science (CAGS). By using the service, you agree to these terms. If you do not agree, do not use the service. If you use Open 4Cs on behalf of an organization, you confirm that you are authorized to accept these terms for it.",
    ],
  },
  {
    heading: "Eligibility and accounts",
    paragraphs: [
      "You must provide accurate account information, keep your login credentials confidential, and promptly notify CAGS if you believe your account has been accessed without authorization. You are responsible for activity carried out through your account, except to the extent applicable law provides otherwise. CAGS may suspend access where reasonably necessary to protect users, the service, or its systems.",
    ],
  },
  {
    heading: "Permitted use",
    paragraphs: [
      "You may use Open 4Cs for lawful educational and gemstone assessment support purposes. You agree not to:",
    ],
    bullets: [
      "Use the service in violation of applicable law or another person's rights.",
      "Submit information or images that you are not entitled to use, or knowingly provide materially false information as verified fact.",
      "Attempt to gain unauthorized access, disrupt the service, interfere with security controls, or introduce malicious code.",
      "Scrape, overload, reverse engineer, or misuse the service except where applicable law does not permit that restriction.",
      "Misrepresent an Open 4Cs output as a laboratory certificate, independent authentication, guaranteed valuation, or endorsement.",
    ],
  },
  {
    heading: "Assessments and public verification",
    paragraphs: [
      "You are responsible for the information you enter and for reviewing any generated output before using or sharing it. Assessment and market estimates are indicative decision-support information and are not professional appraisal, certification, or guaranteed sale prices. See the Disclaimer for details.",
      "Open 4Cs provides public verification pages for assessment records. Anyone with the relevant verification link or identifier may view the limited information displayed on that page. Do not include personal or confidential information in assessment records, image URLs, or supporting material. You are responsible for having the rights and authority to submit and share any content you provide.",
    ],
  },
  {
    heading: "Content and intellectual property",
    paragraphs: [
      "CAGS and its licensors retain rights in Open 4Cs, its software, branding, design, and service content. These terms give you a limited, non-exclusive, non-transferable right to use the service for its intended purpose while you comply with these terms.",
      "You retain any rights you have in content you submit. You grant CAGS permission to host, process, reproduce, and display that content as reasonably necessary to operate the service, generate your requested assessments and reports, and provide related verification features. This permission ends when the content is removed from the service, subject to technical backups, legal obligations, and records that must be retained.",
    ],
  },
  {
    heading: "Availability and changes",
    paragraphs: [
      "CAGS may update, modify, suspend, or discontinue parts of Open 4Cs for operational, security, or legal reasons. The service may be unavailable or contain errors from time to time. CAGS will take reasonable steps to maintain the service but does not guarantee uninterrupted availability or that all information will always be current.",
    ],
  },
  {
    heading: "Disclaimers and liability",
    paragraphs: [
      "To the extent permitted by applicable law, Open 4Cs is provided on an \"as available\" basis, without guarantees that the service or its outputs will be error-free, complete, or fit for a particular purpose. Nothing in these terms excludes a consumer guarantee or other right that cannot legally be excluded.",
      "To the extent permitted by applicable law, CAGS is not responsible for indirect or consequential loss arising from use of or inability to use the service, or from reliance on an assessment or estimate. Nothing in these terms limits liability where such limitation is prohibited by law, including liability that cannot lawfully be excluded or restricted.",
    ],
  },
  {
    heading: "Privacy",
    paragraphs: [
      "The Privacy Policy explains how CAGS handles information associated with the service. By using Open 4Cs, you acknowledge that information will be processed as described there and under applicable law.",
    ],
  },
  {
    heading: "Governing law and changes to these terms",
    paragraphs: [
      "These terms are governed by the laws of Sri Lanka, subject to any mandatory rights or protections that apply to you under other applicable law. Disputes are subject to the jurisdiction of the competent courts of Sri Lanka, except where applicable law requires otherwise.",
      "CAGS may revise these terms as the service or legal requirements change. The latest version and update date will be posted on this page. Continued use after an update takes effect means you accept the revised terms to the extent permitted by law.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about these terms or Open 4Cs, contact Ceylon Academy of Gemmological Science at info@cags.lk or No. 867/9, Kaduwela Road, Malabe, Sri Lanka.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      summary="These terms govern your use of Open 4Cs and explain important service, account, and assessment conditions."
      sections={sections}
    />
  );
}
