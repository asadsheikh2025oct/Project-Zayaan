# Zayaan Web App Plan

## Objective
Build a simple, child-friendly web app that helps children with autism learn new words using three familiar objects: apple, banana, and orange.

The first version should be intentionally small and easy to understand. The focus is on clarity, repetition, low visual noise, minimal sensory stimulation, and predictable interactions rather than a large feature set.

## Core Product Idea
The app will present one object at a time with:
- A large image or illustrated card
- The word shown clearly in text
- Optional audio pronunciation
- A simple way to move to the next object
- Positive feedback when the child interacts correctly

The app should support early word recognition and basic word-object association.

## Audience
Primary users:
- Children with autism who are beginning to learn object names

Secondary users:
- Parents, caregivers, teachers, and therapists who want a simple learning tool

## Design Principles
1. Keep the interface calm and uncluttered.
2. Use large touch targets and large readable text.
3. Avoid too many animations, sounds, or competing elements.
4. Keep navigation predictable and consistent.
5. Use repetition to support learning.
6. Make the app forgiving if the child taps the same item repeatedly.
7. Minimize sensory stimulation by limiting motion, sound, contrast extremes, and visual clutter.

## Scope For The Basic Version
### Included
- Three learning items: apple, banana, orange
- A simple home or start screen
- An object display screen
- Next/previous navigation or a simple step-through flow
- Optional tap-to-hear pronunciation
- Basic visual feedback for correct interaction
- Responsive layout for tablet and desktop

### Excluded For Now
- User accounts
- Progress tracking across sessions
- Multiple difficulty levels
- Quizzes with scoring
- Parent dashboard
- Accessibility settings panel
- Network/backend features

## User Flow
1. User opens the app.
2. User sees a simple start screen with a clear start button.
3. User enters the learning screen.
4. The app shows one object at a time.
5. The child can tap the object or word to hear it spoken.
6. The child can move to the next object.
7. After the third item, the app can loop back to the first object or show a gentle completion message.

## Content Plan
### Apple
- Large picture of an apple
- Label: `Apple`
- Audio pronunciation: `apple`
- Optional reinforcement text: `This is an apple.`

### Banana
- Large picture of a banana
- Label: `Banana`
- Audio pronunciation: `banana`
- Optional reinforcement text: `This is a banana.`

### Orange
- Large picture of an orange
- Label: `Orange`
- Audio pronunciation: `orange`
- Optional reinforcement text: `This is an orange.`

## Information Architecture
### Screens
- Start screen
- Learning screen
- Optional completion screen

### Main Components
- Header or title area
- Object card
- Image/illustration area
- Word label
- Playback button or tap interaction area
- Navigation controls
- Encouragement feedback area

## Visual Direction
- Use a warm, friendly color palette
- Prefer soft contrast rather than harsh neon colors
- Keep backgrounds simple but not flat or sterile
- Use large rounded cards and buttons
- Minimize text density
- Make each object visually distinct but stylistically consistent

## Interaction Design
- Tapping the object should pronounce the word
- Tapping the word should also pronounce the word
- The next action should be easy to find and hard to miss
- If a child taps repeatedly, the app should respond consistently without error
- Feedback should be short and positive, such as a subtle highlight or gentle message

## Accessibility Considerations
- High contrast between text and background
- Large font sizes
- Clear focus states for keyboard users
- No requirement to drag or perform precise gestures
- Avoid auto-playing audio without user action
- Provide text labels for all interactive controls
- Ensure touch targets are large enough for small hands

## Technical Plan
### Frontend
- Build a small single-page experience
- Store the three learning items in a simple data structure
- Render one object at a time from that data
- Use a consistent component structure for each item

### Asset Strategy
- Start with simple illustrative assets or placeholder images
- Keep asset filenames predictable
- Decide early whether to use local images or generated illustrations

### Audio Strategy
- Start with browser speech synthesis if available, or simple pre-recorded audio later
- Keep audio optional so the app still works without sound
- Ensure audio is triggered by direct user interaction

### State Management
- Track the current object index
- Track whether the current item has been interacted with
- Track whether completion has been reached

## Implementation Phases
### Phase 1: Planning and Setup
- Confirm app goals and scope
- Create project folder structure
- Decide on framework or approach
- Define content and asset requirements

### Phase 2: Static Prototype
- Build the screen layout
- Add placeholder apple, banana, and orange visuals
- Add navigation between items
- Add basic tap interactions

### Phase 3: Learning Behavior
- Add pronunciation feedback
- Add simple reinforcement states
- Add looping or completion behavior

### Phase 4: Polish
- Improve spacing, colors, and typography
- Test on mobile and tablet sizes
- Refine usability for child-friendly interaction

### Phase 5: Validation
- Verify all three items display correctly
- Verify navigation works in both directions if included
- Verify audio triggers only on user action
- Verify layout remains readable on small screens

