export interface PostSummary {
  id: string
  title: string
  topic: string
  author: Author
  createdAt: string
  about: string
  tags: string[]
  provider: 'chatgpt' | 'deepseek' | 'claude' | 'qwen' | 'gemini'
  pushbackCount: number
  ratingAvg: number // 0 to 5
  ratingCount: number
}
