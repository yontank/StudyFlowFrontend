'use client'

import {
  Bar,
  BarChart,
  LabelList,
  XAxis,
  YAxis,
  type LabelProps
} from 'recharts'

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
import { type CourseDashboard } from '@/lib/types'

export const description = 'נושאים ממבחנים, 3 שנים אחורה.'

const chartConfig = {
  value: {
    label: 'מספר שאלות',
    color: 'var(--chart-1)'
  }
} satisfies ChartConfig

const ROW_HEIGHT = 44
const BAR_SIZE = 16

function GroupNameLabel({ x, y, width, value }: LabelProps) {
  const left = Number(x)
  const right = Math.max(left, left + Number(width))

  return (
    <text
      x={right}
      y={Number(y) - 6}
      direction='rtl'
      textAnchor='start'
      className='fill-foreground'
      fontSize={12}
    >
      {value}
    </text>
  )
}

export function MostPopularGroupQuestionsBar({
  best_groups
}: Readonly<Pick<CourseDashboard, 'best_groups'>>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>נושאים חוזרים ממבחנים</CardTitle>
        <CardDescription>3 שנים אחורה</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className='aspect-auto w-full'
          style={{ height: best_groups.length * ROW_HEIGHT }}
        >
          <BarChart accessibilityLayer data={best_groups} layout='vertical'>
            <XAxis type='number' dataKey='value' reversed hide />
            <YAxis type='category' dataKey='name' hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar
              dataKey='value'
              fill='var(--color-value)'
              radius={5}
              barSize={BAR_SIZE}
            >
              <LabelList dataKey='name' content={GroupNameLabel} />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
