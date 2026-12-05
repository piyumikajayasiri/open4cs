import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Open 4Cs",
  description:
    "Learn how Ceylon Academy of Gemmological Science handles account, gemstone assessment, browser storage, and verification data in Open 4Cs.",
};

const sections: LegalSection[] = [
  {
    heading: "Who is responsible",
    paragraphs: [
      "Ceylon Academy of Gemmological Science (CAGS) is responsible for personal information processed through Open 4Cs. For privacy questions or requests, email info@cags.lk. CAGS is based at No. 867/9, Kaduwela Road, Malabe, Sri Lanka.",
    ],
  },
  {
    heading: "Information we process",
    paragraphs: [
      "The information processed depends on how you use the service. It may include:",
    ],
    bullets: [
      "Account details you provide, such as your name, email address, professional or user category, and optional organization information.",
      "Account preferences, including preferred language, report currency, and notification settings.",
      "Gemstone and assessment details you enter, such as variety, weight, measurements, color, clarity, cut, treatment, origin, reliability notes, and any image URL or supporting content you choose to provide.",
      "Assessment outputs and related records, including scores, rule version, reference matches, price estimates, exchange-rate details, and timestamps.",
      "Authentication information needed to operate your account. Passwords are stored as password hashes rather than readable passwords.",
    ],
  },
  {
    heading: "How we use information",
    paragraphs: [
      "CAGS uses this information to create and secure accounts, provide the evaluation and reporting features you request, maintain your assessment history, support public verification, troubleshoot the service, and respond to enquiries. Information may also be used to protect the service, meet applicable legal obligations, and administer its rules and reference data.",
    ],
  },
  {
    heading: "Browser storage and session cookies",
    paragraphs: [
      "Open 4Cs uses browser storage to preserve an evaluation draft on your device. Drafts stored in session storage are limited to that browser tab session; drafts you choose to save in local storage can remain on the device until cleared. Other people with access to your device or browser profile may be able to access locally saved drafts.",
      "When you sign in, the service uses an essential, HTTP-only session cookie to maintain your authenticated session. It is configured with a seven-day maximum age, SameSite=Lax, and the Secure attribute in production. The service does not use this cookie for advertising. You can clear browser storage and cookies in your browser settings; doing so may remove saved drafts or sign you out.",
    ],
  },
  {
    heading: "Public verification and sharing",
    paragraphs: [
      "Open 4Cs includes a public verification feature. The verification page can be accessed by someone who has the relevant verification link or identifier, and shows a limited assessment snapshot such as gemstone attributes, scores, rule version, and any displayed price estimate. It is not an account profile and is not intended to display your name or email address. Treat verification links as shareable and do not enter personal or confidential information into assessment fields or linked material.",
    ],
  },
  {
    heading: "Storage, recipients, and international processing",
    paragraphs: [
      "Account and assessment records are stored in the service database. CAGS may make information available to personnel who need it to operate and administer the service, and to infrastructure or technical service providers that support hosting, storage, security, or maintenance. Those providers process information for the service and may handle it in locations outside Sri Lanka depending on the deployment. CAGS does not sell personal information.",
      "CAGS will take reasonable steps to use appropriate safeguards for the information it controls. No website, transmission, or storage system can be guaranteed completely secure.",
    ],
  },
  {
    heading: "Retention",
    paragraphs: [
      "CAGS retains account and assessment information for as long as needed to provide and administer the service, maintain assessment and verification records, resolve disputes, and meet applicable legal obligations. Retention periods may differ by record type. To ask about access, correction, or deletion of your account information, contact info@cags.lk. Some records may need to be retained or may remain available through public verification where required for legitimate service or legal purposes.",
    ],
  },
  {
    heading: "Your choices and privacy rights",
    paragraphs: [
      "Depending on the law that applies to you, you may have rights to request access to, correction of, deletion of, or restrictions on the use of personal information, and to raise an objection or complaint. Contact info@cags.lk to make a request. CAGS may need to verify your identity and may be unable to fulfil a request in full where an exception or legal obligation applies. You can also clear local drafts and cookies through your browser.",
    ],
  },
  {
    heading: "Children and external websites",
    paragraphs: [
      "Open 4Cs is a professional and educational tool and is not designed to solicit personal information from children without appropriate authorization. If you believe a child has provided personal information inappropriately, contact CAGS.",
      "The service may link to external websites. Those websites are governed by their own privacy notices and practices; CAGS is not responsible for them.",
    ],
  },
  {
    heading: "Changes and contact",
    paragraphs: [
      "CAGS may update this policy when the service or applicable requirements change. The latest version and its update date will be posted on this page. For privacy questions or requests, contact Ceylon Academy of Gemmological Science at info@cags.lk or No. 867/9, Kaduwela Road, Malabe, Sri Lanka.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      summary="This notice explains how Ceylon Academy of Gemmological Science (CAGS) processes information when you use Open 4Cs."
      sections={sections}
    />
  );
}
