import { useState, useEffect, useCallback } from 'react'

// ─── Tarot Data ───────────────────────────────────────────────────────────────

interface TarotCard {
  id: number
  name: string
  arcana: string
  symbol: string
  upright: string
  reversed: string
  uprightKeywords: string[]
  reversedKeywords: string[]
  description: string
  element: string
  planet: string
  color: string
}

const MAJOR_ARCANA: TarotCard[] = [
  {
    id: 0, name: "The Fool", arcana: "0", symbol: "☉", upright: "New beginnings, innocence, spontaneity, a free spirit", reversed: "Naivety, foolishness, recklessness, risk-taking", uprightKeywords: ["beginnings", "innocence", "adventure", "potential"], reversedKeywords: ["recklessness", "chaos", "naivety", "carelessness"], description: "The Fool stands at the precipice of a cliff, about to step into the unknown. He carries only a small bundle, suggesting his lack of worldly possessions, and gazes upward at the sky, blissfully unaware of the danger ahead.", element: "Air", planet: "Uranus", color: "#f0d080"
  },
  {
    id: 1, name: "The Magician", arcana: "I", symbol: "☿", upright: "Manifestation, resourcefulness, power, inspired action", reversed: "Manipulation, poor planning, untapped talents", uprightKeywords: ["willpower", "manifestation", "skill", "concentration"], reversedKeywords: ["manipulation", "cunning", "deceit", "trickery"], description: "The Magician stands before an altar with all four suit symbols — cup, pentacle, sword, and wand. He points one hand to the heavens and the other to the earth, channeling divine energy into the material world.", element: "Air", planet: "Mercury", color: "#c9a84c"
  },
  {
    id: 2, name: "The High Priestess", arcana: "II", symbol: "☽", upright: "Intuition, sacred knowledge, divine feminine, the subconscious", reversed: "Secrets, disconnected from intuition, withdrawal", uprightKeywords: ["intuition", "mystery", "wisdom", "patience"], reversedKeywords: ["secrets", "repression", "withdrawal", "passivity"], description: "The High Priestess sits between two pillars at the entrance to the Temple of Solomon, symbolizing the duality of existence. She holds a Torah scroll and wears a crown with the phases of the moon.", element: "Water", planet: "Moon", color: "#7c3aed"
  },
  {
    id: 3, name: "The Empress", arcana: "III", symbol: "♀", upright: "Femininity, beauty, nature, abundance, nurturing", reversed: "Creative block, dependence, smothering", uprightKeywords: ["abundance", "fertility", "beauty", "sensuality"], reversedKeywords: ["dependence", "smothering", "emptiness", "creative block"], description: "The Empress sits upon a throne of cushioned luxury, surrounded by an abundant wheat field and lush forest. She wears a crown of twelve stars and a gown covered with pomegranates.", element: "Earth", planet: "Venus", color: "#22c55e"
  },
  {
    id: 4, name: "The Emperor", arcana: "IV", symbol: "♂", upright: "Authority, establishment, structure, a father figure", reversed: "Tyranny, rigidity, coldness", uprightKeywords: ["authority", "structure", "control", "leadership"], reversedKeywords: ["tyranny", "domination", "rigidity", "inflexibility"], description: "The Emperor sits on a ram-adorned throne, representing his authority and dominance. He holds an ankh scepter in his right hand and an orb in his left, symbols of his power over the material world.", element: "Fire", planet: "Aries", color: "#ef4444"
  },
  {
    id: 5, name: "The Hierophant", arcana: "V", symbol: "♃", upright: "Spiritual wisdom, religious beliefs, conformity, tradition", reversed: "Personal beliefs, freedom, challenging the status quo", uprightKeywords: ["tradition", "conformity", "morality", "ethics"], reversedKeywords: ["rebellion", "subversiveness", "restriction", "unconventional"], description: "The Hierophant sits on a throne between two pillars, his right hand raised in a two-fingered blessing while he holds a triple scepter in his left. Two monks kneel before him seeking wisdom.", element: "Earth", planet: "Taurus", color: "#c9a84c"
  },
  {
    id: 6, name: "The Lovers", arcana: "VI", symbol: "♊", upright: "Love, harmony, relationships, values, choices", reversed: "Self-love, disharmony, imbalance, misalignment of values", uprightKeywords: ["love", "union", "partnership", "choice"], reversedKeywords: ["imbalance", "misalignment", "disunion", "detachment"], description: "A man and a woman stand beneath the angel Raphael, who blesses them from above. Behind the woman is the Tree of Knowledge; behind the man, the Tree of Life bears twelve flames.", element: "Air", planet: "Gemini", color: "#f0d080"
  },
  {
    id: 7, name: "The Chariot", arcana: "VII", symbol: "♋", upright: "Control, willpower, success, determination, action", reversed: "Self-discipline, opposition, lack of direction", uprightKeywords: ["control", "willpower", "victory", "assertion"], reversedKeywords: ["lack of control", "opposition", "aggression", "no direction"], description: "A warrior sits in a chariot pulled by two sphinxes — one black, one white — representing opposing forces brought under control through sheer force of will. His canopy is set with stars.", element: "Water", planet: "Cancer", color: "#3b82f6"
  },
  {
    id: 8, name: "Strength", arcana: "VIII", symbol: "♌", upright: "Strength, courage, patience, control, compassion", reversed: "Inner strength, self-doubt, low energy, raw emotion", uprightKeywords: ["courage", "patience", "compassion", "inner strength"], reversedKeywords: ["self-doubt", "weakness", "insecurity", "cowardice"], description: "A woman gently holds closed the jaws of a lion. Above her head floats the lemniscate — the infinity symbol. She wears a white robe and a crown of flowers, symbolizing spirit over matter.", element: "Fire", planet: "Leo", color: "#f97316"
  },
  {
    id: 9, name: "The Hermit", arcana: "IX", symbol: "♍", upright: "Soul-searching, introspection, being alone, inner guidance", reversed: "Isolation, loneliness, withdrawal", uprightKeywords: ["introspection", "solitude", "guidance", "inner knowing"], reversedKeywords: ["isolation", "loneliness", "withdrawal", "reclusiveness"], description: "An old man stands alone on a snowy mountain peak, holding a lantern that glows with a six-pointed star. He leans on a staff — a symbol of authority — and wears a gray cloak of invisibility.", element: "Earth", planet: "Virgo", color: "#6b7280"
  },
  {
    id: 10, name: "Wheel of Fortune", arcana: "X", symbol: "☊", upright: "Good luck, karma, life cycles, destiny, a turning point", reversed: "Bad luck, resistance to change, breaking cycles", uprightKeywords: ["luck", "karma", "destiny", "cycles"], reversedKeywords: ["bad luck", "resistance", "setbacks", "delays"], description: "A great wheel revolves in the clouds, inscribed with alchemical symbols. A sphinx sits atop the wheel. A serpent descends on the left while Anubis rises on the right, representing the forces of evolution.", element: "Fire", planet: "Jupiter", color: "#c9a84c"
  },
  {
    id: 11, name: "Justice", arcana: "XI", symbol: "⚖", upright: "Justice, fairness, truth, cause and effect, law", reversed: "Unfairness, lack of accountability, dishonesty", uprightKeywords: ["justice", "fairness", "truth", "integrity"], reversedKeywords: ["injustice", "dishonesty", "unfairness", "bias"], description: "A figure sits on a throne between two pillars, holding a sword upright in one hand and a pair of scales in the other. The sword signifies the logical, well-ordered mind necessary to deliver justice.", element: "Air", planet: "Libra", color: "#c9a84c"
  },
  {
    id: 12, name: "The Hanged Man", arcana: "XII", symbol: "♆", upright: "Pause, surrender, letting go, new perspectives", reversed: "Delays, resistance, stalling, indecision", uprightKeywords: ["suspension", "surrender", "new perspective", "sacrifice"], reversedKeywords: ["stalling", "indecision", "resistance", "delay"], description: "A man hangs upside-down from a T-shaped cross made from living wood. His expression is calm, even serene. One leg is bent behind the other at the knee, forming an inverted figure four.", element: "Water", planet: "Neptune", color: "#3b82f6"
  },
  {
    id: 13, name: "Death", arcana: "XIII", symbol: "♏", upright: "Endings, change, transformation, transition", reversed: "Resistance to change, personal transformation, inner purging", uprightKeywords: ["endings", "transformation", "transition", "change"], reversedKeywords: ["resistance", "inability to change", "fear of endings", "stagnation"], description: "A skeleton in black armor rides a white horse. Before him, all classes of humanity fall — a king lies dead, a bishop prays, a maiden swoons, a child looks on innocently. A rising sun shines between two towers in the distance.", element: "Water", planet: "Scorpio", color: "#1e1630"
  },
  {
    id: 14, name: "Temperance", arcana: "XIV", symbol: "♐", upright: "Balance, moderation, patience, purpose, meaning", reversed: "Imbalance, excess, self-healing, re-alignment", uprightKeywords: ["balance", "moderation", "patience", "harmony"], reversedKeywords: ["imbalance", "excess", "extremes", "discord"], description: "An angel stands with one foot on water and one on land, pouring liquid between two cups in a continuous flow. Wings of white and red-tipped feathers frame the figure, and a triangle within a square marks the chest.", element: "Fire", planet: "Sagittarius", color: "#22c55e"
  },
  {
    id: 15, name: "The Devil", arcana: "XV", symbol: "♑", upright: "Shadow self, attachment, addiction, restriction, sexuality", reversed: "Releasing limiting beliefs, exploring dark thoughts, detachment", uprightKeywords: ["shadow", "addiction", "materialism", "bondage"], reversedKeywords: ["freedom", "release", "reclaiming power", "detachment"], description: "The Devil looms above two human figures chained to his pedestal — yet the chains are loose enough to slip free. Bat wings spread behind him, and an inverted pentagram hangs above his horned head.", element: "Earth", planet: "Capricorn", color: "#dc2626"
  },
  {
    id: 16, name: "The Tower", arcana: "XVI", symbol: "♂", upright: "Sudden change, upheaval, chaos, revelation, awakening", reversed: "Personal transformation, fear of change, averting disaster", uprightKeywords: ["chaos", "upheaval", "revelation", "sudden change"], reversedKeywords: ["averting disaster", "fear of change", "transformation", "delayed change"], description: "A bolt of lightning strikes a tall tower, setting it ablaze. Two figures fall from the crumbling battlements — a man and a woman, both wearing crowns. Twenty-two yods of divine fire fall around them.", element: "Fire", planet: "Mars", color: "#ef4444"
  },
  {
    id: 17, name: "The Star", arcana: "XVII", symbol: "★", upright: "Hope, faith, purpose, renewal, spirituality", reversed: "Lack of faith, despair, self-trust, disconnection", uprightKeywords: ["hope", "faith", "renewal", "inspiration"], reversedKeywords: ["faithlessness", "despair", "discouragement", "insecurity"], description: "A naked woman kneels at the edge of a pool, pouring water onto the earth and into the pool simultaneously. Above her, a large eight-pointed star shines amid seven smaller stars.", element: "Air", planet: "Aquarius", color: "#3b82f6"
  },
  {
    id: 18, name: "The Moon", arcana: "XVIII", symbol: "☽", upright: "Illusion, fear, the unconscious, intuition, dreams", reversed: "Release of fear, repressed emotion, inner confusion", uprightKeywords: ["illusion", "fear", "dreams", "uncertainty"], reversedKeywords: ["confusion", "fear", "misinterpretation", "repression"], description: "A full moon illuminates a path between two towers. A wolf and a dog howl at the moon. A crayfish emerges from the water — symbol of the unconscious mind rising to the surface.", element: "Water", planet: "Pisces", color: "#7c3aed"
  },
  {
    id: 19, name: "The Sun", arcana: "XIX", symbol: "☀", upright: "Positivity, fun, warmth, success, vitality", reversed: "Inner child, feeling down, overly optimistic", uprightKeywords: ["success", "vitality", "joy", "confidence"], reversedKeywords: ["depression", "sadness", "pessimism", "unrealistic"], description: "A radiant sun shines brilliantly in a clear sky. Below, a child rides a white horse, arms outstretched in pure joy. Behind the child stands a row of sunflowers against an orange banner.", element: "Fire", planet: "Sun", color: "#f0d080"
  },
  {
    id: 20, name: "Judgement", arcana: "XX", symbol: "♦", upright: "Judgement, rebirth, inner calling, absolution", reversed: "Self-doubt, inner critic, ignoring the call", uprightKeywords: ["reflection", "reckoning", "awakening", "absolution"], reversedKeywords: ["self-doubt", "refusal", "inner critic", "self-judgment"], description: "An angel — thought to be Gabriel — blows a trumpet from which hangs a white flag bearing a red cross. Below, men, women, and children of all ages rise from their graves, arms outstretched in supplication.", element: "Fire", planet: "Pluto", color: "#c9a84c"
  },
  {
    id: 21, name: "The World", arcana: "XXI", symbol: "♄", upright: "Completion, integration, accomplishment, travel", reversed: "Seeking personal closure, short-cuts, delays", uprightKeywords: ["completion", "wholeness", "achievement", "fulfillment"], reversedKeywords: ["incompletion", "stagnation", "shortcuts", "delayed success"], description: "A dancing figure is wrapped in a purple cloth within an oval laurel wreath. The four corners of the card bear a lion, a bull, an eagle, and a human — the four fixed signs of the zodiac and four evangelists.", element: "Earth", planet: "Saturn", color: "#7c3aed"
  },
]

