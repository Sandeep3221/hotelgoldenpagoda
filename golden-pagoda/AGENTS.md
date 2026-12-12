# Hotel Golden Pagoda — Project Engineering & Design Guidelines

## 1. Project Context

Hotel Golden Pagoda is a client-facing hospitality website for a hotel located on M.G. Marg, Gangtok, Sikkim, India.

- Client deadline: December 14, 2026.
- Framework: Next.js App Router with JavaScript.
- Application directory: `golden-pagoda/`.
- Development branch: `feat/website-rebuild`.
- The original vanilla HTML, CSS and JavaScript website has been successfully migrated to Next.js.
- All 15 existing pages, routes, content, SEO and business functionality must be preserved.

The current UI redesign is unsatisfactory and must not be treated as the final visual reference.

## 2. Primary Design Reference — Mandatory

Reference repository:

https://github.com/Sandeep3221/tourPage

TourPage is the primary visual and interaction reference for this project.

Study its actual implementation rather than interpreting generic terms such as luxury, premium or minimalism.

Golden Pagoda should feel like a hospitality website designed using the same visual language, design maturity, component quality and interaction techniques as TourPage.

Adapt the reference to the hotel's content, identity and booking requirements.

Do not reproduce TourPage's travel agency content or business logic.

Explicit exclusions:

- Scroll-driven hero canvas.
- Frame-by-frame hero animations.
- Sticky or pinned cinematic hero scrolling.
- Unnecessary Three.js scenes.
- Forced video preloaders.
- Heavy visual effects that negatively affect performance.

The Golden Pagoda hero must use a conventional, cinematic image or carousel experience with natural page scrolling.

## 3. Primary Objective

Build an exceptionally premium, contemporary hospitality website that feels professionally art-directed.

The experience must be:

- Visually distinctive.
- Photography-driven.
- Contemporary and sophisticated.
- Highly interactive without being distracting.
- Buttery smooth across devices.
- Intuitive and conversion-focused.

Avoid outdated traditional luxury hotel templates, generic AI-generated layouts and SaaS-inspired interfaces.

The rendered website is the measure of design quality, not generated documentation or theoretical design-system compliance.

## 4. Typography

Adopt TourPage's typography system using Next.js font optimization.

### Syne

Primary display font.

Use for:

- Major headings.
- Hero headlines.
- Section titles.
- Brand typography.
- Strong visual statements.

Use confident font weights, balanced line heights and controlled tight letter spacing.

### Space Grotesk

Primary body and interface font.

Use for:

- Navigation.
- Paragraphs.
- Buttons.
- Forms.
- Booking controls.
- Supporting information.

### Playfair Display

Secondary editorial font.

Use selectively for:

- Hospitality storytelling.
- Editorial compositions.
- Elegant italic accents.
- Selected introductory headings.

Do not use all three fonts indiscriminately. Establish a consistent visual hierarchy.

Replace the previous Cormorant Garamond and Jost typography direction.

## 5. Colour System

Use TourPage's high-contrast white-and-dark foundation, adapted to Golden Pagoda.

Recommended palette:

- Primary background: `#FFFFFF`
- Primary text and dark surfaces: `#0B0F0D`
- Hotel brand accent: `#7B1E2B`
- Editorial gold accent: `#C9A26D`
- Muted text: `#6B7280`
- Subtle borders: `rgba(0, 0, 0, 0.08)`
- Translucent surfaces: `rgba(255, 255, 255, 0.85)`

White should be the dominant background.

Use maroon for important brand elements and primary actions. Use gold selectively for editorial details.

TourPage's electric lime accent is not mandatory for Golden Pagoda.

Avoid making every section beige, cream or maroon. Maintain a fresh, contemporary and high-contrast appearance.

Ensure accessible text and interface contrast.

## 6. Visual Language

Follow TourPage's design characteristics:

- Inset cinematic photography.
- Large rounded image containers.
- Confident display typography.
- Clean white backgrounds.
- Strong visual contrast.
- Asymmetrical photography grids.
- Mixed-size editorial compositions.
- Pill-shaped action buttons.
- Refined translucent surfaces where appropriate.
- Minimal borders.
- Carefully balanced whitespace.
- Smooth image hover effects.
- Thoughtful visual hierarchy.

