'use server';

/**
 * @fileOverview Analyzes the quality and potential results of generated content using AI.
 *
 * - analyzeContentQuality - A function that analyzes the quality of generated content.
 * - AnalyzeContentQualityInput - The input type for the analyzeContentQuality function.
 * - AnalyzeContentQualityOutput - The return type for the analyzeContentQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeContentQualityInputSchema = z.object({
  email1: z.string().describe('The first generated email template (Reminder).'),
  email2: z.string().describe('The second generated email template (Follow-up).'),
  email3: z.string().describe('The third generated email template (Final Call).'),
  storeName: z.string().describe('The name of the store.'),
  productName: z.string().describe('The name of the product.'),
  discountOffer: z.string().describe('The discount offer applied.'),
  toneOfVoice: z.string().describe('The tone of voice used in the emails.'),
  language: z.string().describe('The language of the emails.'),
  ctaText: z.string().optional().describe('The optional call to action text.'),
});
export type AnalyzeContentQualityInput = z.infer<typeof AnalyzeContentQualityInputSchema>;

const AnalyzeContentQualityOutputSchema = z.object({
  overallQuality: z.string().describe('An overall assessment of the quality of the generated email templates.'),
  potentialResults: z.string().describe('An analysis of the potential results of using the generated email templates, including possible improvements.'),
});
export type AnalyzeContentQualityOutput = z.infer<typeof AnalyzeContentQualityOutputSchema>;

export async function analyzeContentQuality(input: AnalyzeContentQualityInput): Promise<AnalyzeContentQualityOutput> {
  return analyzeContentQualityFlow(input);
}

const analyzeContentQualityPrompt = ai.definePrompt({
  name: 'analyzeContentQualityPrompt',
  input: {schema: AnalyzeContentQualityInputSchema},
  output: {schema: AnalyzeContentQualityOutputSchema},
  prompt: `You are an AI expert in marketing and email campaigns. Analyze the quality of the provided email templates and their potential results.

  Consider factors like grammar, clarity, persuasiveness, and the likelihood of converting abandoned carts into successful purchases. Provide specific recommendations for improvements.

  Store Name: {{{storeName}}}
  Product Name: {{{productName}}}
  Discount Offer: {{{discountOffer}}}
  Tone of Voice: {{{toneOfVoice}}}
  Language: {{{language}}}
  CTA Text: {{{ctaText}}}

  Email 1 (Reminder): {{{email1}}}
  Email 2 (Follow-up): {{{email2}}}
  Email 3 (Final Call): {{{email3}}}`,
});

const analyzeContentQualityFlow = ai.defineFlow(
  {
    name: 'analyzeContentQualityFlow',
    inputSchema: AnalyzeContentQualityInputSchema,
    outputSchema: AnalyzeContentQualityOutputSchema,
  },
  async input => {
    const {output} = await analyzeContentQualityPrompt(input);
    return output!;
  }
);
