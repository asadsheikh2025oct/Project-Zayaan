(() => {
  const AGE_WORDS = {
    2: {
      nouns: [
        "apple", "ball", "baby", "bath", "book", "car", "cat", "dog", "duck", "eye",
        "fish", "home", "cup", "milk", "mom", "dad", "shoe", "toy", "truck", "water",
        "bird", "bed", "hat", "hand", "tree",
      ],
      verbs: [
        "eat", "go", "help", "open", "play", "push", "run", "sit", "stop", "sleep",
        "jump", "wash", "hold", "throw", "wave",
      ],
      adjectives: [
        "hot", "big", "little", "red", "blue", "happy", "sad", "clean", "wet", "dry",
      ],
    },
    3: {
      nouns: [
        "animal", "bathroom", "boy", "girl", "friend", "family", "teacher", "park", "car", "book",
        "dog", "cat", "bird", "house", "tree", "water", "food", "toy", "bed", "chair",
        "table", "shoe",
      ],
      verbs: [
        "ask", "clean", "cry", "dance", "eat", "give", "look", "open", "pretend", "share",
        "sing", "run", "jump", "sleep", "read", "write", "draw", "build",
      ],
      adjectives: [
        "cold", "happy", "sad", "small", "big", "little", "same", "different", "dirty", "fast",
      ],
    },
    4: {
      nouns: [
        "school", "store", "doctor", "library", "story", "letter", "number", "color", "shape", "friend",
        "family", "teacher", "park", "car", "book", "animal", "group", "category", "question", "answer",
        "rule", "helper",
      ],
      verbs: [
        "explain", "answer", "read", "write", "count", "sort", "share", "pretend", "help", "listen",
        "speak", "draw", "compare", "match", "build", "describe", "observe", "create",
      ],
      adjectives: [
        "big", "bigger", "small", "smaller", "first", "last", "same", "different", "near", "far",
      ],
    },
    5: {
      nouns: [
        "school", "book", "friend", "teacher", "family", "house", "garden", "story", "letter", "number",
        "color", "animal", "music", "game", "picture", "pencil", "paper", "table", "chair", "clock",
        "bike", "backpack",
      ],
      verbs: [
        "eat", "get", "like", "want", "ride", "say", "look", "read", "write", "count",
        "draw", "play", "jump", "sing", "learn", "share", "help", "build",
      ],
      adjectives: [
        "good", "new", "pretty", "black", "brown", "happy", "sad", "fast", "slow", "big",
      ],
    },
    6: {
      nouns: [
        "attention", "directions", "leader", "problem", "question", "report", "rhyme", "respect", "surprise", "friend",
        "teacher", "classroom", "garden", "animal", "story", "library", "science", "math", "music", "project",
        "team", "goal",
      ],
      verbs: [
        "decide", "discover", "explore", "focus", "ignore", "investigate", "invite", "listen", "notice", "observe",
        "protect", "repeat", "measure", "compare", "describe", "predict", "practice", "solve",
      ],
      adjectives: [
        "calm", "comfortable", "curious", "disappointed", "embarrassed", "enormous", "exhausted", "fascinating", "frustrated", "gigantic",
      ],
    },
    7: {
      nouns: [
        "community", "conclusion", "connection", "cooperation", "cycle", "data", "detail", "diagram", "difference", "effect",
        "energy", "exercise", "matter", "opinion", "plan", "process", "treasure", "volunteer", "project", "result",
        "reason", "evidence",
      ],
      verbs: [
        "analyze", "arrange", "avoid", "classify", "continue", "describe", "discover", "edit", "escape", "estimate",
        "expect", "investigate", "label", "predict", "publish", "revise", "separate", "design",
      ],
      adjectives: [
        "amazing", "amusing", "curious", "different", "enormous", "famous", "friendly", "necessary", "similar", "special",
      ],
    },
  };

  const CATEGORY_MAP = {
    noun: {
      food: ["apple", "milk", "cup", "food", "water"],
      animals: ["cat", "dog", "duck", "fish", "bird", "animal"],
      people: ["baby", "mom", "dad", "boy", "girl", "friend", "family", "teacher", "doctor", "leader", "volunteer", "helper", "team"],
      places: ["home", "house", "park", "school", "store", "library", "bathroom", "classroom", "community", "garden"],
      learning: ["book", "story", "letter", "number", "color", "shape", "question", "answer", "report", "science", "math", "music", "data", "diagram", "plan", "project", "evidence"],
      objects: ["ball", "bath", "car", "shoe", "toy", "truck", "bed", "hat", "hand", "chair", "table", "pencil", "paper", "clock", "bike", "backpack", "goal", "treasure", "result", "process", "connection", "cycle", "difference", "effect", "matter", "opinion", "reason", "attention", "directions", "problem", "rhyme", "respect", "surprise", "category", "group", "rule", "game", "picture", "conclusion"],
    },
    verb: {
      motion: ["go", "run", "jump", "throw", "wave", "dance", "ride", "escape", "continue", "arrange"],
      social: ["help", "give", "share", "ask", "invite", "protect", "say", "speak"],
      learning: ["read", "write", "draw", "count", "sort", "compare", "match", "describe", "observe", "learn", "measure", "analyze", "classify", "edit", "estimate", "label", "predict", "publish", "revise", "design", "discover", "investigate", "explore", "practice", "solve", "create"],
      routine: ["eat", "open", "play", "push", "sit", "stop", "sleep", "wash", "hold", "clean", "look", "get", "like", "want", "decide", "focus", "ignore", "notice", "repeat", "answer", "pretend", "listen", "build", "explain", "avoid", "expect", "separate"],
    },
    adjective: {
      color: ["red", "blue", "black", "brown"],
      size: ["big", "bigger", "small", "smaller", "little", "enormous", "gigantic"],
      feeling: ["happy", "sad", "calm", "comfortable", "curious", "disappointed", "embarrassed", "exhausted", "fascinating", "frustrated", "amazing", "amusing", "friendly"],
      quality: ["clean", "dirty", "wet", "dry", "good", "new", "pretty", "same", "different", "fast", "slow", "cold", "hot", "far", "near", "first", "last", "famous", "necessary", "similar", "special"],
    },
  };

  function inferCategory(word, partOfSpeech) {
    const groups = CATEGORY_MAP[partOfSpeech];
    const keys = Object.keys(groups);
    for (let i = 0; i < keys.length; i += 1) {
      const category = keys[i];
      if (groups[category].includes(word)) {
        return category;
      }
    }

    if (partOfSpeech === "noun") return "objects";
    if (partOfSpeech === "verb") return "routine";
    return "quality";
  }

  function toTitleCase(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  function articleFor(word) {
    return /^[aeiou]/i.test(word) ? "an" : "a";
  }

  function toEntry(word, age, index, partOfSpeech) {
    const category = inferCategory(word, partOfSpeech);
    return {
      id: `age-${age}-${partOfSpeech}-${index + 1}`,
      age,
      word,
      label: toTitleCase(word),
      partOfSpeech,
      speakText: word,
      sentence: `This is ${articleFor(word)} ${word}.`,
      image: {
        style: partOfSpeech,
        category,
        alt: `${toTitleCase(word)} illustration`,
      },
      tags: ["research-curated", `age-${age}`, partOfSpeech, category],
    };
  }

  function buildAgeSet(age) {
    const data = AGE_WORDS[age];
    const nouns = data.nouns.map((word, index) => toEntry(word, age, index, "noun"));
    const verbs = data.verbs.map((word, index) => toEntry(word, age, index, "verb"));
    const adjectives = data.adjectives.map((word, index) => toEntry(word, age, index, "adjective"));
    const entries = [...nouns, ...verbs, ...adjectives];

    return {
      vocabulary: entries,
      matching: entries,
      byPartOfSpeech: {
        noun: nouns,
        verb: verbs,
        adjective: adjectives,
      },
    };
  }

  const ageSets = {};
  Object.keys(AGE_WORDS).forEach((ageKey) => {
    ageSets[ageKey] = buildAgeSet(Number(ageKey));
  });

  window.APP_WORD_BANK = {
    metadata: {
      name: "Zayaan Research Word Bank",
      version: "3.0.0",
      ages: [2, 3, 4, 5, 6, 7],
      wordsPerAge: 50,
      partsOfSpeech: ["noun", "verb", "adjective"],
      imageSystem: "offline-svg-category-illustrations",
      sourcesDocument: "VOCABULARY_RESEARCH.md",
    },
    ageSets,
  };
})();
