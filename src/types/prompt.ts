export interface Prompt {
  slug: string
  title: string
  description: string
  category: string
  tags: string[]
  author: string
  dateAdded: string
  /** The full prompt text, ready to copy into an LLM. */
  body: string
}
