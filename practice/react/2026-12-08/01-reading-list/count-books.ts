import type { Book } from './app/src/App.tsx'

export function countBooksByStatus(
  books: readonly Book[],
): { read: number; unread: number } {
  let readAmount = books.filter(b => b.read).length
  return { read: readAmount, unread: books.length - readAmount }
}
