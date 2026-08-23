# EduPulse Analytics — Design Direction

## Three stylistic approaches

### Theme Name: Obsidian Observatory
Very dark spatial analytics with luminous subject accents, editorial typography, and glassy 3D depth. The dashboard should feel like a calm control room for learning progress.

Probability: 0.07

### Theme Name: Paper Circuit
A warm academic interface blending cream paper, annotated charts, and precise technical diagrams. It would feel tactile, studious, and quietly human.

Probability: 0.04

### Theme Name: Coral Terminal
A compact terminal-inspired dashboard with coral highlights, monospace labels, and a fast, instrument-panel rhythm. It would feel energetic and operational without leaning on neon glow everywhere.

Probability: 0.08

## Selected approach: Obsidian Observatory

### Design Movement
Neo-brutalist data editorialism with spatial product-visualization cues: hard-edged panels, luminous measurement marks, and quiet depth rather than decorative gloss.

### Core Principles
1. Make data feel tangible through layered surfaces, orbital geometry, and measured spacing.
2. Use contrast intentionally: quiet graphite surfaces carry bright subject accents and concise labels.
3. Keep the dashboard asymmetrical and editorial, with a strong left rail and an active visual field on the right.
4. Treat every interaction as feedback from an instrument: immediate, legible, and never ornamental.

### Color Philosophy
Obsidian and midnight navy create focus without the fatigue of pure black. Cyan is the signature signal color for live state and navigation. Subject colors are deliberately distinct: Arabic coral, English cyan, Physics violet, Chemistry amber, and Biology mint. Acid-lime is reserved for positive movement and completion, so it reads as a meaningful status rather than another decoration.

### Layout Paradigm
A persistent left navigation spine anchors the experience while the content canvas uses an asymmetric two-column composition: an editorial welcome block and daily signal rail above a broad chart field, with the input card acting as a floating control surface. On small screens, the spine collapses into a top bar while the chart field keeps the visual hierarchy.

### Signature Elements
- A small faceted orbit mark used as the brand anchor and favicon.
- Fine orbital rings and contour-grid textures behind the main dashboard surfaces.
- Subject cards with a colored metric beacon, tiny status eyebrow, and sparkline trend.

### Interaction Philosophy
Inputs are treated as live controls. A grade is previewed immediately, committed with an explicit action, and stored locally for continuity between visits. Navigation buttons that are not yet functional announce their placeholder state rather than silently failing.

### Animation
Use short 160–240ms ease-out transitions for hover, focus, and active states. Let chart lines draw in gently on first render and let cards rise into place in a 50ms stagger. Keep the orbital background nearly static; motion should suggest a living instrument, not compete with the content. Respect `prefers-reduced-motion` by disabling ambient movement and chart entrance transitions.

### Typography System
Use Space Grotesk for headlines and labels that need a technical personality, paired with IBM Plex Sans for body copy and form guidance. Headline hierarchy should use tight tracking and deliberate line breaks; labels should be uppercase with generous letter spacing; body copy should remain calm and readable at 15–16px.

### Brand Essence
EduPulse is a visual learning-performance cockpit for educators and students who want to turn daily grades into a clearer study rhythm.

Personality: observant, encouraging, precise.

### Brand Voice
Headlines should be direct and quietly motivating. CTAs should describe the next useful action, never hype. Microcopy should reduce uncertainty by explaining what changes after an input.

Example lines:
- “Small entries. Clearer momentum.”
- “Log today’s grade and keep the signal moving.”

### Wordmark & Logo
The mark is a faceted orbit: three interlocking planes create a forward-leaning E-like negative space around a small sphere, suggesting education, measurement, and motion without spelling the name.

### Signature Brand Color
Signal Cyan `#7DE7F2` — bright enough to feel alive against obsidian, restrained enough to remain credible in an academic tool.
