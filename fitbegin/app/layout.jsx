import { Exo } from 'next/font/google';
import './globals.css';
const exo = Exo({ subsets: ['latin'] });
export const metadata = { title: 'FitBegin | Fitness Club', description: 'Gym facilities, services, trainers and blog.' };
export default function Layout({ children }) {
  return <html lang="en"><body className={exo.className}>{children}</body></html>;
}
