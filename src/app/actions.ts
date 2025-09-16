'use server';

import { detectDamageInImage } from '@/ai/flows/detect-damage-in-image';
import type { AnalysisResult } from '@/lib/types';

export async function analyzeImageAction(
  imageDataUri: string
): Promise<{ success: true; data: AnalysisResult } | { success: false; error: string }> {
  try {
    if (!imageDataUri) {
      throw new Error('Image data is required.');
    }

    const result = await detectDamageInImage({ imageDataUri });

    if (!result.annotatedImage || !result.damageReport) {
      throw new Error('AI analysis failed to produce a valid result. Please try another image.');
    }

    const analysisResult: AnalysisResult = {
      id: new Date().toISOString() + Math.random(),
      originalImage: imageDataUri,
      annotatedImage: result.annotatedImage,
      report: result.damageReport,
    };

    return { success: true, data: analysisResult };
  } catch (e) {
    console.error(e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred during analysis.';
    return { success: false, error };
  }
}
