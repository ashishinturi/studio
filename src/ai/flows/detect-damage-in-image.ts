'use server';
/**
 * @fileOverview AI flow to detect damage in car images.
 *
 * - detectDamageInImage - Detects and highlights potential damages in car images.
 * - DetectDamageInImageInput - The input type for the detectDamageInImage function.
 * - DetectDamageInImageOutput - The return type for the detectDamageInImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectDamageInImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo of a car, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type DetectDamageInImageInput = z.infer<typeof DetectDamageInImageInputSchema>;

const DetectDamageInImageOutputSchema = z.object({
  annotatedImage: z
    .string()
    .describe("The annotated image with damages highlighted, as a data URI."),
  damageReport: z.string().describe('A summary of the detected damages.'),
});
export type DetectDamageInImageOutput = z.infer<typeof DetectDamageInImageOutputSchema>;

export async function detectDamageInImage(input: DetectDamageInImageInput): Promise<DetectDamageInImageOutput> {
  return detectDamageInImageFlow(input);
}

const detectDamageInImagePrompt = ai.definePrompt({
  name: 'detectDamageInImagePrompt',
  input: {schema: DetectDamageInImageInputSchema},
  output: {schema: DetectDamageInImageOutputSchema},
  prompt: `You are an AI expert in car damage detection.

  Analyze the provided car image and identify any potential damages such as scratches, dents, or cracks.
  Highlight the detected damages in the image by generating an annotated image with clear visual indicators.
  Also, generate a concise damage report summarizing the identified damages with descriptions and severity estimates.

  Image: {{media url=imageDataUri}}
  damageReport: Damage report here
  annotatedImage: Annotated image here`,
});

const detectDamageInImageFlow = ai.defineFlow(
  {
    name: 'detectDamageInImageFlow',
    inputSchema: DetectDamageInImageInputSchema,
    outputSchema: DetectDamageInImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image-preview',
      prompt: [
        {media: {url: input.imageDataUri}},
        {text: 'highlight all the car damages in the image with red color.'},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });
    const {output} = await detectDamageInImagePrompt(input);
    return {
      annotatedImage: media!.url,
      damageReport: output!.damageReport,
    };
  }
);
