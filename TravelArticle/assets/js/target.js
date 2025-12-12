// Target Recommendation Engine
// Stop searching. Start hitting the mark.

class TargetEngine {
    constructor() {
        this.selectedAnchors = [];
        this.recommendations = [];
        this.init();
    }

    init() {
        this.renderDestinationGrid();
        this.attachEventListeners();
    }

    renderDestinationGrid() {
        const grid = document.getElementById('destination-grid');
        grid.innerHTML = DESTINATIONS.map(dest => `
            <div class="destination-card" data-id="${dest.id}">
                <img src="${dest.image}" alt="${dest.name}">
                <div class="destination-info">
                    <div class="destination-name">${dest.name}</div>
                    <div class="destination-subtitle">${dest.subtitle}</div>
                    <div class="destination-vibe">${dest.vibe}</div>
                </div>
            </div>
        `).join('');
    }

    attachEventListeners() {
        // Destination card selection
        document.getElementById('destination-grid').addEventListener('click', (e) => {
            const card = e.target.closest('.destination-card');
            if (card) {
                const destId = parseInt(card.dataset.id);
                this.toggleAnchor(destId, card);
            }
        });

        // Find Target button
        document.getElementById('find-target-btn').addEventListener('click', () => {
            this.generateTarget();
        });

        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.reset();
        });

        // Modal close
        document.getElementById('modal-close').addEventListener('click', () => {
            document.getElementById('explanation-modal').classList.add('hidden');
        });

        // Close modal on backdrop click
        document.getElementById('explanation-modal').addEventListener('click', (e) => {
            if (e.target.id === 'explanation-modal') {
                document.getElementById('explanation-modal').classList.add('hidden');
            }
        });
    }

    toggleAnchor(destId, cardElement) {
        const index = this.selectedAnchors.findIndex(a => a.id === destId);

        if (index > -1) {
            // Deselect
            this.selectedAnchors.splice(index, 1);
            cardElement.classList.remove('selected');
        } else {
            // Select (max 3)
            if (this.selectedAnchors.length < 3) {
                const destination = DESTINATIONS.find(d => d.id === destId);
                this.selectedAnchors.push(destination);
                cardElement.classList.add('selected');
            }
        }

        this.updateAnchorSlots();
        this.updateFindButton();
    }

    updateAnchorSlots() {
        for (let i = 0; i < 3; i++) {
            const slot = document.getElementById(`anchor-${i + 1}`);
            const anchor = this.selectedAnchors[i];

            if (anchor) {
                slot.classList.add('filled');
                slot.querySelector('.anchor-placeholder').textContent = anchor.name;
            } else {
                slot.classList.remove('filled');
                const placeholderText = i === 0 ? 'Select first anchor...' :
                                       i === 1 ? 'Select second anchor...' :
                                       'Optional third anchor...';
                slot.querySelector('.anchor-placeholder').textContent = placeholderText;
            }
        }
    }

    updateFindButton() {
        const button = document.getElementById('find-target-btn');
        button.disabled = this.selectedAnchors.length < 2;
    }

    // THE MAGIC: Calculate semantic vector intersection
    calculateSemanticVector() {
        const vectorKeys = Object.keys(this.selectedAnchors[0].vectors);
        const averageVector = {};

        // Calculate average of anchor vectors
        vectorKeys.forEach(key => {
            const sum = this.selectedAnchors.reduce((acc, anchor) =>
                acc + anchor.vectors[key], 0);
            averageVector[key] = sum / this.selectedAnchors.length;
        });

        return averageVector;
    }

    // Calculate distance between two vectors (cosine similarity)
    calculateDistance(vec1, vec2) {
        const keys = Object.keys(vec1);
        let dotProduct = 0;
        let mag1 = 0;
        let mag2 = 0;

        keys.forEach(key => {
            dotProduct += vec1[key] * vec2[key];
            mag1 += vec1[key] * vec1[key];
            mag2 += vec2[key] * vec2[key];
        });

        mag1 = Math.sqrt(mag1);
        mag2 = Math.sqrt(mag2);

        // Return similarity (1 = identical, 0 = completely different)
        return dotProduct / (mag1 * mag2);
    }

    // THE GENIUS: Classify recommendations into rings
    classifyRecommendation(destination, targetVector) {
        // Skip if it's one of the anchors
        if (this.selectedAnchors.find(a => a.id === destination.id)) {
            return null;
        }

        const similarity = this.calculateDistance(destination.vectors, targetVector);

        // Bullseye: Very high similarity (0.85+)
        if (similarity >= 0.85) {
            return {
                destination,
                ring: 'bullseye',
                similarity,
                explanation: this.generateBullseyeExplanation(destination, targetVector)
            };
        }

        // Inner Ring: Good similarity (0.70-0.85)
        if (similarity >= 0.70) {
            return {
                destination,
                ring: 'inner',
                similarity,
                explanation: this.generateInnerRingExplanation(destination, targetVector)
            };
        }

        // Outer Ring (Overtones): Lower overall similarity BUT high on 2+ key vectors
        // This is the "different genre, same soul" logic
        const overtoneMatch = this.detectOvertone(destination, targetVector);
        if (overtoneMatch) {
            return {
                destination,
                ring: 'outer',
                similarity,
                explanation: this.generateOvertoneExplanation(destination, targetVector, overtoneMatch)
            };
        }

        return null;
    }

    // Detect "Overtone" matches - different in some ways, but resonant in key dimensions
    detectOvertone(destination, targetVector) {
        const vectorKeys = Object.keys(targetVector);
        const resonantDimensions = [];

        // Find dimensions where both are high (0.7+) or both are low (0.3-)
        vectorKeys.forEach(key => {
            const targetVal = targetVector[key];
            const destVal = destination.vectors[key];

            // Both high on this dimension
            if (targetVal >= 0.7 && destVal >= 0.7) {
                resonantDimensions.push({ dimension: key, type: 'high', strength: (targetVal + destVal) / 2 });
            }
            // Both low on this dimension (also a form of resonance)
            else if (targetVal <= 0.3 && destVal <= 0.3) {
                resonantDimensions.push({ dimension: key, type: 'low', strength: 1 - (targetVal + destVal) / 2 });
            }
        });

        // Overtone if 2+ strong resonant dimensions
        if (resonantDimensions.length >= 2) {
            // Sort by strength
            resonantDimensions.sort((a, b) => b.strength - a.strength);
            return resonantDimensions.slice(0, 3); // Top 3
        }

        return null;
    }

    generateBullseyeExplanation(destination, targetVector) {
        const topVibes = this.getTopSharedVibes(destination, targetVector, 3);
        const anchorNames = this.selectedAnchors.map(a => a.name).join(' + ');

        return `${destination.name} sits at the perfect intersection of ${anchorNames}. ` +
               `It shares the ${topVibes.join(', ')} qualities you're seeking. ` +
               `This is the exact emotional signature you defined.`;
    }

    generateInnerRingExplanation(destination, targetVector) {
        const topVibes = this.getTopSharedVibes(destination, targetVector, 2);
        const divergentVibe = this.getMostDivergentVibe(destination, targetVector);

        return `${destination.name} captures the ${topVibes.join(' and ')} aspects you're looking for, ` +
               `but leans more heavily into ${divergentVibe.dimension} than your anchors. ` +
               `It's the same vibe, with a slightly different emphasis.`;
    }

    generateOvertoneExplanation(destination, targetVector, overtoneData) {
        const resonantDimensions = overtoneData.map(d => d.dimension).join(', ');

        return `${destination.name} is a harmonic overtone of your anchors. ` +
               `While it may seem different on the surface, it resonates on the same fundamental frequencies: ${resonantDimensions}. ` +
               `This is the same note, just played in a different octave. You never would have searched for this, but somehow, it's exactly right.`;
    }

    getTopSharedVibes(destination, targetVector, count) {
        const vectorKeys = Object.keys(targetVector);
        const vibeScores = vectorKeys.map(key => ({
            dimension: key,
            avgScore: (targetVector[key] + destination.vectors[key]) / 2,
            product: targetVector[key] * destination.vectors[key]
        }));

        vibeScores.sort((a, b) => b.product - a.product);
        return vibeScores.slice(0, count).map(v => v.dimension);
    }

    getMostDivergentVibe(destination, targetVector) {
        const vectorKeys = Object.keys(targetVector);
        let maxDivergence = 0;
        let divergentVibe = null;

        vectorKeys.forEach(key => {
            const divergence = Math.abs(targetVector[key] - destination.vectors[key]);
            if (divergence > maxDivergence) {
                maxDivergence = divergence;
                divergentVibe = { dimension: key, divergence };
            }
        });

        return divergentVibe;
    }

    generateTarget() {
        // Calculate the semantic vector
        const targetVector = this.calculateSemanticVector();

        // Classify all destinations
        this.recommendations = DESTINATIONS
            .map(dest => this.classifyRecommendation(dest, targetVector))
            .filter(rec => rec !== null);

        // Show target section
        document.getElementById('anchor-selection').classList.add('hidden');
        document.getElementById('target-section').classList.remove('hidden');

        // Update anchor summary
        const anchorNames = this.selectedAnchors.map(a => a.name).join(' + ');
        document.getElementById('anchor-summary').textContent = anchorNames;

        // Render recommendations on target
        this.renderTarget();
    }

    renderTarget() {
        const recommendationsGroup = document.getElementById('recommendations-group');
        recommendationsGroup.innerHTML = '';

        // Position recommendations based on ring
        const bullseyeRecs = this.recommendations.filter(r => r.ring === 'bullseye');
        const innerRecs = this.recommendations.filter(r => r.ring === 'inner');
        const outerRecs = this.recommendations.filter(r => r.ring === 'outer');

        // Render bullseye (center ring, radius 0-120)
        this.renderRingRecommendations(bullseyeRecs, 60, 100, 'bullseye');

        // Render inner ring (radius 120-250)
        this.renderRingRecommendations(innerRecs, 185, 220, 'inner');

        // Render outer ring (radius 250-380)
        this.renderRingRecommendations(outerRecs, 315, 360, 'outer');
    }

    renderRingRecommendations(recommendations, minRadius, maxRadius, ringType) {
        const count = recommendations.length;
        if (count === 0) return;

        recommendations.forEach((rec, index) => {
            // Distribute evenly around the circle
            const angle = (index / count) * 2 * Math.PI;
            const radius = minRadius + Math.random() * (maxRadius - minRadius);

            const x = 400 + radius * Math.cos(angle);
            const y = 400 + radius * Math.sin(angle);

            const color = ringType === 'bullseye' ? '#d32f2f' :
                         ringType === 'inner' ? '#f57c00' :
                         '#1976d2';

            // Create recommendation dot
            const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            group.classList.add('recommendation-dot');
            group.style.cursor = 'pointer';

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', 12);
            circle.setAttribute('fill', color);

            const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            label.setAttribute('x', x);
            label.setAttribute('y', y + 25);
            label.classList.add('recommendation-label');
            label.textContent = rec.destination.name.split(',')[0]; // Just city name

            group.appendChild(circle);
            group.appendChild(label);

            // Click handler
            group.addEventListener('click', () => this.showExplanation(rec));

            document.getElementById('recommendations-group').appendChild(group);
        });
    }

    showExplanation(recommendation) {
        const modal = document.getElementById('explanation-modal');
        const { destination, ring, explanation } = recommendation;

        document.getElementById('modal-title').textContent = destination.name;
        document.getElementById('modal-image').src = destination.image;
        document.getElementById('modal-explanation').textContent = explanation;

        // Set ring badge
        const badge = document.getElementById('modal-ring-badge');
        badge.className = `ring-badge ${ring}`;
        badge.textContent = ring === 'bullseye' ? 'BULLSEYE' :
                           ring === 'inner' ? 'ADJACENT' :
                           'OVERTONE';

        // Show vibe tags
        const vibesContainer = document.getElementById('modal-vibes');
        const topVibes = Object.entries(destination.vectors)
            .filter(([key, val]) => val >= 0.7)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);

        vibesContainer.innerHTML = topVibes
            .map(([vibe, score]) => `<span class="vibe-tag">${vibe} (${(score * 100).toFixed(0)}%)</span>`)
            .join('');

        modal.classList.remove('hidden');
    }

    reset() {
        this.selectedAnchors = [];
        this.recommendations = [];

        // Reset UI
        document.querySelectorAll('.destination-card').forEach(card => {
            card.classList.remove('selected');
        });

        this.updateAnchorSlots();
        this.updateFindButton();

        document.getElementById('target-section').classList.add('hidden');
        document.getElementById('anchor-selection').classList.remove('hidden');
    }
}

// Initialize the engine
const targetEngine = new TargetEngine();
