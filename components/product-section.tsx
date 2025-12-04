"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useUserProfile } from "@/hooks/use-user-profile"
import { getProductsByExercise, PRODUCTS } from "@/lib/products-data"
import { useState } from "react"

interface ProductSectionProps {
  selectedExerciseId?: string
  setCurrentPage: (page: string) => void
}

export function ProductSection({ selectedExerciseId, setCurrentPage }: ProductSectionProps) {
  const { profile } = useUserProfile()
  const [openingLink, setOpeningLink] = useState<number | null>(null)

  const displayedProducts = selectedExerciseId ? getProductsByExercise(selectedExerciseId) : PRODUCTS

  const handleProductClick = (product: any) => {
    setOpeningLink(product.id)
    setTimeout(() => {
      window.open(product.decathlonUrl, "_blank", "noopener,noreferrer")
      setOpeningLink(null)
    }, 200)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-balance">Équipements Recommandés Decathlon</h1>
        <p className="text-center text-muted-foreground mb-12 text-pretty">
          {profile
            ? `Sélection adaptée à votre profil (${profile.level})`
            : "Matériel de qualité pour progresser en toute sécurité"}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden border-2 border-border hover:border-secondary/50 transition-all duration-300"
            >
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-48 object-cover bg-muted"
              />
              <CardContent className="pt-6 space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{product.name}</h3>
                  <p className="text-2xl font-bold text-primary mt-2">{product.price}</p>
                  <p className="text-xs text-muted-foreground mt-1">Sur Decathlon</p>
                </div>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-foreground">
                      <span className="text-accent font-bold">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground transition-all"
                  onClick={() => handleProductClick(product)}
                  disabled={openingLink === product.id}
                >
                  {openingLink === product.id ? "Ouverture..." : "Voir sur Decathlon"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex gap-4 justify-center flex-wrap">
          <Button onClick={() => setCurrentPage("home")} variant="outline">
            Retour à l'accueil
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => setCurrentPage("exercise")}
          >
            Voir les Exercices
          </Button>
        </div>
      </div>
    </div>
  )
}
