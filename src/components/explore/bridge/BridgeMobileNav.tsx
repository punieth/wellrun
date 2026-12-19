import { useEffect, useState } from 'react';

export interface BridgeNavItem {
  label: string;
  href: string;
}

interface BridgeMobileNavProps {
  items: BridgeNavItem[];
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
}

export default function BridgeMobileNav({
  items,
  ctaLabel,
  ctaHref,
  ctaExternal = false,
}: BridgeMobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="bridge-mobile-drawer"
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        className="inline-flex min-h-[38px] items-center justify-center rounded-[4px] border border-[#F5F7FC]/45 px-3.5 py-1.5 text-[14px] font-medium text-[#F5F7FC] transition-[background-color,border-color,transform] duration-150 hover:border-[#F5F7FC]/80 hover:bg-[#F5F7FC]/10 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9F36A]"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      {open ? (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-[64px] z-30 bg-[#0B1B4D]/55 backdrop-blur-[2px]"
          />
          <div
            id="bridge-mobile-drawer"
            className="fixed inset-x-0 top-[64px] z-40 border-b border-[#F5F7FC]/15 bg-[#1038B5] px-5 pt-4 pb-6 shadow-xl"
          >
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col divide-y divide-[#F5F7FC]/12">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-3.5 text-[16px] font-medium text-[#F5F7FC]/92 transition-colors hover:text-[#C9F36A]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-2">
                <a
                  href={ctaHref}
                  target={ctaExternal ? '_blank' : undefined}
                  rel={ctaExternal ? 'noopener noreferrer' : undefined}
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-[7px] bg-[#C9F36A] px-5 py-3 text-[15px] font-semibold text-[#17212D] transition-[background-color,transform] duration-150 hover:bg-[#B8E74F] active:scale-[0.98]"
                >
                  {ctaLabel}
                </a>
              </div>
            </nav>
          </div>
        </>
      ) : null}
    </div>
  );
}
