export interface Category {
  title: string
  description?: string
}

export interface CategoryForm extends Category {
  id?: string
  isActive?: boolean
  createdAt?: number
  updatedAt?: number
  slug?: string
  image?: string
  position?: number
}

export interface CategoryWithId extends Category {
  id: string
}

export interface CategoryState {
  categories: CategoryWithId[]
  loading: boolean
  error: string
}
