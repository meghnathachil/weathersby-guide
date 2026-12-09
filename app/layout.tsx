
import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <Link href="/" className="site-logo">
            Weathersby Guild
          </Link>

          <nav>
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>

            <div className="dropdown">
              <Link href="/members">Locate a Member</Link>

              <div className="dropdown-menu">
                <Link href="/domestic">
                  Domestic Members
                </Link>
                <Link href="/international">
                  International Members
                </Link>
              </div>
            </div>

            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        {children}

        <footer className="footer">
          <h2>Weathersby Guild</h2>

          <p>Peachtree City, GA 30269</p>

          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/members">Locate a Member</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <p>
            © 2026 Weathersby Guild.
            All Rights Reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
