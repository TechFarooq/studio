'use client';
import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Upload, Search } from 'lucide-react';

type UploadFormProps = {
  previewUrl: string | null;
  isLoading: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
};

export default function UploadForm({
  previewUrl,
  isLoading,
  onFileChange,
  onSubmit,
}: UploadFormProps) {
  return (
    <form onSubmit={onSubmit}>
      <Card>
        <CardHeader>
          <CardTitle>Upload Photo</CardTitle>
          <CardDescription>
            Select a clear, front-facing photo of the person you are looking for.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="photo-upload">Photo</Label>
            <Input id="photo-upload" type="file" accept="image/*" onChange={onFileChange} disabled={isLoading} />
          </div>
          <div className="aspect-square w-full rounded-md border border-dashed flex items-center justify-center bg-muted/40">
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="Preview"
                width={300}
                height={300}
                className="object-cover rounded-md h-full w-full"
                data-ai-hint="person face"
              />
            ) : (
              <div className="text-center text-muted-foreground p-4">
                <Upload className="mx-auto h-12 w-12" />
                <p>Image preview will appear here.</p>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Searching...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Start Search
              </>
            )}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
