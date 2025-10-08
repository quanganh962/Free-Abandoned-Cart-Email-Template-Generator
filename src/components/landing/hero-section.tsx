"use client";
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = ({ formId }: { formId: string }) => {
  const scrollToForm = () => {
    document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mt-8 flex justify-center lg:justify-start">
        <Button
        size="lg"
        onClick={scrollToForm}
        className="font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90 shadow-lg"
        >
        Generate Emails Now <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
    </div>
  );
};

export default HeroSection;
