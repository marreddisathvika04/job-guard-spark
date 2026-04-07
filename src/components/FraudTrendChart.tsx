import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from '@/components/ui/chart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp } from 'lucide-react'

const mockTrendData = [
  { date: '2024-10-01', fraudCases: 120 },
  { date: '2024-10-02', fraudCases: 135 },
  { date: '2024-10-03', fraudCases: 148 },
  { date: '2024-10-04', fraudCases: 162 },
  { date: '2024-10-05', fraudCases: 175 },
  { date: '2024-10-06', fraudCases: 189 },
  { date: '2024-10-07', fraudCases: 203 },
  { date: '2024-10-08', fraudCases: 218 },
  { date: '2024-10-09', fraudCases: 205 },
  { date: '2024-10-10', fraudCases: 232 },
  { date: '2024-10-11', fraudCases: 248 },
  { date: '2024-10-12', fraudCases: 265 },
  { date: '2024-10-13', fraudCases: 282 },
  { date: '2024-10-14', fraudCases: 298 },
  { date: '2024-10-15', fraudCases: 315 },
  { date: '2024-10-16', fraudCases: 332 },
  { date: '2024-10-17', fraudCases: 349 },
  { date: '2024-10-18', fraudCases: 366 },
  { date: '2024-10-19', fraudCases: 383 },
  { date: '2024-10-20', fraudCases: 400 },
  { date: '2024-10-21', fraudCases: 420 },
  { date: '2024-10-22', fraudCases: 445 },
  { date: '2024-10-23', fraudCases: 470 },
  { date: '2024-10-24', fraudCases: 495 },
  { date: '2024-10-25', fraudCases: 520 },
  { date: '2024-10-26', fraudCases: 545 },
  { date: '2024-10-27', fraudCases: 570 },
  { date: '2024-10-28', fraudCases: 595 },
  { date: '2024-10-29', fraudCases: 620 },
  { date: '2024-10-30', fraudCases: 645 },
]

export function FraudTrendChart() {
  const chartData = useMemo(() => mockTrendData.map(d => ({ ...d, date: new Date(d.date).toLocaleDateString() })), [])

  return (
    <Card className="col-span-1 md:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Fraud Trends (30 Days)</CardTitle>
        <TrendingUp className="h-5 w-5 text-blue-500" />
      </CardHeader>
      <CardContent className="pl-2 h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={8} minTickGap={20} />
            <YAxis axisLine={false} tickLine={false} tickMargin={8} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="fraudCases" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', strokeWidth: 2 }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

