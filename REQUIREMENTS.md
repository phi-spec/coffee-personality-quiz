# Coffee Personality Quiz — Requirements

## Overview
A "What's Your Coffee Personality?" quiz for Basecamp Coffee's loyalty program. Customers answer 6 questions and get a breakdown of their coffee personality with drink recommendations.

---

## Personality → Coffee Pairings (5 types)

| Personality | Coffee | Tagline | Image |
|------------|--------|---------|-------|
| Bold Adventurer | Double Espresso | "You live for intensity" | public/bold-adventurer.jpg |
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" | public/cozy-classic.jpg |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" | public/sweet-enthusiast.jpg |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." | public/zen-minimalist.jpg |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" | public/artisan-snob.jpg |

---

## Result Display Style

**Option B: Show all percentages**
Show all 5 personality types with their percentage breakdown and coffee recommendations. Example: "You're 50% Bold Adventurer, 30% Cozy Classic, 20% Sweet Enthusiast..." with all drink recommendations displayed.

---

## Visual Style

**Warm & Cozy (Style 4)**
- Background: warm cream/sand tones (#f5ede0)
- Card background: soft white (#fdf8f2)
- Accent color: warm brown (#8b5a2b)
- Font: Georgia serif for headings, clean sans-serif for body
- Rounded cards with soft shadows
- Earth tones throughout
- No icons on answer options — text only

---

## Quiz Questions

### Q1: Lifestyle
**"It's Saturday morning. What's your ideal scene?"**
- Sunrise hike with a thermos of black coffee → Bold Adventurer
- Reading in bed with something warm → Cozy Classic
- Brunch with friends, big table, lots of lattes → Sweet Enthusiast
- Slow morning at a café, watching the world → Artisan Snob
- Quiet meditation, then a single perfect cup → Zen Minimalist

### Q2: Pop Culture
**"Pick a Netflix category:"**
- Action & Adventure → Bold Adventurer
- Comfort rewatches (The Office, Friends) → Cozy Classic
- Reality TV & rom-coms → Sweet Enthusiast
- Documentaries & foreign films → Artisan Snob
- Nature & mindfulness content → Zen Minimalist

### Q3: Abstract
**"You're choosing a travel destination:"**
- Patagonia or Iceland — rugged and remote → Bold Adventurer
- A cozy cabin in the mountains → Cozy Classic
- Paris or Rome — culture, food, romance → Sweet Enthusiast
- Japan — precise, beautiful, intentional → Artisan Snob
- Bali or a silent retreat → Zen Minimalist

### Q4: Lifestyle
**"What's your ideal workspace?"**
- Standing desk, motivational poster, cold brew → Bold Adventurer
- Messy desk, candle, mug of something warm → Cozy Classic
- Bright, cheerful, plants everywhere → Sweet Enthusiast
- Perfectly organized, curated objects, pour-over nearby → Artisan Snob
- Minimalist, clean surfaces, nothing unnecessary → Zen Minimalist

### Q5: Pop Culture
**"A friend asks what kind of music you listen to:"**
- Hard rock, hip-hop, anything with energy → Bold Adventurer
- Acoustic, indie folk, lo-fi → Cozy Classic
- Pop, feel-good playlists, whatever's trending → Sweet Enthusiast
- Jazz, classical, vinyl records → Artisan Snob
- Ambient, meditation sounds, or silence → Zen Minimalist

### Q6: Abstract
**"Pick a word that describes you:"**
- Intense → Bold Adventurer
- Warm → Cozy Classic
- Cheerful → Sweet Enthusiast
- Refined → Artisan Snob
- Peaceful → Zen Minimalist

---

## Logic

Each answer maps to one of the 5 personalities. At the end, tally how many answers mapped to each personality, calculate percentages, and display all 5 results ranked from highest to lowest — with the coffee recommendation and image for each.

---

## Images
All downloaded to `public/` folder:
- `public/bold-adventurer.jpg`
- `public/cozy-classic.jpg`
- `public/sweet-enthusiast.jpg`
- `public/zen-minimalist.jpg`
- `public/artisan-snob.jpg`
