"use client";

import { useState, type ChangeEvent } from 'react';
import Image from 'next/image';
import { Upload } from 'lucide-react';

import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from './ui/button';

export function LogoUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const placeholder = PlaceHolderImages.find((p) => p.id === 'logo-placeholder');

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
      setPreview(URL.createObjectURL(file));
    }
  };

  const imageUrl = preview || placeholder?.imageUrl;

  return (
    <div className="flex flex-col items-center gap-4">
      <Card className="w-48 h-48 flex items-center justify-center overflow-hidden rounded-lg shadow-inner bg-muted/50">
        <CardContent className="p-0">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={placeholder?.description || 'Logo'}
              width={192}
              height={192}
              className="object-cover w-48 h-48"
              data-ai-hint={placeholder?.imageHint}
            />
          )}
        </CardContent>
      </Card>
      <Button asChild variant="outline">
        <label
          htmlFor="logo-upload"
          className="cursor-pointer"
        >
          <Upload />
          <span>Upload Logo</span>
          <input
            id="logo-upload"
            type="file"
            className="sr-only"
            accept="image/*"
            onChange={handleFileChange}
          />
        </label>
      </Button>
      <p className="text-xs text-muted-foreground">(Optional)</p>
    </div>
  );
}
