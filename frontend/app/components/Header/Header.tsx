'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Button } from '../../ui/Button';
import { Menu } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';

interface NavItem {
  name: string;
  href: string;
}

interface HeaderProps {
  logoText?: string;
  navLinks: NavItem[];
}

const Header = ({ logoText = 'Todo App', navLinks = [] }: HeaderProps) => {
  const [activeNavIndex, setActiveNavIndex] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const handleNavClick = (index: number) => {
    setActiveNavIndex(index);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight text-foreground">{logoText}</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                activeNavIndex === index ? 'text-foreground' : 'text-secondary-foreground'
              }`}
              onClick={() => handleNavClick(index)}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md text-foreground hover:text-primary focus:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Desktop buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <ThemeToggle />
          <Button variant="outline" size="sm" asChild>
            <Link href="/login">Sign In</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-4 px-4 space-y-3">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className={`text-base font-medium transition-colors hover:text-primary p-2 rounded-md ${
                    activeNavIndex === index ? 'bg-accent text-accent-foreground' : 'text-secondary-foreground'
                  }`}
                  onClick={() => handleNavClick(index)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex flex-col space-y-2 pt-4">
              <div className="p-2 rounded-md text-center">
                <ThemeToggle />
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/login">Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export { Header };