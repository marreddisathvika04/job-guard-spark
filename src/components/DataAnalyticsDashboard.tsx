import React from "react";
import { useDataset } from "@/contexts/DatasetContext";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Shield, AlertTriangle, CheckCircle, BarChart3, TrendingUp, Users } from "lucide-react";

const COLORS = ["#10b981", "#ef4444", "#8b5cf6", "#f59e0b", "#3b82f6"];

const DataAnalyticsDashboard = () => {
  const { analytics } = useDataset();

  if (!analytics) return null;

  const {
    total,
    fraudCount,
    legitCount,
    fraudRate,
    statsByExperience,
    statsByEmploymentType,
    topPatterns
  } = analytics;

  const pieData = [
    { name: "Legitimate", value: legitCount },
    { name: "Fraudulent", value: fraudCount },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-background/40 backdrop-blur-sm border-border/40 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-3 opacity-10"><Users className="w-12 h-12" /></div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Total Records</CardDescription>
            <CardTitle className="text-3xl font-black">{total.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>
        
        <Card className="bg-background/40 backdrop-blur-sm border-border/40 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-3 opacity-10 text-destructive"><AlertTriangle className="w-12 h-12" /></div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Fraud Cases</CardDescription>
            <CardTitle className="text-3xl font-black text-destructive">{fraudCount.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-background/40 backdrop-blur-sm border-border/40 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-3 opacity-10 text-success"><Shield className="w-12 h-12" /></div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Legitimate</CardDescription>
            <CardTitle className="text-3xl font-black text-success">{legitCount.toLocaleString()}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-primary/5 backdrop-blur-sm border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-3 opacity-10 text-primary"><TrendingUp className="w-12 h-12" /></div>
          <CardHeader className="pb-2">
            <CardDescription className="text-xs font-bold uppercase tracking-wider">Fraud Rate</CardDescription>
            <CardTitle className="text-3xl font-black text-primary">{fraudRate.toFixed(1)}%</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Fraud Distribution Pie */}
        <Card className="lg:col-span-1 bg-background/40 backdrop-blur-sm border-border/40">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" /> Composition
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  <Cell fill="#10b981" />
                  <Cell fill="#ef4444" />
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fraud by Experience Bar */}
        <Card className="lg:col-span-2 bg-background/40 backdrop-blur-sm border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Fraud Rate by Experience Level</CardTitle>
            <CardDescription>% of jobs in each category flagged as fraudulent</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statsByExperience}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted)/0.2)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  unit="%"
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                  cursor={{ fill: 'hsl(var(--primary)/0.05)' }}
                />
                <Bar 
                  dataKey="value" 
                  name="Fraud Rate" 
                  radius={[4, 4, 0, 0]}
                  animationDuration={1500}
                >
                  {statsByExperience.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value > 20 ? "#ef4444" : "#3b82f6"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Fraud Patterns */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Key Fraud Indicators</CardTitle>
            <CardDescription>Common keywords found in fraudulent posts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPatterns.map((pattern, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold capitalize">{pattern.name}</span>
                    <span className="text-muted-foreground">{pattern.count} occurrences</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-destructive/60 rounded-full transition-all duration-1000"
                      style={{ width: `${(pattern.count / topPatterns[0].count) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Fraud by Employment Type */}
        <Card className="bg-background/40 backdrop-blur-sm border-border/40">
          <CardHeader>
            <CardTitle className="text-lg">Employment Type Risk</CardTitle>
            <CardDescription>Risk concentration by contract type</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={statsByEmploymentType}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--muted)/0.2)" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  fontSize={12}
                  tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  width={100}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                />
                <Bar 
                  dataKey="value" 
                  name="Risk Score" 
                  fill="#8b5cf6" 
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataAnalyticsDashboard;
