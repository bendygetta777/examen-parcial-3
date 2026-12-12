export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  imageUrl: string | null
}

export interface ProductsResponse {
  data: Product[]
  page: number
  limit: number
  count: number
}

export interface Brand {
  id: number
  name: string
  description: string
}

export interface BrandResponse {
  page: number
  limit: number
  count: number
}
