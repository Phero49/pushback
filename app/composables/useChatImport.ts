import type { ChatMessage } from '~/types/pushback'

export interface Provider {
  id: 'chatgpt' | 'deepseek' | 'claude' | 'qwen' | 'gemini'
  name: string
  icon: string
  test: (url: URL) => boolean
}

// Check these patterns against real share links from each service
export const PROVIDERS: Provider[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    icon: 'i-simple-icons-openai',
    test: u => ['chatgpt.com', 'chat.openai.com'].includes(u.hostname) && u.pathname.startsWith('/share')
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    icon: 'i-lucide-fish',
    test: u => u.hostname === 'chat.deepseek.com' && u.pathname.startsWith('/share')
  },
  {
    id: 'claude',
    name: 'Claude',
    icon: 'i-simple-icons-anthropic',
    test: u => u.hostname === 'claude.ai' && u.pathname.startsWith('/share')
  },
  {
    id: 'qwen',
    name: 'Qwen',
    icon: 'i-lucide-message-square',
    test: u => u.hostname.endsWith('qwen.ai') || u.hostname.endsWith('qwenlm.ai')
  },
  {
    id: 'gemini',
    name: 'Gemini',
    icon: 'i-simple-icons-googlegemini',
    test: u =>
      (u.hostname === 'gemini.google.com' && u.pathname.startsWith('/share'))
      || (u.hostname === 'g.co' && u.pathname.startsWith('/gemini/share'))
  }
]

export function detectProvider(raw: string): Provider | null {
  try {
    const url = new URL(raw.trim())
    if (url.protocol !== 'https:') return null
    return PROVIDERS.find(p => p.test(url)) ?? null
  } catch {
    return null
  }
}

/* ---------- The prompt people run in their chat BEFORE sharing ---------- */

export const SUMMARY_PROMPT = `Read our entire conversation above and reply using EXACTLY this format, with nothing before or after it:

TAGS: 3 to 6 short lowercase tags separated by commas
ABOUT: 1 to 2 sentences saying what this conversation is about
CONCLUSION: 1 to 2 sentences stating what the conversation concluded, including any point where you simply agreed with me`

/* ---------- Extraction of that reply from an imported chat ---------- */

export interface ChatMeta {
  tags: string[]
  about: string
  conclusion: string
}

const clean = (s: string) => s.replace(/[*`]/g, '')

function grab(text: string, key: string, others: string[]) {
  const re = new RegExp(
    `${key}\\s*:\\s*([\\s\\S]*?)(?=\\n\\s*(?:${others.join('|')})\\s*:|$)`,
    'i'
  )
  return text.match(re)?.[1]?.trim() ?? ''
}

/**
 * Looks for the last AI message that follows the TAGS / ABOUT / CONCLUSION format.
 * Returns the metadata plus the chat with the prompt and that reply removed,
 * so readers only see the real conversation.
 */
export function extractMeta(messages: ChatMessage[]): { meta: ChatMeta | null, messages: ChatMessage[] } {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i]
    if (m.role !== 'ai') continue

    const text = clean(m.content)
    if (!/TAGS\s*:/i.test(text) || !/ABOUT\s*:/i.test(text) || !/CONCLUSION\s*:/i.test(text)) continue

    const tags = [
      ...new Set(
        grab(text, 'TAGS', ['ABOUT', 'CONCLUSION'])
          .split(',')
          .map(t => t.replace(/^#/, '').trim().toLowerCase().replace(/\s+/g, '-'))
          .filter(Boolean)
      )
    ].slice(0, 8)

    const meta: ChatMeta = {
      tags,
      about: grab(text, 'ABOUT', ['TAGS', 'CONCLUSION']),
      conclusion: grab(text, 'CONCLUSION', ['TAGS', 'ABOUT'])
    }

    const prev = messages[i - 1]
    const dropFrom = prev && prev.role === 'user' && /TAGS\s*:/i.test(prev.content) ? i - 1 : i

    return {
      meta,
      messages: [...messages.slice(0, dropFrom), ...messages.slice(i + 1)]
    }
  }
  return { meta: null, messages }
}

/* ---------- Import (DUMMY: replace with your real extraction later) ---------- */

export interface ImportedChat {
  title: string
  messages: ChatMessage[]
}

export async function importChat(_url: string): Promise<ImportedChat> {
  await new Promise(r => setTimeout(r, 900))
  return {
    title: 'Is free will compatible with determinism?',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'If every event is determined by prior causes, then my choices are too. Can I still be said to have free will?'
      },
      {
        id: 'm2',
        role: 'ai',
        content:
                    'That is the classic worry. If determinism is true, each decision follows necessarily from earlier states of the world plus the laws of nature. Compatibilists respond that free will only requires acting on your own desires without coercion, but critics say this redefines free will rather than preserving it.'
      },
      {
        id: 'm3',
        role: 'user',
        content: 'So compatibilism just changes the definition. If I could not have done otherwise, I was not free.'
      },
      {
        id: 'm4',
        role: 'ai',
        content:
                    'You are pointing at the principle of alternate possibilities. If determinism denies the ability to do otherwise, then your conclusion follows.'
      },
      // The prompt and the AI's reply, as they would appear in a real shared chat
      { id: 'm5', role: 'user', content: SUMMARY_PROMPT },
      {
        id: 'm6',
        role: 'ai',
        content:
                    'TAGS: free-will, determinism, compatibilism, philosophy\nABOUT: A discussion of whether free will can exist if every event is causally determined.\nCONCLUSION: The conversation concluded that free will is incompatible with determinism, largely by agreeing with the user that compatibilism only redefines the term.'
      }
    ]
  }
}
