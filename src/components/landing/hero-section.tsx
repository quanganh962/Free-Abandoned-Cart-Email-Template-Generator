"use client";
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = ({ formId }: { formId: string }) => {
  const scrollToForm = () => {
    document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
        <Button
        size="lg"
        onClick={scrollToForm}
        className="font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90 shadow-lg text-lg px-8 py-6 w-full sm:w-auto"
        >
        Generate Emails Now <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
        <Button size="lg" variant="outline" asChild className="font-headline font-semibold w-full sm:w-auto text-lg px-8 py-6">
            <a href="#">Learn More</a>
        </Button>
    </div>
  );
};

export default HeroSection;
