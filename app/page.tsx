"use client"

import { useState } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import LevelShowcase from "@/components/level-showcase"
import { QuizSection } from "@/components/quiz-section"
import { ExerciseSection } from "@/components/exercise-section"
import { ProductSection } from "@/components/product-section"
import { useUser } from "@/lib/user-context"

export default function Home() {
  const [currentPage, setCurrentPage] = useState<"home" | "quiz" | "exercise" | "products">("home")
  const { profile, isLoading } = useUser()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary animate-pulse mx-auto mb-4"></div>
          <p className="text-foreground">Chargement...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {currentPage === "home" && (
        <>
          <HeroSection onGetStarted={() => setCurrentPage(profile ? "exercise" : "quiz")} />
          <LevelShowcase />
        </>
      )}

      {currentPage === "quiz" && (
        <QuizSection onComplete={() => setCurrentPage("exercise")} setCurrentPage={setCurrentPage} />
      )}

      {currentPage === "exercise" && <ExerciseSection setCurrentPage={setCurrentPage} />}

      {currentPage === "products" && <ProductSection setCurrentPage={setCurrentPage} />}
    </div>
  )
}
