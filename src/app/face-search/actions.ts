'use server';

import { searchForMissingPerson } from '@/ai/flows/search-for-missing-person';
import { z } from 'zod';

const fileToDataUri = async (file: File) => {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    return `data:${file.type};base64,${buffer.toString('base64')}`;
};


const actionSchema = z.object({
  photo: z.instanceof(File),
});

export async function handleFaceSearch(formData: FormData) {
  try {
    const parsed = actionSchema.safeParse({
      photo: formData.get('photo'),
    });

    if (!parsed.success) {
      return { success: false, error: 'Invalid input.' };
    }
    
    const photoDataUri = await fileToDataUri(parsed.data.photo);
    
    const results = await searchForMissingPerson({ photoDataUri });

    // Add mock image URLs for frontend display
    const resultsWithImages = results.map((result) => ({
        ...result,
        imageUrl: `https://picsum.photos/seed/${result.personId}/400/400`
    }));

    return { success: true, data: resultsWithImages };
  } catch (e) {
    console.error(e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { success: false, error };
  }
}
