"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import { Linkedin, Twitter } from "lucide-react";

const Footer = ({ formId }: { formId: string }) => {
    const links = [
        { href: "#", label: "About" },
        { href: "#", label: "Blog" },
        { href: "#", label: "Privacy" },
        { href: "#", label: "Contact" },
        { href: "#", label: "Careers" },
    ];

    const socialLinks = [
        { href: "#", icon: <Twitter className="h-5 w-5" /> },
        { href: "#", icon: <Linkedin className="h-5 w-5" /> },
    ];
    
    const scrollToForm = () => {
        document.getElementById(formId)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <footer className="bg-secondary">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold font-headline">Ready to recover more sales?</h2>
                    <Button onClick={scrollToForm} size="lg" className="mt-6 font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90 shadow-lg">
                        Try the Generator Now
                    </Button>
                </div>
                <div className="border-t border-accent pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                           <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-6 w-6 text-primary"
                            >
                                <path d="M7 7h10v10" />
                                <path d="M7 17L17 7" />
                            </svg>
                            <span className="font-bold font-headline">CartPing</span>
                        </Link>
                    </div>
                    <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 my-4 md:my-0">
                        {links.map(link => (
                            <Link key={link.label} href={link.href} className="text-sm text-foreground/80 hover:text-foreground">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                    <div className="flex gap-4">
                        {socialLinks.map((link, index) => (
                            <Link key={index} href={link.href} className="text-foreground/60 hover:text-primary">
                                {link.icon}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="text-center text-sm text-foreground/60 mt-8">
                    © {new Date().getFullYear()} CartPing. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
