import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface FieldWrap {
  label?: string
  id?: string
}

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & FieldWrap
>(({ label, id, className, ...props }, ref) => (
  <div>
    {label && (
      <label htmlFor={id} className="label-text">
        {label}
      </label>
    )}
    <input ref={ref} id={id} className={cn('input-field', className)} {...props} />
  </div>
))
Input.displayName = 'Input'

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & FieldWrap
>(({ label, id, className, ...props }, ref) => (
  <div>
    {label && (
      <label htmlFor={id} className="label-text">
        {label}
      </label>
    )}
    <textarea ref={ref} id={id} className={cn('input-field resize-none', className)} {...props} />
  </div>
))
Textarea.displayName = 'Textarea'

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & FieldWrap
>(({ label, id, className, children, ...props }, ref) => (
  <div>
    {label && (
      <label htmlFor={id} className="label-text">
        {label}
      </label>
    )}
    <select ref={ref} id={id} className={cn('input-field', className)} {...props}>
      {children}
    </select>
  </div>
))
Select.displayName = 'Select'
