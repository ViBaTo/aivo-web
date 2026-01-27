import { forwardRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, error, ...props }, ref) => {
    return (
      <div className='relative'>
        <select
          className={cn(
            'flex h-12 w-full appearance-none rounded-lg border bg-white px-4 py-3 pr-10 text-base',
            'transition-colors duration-200',
            'focus:outline-none focus:ring-2 focus:ring-offset-0',
            error
              ? 'border-error focus:border-error focus:ring-error/20'
              : 'border-gray-300 focus:border-accent focus:ring-accent/20',
            'disabled:cursor-not-allowed disabled:bg-gray-100 disabled:opacity-50',
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className='pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400' />
      </div>
    )
  }
)
Select.displayName = 'Select'

export { Select }
