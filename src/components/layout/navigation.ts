export const paths = {
  home: '/',
  food: '/healthy-food',
  recipes: '/recipes',
  planner: '/meal-planner',
  guide: '/nutrition-guide',
  drinks: '/healthy-drinks',
  fitness: '/fitness',
  plans: '/fitness/plans',
  about: '/about-us',
  contact: '/contact',
}

export const navGroups = [
  {
    label: 'Food & Nutrition',
    menu: 'left-0 w-56',
    items: [
      { label: 'Healthy Food', to: paths.food },
      { label: 'Healthy Recipes', to: paths.recipes },
      { label: 'Meal Planner', to: paths.planner },
      { label: 'Nutrition Guide', to: paths.guide },
      { label: 'Healthy Drinks', to: paths.drinks },
    ],
  },
  {
    label: 'Fitness',
    menu: 'left-0 w-52',
    items: [
      { label: 'Fitness & Exercises', to: paths.fitness },
      { label: 'Workout Plans', to: paths.plans },
    ],
  },
  {
    label: 'About & Support',
    menu: 'right-0 w-48',
    items: [
      { label: 'About Us', to: paths.about },
      { label: 'Contact Us', to: paths.contact },
    ],
  },
]
