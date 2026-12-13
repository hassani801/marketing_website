import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, SectionContainer } from "@/components/ui/Typography";

export default function NotFound() {
  return (
    <section
      data-surface="dark"
      className="flex min-h-[78vh] items-center bg-[#0E1B32] pt-24 pb-20 text-white"
    >
      <SectionContainer size="narrow">
        <Eyebrow surface="dark">404 — Page Not Found</Eyebrow>
        <h1 className="mt-6 text-4xl leading-[1.06] font-medium tracking-[-0.03em] text-white sm:text-6xl">
          This page could not be{" "}
          <span className="font-editorial-italic font-normal">
            located.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B8C5D6] sm:text-lg">
          The route you requested may have moved or does not exist. Return to
          the Crestora Digital homepage or explore our active services.
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <ButtonLink href="/" variant="primary-dark" size="lg">
            Return Home
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary-dark" size="lg">
            Explore Services
          </ButtonLink>
        </div>
      </SectionContainer>
    </section>
  );
}
