import { useState, useEffect } from 'react'
import { AlertCircle, Shield, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const alerts = [
  '🚨 New scam pattern detected: Fake "remote" jobs promising $200/hr',
  '📈 Fraud volume up 15% this week - crypto payment requests surging',
  '⚠️ Watch for urgency language: "Apply now before spots fill!"',
  '🛡️ Verified companies: Google, Microsoft listings are clean',
  '🔥 Top scam category: Remote work with no interview process',
  '📊 Live dataset update: Analyzed 5,247 job postings today',
]

export function LiveTicker() {
  const [currentAlert, setCurrentAlert] = useState<number>(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAlert((prev: number) => (prev + 1) % alerts.length)
    }, 5000) // Cycle every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="ticker w-full border-0 shadow-lg">
      <CardContent className="p-4 flex items-center gap-3 overflow-hidden">
        <div className="flex-shrink-0 p-2 bg-red-500/20 rounded-full">
          <AlertCircle className="h-6 w-6 text-red-400 animate-pulse" />
        </div>
        <div className="flex-1 min-w-0">
<div className="text-lg font-semibold text-white/90 animate-marquee whitespace-nowrap">
            {alerts[currentAlert]}
          </div>
        </div>
        <div className="flex-shrink-0 opacity-75">
          <TrendingUp className="h-5 w-5 text-blue-300" />
        </div>
      </CardContent>
    </Card>
  )
}

