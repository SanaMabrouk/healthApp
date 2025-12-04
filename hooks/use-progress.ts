"use client"

import { useState, useCallback } from "react"
import { useUser } from "@/lib/user-context"

export function useProgress() {
  const { progress, updateProgress } = useUser()
  const [isUpdating, setIsUpdating] = useState(false)

  const logExerciseActivity = useCallback(
    async (exerciseId: string, minutesSpent: number) => {
      setIsUpdating(true)
      try {
        await updateProgress(exerciseId, minutesSpent)
      } finally {
        setIsUpdating(false)
      }
    },
    [updateProgress],
  )

  const getPointsToNextLevel = useCallback(() => {
    if (!progress) return 1000
    const currentLevelPoints = progress.points % 1000
    return 1000 - currentLevelPoints
  }, [progress])

  const getProgressPercentage = useCallback(() => {
    if (!progress) return 0
    const currentLevelPoints = progress.points % 1000
    return (currentLevelPoints / 1000) * 100
  }, [progress])

  return {
    progress,
    logExerciseActivity,
    isUpdating,
    getPointsToNextLevel,
    getProgressPercentage,
  }
}
