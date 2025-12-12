// Destination Database with Semantic Vectors
// Each destination has "vibes" that can be mathematically combined

const DESTINATIONS = [
    {
        id: 1,
        name: "Rome, Italy",
        subtitle: "Ancient meets modern",
        vibe: "Historic wanderer",
        image: "assets/img/vatican_museums.jpg",
        vectors: {
            solitude: 0.3,
            adventure: 0.6,
            cultural: 0.9,
            melancholic: 0.4,
            authentic: 0.8,
            urban: 0.9,
            spiritual: 0.7,
            artistic: 0.9,
            contemplative: 0.6,
            sensory: 0.8
        },
        description: "Cobblestone streets, ancient ruins, and the weight of history in every corner."
    },
    {
        id: 2,
        name: "Kyoto, Japan",
        subtitle: "Temples and traditions",
        vibe: "Zen seeker",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400",
        vectors: {
            solitude: 0.7,
            adventure: 0.4,
            cultural: 0.95,
            melancholic: 0.6,
            authentic: 0.9,
            urban: 0.6,
            spiritual: 0.95,
            artistic: 0.8,
            contemplative: 0.9,
            sensory: 0.7
        },
        description: "Ancient temples, zen gardens, and the quiet pursuit of beauty in simplicity."
    },
    {
        id: 3,
        name: "Patagonia, Argentina",
        subtitle: "Edge of the world",
        vibe: "Wilderness pilgrim",
        image: "https://images.unsplash.com/photo-1501686637-b7aa9c48a882?w=400",
        vectors: {
            solitude: 0.95,
            adventure: 0.95,
            cultural: 0.2,
            melancholic: 0.7,
            authentic: 0.9,
            urban: 0.1,
            spiritual: 0.6,
            artistic: 0.4,
            contemplative: 0.8,
            sensory: 0.85
        },
        description: "Raw nature, glacial winds, and the humbling vastness of untamed wilderness."
    },
    {
        id: 4,
        name: "Marrakech, Morocco",
        subtitle: "Sensory overload",
        vibe: "Spice route traveler",
        image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=400",
        vectors: {
            solitude: 0.2,
            adventure: 0.8,
            cultural: 0.85,
            melancholic: 0.3,
            authentic: 0.85,
            urban: 0.7,
            spiritual: 0.6,
            artistic: 0.7,
            contemplative: 0.4,
            sensory: 0.95
        },
        description: "Vibrant souks, exotic spices, and the intoxicating chaos of ancient medinas."
    },
    {
        id: 5,
        name: "Iceland Ring Road",
        subtitle: "Fire and ice",
        vibe: "Nordic wanderer",
        image: "https://images.unsplash.com/photo-1504829857797-ddff29c27927?w=400",
        vectors: {
            solitude: 0.85,
            adventure: 0.9,
            cultural: 0.4,
            melancholic: 0.8,
            authentic: 0.95,
            urban: 0.2,
            spiritual: 0.7,
            artistic: 0.6,
            contemplative: 0.85,
            sensory: 0.9
        },
        description: "Otherworldly landscapes, volcanic deserts, and the haunting beauty of isolation."
    },
    {
        id: 6,
        name: "Paris, France",
        subtitle: "City of lights",
        vibe: "Romantic flaneur",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400",
        vectors: {
            solitude: 0.4,
            adventure: 0.5,
            cultural: 0.9,
            melancholic: 0.5,
            authentic: 0.6,
            urban: 0.95,
            spiritual: 0.3,
            artistic: 0.95,
            contemplative: 0.6,
            sensory: 0.85
        },
        description: "Café culture, artistic legacy, and the timeless romance of boulevard strolls."
    },
    {
        id: 7,
        name: "Varanasi, India",
        subtitle: "Sacred chaos",
        vibe: "Spiritual seeker",
        image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=400",
        vectors: {
            solitude: 0.3,
            adventure: 0.7,
            cultural: 0.95,
            melancholic: 0.6,
            authentic: 0.95,
            urban: 0.7,
            spiritual: 0.98,
            artistic: 0.6,
            contemplative: 0.85,
            sensory: 0.9
        },
        description: "Ancient rituals, sacred rivers, and the profound confrontation with life and death."
    },
    {
        id: 8,
        name: "New Orleans, USA",
        subtitle: "Jazz and soul",
        vibe: "Cultural revivalist",
        image: "https://images.unsplash.com/photo-1558084956-c20802ac0351?w=400",
        vectors: {
            solitude: 0.2,
            adventure: 0.6,
            cultural: 0.85,
            melancholic: 0.7,
            authentic: 0.85,
            urban: 0.8,
            spiritual: 0.5,
            artistic: 0.9,
            contemplative: 0.5,
            sensory: 0.95
        },
        description: "Soulful music, Creole flavors, and the bittersweet legacy of resilience."
    },
    {
        id: 9,
        name: "Scottish Highlands",
        subtitle: "Misty mountains",
        vibe: "Melancholic explorer",
        image: "https://images.unsplash.com/photo-1540832024692-cf1b08b00e2c?w=400",
        vectors: {
            solitude: 0.9,
            adventure: 0.7,
            cultural: 0.5,
            melancholic: 0.9,
            authentic: 0.9,
            urban: 0.1,
            spiritual: 0.6,
            artistic: 0.5,
            contemplative: 0.85,
            sensory: 0.7
        },
        description: "Brooding landscapes, ancient castles, and the haunting beauty of desolation."
    },
    {
        id: 10,
        name: "Tokyo, Japan",
        subtitle: "Neon dreamscape",
        vibe: "Urban futurist",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400",
        vectors: {
            solitude: 0.5,
            adventure: 0.7,
            cultural: 0.85,
            melancholic: 0.4,
            authentic: 0.7,
            urban: 0.98,
            spiritual: 0.4,
            artistic: 0.8,
            contemplative: 0.5,
            sensory: 0.95
        },
        description: "Hyper-modern chaos, quiet traditions, and the electric pulse of innovation."
    },
    {
        id: 11,
        name: "Santorini, Greece",
        subtitle: "Aegean paradise",
        vibe: "Sun-seeker",
        image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400",
        vectors: {
            solitude: 0.4,
            adventure: 0.4,
            cultural: 0.6,
            melancholic: 0.2,
            authentic: 0.5,
            urban: 0.4,
            spiritual: 0.3,
            artistic: 0.7,
            contemplative: 0.5,
            sensory: 0.85
        },
        description: "Whitewashed villages, azure waters, and the simple pleasure of Mediterranean light."
    },
    {
        id: 12,
        name: "Bhutan",
        subtitle: "Kingdom in the clouds",
        vibe: "Mountain mystic",
        image: "https://images.unsplash.com/photo-1611384289937-cecb34bdf2fa?w=400",
        vectors: {
            solitude: 0.8,
            adventure: 0.7,
            cultural: 0.9,
            melancholic: 0.5,
            authentic: 0.95,
            urban: 0.2,
            spiritual: 0.95,
            artistic: 0.7,
            contemplative: 0.9,
            sensory: 0.6
        },
        description: "Himalayan monasteries, gross national happiness, and the pursuit of enlightenment."
    },
    {
        id: 13,
        name: "Lisbon, Portugal",
        subtitle: "Faded grandeur",
        vibe: "Nostalgic wanderer",
        image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400",
        vectors: {
            solitude: 0.5,
            adventure: 0.6,
            cultural: 0.8,
            melancholic: 0.75,
            authentic: 0.85,
            urban: 0.8,
            spiritual: 0.4,
            artistic: 0.75,
            contemplative: 0.7,
            sensory: 0.8
        },
        description: "Tiled facades, fado music, and the bittersweet beauty of decline and rebirth."
    },
    {
        id: 14,
        name: "Antarctica",
        subtitle: "The last wilderness",
        vibe: "Extreme pilgrim",
        image: "https://images.unsplash.com/photo-1518608159586-180e5a1f5d4f?w=400",
        vectors: {
            solitude: 0.98,
            adventure: 0.95,
            cultural: 0.1,
            melancholic: 0.8,
            authentic: 0.98,
            urban: 0,
            spiritual: 0.7,
            artistic: 0.3,
            contemplative: 0.9,
            sensory: 0.85
        },
        description: "Absolute isolation, pristine wilderness, and the raw edge of planetary existence."
    },
    {
        id: 15,
        name: "Istanbul, Turkey",
        subtitle: "East meets West",
        vibe: "Cultural bridge-walker",
        image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=400",
        vectors: {
            solitude: 0.3,
            adventure: 0.7,
            cultural: 0.95,
            melancholic: 0.5,
            authentic: 0.85,
            urban: 0.9,
            spiritual: 0.8,
            artistic: 0.8,
            contemplative: 0.6,
            sensory: 0.9
        },
        description: "Layered civilizations, Byzantine mosaics, and the intersection of continents."
    },
    {
        id: 16,
        name: "Nepal Himalayas",
        subtitle: "Roof of the world",
        vibe: "High-altitude seeker",
        image: "https://images.unsplash.com/photo-1568939762004-1326bd39c6ed?w=400",
        vectors: {
            solitude: 0.8,
            adventure: 0.95,
            cultural: 0.7,
            melancholic: 0.6,
            authentic: 0.9,
            urban: 0.1,
            spiritual: 0.9,
            artistic: 0.5,
            contemplative: 0.85,
            sensory: 0.75
        },
        description: "Towering peaks, prayer flags, and the transformative challenge of altitude."
    },
    {
        id: 17,
        name: "New York City, USA",
        subtitle: "The city that never sleeps",
        vibe: "Urban maximalist",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400",
        vectors: {
            solitude: 0.2,
            adventure: 0.8,
            cultural: 0.9,
            melancholic: 0.4,
            authentic: 0.7,
            urban: 0.99,
            spiritual: 0.2,
            artistic: 0.95,
            contemplative: 0.4,
            sensory: 0.98
        },
        description: "Relentless energy, cultural collision, and the vertical ambition of humanity."
    },
    {
        id: 18,
        name: "Bali, Indonesia",
        subtitle: "Island of the gods",
        vibe: "Tropical spiritualist",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400",
        vectors: {
            solitude: 0.5,
            adventure: 0.6,
            cultural: 0.8,
            melancholic: 0.3,
            authentic: 0.7,
            urban: 0.3,
            spiritual: 0.85,
            artistic: 0.8,
            contemplative: 0.7,
            sensory: 0.85
        },
        description: "Rice terraces, temple ceremonies, and the gentle pursuit of balance."
    },
    {
        id: 19,
        name: "Prague, Czech Republic",
        subtitle: "Gothic fairytale",
        vibe: "Medieval dreamer",
        image: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=400",
        vectors: {
            solitude: 0.5,
            adventure: 0.5,
            cultural: 0.85,
            melancholic: 0.7,
            authentic: 0.8,
            urban: 0.8,
            spiritual: 0.5,
            artistic: 0.85,
            contemplative: 0.7,
            sensory: 0.75
        },
        description: "Gothic spires, cobbled lanes, and the haunting echo of centuries past."
    },
    {
        id: 20,
        name: "Namibian Desert",
        subtitle: "Ancient dunes",
        vibe: "Desert minimalist",
        image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=400",
        vectors: {
            solitude: 0.95,
            adventure: 0.85,
            cultural: 0.3,
            melancholic: 0.7,
            authentic: 0.95,
            urban: 0,
            spiritual: 0.7,
            artistic: 0.6,
            contemplative: 0.9,
            sensory: 0.8
        },
        description: "Red sand dunes, stark silence, and the profound beauty of emptiness."
    }
];
