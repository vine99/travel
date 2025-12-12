# Target - Travel Recommendation System

**Tagline:** Stop searching. Start hitting the mark.

## The Problem with Traditional Recommendations

Traditional travel recommendation systems fail because they rely on metadata:
- "You liked Rome, so you'll like Athens" (same region)
- "You visited Paris, try London" (same category: European capitals)
- These are **surface-level** connections

## The Target Solution: Semantic Triangulation

### The Mechanism

Instead of single-input recommendations, Target requires **2-3 "Anchor Destinations"** to work.

#### Example:
- **Anchor 1:** Rome, Italy (Historic wanderer)
- **Anchor 2:** Kyoto, Japan (Zen seeker)

**Traditional System Would Suggest:**
- Athens (because you liked Rome)
- Tokyo (because you liked Kyoto)

**Target Calculates:**
- The **semantic vector** between your anchors
- The overlapping vibe: *"Contemplative cultural pilgrim seeking spiritual connection through ancient places"*

**Target Suggests:**
- **Bullseye:** Varanasi, India (perfect intersection of spiritual + historic + contemplative)
- **Adjacent:** Prague, Czech Republic (strong on contemplative + historic, lighter on spiritual)
- **Overtone:** Scottish Highlands (different genre entirely, but same melancholic + contemplative frequency)

## The Three Rings

### 🎯 Bullseye (Center Ring)
**"Scary Good Matches"**

These destinations sit at the exact mathematical intersection of your anchors' vibes. They share the same emotional signature.

### 🟠 Inner Ring (Adjacent)
**"Similar Vibe, Slight Variation"**

These destinations capture the main vibe but lean harder in one direction, or change one key element (urban vs. rural, etc.)

### 🔵 Outer Ring (Overtones)
**"Different Genre, Same Soul"**

This is the magic. These recommendations might look completely different on the surface (different continent, different culture), but they **resonate on the same fundamental frequencies**.

Like Kendrick Lamar recommended for someone who loves Miles Davis + Radiohead - different genre, identical creative DNA.

## The Killer Feature: "Why it Landed"

When you tap any destination on the target, you see:

**Why it's a Bullseye:**
> "Varanasi sits at the perfect intersection of Rome + Kyoto. It shares the spiritual, contemplative, cultural qualities you're seeking. This is the exact emotional signature you defined."

**Why it's Overtone:**
> "Scottish Highlands is a harmonic overtone of your anchors. While it may seem different on the surface, it resonates on the same fundamental frequencies: melancholic, contemplative, solitude. This is the same note, just played in a different octave."

## Technical Architecture

### Semantic Vectors
Each destination has 10 dimensional vectors:
- solitude (0-1)
- adventure (0-1)
- cultural (0-1)
- melancholic (0-1)
- authentic (0-1)
- urban (0-1)
- spiritual (0-1)
- artistic (0-1)
- contemplative (0-1)
- sensory (0-1)

### The Algorithm

1. **Vector Averaging**: Calculate average vector from 2-3 anchors
2. **Cosine Similarity**: Measure similarity between target vector and all destinations
3. **Ring Classification**:
   - Bullseye: 0.85+ similarity
   - Inner: 0.70-0.85 similarity
   - Overtone: Lower overall similarity BUT high resonance on 2+ key dimensions

### The Overtone Detection
This is the genius. A destination qualifies as an "overtone" if:
- It has **2+ dimensions** where both target and destination are high (0.7+)
- OR both are low (0.3-)
- This captures "different but resonant" matches

Example:
- Scottish Highlands + Antarctica might seem unrelated
- But both are: high solitude, high melancholic, high contemplative, low urban
- They're overtones - same frequency, different pitch

## Why This Beats Goodreads, StoryGraph, Spotify

| Feature | Traditional | Target |
|---------|------------|--------|
| Input | Single items, star ratings | Combinations to define a vibe |
| Output | Flat, endless list | Prioritized bullseye visual |
| Logic | "People who bought X also bought Y" | "The emotional signature of X + Y equals Z" |
| Explanation | None. Just the description | Shows WHY it fits your specific taste |

## How to Use

1. Visit `target.html`
2. Select 2-3 anchor destinations that captured a feeling you want to find again
3. Click "Find My Target"
4. Explore the bullseye visualization
5. Click any destination to see "Why it Landed"

## The Vision

This system demonstrates how AI should work:
- **Concrete, not abstract**: You see exactly why something was recommended
- **Nuanced, not binary**: Three rings of match quality
- **Discovery, not confirmation**: The overtones introduce you to things you'd never search for
- **Explainable**: Every recommendation comes with clear reasoning

## Future Enhancements

- Real LLM integration for even richer explanations
- User feedback loop to refine vectors
- Seasonal/temporal dimensions (summer vs. winter vibes)
- Budget/accessibility vectors
- Social dimensions (solo vs. group travel)

---

**Built with semantic vectors, cosine similarity, and a deep understanding of how humans actually make decisions.**
