import MainLayout from '@/components/layout/main-layout';
import PageHeader from '@/components/page-header';

export default function AuditPage() {
    return (
        <MainLayout>
             <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
                <PageHeader title="Audit Logs" description="Review system and user activity." />
                <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
                    <p className="text-muted-foreground">System audit table will be displayed here.</p>
                </div>
            </div>
        </MainLayout>
    );
}
