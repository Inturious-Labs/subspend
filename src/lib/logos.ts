import { Logo } from '@/types'

export const logos: Logo[] = [
  // AI Tools
  { key: 'openai', name: 'OpenAI / ChatGPT', category: 'ai', domain: 'openai.com' },
  { key: 'anthropic', name: 'Claude / Anthropic', category: 'ai', domain: 'anthropic.com' },
  { key: 'gemini', name: 'Gemini', category: 'ai', domain: 'gemini.google.com' },
  { key: 'midjourney', name: 'Midjourney', category: 'ai', domain: 'midjourney.com' },
  { key: 'runway', name: 'Runway', category: 'ai', domain: 'runwayml.com' },
  { key: 'elevenlabs', name: 'ElevenLabs', category: 'ai', domain: 'elevenlabs.io' },
  { key: 'cursor', name: 'Cursor', category: 'ai', domain: 'cursor.com' },
  { key: 'github-copilot', name: 'GitHub Copilot', category: 'ai', domain: 'github.com' },
  { key: 'perplexity', name: 'Perplexity', category: 'ai', domain: 'perplexity.ai' },
  { key: 'notion-ai', name: 'Notion AI', category: 'ai', domain: 'notion.so' },
  { key: 'jasper', name: 'Jasper', category: 'ai', domain: 'jasper.ai' },
  { key: 'copy-ai', name: 'Copy.ai', category: 'ai', domain: 'copy.ai' },
  { key: 'replicate', name: 'Replicate', category: 'ai', domain: 'replicate.com' },
  { key: 'huggingface', name: 'Hugging Face', category: 'ai', domain: 'huggingface.co' },

  // Developer Tools
  { key: 'github', name: 'GitHub', category: 'developer', domain: 'github.com' },
  { key: 'vercel', name: 'Vercel', category: 'developer', domain: 'vercel.com' },
  { key: 'netlify', name: 'Netlify', category: 'developer', domain: 'netlify.com' },
  { key: 'aws', name: 'AWS', category: 'developer', domain: 'aws.amazon.com' },
  { key: 'google-cloud', name: 'Google Cloud', category: 'developer', domain: 'cloud.google.com' },
  { key: 'digitalocean', name: 'DigitalOcean', category: 'developer', domain: 'digitalocean.com' },
  { key: 'linode', name: 'Linode', category: 'developer', domain: 'linode.com' },
  { key: 'cloudflare', name: 'Cloudflare', category: 'developer', domain: 'cloudflare.com' },
  { key: 'supabase', name: 'Supabase', category: 'developer', domain: 'supabase.com' },
  { key: 'mongodb', name: 'MongoDB', category: 'developer', domain: 'mongodb.com' },
  { key: 'redis', name: 'Redis', category: 'developer', domain: 'redis.io' },
  { key: 'heroku', name: 'Heroku', category: 'developer', domain: 'heroku.com' },
  { key: 'railway', name: 'Railway', category: 'developer', domain: 'railway.app' },
  { key: 'planetscale', name: 'PlanetScale', category: 'developer', domain: 'planetscale.com' },
  { key: 'docker', name: 'Docker', category: 'developer', domain: 'docker.com' },
  { key: 'linear', name: 'Linear', category: 'developer', domain: 'linear.app' },

  // Productivity
  { key: 'notion', name: 'Notion', category: 'productivity', domain: 'notion.so' },
  { key: 'figma', name: 'Figma', category: 'productivity', domain: 'figma.com' },
  { key: 'canva', name: 'Canva', category: 'productivity', domain: 'canva.com' },
  { key: 'miro', name: 'Miro', category: 'productivity', domain: 'miro.com' },
  { key: 'slack', name: 'Slack', category: 'productivity', domain: 'slack.com' },
  { key: 'zoom', name: 'Zoom', category: 'productivity', domain: 'zoom.us' },
  { key: 'calendly', name: 'Calendly', category: 'productivity', domain: 'calendly.com' },
  { key: 'loom', name: 'Loom', category: 'productivity', domain: 'loom.com' },
  { key: '1password', name: '1Password', category: 'productivity', domain: '1password.com' },
  { key: 'bitwarden', name: 'Bitwarden', category: 'productivity', domain: 'bitwarden.com' },
  { key: 'dropbox', name: 'Dropbox', category: 'productivity', domain: 'dropbox.com' },
  { key: 'google-workspace', name: 'Google Workspace', category: 'productivity', domain: 'workspace.google.com' },
  { key: 'microsoft-365', name: 'Microsoft 365', category: 'productivity', domain: 'microsoft.com' },
  { key: 'asana', name: 'Asana', category: 'productivity', domain: 'asana.com' },
  { key: 'trello', name: 'Trello', category: 'productivity', domain: 'trello.com' },
  { key: 'airtable', name: 'Airtable', category: 'productivity', domain: 'airtable.com' },
  { key: 'todoist', name: 'Todoist', category: 'productivity', domain: 'todoist.com' },
  { key: 'evernote', name: 'Evernote', category: 'productivity', domain: 'evernote.com' },

  // Media & Content
  { key: 'spotify', name: 'Spotify', category: 'media', domain: 'spotify.com' },
  { key: 'netflix', name: 'Netflix', category: 'media', domain: 'netflix.com' },
  { key: 'youtube-premium', name: 'YouTube Premium', category: 'media', domain: 'youtube.com' },
  { key: 'apple-music', name: 'Apple Music', category: 'media', domain: 'apple.com' },
  { key: 'apple-tv', name: 'Apple TV+', category: 'media', domain: 'apple.com' },
  { key: 'disney-plus', name: 'Disney+', category: 'media', domain: 'disneyplus.com' },
  { key: 'hbo-max', name: 'HBO Max', category: 'media', domain: 'max.com' },
  { key: 'amazon-prime', name: 'Amazon Prime', category: 'media', domain: 'amazon.com' },
  { key: 'hulu', name: 'Hulu', category: 'media', domain: 'hulu.com' },
  { key: 'adobe-cc', name: 'Adobe Creative Cloud', category: 'media', domain: 'adobe.com' },
  { key: 'substack', name: 'Substack', category: 'media', domain: 'substack.com' },
  { key: 'medium', name: 'Medium', category: 'media', domain: 'medium.com' },
  { key: 'buttondown', name: 'Buttondown', category: 'media', domain: 'buttondown.email' },
  { key: 'convertkit', name: 'ConvertKit', category: 'media', domain: 'convertkit.com' },
  { key: 'audible', name: 'Audible', category: 'media', domain: 'audible.com' },
  { key: 'kindle-unlimited', name: 'Kindle Unlimited', category: 'media', domain: 'amazon.com' },

  // Social & Professional
  { key: 'x-premium', name: 'X Premium', category: 'social', domain: 'x.com' },
  { key: 'linkedin-premium', name: 'LinkedIn Premium', category: 'social', domain: 'linkedin.com' },
  { key: 'discord-nitro', name: 'Discord Nitro', category: 'social', domain: 'discord.com' },
  { key: 'patreon', name: 'Patreon', category: 'social', domain: 'patreon.com' },
  { key: 'twitch', name: 'Twitch', category: 'social', domain: 'twitch.tv' },
  { key: 'instagram', name: 'Instagram', category: 'social', domain: 'instagram.com' },
  { key: 'tiktok', name: 'TikTok', category: 'social', domain: 'tiktok.com' },
]

export const logosByCategory = logos.reduce((acc, logo) => {
  if (!acc[logo.category]) {
    acc[logo.category] = []
  }
  acc[logo.category].push(logo)
  return acc
}, {} as Record<string, Logo[]>)

export const categoryLabels: Record<string, string> = {
  ai: 'AI Tools',
  developer: 'Developer Tools',
  productivity: 'Productivity',
  media: 'Media & Content',
  social: 'Social & Professional',
}

export function getLogoByKey(key: string): Logo | undefined {
  return logos.find((logo) => logo.key === key)
}

export function getLogoUrl(logo: Logo | undefined): string | null {
  if (!logo?.domain) return null
  return `https://www.google.com/s2/favicons?domain=${logo.domain}&sz=128`
}
