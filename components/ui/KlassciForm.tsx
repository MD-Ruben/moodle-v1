'use client'

import { useState } from 'react'
import { 
  Input, 
  Textarea, 
  Select, 
  SelectItem, 
  Checkbox, 
  Switch, 
  Button,
  RadioGroup,
  Radio,
  DatePicker,
  TimeInput
} from '@nextui-org/react'
import { Eye, EyeOff, Plus, X } from 'lucide-react'

interface FormFieldProps {
  name: string
  label?: string
  placeholder?: string
  value?: string | string[]
  onChange: (name: string, value: any) => void
  required?: boolean
  disabled?: boolean
  helperText?: string
  errorMessage?: string
  className?: string
}

interface InputFieldProps extends FormFieldProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  startContent?: React.ReactNode
  endContent?: React.ReactNode
  variant?: 'flat' | 'bordered' | 'faded' | 'underlined'
  size?: 'sm' | 'md' | 'lg'
}

interface TextareaFieldProps extends FormFieldProps {
  rows?: number
  variant?: 'flat' | 'bordered' | 'faded' | 'underlined'
  size?: 'sm' | 'md' | 'lg'
}

interface SelectFieldProps extends FormFieldProps {
  options: { key: string; label: string; description?: string }[]
  multiple?: boolean
  variant?: 'flat' | 'bordered' | 'faded' | 'underlined'
  size?: 'sm' | 'md' | 'lg'
}

interface CheckboxFieldProps extends FormFieldProps {
  options?: { key: string; label: string; description?: string }[]
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
}

interface RadioFieldProps extends FormFieldProps {
  options: { key: string; label: string; description?: string }[]
  orientation?: 'horizontal' | 'vertical'
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
}

interface SwitchFieldProps extends FormFieldProps {
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md' | 'lg'
}

interface ArrayFieldProps extends FormFieldProps {
  itemLabel?: string
  addButtonLabel?: string
  maxItems?: number
}

export function KlassciInputField({
  name,
  label,
  placeholder,
  value = '',
  onChange,
  type = 'text',
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  startContent,
  endContent,
  variant = 'bordered',
  size = 'md',
  className = ''
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false)

  const togglePasswordVisibility = () => setShowPassword(!showPassword)

  const getEndContent = () => {
    if (type === 'password') {
      return (
        <button
          className="focus:outline-none"
          type="button"
          onClick={togglePasswordVisibility}
        >
          {showPassword ? (
            <EyeOff className="text-2xl text-default-400 pointer-events-none" />
          ) : (
            <Eye className="text-2xl text-default-400 pointer-events-none" />
          )}
        </button>
      )
    }
    return endContent
  }

  return (
    <div className={`klassci-form-field ${className}`}>
      <Input
        name={name}
        label={label}
        placeholder={placeholder}
        value={value as string}
        onValueChange={(val) => onChange(name, val)}
        type={showPassword ? 'text' : type}
        isRequired={required}
        isDisabled={disabled}
        isInvalid={!!errorMessage}
        description={helperText}
        errorMessage={errorMessage}
        startContent={startContent}
        endContent={getEndContent()}
        variant={variant}
        size={size}
        className="klassci-input"
        classNames={{
          label: "text-gray-700 font-medium",
          input: "text-gray-900",
          description: "text-gray-500 text-xs",
          errorMessage: "text-red-500 text-xs"
        }}
      />
    </div>
  )
}

export function KlassciTextareaField({
  name,
  label,
  placeholder,
  value = '',
  onChange,
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  rows = 4,
  variant = 'bordered',
  size = 'md',
  className = ''
}: TextareaFieldProps) {
  return (
    <div className={`klassci-form-field ${className}`}>
      <Textarea
        name={name}
        label={label}
        placeholder={placeholder}
        value={value as string}
        onValueChange={(val) => onChange(name, val)}
        isRequired={required}
        isDisabled={disabled}
        isInvalid={!!errorMessage}
        description={helperText}
        errorMessage={errorMessage}
        variant={variant}
        size={size}
        minRows={rows}
        className="klassci-textarea"
        classNames={{
          label: "text-gray-700 font-medium",
          input: "text-gray-900",
          description: "text-gray-500 text-xs",
          errorMessage: "text-red-500 text-xs"
        }}
      />
    </div>
  )
}

export function KlassciSelectField({
  name,
  label,
  placeholder,
  value = '',
  onChange,
  options,
  multiple = false,
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  variant = 'bordered',
  size = 'md',
  className = ''
}: SelectFieldProps) {
  return (
    <div className={`klassci-form-field ${className}`}>
      <Select
        name={name}
        label={label}
        placeholder={placeholder}
        selectedKeys={multiple ? (value as string[]) : [value as string]}
        onSelectionChange={(keys) => {
          const selectedValues = Array.from(keys)
          onChange(name, multiple ? selectedValues : selectedValues[0])
        }}
        selectionMode={multiple ? 'multiple' : 'single'}
        isRequired={required}
        isDisabled={disabled}
        isInvalid={!!errorMessage}
        description={helperText}
        errorMessage={errorMessage}
        variant={variant}
        size={size}
        className="klassci-select"
        classNames={{
          label: "text-gray-700 font-medium",
          trigger: "text-gray-900",
          description: "text-gray-500 text-xs",
          errorMessage: "text-red-500 text-xs"
        }}
      >
        {options.map((option) => (
          <SelectItem key={option.key} description={option.description}>
            {option.label}
          </SelectItem>
        ))}
      </Select>
    </div>
  )
}

