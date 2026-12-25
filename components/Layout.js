import { Sora } from "next/font/google";

import Footer from "./Footer";
import Header from "./Header";
import Nav from "./Nav";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

const Layout = ({ children }) => (
  <div className={`site ${sora.variable} font-sora`}>
    <a className="skip-link" href="#main-content">
      Skip to content
    </a>
    <Header />
    <main id="main-content" tabIndex={-1}>
      {children}
    </main>
    <Footer />
    <Nav />
  </div>
);

export default Layout;
