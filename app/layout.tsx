import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

// The text shown in the browser tab and in search results
export const metadata: Metadata = {
  title: {
    default: "IAS 1 to IFRS 18",
    template: "%s | IAS 1 to IFRS 18",
  },
  description: "A plain guide to IFRS 18 for finance teams in Pakistan.",
  // An empty icon, so browsers do not look for a picture that is not there
  icons: { icon: "data:," },
};

// This wraps every page: the header on top, the page in the middle, the footer below
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">
            <p>
              General information, not professional advice. This site is not connected with the IFRS
              Foundation. Check the Standard itself before you decide on an accounting treatment.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
