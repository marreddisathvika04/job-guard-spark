import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from '@/components/ui/chart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertOctagon } from 'lucide-react'

const data = [
  { name: 'Remote Scams', value: 40, color: '#ef4444' },
  { name: 'Fake Companies', value: 25, color: '#f97316' },
  { name: 'Crypto Schemes', value: 20, color: '#eab308' },
  { name: 'Urgency Tactics', value: 10, color: '#84cc16' },
  { name: 'Salary Issues', value: 5, color: '#3b82f6' },
]

export function TopFraudCategories() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">Top Fraud Categories</CardTitle>
        <AlertOctagon className="h-5 w-5 text-orange-500" />
      </CardHeader>
      <CardContent className="pl-2 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

