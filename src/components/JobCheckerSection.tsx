import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { RiskFactorBreakdown } from './RiskFactorBreakdown'
import { RecentChecksPanel } from './RecentChecksPanel'
import { Shield, Search } from 'lucide-react'

// Red flags keywords
const redFlags = [
  'crypto', 'bitcoin', 'paypal', 'venmo', 'cashapp', 'immediate', 'urgent', 'apply now', 'guaranteed', 'no experience', 
  'gmail.com', 'yahoo.com', 'hotmail.com', '@outlook', '$200/hr', 'work from home', 'no interview'
]

const greenFlags = [
  'benefits', '401k', 'health insurance', 'salary range', 'equal opportunity', 'EEO'
]

interface RiskFactor {
  name: string
  score: number
  type: 'red' | 'green'
}

export function JobCheckerSection() {
  const [jobDescription, setJobDescription] = useState('')
  const [analysis, setAnalysis] = useState('')
  const [riskScore, setRiskScore] = useState(0)
  const [riskFactors, setRiskFactors] = useState<RiskFactor[]>([])
  const [loading, setLoading] = useState(false)

  const analyzeJob = () => {
    setLoading(true)
    setTimeout(() => {
      const lowerDesc = jobDescription.toLowerCase()
      
      let score = 0
      const factors: RiskFactor[] = []

      // Check red flags
      redFlags.forEach(flag => {
        if (lowerDesc.includes(flag)) {
          const flagScore = flag.includes('crypto') ? 30 : flag.includes('gmail') ? 20 : 10
          score += flagScore
          factors.push({ name: flag, score: flagScore, type: 'red' as const })
        }
      })

      // Check green flags (reduce score)
      greenFlags.forEach(flag => {
        if (lowerDesc.includes(flag)) {
          score = Math.max(0, score - 15)
          factors.push({ name: flag, score: 15, type: 'green' as const })
        }
      })

      setRiskScore(Math.min(100, score))
      setRiskFactors(factors.slice(0,5))
      setAnalysis(score > 70 ? 'HIGH RISK - Potential scam!' : score > 40 ? 'MEDIUM RISK - Review carefully' : 'LOW RISK - Seems legitimate')
      setLoading(false)
      
      // Add to recent checks (mock)
      localStorage.setItem('recentChecks', JSON.stringify([...(JSON.parse(localStorage.getItem('recentChecks') || '[]') as any[]), {
        title: jobDescription.substring(0, 50) + '...',
        riskScore: score,
        status: score > 70 ? 'high' : score > 40 ? 'medium' : 'low',
        date: 'now'
      }].slice(-4)))
    }, 1500)
  }

  const getRiskColor = () => {
    if (riskScore > 70) return 'bg-red-500'
    if (riskScore > 40) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-6 w-6" />
            Smart Job Fraud Analyzer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea 
            placeholder="Paste the full job description here..." 
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="min-h-[120px]"
          />
          <Button onClick={analyzeJob} disabled={loading || !jobDescription} className="w-full">
            {loading ? (
              <>
                <Search className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="mr-2 h-4 w-4" />
                Analyze Job Posting
              </>
            )}
          </Button>
          
          {analysis && (
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Risk Score:</span>
                <Badge className={`text-xl px-4 py-2 ${getRiskColor()}`}>
                  {riskScore}%
                </Badge>
              </div>
              <p className="text-muted-foreground">{analysis}</p>
              {riskFactors.length > 0 && (
                <RiskFactorBreakdown factors={riskFactors} />
              )}
            </div>
          )}
        </CardContent>
      </Card>
      <RecentChecksPanel />
    </div>
  )
}

