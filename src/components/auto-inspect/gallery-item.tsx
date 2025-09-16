'use client';

import type { AnalysisResult } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { ResultView } from './result-view';
import { Eye } from 'lucide-react';

type GalleryItemProps = {
  result: AnalysisResult;
};

export function GalleryItem({ result }: GalleryItemProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="overflow-hidden cursor-pointer group transition-all hover:shadow-lg hover:border-primary/50">
          <CardContent className="p-0">
            <div className="relative aspect-video">
              <Image
                src={result.originalImage}
                alt="Analyzed car"
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 text-white p-2 rounded-md bg-black/50">
                  <Eye className="h-5 w-5" />
                  <span>View Report</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-4xl w-[95vw]">
        <DialogHeader>
          <DialogTitle>Analysis Details</DialogTitle>
        </DialogHeader>
        <div className="max-h-[80vh] overflow-y-auto p-1">
          <ResultView result={result} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
