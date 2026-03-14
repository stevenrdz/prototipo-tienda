import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ProductEditor } from '../../components/admin/ProductEditor.tsx'
import { useAuth } from '../../contexts/useAuth.ts'
import { useProducts } from '../../hooks/useProducts.ts'
import {
  createEmptyProduct,
  deleteProductById,
  saveProduct,
} from '../../lib/products.ts'
import type { EditableProduct, Product } from '../../types/catalog.ts'

function cloneProduct(product: Product): EditableProduct {
  return {
    ...product,
    images: [...product.images],
    tags: [...product.tags],
    variants: product.variants.map((variant) => ({ ...variant })),
  }
}

export function AdminProductsPage() {
  const { products, loading, error } = useProducts({ includeInactive: true })
  const { isConfigured, signOutUser, user } = useAuth()
  const [draft, setDraft] = useState<EditableProduct>(createEmptyProduct)
  const [selectedId, setSelectedId] = useState('new')
  const [status, setStatus] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (selectedId === 'new') {
      return
    }

    const selectedProduct = products.find((product) => product.id === selectedId)

    if (selectedProduct) {
      setDraft(cloneProduct(selectedProduct))
      return
    }

    setSelectedId('new')
    setDraft(createEmptyProduct())
  }, [products, selectedId])

  function handleSelectProduct(product: Product) {
    setSelectedId(product.id)
    setDraft(cloneProduct(product))
    setStatus('')
  }

  function handleNewProduct() {
    setSelectedId('new')
    setDraft(createEmptyProduct())
    setStatus('')
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!isConfigured) {
      setStatus('Configura Firebase para guardar cambios reales.')
      return
    }

    setIsSaving(true)
    setStatus('')

    try {
      const savedId = await saveProduct(draft)
      setSelectedId(savedId)
      setStatus(draft.id ? 'Producto actualizado.' : 'Producto creado.')
    } catch {
      setStatus('No se pudo guardar el producto.')
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete() {
    if (!draft.id || !isConfigured) {
      return
    }

    const confirmed = window.confirm(`Eliminar "${draft.name}"?`)

    if (!confirmed) {
      return
    }

    try {
      await deleteProductById(draft.id)
      handleNewProduct()
      setStatus('Producto eliminado.')
    } catch {
      setStatus('No se pudo eliminar el producto.')
    }
  }

  return (
    <section className="admin-shell stack-lg">
      <div className="admin-topbar">
        <div>
          <p className="eyebrow">Admin de productos</p>
          <h1>Crear, editar y eliminar productos</h1>
          <p className="muted-text">
            {user ? `Sesion iniciada: ${user.email}` : 'Modo demo sin Firebase configurado.'}
          </p>
        </div>
        <div className="header-actions">
          <Link className="ghost-button" to="/">
            Ver sitio
          </Link>
          {user ? (
            <button className="ghost-button" type="button" onClick={() => void signOutUser()}>
              Cerrar sesion
            </button>
          ) : null}
        </div>
      </div>

      {!isConfigured ? (
        <p className="callout">
          Firestore/Auth aun no estan configurados. Puedes revisar el panel y la forma
          del CRUD, pero el guardado real se habilita cuando pongas las variables de
          Firebase.
        </p>
      ) : null}

      {error ? <p className="callout warning">{error}</p> : null}
      {status ? <p className="callout">{status}</p> : null}

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="section-heading-inline">
            <div>
              <p className="eyebrow">Catalogo cargado</p>
              <h2>{loading ? 'Cargando...' : `${products.length} productos`}</h2>
            </div>
            <button className="ghost-button" type="button" onClick={handleNewProduct}>
              Nuevo
            </button>
          </div>

          <div className="admin-product-list">
            {products.map((product) => (
              <button
                key={product.id}
                className={
                  product.id === selectedId
                    ? 'admin-product-card admin-product-card-active'
                    : 'admin-product-card'
                }
                type="button"
                onClick={() => handleSelectProduct(product)}
              >
                <strong>{product.name}</strong>
                <span>{product.category}</span>
                <span>{product.active ? 'Activo' : 'Oculto'}</span>
              </button>
            ))}
            {!loading && !products.length ? (
              <p className="empty-copy">
                Aun no hay productos en Firestore. Crea el primero desde el formulario.
              </p>
            ) : null}
          </div>
        </aside>

        <div className="admin-editor-card">
          <ProductEditor
            disabled={!isConfigured}
            draft={draft}
            isSaving={isSaving}
            onCancel={handleNewProduct}
            onChange={setDraft}
            onDelete={() => void handleDelete()}
            onSubmit={handleSave}
          />
        </div>
      </div>
    </section>
  )
}
