import React, { useState } from 'react'
import { ChefHat } from 'lucide-react'

export default function StepOne({ onSubmit }) {
  const [formData, setFormData] = useState({
    cookingTime: '60',
    dietaryPreferences: [],
    budget: '50',
    busyness: 'moderate',
  })

  const dietaryOptions = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Keto', 'None']
  const busynessLevels = ['Light', 'Moderate', 'Busy', 'Very Busy']

  const handleDietaryChange = (option) => {
    setFormData(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences.includes(option)
        ? prev.dietaryPreferences.filter(p => p !== option)
        : [...prev.dietaryPreferences, option]
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <div className="bg-emerald-500 p-4 rounded-full">
            <ChefHat className="w-12 h-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">PrepDay</h1>
        <p className="text-xl text-gray-600">Your Personal Cooking To-Do List</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 space-y-8">
        
        {/* Cooking Time */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            ⏱️ How much time do you have for cooking today?
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="15"
              max="240"
              step="15"
              value={formData.cookingTime}
              onChange={(e) => setFormData(prev => ({ ...prev, cookingTime: e.target.value }))}
              className="flex-1 h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-2xl font-bold text-emerald-500 w-20 text-right">
              {formData.cookingTime} min
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-2">15 min - 4 hours</p>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            💰 Daily budget for groceries
          </label>
          <div className="flex items-center gap-4">
            <span className="text-xl text-gray-600">$</span>
            <input
              type="number"
              min="10"
              max="500"
              step="5"
              value={formData.budget}
              onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
              className="input-field flex-1 text-lg"
              placeholder="50"
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">Estimated daily grocery budget</p>
        </div>

        {/* Dietary Preferences */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            🥗 Dietary Preferences
          </label>
          <div className="grid grid-cols-2 gap-3">
            {dietaryOptions.map(option => (
              <label key={option} className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-emerald-50 transition">
                <input
                  type="checkbox"
                  checked={formData.dietaryPreferences.includes(option)}
                  onChange={() => handleDietaryChange(option)}
                  className="w-4 h-4 text-emerald-500 cursor-pointer"
                />
                <span className="text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Busyness Level */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-3">
            📅 How busy is your day?
          </label>
          <div className="grid grid-cols-2 gap-3">
            {busynessLevels.map(level => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, busyness: level.toLowerCase() }))}
                className={`p-4 border-2 rounded-lg font-semibold transition ${
                  formData.busyness === level.toLowerCase()
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-300 text-gray-700 hover:border-emerald-300'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full btn-primary text-lg mt-8"
        >
          Generate My Cooking Plan ✨
        </button>
      </form>
    </div>
  )
}
