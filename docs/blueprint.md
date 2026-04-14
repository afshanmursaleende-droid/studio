# **App Name**: Zenvy Marketing Hub

## Core Features:

- Site Structure & Content Display: Implement the core sections: HEADER, HERO, ABOUT, SERVICES, CTA, and FOOTER, showcasing static content for the Zenvy Marketing Agency.
- Liquid Titanium Design System Integration: Apply the defined 'Liquid Titanium System' visual identity, including the 'Depth Glass Effect' (backdrop blur, borders, highlights, shadows), 'Soft Precision' shapes (border radius, slight asymmetry), and floating card structures throughout the UI components.
- Liquid Physics Animations: Implement 'Liquid Physics' motion with smooth cubic-bezier easing, scroll reveals (fade + upward), parallax effects for text over images, and micro-interactions (hover lift, opacity fades).
- Responsive & Mobile-First Layout: Ensure a fully responsive experience with a mobile-first approach, full-width imagery, large touch targets, smooth app-like scrolling, and a sticky/floating CTA for mobile users.
- AI Marketing Assistant Tool: Provide an internal tool for Zenvy staff to generate initial marketing campaign ideas, suggest ad copy, or draft content outlines for client projects based on input keywords and specified parameters.

## Style Guidelines:

- Background color: A deep, almost-black blue-gray (#0C0D0F), forming the 'Deep Void Black' foundation that emphasizes content and dynamic effects.
- Primary color: A luminous, cool-toned gray (#ACB0B9), providing a metallic 'Liquid Titanium' sheen, suitable for active elements and highlighting key information.
- Accent color: A refreshing cyan-blue (#46A8C7), used for subtle cool accents and interactive feedback, aligning with the 'subtle cool blue tint' concept.
- General text color: Soft white (#F2F2F5) for high contrast and optimal readability on the dark background.
- Headlines and body text: 'Inter' (sans-serif), with bold weights (600–700) and tight letter spacing (-1% to -2%) for headlines, and small (14–16px) high-contrast settings for body text, ensuring a precise and modern aesthetic. Note: currently only Google Fonts are supported.
- Minimal, line-based icons, utilizing soft shapes and subtle translucency effects to align with the 'Depth Glass' and 'Soft Precision' design principles.
- Overall layout: 'Soft Precision' with slight asymmetry and a 'floating card-based structure,' creating an experience of suspended glass layers. Main content areas follow a Header, Hero, About, Services, CTA, Footer flow.
- Modular components: All interactive elements and content blocks will implement a multi-layer 'Depth Glass Effect' featuring `backdrop-filter: blur(20px)`, subtle thin borders (1px solid rgba(255,255,255,0.08)), inner light reflections, deep soft outer shadows for a floating appearance, and a minimal (1-2%) noise texture for realism.
- Header navigation: A fixed, top-centered, pill/Dynamic Island style navigation bar with a glass background (`rgba(255,255,255,0.05)`) and a `backdrop-filter: blur(20px)`.
- Smooth transitions: Implement 'Liquid Physics' with smooth cubic-bezier easing (ease-out), consciously avoiding any sharp or robotic animations to ensure fluid user experience.
- Interactive motion: Incorporate dynamic scroll-reveal effects where elements fade and move upward slowly, subtle parallax for text layers over images, and refined micro-interactions such as soft hover lifts (scale 1.02–1.05) and opacity fades instead of abrupt color jumps.
- Signature effects: Introduce a 'Light Sweep Effect' with a subtle, slow (3–5 seconds), low-opacity shimmer across buttons and cards, alongside a 'Floating Effect' making cards appear as suspended glass in space.
- Header motion: On scroll, the header will slightly scale down (0.95) and its glass opacity will subtly increase. The mobile menu will utilize a smooth slide-down animation with blur continuity.