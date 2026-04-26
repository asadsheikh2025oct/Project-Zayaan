# Zayaan - Calm Word Learning App

A simple, child-friendly web app for early word learning with minimal sensory stimulation.

## Included words
- Apple
- Banana
- Orange

## Features
- Welcome screen and mode selection screen
- Mode cards with short descriptions
- `Vocabulary` mode with calm step-through learning
- `Matching` mode with find-the-object rounds
- Per-mode settings on the mode screen, including age-band selection
- One word-object card at a time
- Tap card or press "Hear Word" to pronounce the word
- Previous/Next navigation
- Back to mode selection
- Progress dots and word counter
- Loops back to the first word after the third word
- Matching mode rounds with correct/try-again feedback
- Works without a build step

## Structured data
- Research word bank is in `word-bank.js`
- Source document is `VOCABULARY_RESEARCH.md`
- Data schema per age:
  - `ageSets[age].vocabulary`: 50 structured entries
  - `ageSets[age].matching`: 50 structured entries
  - `ageSets[age].byPartOfSpeech`: grouped `noun`, `verb`, `adjective`
- Each entry includes:
  - `id`, `age`, `word`, `label`, `partOfSpeech`, `speakText`, `sentence`, `image`, `tags`
- Every word is packaged with:
  - visual metadata (`image.style`, `image.category`, `image.alt`) for image association
  - pronunciation text (`speakText`) for speech synthesis
- Vocabulary is constrained to:
  - nouns
  - verbs
  - adjectives
- Visual system:
  - fully offline layered SVG illustrations generated in-app
  - category-based iconography for object/action/attribute learning
  - per-word handcrafted templates for nouns, verbs, and adjectives
  - deterministic per-word high-clarity accents and ornament layers
  - full mapping coverage for current dataset (nouns, verbs, adjectives)
  - strict visual fallbacks so every word always renders an image

## Run locally
Open `index.html` in a browser.

Optional local server with PowerShell:

```powershell
cd "C:\Users\asadi\Documents\ThreeJs Projects\zayaan"
python -m http.server 8080
```

Then open `http://localhost:8080`.
