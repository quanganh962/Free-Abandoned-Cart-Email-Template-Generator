import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const CrossSell = () => {
    return (
        <section className="py-16 sm:py-24 bg-secondary">
            <div className="container mx-auto px-4">
                <Card className="bg-gradient-to-br from-primary via-[#FF6781] to-[#FF758C] text-primary-foreground rounded-2xl overflow-hidden shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
                        <div className="p-8 sm:p-12">
                            <h2 className="text-3xl sm:text-4xl font-bold font-headline">Use Our Shopify App – DingDoong for Smart Notifications</h2>
                            <p className="mt-4 text-lg opacity-90">Automate real-time notifications & recover lost sales easily with our all-in-one solution.</p>
                            <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-white/90 font-semibold font-headline">
                                <Link href="#">Install on Shopify <ArrowRight className="ml-2 h-5 w-5"/></Link>
                            </Button>
                        </div>
                        <div className="hidden md:flex items-center justify-center p-8">
                            <Image 
                                src="https://cdn.shopify.com/app-store/listing_images/32acb355119836c1d4cf245b88ab534c/icon/CIThter3vY8DEAE=.png"
                                alt="Logo for the DingDoong app."
                                width={150}
                                height={150}
                                className="rounded-full shadow-2xl"
                            />
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
};

export default CrossSell;
