'use client';

import Link from 'next/link';

interface NavigationItem {
  name: string;
  href: string;
}

interface FooterProps {
  copyrightText?: string;
  links: NavigationItem[];
}

const Footer = ({
  copyrightText = '© 2026 Todo App. All rights reserved.',
  links = []
}: FooterProps) => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Todo App</h3>
            <p className="text-secondary-foreground">
              A professional Todo application designed to boost your productivity and help you stay organized.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Connect</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="#" className="text-secondary-foreground hover:text-primary transition-colors block py-2 px-1 min-h-[44px] flex items-center">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-secondary-foreground">{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
};

export { Footer };