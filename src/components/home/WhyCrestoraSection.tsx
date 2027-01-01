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
                    className="group grid grid-cols-[28px_1fr] items-baseline gap-x-4 rounded-[4px] bg-[#F2F4F7] px-6 py-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-28px_rgba(14,27,50,0.28)] sm:px-7"
                  >
                    <span className="text-[15px] tabular-nums text-[#5B6678]">{v.index}</span>
                    <div>
                      <h3 className="topic-heading !text-[clamp(1.3rem,1.6vw,1.55rem)]">{v.title}</h3>
                      <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5B6678]">{v.summary}</p>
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
