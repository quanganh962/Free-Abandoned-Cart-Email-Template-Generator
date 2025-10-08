import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import EmailGeneratorTool from '@/components/landing/email-generator-tool';
import HowToUse from '@/components/landing/how-to-use';
import Features from '@/components/landing/features';
import Faq from '@/components/landing/faq';
import CrossSell from '@/components/landing/cross-sell';
import MoreTools from '@/components/landing/more-tools';
import Footer from '@/components/landing/footer';
import HeroContent from '@/components/landing/hero-content';

export default function Home() {
  const formId = "email-generator-form";
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <HeroContent>
          <HeroSection formId={formId} />
        </HeroContent>
        <EmailGeneratorTool id={formId} />
        <HowToUse />
        <Features />
        <Faq />
        <CrossSell />
        <MoreTools />
      </main>
      <Footer formId={formId} />
    </div>
  );
}
