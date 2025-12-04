export interface Exercise {
  id: string
  name: string
  image: string
  category: string
  difficulty: "Débutant" | "Intermédiaire" | "Avancé"
  duration: number // minutes
  instructions: string[]
  warnings: string[]
  benefits: string[]
  recommendedFor: string[] // profile levels
}

export const EXERCISES: Record<string, Exercise> = {
  squat: {
    id: "squat",
    name: "Squat Parfait",
    image: "/squat-demonstration.png",
    category: "Jambes",
    difficulty: "Débutant",
    duration: 15,
    instructions: [
      "Pieds écartés à la largeur des épaules",
      "Regard droit devant, dos bien droit",
      "Fléchissez les genoux comme pour s'asseoir",
      "Gardez les genoux alignés avec les pieds",
      "Descendez jusqu'à 90 degrés",
      "Remontez en poussant par les talons",
    ],
    warnings: [
      "Évitez les genoux qui rentrent vers l'intérieur",
      "Ne pas se pencher trop en avant",
      "Gardez le poids sur les talons",
    ],
    benefits: ["Renforce les jambes", "Améliore la posture", "Augmente l'équilibre"],
    recommendedFor: ["Débutant", "Intermédiaire", "Avancé"],
  },
  pushup: {
    id: "pushup",
    name: "Pompe Correcte",
    image: "/push-up-exercise-demonstration.jpg",
    category: "Haut du corps",
    difficulty: "Intermédiaire",
    duration: 20,
    instructions: [
      "Position allongée, mains sous les épaules",
      "Corps en ligne droite de la tête aux pieds",
      "Inspirez en descendant",
      "Les coudes suivent le corps (pas écartés)",
      "Poitrine frôle presque le sol",
      "Expirez en remontant",
    ],
    warnings: [
      "Évitez les hanches qui s'affaissent",
      "Ne pas écarter les coudes à 90°",
      "Gardez la tête alignée avec le corps",
    ],
    benefits: ["Renforce la poitrine", "Travaille les triceps", "Améliore la stabilité"],
    recommendedFor: ["Intermédiaire", "Avancé"],
  },
  yoga: {
    id: "yoga",
    name: "Position du Lotus",
    image: "/yoga-lotus-pose-meditation.jpg",
    category: "Flexibilité",
    difficulty: "Débutant",
    duration: 25,
    instructions: [
      "Asseyez-vous sur le sol, jambes allongées",
      "Pliez la jambe droite et placez le pied sur la cuisse gauche",
      "Pliez la jambe gauche et placez le pied sur la cuisse droite",
      "Redressez votre dos naturellement",
      "Posez les mains sur les genoux",
      "Respirez profondément",
    ],
    warnings: [
      "Ne forcez pas si vous avez une raideur",
      "Maintenez une respiration régulière",
      "Commencez par la position demi-lotus",
    ],
    benefits: ["Augmente la flexibilité", "Réduit le stress", "Améliore la concentration"],
    recommendedFor: ["Débutant", "Intermédiaire", "Avancé"],
  },
}

export function getExercisesByDifficulty(difficulty: string): Exercise[] {
  return Object.values(EXERCISES).filter((ex) => ex.difficulty === difficulty)
}

export function getExercisesByCategory(category: string): Exercise[] {
  return Object.values(EXERCISES).filter((ex) => ex.category === category)
}

export function getRecommendedExercises(profileLevel: string): Exercise[] {
  return Object.values(EXERCISES).filter((ex) => ex.recommendedFor.includes(profileLevel))
}