Recommended image corner radius: 16–24px for cards and up to 40px for large hero surfaces.

These are reference values, not rigid requirements.

Rounded elements, pill-shaped buttons and selective glass effects are encouraged when they support the TourPage aesthetic.

Do not unnecessarily turn every content block into a card.

## 7. Reference Implementation Files

When studying TourPage, prioritize:

- `app/layout.tsx` — typography and application providers.
- `app/globals.css` — global visual foundation.
- `tailwind.config.ts` — design tokens.
- `components/navbar.tsx` — navigation styling and transitions.
- `components/hero.tsx` — visual composition only.
- `components/search-widget.tsx` — booking interface inspiration.
- `components/explore-escape.tsx` — editorial typography and asymmetrical layouts.
- `components/popular-destinations.tsx` — photography-focused cards and responsive galleries.
- `components/adventures-gallery.tsx` — mixed-size image compositions.
- `components/footer.tsx` — footer composition.
- `components/ui/magnetic-button.tsx` — button interactions.
- `components/ui/tilt-card.tsx` — subtle desktop hover effects.
- `components/ui/reveal.tsx` — entrance animations.
- `lib/lenis-provider.tsx` — smooth scrolling.

Study relevant files only. Do not repeatedly scan the entire reference repository.

Adapt useful implementation patterns to JavaScript and the existing Golden Pagoda architecture.

Do not copy incompatible dependencies or implementation defects.

## 8. Homepage Experience

### Navigation

Reference TourPage's navbar.

- Clean, contemporary navigation.
- Transparent or translucent presentation over the hero where appropriate.
- Smooth transition to a readable background during scrolling.
- Prominent pill-shaped booking action.
- Refined mobile menu with reliable interactions.

### Hero

Reference TourPage's visual composition, excluding its scroll-driven animation.

- Large inset cinematic image or carousel.
- Generous rounded corners.
- Balanced Syne typography.
- Strong text readability.
- Deliberate image composition.
- Clear booking and room exploration actions.
- Smooth entrance and carousel transitions.
- Natural document scrolling.

Do not pin the hero or tie its image frames, scale or visibility to scroll progress.

### Booking Interface

Reference TourPage's search widget.

- Refined floating or integrated booking surface.
- Clear check-in, check-out and guest controls.
- Thoughtful field spacing and hierarchy.
- Strong primary booking action.
- Premium desktop and mobile layouts.
- Reliable validation and existing booking engine compatibility.

### Hotel Introduction

Reference TourPage's Explore Escape section.

Use editorial typography, asymmetrical imagery and varied compositions to communicate the hotel's story.

### Rooms & Suites

Reference TourPage's Popular Destinations section.

- Large, desirable room photography.
- Rounded image containers.
- Clean information hierarchy.
- Smooth hover interactions.
- Responsive galleries or carousels where appropriate.

Preserve room details and booking actions.

### Amenities & Dining

Use mixed-size photography compositions and clean supporting information.

Avoid generic icon-heavy SaaS feature grids.

### Explore Sikkim

Reference TourPage's destination and adventure galleries.

Create immersive travel-inspired layouts with varied image dimensions and natural visual rhythm.

### Testimonials & Footer

Maintain credible information, polished typography, intuitive navigation and strong booking opportunities.

Use TourPage's visual sophistication without copying its content.

## 9. Motion & Interaction

The experience must feel exceptionally smooth and responsive.

Reference TourPage's animation quality and techniques.

Allowed technologies where justified:

- GSAP.
- GSAP ScrollTrigger.
- Framer Motion.
- Lenis.
- Native CSS transitions.

Use existing compatible dependencies where possible. Do not install multiple libraries unnecessarily when the same result can be achieved more simply.

Recommended interaction patterns:

- Smooth entrance animations.
- Controlled staggered reveals.
- Subtle image zoom.
- Spring-based button interactions.
- Selective magnetic buttons.
- Subtle desktop card tilting.
- Smooth navigation transitions.
- Native scroll snapping for mobile galleries.

Prefer transform and opacity animations.

Ensure animation instances, event listeners and requestAnimationFrame callbacks are correctly cleaned up.

Avoid:

