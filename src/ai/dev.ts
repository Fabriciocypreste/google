import { config } from 'dotenv';
config();

import '@/ai/flows/content-recommendations.ts';
import '@/ai/flows/adaptive-streaming.ts';
import '@/ai/flows/pin-verification.ts';
import '@/ai/flows/m3u-parser.ts';
