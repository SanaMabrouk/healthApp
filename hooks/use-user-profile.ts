"use client"

import { useState, useCallback } from "react"
import { useUser, type UserProfile } from "@/lib/user-context"

export function useUserProfile() {
  const { profile, saveProfile } = useUser()
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const updateProfile = useCallback(
    async (updates: Partial<UserProfile>) => {
      setIsSaving(true)
      setError(null)
      try {
        await saveProfile(updates)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error saving profile")
      } finally {
        setIsSaving(false)
      }
    },
    [saveProfile],
  )

  return {
    profile,
    updateProfile,
    isSaving,
    error,
    hasProfile: profile !== null,
  }
}
