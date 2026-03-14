import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/useAuth.ts'

const firebaseEnvKeys = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
]

export function AdminLoginPage() {
  const navigate = useNavigate()
  const { user, signIn, isConfigured } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (isConfigured && user) {
    return <Navigate replace to="/admin/productos" />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await signIn(email, password)
      navigate('/admin/productos')
    } catch {
      setError('No se pudo iniciar sesion. Verifica el usuario de Firebase Auth.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="admin-shell stack-lg">
      <div className="section-heading">
        <p className="eyebrow">Admin</p>
        <h1>Acceso al panel de productos</h1>
      </div>

      {!isConfigured ? (
        <div className="callout">
          <h2>Configura Firebase para habilitar el login</h2>
          <p>
            El storefront publico ya funciona con datos demo. Para activar el admin,
            crea un archivo <code>.env</code> y agrega estas variables:
          </p>
          <ul className="inline-list">
            {firebaseEnvKeys.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : (
        <form className="admin-login-card" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error ? <p className="callout warning">{error}</p> : null}
          <button className="primary-button" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
      )}
    </section>
  )
}
