import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MailPlus, Sparkles, MessageSquareQuote, Target } from "lucide-react";
import Link from "next/link";

const MoreTools = () => {
    const tools = [
        {
            icon: <MailPlus className="h-6 w-6" />,
            title: "Welcome Email Generator",
            description: "Create the perfect first impression.",
            href: "#"
        },
        {
            icon: <MessageSquareQuote className="h-6 w-6" />,
            title: "Re-engagement Email Generator",
            description: "Win back inactive customers.",
            href: "#"
        },
        {
            icon: <Sparkles className="h-6 w-6" />,
            title: "Discount Popup Text Generator",
            description: "Craft compelling popup copy.",
            href: "#"
        },
        {
            icon: <Target className="h-6 w-6" />,
            title: "Subject Line Optimizer",
            description: "Boost your open rates instantly.",
            href: "#"
        }
    ];

    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold font-headline">More Free Tools Like This</h2>
                    <p className="mt-4 text-lg text-foreground/80 max-w-2xl mx-auto">Explore our suite of AI tools to supercharge your marketing.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {tools.map((tool, index) => (
                        <Link href={tool.href} key={index} className="block h-full">
                            <Card className="h-full rounded-2xl shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border-border/80 hover:border-primary/50">
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <div className="text-primary">{tool.icon}</div>
                                        <CardTitle className="text-lg font-headline">{tool.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-foreground/70">{tool.description}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MoreTools;
