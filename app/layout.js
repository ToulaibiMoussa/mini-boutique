import './globals.css';
import { Header, Footer } from '@/components/SiteChrome';
export const metadata = { title: 'Maison Pépites — Les petits riens qui font du bien', description: 'Une boutique démo pleine de petits objets et de grandes joies.' };
export default function RootLayout({ children }) { return <html lang="fr"><body><Header /><main>{children}</main><Footer /></body></html> }
