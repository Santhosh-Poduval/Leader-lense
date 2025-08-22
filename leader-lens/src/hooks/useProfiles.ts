import { useState } from 'react'
import { api } from '@/lib/api'
import type { Database } from '@/types/supabase'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export function useProfiles() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const getProfile = async (id: string) => {
    try {
      setLoading(true)
      setError(null)
      return await api.profiles.getById(id)
    } catch (err) {
      setError(err as Error)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const getProfiles = async () => {
    try {
      setLoading(true)
      setError(null)
      return await api.profiles.getAll()
    } catch (err) {
      setError(err as Error)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const createProfile = async (profile: ProfileInsert) => {
    try {
      setLoading(true)
      setError(null)
      return await api.profiles.create(profile)
    } catch (err) {
      setError(err as Error)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (id: string, profile: ProfileUpdate) => {
    try {
      setLoading(true)
      setError(null)
      return await api.profiles.update(id, profile)
    } catch (err) {
      setError(err as Error)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const deleteProfile = async (id: string) => {
    try {
      setLoading(true)
      setError(null)
      await api.profiles.delete(id)
    } catch (err) {
      setError(err as Error)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    getProfile,
    getProfiles,
    createProfile,
    updateProfile,
    deleteProfile,
  }
} 