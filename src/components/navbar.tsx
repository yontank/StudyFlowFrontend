import { Link } from '@tanstack/react-router'
import { DropdownMenuDemo } from './custom/DropdownAvatar'
import { Card } from './ui/card'
import { SearchInput } from './custom/SearchInput'

function Navbar() {
  return (
    // Equal-width side columns keep the search centered no matter how wide the logo or avatar are.
    <Card
      size='sm'
      className='grid shrink-0 grid-cols-[1fr_minmax(0,36rem)_1fr] items-center rounded-none px-4 py-2'
    >
      {/* Logo links home; it can't be selected, copied or dragged. w-fit keeps the click area to the logo itself. */}
      <Link
        to='/courses'
        draggable={false}
        className='flex w-fit items-center gap-2 select-none'
      >
        <img
          src={'/logo.svg'}
          draggable={false}
          className='pointer-events-none h-8 w-auto'
        />
        <span className='text-lg font-bold'>StudyFlow</span>
      </Link>
      <SearchInput />
      <div className='flex justify-end'>
        <DropdownMenuDemo />
      </div>
    </Card>
  )
}

export default Navbar
