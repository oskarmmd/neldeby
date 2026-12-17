'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '@/components/ui/Button';
import Icon from '@/components/ui/Icon';
import { nav, site } from '@/data/site';
import styles from './Header.module.css';

const mobileLinks = [{ href: '/', label: 'Forside' }, ...nav];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo} aria-label={`${site.name}, forside`}>
          <Image src="/images/neldeby-logo.png" alt={site.name} width={1000} height={597} priority />
        </Link>

        <nav className={styles.nav} aria-label="Hovedmenu">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href={site.phoneHref} className={styles.phone} aria-label={`Ring på ${site.phone}`}>
            <Icon name="phone" size={18} color="var(--orange-700)" />
            {site.phone}
          </a>
          <Button href="/kontakt" variant="outline">
            Få et gratis tilbud
          </Button>
        </div>

        <button
          type="button"
          className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobilmenu"
          aria-label={open ? 'Luk menu' : 'Åbn menu'}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {open && (
        <div id="mobilmenu" className={styles.menu}>
          <nav aria-label="Mobilmenu">
            {mobileLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className={styles.menuLink}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.label}
                <Icon name="arrow-right" size={20} color="var(--concrete-500)" />
              </Link>
            ))}
          </nav>
          <Button href="/kontakt" size="lg" icon="arrow-right" fullWidth onClick={close}>
            Få et gratis tilbud
          </Button>
          <div className={styles.menuPhone}>
            <span className="label">Ring direkte</span>
            <a href={site.phoneHref} onClick={close}>
              {site.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
