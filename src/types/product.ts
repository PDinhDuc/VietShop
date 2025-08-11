export const ProductState = {
  DRAFT: 'Chưa công bố',
  ACTIVE: 'Đang bán',
  OUT_OF_STOCK: 'Hết hàng',
  DISCONTINUE: 'Ngừng kinh doanh',
} as const;

export type ProductStateKey = keyof typeof ProductState; // "DRAFT" | "ACTIVE" | ...
export type ProductStateValue = typeof ProductState[ProductStateKey]; // "Chưa công bố" | ...

export interface Product {
  id?: string;
  title: string;
  description?: string;
  price: number;
  stock?: number;
  categoryId: string;
  status?: ProductStateKey;
  image?: string;
}