- Scroll hijacking.
- Scroll-driven hero effects.
- Excessive parallax.
- Animation-induced layout shifts.
- Constant decorative animations.
- Heavy effects on touchscreens.
- Unnecessary animation delays.

Respect reduced-motion preferences.

Scrolling and interactions must remain responsive on lower-powered mobile devices.

## 10. Mobile Responsiveness — Mandatory

Mobile design is equally important as desktop design.

Do not simply compress desktop layouts.

- Design intentional layouts for mobile, tablet and desktop.
- Maintain readable typography and balanced spacing.
- Ensure comfortable touch targets.
- Prevent horizontal overflow.
- Prevent clipped text, overlapping elements and broken layouts.
- Adapt image crops for smaller screens.
- Ensure booking fields are effortless to use.
- Make mobile navigation smooth and intuitive.
- Support native touch gestures in galleries.
- Disable inappropriate mouse-based effects on touch devices.
- Avoid unnecessary vertical whitespace.
- Preserve natural scrolling.

Test at minimum: 360px, 375px, 390px, 768px, 1024px and 1440px.

## 11. Engineering Standards

- Maintain Next.js App Router with JavaScript.
- Keep all application code inside `golden-pagoda/`.
- Use server components where appropriate.
- Use client components only where interactivity requires them.
- Maintain clean, readable and reusable components.
- Preserve the existing architecture wherever practical.
- Avoid unnecessary dependencies and excessive abstractions.
- Avoid duplicated code and redundant files.
- Use semantic HTML and accessible controls.
- Optimize images, fonts and loading behaviour.
- Prevent layout shifts and unnecessary client-side rendering.
- Do not create additional design-system folders or planning documents.

Keep project-wide agent instructions centralized in this AGENTS.md file.

## 12. Functional Requirements

Preserve:

- All 15 existing pages.
- Existing page content.
- Room detail routes.
- District and destination routes.
- Booking engine integration.
- Contact and enquiry functionality.
- Weather and travel information.
- Navigation and mobile menus.
- SEO metadata and structured data.
- Sitemap and robots configuration.
- Existing URL compatibility.

Do not fabricate hotel information, reviews, prices, amenities or photographs.

Existing placeholders must be reported before production delivery.

Do not change business logic during visual improvements unless explicitly requested.

## 13. AI Agent Workflow

Before implementation:

1. Read AGENTS.md.
2. Understand the current application structure.
3. Study relevant TourPage reference files.
4. Inspect the existing rendered Golden Pagoda website.
5. Identify actual visual inconsistencies.

During implementation:

- Follow the user's current task scope.
- Establish the homepage design before propagating it across other pages.
- Use TourPage as the concrete visual reference.
- Use installed skills only when they support this direction.
- Do not allow generic skill-generated design systems to override the reference.
- Avoid unnecessary architectural changes.
- Do not redesign unrelated sections.
- Do not generate auxiliary documentation.

After implementation:

- Inspect the rendered website using available browser tools.
- Verify mobile and desktop layouts.
- Verify interactive functionality.
- Refine visual inconsistencies.
- Run the production build when appropriate.

Never claim visual improvements based solely on code changes or a successful build.

If browser verification is unavailable, explicitly report that limitation.

## 14. Git & Safety

- Work exclusively on `feat/website-rebuild`.
- Never modify or switch to `main` without explicit permission.
- Do not automatically commit, push or create pull requests.
- Do not discard existing changes without permission.
- Preserve working functionality throughout development.

## 15. Token Efficiency

- Read only relevant files.
- Avoid repetitive analysis and tool calls.
- Avoid lengthy explanations.
- Do not generate additional design documentation.
- Reuse established project knowledge.
- Focus on implementation and essential verification.
- Report changes and unresolved issues concisely.

Do not begin implementation until explicitly requested.

## 16. Definition of Done

A successful implementation must:

- Closely reflect TourPage's visual language and design maturity.
- Feel like a contemporary premium hospitality website.
- Deliver exceptional mobile and desktop experiences.
- Provide smooth, purposeful interactions.
- Preserve existing content and functionality.
- Maintain clean and maintainable engineering.
- Pass the production build.
- Be visually verified in a browser.

A successful build alone does not mean the design task is complete.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
