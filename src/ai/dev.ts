import { config } from 'dotenv';
config();

import '@/ai/flows/detect-damage-in-image.ts';
import '@/ai/flows/generate-damage-report.ts';