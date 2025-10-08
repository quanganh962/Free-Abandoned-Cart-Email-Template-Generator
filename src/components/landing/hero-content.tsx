import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import HeroSection from './hero-section';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

const HeroContent = ({ formId }: { formId: string }) => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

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
        <div className="flex justify-center items-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={600}
              height={450}
              className="rounded-2xl shadow-2xl object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroContent;
