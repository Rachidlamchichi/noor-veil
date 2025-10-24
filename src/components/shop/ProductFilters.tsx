"use client"

import { ChangeEvent } from "react"

import { Button } from "@/components/ui/button"

export type CategoryFilter = "hijabs" | "kaftans" | "accessories" | null
export type OccasionFilter = "daily" | "formal" | "sport" | "evening"

export type FilterState = {
  category: CategoryFilter
  occasions: OccasionFilter[]
  colors: string[]
  price: [number, number]
  onlyNew: boolean
  onlySale: boolean
  sort: "featured" | "price-asc" | "price-desc" | "newest"
}

interface ProductFiltersProps {
  filters: FilterState
  defaultFilters: FilterState
  onFiltersChange: (filters: FilterState) => void
  priceBounds: { min: number; max: number }
  categories: { value: Exclude<CategoryFilter, null>; label: string }[]
  colorOptions: { name: string; hex: string }[]
}

const occasions: { value: OccasionFilter; label: string }[] = [
  { value: "daily", label: "Diario" },
  { value: "formal", label: "Formal" },
  { value: "sport", label: "Deporte" },
  { value: "evening", label: "Noche" },
]

const sortOptions: { value: FilterState["sort"]; label: string }[] = [
  { value: "featured", label: "Destacados" },
  { value: "price-asc", label: "Precio ↑" },
  { value: "price-desc", label: "Precio ↓" },
  { value: "newest", label: "Más nuevos" },
]

const ProductFilters = ({
  filters,
  defaultFilters,
  onFiltersChange,
  priceBounds,
  categories,
  colorOptions,
}: ProductFiltersProps) => {
  const setFilter = (partial: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...partial })
  }

  const handlePriceChange = (type: "min" | "max") => (event: ChangeEvent<HTMLInputElement>) => {
    const value = Number(event.target.value)
    if (Number.isNaN(value)) return
    const [currentMin, currentMax] = filters.price
    if (type === "min") {
      const nextMin = Math.min(value, currentMax)
      setFilter({ price: [nextMin, currentMax] })
    } else {
      const nextMax = Math.max(value, currentMin)
      setFilter({ price: [currentMin, nextMax] })
    }
  }

  const toggleArrayValue = <T,>(array: T[], value: T) => {
    return array.includes(value) ? array.filter((item) => item !== value) : [...array, value]
  }

  return (
    <aside className="space-y-8 rounded-3xl border border-noor-cream/70 bg-white/80 p-6 shadow-sm backdrop-blur">
      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-[0.3em] text-noor-text">Categoría</h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter({ category: null })}
            className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
              filters.category === null
                ? "border-noor-gold bg-noor-gold text-noor-text"
                : "border-transparent bg-noor-cream/60 text-noor-text/70 hover:bg-noor-cream"
            }`}
          >
            Todas
          </button>
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              onClick={() => setFilter({ category: category.value })}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                filters.category === category.value
                  ? "border-noor-gold bg-noor-gold text-noor-text"
                  : "border-transparent bg-noor-cream/60 text-noor-text/70 hover:bg-noor-cream"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-[0.3em] text-noor-text">Ocasión</h3>
        <div className="overflow-x-auto">
          <div className="flex gap-2 pb-2" style={{ minWidth: 'max-content' }}>
            {occasions.map((occasion) => (
              <button
                key={occasion.value}
                type="button"
                onClick={() => setFilter({ occasions: toggleArrayValue(filters.occasions, occasion.value) })}
                className={`flex-shrink-0 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                  filters.occasions.includes(occasion.value)
                    ? "border-noor-gold bg-noor-gold text-noor-text"
                    : "border-transparent bg-noor-cream/60 text-noor-text/70 hover:bg-noor-cream"
                }`}
              >
                {occasion.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-[0.3em] text-noor-text">Color</h3>
        <div className="overflow-x-auto">
          <div className="flex gap-2 pb-2" style={{ minWidth: 'max-content' }}>
            {colorOptions.map((color) => (
              <button
                key={color.name}
                type="button"
                onClick={() => setFilter({ colors: toggleArrayValue(filters.colors, color.name) })}
                className={`flex flex-shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                  filters.colors.includes(color.name)
                    ? "border-noor-gold bg-noor-gold text-noor-text"
                    : "border-transparent bg-noor-cream/60 text-noor-text/70 hover:bg-noor-cream"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/40"
                  style={{ backgroundColor: color.hex }}
                />
                {color.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-[0.3em] text-noor-text">Precio (€{filters.price[0]} - €{filters.price[1]})</h3>
        <div className="space-y-2">
          <input
            type="range"
            min={Math.floor(priceBounds.min)}
            max={Math.ceil(priceBounds.max)}
            step={5}
            value={filters.price[0]}
            onChange={handlePriceChange("min")}
            className="w-full"
          />
          <input
            type="range"
            min={Math.floor(priceBounds.min)}
            max={Math.ceil(priceBounds.max)}
            step={5}
            value={filters.price[1]}
            onChange={handlePriceChange("max")}
            className="w-full"
          />
          <div className="flex items-center justify-between text-xs text-noor-text/60">
            <span>Mín €{filters.price[0]}</span>
            <span>Máx €{filters.price[1]}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-noor-text">
          Solo nuevo
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={filters.onlyNew}
            onChange={(event) => setFilter({ onlyNew: event.target.checked })}
          />
        </label>
        <label className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-noor-text">
          Solo rebajas
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={filters.onlySale}
            onChange={(event) => setFilter({ onlySale: event.target.checked })}
          />
        </label>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm uppercase tracking-[0.3em] text-noor-text">Ordenar por</h3>
        <select
          value={filters.sort}
          onChange={(event) => setFilter({ sort: event.target.value as FilterState["sort"] })}
          className="w-full rounded-full border border-noor-cream bg-white px-4 py-2 text-xs uppercase tracking-[0.3em] text-noor-text"
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <Button
        type="button"
        variant="secondary"
        size="md"
        className="w-full"
        onClick={() => onFiltersChange({ ...defaultFilters })}
      >
        Restablecer filtros
      </Button>
    </aside>
  )
}

export default ProductFilters
