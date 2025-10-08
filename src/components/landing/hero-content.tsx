import HeroSection from './hero-section';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

const HeroContent = ({ formId }: { formId: string }) => {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-headline tracking-tighter">
            Free Abandoned Cart Email Template Generator
          </h1>
          <p className="mt-6 text-lg text-foreground/80 max-w-xl mx-auto lg:mx-0">
            Generate high-converting abandoned cart emails in seconds with our free AI-powered tool.
          </p>
          <HeroSection formId={formId}>
            <Button
              size="lg"
              className="font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90 shadow-lg text-lg px-8 py-6 w-full sm:w-auto"
            >
              Generate Emails Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" asChild className="font-headline font-semibold w-full sm:w-auto text-lg px-8 py-6">
                <a href="#">Learn More</a>
            </Button>
          </HeroSection>
        </div>
        <div className="flex justify-center items-center p-8">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 512 512"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full max-w-sm h-auto drop-shadow-2xl"
                >
                <defs>
                    <linearGradient id="hero-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))', stopOpacity: 1 }} />
                    </linearGradient>
                </defs>
                <path
                    fill="url(#hero-gradient)"
                    d="M48 64h416c17.7 0 32 14.3 32 32v320c0 17.7-14.3 32-32 32H48c-17.7 0-32-14.3-32-32V96c0-17.7 14.3-32 32-32zm204.8 192.8L464 112H48l212.8 144.8zM48 416h416V148.2L256 295.1 48 148.2V416z"
                />
            </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroContent;
