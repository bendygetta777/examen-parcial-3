import { api } from '../../../conf/Api'
import type { BrandResponse } from '../types'

export async function getBrand(page: number, limit: number): Promise<BrandResponse> {
  const { data } = await api.get<BrandResponse>('/products', {
    params: { page, limit },
  })

  return data
}
