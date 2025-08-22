import { supabase } from './supabase'
import { Database } from '@/types/supabase'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export const api = {
  profiles: {
    // Get a single profile by ID
    getById: async (id: string) => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single()
      
      if (error) throw error
      return data as Profile
    },

    // Get all profiles
    getAll: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
      
      if (error) throw error
      return data as Profile[]
    },

    // Create a new profile
    create: async (profile: ProfileInsert) => {
      const { data, error } = await supabase
        .from('profiles')
        .insert(profile)
        .select()
        .single()
      
      if (error) throw error
      return data as Profile
    },

    // Update a profile
    update: async (id: string, profile: ProfileUpdate) => {
      const { data, error } = await supabase
        .from('profiles')
        .update(profile)
        .eq('id', id)
        .select()
        .single()
      
      if (error) throw error
      return data as Profile
    },

    // Delete a profile
    delete: async (id: string) => {
      const { error } = await supabase
        .from('profiles')
        .delete()
        .eq('id', id)
      
      if (error) throw error
    }
  }
} 