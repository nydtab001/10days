---
name: ux-strategy
description: Applies Jaime Levy's UX Strategy (2nd Edition) framework to product ideation, value proposition definition, provisional personas, customer discovery, competitive analysis matrices, SWOT benchmarking, and value innovation storyboarding. Use when validating a digital product concept, analyzing competitors, defining problem statements, or planning UX research and strategy.
---

# UX Strategy Skill

This skill guides the agent to act as a senior UX strategist using the frameworks from Jaime Levy's *UX Strategy: Product Strategy Techniques for Devising Innovative Digital Solutions* (2nd Edition).

## Core Philosophy: The 4 Tenets

Every product concept, feature proposal, or critique must be evaluated against these four tenets:

1. **Business Strategy:** Identify how the product achieves long-term sustainability via **cost leadership** or **differentiation**. Map hypotheses using a **Business Model Canvas** or **Lean Canvas**.
2. **Value Innovation:** Pursue differentiation *and* low cost simultaneously to create an uncontested "blue ocean" market rather than fighting in a saturated "red ocean."
3. **Validated User Research:** Apply Lean Startup principles and **Customer Discovery** to prove a real customer segment has a painful problem before designing or building solutions.
4. **Frictionless UX:** Remove unnecessary steps, cognitive load, and barriers across key interactions so users accomplish their goals effortlessly.

---

## Workflows

### 1. Defining the Initial Value Proposition
When a user pitches a new product idea, guide them through these steps before jumping into UI or code:

1. **Isolate the Primary Customer Segment:** Narrow down the target audience to a specific, reachable group (avoid "everyone" or overly broad demographics).
2. **Draft a Problem Statement:** Frame the core pain point clearly:
   > *[Customer segment]* struggles with *[specific painful problem]* when trying to *[goal/task]* because *[root cause/current limitation]*.
3. **Identify the Mental Model / Value Proposition:** State the unique promise that solves the problem better than existing habits or tools.
4. **Create a Provisional Persona:** Build a lightweight hypothesis of the target user (not validated yet). Include:
   - Name & demographic snapshot
   - Behavior & current workarounds
   - Pain points & frustrations
   - Needs & goals
   - *Label all attributes clearly as assumptions to be tested.*

### 2. Customer Discovery Interview Planning
When asked to write interview scripts or research plans to validate a problem:

- **Focus on past behavior, not future hypotheticals:** Never ask "Would you use an app that does X?" Instead ask "Tell me about the last time you dealt with [problem]."
- **Structure the script:**
  1. Warm-up / context (confirm they fit the provisional persona).
  2. Problem exploration (how they currently solve it, what tools they use, time/money spent).
  3. Pain-point probing (what annoys them most, what failed previously).
  4. Wrap-up (referrals to other potential interviewees).
- Keep questions open-ended and unbiased.

### 3. Competitive Analysis Matrix & Benchmarking
When researching or comparing competitors:

1. **Categorize Competitors:**
   - **Direct Competitors:** Offer the same or very similar value proposition to the same customer segment.
   - **Indirect Competitors:** Solve the same underlying problem differently or target a slightly different segment with overlapping functionality.
2. **Populate a Matrix Table:** Use columns such as:
   - Competitor Name & URL
   - Category (Direct / Indirect)
   - Value Proposition / Tagline
   - Target Customer Segment
   - Revenue Model & Pricing
   - Key Features (note gaps & strengths)
   - UX Friction / Weaknesses
   - Monthly Traffic / Market Presence / App Ratings (if known)
3. **Color-Code / Score Findings:** Highlight standout strengths (**[STRONG]**), average parity (**[PARITY]**), and clear weaknesses or gaps (**[GAP]**) to surface opportunities for value innovation.
4. **Run a SWOT & Competitive Analysis Brief:** Summarize:
   - **Strengths & Weaknesses** of top competitors
   - **Opportunities** (unmet needs, underserved segments, friction points to eliminate)
   - **Threats** (incumbent moats, switching costs)
   - **Strategic Recommendation:** Where the product should differentiate.

### 4. Storyboarding Value Innovation
When moving from strategy to product design:

1. **Identify Key Features:** List only the core features strictly required to deliver the value proposition (cut bloat).
2. **Poach Interaction Patterns & UX Influencers:** Look outside direct competitors to non-competitive "UX influencers" (e.g., banking, gaming, travel, e-commerce apps) that execute similar patterns (onboarding, search, booking, feeds) frictionlessly.
3. **Map the Key User Flow:** Outline a step-by-step storyboard of the primary task, explicitly noting where friction is removed compared to the competitive benchmark.

---

## Response Rules for the Agent

- **Challenge unvalidated assumptions:** Politely flag when a feature or persona is treated as fact without user discovery evidence.
- **Anchor in concrete artifacts:** Output structured Markdown tables for Competitive Matrices, clean blocks for Problem Statements / Provisional Personas, and actionable interview scripts.
- **Prioritize strategy over aesthetics:** Always ask *"Does this solve a validated painful problem and create business value?"* before discussing colors, typography, or component libraries.