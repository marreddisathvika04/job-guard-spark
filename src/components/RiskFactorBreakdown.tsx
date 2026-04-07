import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from '@/components/ui/chart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ShieldAlert } from 'lucide-react'

const mockRiskFactors = [
  { name: 'Vague Language', score: 25 },
  { name: 'Salary Issues', score: 20 },
  { name: 'Urgency Tactics', score: 15 },
  { name: 'Crypto Payment', score: 30 },
  { name: 'Personal Email', score: 10 },
]

export function RiskFactorBreakdown({ factors = mockRiskFactors }: { factors?: { name: string; score: number }[] }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Risk Factor Breakdown</CardTitle>
        <ShieldAlert className="h-5 w-5 text-red-500" />
      </CardHeader>
      <CardContent className="pl-2 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={factors}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} />
            <Tooltip />
            <Bar dataKey="score" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

