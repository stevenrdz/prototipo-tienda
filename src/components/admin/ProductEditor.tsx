import type { FormEvent } from 'react'
import { createEmptyVariant } from '../../lib/products.ts'
import type {
  DeliveryType,
  EditableProduct,
  ProductVariant,
} from '../../types/catalog.ts'

type ProductEditorProps = {
  draft: EditableProduct
  disabled: boolean
  isSaving: boolean
  onCancel: () => void
  onChange: (nextProduct: EditableProduct) => void
  onDelete: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

function updateVariantField(
  variants: ProductVariant[],
  index: number,
  field: keyof ProductVariant,
  value: string | number | undefined,
) {
  return variants.map((variant, currentIndex) =>
    currentIndex === index ? { ...variant, [field]: value } : variant,
  )
}

export function ProductEditor({
  draft,
  disabled,
  isSaving,
  onCancel,
  onChange,
  onDelete,
  onSubmit,
}: ProductEditorProps) {
  function toggleDeliveryMode(mode: DeliveryType) {
    const alreadySelected = draft.deliveryModes.includes(mode)
    const nextModes = alreadySelected
      ? draft.deliveryModes.filter((currentMode) => currentMode !== mode)
      : [...draft.deliveryModes, mode]

    onChange({
      ...draft,
      deliveryModes: nextModes.length ? nextModes : [mode],
    })
  }

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <div className="admin-form-grid">
        <label>
          Nombre
          <input
            required
            value={draft.name}
            onChange={(event) => onChange({ ...draft, name: event.target.value })}
          />
        </label>
        <label>
          Slug
          <input
            value={draft.slug}
            onChange={(event) => onChange({ ...draft, slug: event.target.value })}
            placeholder="Se autocompleta al guardar"
          />
        </label>
        <label>
          Categoria
          <input
            value={draft.category}
            onChange={(event) => onChange({ ...draft, category: event.target.value })}
          />
        </label>
        <label>
          Precio base
          <input
            min="0"
            step="0.01"
            type="number"
            value={draft.price}
            onChange={(event) =>
              onChange({ ...draft, price: Number(event.target.value || 0) })
            }
          />
        </label>
        <label>
          Precio anterior
          <input
            min="0"
            step="0.01"
            type="number"
            value={draft.compareAtPrice ?? ''}
            onChange={(event) =>
              onChange({
                ...draft,
                compareAtPrice: event.target.value
                  ? Number(event.target.value)
                  : undefined,
              })
            }
          />
        </label>
        <label>
          SKU base
          <input
            value={draft.sku}
            onChange={(event) => onChange({ ...draft, sku: event.target.value })}
          />
        </label>
        <label>
          Numero de serie
          <input
            value={draft.serialNumber}
            onChange={(event) =>
              onChange({ ...draft, serialNumber: event.target.value })
            }
          />
        </label>
      </div>

      <label>
        Descripcion corta
        <textarea
          rows={2}
          value={draft.shortDescription}
          onChange={(event) =>
            onChange({ ...draft, shortDescription: event.target.value })
          }
        />
      </label>

      <label>
        Descripcion completa
        <textarea
          rows={5}
          value={draft.description}
          onChange={(event) => onChange({ ...draft, description: event.target.value })}
        />
      </label>

      <div className="admin-form-grid">
        <label>
          Imagenes
          <textarea
            rows={4}
            value={draft.images.join('\n')}
            onChange={(event) =>
              onChange({
                ...draft,
                images: event.target.value
                  .split('\n')
                  .map((image) => image.trim())
                  .filter(Boolean),
              })
            }
            placeholder="Una URL por linea"
          />
        </label>
        <label>
          Tags
          <textarea
            rows={4}
            value={draft.tags.join(', ')}
            onChange={(event) =>
              onChange({
                ...draft,
                tags: event.target.value
                  .split(',')
                  .map((tag) => tag.trim())
                  .filter(Boolean),
              })
            }
            placeholder="nuevo, oferta, premium"
          />
        </label>
      </div>

      <div className="checkbox-row">
        <label className="checkbox-label">
          <input
            checked={draft.featured}
            type="checkbox"
            onChange={(event) =>
              onChange({ ...draft, featured: event.target.checked })
            }
          />
          Destacado
        </label>
        <label className="checkbox-label">
          <input
            checked={draft.active}
            type="checkbox"
            onChange={(event) => onChange({ ...draft, active: event.target.checked })}
          />
          Activo
        </label>
        <label className="checkbox-label">
          <input
            checked={draft.deliveryModes.includes('pickup')}
            type="checkbox"
            onChange={() => toggleDeliveryMode('pickup')}
          />
          Retiro
        </label>
        <label className="checkbox-label">
          <input
            checked={draft.deliveryModes.includes('shipping')}
            type="checkbox"
            onChange={() => toggleDeliveryMode('shipping')}
          />
          Envio
        </label>
      </div>

      <div className="admin-variants">
        <div className="section-heading-inline">
          <div>
            <p className="eyebrow">Variantes</p>
            <h3>Talla, color, presentacion o peso</h3>
          </div>
          <button
            className="ghost-button"
            type="button"
            onClick={() =>
              onChange({ ...draft, variants: [...draft.variants, createEmptyVariant()] })
            }
          >
            Agregar variante
          </button>
        </div>

        {draft.variants.length ? (
          <div className="variant-list">
            {draft.variants.map((variant, index) => (
              <div className="variant-card" key={variant.id}>
                <div className="variant-grid">
                  <label>
                    Nombre visible
                    <input
                      value={variant.label}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'label',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Talla
                    <input
                      value={variant.size}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'size',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Color
                    <input
                      value={variant.color}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'color',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Presentacion
                    <input
                      value={variant.presentation}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'presentation',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Peso
                    <input
                      value={variant.weight}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'weight',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    SKU variante
                    <input
                      value={variant.sku}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'sku',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Serie variante
                    <input
                      value={variant.serialNumber}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'serialNumber',
                            event.target.value,
                          ),
                        })
                      }
                    />
                  </label>
                  <label>
                    Precio variante
                    <input
                      min="0"
                      step="0.01"
                      type="number"
                      value={variant.price ?? ''}
                      onChange={(event) =>
                        onChange({
                          ...draft,
                          variants: updateVariantField(
                            draft.variants,
                            index,
                            'price',
                            event.target.value ? Number(event.target.value) : undefined,
                          ),
                        })
                      }
                    />
                  </label>
                </div>
                <button
                  className="text-button"
                  type="button"
                  onClick={() =>
                    onChange({
                      ...draft,
                      variants: draft.variants.filter(
                        (_, variantIndex) => variantIndex !== index,
                      ),
                    })
                  }
                >
                  Eliminar variante
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-copy">
            Puedes vender sin variantes, o crear tantas como necesites.
          </p>
        )}
      </div>

      <div className="admin-actions">
        <button className="ghost-button" type="button" onClick={onCancel}>
          Nuevo producto
        </button>
        {draft.id ? (
          <button className="text-button" type="button" onClick={onDelete}>
            Eliminar
          </button>
        ) : null}
        <button className="primary-button" disabled={disabled || isSaving} type="submit">
          {isSaving ? 'Guardando...' : draft.id ? 'Guardar cambios' : 'Crear producto'}
        </button>
      </div>
    </form>
  )
}
