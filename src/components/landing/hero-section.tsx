"use client";
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

const HeroSection = ({ formId }: { formId: string }) => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  const scrollToForm = () => {
    document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-headline tracking-tighter">
            Abandoned Cart Email Templates Generator
            <span className="text-primary"> – Free Online Tool</span>
          </h1>
          <p className="mt-6 text-lg text-foreground/80 max-w-xl mx-auto lg:mx-0">
            Generate high-converting abandoned cart emails with AI in seconds.
          </p>
          <div className="mt-8 flex justify-center lg:justify-start">
            <Button
              size="lg"
              onClick={scrollToForm}
              className="font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90 shadow-lg"
            >
              Try It Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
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

export default HeroSection;
