import { motion } from 'framer-motion';
import { ABOUT_HIGHLIGHTS, ABOUT_IMAGE } from '../data/business';
import { SafeImage } from './SafeImage';

const VIEWPORT = { once: true, amount: 0.15 } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="scroll-mt-[72px] border-t border-[hsl(var(--border)/0.75)] bg-[hsl(var(--surface)/0.45)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Editorial Vertical Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
          className="lg:col-span-5"
        >
          <figure className="overflow-hidden rounded-[var(--surface-radius-xl)] border border-[hsl(var(--border))] bg-[hsl(var(--surface))]">
            <div className="aspect-[3/4] w-full">
              <SafeImage
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </figure>
          <p className="mt-4 text-xs text-[hsl(var(--foreground-subtle))]">
            Diagnóstico em oficina · Bairro Agari, Londrina - PR
          </p>
        </motion.div>

        {/* Copy & Factual Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="lg:col-span-7"
        >
          <p className="text-sm font-medium text-[hsl(var(--secondary))]">
            Sobre a JP Máquinas
          </p>

          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[hsl(var(--foreground))]">
            Precisão técnica, sem rodeios.
          </h2>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[hsl(var(--foreground-muted))] sm:text-lg">
            Atuamos em Londrina com foco exclusivo em máquinas de lavar e lava e seca.
            Cada reparo começa pela causa real do defeito — eletrônica, mecânica ou
            hidráulica — com orçamento apresentado antes de qualquer execução.
          </p>

          <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[hsl(var(--border))] pt-10 sm:grid-cols-2">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.value}
                className="border-b border-[hsl(var(--border)/0.6)] pb-6"
              >
                <dt
                  className={`font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl ${
                    idx % 2 === 0
                      ? 'text-[hsl(var(--primary))]'
                      : 'text-[hsl(var(--secondary))]'
                  }`}
                >
                  {item.value}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-[hsl(var(--foreground-muted))]">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
