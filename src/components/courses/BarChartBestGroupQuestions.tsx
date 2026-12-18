'use client'

import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts'

import {
  Card,
  CardContent,
  CardHeader,
  CardDescription,
  CardTitle
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart'
import type { CourseDashboard } from '@/lib/types'

const chartConfig = {} satisfies ChartConfig

export function MostPopularGroupQuestionsBar({
  best_groups
}: Readonly<Pick<CourseDashboard, 'best_groups'>>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>נושאים ממבחנים</CardTitle>
        <CardDescription>שלוש שנים אחרונות</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart accessibilityLayer data={best_groups}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey='name'
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey='value' fill='darkblue' radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
