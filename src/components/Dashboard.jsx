import React, { useState, useMemo } from 'react'
import { ChevronLeft, RefreshCw } from 'lucide-react'
import MealPlan from './MealPlan'
import GroceryList from './GroceryList'
import BudgetStatus from './BudgetStatus'
import { generateMealPlan, calculateBudget } from '../utils/mealPlanGenerator'

export default function Dashboard({ dayProfile, onBack }) {
  const [mealPlan, setMealPlan] = useState(() => generateMealPlan(dayProfile))
  const [activeTab, setActiveTab] = useState('meals')
  const [mealProgress, setMealProgress] = useState({})
  const [groceryProgress, setGroceryProgress] = useState({})

  const budget = useMemo(() => calculateBudget(mealPlan), [mealPlan])
  const budgetStatus = parseFloat(dayProfile.budget) >= budget.total ? 'within' : 'over'

  const handleMealRefresh = (mealType) => {
    const newPlan = generateMealPlan(dayProfile, mealType)
    setMealPlan(prev => ({
      ...prev,
      [mealType]: newPlan[mealType]
    }))
  }

  const handleMealTaskToggle = (mealType, taskIndex) => {
    setMealProgress(prev => ({
      ...prev,
      [mealType]: {
        ...prev[mealType],
        [taskIndex]: !prev[mealType]?.[taskIndex]
      }
    }))
  }

  const handleGroceryToggle = (ingredientId) => {
    setGroceryProgress(prev => ({
      ...prev,
      [ingredientId]: !prev[ingredientId]
    }))
  }

  const allIngredients = useMemo(() => {
    const ingredients = new Map()
    
    Object.values(mealPlan).forEach(meal => {
      meal.ingredients.forEach(ing => {
        const key = `${ing.name.toLowerCase()}-${ing.category}`
        if (ingredients.has(key)) {
          const existing = ingredients.get(key)
          existing.quantity += ing.quantity
        } else {
          ingredients.set(key, { ...ing, id: key })
        }
      })
    })

    return Array.from(ingredients.values())
  }, [mealPlan])

  const completionPercentage = useMemo(() => {
    const totalTasks = Object.values(mealPlan).reduce((sum, meal) => sum + meal.tasks.length, 0)
    const completedTasks = Object.values(mealProgress).reduce((sum, tasks) => sum + Object.values(tasks).filter(Boolean).length, 0)
    return totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
  }, [mealPlan, mealProgress])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold mb-4 transition"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Today's Cooking Plan</h1>
          <p className="text-gray-600 mt-1">Your personalized meal & prep schedule</p>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-semibold mb-2">⏱️ Cooking Time Available</p>
          <p className="text-3xl font-bold text-emerald-600">{dayProfile.cookingTime} min</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm font-semibold mb-2">📋 Prep Completion</p>
          <div className="space-y-2">
            <p className="text-3xl font-bold text-emerald-600">{completionPercentage}%</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>
        </div>
        <BudgetStatus budget={budget} userBudget={parseFloat(dayProfile.budget)} mealPlan={mealPlan} />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('meals')}
          className={`px-6 py-3 font-semibold border-b-2 transition ${
            activeTab === 'meals'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          🍽️ Meals & Tasks
        </button>
        <button
          onClick={() => setActiveTab('grocery')}
          className={`px-6 py-3 font-semibold border-b-2 transition ${
            activeTab === 'grocery'
              ? 'border-emerald-500 text-emerald-600'
              : 'border-transparent text-gray-600 hover:text-gray-900'
          }`}
        >
          🛒 Grocery List
        </button>
      </div>

      {/* Content */}
      {activeTab === 'meals' && (
        <MealPlan
          mealPlan={mealPlan}
          mealProgress={mealProgress}
          onTaskToggle={handleMealTaskToggle}
          onRefresh={handleMealRefresh}
        />
      )}

      {activeTab === 'grocery' && (
        <GroceryList
          ingredients={allIngredients}
          progress={groceryProgress}
          onToggle={handleGroceryToggle}
          budget={budget}
          userBudget={parseFloat(dayProfile.budget)}
          mealPlan={mealPlan}
        />
      )}
    </div>
  )
}
