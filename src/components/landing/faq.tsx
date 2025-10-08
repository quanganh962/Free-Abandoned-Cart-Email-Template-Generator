import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Faq = () => {
    const faqs = [
        {
            question: "What is an abandoned cart email?",
            answer: "An abandoned cart email is a follow-up message sent to a customer who has added items to their shopping cart but left the site without completing the purchase. It's a powerful marketing strategy to recover lost sales."
        },
        {
            question: "How does this tool generate templates?",
            answer: "Our tool uses advanced AI models. You provide details about your store, product, and desired tone, and our AI generates customized, high-converting email templates based on best practices for abandoned cart recovery."
        },
        {
            question: "Can I use the emails for Shopify / WooCommerce?",
            answer: "Absolutely! The generated emails are plain text and can be copied and pasted into any email marketing platform or e-commerce system, including Shopify, WooCommerce, BigCommerce, Magento, and more."
        },
        {
            question: "Is the tool free to use?",
            answer: "Yes, our Abandoned Cart Email Templates Generator is completely free to use. You can generate as many templates as you need to help grow your business."
        }
    ];

    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold font-headline">Frequently Asked Questions</h2>
                </div>
                <div className="max-w-3xl mx-auto">
                    <Accordion type="single" collapsible className="w-full">
                        {faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="font-headline text-lg text-left">{faq.question}</AccordionTrigger>
                                <AccordionContent className="text-base text-foreground/80">
                                    {faq.answer}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
}

export default Faq;
