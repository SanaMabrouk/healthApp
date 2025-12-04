"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export interface UserProfile {
  id: string
  level: string
  sports: string[]
  objectives: string
  injuries: string
  createdAt: string
  updatedAt: string
}

export interface UserProgress {
  userId: string
  points: number
  completedExercises: string[]
  streak: number
  level: number
  totalMinutesTracked: number
  lastActivityDate: string
}

export interface UserContext {
  profile: UserProfile | null
  progress: UserProgress | null
  isLoading: boolean
  saveProfile: (profile: Partial<UserProfile>) => Promise<void>
  updateProgress: (exerciseId: string, minutesSpent: number) => Promise<void>
  getRecommendedExercises: () => string[]
  clearUserData: () => Promise<void>
}

const UserContextObject = createContext<UserContext | null>(null)

export function UserProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Initialize user data from localStorage
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedProfile = localStorage.getItem("userProfile")
        const storedProgress = localStorage.getItem("userProgress")

        if (storedProfile) {
          setProfile(JSON.parse(storedProfile))
        }

        if (storedProgress) {
          setProgress(JSON.parse(storedProgress))
        } else if (storedProfile) {
          // Initialize progress if profile exists but progress doesn't
          const newProgress: UserProgress = {
            userId: JSON.parse(storedProfile).id,
            points: 0,
            completedExercises: [],
            streak: 0,
            level: 1,
            totalMinutesTracked: 0,
            lastActivityDate: new Date().toISOString(),
          }
          setProgress(newProgress)
          localStorage.setItem("userProgress", JSON.stringify(newProgress))
        }
      } catch (error) {
        console.error("Error loading user data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadUserData()
  }, [])

  const saveProfile = async (profileData: Partial<UserProfile>) => {
    try {
      const newProfile: UserProfile = {
        id: profile?.id || Math.random().toString(36).substr(2, 9),
        level: profileData.level || profile?.level || "",
        sports: profileData.sports || profile?.sports || [],
        objectives: profileData.objectives || profile?.objectives || "",
        injuries: profileData.injuries || profile?.injuries || "",
        createdAt: profile?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      // Initialize progress if this is a new profile
      if (!progress) {
        const newProgress: UserProgress = {
          userId: newProfile.id,
          points: 100, // Welcome bonus
          completedExercises: [],
          streak: 1,
          level: 1,
          totalMinutesTracked: 0,
          lastActivityDate: new Date().toISOString(),
        }
        setProgress(newProgress)
        localStorage.setItem("userProgress", JSON.stringify(newProgress))
      }

      setProfile(newProfile)
      localStorage.setItem("userProfile", JSON.stringify(newProfile))
    } catch (error) {
      console.error("Error saving profile:", error)
      throw error
    }
  }

  const updateProgress = async (exerciseId: string, minutesSpent: number) => {
    if (!profile || !progress) return

    try {
      const today = new Date().toDateString()
      const lastActivity = new Date(progress.lastActivityDate).toDateString()
      const isNewDay = today !== lastActivity

      const pointsEarned = Math.round(minutesSpent * 5) // 5 points per minute
      const newStreak = isNewDay ? progress.streak + 1 : progress.streak

      const updatedProgress: UserProgress = {
        ...progress,
        points: progress.points + pointsEarned,
        completedExercises: [...new Set([...progress.completedExercises, exerciseId])],
        streak: newStreak,
        level: Math.floor(progress.points / 1000) + 1,
        totalMinutesTracked: progress.totalMinutesTracked + minutesSpent,
        lastActivityDate: new Date().toISOString(),
      }

      setProgress(updatedProgress)
      localStorage.setItem("userProgress", JSON.stringify(updatedProgress))
    } catch (error) {
      console.error("Error updating progress:", error)
      throw error
    }
  }

  const getRecommendedExercises = (): string[] => {
    if (!profile) return ["squat", "pushup", "yoga"]

    // Recommendations based on profile
    const recommendations: string[] = []

    if (profile.objectives.includes("flexibilité") || profile.sports.includes("Yoga")) {
      recommendations.push("yoga")
    }
    if (profile.objectives.includes("force") || profile.sports.includes("Musculation")) {
      recommendations.push("pushup")
    }
    if (profile.objectives.includes("posture") || profile.objectives.includes("Améliorer")) {
      recommendations.push("squat")
    }

    return recommendations.length > 0 ? recommendations : ["squat", "pushup", "yoga"]
  }

  const clearUserData = async () => {
    try {
      setProfile(null)
      setProgress(null)
      localStorage.removeItem("userProfile")
      localStorage.removeItem("userProgress")
    } catch (error) {
      console.error("Error clearing user data:", error)
      throw error
    }
  }

  const value: UserContext = {
    profile,
    progress,
    isLoading,
    saveProfile,
    updateProgress,
    getRecommendedExercises,
    clearUserData,
  }

  return <UserContextObject.Provider value={value}>{children}</UserContextObject.Provider>
}

export function useUser() {
  const context = useContext(UserContextObject)
  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
