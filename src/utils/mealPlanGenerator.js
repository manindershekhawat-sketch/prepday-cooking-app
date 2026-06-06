const MEAL_DATABASE = {
  breakfast: [
    {
      title: 'Scrambled Eggs with Toast',
      description: 'Classic scrambled eggs with butter and herbs, served with whole wheat toast.',
      prepTime: 10,
      ingredients: [
        { name: 'Eggs', quantity: 2, unit: 'pcs', category: 'Protein', estimatedCost: 0.50 },
        { name: 'Butter', quantity: 1, unit: 'tbsp', category: 'Dairy', estimatedCost: 0.30 },
        { name: 'Whole Wheat Bread', quantity: 2, unit: 'slices', category: 'Pantry', estimatedCost: 0.40 },
        { name: 'Salt & Pepper', quantity: 1, unit: 'pinch', category: 'Spices', estimatedCost: 0.05 },
        { name: 'Fresh Herbs', quantity: 0.5, unit: 'tbsp', category: 'Produce', estimatedCost: 0.20 },
      ],
      tasks: ['Crack and beat eggs', 'Heat pan with butter', 'Scramble eggs gently', 'Toast bread', 'Plate and season'],
      substitutions: {
        'Eggs': 'Tofu scramble for vegan',
        'Butter': 'Olive oil',
        'Bread': 'Gluten-free bread',
      }
    },
    {
      title: 'Overnight Oats',
      description: 'Creamy overnight oats with berries, honey, and almonds.',
      prepTime: 5,
      ingredients: [
        { name: 'Rolled Oats', quantity: 0.5, unit: 'cup', category: 'Pantry', estimatedCost: 0.40 },
        { name: 'Milk', quantity: 0.5, unit: 'cup', category: 'Dairy', estimatedCost: 0.35 },
        { name: 'Yogurt', quantity: 0.25, unit: 'cup', category: 'Dairy', estimatedCost: 0.45 },
        { name: 'Honey', quantity: 1, unit: 'tbsp', category: 'Pantry', estimatedCost: 0.30 },
        { name: 'Mixed Berries', quantity: 0.5, unit: 'cup', category: 'Produce', estimatedCost: 1.50 },
        { name: 'Almonds', quantity: 0.25, unit: 'cup', category: 'Pantry', estimatedCost: 0.80 },
      ],
      tasks: ['Mix oats and milk', 'Add yogurt and honey', 'Fold in berries', 'Refrigerate overnight', 'Top with almonds in the morning'],
      substitutions: {
        'Milk': 'Almond milk, coconut milk',
        'Yogurt': 'Coconut yogurt for dairy-free',
        'Honey': 'Maple syrup or agave',
      }
    },
    {
      title: 'Avocado Toast',
      description: 'Creamy avocado spread on toasted bread with lime and chili flakes.',
      prepTime: 8,
      ingredients: [
        { name: 'Avocado', quantity: 1, unit: 'pc', category: 'Produce', estimatedCost: 1.50 },
        { name: 'Sourdough Bread', quantity: 2, unit: 'slices', category: 'Pantry', estimatedCost: 0.60 },
        { name: 'Olive Oil', quantity: 1, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.25 },
        { name: 'Lime', quantity: 0.5, unit: 'pc', category: 'Produce', estimatedCost: 0.30 },
        { name: 'Chili Flakes', quantity: 0.25, unit: 'tsp', category: 'Spices', estimatedCost: 0.10 },
        { name: 'Salt & Pepper', quantity: 1, unit: 'pinch', category: 'Spices', estimatedCost: 0.05 },
      ],
      tasks: ['Toast bread until golden', 'Cut and pit avocado', 'Mash avocado with lime', 'Spread on toast', 'Drizzle oil and season'],
      substitutions: {
        'Avocado': 'Hummus or ricotta',
        'Sourdough': 'Whole grain or gluten-free bread',
      }
    },
  ],
  lunch: [
    {
      title: 'Grilled Chicken Salad',
      description: 'Tender grilled chicken with mixed greens, cherry tomatoes, cucumber, and vinaigrette dressing.',
      prepTime: 25,
      ingredients: [
        { name: 'Chicken Breast', quantity: 150, unit: 'g', category: 'Protein', estimatedCost: 2.50 },
        { name: 'Mixed Greens', quantity: 2, unit: 'cups', category: 'Produce', estimatedCost: 1.20 },
        { name: 'Cherry Tomatoes', quantity: 1, unit: 'cup', category: 'Produce', estimatedCost: 0.80 },
        { name: 'Cucumber', quantity: 0.5, unit: 'pc', category: 'Produce', estimatedCost: 0.50 },
        { name: 'Olive Oil', quantity: 2, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.50 },
        { name: 'Balsamic Vinegar', quantity: 1, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.30 },
        { name: 'Lemon', quantity: 0.5, unit: 'pc', category: 'Produce', estimatedCost: 0.25 },
      ],
      tasks: ['Season chicken with salt & pepper', 'Preheat grill or pan', 'Grill chicken 6-7 min per side', 'Let rest 5 minutes', 'Dice chicken and assemble salad', 'Mix dressing and toss'],
      substitutions: {
        'Chicken': 'Tofu, tempeh, or turkey',
        'Mixed Greens': 'Spinach or kale',
      }
    },
    {
      title: 'Pasta Primavera',
      description: 'Light pasta with fresh seasonal vegetables, garlic, and olive oil.',
      prepTime: 20,
      ingredients: [
        { name: 'Pasta', quantity: 200, unit: 'g', category: 'Pantry', estimatedCost: 0.80 },
        { name: 'Zucchini', quantity: 1, unit: 'pc', category: 'Produce', estimatedCost: 0.60 },
        { name: 'Bell Pepper', quantity: 1, unit: 'pc', category: 'Produce', estimatedCost: 0.80 },
        { name: 'Broccoli', quantity: 1, unit: 'cup', category: 'Produce', estimatedCost: 0.70 },
        { name: 'Garlic', quantity: 2, unit: 'cloves', category: 'Produce', estimatedCost: 0.20 },
        { name: 'Olive Oil', quantity: 2, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.50 },
        { name: 'Parmesan Cheese', quantity: 0.25, unit: 'cup', category: 'Dairy', estimatedCost: 0.90 },
      ],
      tasks: ['Boil water and cook pasta', 'Chop vegetables', 'Sauté garlic in oil', 'Add vegetables and sauté 5-7 min', 'Drain pasta and combine', 'Toss with cheese and serve'],
      substitutions: {
        'Pasta': 'Whole wheat or gluten-free pasta, zucchini noodles',
        'Parmesan': 'Nutritional yeast for vegan',
      }
    },
    {
      title: 'Turkey Sandwich',
      description: 'Fresh deli turkey sandwich with lettuce, tomato, and mustard on whole grain bread.',
      prepTime: 8,
      ingredients: [
        { name: 'Turkey Deli Meat', quantity: 100, unit: 'g', category: 'Protein', estimatedCost: 1.80 },
        { name: 'Whole Grain Bread', quantity: 2, unit: 'slices', category: 'Pantry', estimatedCost: 0.50 },
        { name: 'Lettuce', quantity: 2, unit: 'leaves', category: 'Produce', estimatedCost: 0.30 },
        { name: 'Tomato', quantity: 1, unit: 'slices', category: 'Produce', estimatedCost: 0.50 },
        { name: 'Mustard', quantity: 1, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.10 },
        { name: 'Mayonnaise', quantity: 1, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.15 },
      ],
      tasks: ['Layer bread', 'Spread mustard and mayo', 'Add lettuce and tomato', 'Layer turkey', 'Cut diagonally and serve'],
      substitutions: {
        'Turkey': 'Chicken, ham, or hummus',
        'Mayonnaise': 'Avocado or olive oil mayo',
      }
    },
  ],
  dinner: [
    {
      title: 'Baked Salmon with Vegetables',
      description: 'Herb-roasted salmon fillet with roasted broccoli and carrots.',
      prepTime: 35,
      ingredients: [
        { name: 'Salmon Fillet', quantity: 200, unit: 'g', category: 'Protein', estimatedCost: 4.50 },
        { name: 'Broccoli', quantity: 2, unit: 'cups', category: 'Produce', estimatedCost: 1.40 },
        { name: 'Carrots', quantity: 2, unit: 'pcs', category: 'Produce', estimatedCost: 0.60 },
        { name: 'Olive Oil', quantity: 3, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.75 },
        { name: 'Lemon', quantity: 1, unit: 'pc', category: 'Produce', estimatedCost: 0.50 },
        { name: 'Garlic', quantity: 2, unit: 'cloves', category: 'Produce', estimatedCost: 0.20 },
        { name: 'Fresh Herbs', quantity: 1, unit: 'tbsp', category: 'Produce', estimatedCost: 0.40 },
      ],
      tasks: ['Preheat oven to 400°F', 'Chop vegetables', 'Arrange on baking sheet', 'Drizzle with oil and season', 'Bake for 20-25 minutes', 'Rest and serve with lemon'],
      substitutions: {
        'Salmon': 'Cod, mackerel, or tofu',
        'Broccoli': 'Brussels sprouts or asparagus',
      }
    },
    {
      title: 'Beef Tacos',
      description: 'Seasoned ground beef in corn tortillas with fresh toppings.',
      prepTime: 20,
      ingredients: [
        { name: 'Ground Beef', quantity: 250, unit: 'g', category: 'Protein', estimatedCost: 2.80 },
        { name: 'Corn Tortillas', quantity: 4, unit: 'pcs', category: 'Pantry', estimatedCost: 0.60 },
        { name: 'Onion', quantity: 0.5, unit: 'pc', category: 'Produce', estimatedCost: 0.30 },
        { name: 'Cilantro', quantity: 0.25, unit: 'cup', category: 'Produce', estimatedCost: 0.30 },
        { name: 'Lime', quantity: 1, unit: 'pc', category: 'Produce', estimatedCost: 0.30 },
        { name: 'Jalapeño', quantity: 1, unit: 'pc', category: 'Produce', estimatedCost: 0.25 },
        { name: 'Taco Seasoning', quantity: 1, unit: 'tbsp', category: 'Spices', estimatedCost: 0.25 },
      ],
      tasks: ['Brown ground beef in pan', 'Dice onion and jalapeño', 'Add seasoning and cook 2 more min', 'Warm tortillas', 'Assemble tacos', 'Serve with lime and cilantro'],
      substitutions: {
        'Beef': 'Turkey, chicken, or lentils',
        'Corn Tortillas': 'Flour tortillas or lettuce wraps',
      }
    },
    {
      title: 'Vegetable Stir-Fry with Rice',
      description: 'Colorful mix of vegetables in soy-ginger sauce served over fluffy rice.',
      prepTime: 30,
      ingredients: [
        { name: 'Rice', quantity: 1, unit: 'cup', category: 'Pantry', estimatedCost: 0.50 },
        { name: 'Bell Peppers', quantity: 2, unit: 'pcs', category: 'Produce', estimatedCost: 1.60 },
        { name: 'Broccoli', quantity: 2, unit: 'cups', category: 'Produce', estimatedCost: 1.40 },
        { name: 'Snap Peas', quantity: 1, unit: 'cup', category: 'Produce', estimatedCost: 1.20 },
        { name: 'Garlic', quantity: 3, unit: 'cloves', category: 'Produce', estimatedCost: 0.30 },
        { name: 'Ginger', quantity: 1, unit: 'tbsp', category: 'Produce', estimatedCost: 0.40 },
        { name: 'Soy Sauce', quantity: 2, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.25 },
        { name: 'Sesame Oil', quantity: 1, unit: 'tbsp', category: 'Oils & Sauces', estimatedCost: 0.50 },
      ],
      tasks: ['Cook rice according to package', 'Prep all vegetables', 'Heat wok or large pan', 'Stir-fry garlic and ginger', 'Add vegetables in batches', 'Toss with sauce and serve over rice'],
      substitutions: {
        'Rice': 'Brown rice, quinoa, or cauliflower rice',
        'Soy Sauce': 'Tamari for gluten-free',
      }
    },
  ]
}