export function KlassciCheckboxField({
  name,
  label,
  value = [],
  onChange,
  options,
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  color = 'primary',
  className = ''
}: CheckboxFieldProps) {
  if (options) {
    // Multiple checkboxes
    return (
      <div className={`klassci-form-field ${className}`}>
        {label && <label className="text-gray-700 font-medium text-sm mb-2 block">{label}</label>}
        <div className="space-y-2">
          {options.map((option) => (
            <Checkbox
              key={option.key}
              isSelected={(value as string[]).includes(option.key)}
              onValueChange={(checked) => {
                const currentValues = value as string[]
                const newValues = checked 
                  ? [...currentValues, option.key]
                  : currentValues.filter(v => v !== option.key)
                onChange(name, newValues)
              }}
              isDisabled={disabled}
              color={color}
              description={option.description}
            >
              {option.label}
            </Checkbox>
          ))}
        </div>
        {helperText && <p className="text-gray-500 text-xs mt-1">{helperText}</p>}
        {errorMessage && <p className="text-red-500 text-xs mt-1">{errorMessage}</p>}
      </div>
    )
  }

  // Single checkbox
  return (
    <div className={`klassci-form-field ${className}`}>
      <Checkbox
        isSelected={value as boolean}
        onValueChange={(checked) => onChange(name, checked)}
        isDisabled={disabled}
        color={color}
        description={helperText}
      >
        {label}
      </Checkbox>
      {errorMessage && <p className="text-red-500 text-xs mt-1">{errorMessage}</p>}
    </div>
  )
}

export function KlassciRadioField({
  name,
  label,
  value = '',
  onChange,
  options,
  orientation = 'vertical',
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  color = 'primary',
  className = ''
}: RadioFieldProps) {
  return (
    <div className={`klassci-form-field ${className}`}>
      <RadioGroup
        label={label}
        value={value as string}
        onValueChange={(val) => onChange(name, val)}
        orientation={orientation}
        isRequired={required}
        isDisabled={disabled}
        isInvalid={!!errorMessage}
        description={helperText}
        errorMessage={errorMessage}
        color={color}
        classNames={{
          label: "text-gray-700 font-medium",
          description: "text-gray-500 text-xs",
          errorMessage: "text-red-500 text-xs"
        }}
      >
        {options.map((option) => (
          <Radio key={option.key} value={option.key} description={option.description}>
            {option.label}
          </Radio>
        ))}
      </RadioGroup>
    </div>
  )
}

export function KlassciSwitchField({
  name,
  label,
  value = false,
  onChange,
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  color = 'primary',
  size = 'md',
  className = ''
}: SwitchFieldProps) {
  return (
    <div className={`klassci-form-field ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          {label && <label className="text-gray-700 font-medium text-sm">{label}</label>}
          {helperText && <p className="text-gray-500 text-xs">{helperText}</p>}
        </div>
        <Switch
          isSelected={value as boolean}
          onValueChange={(checked) => onChange(name, checked)}
          isDisabled={disabled}
          color={color}
          size={size}
        />
      </div>
      {errorMessage && <p className="text-red-500 text-xs mt-1">{errorMessage}</p>}
    </div>
  )
}

export function KlassciArrayField({
  name,
  label,
  value = [''],
  onChange,
  itemLabel = 'Élément',
  addButtonLabel = 'Ajouter',
  maxItems = 10,
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  className = ''
}: ArrayFieldProps) {
  const currentValues = value as string[]

  const addItem = () => {
    if (currentValues.length < maxItems) {
      onChange(name, [...currentValues, ''])
    }
  }

  const removeItem = (index: number) => {
    if (currentValues.length > 1) {
      const newValues = currentValues.filter((_, i) => i !== index)
      onChange(name, newValues)
    }
  }

  const updateItem = (index: number, newValue: string) => {
    const newValues = [...currentValues]
    newValues[index] = newValue
    onChange(name, newValues)
  }

  return (
    <div className={`klassci-form-field ${className}`}>
      {label && <label className="text-gray-700 font-medium text-sm mb-2 block">{label}</label>}
      <div className="space-y-3">
        {currentValues.map((item, index) => (
          <div key={index} className="flex items-center space-x-2">
            <Input
              placeholder={`${itemLabel} ${index + 1}`}
              value={item}
              onValueChange={(val) => updateItem(index, val)}
              isDisabled={disabled}
              variant="bordered"
              className="flex-1"
            />
            {currentValues.length > 1 && (
              <Button
                isIconOnly
                variant="light"
                color="danger"
                onPress={() => removeItem(index)}
                isDisabled={disabled}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        ))}
      </div>
      
      {currentValues.length < maxItems && (
        <Button
          variant="light"
          color="primary"
          startContent={<Plus className="w-4 h-4" />}
          onPress={addItem}
          isDisabled={disabled}
          className="mt-3"
        >
          {addButtonLabel}
        </Button>
      )}
      
      {helperText && <p className="text-gray-500 text-xs mt-1">{helperText}</p>}
      {errorMessage && <p className="text-red-500 text-xs mt-1">{errorMessage}</p>}
    </div>
  )
}