## File/Folder Plan
Suggested structure inside `zayaan`:
- `PLAN.md` for the working plan
- `assets/` for images or audio later
- `src/` for application code later
- `README.md` for quick setup notes later

## Acceptance Criteria For The First Build
- The app launches successfully
- The user can view apple, banana, and orange
- The app is visually calm and simple
- The child can interact with each item
- The app is understandable without instructions from an adult
- The layout works on common screen sizes

## Open Questions
- Should the first version use real photos or simple illustrations?
- Should audio use browser text-to-speech or pre-recorded files?
- Should the flow be linear or allow free navigation between objects?
- Do we want a single screen that cycles through items or separate screens for each word?

## Recommended Next Step
Once this plan is approved, implement the simplest version first:
1. Create the app shell.
2. Add the three objects.
3. Add navigation.
4. Add pronunciation feedback.
5. Test layout and usability.

## Implementation Status (April 25, 2026)
### Completed So Far
- Created the `zayaan` project folder and initial planning document.
- Implemented a working static web app (`index.html`, `styles.css`, `app.js`).
- Built a multi-screen flow:
  - Welcome screen
  - Mode select screen
  - Vocabulary mode screen
  - Matching mode screen
- Added clear back navigation from active modes to mode selection.
- Implemented per-mode settings:
  - Vocabulary: age band, audio pronunciation, support sentence toggle
  - Matching: age band, audio prompt, shuffle, auto-read prompt
- Implemented core behavior for both modes:
  - Vocabulary: one-card learning flow, previous/next, loop to start
  - Matching: target prompt, 3 choices, try-again/correct feedback, next round
- Implemented speech synthesis pronunciation using `speakText` for both modes.
- Added research-backed vocabulary documentation in `VOCABULARY_RESEARCH.md`.
- Built structured app-ready word data in `word-bank.js` for ages 2 to 7:
  - 50 words per age
  - constrained to nouns, verbs, adjectives
  - part-of-speech metadata and image metadata per word
- Upgraded image system in stages to improve association quality:
  - category-based offline SVG illustrations
  - per-word handcrafted noun templates
  - per-word handcrafted verb templates
  - per-word handcrafted adjective templates
  - strict visual fallbacks so every word always renders an image
- Verified full mapping coverage in current dataset:
  - nouns: 96/96 mapped
  - verbs: 73/73 mapped
  - adjectives: 45/45 mapped

### Current File State
- `PLAN.md`: plan plus implementation status
- `VOCABULARY_RESEARCH.md`: research findings and age-based lists
- `word-bank.js`: structured dataset and metadata model
- `app.js`: app logic, rendering, mode behavior, audio
- `index.html`: app structure and controls
- `styles.css`: calm visual design and responsive layout
- `README.md`: run instructions and data/visual system notes

### Remaining High-Value Work
- PWA packaging:
  - `manifest.webmanifest`
  - service worker for offline caching and update handling
  - install metadata/icons for mobile and iPad delivery
- Persist settings/progress (`localStorage`) for caregiver continuity.
- Expand handcrafted visual quality further for edge-case words where needed.
- Add optional real-image asset pack to complement SVG illustrations.

## Delivery Roadmap
### Milestone 1: PWA Foundation
Target: make the app installable and reliably offline on mobile/tablet.

Deliverables:
- Add `manifest.webmanifest` with app metadata, theme colors, and icon definitions.
- Add iOS-specific meta tags and touch icon support in `index.html`.
- Add `service-worker.js` with:
  - app-shell precache
  - runtime cache strategy for static assets
  - versioned cache cleanup on activation
- Add service worker registration and update detection in `app.js`.

Validation gates:
- App launches from home screen in standalone mode.
- App works offline after first successful load.
- Cache update path is stable after a version bump.

Estimated effort:
- ~1 to 2 days

### Milestone 2: Settings and Session Persistence
Target: preserve caregiver settings and child continuity across app restarts.

Deliverables:
- Persist per-mode settings to `localStorage`:
  - selected age band
  - audio toggles
  - sentence toggle
  - matching controls
- Persist lightweight progress:
  - last active mode
  - current vocabulary index per age
  - optional matching round state
- Add safe defaults and migration logic for future schema updates.

Validation gates:
- Reloading the app restores settings and selected age bands.
- Mode resumes with expected state.
- App still works if `localStorage` is unavailable.

Estimated effort:
- ~1 day

### Milestone 3: Visual Quality Pass 2
Target: raise consistency and clarity of all visuals to the current premium standard.

Deliverables:
- Audit all noun/verb/adjective templates for style consistency.
- Improve edge-case templates that are visually weak.
- Add QA checklist for image clarity against:
  - recognizability by children
  - low visual clutter
  - contrast and silhouette quality
- Ensure all templates remain offline and performant.