export function generateMealPlan(dayProfile, specificMeal = null) {
  const plan = {}
  const mealTypes = specificMeal ? [specificMeal] : ['breakfast', 'lunch', 'dinner']

  mealTypes.forEach(mealType => {
    const filteredMeals = MEAL_DATABASE[mealType].filter(meal => {
      if (dayProfile.dietaryPreferences.includes('Vegan')) {
        return !['salmon', 'beef', 'chicken', 'turkey'].some(protein => meal.title.toLowerCase().includes(protein))
      }
      if (dayProfile.dietaryPreferences.includes('Vegetarian')) {
        return !['salmon', 'beef', 'chicken', 'turkey'].some(protein => meal.title.toLowerCase().includes(protein))
      }
      if (dayProfile.dietaryPreferences.includes('Dairy-Free')) {
        return !meal.ingredients.some(ing => ing.category === 'Dairy')
      }
      return true
    })

    const selectedMeal = filteredMeals.length > 0
      ? filteredMeals[Math.floor(Math.random() * filteredMeals.length)]
      : MEAL_DATABASE[mealType][0]

    plan[mealType] = specificMeal ? selectedMeal : { ...MEAL_DATABASE[mealType][Math.floor(Math.random() * MEAL_DATABASE[mealType].length)] }
  })

  return specificMeal ? { [specificMeal]: plan[specificMeal] } : plan
}

export function calculateBudget(mealPlan) {
  const ingredientCosts = new Map()
  let totalCost = 0

  Object.values(mealPlan).forEach(meal => {
    meal.ingredients.forEach(ing => {
      const key = `${ing.name}-${ing.category}`
      if (!ingredientCosts.has(key)) {
        ingredientCosts.set(key, ing.estimatedCost)
        totalCost += ing.estimatedCost
      }
    })
  })

  return {
    total: totalCost,
    byMeal: {
      breakfast: mealPlan.breakfast.ingredients.reduce((sum, ing) => sum + ing.estimatedCost, 0),
      lunch: mealPlan.lunch.ingredients.reduce((sum, ing) => sum + ing.estimatedCost, 0),
      dinner: mealPlan.dinner.ingredients.reduce((sum, ing) => sum + ing.estimatedCost, 0),
    }
  }
}
