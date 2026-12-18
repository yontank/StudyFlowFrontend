'use client'

import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart'
import type { CourseDashboard } from '@/lib/types'

export const description = 'מספר הכרטיסיות שתורגלו בכל יום'

// The key must match the Area's dataKey: ChartContainer turns it into the
// --color-value CSS variable, and the tooltip looks up the label by it.
const chartConfig = {
  value: {
    label: 'כרטיסיות שתורגלו',
    color: 'var(--chart-1)'
  }
} satisfies ChartConfig

export function PracticeRateChart({
  practice_log
}: Readonly<Pick<CourseDashboard, 'practice_log'>>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>קצב תרגול</CardTitle>
        <CardDescription>מספר הכרטיסיות שתרגלת בכל יום</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={practice_log}
            margin={{
              left: 12,
              right: 12
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey='name'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator='line' hideLabel />}
            />
            <Area
              dataKey='value'
              type='natural'
              fill='var(--color-value)'
              fillOpacity={0.4}
              stroke='var(--color-value)'
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
