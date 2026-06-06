import React, { useState } from 'react'
import StepOne from './components/StepOne'
import Dashboard from './components/Dashboard'

export default function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [dayProfile, setDayProfile] = useState(null)

  const handleProfileSubmit = (profile) => {
    setDayProfile(profile)
    setCurrentStep(2)
  }

  const handleBack = () => {
    setCurrentStep(1)
    setDayProfile(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {currentStep === 1 ? (
          <StepOne onSubmit={handleProfileSubmit} />
        ) : (
          <Dashboard dayProfile={dayProfile} onBack={handleBack} />
        )}
      </div>
    </div>
  )
}
