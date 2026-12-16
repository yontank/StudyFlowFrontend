import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '../ui/accordion'
import { type ExamHintsPublic } from '@/lib/types'

interface AccordionHintsProps {
  hints: ExamHintsPublic[]
}

function AccordionHints({ hints }: Readonly<AccordionHintsProps>) {
  const items = hints.map((e) => (
    <AccordionItem value={'hint-' + e.level} key={'hint-' + e.level}>
      <AccordionTrigger>hint {e.level}</AccordionTrigger>
      <AccordionContent>{e.hint}</AccordionContent>
    </AccordionItem>
  ))

  return <Accordion type='multiple'>{items}</Accordion>
}

export default AccordionHints
