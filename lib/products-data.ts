export interface Product {
  id: number
  name: string
  price: string
  image: string
  benefits: string[]
  category: string
  recommendedFor: string[] // exercise types
  decathlonUrl: string
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Bande de Résistance Super Band - Orange",
    price: "22,90€",
    image: "/bande-resistance-orange-decathlon.jpg",
    benefits: ["Légère et portable", "Idéale pour débutants", "Renforce progressivement"],
    category: "Résistance",
    recommendedFor: ["pushup", "squat"],
    decathlonUrl:
      "https://www.decathlon.fr/p/mp/blackroll/bande-de-resistance-super-band-orange-leger/_/R-p-705cef22-cd68-4617-9396-c31d741fb993",
  },
  {
    id: 2,
    name: "Paire d'Haltères Fitness 2x2 kg",
    price: "14,99€",
    image: "/halteres-2kg-fonte-recycl-e.jpg",
    benefits: ["Fonte 80% recyclée", "Ergonomiques", "Parfaits pour débuter"],
    category: "Force",
    recommendedFor: ["pushup", "squat"],
    decathlonUrl: "https://www.decathlon.fr/p/paire-d-halteres-fitness-2-2-kg-fonte-a-80-recyclee-bleu/_/R-p-130388",
  },
  {
    id: 3,
    name: "Paire d'Haltères Fitness 2x5 kg",
    price: "29,99€",
    image: "/halteres-5kg-fonte-noire.jpg",
    benefits: ["Fonte de qualité", "Plus de résistance", "Pour progresser"],
    category: "Force",
    recommendedFor: ["pushup", "squat"],
    decathlonUrl: "https://www.decathlon.fr/p/paire-d-halteres-fitness-2-5-kg-fonte-a-80-recyclee-noir/_/R-p-130443",
  },
  {
    id: 4,
    name: "Barres de Pompes CORENGTH 500",
    price: "6,99€",
    image: "/barre-pompes-corength-500.jpg",
    benefits: ["Réduction du stress articulaire", "Prise ergonomique", "Très abordable"],
    category: "Pompes",
    recommendedFor: ["pushup"],
    decathlonUrl: "https://www.decathlon.fr/vc/push-up-musculation",
  },
  {
    id: 5,
    name: "Rouleau de Massage EPP 14,99€",
    price: "14,99€",
    image: "/rouleau-massage-epp-foam-roller.jpg",
    benefits: ["Récupération musculaire", "Améliore la flexibilité", "Matériau EPP résistant"],
    category: "Récupération",
    recommendedFor: ["squat", "pushup", "yoga"],
    decathlonUrl: "https://www.decathlon.fr/vc/rouleau-de-massage-pas-cher",
  },
  {
    id: 6,
    name: "Tapis de Yoga Premium",
    price: "24,99€",
    image: "/tapis-yoga-decathlon-premium.jpg",
    benefits: ["Antidérapant", "Épaisseur confortable", "Facile à transporter"],
    category: "Yoga",
    recommendedFor: ["yoga"],
    decathlonUrl: "https://www.decathlon.fr/vc/tapis-yoga",
  },
]

export function getProductsByExercise(exerciseId: string): Product[] {
  return PRODUCTS.filter((p) => p.recommendedFor.includes(exerciseId))
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}