// ─── Card Back Pattern ────────────────────────────────────────────────────────

function CardBackSVG() {
  return (
    <svg
      viewBox="0 0 200 320"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      <defs>
        <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#1e1630" />
          <stop offset="100%" stopColor="#0a0812" />
        </radialGradient>
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#c9a84c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="200" height="320" rx="8" fill="url(#bgGrad)" />
      <rect x="8" y="8" width="184" height="304" rx="6" fill="none" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.5" />
      <rect x="14" y="14" width="172" height="292" rx="4" fill="none" stroke="#7c3aed" strokeWidth="0.4" strokeOpacity="0.4" />

      {/* Ornamental corners */}
      {[[16,16],[184,16],[16,304],[184,304]].map(([cx,cy], i) => (
        <g key={i} transform={`translate(${cx},${cy})`}>
          <circle r="4" fill="#c9a84c" fillOpacity="0.8" />
          <circle r="7" fill="none" stroke="#c9a84c" strokeWidth="0.5" strokeOpacity="0.4" />
          <circle r="10" fill="none" stroke="#c9a84c" strokeWidth="0.3" strokeOpacity="0.2" />
        </g>
      ))}

      {/* Central mandala */}
      <g transform="translate(100,160)">
        <circle r="50" fill="url(#starGlow)" />
        <circle r="40" fill="none" stroke="#c9a84c" strokeWidth="0.5" strokeOpacity="0.6" />
        <circle r="28" fill="none" stroke="#7c3aed" strokeWidth="0.5" strokeOpacity="0.5" />
        <circle r="16" fill="none" stroke="#c9a84c" strokeWidth="0.8" strokeOpacity="0.7" />
        <circle r="5" fill="#c9a84c" fillOpacity="0.9" />

        {/* 8-pointed star */}
        {Array.from({length:8}).map((_,i) => {
          const angle = (i * 45 * Math.PI) / 180
          const x1 = Math.cos(angle) * 10
          const y1 = Math.sin(angle) * 10
          const x2 = Math.cos(angle) * 40
          const y2 = Math.sin(angle) * 40
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9a84c" strokeWidth="0.6" strokeOpacity="0.5" />
        })}

        {/* Petals */}
        {Array.from({length:6}).map((_,i) => {
          const angle = (i * 60 * Math.PI) / 180
          const px = Math.cos(angle) * 28
          const py = Math.sin(angle) * 28
          return <circle key={i} cx={px} cy={py} r="6" fill="none" stroke="#7c3aed" strokeWidth="0.5" strokeOpacity="0.6" />
        })}
      </g>

      {/* Scattered stars */}
      {[[30,40],[170,40],[30,280],[170,280],[50,100],[150,100],[50,220],[150,220],[100,60],[100,260]].map(([sx,sy],i) => (
        <circle key={i} cx={sx} cy={sy} r="1.2" fill="#c9a84c" fillOpacity={0.3 + (i % 4) * 0.15} />
      ))}

      {/* Top/bottom text */}
      <text x="100" y="36" textAnchor="middle" fontFamily="Georgia,serif" fontSize="7" fill="#c9a84c" fillOpacity="0.5" letterSpacing="3">✦  ARCANA  ✦</text>
      <text x="100" y="292" textAnchor="middle" fontFamily="Georgia,serif" fontSize="7" fill="#c9a84c" fillOpacity="0.5" letterSpacing="3">✦  ARCANA  ✦</text>
    </svg>
  )
}

