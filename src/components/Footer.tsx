import { BUSINESS } from '../data/business';
import { buildServiceInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    BUSINESS.phoneRaw,
    buildServiceInquiryMessage()
  );

  return (
    <footer className="border-t border-[hsl(var(--border))] bg-[hsl(var(--background))] py-12">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div>
          <p className="font-display text-base font-semibold tracking-tight text-[hsl(var(--foreground))]">
            {BUSINESS.name}
          </p>
          <p className="mt-2 max-w-[44ch] text-xs leading-relaxed text-[hsl(var(--foreground-subtle))]">
            {BUSINESS.address}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech mt-1 inline-block text-xs text-[hsl(var(--foreground-muted))] transition-colors hover:text-[hsl(var(--primary))]"
          >
            {BUSINESS.phoneDisplay}
          </a>
        </div>

        <div className="flex flex-col gap-4 lg:items-end">
          <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-6 text-sm">
            <a
              href="#inicio"
              className="text-[hsl(var(--foreground-muted))] transition-colors hover:text-[hsl(var(--foreground))]"
            >
              Início
            </a>
            <a
              href="#servicos"
              className="text-[hsl(var(--foreground-muted))] transition-colors hover:text-[hsl(var(--foreground))]"
            >
              Serviços
            </a>
            <a
              href="#sobre"
              className="text-[hsl(var(--foreground-muted))] transition-colors hover:text-[hsl(var(--foreground))]"
            >
              Sobre
            </a>
            <a
              href="#contato"
              className="text-[hsl(var(--foreground-muted))] transition-colors hover:text-[hsl(var(--foreground))]"
            >
              Contato
            </a>
          </nav>

          <p className="text-xs text-[hsl(var(--foreground-subtle))]">
            © {new Date().getFullYear()} {BUSINESS.brandShort}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
