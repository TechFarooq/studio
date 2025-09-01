import MainLayout from '@/components/layout/main-layout';
import PageHeader from '@/components/page-header';

export default function AlertsPage() {
    return (
        <MainLayout>
            <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
                <PageHeader title="Alerts Center" description="Manage and review all system alerts." />
                <div className="flex items-center justify-center h-96 border rounded-lg bg-card">
                    <p className="text-muted-foreground">Alerts list and management tools will be displayed here.</p>
                </div>
            </div>
        </MainLayout>
    );
}
