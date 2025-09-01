import MainLayout from '@/components/layout/main-layout';
import PageHeader from '@/components/page-header';
import FaceSearchClient from './client';

export default function FaceSearchPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader 
          title="Face Search"
          description="Upload a photo to find a missing person in the crowd."
        />
        <FaceSearchClient />
      </div>
    </MainLayout>
  );
}
