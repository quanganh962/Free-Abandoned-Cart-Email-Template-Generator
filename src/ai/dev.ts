import { config } from 'dotenv';
config();

import '@/ai/flows/generate-email-templates.ts';
import '@/ai/flows/analyze-generated-content-quality.ts';