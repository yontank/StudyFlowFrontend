import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '../ui/accordion'
import { type ExamHintsPublic } from '@/lib/types'
import Markdown from 'react-markdown'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import 'katex/dist/katex.min.css'

interface AccordionHintsProps {
  hints: ExamHintsPublic[]
}

function AccordionHints({ hints }: Readonly<AccordionHintsProps>) {
  const items = hints.map((e) => (
    <AccordionItem value={'hint-' + e.level} key={'hint-' + e.level}>
      <AccordionTrigger>רמז {e.level}</AccordionTrigger>
      <AccordionContent className='text-base'>
        <Markdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
          {e.hint}
        </Markdown>
      </AccordionContent>
    </AccordionItem>
  ))

  return <Accordion type='multiple'>{items}</Accordion>
}

export default AccordionHints
