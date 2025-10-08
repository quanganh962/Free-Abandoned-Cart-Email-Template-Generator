"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  generateEmailTemplates,
  type GenerateEmailTemplatesOutput,
} from '@/ai/flows/generate-email-templates';
import {
  analyzeContentQuality,
  type AnalyzeContentQualityOutput,
} from '@/ai/flows/analyze-generated-content-quality';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Info, Mail, Copy, Download, Wand2, BarChart2 } from 'lucide-react';
import { Textarea } from '../ui/textarea';

const formSchema = z.object({
  storeName: z.string().min(1, 'This field is required.'),
  productName: z.string().min(1, 'This field is required.'),
  discountOffer: z.enum(['None', '5%', '10%', '20%']),
  toneOfVoice: z.enum(['Friendly', 'Professional', 'Urgent', 'Playful']),
  language: z.enum(['EN', 'FR', 'ES', 'VN']),
  ctaText: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const fieldTooltips: Record<keyof FormValues, string> = {
  storeName: 'The name of your online store.',
  productName: 'The name of the product left in the cart.',
  discountOffer: 'Select a discount to offer in the final email.',
  toneOfVoice: 'Choose the tone for the generated emails.',
  language: 'Select the language for the email templates.',
  ctaText: 'Optional: Custom text for the call-to-action button (e.g., "Complete your purchase!").'
};

const EmailCard = ({ title, content, onCopy }: { title: string, content: string, onCopy: () => void }) => (
    <Card className="rounded-2xl flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Mail className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-headline">{title}</CardTitle>
        </div>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={onCopy}>
                        <Copy className="h-4 w-4" />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>
                    <p>Copy</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
      </CardHeader>
      <CardContent className="flex-grow">
        <Textarea readOnly value={content} className="h-full min-h-[200px] text-sm bg-muted/50 resize-none" />
      </CardContent>
    </Card>
);

const EmailGeneratorTool = ({ id }: { id: string }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedEmails, setGeneratedEmails] = useState<GenerateEmailTemplatesOutput | null>(null);
  const [analysis, setAnalysis] = useState<AnalyzeContentQualityOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      storeName: '',
      productName: '',
      discountOffer: '10%',
      toneOfVoice: 'Friendly',
      language: 'EN',
      ctaText: 'Complete your purchase!',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setGeneratedEmails(null);
    setAnalysis(null);

    try {
      const emails = await generateEmailTemplates(data);
      setGeneratedEmails(emails);
      
      const analysisData = { ...data, ...emails };
      const analysisResult = await analyzeContentQuality(analysisData);
      setAnalysis(analysisResult);
    } catch (error) {
      console.error('Error generating emails:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate email templates. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const copyToClipboard = (text: string, emailName: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: 'Copied!', description: `${emailName} template copied to clipboard.` });
  };

  const copyAllToClipboard = () => {
    if (!generatedEmails) return;
    const allEmails = `Email 1 - Reminder:\n\n${generatedEmails.email1}\n\n---\n\nEmail 2 - Follow-up:\n\n${generatedEmails.email2}\n\n---\n\nEmail 3 - Final Call:\n\n${generatedEmails.email3}`;
    navigator.clipboard.writeText(allEmails);
    toast({ title: 'Copied!', description: 'All email templates copied to clipboard.' });
  };

  const downloadAsTxt = () => {
    if (!generatedEmails) return;
    const allEmails = `Email 1 - Reminder:\n\n${generatedEmails.email1}\n\n---\n\nEmail 2 - Follow-up:\n\n${generatedEmails.email2}\n\n---\n\nEmail 3 - Final Call:\n\n${generatedEmails.email3}`;
    const blob = new Blob([allEmails], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'abandoned-cart-emails.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id={id} className="scroll-mt-20 py-16 sm:py-24 bg-secondary">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto shadow-lg rounded-2xl">
          <CardHeader className="text-center">
            <Wand2 className="mx-auto h-10 w-10 text-primary mb-2" />
            <CardTitle className="text-3xl font-headline">Generate Your Emails</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(Object.keys(form.getValues()) as Array<keyof FormValues>).map((fieldName) => {
                      if(fieldName === "discountOffer" || fieldName === "toneOfVoice" || fieldName === "language") {
                          return (
                              <FormField key={fieldName} control={form.control} name={fieldName} render={({ field }) => (
                                <FormItem>
                                    <div className="flex items-center gap-2">
                                        <FormLabel>{fieldName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</FormLabel>
                                        <TooltipProvider><Tooltip><TooltipTrigger asChild><Info className="h-4 w-4 text-muted-foreground cursor-help" /></TooltipTrigger><TooltipContent><p>{fieldTooltips[fieldName]}</p></TooltipContent></Tooltip></TooltipProvider>
                                    </div>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl><SelectTrigger><SelectValue placeholder={`Select ${fieldName}`} /></SelectTrigger></FormControl>
                                        <SelectContent>
                                            {formSchema.shape[fieldName]._def.values.map((val: string) => <SelectItem key={val} value={val}>{val}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                              )}
                            />
                          )
                      }
                      return (
                        <FormField key={fieldName} control={form.control} name={fieldName} render={({ field }) => (
                          <FormItem>
                            <div className="flex items-center gap-2">
                                <FormLabel>{fieldName.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</FormLabel>
                                <TooltipProvider><Tooltip><TooltipTrigger asChild><Info className="h-4 w-4 text-muted-foreground cursor-help" /></TooltipTrigger><TooltipContent><p>{fieldTooltips[fieldName]}</p></TooltipContent></Tooltip></TooltipProvider>
                            </div>
                            <FormControl><Input placeholder={`e.g., Your ${fieldName === 'ctaText' ? 'CTA' : 'Value'}`} {...field} /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      );
                  })}
                </div>
                <Button type="submit" disabled={isLoading} className="w-full font-headline font-semibold bg-gradient-to-r from-[#FF4D6D] to-[#FF758C] text-primary-foreground hover:opacity-90 text-lg py-6">
                  {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</> : 'Generate Emails'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {isLoading && !generatedEmails && (
          <div className="text-center mt-8 space-y-2">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="text-foreground/80">Generating your email magic... This might take a moment.</p>
          </div>
        )}
        
        {generatedEmails && (
          <div className="mt-12 space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
                <h2 className="text-3xl font-bold font-headline">Your Generated Emails</h2>
                <p className="mt-2 text-foreground/80">Copy, export, or use them right away!</p>
            </div>
            <div className="flex justify-center gap-4">
                <Button onClick={copyAllToClipboard} variant="outline" className="font-semibold"><Copy className="mr-2 h-4 w-4"/>Copy All</Button>
                <Button onClick={downloadAsTxt} variant="outline" className="font-semibold"><Download className="mr-2 h-4 w-4"/>Export to .txt</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <EmailCard title="Email 1 – Reminder" content={generatedEmails.email1} onCopy={() => copyToClipboard(generatedEmails.email1, "Reminder")} />
              <EmailCard title="Email 2 – Follow-up" content={generatedEmails.email2} onCopy={() => copyToClipboard(generatedEmails.email2, "Follow-up")} />
              <EmailCard title="Email 3 – Final Call" content={generatedEmails.email3} onCopy={() => copyToClipboard(generatedEmails.email3, "Final Call")} />
            </div>
          </div>
        )}

        {analysis && (
          <div className="mt-12 animate-in fade-in duration-500">
            <Card className="max-w-4xl mx-auto shadow-lg rounded-2xl border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3">
                    <BarChart2 className="h-8 w-8 text-primary" />
                    <CardTitle className="text-3xl font-headline">AI-Powered Analysis</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 text-base">
                <div>
                  <h3 className="font-semibold font-headline text-lg">Overall Quality</h3>
                  <p className="text-foreground/90 mt-1">{analysis.overallQuality}</p>
                </div>
                <div>
                  <h3 className="font-semibold font-headline text-lg">Potential Results & Improvements</h3>
                  <p className="text-foreground/90 mt-1 whitespace-pre-line">{analysis.potentialResults}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};

export default EmailGeneratorTool;
