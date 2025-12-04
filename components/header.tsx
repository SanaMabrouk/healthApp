"use client"

import { Button } from "@/components/ui/button"
import { useUser } from "@/lib/user-context"
import { useProgress } from "@/hooks/use-progress"

interface HeaderProps {
  currentPage: string
  setCurrentPage: (page: any) => void
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const { profile } = useUser()
  const { progress } = useProgress()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => setCurrentPage("home")}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
            P
          </div>
          <span className="text-xl font-bold text-primary">PosturePro</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Button
            variant={currentPage === "home" ? "default" : "ghost"}
            onClick={() => setCurrentPage("home")}
            className={currentPage === "home" ? "bg-primary text-primary-foreground" : ""}
          >
            Accueil
          </Button>
          {profile && (
            <>
              <Button
                variant={currentPage === "quiz" ? "default" : "ghost"}
                onClick={() => setCurrentPage("quiz")}
                className={currentPage === "quiz" ? "bg-primary text-primary-foreground" : ""}
              >
                Quiz
              </Button>
              <Button
                variant={currentPage === "exercise" ? "default" : "ghost"}
                onClick={() => setCurrentPage("exercise")}
                className={currentPage === "exercise" ? "bg-primary text-primary-foreground" : ""}
              >
                Exercices
              </Button>
              <Button
                variant={currentPage === "products" ? "default" : "ghost"}
                onClick={() => setCurrentPage("products")}
                className={currentPage === "products" ? "bg-primary text-primary-foreground" : ""}
              >
                Produits
              </Button>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {progress && (
            <div className="text-right hidden sm:block">
              <p className="text-xs text-muted-foreground">Niveau {progress.level}</p>
              <p className="text-lg font-bold text-accent">{progress.points} pts</p>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
