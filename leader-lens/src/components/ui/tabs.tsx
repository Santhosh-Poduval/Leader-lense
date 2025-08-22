import * as React from "react"

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  className?: string
  children: React.ReactNode
}

export const Tabs: React.FC<TabsProps> = ({ defaultValue, value, onValueChange, className, children, ...props }) => {
  const [selected, setSelected] = React.useState(value || defaultValue || "")

  const handleChange = (val: string) => {
    setSelected(val)
    onValueChange?.(val)
  }

  return (
    <div className={className} {...props}>
      {React.Children.map(children, child => {
        if (
          React.isValidElement(child) &&
          (child.type as any).displayName === 'TabsList'
        ) {
          return React.cloneElement(child, {
            selected,
            onTabChange: handleChange,
          } as any)
        }
        return child
      })}
    </div>
  )
}

interface TabsListProps {
  children: React.ReactNode
  selected?: string
  onTabChange?: (value: string) => void
}

export const TabsList: React.FC<TabsListProps> = ({ children, selected, onTabChange }) => (
  <div className="inline-flex rounded-md bg-muted p-1">
    {React.Children.map(children, child => {
      if (
        React.isValidElement(child) &&
        (child.type as any).displayName === 'TabsTrigger'
      ) {
        return React.cloneElement(child, {
          selected,
          onTabChange,
        } as any)
      }
      return child
    })}
  </div>
)
TabsList.displayName = 'TabsList'

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  selected?: string
  onTabChange?: (value: string) => void
  children: React.ReactNode
}

export const TabsTrigger: React.FC<TabsTriggerProps> = ({ value, selected, onTabChange, children, ...props }) => (
  <button
    type="button"
    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
      ${selected === value ? "bg-white shadow text-black" : "text-muted-foreground hover:bg-white/80"}`}
    aria-selected={selected === value}
    onClick={() => onTabChange?.(value)}
    {...props}
  >
    {children}
  </button>
)
TabsTrigger.displayName = 'TabsTrigger' 