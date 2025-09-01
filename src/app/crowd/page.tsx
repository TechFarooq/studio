import MainLayout from '@/components/layout/main-layout';
import PageHeader from '@/components/page-header';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';

const cameras = Array.from({ length: 8 }, (_, i) => ({
    id: `CAM-0${i + 1}`,
    zone: `Zone ${String.fromCharCode(65 + (i % 3))}`,
    density: i % 3 === 0 ? 'Low' : i % 3 === 1 ? 'Medium' : 'High',
    count: 30 + Math.floor(Math.random() * 200),
}));


export default function CrowdPage() {
    const getBadgeVariant = (density: string) => {
        switch (density) {
            case 'High': return 'destructive';
            case 'Medium': return 'secondary';
            default: return 'default';
        }
    }

    return (
        <MainLayout>
            <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
                <PageHeader title="Crowd Density Monitor" description="Live view from all active cameras." />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {cameras.map(camera => (
                        <Card key={camera.id}>
                            <CardHeader className="p-0">
                                <Link href="#">
                                    <Image 
                                        src={`https://picsum.photos/400/225?random=${camera.id}`}
                                        alt={`View from ${camera.id}`}
                                        width={400}
                                        height={225}
                                        className="rounded-t-lg object-cover"
                                        data-ai-hint="surveillance crowd"
                                    />
                                </Link>
                            </CardHeader>
                            <CardContent className="p-4">
                               <div className="flex justify-between items-center">
                                    <CardTitle className="text-lg">{camera.id}</CardTitle>
                                    <Badge variant={getBadgeVariant(camera.density)}
                                        className={camera.density === 'Medium' ? 'bg-orange-100 text-orange-800' : camera.density === 'Low' ? 'bg-green-100 text-green-800' : ''}>
                                        {camera.density}
                                    </Badge>
                               </div>
                                <p className="text-sm text-muted-foreground">{camera.zone}</p>
                            </CardContent>
                             <CardFooter className="flex justify-between p-4 pt-0">
                                <span className="text-sm font-medium">{camera.count} People Detected</span>
                                <Link href="#" className="text-sm text-primary hover:underline">View Details</Link>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}
