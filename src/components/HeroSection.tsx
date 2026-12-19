import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BUSINESS, HERO_IMAGE } from '../data/business';
import { buildServiceInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS.phoneRaw,
    buildServiceInquiryMessage()
  );

  return (
    <section
      id="inicio"
      className="bg-ocean-glow relative flex min-h-[min(79svh,750px)] items-center pt-[96px] pb-12 sm:pt-[108px] sm:pb-14 lg:pb-16"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-sm font-medium text-[hsl(var(--foreground-muted))]">
            <span>Assistência Técnica</span>
            <span aria-hidden="true" className="mx-2 text-[hsl(var(--border-strong))]">
              ·
            </span>
            <span className="text-[hsl(var(--secondary))]">Londrina, PR</span>
          </p>

          <h1 className="mt-5 font-display text-[clamp(2.4rem,4.1vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[hsl(var(--foreground))]">
            Sua lavadora pronta para operar.
          </h1>

          <p className="mt-6 max-w-[38ch] text-base leading-relaxed text-[hsl(var(--foreground-muted))] sm:text-lg">
            Diagnóstico técnico em bancada para máquinas de lavar e lava e seca, com
            atendimento direto no WhatsApp.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[hsl(var(--primary))] px-6 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition-all duration-200 hover:bg-[hsl(var(--primary-hover))] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              Conversar no WhatsApp
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="group inline-flex min-h-[48px] items-center gap-2 px-3 py-3 text-sm font-medium text-[hsl(var(--foreground-muted))] transition-colors duration-200 hover:text-[hsl(var(--foreground))] whitespace-nowrap shrink-0"
            >
              Ver serviços
              <ArrowDown
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        {/* Dominant Hero Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <figure className="relative overflow-hidden rounded-[var(--surface-radius-xl)] border border-[hsl(var(--border-strong)/0.65)] bg-[hsl(var(--surface))]">
            <div className="aspect-[16/10] w-full sm:aspect-[16/9]">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[hsl(var(--background)/0.55)] via-transparent to-transparent"
            />
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
