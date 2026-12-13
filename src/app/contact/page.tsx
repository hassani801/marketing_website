import type { Metadata } from "next";
import Image from "next/image";
import { BRAND } from "@/data/brand";
import { ContactForm } from "@/components/contact/ContactForm";
import {
  PageEntrance,
  Reveal,
  SplitTextReveal,
} from "@/components/motion/MotionPrimitives";
import { SectionContainer } from "@/components/ui/Typography";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Crestora Digital Pvt Ltd directly by phone, email, or inquiry form to discuss eBay store management, Google AdSense asset management, or upcoming digital assets.",
};

interface ContactPageProps {
  searchParams: Promise<{ subject?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialSubject =
    typeof params.subject === "string" ? params.subject : "";

  return (
    <PageEntrance>
      <section data-surface="light" className="min-h-[100svh] bg-[#F2F4F7] pt-36 pb-28 sm:pt-44 sm:pb-36">
        <SectionContainer>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <div>
              <h1 className="text-[clamp(2.6rem,5vw,4.6rem)] text-[#0E1B32]">
                <span className="display-sans block">
                  <SplitTextReveal text="Start a conversation" immediate delay={0.05} />
                </span>
                <span className="display-serif mt-[0.04em] block text-[1.04em]">
                  <SplitTextReveal text="about your digital asset." immediate delay={0.18} />
                </span>
              </h1>
              <p className="mt-8 max-w-[600px] text-[17px] leading-[1.6] text-[#5B6678] sm:text-[19px]">
                Tell us briefly what you have in mind (eBay store management, Google AdSense
                publishing, or a planned category) and {BRAND.legalName} will reply personally.
              </p>

              <p className="mt-10 text-[16px] font-medium text-[#0E1B32]">Prefer to talk directly?</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ButtonLink href={BRAND.contact.phoneHref} external variant="secondary-light" showArrow={false}>
                  {BRAND.contact.phoneDisplay}
                </ButtonLink>
                <ButtonLink href={BRAND.contact.emailHref} external variant="secondary-light" showArrow={false}>
                  {BRAND.contact.email}
                </ButtonLink>
              </div>
              <p className="mt-4 text-[14px] text-[#5B6678]">
                Straightforward scope discussion. No exaggerated revenue promises.
              </p>
              <div className="relative mt-10 hidden aspect-[4/5] max-w-[360px] overflow-hidden rounded-[2px] lg:block">
                <Image
                  src="/images/contact/desk.jpg"
                  alt="A calm desk with a phone, notebook and a cup of tea"
                  fill
                  sizes="360px"
                  className="object-cover"
                />
              </div>
            </div>

            <Reveal delay={0.1}>
              <ContactForm key={initialSubject} initialSubject={initialSubject} />
            </Reveal>
          </div>
        </SectionContainer>
      </section>
    </PageEntrance>
  );
}
