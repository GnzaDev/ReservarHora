import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const StepProgress = ({ currentStep, steps }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isActive = index === currentStep
          const isPending = index > currentStep

          return (
            <div key={index} className="flex items-center">
              {/* Step Circle */}
              <motion.div
                className={`step-indicator ${
                  isCompleted ? 'step-completed' :
                  isActive ? 'step-active' :
                  'step-pending'
                }`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  index + 1
                )}
              </motion.div>

              {/* Step Label */}
              <div className="ml-3 text-center">
                <span className={`text-sm font-medium ${
                  isCompleted ? 'text-green-600 dark:text-green-400' :
                  isActive ? 'text-primary-600 dark:text-primary-400' :
                  'text-gray-500 dark:text-gray-400'
                }`}>
                  {step}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-4 ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                }`} />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default StepProgress
