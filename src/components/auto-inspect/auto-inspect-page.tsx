'use client';

import { ChangeEvent, DragEvent, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { UploadCloud, FileImage, Trash2 } from 'lucide-react';
import { analyzeImageAction } from '@/app/actions';
import type { AnalysisResult } from '@/lib/types';
import { LoadingView } from './loading-view';
import { ResultView } from './result-view';
import { GalleryItem } from './gallery-item';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Separator } from '../ui/separator';

const placeholderImage = PlaceHolderImages.find(p => p.id === 'car-upload-placeholder');

export function AutoInspectPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [latestResult, setLatestResult] = useState<AnalysisResult | null>(null);
  const [galleryResults, setGalleryResults] = useState<AnalysisResult[]>([]);

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      if (!selectedFile.type.startsWith('image/')) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload an image file (e.g., JPEG, PNG).',
        });
        return;
      }
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const onFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    handleFileChange(e.target.files?.[0] ?? null);
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files[0] ?? null);
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async () => {
    if (!file || !preview) {
      toast({
        variant: 'destructive',
        title: 'No Image Selected',
        description: 'Please select an image to analyze.',
      });
      return;
    }

    setIsLoading(true);
    setLatestResult(null);

    const result = await analyzeImageAction(preview);

    if (result.success) {
      setLatestResult(result.data);
      setGalleryResults(prev => [result.data, ...prev]);
      toast({
        title: 'Analysis Complete',
        description: 'The damage report has been successfully generated.',
      });
      clearFile();
    } else {
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: result.error,
      });
    }

    setIsLoading(false);
  };

  const handleNewAnalysis = () => {
    setLatestResult(null);
    clearFile();
  };

  const UploadView = (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Upload Car Image</CardTitle>
        <CardDescription>
          Upload an image of a car to detect potential damages like scratches or dents.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div
          className={cn(
            'relative border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-300',
            isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
          )}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={onFileSelect}
            accept="image/*"
          />
          {!preview && placeholderImage && (
            <div className="absolute inset-0 opacity-10 -z-10">
                <Image src={placeholderImage.imageUrl} alt={placeholderImage.description} fill className="object-cover rounded-lg" data-ai-hint={placeholderImage.imageHint} />
            </div>
          )}
          {preview ? (
            <div className="relative max-w-md mx-auto">
              <Image
                src={preview}
                alt="Image preview"
                width={400}
                height={300}
                className="rounded-md object-contain max-h-64 w-auto mx-auto"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute -top-3 -right-3 rounded-full h-8 w-8"
                onClick={(e) => { e.stopPropagation(); clearFile(); }}
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Remove image</span>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4 cursor-pointer">
              <UploadCloud className="w-12 h-12 text-muted-foreground" />
              <p className="text-muted-foreground">
                <span className="font-semibold text-primary">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-muted-foreground">PNG, JPG, or WEBP</p>
            </div>
          )}
        </div>
        <Button onClick={handleSubmit} disabled={!file || isLoading} className="w-full" size="lg">
          {isLoading ? 'Analyzing...' : 'Analyze Damage'}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 space-y-12">
      <div className="max-w-4xl mx-auto">
        {isLoading ? (
          <LoadingView />
        ) : latestResult ? (
          <div className="space-y-4">
            <ResultView result={latestResult} />
            <Button onClick={handleNewAnalysis} variant="outline" className="w-full">
              Analyze Another Image
            </Button>
          </div>
        ) : (
          UploadView
        )}
      </div>

      {galleryResults.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tight">Image Gallery</h2>
            <p className="text-muted-foreground">
              Review your past damage analysis reports.
            </p>
          </div>
          <Separator />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {galleryResults.map(result => (
              <GalleryItem key={result.id} result={result} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
