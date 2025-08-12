import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

const AuthContext = createContext({})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Demo user for development
    setUser({
      id: 'demo-user-123',
      email: 'demo@socialsync.ai',
      subscriptionTier: 'free',
      connectedAccounts: ['twitter', 'facebook']
    })
    setLoading(false)

    // Uncomment for real Supabase integration
    /*
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user ?? null)
      setLoading(false)
    }

    getSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription?.unsubscribe()
    */
  }, [])

  const signUp = async (email, password) => {
    try {
      // Demo implementation
      const demoUser = {
        id: 'demo-user-' + Math.random().toString(36).substr(2, 9),
        email,
        subscriptionTier: 'free',
        connectedAccounts: []
      }
      setUser(demoUser)
      return { user: demoUser, error: null }
    } catch (error) {
      return { user: null, error }
    }
  }

  const signIn = async (email, password) => {
    try {
      // Demo implementation
      const demoUser = {
        id: 'demo-user-123',
        email,
        subscriptionTier: 'free',
        connectedAccounts: ['twitter', 'facebook']
      }
      setUser(demoUser)
      return { user: demoUser, error: null }
    } catch (error) {
      return { user: null, error }
    }
  }

  const signOut = async () => {
    setUser(null)
    return { error: null }
  }

  const value = {
    user,
    loading,
    signUp,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}