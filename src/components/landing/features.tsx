import { Zap, Languages, Wallet, ClipboardCheck } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Save Hours Writing Emails",
      description: "Generate professional email copy in seconds, not hours. Focus on growing your business.",
    },
    {
      icon: <Languages className="h-6 w-6 text-primary" />,
      title: "Multiple Tones & Languages",
      description: "Craft emails that resonate with your audience, no matter where they are or what your brand voice is.",
    },
    {
      icon: <Wallet className="h-6 w-6 text-primary" />,
      title: "Increase Recovered Revenue",
      description: "Win back would-be customers with high-converting emails designed to drive action.",
    },
    {
      icon: <ClipboardCheck className="h-6 w-6 text-primary" />,
      title: "One-Click Copy & Export",
      description: "Easily copy individual emails or export all of them to a .txt file for quick implementation.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold font-headline">Why Use Our Generator?</h2>
          <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">
            Our AI-powered tool is built to make your life easier and your business more profitable.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-start text-left p-6 bg-background rounded-2xl shadow-sm">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold font-headline mb-2">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
