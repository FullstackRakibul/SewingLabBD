import { useState } from "react";
import { Printer, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import type { PageRoute } from "@/types/navigation";
import { cn } from "@/lib/utils";

interface TermsPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface TermsSection {
  id: string;
  number: string;
  title: string;
}

const TOC_ITEMS: TermsSection[] = [
  { id: "sec-1", number: "01", title: "Our Services" },
  { id: "sec-2", number: "02", title: "Intellectual Property Rights" },
  { id: "sec-3", number: "03", title: "User Representations" },
  { id: "sec-4", number: "04", title: "User Registration" },
  { id: "sec-5", number: "05", title: "Products" },
  { id: "sec-6", number: "06", title: "Purchases and Payment" },
  { id: "sec-7", number: "07", title: "Return Policy" },
  { id: "sec-8", number: "08", title: "Prohibited Activities" },
  { id: "sec-9", number: "09", title: "User Generated Contributions" },
  { id: "sec-10", number: "10", title: "Contribution Licence" },
  { id: "sec-11", number: "11", title: "Services Management" },
  { id: "sec-12", number: "12", title: "Privacy Policy" },
  { id: "sec-13", number: "13", title: "Term and Termination" },
  { id: "sec-14", number: "14", title: "Modifications and Interruptions" },
  { id: "sec-15", number: "15", title: "Governing Law" },
  { id: "sec-16", number: "16", title: "Dispute Resolution" },
  { id: "sec-17", number: "17", title: "Corrections" },
  { id: "sec-18", number: "18", title: "Disclaimer" },
  { id: "sec-19", number: "19", title: "Limitations of Liability" },
  { id: "sec-20", number: "20", title: "Indemnification" },
  { id: "sec-21", number: "21", title: "User Data" },
  {
    id: "sec-22",
    number: "22",
    title: "Electronic Communications & Signatures",
  },
  { id: "sec-23", number: "23", title: "SMS Text Messaging" },
  { id: "sec-24", number: "24", title: "California Users and Residents" },
  { id: "sec-25", number: "25", title: "Miscellaneous" },
  { id: "sec-26", number: "26", title: "Contact Us" },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
  const [activeId, setActiveId] = useState<string>("sec-1");

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -84;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white dark:bg-[#0A0A0A]">
      {/* Header */}
      <section className="border-b border-neutral-200 bg-[#FAFAFA] dark:border-neutral-800 dark:bg-[#111111]">
        <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-3">
              <Typography variant="kicker">
                Legal &amp; Compliance Terms
              </Typography>
              <Typography as="h1" variant="h1">
                Terms and Conditions
              </Typography>
              <Typography variant="body">
                Sewing Lab Limited · Registered in Bangladesh at House 41, Road
                12, Sector 12, Uttara, Dhaka 1230 · info@sewinglabbd.com
              </Typography>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
              >
                <Printer className="h-4 w-4" />
                Print Legal Terms
              </Button>
              <Button size="sm" onClick={() => onNavigate("contact")}>
                Legal &amp; Buyer Inquiry
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky TOC */}
      <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Table of Contents */}
          <aside className="lg:col-span-4">
            <div className="rounded-md border border-neutral-200 bg-[#FAFAFA] p-5 lg:sticky lg:top-24 dark:border-neutral-800 dark:bg-[#141414]">
              <h2 className="font-display text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase pb-3 border-b border-neutral-200 dark:border-neutral-800">
                Table of Contents
              </h2>
              <nav
                aria-label="Terms and conditions sections"
                className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2 lg:grid-cols-1 max-h-[52vh] lg:max-h-[65vh] overflow-y-auto pr-1"
              >
                {TOC_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "flex items-baseline gap-2.5 rounded-sm px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer",
                        isActive
                          ? "bg-neutral-950 text-white font-medium dark:bg-white dark:text-neutral-950"
                          : "text-neutral-700 hover:bg-neutral-200/70 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[11px] tabular-nums shrink-0",
                          isActive
                            ? "text-[var(--sl-accent)]"
                            : "text-neutral-400 dark:text-neutral-500"
                        )}
                      >
                        {item.number}.
                      </span>
                      <span className="truncate">{item.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Legal Terms Document */}
          <article className="lg:col-span-8 space-y-10 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            {/* Preamble */}
            <div className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
                Agreement to Our Legal Terms
              </h2>
              <p>
                We are <strong>Sewing Lab Limited</strong>, doing business as{" "}
                <strong>Sewing Lab</strong> (&apos;Company&apos;, &apos;we&apos;,
                &apos;us&apos;, or &apos;our&apos;), a company registered in
                Bangladesh at{" "}
                <strong>
                  House 41, Road 12, Sector 12, Uttara, Dhaka 1230
                </strong>
                .
              </p>
              <p>
                We operate the website{" "}
                <span className="font-medium text-neutral-950 dark:text-white">
                  https://sewinglabbd.com
                </span>{" "}
                and{" "}
                <span className="font-medium text-neutral-950 dark:text-white">
                  https://sewinglabapparel.com
                </span>{" "}
                (the &apos;Site&apos;), as well as any other related products
                and services that refer or link to these legal terms (the
                &apos;Legal Terms&apos;) (collectively, the
                &apos;Services&apos;).
              </p>
              <p>
                You can contact us by email at{" "}
                <a
                  href="mailto:info@sewinglabbd.com"
                  className="font-medium text-neutral-950 dark:text-white underline decoration-[var(--sl-accent)] underline-offset-4"
                >
                  info@sewinglabbd.com
                </a>{" "}
                or{" "}
                <a
                  href="mailto:info@sewinglabapparel.com"
                  className="font-medium text-neutral-950 dark:text-white underline decoration-[var(--sl-accent)] underline-offset-4"
                >
                  info@sewinglabapparel.com
                </a>
                , or by mail to House 41, Road 12, Sector 12, Uttara, Dhaka
                1230, Bangladesh.
              </p>
              <p>
                These Legal Terms constitute a legally binding agreement made
                between you, whether personally or on behalf of an entity
                (&apos;you&apos;), and Sewing Lab Limited, concerning your
                access to and use of the Services. You agree that by accessing
                the Services, you have read, understood, and agreed to be bound
                by all of these Legal Terms.{" "}
                <strong className="text-neutral-950 dark:text-white">
                  IF YOU DO NOT AGREE WITH ALL OF THESE LEGAL TERMS, THEN YOU
                  ARE EXPRESSLY PROHIBITED FROM USING THE SERVICES AND YOU MUST
                  DISCONTINUE USE IMMEDIATELY.
                </strong>
              </p>
              <p>
                Supplemental terms and conditions or documents that may be
                posted on the Services from time to time are hereby expressly
                incorporated herein by reference. We reserve the right, in our
                sole discretion, to make changes or modifications to these Legal
                Terms from time to time. We will alert you about any changes by
                updating the &apos;Last updated&apos; date of these Legal Terms,
                and you waive any right to receive specific notice of each such
                change. It is your responsibility to periodically review these
                Legal Terms to stay informed of updates. You will be subject to,
                and will be deemed to have been made aware of and to have
                accepted, the changes in any revised Legal Terms by your
                continued use of the Services after the date such revised Legal
                Terms are posted.
              </p>
              <p>
                All users who are minors in the jurisdiction in which they
                reside (generally under the age of 18) must have the permission
                of, and be directly supervised by, their parent or guardian to
                use the Services. If you are a minor, you must have your parent
                or guardian read and agree to these Legal Terms prior to you
                using the Services. We recommend that you print a copy of these
                Legal Terms for your records.
              </p>
            </div>

            {/* 1. OUR SERVICES */}
            <section id="sec-1" className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  01.
                </span>
                Our Services
              </h2>
              <p>
                The information provided when using the Services is not intended
                for distribution to or use by any person or entity in any
                jurisdiction or country where such distribution or use would be
                contrary to law or regulation or which would subject us to any
                registration requirement within such jurisdiction or country.
                Accordingly, those persons who choose to access the Services
                from other locations do so on their own initiative and are
                solely responsible for compliance with local laws, if and to the
                extent local laws are applicable.
              </p>

              <div className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#141414] p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-neutral-950 dark:text-white">
                  Compliance &amp; Ethical Standards
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  The supplier agrees that all goods supplied under this
                  Purchase Order shall be manufactured in full compliance with
                  the applicable laws of Bangladesh, including the{" "}
                  <strong>Bangladesh Labour Act 2006 (as amended in 2018)</strong>{" "}
                  and relevant ILO conventions. The production must take place
                  in facilities that:
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                  <li>
                    Maintain approved fire, building, and electrical safety
                    standards in accordance with Accord, Alliance, or RSC
                    guidelines (as applicable).
                  </li>
                  <li>
                    Prohibit the use of child labor, forced labor, and any form
                    of discrimination.
                  </li>
                  <li>
                    Ensure safe and healthy working conditions, including access
                    to emergency exits, fire extinguishers, proper ventilation,
                    and medical support.
                  </li>
                  <li>
                    Guarantee payment of legal minimum wages and benefits, with
                    accurate maintenance of attendance and wage records.
                  </li>
                  <li>
                    Are subject to regular compliance audits by the buyer or
                    third-party agencies (BSCI, WRAP, SEDEX, etc.).
                  </li>
                  <li>
                    Ensure full transparency in sourcing of fabrics and trims,
                    and provide documentation regarding origin and
                    certifications (e.g., OEKO-TEX, GOTS, GRS) upon request.
                  </li>
                </ol>
              </div>
            </section>

            {/* 2. INTELLECTUAL PROPERTY RIGHTS */}
            <section id="sec-2" className="space-y-4 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  02.
                </span>
                Intellectual Property Rights
              </h2>
              <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                Our intellectual property
              </h3>
              <p>
                We are the owner or the licensee of all intellectual property
                rights in our Services, including all source code, databases,
                functionality, software, website designs, audio, video, text,
                photographs, and graphics in the Services (collectively, the
                &apos;Content&apos;), as well as the trademarks, service marks,
                and logos contained therein (the &apos;Marks&apos;). Our Content
                and Marks are protected by copyright and trademark laws (and
                various other intellectual property rights and unfair competition
                laws) and treaties in the United States and around the world.
                The Content and Marks are provided in or through the Services
                &apos;AS IS&apos; for your personal, non-commercial use or
                internal business purpose only.
              </p>
              <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                Your use of our Services
              </h3>
              <p>
                Subject to your compliance with these Legal Terms, including the
                &apos;Prohibited Activities&apos; section below, we grant you a
                non-exclusive, non-transferable, revocable licence to access the
                Services and download or print a copy of any portion of the
                Content to which you have properly gained access, solely for
                your personal, non-commercial use or internal business purpose.
                Except as set out in this section or elsewhere in our Legal
                Terms, no part of the Services and no Content or Marks may be
                copied, reproduced, aggregated, republished, uploaded, posted,
                publicly displayed, encoded, translated, transmitted,
                distributed, sold, licensed, or otherwise exploited for any
                commercial purpose whatsoever, without our express prior written
                permission. Requests may be addressed to{" "}
                <a
                  href="mailto:info@sewinglabbd.com"
                  className="text-neutral-950 dark:text-white underline"
                >
                  info@sewinglabbd.com
                </a>
                .
              </p>
              <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                Your submissions
              </h3>
              <p>
                By directly sending us any question, comment, suggestion, idea,
                feedback, or other information about the Services
                (&apos;Submissions&apos;), you agree to assign to us all
                intellectual property rights in such Submission. You confirm
                that your Submissions comply with our Prohibited Activities,
                waive moral rights to the extent permissible by applicable law,
                and warrant that your Submissions are original and do not
                constitute confidential information.
              </p>
            </section>

            {/* 3. USER REPRESENTATIONS */}
            <section id="sec-3" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  03.
                </span>
                User Representations
              </h2>
              <p>
                By using the Services, you represent and warrant that: (1) all
                registration information you submit will be true, accurate,
                current, and complete; (2) you will maintain the accuracy of
                such information and promptly update such registration
                information as necessary; (3) you have the legal capacity and
                you agree to comply with these Legal Terms; (4) you are not a
                minor in the jurisdiction in which you reside, or if a minor,
                you have received parental permission to use the Services; (5)
                you will not access the Services through automated or non-human
                means, whether through a bot, script or otherwise; (6) you will
                not use the Services for any illegal or unauthorised purpose;
                and (7) your use of the Services will not violate any applicable
                law or regulation.
              </p>
            </section>

            {/* 4. USER REGISTRATION */}
            <section id="sec-4" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  04.
                </span>
                User Registration
              </h2>
              <p>
                You may be required to register to use the Services. You agree
                to keep your password confidential and will be responsible for
                all use of your account and password. We reserve the right to
                remove, reclaim, or change a username you select if we
                determine, in our sole discretion, that such username is
                inappropriate, obscene, or otherwise objectionable.
              </p>
            </section>

            {/* 5. PRODUCTS */}
            <section id="sec-5" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  05.
                </span>
                Products
              </h2>
              <p>
                We make every effort to display as accurately as possible the
                colours, features, specifications, and details of the products
                available on the Services. However, we do not guarantee that the
                colours, features, specifications, and details of the products
                will be accurate, complete, reliable, current, or free of other
                errors, and your electronic display may not accurately reflect
                the actual colours and details of the products. All products are
                subject to availability, and we cannot guarantee that items will
                be in stock. We reserve the right to discontinue any products at
                any time for any reason. Prices for all products are subject to
                change.
              </p>
            </section>

            {/* 6. PURCHASES AND PAYMENT */}
            <section id="sec-6" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  06.
                </span>
                Purchases and Payment
              </h2>
              <p>
                We accept the following forms of payment:{" "}
                <strong>Visa, Mastercard, and American Express</strong>.
              </p>
              <p>
                You agree to provide current, complete, and accurate purchase
                and account information for all purchases made via the Services.
                Sales tax will be added to the price of purchases as deemed
                required by us. We may change prices at any time. All payments
                shall be in US dollars. You agree to pay all charges at the
                prices then in effect for your purchases and any applicable
                shipping fees, and you authorise us to charge your chosen
                payment provider for any such amounts upon placing your order.
                We reserve the right to refuse any order placed through the
                Services, limit or cancel quantities purchased per person, per
                household, or per order, or prohibit orders that appear to be
                placed by dealers, resellers, or distributors.
              </p>
            </section>

            {/* 7. RETURN POLICY */}
            <section id="sec-7" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  07.
                </span>
                Return Policy
              </h2>
              <p className="font-medium text-neutral-950 dark:text-white">
                All sales are final and no refund will be issued.
              </p>
            </section>

            {/* 8. PROHIBITED ACTIVITIES */}
            <section id="sec-8" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  08.
                </span>
                Prohibited Activities
              </h2>
              <p>
                You may not access or use the Services for any purpose other
                than that for which we make the Services available. As a user of
                the Services, you agree not to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300">
                <li>
                  Systematically retrieve data or other content from the
                  Services to create or compile a collection, database, or
                  directory without written permission.
                </li>
                <li>
                  Trick, defraud, or mislead us and other users, or attempt to
                  learn sensitive account information such as passwords.
                </li>
                <li>
                  Circumvent, disable, or interfere with security-related
                  features of the Services.
                </li>
                <li>
                  Disparage, tarnish, or otherwise harm us and/or the Services,
                  or harass, abuse, intimidate, or threaten our employees or
                  other users.
                </li>
                <li>
                  Use the Services in a manner inconsistent with applicable
                  laws, engage in unauthorised framing/linking, or upload
                  viruses, Trojan horses, spyware, or automated scraping scripts.
                </li>
                <li>
                  Copy, adapt, decipher, decompile, disassemble, or reverse
                  engineer any software comprising part of the Services.
                </li>
                <li>
                  Use a buying or purchasing agent, collect user emails for
                  unsolicited outreach, or use the Services to compete with us
                  or advertise/offer unauthorized goods or services.
                </li>
              </ul>
            </section>

            {/* 9. USER GENERATED CONTRIBUTIONS */}
            <section id="sec-9" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  09.
                </span>
                User Generated Contributions
              </h2>
              <p>
                The Services does not offer users to submit or post content.
              </p>
            </section>

            {/* 10. CONTRIBUTION LICENCE */}
            <section id="sec-10" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  10.
                </span>
                Contribution Licence
              </h2>
              <p>
                You and Services agree that we may access, store, process, and
                use any information and personal data that you provide and your
                choices (including settings). By submitting suggestions or other
                feedback regarding the Services, you agree that we can use and
                share such feedback for any purpose without compensation to you.
              </p>
            </section>

            {/* 11. SERVICES MANAGEMENT */}
            <section id="sec-11" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  11.
                </span>
                Services Management
              </h2>
              <p>
                We reserve the right, but not the obligation, to: (1) monitor
                the Services for violations of these Legal Terms; (2) take
                appropriate legal action against anyone who violates the law or
                these Legal Terms; (3) refuse, restrict access to, or disable
                any of your Contributions; (4) remove or disable excessive or
                burdensome files; and (5) otherwise manage the Services to
                protect our rights and property.
              </p>
            </section>

            {/* 12. PRIVACY POLICY */}
            <section id="sec-12" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  12.
                </span>
                Privacy Policy
              </h2>
              <p>
                We care about data privacy and security. By using the Services,
                you agree to be bound by our Privacy Policy posted on the
                Services, which is incorporated into these Legal Terms. Please
                be advised the Services are hosted in Bangladesh. If you access
                the Services from any other region of the world with laws or
                other requirements governing personal data collection, use, or
                disclosure that differ from applicable laws in Bangladesh, then
                through your continued use of the Services, you are transferring
                your data to Bangladesh, and you expressly consent to have your
                data transferred to and processed in Bangladesh.
              </p>
            </section>

            {/* 13. TERM AND TERMINATION */}
            <section id="sec-13" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  13.
                </span>
                Term and Termination
              </h2>
              <p>
                These Legal Terms shall remain in full force and effect while
                you use the Services. Without limiting any other provision of
                these Legal Terms, we reserve the right to, in our sole
                discretion and without notice or liability, deny access to and
                use of the Services (including blocking certain IP addresses) to
                any person for any reason, including breach of these Legal Terms
                or applicable law. If we terminate or suspend your account, you
                are prohibited from registering or creating a new account under
                your name, a fake or borrowed name, or the name of any third
                party.
              </p>
            </section>

            {/* 14. MODIFICATIONS AND INTERRUPTIONS */}
            <section id="sec-14" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  14.
                </span>
                Modifications and Interruptions
              </h2>
              <p>
                We reserve the right to change, modify, or remove the contents
                of the Services, or modify or discontinue all or part of the
                Services, at any time without notice. We cannot guarantee the
                Services will be available at all times and will not be liable
                for any loss, damage, or inconvenience caused by downtime or
                discontinuance.
              </p>
            </section>

            {/* 15. GOVERNING LAW */}
            <section id="sec-15" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  15.
                </span>
                Governing Law
              </h2>
              <p>
                These Legal Terms shall be governed by and defined following the
                laws of <strong>Bangladesh</strong>. Sewing Lab Limited and
                yourself irrevocably consent that the courts of Bangladesh shall
                have exclusive jurisdiction to resolve any dispute which may
                arise in connection with these Legal Terms.
              </p>
            </section>

            {/* 16. DISPUTE RESOLUTION */}
            <section id="sec-16" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  16.
                </span>
                Dispute Resolution
              </h2>
              <p>
                <strong>Informal Negotiations:</strong> The Parties agree to
                first attempt to negotiate any Dispute informally for at least
                thirty (30) days before initiating arbitration upon written
                notice.
              </p>
              <p>
                <strong>Binding Arbitration:</strong> Any dispute arising out of
                or in connection with these Legal Terms shall be referred to and
                finally resolved by the International Commercial Arbitration Court
                under the European Arbitration Chamber (Belgium, Brussels,
                Avenue Louise, 146) according to the Rules of this ICAC. The
                number of arbitrators shall be two (2). The seat, or legal place,
                of arbitration shall be <strong>Dhaka, Bangladesh</strong>. The
                language of the proceedings shall be English, and the governing
                law shall be the substantive law of Bangladesh.
              </p>
              <p>
                <strong>Restrictions &amp; Exceptions:</strong> Arbitration
                shall be limited to the Dispute between the Parties individually
                (no class-action or representative claims). Disputes concerning
                intellectual property rights, theft, piracy, invasion of
                privacy, unauthorised use, or injunctive relief are excluded from
                binding arbitration and shall be decided by a court of competent
                jurisdiction listed above.
              </p>
            </section>

            {/* 17. CORRECTIONS */}
            <section id="sec-17" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  17.
                </span>
                Corrections
              </h2>
              <p>
                There may be information on the Services that contains
                typographical errors, inaccuracies, or omissions, including
                descriptions, pricing, availability, and various other
                information. We reserve the right to correct any errors,
                inaccuracies, or omissions and to change or update the
                information on the Services at any time, without prior notice.
              </p>
            </section>

            {/* 18. DISCLAIMER */}
            <section id="sec-18" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  18.
                </span>
                Disclaimer
              </h2>
              <p className="text-sm leading-relaxed">
                THE SERVICES ARE PROVIDED ON AN AS-IS AND AS-AVAILABLE BASIS.
                YOU AGREE THAT YOUR USE OF THE SERVICES WILL BE AT YOUR SOLE
                RISK. TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL
                WARRANTIES, EXPRESS OR IMPLIED, IN CONNECTION WITH THE SERVICES
                AND YOUR USE THEREOF, INCLUDING THE IMPLIED WARRANTIES OF
                MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND
                NON-INFRINGEMENT. WE ASSUME NO LIABILITY OR RESPONSIBILITY FOR
                ERRORS OR INACCURACIES OF CONTENT, PERSONAL INJURY OR PROPERTY
                DAMAGE RESULTING FROM ACCESS TO THE SERVICES, UNAUTHORISED
                ACCESS TO SECURE SERVERS, SERVICE INTERRUPTIONS, OR THIRD-PARTY
                TRANSMITTED BUGS OR VIRUSES.
              </p>
            </section>

            {/* 19. LIMITATIONS OF LIABILITY */}
            <section id="sec-19" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  19.
                </span>
                Limitations of Liability
              </h2>
              <p className="text-sm leading-relaxed">
                IN NO EVENT WILL WE OR OUR DIRECTORS, EMPLOYEES, OR AGENTS BE
                LIABLE TO YOU OR ANY THIRD PARTY FOR ANY DIRECT, INDIRECT,
                CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE
                DAMAGES, INCLUDING LOST PROFIT, LOST REVENUE, OR LOSS OF DATA.
                NOTWITHSTANDING ANYTHING TO THE CONTRARY CONTAINED HEREIN, OUR
                LIABILITY TO YOU FOR ANY CAUSE WHATSOEVER AND REGARDLESS OF THE
                FORM OF THE ACTION WILL AT ALL TIMES BE LIMITED TO{" "}
                <strong>$50.00 USD</strong>.
              </p>
            </section>

            {/* 20. INDEMNIFICATION */}
            <section id="sec-20" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  20.
                </span>
                Indemnification
              </h2>
              <p>
                You agree to defend, indemnify, and hold us harmless, including
                our subsidiaries, affiliates, officers, agents, partners, and
                employees, from and against any loss, damage, liability, claim,
                or demand, including reasonable attorneys&apos; fees and
                expenses, made by any third party due to or arising out of your
                use of the Services, breach of these Legal Terms, violation of
                third-party rights, or overt harmful acts toward other users.
              </p>
            </section>

            {/* 21. USER DATA */}
            <section id="sec-21" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  21.
                </span>
                User Data
              </h2>
              <p>
                We will maintain certain data that you transmit to the Services
                for managing performance as well as data relating to your use.
                Although we perform regular routine backups, you are solely
                responsible for all data that you transmit or that relates to
                any activity you undertake using the Services.
              </p>
            </section>

            {/* 22. ELECTRONIC COMMUNICATIONS */}
            <section id="sec-22" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  22.
                </span>
                Electronic Communications, Transactions, and Signatures
              </h2>
              <p>
                Visiting the Services, sending us emails, and completing online
                forms constitute electronic communications. You consent to
                receive electronic communications and agree to the use of
                electronic signatures, contracts, orders, and electronic
                delivery of notices, policies, and records of transactions
                initiated or completed via the Services.
              </p>
            </section>

            {/* 23. SMS TEXT MESSAGING */}
            <section id="sec-23" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  23.
                </span>
                SMS Text Messaging
              </h2>
              <p>
                <strong>Program Description:</strong> By opting into any Sewing
                Lab Ltd. text messaging program, you expressly consent to
                receive text messages (SMS) to your mobile number, including
                appointment reminders.
              </p>
              <p>
                <strong>Opting Out &amp; Rates:</strong> Reply{" "}
                <span className="font-mono text-neutral-950 dark:text-white">&quot;STOP&quot;</span>{" "}
                at any time to opt out. Message and data rates may apply based
                on your carrier plan. For SMS support, email{" "}
                <a
                  href="mailto:info@sewinglabbd.com"
                  className="text-neutral-950 dark:text-white underline"
                >
                  info@sewinglabbd.com
                </a>
                .
              </p>
            </section>

            {/* 24. CALIFORNIA USERS AND RESIDENTS */}
            <section id="sec-24" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  24.
                </span>
                California Users and Residents
              </h2>
              <p>
                If any complaint with us is not satisfactorily resolved, you can
                contact the Complaint Assistance Unit of the Division of
                Consumer Services of the California Department of Consumer
                Affairs in writing at 1625 North Market Blvd., Suite N 112,
                Sacramento, California 95834 or by telephone at (800) 952-5210
                or (916) 445-1254.
              </p>
            </section>

            {/* 25. MISCELLANEOUS */}
            <section id="sec-25" className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-8">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  25.
                </span>
                Miscellaneous
              </h2>
              <p>
                These Legal Terms and any policies or operating rules posted by
                us on the Services constitute the entire agreement between you
                and us. Our failure to exercise or enforce any right or
                provision shall not operate as a waiver. If any provision is
                determined to be unlawful, void, or unenforceable, that
                provision is severable and does not affect the validity of any
                remaining provisions. No joint venture, partnership, employment,
                or agency relationship is created between you and us as a result
                of these Legal Terms.
              </p>
            </section>

            {/* 26. CONTACT US */}
            <section id="sec-26" className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
                <span className="font-mono text-sm text-[var(--sl-accent)] mr-2 tabular-nums">
                  26.
                </span>
                Contact Us
              </h2>
              <p>
                In order to resolve a complaint regarding the Services or to
                receive further information regarding use of the Services,
                please contact us at:
              </p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#141414] p-5 text-sm space-y-1">
                  <p className="font-display font-semibold text-neutral-950 dark:text-white">
                    Sewing Lab Limited (Registered &amp; Legal)
                  </p>
                  <p>House 41, Road 12, Sector 12, Uttara</p>
                  <p>Dhaka 1230, Bangladesh</p>
                  <p className="pt-1 font-mono text-xs text-neutral-700 dark:text-neutral-300">
                    info@sewinglabbd.com
                  </p>
                </div>
                <div className="rounded-md border border-neutral-200 dark:border-neutral-800 bg-[#FAFAFA] dark:bg-[#141414] p-5 text-sm space-y-1">
                  <p className="font-display font-semibold text-neutral-950 dark:text-white">
                    Bangladesh HQ &amp; UK Desk
                  </p>
                  <p>House 54 (Lift – 5), Road 3, Sector 12, Uttara, Dhaka</p>
                  <p>Sewing Lab UK Ltd · Oldham OL9 6AZ, UK</p>
                  <p className="pt-1 font-mono text-xs text-neutral-700 dark:text-neutral-300">
                    info@sewinglabapparel.com · +880 1785-685815
                  </p>
                </div>
              </div>
            </section>
          </article>
        </div>
      </section>
    </div>
  );
}
