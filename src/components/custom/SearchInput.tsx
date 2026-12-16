import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput
} from '@/components/ui/input-group'

export function SearchInput({
  className,
  ...props
}: React.ComponentProps<'input'>) {
  return (
    <InputGroup className={cn('h-10 w-full', className)}>
      <InputGroupInput placeholder='Search...' className='h-full' {...props} />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
  )
}
