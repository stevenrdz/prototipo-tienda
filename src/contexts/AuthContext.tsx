import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import type { User } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { AuthContext } from './auth-context.ts'
import { auth, isFirebaseConfigured } from '../lib/firebase.ts'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) {
      return
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    return unsubscribe
  }, [])

  async function signIn(email: string, password: string) {
    if (!auth) {
      throw new Error('Configura Firebase Auth para habilitar el acceso al admin.')
    }

    await signInWithEmailAndPassword(auth, email, password)
  }

  async function signOutUser() {
    if (!auth) {
      return
    }

    await signOut(auth)
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, isConfigured: isFirebaseConfigured, signIn, signOutUser }}
    >
      {children}
    </AuthContext.Provider>
  )
}
