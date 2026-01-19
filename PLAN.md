# Subspend - Implementation Plan

## Product Vision
A dead-simple subscription tracker for the AI era. No bank connections, no expense categorization complexity - just logos and monthly costs.

## User Decisions
- **Data storage:** Cloud sync across devices
- **Authentication:** Social login (Google/Apple)
- **Timeline:** Speed (1-2 weeks MVP)

## Platform Strategy
**PWA website first** → Native apps later if traction warrants

Why PWA:
- Single codebase, works on all devices
- Fastest to launch (aligns with 1-2 week timeline)
- No app store delays
- Easy viral sharing via links
- Can be "installed" on mobile home screen

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (Google + Apple OAuth) |
| Hosting | Vercel |
| Domain | subspend.xyz |

## MVP Features (Week 1-2)

### Must Have
1. **Google/Apple sign-in** - One-tap authentication
2. **Logo library** - 50+ popular SaaS logos (AI tools, productivity, media)
3. **Add subscription** - Tap logo → enter amount → done
4. **Monthly total** - Big prominent number at top
5. **List view** - All subscriptions with logos and amounts
6. **Edit/delete** - Swipe or tap to modify
7. **Responsive design** - Works on mobile and desktop

### Nice to Have (if time permits)
- PWA install prompt
- Annual vs monthly toggle
- Category grouping (AI, Media, Productivity)
- Dark mode

## Project Structure

```
subspend/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing/dashboard
│   │   ├── layout.tsx            # Root layout
│   │   ├── login/page.tsx        # Auth page
│   │   └── api/
│   │       └── subscriptions/    # API routes
│   ├── components/
│   │   ├── SubscriptionCard.tsx
│   │   ├── AddSubscription.tsx
│   │   ├── LogoPicker.tsx
│   │   ├── MonthlyTotal.tsx
│   │   └── AuthButton.tsx
│   ├── lib/
│   │   ├── supabase.ts           # Supabase client
│   │   └── logos.ts              # Logo registry
│   └── types/
│       └── index.ts
├── public/
│   └── logos/                    # SaaS logo images
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Database Schema

```sql
-- Users table (managed by Supabase Auth)

-- Subscriptions table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  service_name TEXT NOT NULL,
  logo_key TEXT,                  -- References logo in our library
  custom_logo_url TEXT,           -- For custom entries
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT DEFAULT 'USD',
  billing_cycle TEXT DEFAULT 'monthly',  -- monthly, yearly
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS policies for user data isolation
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only see own subscriptions"
  ON subscriptions FOR ALL
  USING (auth.uid() = user_id);
```

## Implementation Steps

### Phase 1: Project Setup (Day 1)
- [ ] Initialize Next.js project with TypeScript
- [ ] Configure Tailwind CSS
- [ ] Set up Supabase project
- [ ] Configure Google OAuth in Supabase
- [ ] Configure Apple OAuth in Supabase
- [ ] Create database schema
- [ ] Set up environment variables

### Phase 2: Authentication (Day 2)
- [ ] Implement Supabase auth client
- [ ] Create login page with social buttons
- [ ] Add auth middleware/protection
- [ ] Handle auth state in app

### Phase 3: Core Features (Days 3-5)
- [ ] Build logo library (curate 50+ logos)
- [ ] Create LogoPicker component
- [ ] Build AddSubscription modal/form
- [ ] Implement subscription CRUD API routes
- [ ] Build SubscriptionCard component
- [ ] Create main dashboard with list view
- [ ] Add MonthlyTotal component

### Phase 4: Polish & Deploy (Days 6-7)
- [ ] Mobile-responsive styling
- [ ] Loading states and error handling
- [ ] Connect domain subspend.xyz to Vercel
- [ ] Deploy to production
- [ ] Test end-to-end flow

## Initial Logo Library (Priority Services)

**AI Tools:** OpenAI/ChatGPT, Claude/Anthropic, Gemini, Midjourney, Runway, ElevenLabs, Cursor, GitHub Copilot, Perplexity, Notion AI

**Developer Tools:** GitHub, Vercel, Netlify, AWS, Google Cloud, DigitalOcean, Cloudflare, Supabase, MongoDB, Redis

**Productivity:** Notion, Linear, Figma, Canva, Miro, Slack, Zoom, Calendly, Loom, 1Password

**Media/Content:** Spotify, Netflix, YouTube Premium, Apple Music, Adobe CC, Substack, Medium, Buttondown, ConvertKit

**Social/Professional:** X Premium, LinkedIn Premium, Discord Nitro, Patreon

## Verification Plan
1. Create account via Google OAuth
2. Add 3-5 subscriptions from logo library
3. Verify monthly total calculates correctly
4. Edit a subscription amount
5. Delete a subscription
6. Log out and log back in - verify data persists
7. Test on mobile browser
8. Test "Add to Home Screen" on iOS/Android

## Git Workflow
- Create feature branch before coding
- Use SSH host `github-zire` for remote
- Git identity: Herbert Yang <hello@herbertyang.xyz>
- PR to main when ready
