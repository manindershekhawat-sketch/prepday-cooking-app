import React, { useMemo } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

export default function BudgetStatus({ budget, userBudget, mealPlan }) {
  const difference = userBudget - budget.total
  const isWithinBudget = difference >= 0

  const expensiveIngredients = useMemo(() => {
    const all = []
    Object.values(mealPlan).forEach(meal => {
      all.push(...meal.ingredients)
    })
    return all.sort((a, b) => b.estimatedCost - a.estimatedCost).slice(0, 3)
  }, [mealPlan])

  return (
    <div className={`rounded-lg shadow p-6 ${isWithinBudget ? 'bg-emerald-50 border border-emerald-200' : 'bg-red-50 border border-red-200'}`}>
      <div className="flex items-center gap-2 mb-3">
        {isWithinBudget ? (
          <>
            <CheckCircle className="w-6 h-6 text-emerald-600" />
            <p className="text-emerald-900 font-semibold">Within Budget!</p>
          </>
        ) : (
          <>
            <AlertCircle className="w-6 h-6 text-red-600" />
            <p className="text-red-900 font-semibold">Over Budget</p>
          </>
        )}
      </div>
      
      <div className="space-y-2 text-sm">
        <p className={isWithinBudget ? 'text-emerald-800' : 'text-red-800'}>
          Your Budget: <span className="font-bold">${userBudget.toFixed(2)}</span>
        </p>
        <p className={isWithinBudget ? 'text-emerald-800' : 'text-red-800'}>
          Total Cost: <span className="font-bold">${budget.total.toFixed(2)}</span>
        </p>
        <p className={`font-bold text-lg ${isWithinBudget ? 'text-emerald-700' : 'text-red-700'}`}>
          {isWithinBudget ? '✓' : '✕'} ${Math.abs(difference).toFixed(2)}
        </p>
      </div>

      {!isWithinBudget && (
        <div className="mt-4 pt-4 border-t border-red-200">
          <p className="text-sm text-red-800 font-semibold mb-2">💡 Consider reducing:</p>
          <ul className="text-xs text-red-700 space-y-1">
            {expensiveIngredients.map((ing, idx) => (
              <li key={idx}>• {ing.name} (${ing.estimatedCost.toFixed(2)})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
