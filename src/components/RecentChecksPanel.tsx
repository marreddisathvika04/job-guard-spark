import { useState, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { History } from 'lucide-react'

interface Check {
  id: string
  title: string
  riskScore: number
  date: string
  status: 'low' | 'medium' | 'high'
}

export function RecentChecksPanel() {
  const [recentChecks, setRecentChecks] = useState<Check[]>([])

  useEffect(() => {
    // Mock data - in real app, load from localStorage or API
    const mockChecks: Check[] = [
      { id: '1', title: 'Software Engineer @ TechCorp', riskScore: 12, date: '2 min ago', status: 'low' },
      { id: '2', title: 'Marketing Manager @ StartupX', riskScore: 78, date: '5 min ago', status: 'high' },
      { id: '3', title: 'Data Analyst @ BizSolutions', riskScore: 45, date: '12 min ago', status: 'medium' },
      { id: '4', title: 'DevOps Engineer @ CloudInc', riskScore: 8, date: '1 hour ago', status: 'low' },
    ]
    setRecentChecks(mockChecks)
  }, [])

  const getBadgeColor = (status: string) => {
    switch (status) {
      case 'low': return 'bg-green-500'
      case 'medium': return 'bg-yellow-500'
      case 'high': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Recent Checks</CardTitle>
        <History className="h-5 w-5 text-gray-500" />
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Job Title</TableHead>
              <TableHead>Risk Score</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentChecks.map((check) => (
              <TableRow key={check.id}>
                <TableCell className="font-medium">{check.title}</TableCell>
                <TableCell>{check.riskScore}</TableCell>
                <TableCell>{check.date}</TableCell>
                <TableCell>
                  <Badge className={`${getBadgeColor(check.status)} text-white`}>{check.status.toUpperCase()}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

