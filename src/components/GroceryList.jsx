import React, { useState, useMemo } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const CATEGORIES = {
  'Produce': '🥬',
  'Protein': '🥩',
  'Dairy': '🧀',
  'Pantry': '🥫',
  'Oils & Sauces': '🫗',
  'Spices': '🌶️',
}

export default function GroceryList({ ingredients, progress, onToggle, budget, userBudget, mealPlan }) {
  const [expandedCategory, setExpandedCategory] = useState('Produce')

  const categorizedIngredients = useMemo(() => {
    const grouped = {}
    ingredients.forEach(ing => {
      if (!grouped[ing.category]) {
        grouped[ing.category] = []
      }
      grouped[ing.category].push(ing)
    })
    return grouped
  }, [ingredients])

  const categories = Object.keys(categorizedIngredients).sort()

  const totalCost = useMemo(() => {
    return ingredients.reduce((sum, ing) => sum + ing.estimatedCost, 0)
  }, [ingredients])

  const checkedCount = Object.values(progress).filter(Boolean).length

  return (
    <div className="space-y-6">
      {/* Shopping Summary */}
      <div className="bg-gradient-to-r from-emerald-50 to-amber-50 rounded-xl p-6 border border-emerald-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-gray-600 text-sm font-semibold">Total Items</p>
            <p className="text-3xl font-bold text-gray-900">{ingredients.length}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm font-semibold">Items Checked</p>
            <p className="text-3xl font-bold text-emerald-600">{checkedCount}/{ingredients.length}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm font-semibold">Total Cost</p>
            <p className="text-3xl font-bold text-amber-600">${totalCost.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Categorized Grocery List */}
      <div className="space-y-3">
        {categories.map(category => (
          <div key={category} className="bg-white rounded-lg shadow overflow-hidden">
            {/* Category Header */}
            <button
              onClick={() => setExpandedCategory(expandedCategory === category ? null : category)}
              className="w-full px-6 py-4 flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{CATEGORIES[category] || '📦'}</span>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-900">{category}</h3>
                  <p className="text-sm text-gray-600">
                    {categorizedIngredients[category].length} items
                  </p>
                </div>
              </div>
              {expandedCategory === category ? (
                <ChevronUp className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {/* Category Items */}
            {expandedCategory === category && (
              <div className="px-6 py-4 border-t border-gray-200 space-y-2">
                {categorizedIngredients[category].map(ingredient => (
                  <label
                    key={ingredient.id}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-emerald-50 cursor-pointer transition"
                  >
                    <input
                      type="checkbox"
                      checked={progress[ingredient.id] || false}
                      onChange={() => onToggle(ingredient.id)}
                      className="w-5 h-5 text-emerald-500 cursor-pointer"
                    />
                    <div className="flex-1">
                      <span className={progress[ingredient.id] ? 'line-through text-gray-400' : 'text-gray-800 font-medium'}>
                        {ingredient.quantity} {ingredient.unit} {ingredient.name}
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-amber-600">
                      ${ingredient.estimatedCost.toFixed(2)}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
