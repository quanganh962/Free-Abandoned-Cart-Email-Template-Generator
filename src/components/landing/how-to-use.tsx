import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { List, Pencil, Send } from "lucide-react";

const HowToUse = () => {
    const steps = [
        {
            icon: <Pencil className="h-8 w-8" />,
            title: "1. Enter your store details",
            description: "Fill in your store name, the product left behind, and any special offers.",
        },
        {
            icon: <List className="h-8 w-8" />,
            title: "2. Choose tone & language",
            description: "Select the perfect tone and language to match your brand's voice.",
        },
        {
            icon: <Send className="h-8 w-8" />,
            title: "3. Generate and copy",
            description: "Instantly get three email templates. Copy them with one click!",
        },
    ];

    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold font-headline">How to Use the Generator</h2>
                    <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">Just three simple steps to recover your sales.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <Card key={index} className="text-center rounded-2xl shadow-sm hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className="mx-auto bg-secondary text-primary rounded-full h-16 w-16 flex items-center justify-center">
                                    {step.icon}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <h3 className="text-xl font-semibold font-headline mb-2">{step.title}</h3>
                                <p className="text-foreground/70">{step.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowToUse;
