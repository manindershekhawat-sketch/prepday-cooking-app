import React, { useState } from 'react'
import { RefreshCw, ChevronDown, ChevronUp } from 'lucide-react'

export default function MealPlan({ mealPlan, mealProgress, onTaskToggle, onRefresh }) {
  const [expandedMeal, setExpandedMeal] = useState('breakfast')
  const mealOrder = ['breakfast', 'lunch', 'dinner']
  const mealEmojis = { breakfast: '🌅', lunch: '🌞', dinner: '🌙' }
  const mealLabels = { breakfast: 'Breakfast', lunch: 'Lunch', dinner: 'Dinner' }

  return (
    <div className="space-y-4">
      {mealOrder.map(mealType => {
        const meal = mealPlan[mealType]
        const isExpanded = expandedMeal === mealType
        const completedTasks = Object.values(mealProgress[mealType] || {}).filter(Boolean).length
        const totalTasks = meal.tasks.length

        return (
          <div
            key={mealType}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            {/* Meal Header */}
            <button
              onClick={() => setExpandedMeal(isExpanded ? null : mealType)}
              className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-emerald-50 to-amber-50 hover:from-emerald-100 hover:to-amber-100 transition"
            >
              <div className="flex items-center gap-4 text-left">
                <span className="text-3xl">{mealEmojis[mealType]}</span>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{mealLabels[mealType]}</h3>
                  <p className="text-gray-600">{meal.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-gray-600 bg-white px-3 py-1 rounded-full">
                  ⏱️ {meal.prepTime} min
                </span>
                {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-600" /> : <ChevronDown className="w-5 h-5 text-gray-600" />}
              </div>
            </button>

            {/* Meal Details */}
            {isExpanded && (
              <div className="px-6 py-6 border-t border-gray-200 space-y-6">
                {/* Description */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Description</h4>
                  <p className="text-gray-700 leading-relaxed">{meal.description}</p>
                </div>

                {/* Ingredients */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Ingredients</h4>
                  <ul className="space-y-2">
                    {meal.ingredients.map((ing, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-700">
                        <span className="text-amber-600 font-bold">•</span>
                        {ing.quantity} {ing.unit} {ing.name}
                        <span className="text-sm text-gray-500 ml-auto">${ing.estimatedCost.toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Prep Instructions */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">Prep Tasks</h4>
                    <button
                      onClick={() => onRefresh(mealType)}
                      className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-sm font-semibold transition"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Regenerate
                    </button>
                  </div>
                  <div className="space-y-2">
                    {meal.tasks.map((task, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 cursor-pointer transition"
                      >
                        <input
                          type="checkbox"
                          checked={mealProgress[mealType]?.[idx] || false}
                          onChange={() => onTaskToggle(mealType, idx)}
                          className="w-5 h-5 text-emerald-500 cursor-pointer"
                        />
                        <span className={mealProgress[mealType]?.[idx] ? 'line-through text-gray-400' : 'text-gray-800'}>
                          {task}
                        </span>
                      </label>
                    ))}
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    Progress: {completedTasks}/{totalTasks} tasks completed
                  </p>
                </div>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
