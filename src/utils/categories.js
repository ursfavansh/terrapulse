/** Slider categories and their questions */
export const CATEGORIES = [
  {
    id: 'transport',
    label: 'Transport',
    icon: '🚗',
    color: '#E8622A',
    description: 'Car travel, flights, and commuting',
    questions: [
      {
        id: 'car_km',
        label: 'Km driven by car per week',
        unit: 'km',
        min: 0, max: 1000, step: 10, default: 150,
        hint: 'Include all personal car trips',
      },
      {
        id: 'flights',
        label: 'Flights taken per year',
        unit: 'flights',
        min: 0, max: 30, step: 1, default: 2,
        hint: 'Count each leg of a return trip as 1',
      },
    ],
  },
  {
    id: 'food',
    label: 'Food',
    icon: '🥩',
    color: '#82C341',
    description: 'Meat consumption and food sourcing',
    questions: [
      {
        id: 'meat_days',
        label: 'Days per week with meat',
        unit: 'days',
        min: 0, max: 7, step: 1, default: 4,
        hint: 'Any meal containing beef, pork, chicken, fish, etc.',
      },
      {
        id: 'local_food',
        label: 'Locally sourced food',
        unit: '%',
        min: 0, max: 100, step: 5, default: 30,
        hint: 'Bought from farmers markets, local shops, or grown at home',
      },
    ],
  },
  {
    id: 'home',
    label: 'Home',
    icon: '🏠',
    color: '#4A7C59',
    description: 'Electricity and heating',
    questions: [
      {
        id: 'electricity_kwh',
        label: 'Electricity per month',
        unit: 'kWh',
        min: 0, max: 1000, step: 10, default: 300,
        hint: 'Check your latest energy bill',
      },
      {
        id: 'renewable',
        label: 'From renewable sources',
        unit: '%',
        min: 0, max: 100, step: 5, default: 10,
        hint: 'Solar panels, green tariff, etc.',
      },
    ],
  },
  {
    id: 'shopping',
    label: 'Shopping',
    icon: '🛍️',
    color: '#D4ECC8',
    description: 'Clothing and electronics purchases',
    questions: [
      {
        id: 'new_clothes',
        label: 'New clothing items per month',
        unit: 'items',
        min: 0, max: 20, step: 1, default: 3,
        hint: 'Fast-fashion items carry a higher footprint',
      },
      {
        id: 'electronics',
        label: 'New electronics per year',
        unit: 'items',
        min: 0, max: 10, step: 1, default: 2,
        hint: 'Phones, laptops, tablets, etc.',
      },
    ],
  },
];

/** Suggested AI questions shown before chat starts */
export const SUGGESTED_QUESTIONS = [
  "What's my biggest impact area?",
  "How do I compare to others globally?",
  "Give me one easy win for this week",
  "How can I reduce my food footprint?",
];
