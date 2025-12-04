"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LevelShowcase() {
  const levels = [
    {
      number: "1",
      title: "Profilage Sportif",
      description: "QCM pour établir votre profil",
      details: "Questionnaire personnalisé pour identifier votre niveau, vos sports pratiqués et vos objectifs",
    },
    {
      number: "2",
      title: "Instructions Textuelles",
      description: "Conseils précis et détaillés",
      details: "Instructions étape par étape adaptées à votre profil pour exécuter correctement chaque mouvement",
    },
    {
      number: "3",
      title: "Visualisations",
      description: "Images et schémas clairs",
      details: "Illustrations visuelles pour mieux comprendre la posture idéale et les corrections à apporter",
    },
    {
      number: "4",
      title: "Produits Decathlon",
      description: "Équipement recommandé",
      details: "Sélection de produits directement liés à votre pratique sportive pour progresser efficacement",
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Les 4 Niveaux de Réalisation</h2>
            <p className="text-lg text-muted-foreground text-balance">
              Progressez à travers nos différents niveaux pour atteindre la maîtrise
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {levels.map((level, idx) => (
              <Card
                key={idx}
                className="border-2 border-border hover:border-primary/50 transition-colors group hover:shadow-lg"
              >
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center font-bold text-lg mb-3 group-hover:scale-110 transition-transform">
                    {level.number}
                  </div>
                  <CardTitle className="text-xl text-foreground">{level.title}</CardTitle>
                  <CardDescription className="text-primary font-medium">{level.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground text-pretty">{level.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-xl bg-accent/10 border border-accent/30">
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-foreground mb-4">🎯 Système de Progression</h3>
              <p className="text-foreground mb-6">
                Gagnez des points à chaque niveau complété. Débloquez des contenus exclusifs et progressez vers la
                maîtrise totale de votre santé posturale. Plus vous vous entraînez, plus vous avancez !
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">100</div>
                  <div className="text-sm text-muted-foreground">Points par quiz</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">50</div>
                  <div className="text-sm text-muted-foreground">Points par exercice</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">∞</div>
                  <div className="text-sm text-muted-foreground">Progression illimitée</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
