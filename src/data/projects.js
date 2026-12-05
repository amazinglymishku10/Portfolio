import { profile } from './profile';

export const projects = [
  {
    id: 'mycal',
    title: 'MyCal — Personalized Calorie & Nutrition Tracking System',
    badge: 'MVP Prototype · SDG 3 Aligned',
    overview:
      'Full-stack HealthTech web app that calculates personalized daily calorie and macronutrient targets (using the Mifflin-St Jeor equation) and filters food recommendations via a conservative rule-based allergy-exclusion engine.',
    highlights: [
      '10-step guided onboarding (sign-up, biometrics, activity level, diet preference, allergy selection, goal selection, calorie calculation, dashboard, daily tracking)',
      'Automatic exclusion of unsafe foods based on user allergies',
      'Aligned with UN SDG 3 (Good Health & Well-Being) plus SDG 2, 4, 9, and 12',
    ],
    architecture: {
      uiLayer: 'React + Vite responsive onboarding & nutrition dashboard',
      apiLayer: 'Node.js + Express.js RESTful API & session auth',
      dataLayer: 'MongoDB (USER, PROFILE, ALLERGY, NUTRITION_TARGET, FOOD_LOG, FOOD_ITEM)',
      recommendationEngine: 'Rule-based filter by diet preference, allergens & fitness goals',
    },
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    githubUrl: profile.contact.github,
  },
  {
    id: 'disaster-drone',
    title: 'Low-Cost Disaster Management Drone',
    badge: 'Tied 3rd Prize · Innovative Drone Challenge',
    overview:
      'Functional emergency-response drone prototype designed and built in Class 12 using locally sourced, low-cost materials including PVC plastic pipes for affordable aerial reconnaissance in disaster zones.',
    highlights: [
      'Won Tied 3rd Prize at the Innovative Drone Challenge hosted by Sri Sairam Engineering College',
      'Fabricated from accessible, budget-friendly local hardware for rapid assembly',
      'Demonstrated stable flight performance and practical disaster-scouting utility',
    ],
    architecture: {
      airframe: 'Custom lightweight quad-frame built from repurposed PVC plastic pipes',
      propulsion: 'Brushless DC (BLDC) motors + ESCs + balanced propellers',
      avionics: 'Flight controller stabilization & wireless RC receiver module',
      missionProfile: 'Rapid search-and-rescue scouting in hard-to-reach disaster zones',
    },
    tech: ['PVC Airframe', 'BLDC Motors', 'Flight Controller', 'Aerodynamics', 'Hardware Prototyping'],
    githubUrl: profile.contact.github,
  },
];
