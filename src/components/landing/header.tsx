import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const Header = () => {
  const navLinks = [
    { href: '#', label: 'Tools' },
    { href: '#', label: 'Pricing' },
    { href: '#', label: 'Docs' },
    { href: '#', label: 'Blog' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-primary"
            >
              <path d="M7 7h10v10" />
              <path d="M7 17L17 7" />
            </svg>
            <span className="font-bold font-headline">CartPing</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="hidden md:flex items-center space-x-2">
            <Button variant="ghost" asChild>
              <Link href="#">Login</Link>
            </Button>
            <Button asChild className="font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90">
              <Link href="#">Start for Free</Link>
            </Button>
          </nav>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col h-full">
                <div className="flex items-center border-b pb-4">
                  <Link href="/" className="flex items-center space-x-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6 text-primary"
                    >
                      <path d="M7 7h10v10" />
                      <path d="M7 17L17 7" />
                    </svg>
                    <span className="font-bold font-headline">CartPing</span>
                  </Link>
                </div>
                <nav className="flex flex-col space-y-4 mt-6 text-lg">
                  {navLinks.map((link) => (
                    <Link key={link.label} href={link.href} className="text-foreground/80 hover:text-foreground">
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto border-t pt-6 flex flex-col space-y-4">
                  <Button variant="outline" asChild>
                    <Link href="#">Login</Link>
                  </Button>
                  <Button asChild className="font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90">
                    <Link href="#">Start for Free</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
