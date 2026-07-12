import { motion } from 'framer-motion'

interface HealthScoreCardProps {
  score: number // 0-100
}

export function HealthScoreCard({ score }: HealthScoreCardProps) {
  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  const status =
    score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs work'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="card relative overflow-hidden bg-gradient-to-br from-brand-500 to-brand-600 p-6 text-white"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/10" />
      <div className="relative flex items-center gap-6">
        <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
          <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="10"
            />
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="white"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl font-extrabold">{score}</span>
            <span className="text-xs text-brand-50">/ 100</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-medium text-brand-50">Your Health Score</p>
          <p className="mt-1 text-2xl font-extrabold">{status}</p>
          <p className="mt-2 max-w-[14rem] text-sm text-brand-50">
            Based on your recent weight, reports and activity trends.
          </p>
        </div>
      </div>
    </motion.div>
  )
}
