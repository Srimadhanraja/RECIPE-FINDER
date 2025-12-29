export const recipes = [
  {
    id: 1,
    name: "Spaghetti Carbonara",
    ingredients: [
      { name: "spaghetti", quantity: "200g" },
      { name: "eggs", quantity: "2" },
      { name: "parmesan", quantity: "50g" },
      { name: "bacon", quantity: "100g" },
      { name: "black pepper", quantity: "1 tsp" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Boil pasta in salted water until al dente",
      "Fry bacon until crispy",
      "Beat eggs and mix with grated parmesan",
      "Drain pasta and mix with bacon",
      "Remove from heat and stir in egg mixture",
      "Season with black pepper and serve"
    ],
    videoUrl: "https://www.youtube.com/watch?v=3AAdKl1UYZs",
    tags: ["italian", "pasta"]
  },
  {
    id: 2,
    name: "Butter Chicken",
    ingredients: [
      { name: "chicken", quantity: "500g" },
      { name: "butter", quantity: "50g" },
      { name: "tomato", quantity: "3" },
      { name: "cream", quantity: "100ml" },
      { name: "garam masala", quantity: "2 tsp" },
      { name: "ginger garlic paste", quantity: "1 tbsp" }
    ],
    prepTime: 20,
    cookTime: 40,
    totalTime: 60,
    difficulty: "medium",
    steps: [
      "Marinate chicken with yogurt and spices",
      "Grill or pan-fry chicken pieces",
      "Make tomato gravy with butter and spices",
      "Add cream and simmer",
      "Add chicken and cook for 10 minutes",
      "Garnish with cream and serve with naan"
    ],
    videoUrl: "https://www.youtube.com/watch?v=a03U45jFxOI",
    tags: ["indian", "curry", "chicken"]
  },
  {
    id: 3,
    name: "Margherita Pizza",
    ingredients: [
      { name: "pizza dough", quantity: "250g" },
      { name: "tomato sauce", quantity: "100ml" },
      { name: "mozzarella", quantity: "150g" },
      { name: "basil", quantity: "10 leaves" },
      { name: "olive oil", quantity: "2 tbsp" }
    ],
    prepTime: 15,
    cookTime: 12,
    totalTime: 27,
    difficulty: "easy",
    steps: [
      "Roll out pizza dough",
      "Spread tomato sauce evenly",
      "Add torn mozzarella",
      "Drizzle with olive oil",
      "Bake at 250°C for 12 minutes",
      "Top with fresh basil and serve"
    ],
    videoUrl: "https://www.youtube.com/watch?v=1-SJGQ2HLp8",
    tags: ["italian", "pizza"]
  },
  {
    id: 4,
    name: "Chicken Fried Rice",
    ingredients: [
      { name: "rice", quantity: "2 cups" },
      { name: "chicken", quantity: "200g" },
      { name: "eggs", quantity: "2" },
      { name: "soy sauce", quantity: "3 tbsp" },
      { name: "vegetables", quantity: "1 cup" },
      { name: "garlic", quantity: "3 cloves" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Cook rice and let it cool",
      "Dice chicken and vegetables",
      "Scramble eggs and set aside",
      "Stir-fry chicken until cooked",
      "Add vegetables and rice",
      "Mix in soy sauce and eggs, toss well"
    ],
    videoUrl: "https://www.youtube.com/watch?v=qH__o17xHls",
    tags: ["chinese", "rice", "chicken"]
  },
  {
    id: 5,
    name: "Chocolate Lava Cake",
    ingredients: [
      { name: "dark chocolate", quantity: "100g" },
      { name: "butter", quantity: "50g" },
      { name: "eggs", quantity: "2" },
      { name: "sugar", quantity: "50g" },
      { name: "flour", quantity: "30g" }
    ],
    prepTime: 10,
    cookTime: 12,
    totalTime: 22,
    difficulty: "medium",
    steps: [
      "Melt chocolate and butter together",
      "Whisk eggs and sugar until fluffy",
      "Fold in melted chocolate",
      "Add flour and mix gently",
      "Pour into greased ramekins",
      "Bake at 200°C for 12 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=DUZqEw0K74o",
    tags: ["dessert", "chocolate"]
  },
  {
    id: 6,
    name: "Caesar Salad",
    ingredients: [
      { name: "romaine lettuce", quantity: "1 head" },
      { name: "parmesan", quantity: "50g" },
      { name: "croutons", quantity: "1 cup" },
      { name: "caesar dressing", quantity: "100ml" },
      { name: "lemon", quantity: "1" }
    ],
    prepTime: 10,
    cookTime: 0,
    totalTime: 10,
    difficulty: "easy",
    steps: [
      "Wash and chop romaine lettuce",
      "Make caesar dressing or use store-bought",
      "Toss lettuce with dressing",
      "Add croutons and shaved parmesan",
      "Squeeze lemon juice over top",
      "Serve immediately"
    ],
    videoUrl: "https://www.youtube.com/watch?v=2zMSD2HTHBw",
    tags: ["salad", "continental"]
  },
  {
    id: 7,
    name: "Paneer Tikka",
    ingredients: [
      { name: "paneer", quantity: "300g" },
      { name: "yogurt", quantity: "100g" },
      { name: "bell peppers", quantity: "2" },
      { name: "onion", quantity: "1" },
      { name: "tikka masala", quantity: "2 tbsp" },
      { name: "lemon juice", quantity: "2 tbsp" }
    ],
    prepTime: 20,
    cookTime: 15,
    totalTime: 35,
    difficulty: "easy",
    steps: [
      "Cut paneer and vegetables into cubes",
      "Mix yogurt with tikka masala and lemon juice",
      "Marinate paneer and vegetables for 20 minutes",
      "Thread onto skewers",
      "Grill or bake at 200°C for 15 minutes",
      "Serve hot with mint chutney"
    ],
    videoUrl: "https://www.youtube.com/watch?v=y2w8PYUKVTM",
    tags: ["indian", "vegetarian"]
  },
  {
    id: 8,
    name: "Beef Tacos",
    ingredients: [
      { name: "ground beef", quantity: "500g" },
      { name: "taco shells", quantity: "8" },
      { name: "lettuce", quantity: "1 cup" },
      { name: "tomato", quantity: "2" },
      { name: "cheese", quantity: "100g" },
      { name: "taco seasoning", quantity: "2 tbsp" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Brown ground beef in a pan",
      "Add taco seasoning and water, simmer",
      "Warm taco shells",
      "Chop lettuce and tomatoes",
      "Fill shells with beef",
      "Top with lettuce, tomato, and cheese"
    ],
    videoUrl: "https://www.youtube.com/watch?v=xaXLHqz28WY",
    tags: ["mexican", "beef"]
  },
  {
    id: 9,
    name: "Pad Thai",
    ingredients: [
      { name: "rice noodles", quantity: "200g" },
      { name: "shrimp", quantity: "200g" },
      { name: "eggs", quantity: "2" },
      { name: "peanuts", quantity: "50g" },
      { name: "bean sprouts", quantity: "100g" },
      { name: "tamarind paste", quantity: "2 tbsp" },
      { name: "fish sauce", quantity: "2 tbsp" }
    ],
    prepTime: 15,
    cookTime: 10,
    totalTime: 25,
    difficulty: "medium",
    steps: [
      "Soak rice noodles in warm water",
      "Mix tamarind paste, fish sauce, and sugar",
      "Stir-fry shrimp until pink",
      "Push aside and scramble eggs",
      "Add drained noodles and sauce",
      "Toss with bean sprouts and top with peanuts"
    ],
    videoUrl: "https://www.youtube.com/watch?v=NRHOQZlY7pE",
    tags: ["thai", "noodles", "seafood"]
  },
  {
    id: 10,
    name: "Tiramisu",
    ingredients: [
      { name: "ladyfinger cookies", quantity: "200g" },
      { name: "mascarpone", quantity: "250g" },
      { name: "eggs", quantity: "3" },
      { name: "sugar", quantity: "75g" },
      { name: "espresso", quantity: "200ml" },
      { name: "cocoa powder", quantity: "2 tbsp" }
    ],
    prepTime: 30,
    cookTime: 0,
    totalTime: 30,
    difficulty: "medium",
    steps: [
      "Brew strong espresso and let cool",
      "Whisk egg yolks with sugar",
      "Fold in mascarpone cheese",
      "Dip ladyfingers in espresso",
      "Layer cookies and cream in dish",
      "Dust with cocoa powder and refrigerate 4 hours"
    ],
    videoUrl: "https://www.youtube.com/watch?v=7xcMxEkt7oU",
    tags: ["italian", "dessert"]
  },
  {
    id: 11,
    name: "Chicken Biryani",
    ingredients: [
      { name: "basmati rice", quantity: "2 cups" },
      { name: "chicken", quantity: "500g" },
      { name: "yogurt", quantity: "100g" },
      { name: "onion", quantity: "2" },
      { name: "biryani masala", quantity: "3 tbsp" },
      { name: "saffron", quantity: "1 pinch" },
      { name: "mint leaves", quantity: "1/4 cup" }
    ],
    prepTime: 30,
    cookTime: 45,
    totalTime: 75,
    difficulty: "hard",
    steps: [
      "Marinate chicken with yogurt and spices",
      "Parboil rice with whole spices",
      "Fry onions until golden brown",
      "Layer rice and chicken in pot",
      "Add saffron milk and fried onions",
      "Cook on dum for 30 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=TohV36Q75Co",
    tags: ["indian", "rice", "chicken"]
  },
  {
    id: 12,
    name: "Greek Moussaka",
    ingredients: [
      { name: "eggplant", quantity: "2" },
      { name: "ground lamb", quantity: "500g" },
      { name: "tomato", quantity: "3" },
      { name: "bechamel sauce", quantity: "500ml" },
      { name: "onion", quantity: "1" },
      { name: "cinnamon", quantity: "1 tsp" }
    ],
    prepTime: 30,
    cookTime: 60,
    totalTime: 90,
    difficulty: "hard",
    steps: [
      "Slice and salt eggplant, let drain",
      "Brown ground lamb with onions",
      "Add tomatoes and cinnamon, simmer",
      "Fry eggplant slices until golden",
      "Layer eggplant and meat in baking dish",
      "Top with bechamel and bake at 180°C for 45 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=Cq4Uz8BApUo",
    tags: ["greek", "continental"]
  },
  {
    id: 13,
    name: "Sushi Rolls",
    ingredients: [
      { name: "sushi rice", quantity: "2 cups" },
      { name: "nori sheets", quantity: "5" },
      { name: "salmon", quantity: "200g" },
      { name: "avocado", quantity: "1" },
      { name: "cucumber", quantity: "1" },
      { name: "rice vinegar", quantity: "3 tbsp" }
    ],
    prepTime: 30,
    cookTime: 20,
    totalTime: 50,
    difficulty: "hard",
    steps: [
      "Cook sushi rice and season with rice vinegar",
      "Place nori on bamboo mat",
      "Spread rice evenly leaving edge clear",
      "Add salmon, avocado, and cucumber strips",
      "Roll tightly using bamboo mat",
      "Slice into pieces and serve with soy sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=joweUxpHaqc",
    tags: ["japanese", "seafood"]
  },
  {
    id: 14,
    name: "Pancakes",
    ingredients: [
      { name: "flour", quantity: "200g" },
      { name: "milk", quantity: "250ml" },
      { name: "eggs", quantity: "2" },
      { name: "sugar", quantity: "2 tbsp" },
      { name: "baking powder", quantity: "2 tsp" },
      { name: "butter", quantity: "30g" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Mix flour, sugar, and baking powder",
      "Whisk eggs and milk together",
      "Combine wet and dry ingredients",
      "Melt butter and add to batter",
      "Pour batter onto hot griddle",
      "Flip when bubbles form, cook until golden"
    ],
    videoUrl: "https://www.youtube.com/watch?v=LWuuCndtJr0",
    tags: ["breakfast", "dessert"]
  },
  {
    id: 15,
    name: "Tom Yum Soup",
    ingredients: [
      { name: "shrimp", quantity: "300g" },
      { name: "lemongrass", quantity: "2 stalks" },
      { name: "galangal", quantity: "3 slices" },
      { name: "lime leaves", quantity: "4" },
      { name: "mushrooms", quantity: "100g" },
      { name: "fish sauce", quantity: "2 tbsp" },
      { name: "lime juice", quantity: "3 tbsp" }
    ],
    prepTime: 15,
    cookTime: 20,
    totalTime: 35,
    difficulty: "medium",
    steps: [
      "Boil water with lemongrass and galangal",
      "Add mushrooms and simmer",
      "Add shrimp and cook until pink",
      "Season with fish sauce and lime juice",
      "Add chili paste for heat",
      "Garnish with cilantro and serve hot"
    ],
    videoUrl: "https://www.youtube.com/watch?v=HAf3kOO6C0I",
    tags: ["thai", "soup", "seafood"]
  },
  {
    id: 16,
    name: "Beef Stroganoff",
    ingredients: [
      { name: "beef strips", quantity: "500g" },
      { name: "mushrooms", quantity: "250g" },
      { name: "onion", quantity: "1" },
      { name: "sour cream", quantity: "200ml" },
      { name: "beef broth", quantity: "200ml" },
      { name: "paprika", quantity: "1 tsp" }
    ],
    prepTime: 15,
    cookTime: 30,
    totalTime: 45,
    difficulty: "medium",
    steps: [
      "Sear beef strips until browned",
      "Sauté onions and mushrooms",
      "Add paprika and beef broth",
      "Return beef to pan and simmer",
      "Stir in sour cream",
      "Serve over egg noodles"
    ],
    videoUrl: "https://www.youtube.com/watch?v=u-SZnFlGBUE",
    tags: ["russian", "beef", "continental"]
  },
  {
    id: 17,
    name: "Falafel",
    ingredients: [
      { name: "chickpeas", quantity: "2 cups" },
      { name: "onion", quantity: "1" },
      { name: "garlic", quantity: "4 cloves" },
      { name: "parsley", quantity: "1 cup" },
      { name: "cumin", quantity: "2 tsp" },
      { name: "coriander", quantity: "1 tsp" }
    ],
    prepTime: 20,
    cookTime: 15,
    totalTime: 35,
    difficulty: "medium",
    steps: [
      "Soak chickpeas overnight",
      "Blend chickpeas with onion, garlic, herbs",
      "Add spices and mix well",
      "Form into small balls",
      "Deep fry until golden brown",
      "Serve in pita with tahini sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=ruONxu_1ukk",
    tags: ["middle eastern", "vegetarian"]
  },
  {
    id: 18,
    name: "Ramen",
    ingredients: [
      { name: "ramen noodles", quantity: "2 packs" },
      { name: "chicken broth", quantity: "1 liter" },
      { name: "pork belly", quantity: "200g" },
      { name: "eggs", quantity: "2" },
      { name: "green onions", quantity: "2" },
      { name: "soy sauce", quantity: "3 tbsp" },
      { name: "miso paste", quantity: "2 tbsp" }
    ],
    prepTime: 20,
    cookTime: 30,
    totalTime: 50,
    difficulty: "medium",
    steps: [
      "Simmer chicken broth with soy sauce and miso",
      "Slow cook pork belly until tender",
      "Soft boil eggs for 6 minutes",
      "Cook ramen noodles",
      "Assemble bowl with noodles and broth",
      "Top with sliced pork, egg, and green onions"
    ],
    videoUrl: "https://www.youtube.com/watch?v=1d_lLjUDVcE",
    tags: ["japanese", "noodles", "soup"]
  },
  {
    id: 19,
    name: "Guacamole",
    ingredients: [
      { name: "avocados", quantity: "3" },
      { name: "lime", quantity: "1" },
      { name: "tomato", quantity: "1" },
      { name: "onion", quantity: "1/2" },
      { name: "cilantro", quantity: "1/4 cup" },
      { name: "jalapeño", quantity: "1" }
    ],
    prepTime: 10,
    cookTime: 0,
    totalTime: 10,
    difficulty: "easy",
    steps: [
      "Mash avocados in a bowl",
      "Dice tomato, onion, and jalapeño",
      "Mix all ingredients together",
      "Squeeze lime juice over mixture",
      "Add chopped cilantro",
      "Season with salt and serve with chips"
    ],
    videoUrl: "https://www.youtube.com/watch?v=JNsKvZo6MDs",
    tags: ["mexican", "dip", "vegetarian"]
  },
  {
    id: 20,
    name: "Chocolate Chip Cookies",
    ingredients: [
      { name: "flour", quantity: "250g" },
      { name: "butter", quantity: "150g" },
      { name: "sugar", quantity: "100g" },
      { name: "brown sugar", quantity: "100g" },
      { name: "eggs", quantity: "2" },
      { name: "chocolate chips", quantity: "200g" }
    ],
    prepTime: 15,
    cookTime: 12,
    totalTime: 27,
    difficulty: "easy",
    steps: [
      "Cream butter and sugars together",
      "Beat in eggs one at a time",
      "Mix in flour and baking soda",
      "Fold in chocolate chips",
      "Drop spoonfuls onto baking sheet",
      "Bake at 180°C for 12 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=wyuec0PPz68",
    tags: ["dessert", "cookies"]
  },
  {
    id: 21,
    name: "Chicken Tikka Masala",
    ingredients: [
      { name: "chicken", quantity: "600g" },
      { name: "yogurt", quantity: "150g" },
      { name: "tomato sauce", quantity: "400ml" },
      { name: "cream", quantity: "150ml" },
      { name: "tikka masala", quantity: "3 tbsp" },
      { name: "garam masala", quantity: "1 tsp" }
    ],
    prepTime: 30,
    cookTime: 40,
    totalTime: 70,
    difficulty: "medium",
    steps: [
      "Marinate chicken in yogurt and tikka masala",
      "Grill chicken until charred",
      "Make sauce with tomatoes and spices",
      "Add cream and simmer",
      "Add grilled chicken to sauce",
      "Garnish with cilantro and serve with rice"
    ],
    videoUrl: "https://www.youtube.com/watch?v=xRzNpu0x08o",
    tags: ["indian", "curry", "chicken"]
  },
  {
    id: 22,
    name: "Lasagna",
    ingredients: [
      { name: "lasagna sheets", quantity: "12" },
      { name: "ground beef", quantity: "500g" },
      { name: "ricotta cheese", quantity: "250g" },
      { name: "mozzarella", quantity: "300g" },
      { name: "tomato sauce", quantity: "500ml" },
      { name: "parmesan", quantity: "50g" }
    ],
    prepTime: 30,
    cookTime: 45,
    totalTime: 75,
    difficulty: "medium",
    steps: [
      "Brown ground beef with onions and garlic",
      "Add tomato sauce and simmer",
      "Mix ricotta with egg and herbs",
      "Layer sauce, pasta, ricotta, mozzarella",
      "Repeat layers and top with parmesan",
      "Bake at 180°C for 45 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=9iLJ5u5UvuE",
    tags: ["italian", "pasta", "beef"]
  },
  {
    id: 23,
    name: "Spring Rolls",
    ingredients: [
      { name: "rice paper", quantity: "12 sheets" },
      { name: "shrimp", quantity: "200g" },
      { name: "rice noodles", quantity: "100g" },
      { name: "lettuce", quantity: "1 cup" },
      { name: "mint leaves", quantity: "1/2 cup" },
      { name: "carrots", quantity: "1" }
    ],
    prepTime: 30,
    cookTime: 5,
    totalTime: 35,
    difficulty: "medium",
    steps: [
      "Cook shrimp and rice noodles",
      "Julienne vegetables",
      "Soak rice paper in warm water",
      "Place ingredients on rice paper",
      "Roll tightly, folding in sides",
      "Serve with peanut dipping sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=hLqYzTUHVvg",
    tags: ["vietnamese", "seafood"]
  },
  {
    id: 24,
    name: "Chicken Soup",
    ingredients: [
      { name: "chicken", quantity: "500g" },
      { name: "carrots", quantity: "2" },
      { name: "celery", quantity: "2 stalks" },
      { name: "onion", quantity: "1" },
      { name: "chicken broth", quantity: "1.5 liters" },
      { name: "noodles", quantity: "100g" }
    ],
    prepTime: 15,
    cookTime: 45,
    totalTime: 60,
    difficulty: "easy",
    steps: [
      "Boil chicken in broth until cooked",
      "Remove chicken and shred",
      "Sauté vegetables in pot",
      "Add broth back and simmer",
      "Add noodles and cook",
      "Return chicken to pot and serve hot"
    ],
    videoUrl: "https://www.youtube.com/watch?v=gFiGOCVdKGo",
    tags: ["soup", "chicken", "continental"]
  },
  {
    id: 25,
    name: "Crème Brûlée",
    ingredients: [
      { name: "heavy cream", quantity: "500ml" },
      { name: "egg yolks", quantity: "6" },
      { name: "sugar", quantity: "100g" },
      { name: "vanilla extract", quantity: "2 tsp" },
      { name: "brown sugar", quantity: "50g" }
    ],
    prepTime: 20,
    cookTime: 40,
    totalTime: 60,
    difficulty: "hard",
    steps: [
      "Heat cream with vanilla",
      "Whisk egg yolks with sugar",
      "Temper eggs with hot cream",
      "Pour into ramekins",
      "Bake in water bath at 150°C for 40 minutes",
      "Chill, then top with sugar and torch"
    ],
    videoUrl: "https://www.youtube.com/watch?v=JQbZrSuHD0Y",
    tags: ["french", "dessert"]
  },
  {
    id: 26,
    name: "Pad See Ew",
    ingredients: [
      { name: "rice noodles", quantity: "300g" },
      { name: "chicken", quantity: "300g" },
      { name: "chinese broccoli", quantity: "200g" },
      { name: "soy sauce", quantity: "3 tbsp" },
      { name: "oyster sauce", quantity: "2 tbsp" },
      { name: "eggs", quantity: "2" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Soak rice noodles until soft",
      "Stir-fry chicken until cooked",
      "Push aside and scramble eggs",
      "Add noodles and sauces",
      "Add chinese broccoli",
      "Toss everything together on high heat"
    ],
    videoUrl: "https://www.youtube.com/watch?v=45RLr95s8U4",
    tags: ["thai", "noodles", "chicken"]
  },
  {
    id: 27,
    name: "Samosas",
    ingredients: [
      { name: "potatoes", quantity: "4" },
      { name: "peas", quantity: "1 cup" },
      { name: "pastry sheets", quantity: "10" },
      { name: "cumin", quantity: "1 tsp" },
      { name: "garam masala", quantity: "1 tsp" },
      { name: "ginger", quantity: "1 inch" }
    ],
    prepTime: 30,
    cookTime: 20,
    totalTime: 50,
    difficulty: "medium",
    steps: [
      "Boil and mash potatoes",
      "Sauté spices with peas",
      "Mix potatoes with spiced peas",
      "Cut pastry into triangles",
      "Fill and fold into cone shape",
      "Deep fry until golden brown"
    ],
    videoUrl: "https://www.youtube.com/watch?v=59TU5tDx_Ig",
    tags: ["indian", "snack", "vegetarian"]
  },
  {
    id: 28,
    name: "Beef Burgers",
    ingredients: [
      { name: "ground beef", quantity: "500g" },
      { name: "burger buns", quantity: "4" },
      { name: "cheese", quantity: "4 slices" },
      { name: "lettuce", quantity: "4 leaves" },
      { name: "tomato", quantity: "1" },
      { name: "onion", quantity: "1" }
    ],
    prepTime: 15,
    cookTime: 10,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Form beef into patties",
      "Season with salt and pepper",
      "Grill or pan-fry for 4 minutes per side",
      "Add cheese and let melt",
      "Toast burger buns",
      "Assemble with lettuce, tomato, onion"
    ],
    videoUrl: "https://www.youtube.com/watch?v=nbCgfiqq-5c",
    tags: ["american", "beef"]
  },
  {
    id: 29,
    name: "Mango Sticky Rice",
    ingredients: [
      { name: "sticky rice", quantity: "2 cups" },
      { name: "coconut milk", quantity: "400ml" },
      { name: "mango", quantity: "2" },
      { name: "sugar", quantity: "100g" },
      { name: "salt", quantity: "1/2 tsp" }
    ],
    prepTime: 10,
    cookTime: 30,
    totalTime: 40,
    difficulty: "easy",
    steps: [
      "Soak sticky rice for 2 hours",
      "Steam rice until cooked",
      "Heat coconut milk with sugar and salt",
      "Pour half over hot rice and mix",
      "Slice mango",
      "Serve rice with mango and remaining coconut sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=N2lBVRJDxRY",
    tags: ["thai", "dessert"]
  },
  {
    id: 30,
    name: "Chicken Alfredo",
    ingredients: [
      { name: "fettuccine", quantity: "300g" },
      { name: "chicken breast", quantity: "2" },
      { name: "heavy cream", quantity: "300ml" },
      { name: "parmesan", quantity: "100g" },
      { name: "garlic", quantity: "3 cloves" },
      { name: "butter", quantity: "50g" }
    ],
    prepTime: 10,
    cookTime: 20,
    totalTime: 30,
    difficulty: "easy",
    steps: [
      "Cook fettuccine according to package",
      "Season and grill chicken, slice",
      "Sauté garlic in butter",
      "Add cream and simmer",
      "Stir in parmesan until melted",
      "Toss pasta with sauce and top with chicken"
    ],
    videoUrl: "https://www.youtube.com/watch?v=l8jciPlEg8I",
    tags: ["italian", "pasta", "chicken"]
  },
  {
    id: 31,
    name: "Dosa",
    ingredients: [
      { name: "rice", quantity: "2 cups" },
      { name: "urad dal", quantity: "1 cup" },
      { name: "potatoes", quantity: "3" },
      { name: "onion", quantity: "1" },
      { name: "curry leaves", quantity: "10" },
      { name: "mustard seeds", quantity: "1 tsp" }
    ],
    prepTime: 480,
    cookTime: 20,
    totalTime: 500,
    difficulty: "medium",
    steps: [
      "Soak rice and dal overnight",
      "Grind to smooth batter and ferment",
      "Make potato filling with spices",
      "Heat griddle and spread thin dosa",
      "Cook until crispy",
      "Fill with potato masala and serve"
    ],
    videoUrl: "https://www.youtube.com/watch?v=52HqXVfb2NY",
    tags: ["indian", "breakfast", "vegetarian"]
  },
  {
    id: 32,
    name: "Beef Pho",
    ingredients: [
      { name: "rice noodles", quantity: "300g" },
      { name: "beef", quantity: "300g" },
      { name: "beef broth", quantity: "1.5 liters" },
      { name: "star anise", quantity: "3" },
      { name: "ginger", quantity: "2 inches" },
      { name: "fish sauce", quantity: "3 tbsp" },
      { name: "basil", quantity: "1 cup" }
    ],
    prepTime: 20,
    cookTime: 120,
    totalTime: 140,
    difficulty: "medium",
    steps: [
      "Char ginger and onions",
      "Simmer broth with spices for 2 hours",
      "Cook rice noodles",
      "Slice beef paper-thin",
      "Place noodles and raw beef in bowl",
      "Pour hot broth over and garnish with herbs"
    ],
    videoUrl: "https://www.youtube.com/watch?v=3lNEklFfbNU",
    tags: ["vietnamese", "soup", "beef"]
  },
  {
    id: 33,
    name: "Fish and Chips",
    ingredients: [
      { name: "cod", quantity: "4 fillets" },
      { name: "potatoes", quantity: "4 large" },
      { name: "flour", quantity: "200g" },
      { name: "beer", quantity: "250ml" },
      { name: "baking powder", quantity: "1 tsp" }
    ],
    prepTime: 20,
    cookTime: 20,
    totalTime: 40,
    difficulty: "medium",
    steps: [
      "Cut potatoes into chips and soak",
      "Mix flour, beer, and baking powder for batter",
      "Dry fish and coat in batter",
      "Deep fry chips until golden",
      "Deep fry battered fish until crispy",
      "Serve with tartar sauce and lemon"
    ],
    videoUrl: "https://www.youtube.com/watch?v=RmDUv8jkK8E",
    tags: ["british", "seafood"]
  },
  {
    id: 34,
    name: "Cheesecake",
    ingredients: [
      { name: "cream cheese", quantity: "600g" },
      { name: "digestive biscuits", quantity: "200g" },
      { name: "butter", quantity: "100g" },
      { name: "sugar", quantity: "150g" },
      { name: "eggs", quantity: "3" },
      { name: "sour cream", quantity: "200ml" }
    ],
    prepTime: 30,
    cookTime: 60,
    totalTime: 90,
    difficulty: "medium",
    steps: [
      "Crush biscuits and mix with melted butter",
      "Press into springform pan for crust",
      "Beat cream cheese with sugar",
      "Add eggs one at a time",
      "Pour over crust and bake at 160°C",
      "Cool completely and refrigerate overnight"
    ],
    videoUrl: "https://www.youtube.com/watch?v=tspdJ6hxqnc",
    tags: ["dessert", "american"]
  },
  {
    id: 35,
    name: "Chicken Satay",
    ingredients: [
      { name: "chicken thighs", quantity: "500g" },
      { name: "peanut butter", quantity: "100g" },
      { name: "coconut milk", quantity: "200ml" },
      { name: "curry powder", quantity: "2 tbsp" },
      { name: "soy sauce", quantity: "2 tbsp" },
      { name: "lime juice", quantity: "2 tbsp" }
    ],
    prepTime: 30,
    cookTime: 15,
    totalTime: 45,
    difficulty: "easy",
    steps: [
      "Cut chicken into strips",
      "Marinate with curry powder and soy sauce",
      "Thread onto skewers",
      "Grill until cooked through",
      "Make peanut sauce with coconut milk",
      "Serve skewers with peanut sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=0RgS5I6o0jE",
    tags: ["thai", "chicken"]
  },
  {
    id: 36,
    name: "Shakshuka",
    ingredients: [
      { name: "eggs", quantity: "6" },
      { name: "tomatoes", quantity: "5" },
      { name: "bell peppers", quantity: "2" },
      { name: "onion", quantity: "1" },
      { name: "cumin", quantity: "1 tsp" },
      { name: "paprika", quantity: "1 tsp" }
    ],
    prepTime: 10,
    cookTime: 25,
    totalTime: 35,
    difficulty: "easy",
    steps: [
      "Sauté onions and peppers",
      "Add tomatoes and spices",
      "Simmer until sauce thickens",
      "Make wells in sauce",
      "Crack eggs into wells",
      "Cover and cook until eggs set"
    ],
    videoUrl: "https://www.youtube.com/watch?v=ifWWRZSWS18",
    tags: ["middle eastern", "breakfast"]
  },
  {
    id: 37,
    name: "Peking Duck",
    ingredients: [
      { name: "duck", quantity: "1 whole" },
      { name: "maltose", quantity: "3 tbsp" },
      { name: "pancakes", quantity: "20" },
      { name: "hoisin sauce", quantity: "100ml" },
      { name: "cucumber", quantity: "1" },
      { name: "green onions", quantity: "4" }
    ],
    prepTime: 60,
    cookTime: 90,
    totalTime: 150,
    difficulty: "hard",
    steps: [
      "Blanch duck and air-dry for 2 hours",
      "Brush with maltose solution",
      "Roast at 180°C for 90 minutes",
      "Carve crispy skin separately",
      "Slice meat",
      "Serve with pancakes, sauce, and vegetables"
    ],
    videoUrl: "https://www.youtube.com/watch?v=WMfCXMAWHkU",
    tags: ["chinese", "duck"]
  },
  {
    id: 38,
    name: "Panna Cotta",
    ingredients: [
      { name: "heavy cream", quantity: "500ml" },
      { name: "sugar", quantity: "80g" },
      { name: "gelatin", quantity: "2 tsp" },
      { name: "vanilla extract", quantity: "1 tsp" },
      { name: "berries", quantity: "200g" }
    ],
    prepTime: 15,
    cookTime: 10,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Bloom gelatin in cold water",
      "Heat cream with sugar and vanilla",
      "Stir in gelatin until dissolved",
      "Pour into molds",
      "Refrigerate for 4 hours",
      "Unmold and serve with berry compote"
    ],
    videoUrl: "https://www.youtube.com/watch?v=aFNy8i9YgfM",
    tags: ["italian", "dessert"]
  },
  {
    id: 39,
    name: "Chicken Quesadilla",
    ingredients: [
      { name: "tortillas", quantity: "4" },
      { name: "chicken breast", quantity: "2" },
      { name: "cheese", quantity: "200g" },
      { name: "bell peppers", quantity: "1" },
      { name: "onion", quantity: "1" },
      { name: "taco seasoning", quantity: "2 tbsp" }
    ],
    prepTime: 15,
    cookTime: 15,
    totalTime: 30,
    difficulty: "easy",
    steps: [
      "Cook chicken with taco seasoning",
      "Sauté peppers and onions",
      "Shred chicken",
      "Layer tortilla with cheese, chicken, vegetables",
      "Top with another tortilla",
      "Pan-fry until golden and cheese melts"
    ],
    videoUrl: "https://www.youtube.com/watch?v=b5n4FUDjq2M",
    tags: ["mexican", "chicken"]
  },
  {
    id: 40,
    name: "Baklava",
    ingredients: [
      { name: "phyllo dough", quantity: "500g" },
      { name: "walnuts", quantity: "300g" },
      { name: "butter", quantity: "200g" },
      { name: "honey", quantity: "200ml" },
      { name: "sugar", quantity: "150g" },
      { name: "cinnamon", quantity: "1 tsp" }
    ],
    prepTime: 40,
    cookTime: 45,
    totalTime: 85,
    difficulty: "hard",
    steps: [
      "Chop walnuts and mix with cinnamon",
      "Layer phyllo sheets with melted butter",
      "Add nut mixture between layers",
      "Cut into diamonds before baking",
      "Bake at 175°C until golden",
      "Pour honey syrup over hot baklava"
    ],
    videoUrl: "https://www.youtube.com/watch?v=u0MfBBzfaP0",
    tags: ["middle eastern", "dessert"]
  },
  {
    id: 41,
    name: "Chole Bhature",
    ingredients: [
      { name: "chickpeas", quantity: "2 cups" },
      { name: "flour", quantity: "300g" },
      { name: "yogurt", quantity: "100g" },
      { name: "tomatoes", quantity: "3" },
      { name: "chole masala", quantity: "2 tbsp" },
      { name: "baking powder", quantity: "1 tsp" }
    ],
    prepTime: 30,
    cookTime: 40,
    totalTime: 70,
    difficulty: "medium",
    steps: [
      "Soak chickpeas overnight and boil",
      "Make curry with tomatoes and spices",
      "Knead dough with yogurt and rest",
      "Roll into circles",
      "Deep fry until puffed",
      "Serve hot bhature with chole"
    ],
    videoUrl: "https://www.youtube.com/watch?v=zIPdjqQ4ssU",
    tags: ["indian", "vegetarian"]
  },
  {
    id: 42,
    name: "Croque Monsieur",
    ingredients: [
      { name: "bread", quantity: "4 slices" },
      { name: "ham", quantity: "4 slices" },
      { name: "gruyere cheese", quantity: "150g" },
      { name: "butter", quantity: "30g" },
      { name: "flour", quantity: "20g" },
      { name: "milk", quantity: "200ml" }
    ],
    prepTime: 15,
    cookTime: 15,
    totalTime: 30,
    difficulty: "easy",
    steps: [
      "Make bechamel sauce with butter, flour, milk",
      "Butter bread slices",
      "Layer ham and cheese between bread",
      "Top with bechamel and more cheese",
      "Bake at 200°C until golden",
      "Serve hot"
    ],
    videoUrl: "https://www.youtube.com/watch?v=rWXMINqWYjw",
    tags: ["french", "sandwich"]
  },
  {
    id: 43,
    name: "Kung Pao Chicken",
    ingredients: [
      { name: "chicken", quantity: "500g" },
      { name: "peanuts", quantity: "100g" },
      { name: "dried chilies", quantity: "10" },
      { name: "soy sauce", quantity: "3 tbsp" },
      { name: "vinegar", quantity: "2 tbsp" },
      { name: "cornstarch", quantity: "1 tbsp" }
    ],
    prepTime: 20,
    cookTime: 15,
    totalTime: 35,
    difficulty: "medium",
    steps: [
      "Marinate chicken with soy sauce and cornstarch",
      "Stir-fry dried chilies until fragrant",
      "Add chicken and cook through",
      "Add sauce mixture",
      "Toss in roasted peanuts",
      "Serve hot with rice"
    ],
    videoUrl: "https://www.youtube.com/watch?v=Ug6gvJJfFkI",
    tags: ["chinese", "chicken", "spicy"]
  },
  {
    id: 44,
    name: "Egg Fried Rice",
    ingredients: [
      { name: "rice", quantity: "3 cups" },
      { name: "eggs", quantity: "3" },
      { name: "green onions", quantity: "3" },
      { name: "soy sauce", quantity: "2 tbsp" },
      { name: "sesame oil", quantity: "1 tbsp" },
      { name: "peas", quantity: "1/2 cup" }
    ],
    prepTime: 10,
    cookTime: 10,
    totalTime: 20,
    difficulty: "easy",
    steps: [
      "Use day-old cold rice",
      "Scramble eggs and set aside",
      "Stir-fry rice on high heat",
      "Add peas and soy sauce",
      "Mix in scrambled eggs",
      "Garnish with green onions and sesame oil"
    ],
    videoUrl: "https://www.youtube.com/watch?v=FrUfwpaNNIM",
    tags: ["chinese", "rice", "vegetarian"]
  },
  {
    id: 45,
    name: "Pulled Pork Sandwich",
    ingredients: [
      { name: "pork shoulder", quantity: "1.5kg" },
      { name: "bbq sauce", quantity: "300ml" },
      { name: "burger buns", quantity: "6" },
      { name: "coleslaw", quantity: "200g" },
      { name: "brown sugar", quantity: "50g" },
      { name: "paprika", quantity: "2 tbsp" }
    ],
    prepTime: 20,
    cookTime: 480,
    totalTime: 500,
    difficulty: "medium",
    steps: [
      "Rub pork with spices and brown sugar",
      "Slow cook at 120°C for 8 hours",
      "Shred meat with forks",
      "Mix with BBQ sauce",
      "Toast buns",
      "Serve with coleslaw on top"
    ],
    videoUrl: "https://www.youtube.com/watch?v=vtMyYKzHims",
    tags: ["american", "pork"]
  },
  {
    id: 46,
    name: "Lamb Curry",
    ingredients: [
      { name: "lamb", quantity: "600g" },
      { name: "onions", quantity: "2" },
      { name: "tomatoes", quantity: "3" },
      { name: "curry powder", quantity: "3 tbsp" },
      { name: "yogurt", quantity: "150g" },
      { name: "ginger garlic paste", quantity: "2 tbsp" }
    ],
    prepTime: 20,
    cookTime: 60,
    totalTime: 80,
    difficulty: "medium",
    steps: [
      "Brown lamb pieces in batches",
      "Sauté onions until golden",
      "Add ginger garlic paste and spices",
      "Add tomatoes and yogurt",
      "Return lamb and simmer for 45 minutes",
      "Garnish with cilantro"
    ],
    videoUrl: "https://www.youtube.com/watch?v=wPUjMamlBWU",
    tags: ["indian", "curry", "lamb"]
  },
  {
    id: 47,
    name: "Apple Pie",
    ingredients: [
      { name: "apples", quantity: "6" },
      { name: "pie crust", quantity: "2" },
      { name: "sugar", quantity: "150g" },
      { name: "cinnamon", quantity: "2 tsp" },
      { name: "butter", quantity: "30g" },
      { name: "lemon juice", quantity: "2 tbsp" }
    ],
    prepTime: 30,
    cookTime: 50,
    totalTime: 80,
    difficulty: "medium",
    steps: [
      "Peel and slice apples",
      "Mix with sugar, cinnamon, lemon juice",
      "Line pie dish with crust",
      "Fill with apple mixture and dot with butter",
      "Cover with top crust and seal edges",
      "Bake at 190°C for 50 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=KbyO8fcbrqQ",
    tags: ["american", "dessert"]
  },
  {
    id: 48,
    name: "Vegetable Stir Fry",
    ingredients: [
      { name: "broccoli", quantity: "200g" },
      { name: "bell peppers", quantity: "2" },
      { name: "carrots", quantity: "2" },
      { name: "soy sauce", quantity: "3 tbsp" },
      { name: "garlic", quantity: "4 cloves" },
      { name: "ginger", quantity: "1 inch" }
    ],
    prepTime: 15,
    cookTime: 10,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Cut all vegetables uniformly",
      "Heat wok until smoking",
      "Stir-fry garlic and ginger",
      "Add hardest vegetables first",
      "Add remaining vegetables",
      "Toss with soy sauce and serve"
    ],
    videoUrl: "https://www.youtube.com/watch?v=FhhkP0y_H0E",
    tags: ["chinese", "vegetarian"]
  },
  {
    id: 49,
    name: "French Onion Soup",
    ingredients: [
      { name: "onions", quantity: "6" },
      { name: "beef broth", quantity: "1.5 liters" },
      { name: "butter", quantity: "50g" },
      { name: "gruyere cheese", quantity: "200g" },
      { name: "baguette", quantity: "1" },
      { name: "white wine", quantity: "100ml" }
    ],
    prepTime: 20,
    cookTime: 60,
    totalTime: 80,
    difficulty: "medium",
    steps: [
      "Slice onions thinly",
      "Caramelize slowly in butter for 40 minutes",
      "Deglaze with white wine",
      "Add beef broth and simmer",
      "Toast baguette slices",
      "Top soup with bread and cheese, broil until golden"
    ],
    videoUrl: "https://www.youtube.com/watch?v=WJpe-ZZ8t0I",
    tags: ["french", "soup"]
  },
  {
    id: 50,
    name: "Chicken Enchiladas",
    ingredients: [
      { name: "tortillas", quantity: "8" },
      { name: "chicken breast", quantity: "3" },
      { name: "enchilada sauce", quantity: "400ml" },
      { name: "cheese", quantity: "300g" },
      { name: "onion", quantity: "1" },
      { name: "sour cream", quantity: "100ml" }
    ],
    prepTime: 25,
    cookTime: 30,
    totalTime: 55,
    difficulty: "easy",
    steps: [
      "Cook and shred chicken",
      "Mix chicken with cheese and onion",
      "Fill tortillas and roll",
      "Place in baking dish seam-side down",
      "Pour enchilada sauce over and top with cheese",
      "Bake at 180°C for 30 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=kUxawBZbE5A",
    tags: ["mexican", "chicken"]
  },
  {
    id: 51,
    name: "Risotto",
    ingredients: [
      { name: "arborio rice", quantity: "300g" },
      { name: "chicken broth", quantity: "1 liter" },
      { name: "parmesan", quantity: "100g" },
      { name: "white wine", quantity: "150ml" },
      { name: "onion", quantity: "1" },
      { name: "butter", quantity: "50g" }
    ],
    prepTime: 10,
    cookTime: 30,
    totalTime: 40,
    difficulty: "medium",
    steps: [
      "Sauté onion in butter until soft",
      "Add rice and toast for 2 minutes",
      "Add white wine and stir until absorbed",
      "Add broth one ladle at a time, stirring constantly",
      "Cook until rice is creamy and al dente",
      "Stir in butter and parmesan"
    ],
    videoUrl: "https://www.youtube.com/watch?v=URcRVuSPXPw",
    tags: ["italian", "rice"]
  },
  {
    id: 52,
    name: "Tempura",
    ingredients: [
      { name: "shrimp", quantity: "300g" },
      { name: "vegetables", quantity: "300g" },
      { name: "flour", quantity: "150g" },
      { name: "ice water", quantity: "200ml" },
      { name: "egg", quantity: "1" },
      { name: "soy sauce", quantity: "for dipping" }
    ],
    prepTime: 20,
    cookTime: 15,
    totalTime: 35,
    difficulty: "medium",
    steps: [
      "Prepare shrimp and slice vegetables",
      "Mix flour, egg, and ice water lightly (lumpy is ok)",
      "Heat oil to 180°C",
      "Dip ingredients in batter",
      "Fry until light golden",
      "Drain and serve immediately with dipping sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=xR6y7apMKuY",
    tags: ["japanese", "seafood"]
  },
  {
    id: 53,
    name: "Brownies",
    ingredients: [
      { name: "dark chocolate", quantity: "200g" },
      { name: "butter", quantity: "150g" },
      { name: "sugar", quantity: "250g" },
      { name: "eggs", quantity: "3" },
      { name: "flour", quantity: "100g" },
      { name: "cocoa powder", quantity: "30g" }
    ],
    prepTime: 15,
    cookTime: 25,
    totalTime: 40,
    difficulty: "easy",
    steps: [
      "Melt chocolate and butter together",
      "Whisk in sugar",
      "Add eggs one at a time",
      "Fold in flour and cocoa powder",
      "Pour into lined baking pan",
      "Bake at 180°C for 25 minutes"
    ],
    videoUrl: "https://www.youtube.com/watch?v=jOj5jKribF8",
    tags: ["dessert", "chocolate"]
  },
  {
    id: 54,
    name: "Pesto Pasta",
    ingredients: [
      { name: "pasta", quantity: "400g" },
      { name: "basil", quantity: "2 cups" },
      { name: "pine nuts", quantity: "50g" },
      { name: "parmesan", quantity: "50g" },
      { name: "garlic", quantity: "2 cloves" },
      { name: "olive oil", quantity: "100ml" }
    ],
    prepTime: 15,
    cookTime: 10,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Cook pasta in salted water",
      "Blend basil, pine nuts, garlic, parmesan",
      "Slowly add olive oil while blending",
      "Reserve pasta water",
      "Toss pasta with pesto",
      "Add pasta water to thin if needed"
    ],
    videoUrl: "https://www.youtube.com/watch?v=uGRyDjKhF8Y",
    tags: ["italian", "pasta", "vegetarian"]
  },
  {
    id: 55,
    name: "Moroccan Tagine",
    ingredients: [
      { name: "lamb", quantity: "600g" },
      { name: "chickpeas", quantity: "1 cup" },
      { name: "dried apricots", quantity: "100g" },
      { name: "onion", quantity: "1" },
      { name: "ras el hanout", quantity: "2 tbsp" },
      { name: "almonds", quantity: "50g" }
    ],
    prepTime: 20,
    cookTime: 120,
    totalTime: 140,
    difficulty: "medium",
    steps: [
      "Brown lamb pieces",
      "Sauté onions with ras el hanout",
      "Add lamb, chickpeas, apricots",
      "Add water and simmer covered for 2 hours",
      "Toast almonds",
      "Garnish with almonds and cilantro"
    ],
    videoUrl: "https://www.youtube.com/watch?v=RYbFHZO8aHk",
    tags: ["moroccan", "lamb"]
  },
  {
    id: 56,
    name: "Waffles",
    ingredients: [
      { name: "flour", quantity: "250g" },
      { name: "milk", quantity: "300ml" },
      { name: "eggs", quantity: "2" },
      { name: "sugar", quantity: "50g" },
      { name: "baking powder", quantity: "2 tsp" },
      { name: "butter", quantity: "50g" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Mix dry ingredients",
      "Whisk eggs and milk together",
      "Combine wet and dry ingredients",
      "Stir in melted butter",
      "Pour batter into hot waffle iron",
      "Cook until golden and crispy"
    ],
    videoUrl: "https://www.youtube.com/watch?v=Dwg6RjCH0kM",
    tags: ["breakfast", "dessert"]
  },
  {
    id: 57,
    name: "Gazpacho",
    ingredients: [
      { name: "tomatoes", quantity: "1kg" },
      { name: "cucumber", quantity: "1" },
      { name: "bell pepper", quantity: "1" },
      { name: "garlic", quantity: "2 cloves" },
      { name: "olive oil", quantity: "50ml" },
      { name: "red wine vinegar", quantity: "2 tbsp" }
    ],
    prepTime: 20,
    cookTime: 0,
    totalTime: 20,
    difficulty: "easy",
    steps: [
      "Roughly chop all vegetables",
      "Blend tomatoes, cucumber, pepper, garlic",
      "Add olive oil and vinegar",
      "Season with salt",
      "Chill for at least 2 hours",
      "Serve cold with diced vegetables on top"
    ],
    videoUrl: "https://www.youtube.com/watch?v=f2TvP7nqPcU",
    tags: ["spanish", "soup", "vegetarian"]
  },
  {
    id: 58,
    name: "Chicken Parmesan",
    ingredients: [
      { name: "chicken breast", quantity: "4" },
      { name: "breadcrumbs", quantity: "200g" },
      { name: "parmesan", quantity: "100g" },
      { name: "mozzarella", quantity: "200g" },
      { name: "tomato sauce", quantity: "400ml" },
      { name: "eggs", quantity: "2" }
    ],
    prepTime: 20,
    cookTime: 30,
    totalTime: 50,
    difficulty: "medium",
    steps: [
      "Pound chicken breasts flat",
      "Dredge in flour, egg, then breadcrumbs mixed with parmesan",
      "Fry until golden brown",
      "Place in baking dish",
      "Top with tomato sauce and mozzarella",
      "Bake at 190°C until cheese melts"
    ],
    videoUrl: "https://www.youtube.com/watch?v=AlKPPJ2tJNQ",
    tags: ["italian", "chicken"]
  },
  {
    id: 59,
    name: "Dim Sum Dumplings",
    ingredients: [
      { name: "dumpling wrappers", quantity: "30" },
      { name: "ground pork", quantity: "300g" },
      { name: "shrimp", quantity: "200g" },
      { name: "cabbage", quantity: "1 cup" },
      { name: "soy sauce", quantity: "2 tbsp" },
      { name: "ginger", quantity: "1 inch" }
    ],
    prepTime: 40,
    cookTime: 15,
    totalTime: 55,
    difficulty: "hard",
    steps: [
      "Mix pork, chopped shrimp, cabbage, seasonings",
      "Place filling in center of wrapper",
      "Fold and pleat edges to seal",
      "Steam in bamboo steamer for 12 minutes",
      "Make dipping sauce with soy sauce and vinegar",
      "Serve hot with dipping sauce"
    ],
    videoUrl: "https://www.youtube.com/watch?v=SxMELj2V8TI",
    tags: ["chinese", "dim sum"]
  },
  {
    id: 60,
    name: "Carrot Cake",
    ingredients: [
      { name: "carrots", quantity: "300g" },
      { name: "flour", quantity: "250g" },
      { name: "sugar", quantity: "200g" },
      { name: "eggs", quantity: "3" },
      { name: "cream cheese", quantity: "200g" },
      { name: "walnuts", quantity: "100g" },
      { name: "cinnamon", quantity: "2 tsp" }
    ],
    prepTime: 25,
    cookTime: 45,
    totalTime: 70,
    difficulty: "medium",
    steps: [
      "Grate carrots finely",
      "Mix dry ingredients with cinnamon",
      "Beat eggs and sugar, add oil",
      "Fold in carrots and walnuts",
      "Bake at 175°C for 45 minutes",
      "Frost with cream cheese icing when cool"
    ],
    videoUrl: "https://www.youtube.com/watch?v=lXSqG62L5ag",
    tags: ["dessert", "cake"]
  },
  {
    id: 61,
    name: "Veggie Omelette",
    ingredients: [
      { name: "eggs", quantity: "3" },
      { name: "bell peppers", quantity: "1/2 cup" },
      { name: "onion", quantity: "1/4 cup" },
      { name: "spinach", quantity: "1 cup" },
      { name: "cheese", quantity: "50g" }
    ],
    prepTime: 10,
    cookTime: 8,
    totalTime: 18,
    difficulty: "easy",
    steps: [
      "Whisk eggs with salt and pepper",
      "Sauté vegetables until soft",
      "Pour eggs into pan and cook",
      "Add cheese and fold omelette"
    ],
    videoUrl: "https://www.youtube.com/watch?v=3AAdKl1UYZs",
    tags: ["breakfast", "vegetarian"]
  },
  {
    id: 62,
    name: "Grilled Salmon Bowl",
    ingredients: [
      { name: "salmon", quantity: "2 fillets" },
      { name: "rice", quantity: "2 cups" },
      { name: "broccoli", quantity: "200g" },
      { name: "soy sauce", quantity: "2 tbsp" },
      { name: "sesame oil", quantity: "1 tbsp" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Steam rice and broccoli",
      "Grill salmon until flaky",
      "Drizzle with soy and sesame",
      "Assemble bowl"
    ],
    videoUrl: "https://www.youtube.com/watch?v=JQbZrSuHD0Y",
    tags: ["seafood", "bowl"]
  },
  {
    id: 63,
    name: "Quinoa Salad",
    ingredients: [
      { name: "quinoa", quantity: "1 cup" },
      { name: "cucumber", quantity: "1" },
      { name: "tomato", quantity: "2" },
      { name: "feta", quantity: "100g" },
      { name: "olive oil", quantity: "2 tbsp" },
      { name: "lemon", quantity: "1" }
    ],
    prepTime: 10,
    cookTime: 15,
    totalTime: 25,
    difficulty: "easy",
    steps: [
      "Cook quinoa and cool",
      "Chop vegetables",
      "Toss with olive oil and lemon",
      "Crumble feta on top"
    ],
    videoUrl: "https://www.youtube.com/watch?v=FhhkP0y_H0E",
    tags: ["salad", "vegetarian"]
  }
];
