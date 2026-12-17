import { Archivo, DM_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileBar from '@/components/layout/MobileBar';
import Notice from '@/components/layout/Notice';
import HideOnAdmin from '@/components/layout/HideOnAdmin';
import { getIndstillinger } from '@/lib/indstillinger';
import { site } from '@/data/site';

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

export const metadata = {
  title: {
    default: `Tømrer i ${site.area} · ${site.name}`,
    template: `%s · ${site.name}`,
  },
  description:
    `Tømrer og bygningskonstruktør for private boligejere i ${site.area}. Gratis besøg og tilbud, én fast kontakt og svar inden for 24 timer.`,
  robots: { index: false, follow: false },
};

export const revalidate = 60;

export default async function RootLayout({ children }) {
  const { besked } = await getIndstillinger();

  return (
    <html lang="da" className={`${archivo.variable} ${dmMono.variable}`}>
      <body>
        <a className="skip-link" href="#indhold">
          Spring til indhold
        </a>
        <HideOnAdmin>
          <Notice text={besked} />
          <Header />
        </HideOnAdmin>
        <main id="indhold">{children}</main>
        <HideOnAdmin>
          <Footer />
          <MobileBar />
        </HideOnAdmin>
      </body>
    </html>
  );
}