Validation gates:
- 100% template review completed.
- No missing or low-clarity visuals in age 2 to 4 core sets.
- Rendering performance remains stable on mid-range tablets.

Estimated effort:
- ~2 to 3 days

### Milestone 4: Optional Real-Image Pack
Target: support a configurable visual mode using real images while retaining SVG fallback.

Deliverables:
- Add `assets/images/` structure and naming convention.
- Add word-to-asset mapping layer in data model.
- Add runtime switch:
  - `illustration` mode (default)
  - `real-image` mode (optional)
- Keep fallback to SVG when an image is missing.

Validation gates:
- Mode switch works without layout regressions.
- Missing assets fail gracefully to SVG.
- Offline behavior preserved for bundled image pack.

Estimated effort:
- ~2 days (without external asset production time)

## Execution Order Recommendation
The implementation sequence should follow the highest product risk first, not the easiest engineering task first.

1. Visual Quality Hardening
   - Curate or review the highest-value word visuals first.
   - Establish the visual QA checklist before more content is added.
   - Lock the asset strategy so the app meets the child-facing quality bar.
2. Code Modularization and Automated Validation
   - Split `app.js` into state, mode logic, renderers, and template modules.
   - Add schema validation and coverage tests so visual regressions fail fast.
   - Make the data contract explicit before expanding the word bank.
3. PWA Foundation
   - Add installability, offline caching, and service worker support.
   - Make the app deliverable as a true mobile/iPad PWA.
4. Settings and Session Persistence
   - Persist mode settings, age band, and lightweight progress.
   - Keep caregiver configuration stable across sessions.
5. Optional Real-Image Pack
   - Add a fallback-capable real-image mode only after the asset pipeline is stable.
   - Preserve SVG fallback so offline use remains reliable.

### Milestone Mapping
1. Milestone 3, first half: Visual Quality Pass 2 starts first because it addresses the highest risk.
2. Milestone 2 and validation work: modularization and automated checks follow immediately after.
3. Milestone 1: PWA Foundation comes after the content and structure risks are reduced.
4. Milestone 2: Persistence follows once the app shape is stable.
5. Milestone 4: Optional Real-Image Pack remains last because it depends on the asset and validation pipeline.

## Release Criteria (First Production Candidate)
- Installable PWA on Android and iPad/iPhone home screen flow.
- Stable offline launch after initial install.
- Persisted settings and age-band continuity.
- No missing visuals across active dataset.
- Core flows pass manual QA:
  - Welcome -> Mode Select -> Vocabulary
  - Welcome -> Mode Select -> Matching
  - Back navigation and audio behavior

## Code Review Findings
### High Priority
1. The current visual system is still generated in code, not curated as reviewed child-facing artwork. The app has per-word SVGs and deterministic accents, but image quality is still only as good as the code paths and templates that generate them. For a child with autistic needs, this is too brittle for the stated quality bar.
   - Required change: move the highest-value words to a curated asset pack or reviewed SVG library with explicit visual acceptance criteria for each word.
   - Required change: define a visual QA checklist for silhouette clarity, object recognizability, and sensory load.
   - Required change: make the asset path the source of truth, not the fallback.

2. `app.js` is doing too much work at once: data validation, word rendering, SVG generation, matching logic, audio control, and state management all live in one file. This is hard to test and easy to break when the word bank changes.
   - Required change: split the code into modules for `state`, `mode logic`, `renderers`, and `asset templates`.
   - Required change: add automated schema validation so template coverage and data shape regressions fail fast.
   - Required change: avoid editing the same file for content and rendering changes.

### Medium Priority
3. Coverage validation is currently console-only. `validateHighClarityCoverage()` reports to the console, but it does not fail the build or block release when a word loses coverage.
   - Required change: add a real test or generation check that fails when a word has no valid visual mapping.
   - Required change: surface missing coverage in the UI or build output instead of relying on `console.info`.

4. The dataset and renderer still share a loose contract. `word-bank.js` builds entries in one place, while `app.js` separately maintains large template registries and fallback logic. This is workable now, but it will drift as the word bank expands.
   - Required change: centralize the data contract in a single schema file.
   - Required change: generate or import visual metadata from the same source used for the word list.
   - Required change: treat entries as immutable so `vocabulary` and `matching` cannot diverge accidentally.

### Lower Priority
5. The PWA foundation is still not implemented, even though it is a delivery requirement.
   - Required change: add `manifest.webmanifest`, `service-worker.js`, offline caching, and install metadata before production release.

6. State persistence is still missing.
   - Required change: persist mode settings, age selections, and lightweight progress in `localStorage`.
   - Required change: add migration/versioning for stored data.

## Review Summary
- The prototype is functionally strong for navigation and mode flow.
- The main gap is not interaction logic; it is content production quality and code organization.
- The next implementation pass should prioritize asset quality, modularization, and automated coverage checks over adding more words or features.