// ─── Card Face ────────────────────────────────────────────────────────────────

function CardFaceSVG({ card, reversed = false }: { card: TarotCard; reversed?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 320"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ transform: reversed ? 'rotate(180deg)' : undefined }}
    >
      <defs>
        <radialGradient id={`fg-${card.id}`} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#1e1630" />
          <stop offset="100%" stopColor="#08060f" />
        </radialGradient>
        <radialGradient id={`glow-${card.id}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={card.color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={card.color} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="200" height="320" rx="8" fill={`url(#fg-${card.id})`} />
      <rect x="6" y="6" width="188" height="308" rx="6" fill="none" stroke={card.color} strokeWidth="1" strokeOpacity="0.5" />
      <rect x="11" y="11" width="178" height="298" rx="5" fill="none" stroke={card.color} strokeWidth="0.4" strokeOpacity="0.3" />

      {/* Top arcana number */}
      <text x="20" y="28" fontFamily="Georgia,serif" fontSize="11" fill={card.color} fillOpacity="0.9" fontWeight="bold">{card.arcana}</text>
      <text x="180" y="28" textAnchor="end" fontFamily="Georgia,serif" fontSize="11" fill={card.color} fillOpacity="0.9" fontWeight="bold">{card.arcana}</text>

      {/* Central symbol area */}
      <rect x="30" y="40" width="140" height="170" rx="4" fill={card.color} fillOpacity="0.06" />
      <circle cx="100" cy="125" r="55" fill={`url(#glow-${card.id})`} />

      {/* Main symbol */}
      <text x="100" y="145" textAnchor="middle" fontSize="60" fill={card.color} fillOpacity="0.85">{card.symbol}</text>

      {/* Element + planet */}
      <text x="100" y="196" textAnchor="middle" fontFamily="Georgia,serif" fontSize="7.5" fill={card.color} fillOpacity="0.5" letterSpacing="2">{card.element.toUpperCase()} · {card.planet.toUpperCase()}</text>

      {/* Decorative lines */}
      <line x1="30" y1="220" x2="170" y2="220" stroke={card.color} strokeWidth="0.5" strokeOpacity="0.3" />
      <circle cx="100" cy="220" r="3" fill={card.color} fillOpacity="0.4" />
      <line x1="30" y1="220" x2="97" y2="220" stroke={card.color} strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="103" y1="220" x2="170" y2="220" stroke={card.color} strokeWidth="0.5" strokeOpacity="0.3" />

      {/* Card name */}
      <text x="100" y="244" textAnchor="middle" fontFamily="Georgia,serif" fontSize="10.5" fill={card.color} letterSpacing="1.5" fontWeight="bold">{card.name.toUpperCase()}</text>

      {/* Keywords */}
      <text x="100" y="260" textAnchor="middle" fontFamily="Georgia,serif" fontSize="7" fill={card.color} fillOpacity="0.55" letterSpacing="0.5">{card.uprightKeywords.slice(0,3).join(' · ')}</text>

      {/* Bottom corners */}
      {[[18,302],[182,302]].map(([cx,cy],i) => (
        <g key={i}><circle cx={cx} cy={cy} r="3" fill={card.color} fillOpacity="0.5" /><circle cx={cx} cy={cy} r="5.5" fill="none" stroke={card.color} strokeWidth="0.5" strokeOpacity="0.3" /></g>
      ))}
    </svg>
  )
}

// ─── Particle Stars ───────────────────────────────────────────────────────────

function StarField() {
  const stars = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.5 + 0.5,
    delay: Math.random() * 4,
    duration: Math.random() * 3 + 2,
  }))
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {stars.map(s => (
        <div
          key={s.id}
          className="absolute rounded-full bg-amber-200"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            opacity: 0.15,
            animation: `twinkle ${s.duration}s ${s.delay}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}

// ─── Daily Draw ───────────────────────────────────────────────────────────────

function getDailyCard(): { card: TarotCard; reversed: boolean } {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  const idx = seed % MAJOR_ARCANA.length
  const reversed = (seed % 7) < 3
  return { card: MAJOR_ARCANA[idx], reversed }
}

type View = 'daily' | 'spread' | 'library' | 'detail'

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<View>('daily')
  const [dailyFlipped, setDailyFlipped] = useState(false)
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null)
  const [spreadCards, setSpreadCards] = useState<{ card: TarotCard; reversed: boolean }[]>([])
  const [spreadFlipped, setSpreadFlipped] = useState<boolean[]>([false, false, false])
  const [librarySearch, setLibrarySearch] = useState('')

  const { card: dailyCard, reversed: dailyReversed } = getDailyCard()

  const drawSpread = useCallback(() => {
    const shuffled = [...MAJOR_ARCANA].sort(() => Math.random() - 0.5)
    setSpreadCards(shuffled.slice(0, 3).map(c => ({ card: c, reversed: Math.random() < 0.3 })))
    setSpreadFlipped([false, false, false])
  }, [])

  useEffect(() => {
    if (view === 'spread' && spreadCards.length === 0) drawSpread()
  }, [view, spreadCards.length, drawSpread])

  const filteredCards = MAJOR_ARCANA.filter(c =>
    c.name.toLowerCase().includes(librarySearch.toLowerCase()) ||
    c.uprightKeywords.some(k => k.toLowerCase().includes(librarySearch.toLowerCase()))
  )

  const openDetail = (card: TarotCard) => {
    setSelectedCard(card)
    setView('detail')
  }

  // Date display
  const today = new Date()
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div className="min-h-screen relative font-body" style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a103a 0%, #0a0812 60%)' }}>
      <StarField />

      {/* Header */}
      <header className="relative z-10 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl tracking-widest text-gold-shimmer" style={{ letterSpacing: '0.25em' }}>
              ARCANA
            </h1>
            <p className="text-xs tracking-widest mt-0.5" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>
              TAROT · ORACLE · WISDOM
            </p>
          </div>
          <nav className="flex gap-1">
            {(['daily', 'spread', 'library'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className="font-display px-4 py-2 text-xs tracking-widest transition-all duration-200 rounded"
                style={{
                  letterSpacing: '0.18em',
                  color: view === v ? 'var(--primary)' : 'var(--muted-foreground)',
                  background: view === v ? 'rgba(201,168,76,0.1)' : 'transparent',
                  border: `1px solid ${view === v ? 'rgba(201,168,76,0.3)' : 'transparent'}`,
                }}
              >
                {v.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-12">

        {/* ── Daily Draw ── */}
        {view === 'daily' && (
          <div>
            <div className="text-center mb-12">
              <p className="font-display text-xs tracking-widest mb-3" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.3em' }}>
                ✦ {dateStr.toUpperCase()} ✦
              </p>
              <h2 className="font-display text-4xl mb-3 text-gold-shimmer" style={{ letterSpacing: '0.12em' }}>
                Your Daily Card
              </h2>
              <p className="max-w-md mx-auto text-base" style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}>
                Each dawn draws a new card from the ether. Let it guide your day's intention.
              </p>
            </div>

            <div className="flex flex-col items-center gap-10">
              {/* Card */}
              <div
                className="card-scene cursor-pointer"
                style={{ width: 220, height: 352 }}
                onClick={() => setDailyFlipped(f => !f)}
              >
                <div className={`card-inner float ${dailyFlipped ? 'flipped' : ''}`} style={{ width: 220, height: 352 }}>
                  {/* Front = back pattern */}
                  <div className="card-face" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 40px rgba(124,58,237,0.2)' }}>
                    <CardBackSVG />
                  </div>
                  {/* Back = card face shown when flipped */}
                  <div className="card-face card-back glow-gold" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 60px rgba(201,168,76,0.25)' }}>
                    <CardFaceSVG card={dailyCard} reversed={false} />
                  </div>
                </div>
              </div>

              {!dailyFlipped && (
                <div className="text-center">
                  <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>Click the card to reveal your reading</p>
                  <div className="w-12 mx-auto" style={{ borderTop: '1px solid var(--border)' }} />
                </div>
              )}

              {dailyFlipped && (
                <div className="max-w-xl w-full text-center">
                  <div className="mb-2 font-display text-xs tracking-widest" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.25em' }}>
                    {dailyCard.arcana} · {dailyCard.element} · {dailyCard.planet}
                  </div>
                  <h3 className="font-display text-3xl mb-1" style={{ color: 'var(--primary)', letterSpacing: '0.1em' }}>
                    {dailyCard.name}
                  </h3>
                  {dailyReversed && (
                    <span className="inline-block font-display text-xs tracking-widest px-3 py-1 mb-4 rounded" style={{ color: 'var(--accent-foreground)', background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)', letterSpacing: '0.2em' }}>
                      REVERSED
                    </span>
                  )}

                  <p className="text-lg mb-6 italic leading-relaxed" style={{ color: 'var(--foreground)', opacity: 0.85 }}>
                    {dailyReversed ? dailyCard.reversed : dailyCard.upright}
                  </p>

                  <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--muted-foreground)', lineHeight: 1.8 }}>
                    {dailyCard.description}
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {(dailyReversed ? dailyCard.reversedKeywords : dailyCard.uprightKeywords).map(kw => (
                      <span key={kw} className="font-display text-xs tracking-widest px-3 py-1.5 rounded" style={{ color: 'var(--primary)', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', letterSpacing: '0.15em' }}>
                        {kw.toUpperCase()}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => openDetail(dailyCard)}
                    className="font-display text-xs tracking-widest px-8 py-3 rounded transition-all duration-200 hover:opacity-90"
                    style={{ color: 'var(--primary-foreground)', background: 'var(--primary)', letterSpacing: '0.2em' }}
                  >
                    FULL CARD MEANING
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Three-Card Spread ── */}
        {view === 'spread' && (
          <div>
            <div className="text-center mb-12">
              <h2 className="font-display text-4xl mb-3 text-gold-shimmer" style={{ letterSpacing: '0.12em' }}>
                Three-Card Spread
              </h2>
              <p className="max-w-md mx-auto text-base mb-6" style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}>
                Past · Present · Future. Tap each card to reveal its message.
              </p>
              <button
                onClick={drawSpread}
                className="font-display text-xs tracking-widest px-7 py-2.5 rounded transition-all duration-200 hover:opacity-80"
                style={{ color: 'var(--primary)', background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.3)', letterSpacing: '0.2em' }}
              >
                ✦ NEW SPREAD
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-12">
              {spreadCards.map((sc, i) => (
                <div key={i} className="flex flex-col items-center gap-4">
                  <p className="font-display text-xs tracking-widest" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.25em' }}>
                    {['PAST', 'PRESENT', 'FUTURE'][i]}
                  </p>
                  <div
                    className="card-scene cursor-pointer"
                    style={{ width: '100%', maxWidth: 180, height: 290 }}
                    onClick={() => setSpreadFlipped(f => { const n = [...f]; n[i] = !n[i]; return n })}
                  >
                    <div className={`card-inner ${spreadFlipped[i] ? 'flipped' : ''}`} style={{ width: '100%', height: 290 }}>
                      <div className="card-face" style={{ boxShadow: '0 15px 40px rgba(0,0,0,0.7)' }}>
                        <CardBackSVG />
                      </div>
                      <div className="card-face card-back" style={{ boxShadow: '0 15px 40px rgba(0,0,0,0.7), 0 0 40px rgba(201,168,76,0.15)' }}>
                        <CardFaceSVG card={sc.card} reversed={false} />
                      </div>
                    </div>
                  </div>
                  {spreadFlipped[i] && (
                    <div className="text-center">
                      <h3 className="font-display text-sm mb-1" style={{ color: 'var(--primary)', letterSpacing: '0.1em' }}>{sc.card.name}</h3>
                      {sc.reversed && <p className="font-display text-xs mb-2" style={{ color: 'var(--accent-foreground)', letterSpacing: '0.15em' }}>REVERSED</p>}
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)', lineHeight: 1.7 }}>
                        {sc.reversed ? sc.card.reversed : sc.card.upright}
                      </p>
                      <button
                        onClick={() => openDetail(sc.card)}
                        className="mt-3 font-display text-xs tracking-widest hover:opacity-70 transition-opacity"
                        style={{ color: 'var(--primary)', letterSpacing: '0.15em' }}
                      >
                        LEARN MORE →
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── Library ── */}
        {view === 'library' && (
          <div>
            <div className="text-center mb-10">
              <h2 className="font-display text-4xl mb-3 text-gold-shimmer" style={{ letterSpacing: '0.12em' }}>
                Major Arcana
              </h2>
              <p className="max-w-md mx-auto text-base mb-6" style={{ color: 'var(--muted-foreground)' }}>
                The twenty-two cards of the Major Arcana depict the soul's journey through the world.
              </p>
              <input
                type="text"
                placeholder="Search by name or keyword…"
                value={librarySearch}
                onChange={e => setLibrarySearch(e.target.value)}
                className="font-body text-sm px-5 py-3 rounded outline-none w-72 transition-all duration-200"
                style={{
                  background: 'var(--muted)',
                  color: 'var(--foreground)',
                  border: '1px solid var(--border)',
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={e => e.target.style.borderColor = 'rgba(201,168,76,0.5)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
            </div>

            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
              {filteredCards.map(card => (
                <button
                  key={card.id}
                  onClick={() => openDetail(card)}
                  className="text-left p-5 rounded-lg transition-all duration-200 group"
                  style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.4)'; (e.currentTarget as HTMLElement).style.background = 'rgba(201,168,76,0.04)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.background = 'var(--card)' }}
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ background: `${card.color}18`, border: `1px solid ${card.color}44` }}>
                      {card.symbol}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display text-xs" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.15em' }}>{card.arcana}</span>
                        <span className="font-display text-sm font-semibold" style={{ color: 'var(--primary)', letterSpacing: '0.08em' }}>{card.name}</span>
                      </div>
                      <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'var(--muted-foreground)' }}>
                        {card.upright}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {card.uprightKeywords.slice(0, 3).map(kw => (
                          <span key={kw} className="font-display text-xs px-2 py-0.5 rounded" style={{ color: card.color, background: `${card.color}12`, fontSize: '0.65rem', letterSpacing: '0.1em' }}>
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--muted-foreground)' }}>→</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Card Detail ── */}
        {view === 'detail' && selectedCard && (
          <div>
            <button
              type="button"
              onClick={() => setView('library')}
              className="mb-10 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2 font-display text-sm font-bold tracking-widest text-primary-foreground shadow-[0_0_20px_rgba(201,168,76,0.25)] hover:bg-[#f0d080] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:transition-colors"
            >
              <span aria-hidden="true">←</span>
              BACK TO ARCANA
            </button>

            <div className="grid gap-12" style={{ gridTemplateColumns: '220px 1fr' }}>
              {/* Card visual */}
              <div>
                <div className="sticky top-8">
                  <div style={{ width: 220, height: 352, boxShadow: '0 30px 80px rgba(0,0,0,0.9), 0 0 60px rgba(201,168,76,0.2)', borderRadius: 8 }}>
                    <CardFaceSVG card={selectedCard} reversed={false} />
                  </div>
                  <div className="mt-6 text-center">
                    <p className="font-display text-xs tracking-widest" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>
                      {selectedCard.element} · {selectedCard.planet}
                    </p>
                  </div>
                </div>
              </div>

              {/* Detail content */}
              <div>
                <div className="mb-2 font-display text-sm tracking-widest" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.25em' }}>
                  MAJOR ARCANA · {selectedCard.arcana}
                </div>
                <h2 className="font-display text-5xl mb-8" style={{ color: 'var(--primary)', letterSpacing: '0.1em', lineHeight: 1.1 }}>
                  {selectedCard.name}
                </h2>

                <p className="text-base leading-relaxed mb-10" style={{ color: 'var(--foreground)', lineHeight: 1.85, opacity: 0.9 }}>
                  {selectedCard.description}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="p-5 rounded-lg" style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)' }}>
                    <h4 className="font-display text-xs tracking-widest mb-3" style={{ color: 'var(--primary)', letterSpacing: '0.2em' }}>✦ UPRIGHT</h4>
                    <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--foreground)', opacity: 0.85, lineHeight: 1.7 }}>
                      {selectedCard.upright}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCard.uprightKeywords.map(kw => (
                        <span key={kw} className="font-display text-xs px-2 py-1 rounded" style={{ color: 'var(--primary)', background: 'rgba(201,168,76,0.1)', letterSpacing: '0.12em' }}>
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-5 rounded-lg" style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.2)' }}>
                    <h4 className="font-display text-xs tracking-widest mb-3" style={{ color: 'var(--accent-foreground)', letterSpacing: '0.2em' }}>↓ REVERSED</h4>
                    <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--foreground)', opacity: 0.85, lineHeight: 1.7 }}>
                      {selectedCard.reversed}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCard.reversedKeywords.map(kw => (
                        <span key={kw} className="font-display text-xs px-2 py-1 rounded" style={{ color: 'var(--accent-foreground)', background: 'rgba(124,58,237,0.1)', letterSpacing: '0.12em' }}>
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 rounded-lg" style={{ background: 'var(--muted)', border: '1px solid var(--border)' }}>
                  <h4 className="font-display text-xs tracking-widest mb-4" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>CORRESPONDENCES</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {[['Element', selectedCard.element], ['Planet / Sign', selectedCard.planet], ['Arcana Number', selectedCard.arcana]].map(([label, val]) => (
                      <div key={label} className="flex justify-between">
                        <span style={{ color: 'var(--muted-foreground)' }}>{label}</span>
                        <span className="font-display" style={{ color: 'var(--foreground)', letterSpacing: '0.08em' }}>{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-10 mt-20 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="font-display text-xs tracking-widest" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.25em' }}>
          ✦ &nbsp; THE MYSTERIES AWAIT &nbsp; ✦
        </p>
      </footer>
    </div>
  )
}
