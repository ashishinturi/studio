'use server';

/**
 * @fileOverview A damage report generation AI agent.
 *
 * - generateDamageReport - A function that handles the damage report generation process.
 * - GenerateDamageReportInput - The input type for the generateDamageReport function.
 * - GenerateDamageReportOutput - The return type for the generateDamageReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDamageReportInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of the car with damage, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  damageDescription: z.string().describe('The description of the detected damages.'),
});
export type GenerateDamageReportInput = z.infer<typeof GenerateDamageReportInputSchema>;

const GenerateDamageReportOutputSchema = z.object({
  report: z.string().describe('A detailed report of the detected damages.'),
});
export type GenerateDamageReportOutput = z.infer<typeof GenerateDamageReportOutputSchema>;

export async function generateDamageReport(input: GenerateDamageReportInput): Promise<GenerateDamageReportOutput> {
  return generateDamageReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDamageReportPrompt',
  input: {schema: GenerateDamageReportInputSchema},
  output: {schema: GenerateDamageReportOutputSchema},
  prompt: `You are an AI expert in car damage assessment. Generate a concise report summarizing the detected damages, including damage types (e.g., scratch, dent), severity estimations (minor, moderate, severe), and location on the car. Use the provided damage description and image to create the report.

Damage Description: {{{damageDescription}}}
Photo: {{media url=imageDataUri}}`,
});

const generateDamageReportFlow = ai.defineFlow(
  {
    name: 'generateDamageReportFlow',
    inputSchema: GenerateDamageReportInputSchema,
    outputSchema: GenerateDamageReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
