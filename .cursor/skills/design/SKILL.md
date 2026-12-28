---
name: design-psychology-100-things
description: Apply human-centered UI, UX, content, and interaction design principles from Susan Weinschenk's 100 Things Every Designer Needs to Know About People. Use when auditing interfaces, designing layouts or forms, writing headlines or copy, choosing typography or color systems, structuring onboarding or progress flows, or evaluating attention, memory, motivation, or error recovery in code and product specs.
---

# Design Psychology (100 Things)

Audit and guide UI, UX, copy, and interaction decisions using research-backed human psychology principles from Susan Weinschenk's *100 Things Every Designer Needs to Know About People*.

## When to Use

- Auditing React/web/mobile screens, forms, dashboards, or navigation for cognitive, visual, or motor load
- Reviewing typography, line length, contrast, color-blind safety, or cultural color meanings
- Structuring progressive disclosure, chunking, mental/conceptual model alignment, or onboarding flows
- Designing attention cues, alerts, undo/error recovery, defaults, or goal-gradient progress indicators
- Writing headlines, examples, stories, or microcopy for comprehension and scanning

## Core Principles (From the Provided Excerpt)

- **Vision & Spatial Scanning**
  - **Peripheral gist & motion:** Peripheral vision establishes scene gist quickly and catches movement; avoid blinking or distracting animations near reading areas.
  - **Expectations & edges:** Users skip screen edges and start where meaningful content begins; keep primary actions and key information in the top third or center.
  - **Proximity & grouping:** Use spacing before borders/boxes to group related items and separate unrelated ones.
  - **Affordances & touch:** Provide clear perceived affordances; do not rely solely on hover cues for touch devices, and avoid conflicting cues.
  - **Color safety & culture:** Pair color with redundant coding (shape, label, border) for color vision deficiencies; avoid chromostereopsis pairs like red/blue or red/green; verify cultural color meanings.
  - **Faces & patterns:** Favor simple 2D geometric shapes/icons; use faces deliberately (direct gaze for emotional connection, gaze direction to guide where users look).
- **Reading & Comprehension**
  - **Meaning before mechanics:** Provide clear titles/headlines and familiar schemas so readers comprehend rather than just decode.
  - **Case & decoration:** Reserve all-caps for short emphasis/headlines (it can read as shouting); avoid overly decorative fonts that slow pattern recognition and make tasks feel harder.
  - **Line length trade-off:** Longer lines (~100 chars, single column) can support faster scanning, while shorter/medium lines (45–72 chars) are often preferred for comfort.
  - **Screen readability:** Maintain strong contrast, generous size/x-height, and scannable chunks.
- **Memory & Thinking**
  - **Tight working memory:** Design for ~3–4 chunks at a time; never force users to carry codes/values across screens without visible context.
  - **Recognition over recall:** Use visible options, defaults, and contextual cues rather than forcing memory retrieval; design for forgetting.
  - **Progressive disclosure & load order:** Cognitive load > visual load > motor load. Trade extra logical clicks for less thinking; keep keyboard/mouse switching low in heads-down workflows.
  - **Mental vs. conceptual models:** Align the interface's conceptual model with users' mental models (or provide brief training/examples when introducing a genuinely new model).
  - **Stories, examples & categories:** Use concrete examples, screenshots/short videos, narrative framing, and clear categories; show progress indicators so wait times feel predictable.
- **Attention, Motivation & Errors**
  - **Selective filtering & habituation:** Critical, infrequent events need strong, distinct signals; repeated alerts lose effectiveness.
  - **No true multitasking:** Avoid splitting attention during high-stakes tasks; provide batch actions and multi-step undo for repetitive sequences.
  - **Satisficing & defaults:** Users scan for "good enough"; offer easy shortcuts and safe defaults where mistakes are low-cost.
  - **Goal gradients & intrinsic drive:** Show remaining steps toward a goal (watch for post-reward drop-off), favor intrinsic progress/autonomy over extrinsic bribery, and design for situational causes rather than blaming users.

## Review Workflow

1. **Identify the primary user mode:** Scanning/discovery, focused task execution, learning/onboarding, or recovery/error handling.
2. **Check high-cost loads first:** Flag memory transfers, ambiguous labels, mental/conceptual model mismatches, and missing affordances before cosmetic tweaks.
3. **Verify perception & accessibility:** Check contrast, color-blind redundancy, touch/hover parity, peripheral distractions, and line lengths.
4. **Propose concrete, minimal changes:** Give specific UI/copy/state adjustments and note any assumptions (e.g., target culture, device class, or false-alarm vs. miss cost).

## Gotchas

- **Optimizing click count over thought:** Collapsing steps into a dense screen can increase cognitive load and make the flow feel slower.
- **Relying on color alone or hover-only cues:** Breaks accessibility and touch ergonomics.
- **Treating self-reports as ground truth:** Users reconstruct memories and miss situational factors; validate changes with observation or task metrics when possible.
- **Over-indexing on the book's scope:** Chapters 65–100 (social bonding, emotions, mistakes, and decision-making) are only listed in the table of contents in this PDF excerpt—do not fabricate specific studies or claims from unprovided chapters.