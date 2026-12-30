import { CORE_VALUES } from "@/data/brand";
import { Logo3D } from "@/components/three/Logo3D";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { DisplayHeading, Lead, SectionContainer } from "@/components/ui/Typography";

export function WhyCrestoraSection() {
  return (
    <section id="why-crestora" data-surface="light" className="bg-white py-24 sm:py-28">
      <SectionContainer>
        {/* The wide centre gutter keeps the floating Menu button clear of the cards. */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-32">
          <Reveal className="flex flex-col">
            <DisplayHeading lead="Why choose" accent="Crestora Digital?" />
            <Lead className="mt-6">
              Five principles shape every asset we handle, from the first conversation to the
              monthly review.
            </Lead>
            <Logo3D className="mt-8 h-[300px] w-full sm:h-[380px] lg:h-auto lg:min-h-[340px] lg:flex-1" />
          </Reveal>

          <ul className="space-y-2">
            {CORE_VALUES.map((v, i) => (
              <li key={v.id}>
                <Reveal delay={i * 0.05}>
                  <div
                    data-tilt
                    className="grid grid-cols-[24px_1fr] items-baseline gap-x-4 rounded-[2px] bg-[#F2F4F7] px-6 py-6 sm:px-7"
                  >
                    <span className="text-[15px] tabular-nums text-[#5B6678]">{v.index}</span>
                    <div>
                      <h3 className="text-[22px] leading-[1.25] font-medium tracking-[-0.02em] text-[#0E1B32]">{v.title}</h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#5B6678]">{v.summary}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </SectionContainer>
    </section>
  );
}
