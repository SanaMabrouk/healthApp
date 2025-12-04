"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useUserProfile } from "@/hooks/use-user-profile"

interface QuizSectionProps {
  onComplete: () => void
  setCurrentPage: (page: string) => void
}

export function QuizSection({ onComplete, setCurrentPage }: QuizSectionProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const { updateProfile, isSaving } = useUserProfile()
  const [answers, setAnswers] = useState({
    level: "",
    sports: [] as string[],
    objectives: "",
    injuries: "",
  })

  const quizSteps = [
    {
      question: "Quel est votre niveau sportif ?",
      options: ["Débutant", "Intermédiaire", "Avancé"],
      key: "level",
    },
    {
      question: "Quels sports pratiquez-vous ?",
      options: ["Fitness", "Yoga", "Course", "Musculation", "Sports collectifs"],
      key: "sports",
      multiple: true,
    },
    {
      question: "Vos objectifs principaux ?",
      options: ["Améliorer ma posture", "Gagner en force", "Augmenter la flexibilité", "Prévenir les blessures"],
      key: "objectives",
    },
    {
      question: "Avez-vous des antécédents de blessures ?",
      options: ["Aucun", "Dos", "Genoux", "Épaules", "Autre"],
      key: "injuries",
    },
  ]

  const handleAnswer = (option: string) => {
    if (quizSteps[currentStep].multiple) {
      setAnswers((prev) => ({
        ...prev,
        sports: prev.sports.includes(option) ? prev.sports.filter((s) => s !== option) : [...prev.sports, option],
      }))
    } else {
      setAnswers((prev) => ({
        ...prev,
        [quizSteps[currentStep].key]: option,
      }))
    }
  }

  const handleNext = async () => {
    if (currentStep < quizSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // Save profile and navigate to exercises
      await updateProfile(answers)
      setCurrentPage("exercise")
    }
  }

  const step = quizSteps[currentStep]

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-balance">Questionnaire de Profilage Sportif</h1>
        <p className="text-center text-muted-foreground mb-12 text-pretty">
          Répondez à nos questions pour obtenir des recommandations personnalisées
        </p>
        <Card className="border-2 border-primary/30 bg-card/50 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-primary">
              Question {currentStep + 1}/{quizSteps.length}
            </CardTitle>
            <CardDescription className="text-lg mt-2">{step.question}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {step.options.map((option) => {
                const isSelected = step.multiple
                  ? answers.sports.includes(option)
                  : answers[step.key as keyof typeof answers] === option

                return (
                  <Button
                    key={option}
                    onClick={() => handleAnswer(option)}
                    variant={isSelected ? "default" : "outline"}
                    className={`h-auto py-4 px-6 text-left justify-start ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-2 hover:border-primary/50"
                    }`}
                  >
                    {option}
                  </Button>
                )
              })}
            </div>
            <div className="flex gap-3 mt-8">
              <Button
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                variant="outline"
                disabled={currentStep === 0}
              >
                Précédent
              </Button>
              <Button
                onClick={handleNext}
                className="ml-auto bg-primary hover:bg-primary/90 text-primary-foreground"
                disabled={isSaving}
              >
                {isSaving ? "Sauvegarde..." : currentStep === quizSteps.length - 1 ? "Continuer" : "Suivant"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
