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
                            <div className="bg-white/20 p-4 rounded-full shadow-2xl">
                                <div className="relative h-[150px] w-[150px]">
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF4D6D] to-[#FF8A9B] rounded-full" />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute top-6">
                                            <path d="M5 9C5 7.89543 5.89543 7 7 7H17C18.1046 7 19 7.89543 19 9V18C19 19.1046 18.1046 20 17 20H7C5.89543 20 5 19.1046 5 18V9Z" fill="white"/>
                                            <path d="M8 10V6C8 4.34315 9.34315 3 11 3H13C14.6569 3 16 4.34315 16 6V10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            
                                            <g transform="translate(12, 14.5) scale(0.6)">
                                                <circle cx="0" cy="0" r="10" fill="white"/>
                                                <path d="M0 -5V0H4" stroke="#FF4D6D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                <path d="M-6 0H0" stroke="white" fill-opacity="0.5"/>
                                                <path d="M-6 3H0" stroke="white" fill-opacity="0.3"/>
                                                <path d="M-6 -3H0" stroke="white" fill-opacity="0.7"/>
                                                
                                                <g style={{
                                                    mask: 'url(#mask-gradient)',
                                                }}>
                                                    <path d="M-7 0 H-5" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                                                        <animate attributeName="stroke-dasharray" from="0 12" to="12 0" dur="1s" repeatCount="indefinite" />
                                                    </path>
                                                    <path d="M-7 3 H-5" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                                                        <animate attributeName="stroke-dasharray" from="0 12" to="12 0" dur="1s" delay="0.2s" repeatCount="indefinite" />
                                                    </path>
                                                    <path d="M-7 -3 H-5" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                                                        <animate attributeName="stroke-dasharray" from="0 12" to="12 0" dur="1s" delay="0.4s" repeatCount="indefinite" />
                                                    </path>
                                                </g>
                                            </g>
                                            
                                            <defs>
                                                <linearGradient id="fade-out" x1="0" y1="0" x2="1" y2="0">
                                                    <stop offset="0%" stopColor="white" stopOpacity="1" />
                                                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                                                </linearGradient>
                                                <mask id="mask-gradient">
                                                    <rect x="-10" y="-5" width="10" height="10" fill="url(#fade-out)" />
                                                </mask>
                                            </defs>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
};

export default CrossSell;
