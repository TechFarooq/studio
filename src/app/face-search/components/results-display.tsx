'use client';
import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Frown, AlertTriangle, UserSearch } from 'lucide-react';
import type { SearchForMissingPersonOutput } from '@/ai/flows/search-for-missing-person';

type ResultWithImage = (SearchForMissingPersonOutput[0] & { imageUrl: string });

type ResultsDisplayProps = {
  results: ResultWithImage[] | null;
  isLoading: boolean;
  error: string | null;
};

function ResultSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="h-48 w-full" />
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-5 w-1/4" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </CardContent>
    </Card>
  );
}

export default function ResultsDisplay({ results, isLoading, error }: ResultsDisplayProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Searching...</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <ResultSkeleton />
          <ResultSkeleton />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Search Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!results) {
    return (
      <Card className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center text-muted-foreground p-4">
          <UserSearch className="mx-auto h-16 w-16 mb-4" />
          <h3 className="text-lg font-semibold">Search Results</h3>
          <p>Potential matches will be displayed here.</p>
        </div>
      </Card>
    );
  }

  if (results.length === 0) {
    return (
      <Card className="flex items-center justify-center h-full min-h-[400px]">
        <div className="text-center text-muted-foreground p-4">
          <Frown className="mx-auto h-16 w-16 mb-4" />
          <h3 className="text-lg font-semibold">No Matches Found</h3>
          <p>Try a different photo or adjust search parameters.</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Matches ({results.length})</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-2">
        {results.map((result) => (
          <Card key={result.personId} className="overflow-hidden">
            <div className="aspect-square relative">
                <Image 
                    src={result.imageUrl} 
                    alt={`Match for ${result.personId}`} 
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    data-ai-hint="person face"
                />
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-lg">{result.personId}</h4>
              <div className="space-y-1 mt-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-muted-foreground">Match Score</span>
                  <span className="font-semibold">{result.score.toFixed(1)}%</span>
                </div>
                <Progress value={result.score} className="h-2" />
              </div>
              <div className="mt-3 text-sm space-y-1">
                <p><span className="font-medium text-muted-foreground">Last Seen:</span> {result.lastSeenCam}</p>
                <p><span className="font-medium text-muted-foreground">Time:</span> {new Date(result.lastSeenTs).toLocaleString()}</p>
              </div>
            </div>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
