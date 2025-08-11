export function firebaseToArray<T extends object>(
  obj: Record<string, Omit<T, 'id'>> | null | undefined,
  sortField?: keyof T,
  asc: boolean = true,
): (T & { id: string })[] {
  if (!obj || typeof obj !== 'object') return []

  const arr = Object.keys(obj).map((key) => ({
    id: key,
    ...obj[key],
  } as T & { id: string }))

  if (sortField) {
    arr.sort((a, b) => {
      const valA = a[sortField]
      const valB = b[sortField]

      if (valA === valB) return 0
      if (valA === undefined) return asc ? 1 : -1
      if (valB === undefined) return asc ? -1 : 1

      return valA < valB ? (asc ? -1 : 1) : asc ? 1 : -1
    })
  }

  return arr
}
