import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Camera,
  Layers,
  Send,
  ShieldAlert,
  Users,
} from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';
import MainLayout from '@/components/layout/main-layout';
import PageHeader from '@/components/page-header';

const chartData = [
  { time: '50 min', density: 186 },
  { time: '45 min', density: 305 },
  { time: '40 min', density: 237 },
  { time: '35 min', density: 273 },
  { time: '30 min', density: 209 },
  { time: '25 min', density: 214 },
  { time: '20 min', density: 342 },
  { time: '15 min', density: 129 },
  { time: '10 min', density: 312 },
  { time: '5 min', density: 287 },
  { time: 'Now', density: 355 },
];

const chartConfig = {
  density: {
    label: 'People',
    color: 'hsl(var(--primary))',
  },
};

const incidents = [
    { time: '2024-07-29 14:35', camera: 'CAM-04', type: 'Overcrowding', status: 'Resolved' },
    { time: '2024-07-29 14:32', camera: 'CAM-01', type: 'Medical', status: 'Active' },
    { time: '2024-07-29 14:28', camera: 'CAM-09', type: 'Security', status: 'Investigating' },
    { time: '2024-07-29 14:15', camera: 'CAM-02', type: 'Overcrowding', status: 'Resolved' },
    { time: '2024-07-29 14:05', camera: 'CAM-07', type: 'Medical', status: 'Resolved' },
];

export default function DashboardPage() {
  return (
    <MainLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <PageHeader title="Dashboard" description="Real-time overview of crowd safety and operations." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Live Cameras
              </CardTitle>
              <Camera className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">16 / 16</div>
              <p className="text-xs text-muted-foreground">All cameras online</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Current Density Level
              </CardTitle>
              <Layers className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">Medium</div>
              <p className="text-xs text-muted-foreground">
                Zone B is approaching high density
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Incidents Today</CardTitle>
              <ShieldAlert className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">+1 since last hour</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Alerts Sent</CardTitle>
              <Send className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">
                2 via SMS, 3 via Dashboard
              </p>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Crowd Density (Last 60 Minutes)</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <LineChart
                  accessibilityLayer
                  data={chartData}
                  margin={{
                    left: 12,
                    right: 12,
                  }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="time"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickCount={6}
                    domain={[0, 400]}
                   />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent />}
                  />
                  <Line
                    dataKey="density"
                    type="natural"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Recent Incidents</CardTitle>
              <CardDescription>
                There are 2 active incidents requiring attention.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Camera</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incidents.map((incident, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{incident.camera}</TableCell>
                      <TableCell>{incident.type}</TableCell>
                      <TableCell>
                         <Badge variant={incident.status === 'Active' ? 'destructive' : incident.status === 'Investigating' ? 'secondary': 'default'}
                          className={incident.status === 'Resolved' ? 'bg-green-100 text-green-800' : ''}>
                          {incident.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
