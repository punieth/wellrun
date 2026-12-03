import { useEffect, useId, useRef, useState } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

interface MobileNavProps {
  items: NavItem[];
  ctaLabel: string;
  ctaHref: string;
}

export default function MobileNav({ items, ctaLabel, ctaHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-[4px] border border-cloud/35 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-cloud transition-[color,background-color,border-color,transform] duration-150 hover:border-lime hover:text-lime active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        <span>{open ? 'Close' : 'Menu'}</span>
      </button>

      {open ? (
        <nav
          id={panelId}
          aria-label="Mobile navigation"
          className="absolute inset-x-0 top-full z-40 border-b border-cloud/15 bg-ink px-6 py-6 shadow-lg"
        >
          <ul className="flex flex-col divide-y divide-cloud/10">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 font-display text-lg font-semibold text-cloud transition-colors duration-150 hover:text-lime"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 pt-4 border-t border-cloud/10">
            <a
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center rounded-[4px] bg-lime px-4 py-3 text-sm font-semibold text-ink transition-[color,background-color,border-color,transform] duration-150 hover:bg-lime-hover active:scale-[0.97]"
            >
              {ctaLabel}
            </a>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
