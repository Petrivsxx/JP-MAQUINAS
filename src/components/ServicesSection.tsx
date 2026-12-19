import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS, SERVICES, type ServiceItem } from '../data/business';
import { buildServiceInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';

const VIEWPORT = { once: true, amount: 0.15 } as const;
const EASE = [0.16, 1, 0.3, 1] as const;

function FeaturedServiceCard({
  service,
  delay,
}: {
  service: ServiceItem;
  delay: number;
}) {
  const href = buildWhatsAppUrl(
    BUSINESS.phoneRaw,
    buildServiceInquiryMessage(service.title)
  );
  const isWide = service.layoutSpan === 'wide';

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className={`group relative flex flex-col overflow-hidden rounded-[var(--surface-radius-lg)] border border-[hsl(var(--border))] bg-[hsl(var(--surface))] transition-colors duration-200 hover:border-[hsl(var(--border-strong))] ${
        isWide ? 'lg:col-span-7' : 'lg:col-span-5'
      }`}
    >
      <div className="relative h-[260px] w-full overflow-hidden bg-[hsl(var(--surface-elevated))] sm:h-[310px] lg:h-[340px]">
        {service.image && (
          <SafeImage
            src={service.image}
            alt={service.imageAlt ?? service.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[hsl(var(--surface))] via-[hsl(var(--surface)/0.18)] to-transparent"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
        <div>
          <p className="text-xs font-medium text-[hsl(var(--foreground-muted))]">
            <span className="font-mono-tech text-[hsl(var(--primary))]">
              {service.index}
            </span>
            <span aria-hidden="true" className="mx-2 text-[hsl(var(--border-strong))]">
              ·
            </span>
            <span>{service.category}</span>
          </p>

          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[hsl(var(--foreground))] sm:text-[1.65rem]">
            {service.title}
          </h3>

          <p className="mt-2.5 max-w-[44ch] text-sm leading-relaxed text-[hsl(var(--foreground-muted))] sm:text-[15px]">
            {service.summary}
          </p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Conversar no WhatsApp sobre ${service.title}`}
          className={`mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium transition-colors duration-200 ${
            service.accent === 'secondary'
              ? 'text-[hsl(var(--secondary))] hover:text-[hsl(var(--secondary-hover))]'
              : 'text-[hsl(var(--primary))] hover:text-[hsl(var(--primary-hover))]'
          }`}
        >
          Solicitar orçamento
          <ArrowUpRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.article>
  );
}

function SecondaryServiceCard({
  service,
  delay,
}: {
  service: ServiceItem;
  delay: number;
}) {
  const href = buildWhatsAppUrl(
    BUSINESS.phoneRaw,
    buildServiceInquiryMessage(service.title)
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.6, delay, ease: EASE }}
      className="group glass-panel flex flex-col justify-between rounded-[var(--surface-radius-lg)] p-6 transition-colors duration-200 hover:border-[hsl(var(--border-strong))] sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-medium text-[hsl(var(--foreground-muted))]">
            <span
              className={`font-mono-tech ${
                service.accent === 'secondary'
                  ? 'text-[hsl(var(--secondary))]'
                  : 'text-[hsl(var(--primary))]'
              }`}
            >
              {service.index}
            </span>
            <span aria-hidden="true" className="mx-2 text-[hsl(var(--border-strong))]">
              ·
            </span>
            <span>{service.category}</span>
          </p>
        </div>

        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-[hsl(var(--foreground))] sm:text-[1.35rem]">
          {service.title}
        </h3>

        <p className="mt-2.5 max-w-[40ch] text-sm leading-relaxed text-[hsl(var(--foreground-muted))]">
          {service.summary}
        </p>
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar no WhatsApp sobre ${service.title}`}
        className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-[hsl(var(--foreground))] transition-colors duration-200 hover:text-[hsl(var(--primary))]"
      >
        Conversar no WhatsApp
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
    </motion.article>
  );
}

export function ServicesSection() {
  const featured = SERVICES.filter((item) => item.featured);
  const secondary = SERVICES.filter((item) => !item.featured);

  return (
    <section
      id="servicos"
      className="scroll-mt-[72px] border-t border-[hsl(var(--border)/0.75)] py-16 sm:py-24 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[hsl(var(--primary))]">
              Serviços especializados
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[hsl(var(--foreground))]">
              Oito frentes de reparo em bancada.
            </h2>
          </div>

          <p className="max-w-[38ch] text-sm leading-relaxed text-[hsl(var(--foreground-muted))] sm:text-base">
            Cada equipamento passa por checagem eletrônica, mecânica e hidráulica
            antes de qualquer troca de peça.
          </p>
        </motion.div>

        {/* Asymmetric Bento Row: 4 Photographed Flagship Services */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-7">
          {featured.map((service, idx) => (
            <FeaturedServiceCard
              key={service.id}
              service={service}
              delay={idx * 0.05}
            />
          ))}
        </div>

        {/* Clean Hairline Glass Grid: 4 Additional Technical Services */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-7 lg:grid-cols-4 lg:gap-7">
          {secondary.map((service, idx) => (
            <SecondaryServiceCard
              key={service.id}
              service={service}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
