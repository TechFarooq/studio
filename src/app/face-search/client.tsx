'use client';

import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import UploadForm from './components/upload-form';
import ResultsDisplay from './components/results-display';
import { handleFaceSearch } from './actions';
import type { SearchForMissingPersonOutput } from '@/ai/flows/search-for-missing-person';

type ResultWithImage = (SearchForMissingPersonOutput[0] & { imageUrl: string });

export default function FaceSearchClient() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [results, setResults] = useState<ResultWithImage[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      setResults(null);
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      toast({
        title: 'No file selected',
        description: 'Please select a photo to search for.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setResults(null);

    const formData = new FormData();
    formData.append('photo', file);

    try {
      const result = await handleFaceSearch(formData);
      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error);
        toast({
          title: 'Search Failed',
          description: result.error,
          variant: 'destructive',
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(errorMessage);
      toast({
        title: 'Search Error',
        description: errorMessage,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <UploadForm
          previewUrl={previewUrl}
          isLoading={isLoading}
          onFileChange={handleFileChange}
          onSubmit={handleSubmit}
        />
      </div>
      <div className="md:col-span-2">
        <ResultsDisplay
          results={results}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </div>
  );
}
