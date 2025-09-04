'use client'

import { 
  Modal, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  Button
} from '@nextui-org/react'
import { X, AlertTriangle, CheckCircle, Info, AlertCircle } from 'lucide-react'

interface ModalAction {
  label: string
  variant: 'primary' | 'secondary' | 'danger' | 'success' | 'warning'
  onClick: () => void
  loading?: boolean
  disabled?: boolean
}

interface KlassciModalProps {
  // State
  isOpen: boolean
  onClose: () => void
  
  // Content
  title: string
  subtitle?: string
  children: React.ReactNode
  
  // Actions
  actions?: ModalAction[]
  showCloseButton?: boolean
  
  // Styling
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full'
  variant?: 'default' | 'confirmation' | 'form' | 'info' | 'warning' | 'error' | 'success'
  
  // Icon
  icon?: React.ReactNode
  iconColor?: string
  
  // Behavior
  isDismissable?: boolean
  hideCloseButton?: boolean
  scrollBehavior?: 'inside' | 'outside'
}

export default function KlassciModal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  actions = [],
  showCloseButton = true,
  size = 'md',
  variant = 'default',
  icon,
  iconColor = 'text-blue-600',
  isDismissable = true,
  hideCloseButton = false,
  scrollBehavior = 'inside'
}: KlassciModalProps) {

  const getVariantIcon = () => {
    switch (variant) {
      case 'confirmation':
        return <AlertTriangle className={`w-6 h-6 text-amber-600`} />
      case 'error':
        return <AlertCircle className={`w-6 h-6 text-red-600`} />
      case 'success':
        return <CheckCircle className={`w-6 h-6 text-green-600`} />
      case 'info':
        return <Info className={`w-6 h-6 text-blue-600`} />
      case 'warning':
        return <AlertTriangle className={`w-6 h-6 text-orange-600`} />
      default:
        return icon
    }
  }

  const getVariantHeaderBg = () => {
    switch (variant) {
      case 'confirmation':
        return 'bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100'
      case 'error':
        return 'bg-gradient-to-r from-red-50 to-rose-50 border-b border-red-100'
      case 'success':
        return 'bg-gradient-to-r from-green-50 to-emerald-50 border-b border-green-100'
      case 'info':
        return 'bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100'
      case 'warning':
        return 'bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-100'
      default:
        return 'bg-gradient-to-r from-gray-50 to-slate-50 border-b border-gray-100'
    }
  }

  const getButtonClass = (buttonVariant: string) => {
    switch (buttonVariant) {
      case 'primary':
        return 'btn-klassci primary'
      case 'secondary':
        return 'btn-klassci secondary'
      case 'danger':
        return 'btn-klassci danger'
      case 'success':
        return 'btn-klassci success'
      case 'warning':
        return 'btn-klassci warning'
      default:
        return 'btn-klassci secondary'
    }
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size={size}
      isDismissable={isDismissable}
      hideCloseButton={true}
      scrollBehavior={scrollBehavior}
      classNames={{
        wrapper: "z-50",
        backdrop: "bg-black/50 backdrop-blur-sm",
        base: "klassci-card border-0 shadow-2xl",
        header: `klassci-card-header ${getVariantHeaderBg()}`,
        body: "klassci-card-body",
        footer: "px-6 py-4 border-t border-gray-100 bg-gray-50/50"
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader>
              <div className="flex items-center space-x-3 w-full">
                {(icon || getVariantIcon()) && (
                  <div className="flex-shrink-0">
                    {getVariantIcon()}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="klassci-card-title text-lg mb-0">{title}</h3>
                  {subtitle && (
                    <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
                  )}
                </div>
                {showCloseButton && (
                  <Button
                    isIconOnly
                    variant="light"
                    size="sm"
                    onPress={onClose}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </ModalHeader>
            
            <ModalBody>
              {children}
            </ModalBody>
            
            {(actions.length > 0 || showCloseButton) && (
              <ModalFooter>
                <div className="flex items-center justify-end space-x-3 w-full">
                  {showCloseButton && actions.length === 0 && (
                    <Button 
                      className="btn-klassci secondary"
                      onPress={onClose}
                    >
                      Fermer
                    </Button>
                  )}
                  
                  {actions.map((action, index) => (
                    <Button
                      key={index}
                      className={getButtonClass(action.variant)}
                      onPress={action.onClick}
                      isLoading={action.loading}
                      isDisabled={action.disabled}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </ModalFooter>
            )}
          </>
        )}
      </ModalContent>
    </Modal>
  )
}