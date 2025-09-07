"use client"
interface InputFieldProps {
  label: string
  placeholder?: string
  value: string
  type?: string
  large?: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder = '',
  value,
  type = 'text',
  large = false,
  onChange
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e) 
  }

  const baseClasses = `
    w-full px-4 py-3 border border-gray-300 rounded-lg 
    focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
    outline-none transition-all duration-200 
    bg-white placeholder-gray-500 text-gray-900
    hover:border-gray-400
  `

  const inputClasses = `${baseClasses} h-20`
  const textareaClasses = `${baseClasses} min-h-[200px] resize-vertical`

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      {large ? (
        <textarea
          className={textareaClasses}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          rows={5}
        />
      ) : (
        <input
          type={type}
          className={inputClasses}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
        />
      )}
    </div>
  )
}

export default InputField
