
export const timeline = [
  ['05:00','Wake + Metrics','Weight, HRV, resting HR, 750ml water + electrolytes'],
  ['05:10','Breathwork + Visualisation','10 min breathing, session intent, UTMB Hajar identity'],
  ['05:20','Pre-Training Breakfast','Performance overnight oats'],
  ['06:15','Main Training','Aerobic base + heat / planned session'],
  ['07:30','Recovery Shake','30g whey + banana'],
  ['09:00','Breakfast 2','Greek yogurt, granola and berries'],
  ['12:30','Lunch','Protein + large carb base + vegetables'],
  ['15:30','Afternoon Snack','Planned snack to prevent evening hunger'],
  ['17:30','PM Session','Strength, recovery or mobility'],
  ['19:00','Dinner','High-quality protein + carbs'],
  ['20:30','Evening Snack','Greek yogurt / cottage cheese + fruit'],
  ['21:00','Sleep Routine','Journal, sleep breathing, lights out']
];

export const week = [
  {day:'Mon 6', sessions:['06:15 Aerobic Base + Heat Finish','17:30 Lower Body Strength'], type:'Medium'},
  {day:'Tue 7', sessions:['06:00 ME Treadmill Reps','17:30 Recovery Run','18:15 Core + Mobility'], type:'Double'},
  {day:'Wed 8', sessions:['06:00 Recovery Hike/Run','17:30 Stability + Core','18:10 Sauna'], type:'Easy'},
  {day:'Thu 9', sessions:['06:00 Aerobic Foundation','17:30 Upper Body + Core','18:05 Optional Sauna'], type:'Medium'},
  {day:'Fri 10', sessions:['06:00 Easy Run','17:30 Mountain Strength','18:30 Sauna'], type:'Double'},
  {day:'Sat 11', sessions:['06:00 Long Mountain Simulation','17:30 Recovery Walk','18:15 Foot + Calf'], type:'Long'},
  {day:'Sun 12', sessions:['06:00 Fatigue Hike/Run','17:30 Recovery Bike/Swim'], type:'Medium'}
];

export const nutritionTemplates = [
  {name:'Recovery Day', emoji:'🟢', kcal:'2,800–3,000', carbs:'250–300g', protein:'170–190g', fat:'90–100g'},
  {name:'Easy Aerobic', emoji:'🔵', kcal:'3,200–3,500', carbs:'350–450g', protein:'170–190g', fat:'85–95g'},
  {name:'Medium Training', emoji:'🟡', kcal:'3,700–4,000', carbs:'450–550g', protein:'170–190g', fat:'80–90g'},
  {name:'Double Session', emoji:'🟠', kcal:'4,100–4,500', carbs:'550–650g', protein:'175–195g', fat:'80–90g'},
  {name:'Long Mountain', emoji:'🔴', kcal:'4,500–5,000+', carbs:'650–800g', protein:'180–200g', fat:'80–90g'},
  {name:'Race Day', emoji:'⚫', kcal:'Fuel to demand', carbs:'100–120g/hr', protein:'Do not restrict', fat:'Low-moderate'}
];

export const mealOptions = {
  breakfast: [
    ['⭐ Performance Overnight Oats','100g oats, 250ml milk, 150g Greek yogurt, 30g whey, banana, 20g honey, 15g chia, berries. ~800 kcal, ~100g carbs, ~55g protein.'],
    ['🥯 Bagel + Eggs','Bagel, 2–3 eggs, fruit and coffee. Good for easy or medium days.'],
    ['🥣 Protein Porridge','Oats cooked with milk, whey stirred in, banana and honey.'],
    ['🥞 Protein Pancakes','Oats, eggs, banana and whey. Good when you want something more satisfying.']
  ],
  lunch: [
    ['🍚 Chicken Rice Bowl','200g chicken, 250–350g cooked rice, vegetables and olive oil. Increase rice on hard days.'],
    ['🌯 Burrito Bowl','Rice, lean beef/chicken, beans, salsa, avocado and Greek yogurt.'],
    ['🍝 Chicken Pasta','Chicken, pasta, tomato sauce and vegetables. Great for medium and double days.'],
    ['🐟 Salmon + Potatoes','Salmon, potatoes, vegetables and olive oil. Excellent recovery option.']
  ],
  dinner: [
    ['🐟 Salmon + Sweet Potato','Salmon, sweet potato, green vegetables and olive oil.'],
    ['🥩 Steak + Rice/Potatoes','Good iron, protein and carbs. Keep fats moderate on long-day evenings.'],
    ['🍗 Chicken Curry + Rice','Easy to batch prep. Scale rice based on training demand.'],
    ['🍝 Bolognese','Lean mince, pasta and vegetables. Great pre-long-run dinner.']
  ]
};
