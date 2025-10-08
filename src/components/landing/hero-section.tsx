"use client";
import React from 'react';

const HeroSection = ({ formId, children }: { formId: string, children: React.ReactNode }) => {
  const scrollToForm = () => {
    document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4" onClick={scrollToForm}>
        {children}
    </div>
  );
};

export default HeroSection;
