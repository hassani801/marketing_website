import { CORE_VALUES } from "@/data/brand";
import { Rings3D } from "@/components/three/Rings3D";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { DisplayHeading, Lead, SectionContainer } from "@/components/ui/Typography";

export function WhyCrestoraSection() {
  return (
    <section id="why-crestora" data-surface="light" className="bg-white py-28 sm:py-36 lg:py-44">
      <SectionContainer>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <DisplayHeading lead="Why choose" accent="Crestora Digital?" />
            <Lead className="mt-8">
              Five principles shape every asset we handle, from the first conversation to the
              monthly review.
            </Lead>
            <Rings3D className="mt-10 max-w-[520px]" />
          </Reveal>

          <ul className="space-y-2">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.id} delay={i * 0.05}>
                <li data-tilt className="rounded-[2px] bg-[#F2F4F7] px-7 py-6">
                  <div className="flex items-baseline gap-5">
                    <span className="text-[15px] text-[#5B6678]">{v.index}</span>
                    <div>
                      <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#0E1B32]">{v.title}</h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-[#5B6678]">{v.summary}</p>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </SectionContainer>
    </section>
  );
}
