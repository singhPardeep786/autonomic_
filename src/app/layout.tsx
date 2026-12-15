import type { Metadata } from "next";
import './styles/global.scss';
import Header from './components/global/Header';
import Footer from './components/global/Footer';
import Loader from './components/global/Loader';
import CursorManager from './components/global/CursorManager';

export const metadata: Metadata = {
  title: "Autonomic",
  description: "Art made by machines, directed by people.",
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Loader />
        <CursorManager />
        <div className="site_wrapper">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
