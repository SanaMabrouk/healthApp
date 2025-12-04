"use client"

import { Button } from "@/components/ui/button"

interface HeroSectionProps {
  onGetStarted: () => void
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative w-full py-20 md:py-32 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 inline-block">
            <span className="inline-block px-4 py-2 rounded-full bg-accent/20 text-accent border border-accent/40 text-sm font-medium">
              🎯 Devenez le CTO de Votre Santé Posturale
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance leading-tight">
            Maîtrisez les
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              {" "}
              mouvements sportifs{" "}
            </span>
            avec confiance
          </h1>

          <p className="text-xl text-muted-foreground mb-12 text-balance max-w-2xl mx-auto">
            Évitez les blessures grâce à nos instructions personnalisées, visualisations détaillées et conseils
            d'experts adaptés à votre profil
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg h-12 px-8"
            >
              Commencer le Quiz
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg h-12 px-8 border-2 hover:bg-secondary/10 bg-transparent"
            >
              En savoir plus
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { icon: "✓", label: "Instructions Personnalisées" },
              { icon: "📊", label: "Visualisations Détaillées" },
              { icon: "🛍️", label: "Produits Recommandés" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="font-medium text-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
