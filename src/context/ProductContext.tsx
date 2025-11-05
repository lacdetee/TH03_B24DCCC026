
import React, { createContext, useContext, useReducer, useMemo, useEffect, ReactNode } from 'react'
import { Product } from '@/types'
import { initialProducts } from '@/data/initialProducts'

type State = { products: Product[] }
type Action =
  | { type: 'ADD_PRODUCT'; payload: Omit<Product, 'id'> }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: { id: number } }

const ProductContext = createContext<{
  state: State
  addProduct: (p: Omit<Product, 'id'>) => number
  updateProduct: (p: Product) => void
  deleteProduct: (id: number) => void
} | null>(null)

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      const nextId = Math.max(0, ...state.products.map(p => p.id)) + 1
      const newProd: Product = { id: nextId, ...action.payload }
      return { products: [newProd, ...state.products] }
    }
    case 'UPDATE_PRODUCT':
      return { products: state.products.map(p => p.id === action.payload.id ? action.payload : p) }
    case 'DELETE_PRODUCT':
      return { products: state.products.filter(p => p.id !== action.payload.id) }
    default:
      return state
  }
}

function load(): State {
  try {
    const raw = localStorage.getItem('th03_products_plus')
    if (raw) return { products: JSON.parse(raw) as Product[] }
  } catch {}
  return { products: initialProducts }
}

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)

  useEffect(() => {
    localStorage.setItem('th03_products_plus', JSON.stringify(state.products))
  }, [state.products])

  const api = useMemo(() => ({
    state,
    addProduct: (p: Omit<Product, 'id'>) => {
      const nextId = Math.max(0, ...state.products.map(pr => pr.id)) + 1
      dispatch({ type: 'ADD_PRODUCT', payload: p })
      return nextId
    },
    updateProduct: (p: Product) => dispatch({ type: 'UPDATE_PRODUCT', payload: p }),
    deleteProduct: (id: number) => dispatch({ type: 'DELETE_PRODUCT', payload: { id } }),
  }), [state])

  return <ProductContext.Provider value={api}>{children}</ProductContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
