"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useUserProfile } from "@/hooks/use-user-profile"
import { useProgress } from "@/hooks/use-progress"
import { EXERCISES, getRecommendedExercises } from "@/lib/exercises-data"
import { Slider } from "@/components/ui/slider"

interface ExerciseSectionProps {
  setCurrentPage: (page: string) => void
}

export function ExerciseSection({ setCurrentPage }: ExerciseSectionProps) {
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null)
  const [exerciseMinutes, setExerciseMinutes] = useState([15])
  const { profile } = useUserProfile()
  const { logExerciseActivity, isUpdating } = useProgress()

  const recommendedExercises = profile ? getRecommendedExercises(profile.level) : Object.values(EXERCISES)

  const selectedExerciseData = selectedExercise ? EXERCISES[selectedExercise] : null

  const handleCompleteExercise = async () => {
    if (selectedExercise) {
      await logExerciseActivity(selectedExercise, exerciseMinutes[0])
      alert(`Bravo ! Vous avez gagné ${exerciseMinutes[0] * 5} points !`)
      setSelectedExercise(null)
      setExerciseMinutes([15])
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-balance">Instructions Personnalisées</h1>
        {profile && (
          <p className="text-center text-muted-foreground mb-12">
            Recommandé pour votre niveau : <span className="font-semibold text-primary">{profile.level}</span>
          </p>
        )}

        {!selectedExercise ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recommendedExercises.map((exercise) => (
              <Card
                key={exercise.id}
                className="cursor-pointer hover:shadow-lg transition-shadow border-2 border-border hover:border-primary/50"
                onClick={() => setSelectedExercise(exercise.id)}
              >
                <CardHeader>
                  <CardTitle className="text-primary">{exercise.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-2">Niveau: {exercise.difficulty}</p>
                </CardHeader>
                <CardContent>
                  <img
                    src={exercise.image || "/placeholder.svg"}
                    alt={exercise.name}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <div className="mb-4">
                    <p className="text-sm text-foreground mb-2">
                      <span className="font-semibold">Durée:</span> {exercise.duration} min
                    </p>
                    <p className="text-sm text-foreground">
                      <span className="font-semibold">Catégorie:</span> {exercise.category}
                    </p>
                  </div>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedExercise(exercise.id)
                    }}
                  >
                    Voir les instructions
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : selectedExerciseData ? (
          <Card className="border-2 border-primary/30 bg-card/50 backdrop-blur">
            <CardHeader>
              <Button onClick={() => setSelectedExercise(null)} variant="outline" className="w-fit mb-4">
                ← Retour
              </Button>
              <CardTitle className="text-3xl text-primary">{selectedExerciseData.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div>
                <img
                  src={selectedExerciseData.image || "/placeholder.svg"}
                  alt={selectedExerciseData.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              </div>

              <div>
                <h3 className="text-xl font-bold text-primary mb-4">Instructions Étape par Étape</h3>
                <ol className="space-y-3">
                  {selectedExerciseData.instructions.map((instruction, idx) => (
                    <li key={idx} className="flex gap-4 p-4 bg-accent/10 rounded-lg border border-accent/20">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-foreground">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-bold text-destructive mb-4">⚠️ Points d'Attention</h3>
                <ul className="space-y-2">
                  {selectedExerciseData.warnings.map((warning, idx) => (
                    <li key={idx} className="flex gap-3 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                      <span className="text-destructive">✓</span>
                      <span className="text-foreground">{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-secondary/10 rounded-lg border border-secondary/30 p-6">
                <h3 className="text-lg font-bold text-foreground mb-4">Durée de l'exercice</h3>
                <div className="space-y-4">
                  <Slider
                    value={exerciseMinutes}
                    onValueChange={setExerciseMinutes}
                    min={1}
                    max={120}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-foreground">Temps: {exerciseMinutes[0]} minutes</span>
                    <span className="font-bold text-accent">{exerciseMinutes[0] * 5} points</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button onClick={() => setCurrentPage("products")} variant="outline" className="flex-1">
                  Voir les Produits
                </Button>
                <Button
                  onClick={handleCompleteExercise}
                  className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90 h-12 text-lg"
                  disabled={isUpdating}
                >
                  {isUpdating ? "Sauvegarde..." : "Exercice Terminé"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </div>
  )
}
