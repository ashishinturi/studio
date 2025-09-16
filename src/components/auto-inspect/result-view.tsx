'use client';

import type { AnalysisResult } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

type ResultViewProps = {
  result: AnalysisResult;
};

export function ResultView({ result }: ResultViewProps) {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Analysis Complete</CardTitle>
        <CardDescription>
          Review the detected damages and the generated report below.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <Tabs defaultValue="annotated" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="annotated">Damaged Image</TabsTrigger>
            <TabsTrigger value="original">Original Image</TabsTrigger>
          </TabsList>
          <TabsContent value="annotated" className="mt-4">
            <div className="aspect-video relative overflow-hidden rounded-lg border">
              <Image
                src={result.annotatedImage}
                alt="Annotated car image with damages"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </TabsContent>
          <TabsContent value="original" className="mt-4">
            <div className="aspect-video relative overflow-hidden rounded-lg border">
              <Image
                src={result.originalImage}
                alt="Original car image"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </TabsContent>
        </Tabs>

        <div className="space-y-4">
          <h3 className="text-xl font-headline font-semibold">Damage Report</h3>
          <Separator />
          <div className="prose prose-sm dark:prose-invert max-w-none text-foreground/90 whitespace-pre-wrap rounded-md bg-secondary/50 p-4 border">
            {result.report}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
