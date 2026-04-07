import { ScrollArea } from '@/components/ui/scroll-area'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AlertTriangle, User, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

const mockReports = [
  {
    id: 1,
    user: 'alex_dev87',
    content: 'Multiple fake Amazon listings using @gmail.com emails. Salary $120k no interview.',
    date: '2 hours ago',
    votes: 12,
    category: 'Fake Companies'
  },
  {
    id: 2,
    user: 'jane_hrpro',
    content: '"Immediate hire" red flag + crypto payment in remote sales job on Indeed.',
    date: '4 hours ago',
    votes: 8,
    category: 'Urgency Tactics'
  },
  {
    id: 3,
    user: 'tech_recruiter',
    content: 'New pattern: Work from home jobs promising $200/hr with no experience required.',
    date: '1 day ago',
    votes: 25,
    category: 'Remote Scams'
  }
]

export function CommunityReportsFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          Community Reports
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-64">
          <div className="p-6 space-y-4">
            {mockReports.map((report) => (
              <div key={report.id} className="space-y-2 border-b pb-4 last:border-b-0">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <User className="h-4 w-4" />
                  <span>{report.user}</span>
                  <Calendar className="h-4 w-4 ml-auto" />
                  <span>{report.date}</span>
                </div>
                <p className="ml-8 text-sm">{report.content}</p>
                <div className="flex items-center gap-2 ml-8">
                  <Badge variant="secondary">{report.category}</Badge>
                  <span className="text-xs text-gray-500">↑ {report.votes}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

