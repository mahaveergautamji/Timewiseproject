import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-timetable-rearrangements.ts';
import '@/ai/flows/generate-optimized-timetable.ts';
import '@/ai/flows/detect-and-resolve-clashes.ts';