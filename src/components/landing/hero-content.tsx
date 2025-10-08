import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const HeroContent = ({ children }: { children: React.ReactNode }) => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-headline tracking-tighter">
            Free Abandoned Cart Email Template Generator
          </h1>
          <p className="mt-6 text-lg text-foreground/80 max-w-xl mx-auto lg:mx-0">
            Use our free AI-powered tool to generate high-converting abandoned cart email templates in seconds.
          </p>
          {children}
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
