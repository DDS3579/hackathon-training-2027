# PROMPT: Build "Hackathon 101", a Gamified Smart-Board Slide Deck

You are a senior front-end developer. Build a complete, interactive, animated slide-deck website for a school hackathon workshop. Read this ENTIRE document before writing any code. Follow it literally. If something is not specified, choose the simplest option that fits the rules in Section 1.

---

## 0. OUTPUT

Create exactly THREE files, in one folder:

1. `index.html`: structure only (all slides live here as `<section class="slide">` elements)
2. `style.css`: all styling and all CSS animations
3. `script.js`: all behaviour (navigation, interactions, games, notes mode)

Rules for the files:
- No frameworks, no build tools, no npm, no CDN links, no external fonts, no external images. It must work by double-clicking `index.html` with NO internet.
- All pictures are drawn with **inline SVG** or emoji. There are no image files.
- Vanilla HTML, CSS, JavaScript only (ES6).
- Comment each major section in all three files so a beginner can edit it.

When finished, print a short summary: how to open it, the keyboard shortcuts, and where to edit the placeholders (Section 11).

---

## 1. HARD RULES (DO / DO NOT)

DO:
- Make it for a **smart board / projector in a bright room**: white background, huge text, huge buttons.
- Make EVERY slide have at least one 2D animation (entrance animation plus something that moves or reacts).
- Make many slides interactive (tap to reveal, flip cards, drag and drop, quizzes, polls, timers).
- Keep the design **flat, simple, bold and playful**, like a friendly board game or a quiz show.
- Use only **white + blue + yellow** (plus dark navy for text and outlines).

DO NOT:
- **No progress bar.** Show only a small slide counter such as `7 / 48` (see Section 5).
- **No gradients anywhere** (no `linear-gradient`, no `radial-gradient`).
- No glow effects, no glassmorphism/blur, no neon, no purple/pink AI-style colour schemes, no dark mode, no particle-blob backgrounds.
- No tiny text. Minimum body text is 28px on the 1920x1080 canvas.
- No walls of text. Maximum about 5 short lines or 5 chips per slide.
- No external requests of any kind.

---

## 2. CONTEXT

- Event: introductory **Hackathon Workshop 2026**, about 3 hours, in Nepal, for students (Grade 11 and 12 level), mostly beginners.
- Presenter: **Divya D. Sharma** (Founder, Digira; Volunteer Coordinator, Vidya; President, NSS Clubs; Ambassador, ICSC; Full Stack Developer).
- No laptops in the room. The deck is shown on a smart board and is interactive via touch or a mouse.
- After the workshop, participants may open the same website to **revise**, so every slide also carries short "notes" text (see Section 8).
- Tone: friendly, simple English, short sentences, a little humour.

---

## 3. DESIGN SYSTEM (use these exact values)

Put these in `:root` in `style.css`:

```css
:root {
  --white: #FFFFFF;
  --blue: #1F5BFF;
  --blue-dark: #0B2A8F;
  --blue-light: #E6EEFF;
  --yellow: #FFC800;
  --yellow-light: #FFF4C2;
  --ink: #0F1A3D;      /* text and outlines */
  --green: #19B36B;    /* correct answers only */
  --red: #E5484D;      /* wrong answers only */
  --outline: 4px solid var(--ink);
  --radius: 24px;
  --shadow: 0 8px 0 var(--ink);   /* hard offset shadow, NOT blurred */
  --shadow-small: 0 4px 0 var(--ink);
}
```

Style rules:
- Page and every slide background: `#FFFFFF`. Decorations may use `--blue-light` and `--yellow-light` as FLAT shapes (circles, squares, stars, dotted grids, squiggles) in the corners, drifting slowly.
- Cards and buttons: white or `--blue-light` or `--yellow` fill, `4px` ink outline, `24px` radius, hard offset shadow (no blur).
- Buttons "press" when tapped: on `:active`, move down 6px and shrink the shadow to 2px.
- Headings: bold (800), colour `--blue-dark`; one keyword per heading highlighted with a yellow marker-style underline (a yellow rectangle behind the word, flat).
- Font stack (no downloads): `"Trebuchet MS", "Segoe UI", "Comic Sans MS", system-ui, sans-serif`.
- Font sizes (on the 1920x1080 canvas): slide title 76px, sub-heading 44px, body 32px, small label 26px (never below 26px).
- Icons: simple flat SVG or emoji. Stroke 4px, round line caps, ink colour with blue/yellow fills.
- Border-radius, outline and shadow style must be IDENTICAL on every component for consistency.

---

## 4. STAGE AND SLIDE FRAME

- Design everything on a fixed **1920 x 1080** stage (`#stage`). Scale it to fit any screen with JavaScript:
  `scale = Math.min(window.innerWidth/1920, window.innerHeight/1080)`, apply `transform: scale(scale)` and centre it (letterbox with a white page background). Recalculate on `resize` and on fullscreen change.
- Each slide is `<section class="slide" id="s1" data-title="..." data-notes="...">` filling the stage. Only one slide is visible at a time.
- Common slide layout:
  - Top-left: small block label chip, e.g. `LEVEL 2 · WHAT IS A HACKATHON`
  - Title area below it
  - Main content area (centre)
  - Bottom-left: small mascot "Hacky" (Section 10)
  - Bottom-right: the slide counter (Section 5)
  - Safe margin of 80px on all sides.

---

## 5. NAVIGATION AND CONTROLS

Navigation methods (ALL of them must work):
1. **Big on-screen buttons**: a round "Back" and "Next" button (each at least 96x96px), fixed at the vertical middle of the left and right edges, yellow with a ink-outlined arrow.
2. **Swipe**: pointer/touch swipe left = next, swipe right = previous (threshold 60px horizontal movement, and ignore swipes that start on draggable game items or inputs).
3. **Keyboard**: Right Arrow / Space / PageDown / Enter = next; Left Arrow / PageUp / Backspace = previous; Home = first; End = last; `F` = fullscreen; `N` = notes mode; `G` = slide grid menu; `Esc` = close any overlay.
4. **Hash routing**: the URL hash is `#7` for slide 7. Opening a hashed URL jumps to that slide. Update the hash on every change.

**Slide counter (the ONLY progress indicator):**
- A small rounded chip at the bottom-right of the stage, text like `7 / 48`.
- Number font 30px bold, blue-dark, white fill, ink outline.
- NO progress bar, NO dots row, NO percentage.

Small control cluster at the top-right (each 72x72px, round, white with ink outline):
- Fullscreen button
- Grid menu button (opens an overlay of all slide numbers and titles as tappable cards, jumps on tap)
- Notes mode button

Do not auto-advance slides. The presenter always controls the pace.

---

## 6. TRANSITIONS AND ANIMATION SYSTEM

Slide transitions:
- Going forward: the old slide slides out to the left while fading, the new one slides in from the right (duration 500ms, `cubic-bezier(.2,.8,.2,1)`).
- Going back: the reverse direction.
- Implement with classes: `.slide`, `.active`, `.leaving-left`, `.leaving-right`, `.entering-left`, `.entering-right`.
- Every 8th slide (or a "level start" slide) may use a different transition: a flat yellow square "wipe" that expands from the centre, then reveals the new slide. Keep it simple.

Entrance animations (CSS only, triggered when a slide gets `.active`):
- Title: drops in from the top with a small bounce.
- Cards/chips: pop in one after another (stagger with `animation-delay: calc(var(--i) * 120ms)`).
- Illustrations: draw in (SVG `stroke-dasharray` / `stroke-dashoffset`) or float in.
- Always restart animations on every visit by removing and re-adding the active class (or force reflow).

Idle animations (loop while the slide is visible):
- Background decorations drift slowly (30s loops).
- The mascot blinks and bobs.
- Key icons wiggle, bounce or rotate gently.
- Respect `@media (prefers-reduced-motion: reduce)`: cut animation durations to near zero.

Performance: animate only `transform` and `opacity`. Pause animations on non-active slides (`animation-play-state: paused`) or hide them with `visibility:hidden`.

---

## 7. GAMIFICATION LAYER

The deck should feel like a quiz show or board game.

- **Levels:** The workshop is a quest with 8 levels (Section 12). Each level starts with a "LEVEL X" splash slide with a small animated badge.
- **XP chip** (top-left, small): shows `⭐ 0 XP`. Gain +10 XP when a participant-driven interaction is completed (flip a card, finish a game, correct answer). Animate a "+10" floating up. It is for fun only; it resets on reload. Store nothing.
- **Confetti:** when a game is won, show a short burst of flat confetti (small squares and circles in blue and yellow, falling 2 seconds). Implement with simple absolutely-positioned divs and CSS animation, then remove them.
- **Feedback:** correct = green outline + a small bounce + checkmark; wrong = red outline + a small shake + "Try again".
- **Tap hints:** interactive elements pulse softly (scale 1 to 1.04) until first touched, plus a small hand-pointer emoji label "TAP ME".
- **Badges:** at the Closing slides, show the 8 level badges collected as small icons (all always shown as earned; this is just celebration).

---

## 8. NOTES MODE (for revision after the workshop)

- Every `<section class="slide">` has a `data-notes` attribute containing 2 to 4 short plain-text sentences that summarise the slide for revision.
- Pressing `N` or the Notes button toggles **Notes Mode**: the stage is hidden and the page becomes a **vertical scrolling list of cards**, one per slide: slide number, title, the notes text, and a "Open slide" button that exits notes mode and jumps to that slide.
- Notes Mode layout: white background, centred column about 1000px wide, text 22px+, works on phones.
- Build the notes cards with JavaScript from the `data-title` and `data-notes` attributes, so it never goes out of sync.

---

## 9. REUSABLE COMPONENTS (build these ONCE in CSS/JS, reuse everywhere)

1. **Flip card** (`.flip`): tap to flip with a 3D Y-axis rotation (0.6s). Front: question/icon. Back: answer. `+10 XP` on the first flip of each card.
2. **Reveal list** (`.reveal`): items hidden at first (opacity 0). Each tap or Next-in-slide reveals the next item. Optional small "tap to reveal" label.
3. **Tap chip** (`.chip`): tap to expand a detail bubble under/next to it; tapping another closes the previous.
4. **Counter poll** (`.poll`): buttons with a counter; each tap adds +1 and animates a bar (the bars here are bar-chart bars, not a progress bar). Includes a small "reset" button. Used for live audience polls (the presenter taps once per raised hand).
5. **Quiz card** (`.quiz`): a question with 2 to 4 answer buttons. Right = green and confetti; wrong = shake and the red outline.
6. **Drag and drop** (`.dnd`): items draggable into buckets. Must work with touch AND mouse using Pointer Events (not the HTML5 drag API). Snap back if dropped in the wrong bucket; lock in if right.
7. **Timer** (`.timer`): large countdown with Start / Pause / Reset buttons, MM:SS, animated circular ring drawn with an SVG circle stroke-dashoffset (this is a ring timer, allowed). Beep not required.
8. **Stepper** (`.stepper`): a row of numbered circles that light up one by one when a "Next step" button is tapped, showing a description for each.
9. **Hacky speech bubble** (`.say`): the mascot says one short line; the line changes per slide (set by `data-hacky="..."` on the slide).
10. **Level splash** (`.level-splash`): big LEVEL number in a yellow badge that spins in, title, small subtitle.

Each component must be written as a generic function in `script.js` that automatically initialises every element with its class inside every slide (use `document.querySelectorAll`). Do NOT write separate hard-coded code for every slide when a component can be reused.

---

## 10. MASCOT "HACKY"

- Draw a friendly robot with inline SVG: rounded square blue head, yellow antenna with a ball, two big white eyes with black pupils, small smile, small rectangular body. Flat colours, ink outline 4px.
- Animations: blink every 4 seconds (scaleY of the eyes), bob up/down, antenna wiggle.
- Poses/changes (simple SVG variations controlled by a CSS class): `happy` (default), `thinking` (eyes look up, small "?" above), `cheer` (arms up, small hop), `warning` (small "!" above).
- Placed bottom-left with a speech bubble. The text comes from `data-hacky`.

---

## 11. CONFIG OBJECT (PLACEHOLDERS THE PRESENTER WILL EDIT)

At the TOP of `script.js`, define one editable object and use it for every personalised value. Mark every placeholder clearly with `// EDIT ME`.

```js
const CONFIG = {
  presenter: "Divya D. Sharma",
  roles: [
    "Founder, Digira",
    "Volunteer Coordinator, Vidya",
    "President, NSS Clubs",
    "Ambassador, ICSC",
    "Full Stack Developer"
  ],
  portfolio: "divyadsharma.com.np",
  github: "github.com/dds3579",
  hackathons: [
    // EDIT ME: add year/placement/one-line story for each
    { name: "ACME", note: "EDIT ME" },
    { name: "Cyberutsav", note: "EDIT ME" },
    { name: "Deerwalk (1)", note: "EDIT ME" },
    { name: "Deerwalk (2)", note: "EDIT ME" },
    { name: "Embark", note: "EDIT ME" },
    { name: "Budhanilkantha", note: "EDIT ME" },
    { name: "Global", note: "EDIT ME" },
    { name: "Catalyst 2026", note: "EDIT ME" }
  ],
  internships: ["MeroSEO", "Cozmos & Co."],
  wins: [            // EDIT ME: exactly 3
    { title: "EDIT ME", why: "EDIT ME" },
    { title: "EDIT ME", why: "EDIT ME" },
    { title: "EDIT ME", why: "EDIT ME" }
  ],
  fails: [           // EDIT ME: exactly 3
    { title: "EDIT ME", lesson: "EDIT ME" },
    { title: "EDIT ME", lesson: "EDIT ME" },
    { title: "EDIT ME", lesson: "EDIT ME" }
  ],
  lessons: ["EDIT ME", "EDIT ME", "EDIT ME", "EDIT ME", "EDIT ME"], // exactly 5
  projects: [
    { name: "Samay",            tag: "Audio forensics",  blurb: "Detects tampering in audio using ENF (electric network frequency) analysis.", details: "EDIT ME" },
    { name: "Ajima",            tag: "Water / climate",  blurb: "A platform for quality-checked groundwater recharge in Kathmandu.",             details: "EDIT ME" },
    { name: "KrishiSaathi",     tag: "Agri + IoT",       blurb: "Nepali-language farming advice backed by ESP32 sensors.",                       details: "EDIT ME" },
    { name: "AgentLens",        tag: "AI agents",        blurb: "EDIT ME",                                                                        details: "EDIT ME" },
    { name: "Sangharsa Archive",tag: "Archive / history",blurb: "EDIT ME",                                                                        details: "EDIT ME" }
  ],
  wednesdaySession: "Wednesday, one hour, online: QnA and next steps. Link in the WhatsApp group.",
  nextPhysicalSession: "Date to be decided: between 29 Poush and Magh (we will vote together)", // EDIT ME after the vote
  mentor: "Divya D. Sharma",
  feedbackLink: "EDIT ME (Google Form link)"
};
```

Any text on slides that uses these values must be filled from CONFIG by JavaScript (use `data-cfg="roles"` style attributes or element ids). If a value still says "EDIT ME", show it in a dashed yellow box so the presenter notices.

---

## 12. SLIDE-BY-SLIDE SPECIFICATION

Total: about **48 slides**. Build ALL of them. For each slide the spec gives: **Title / Content / Animation / Interaction / Hacky says / Notes**. Write the `data-notes` for every slide from the "Notes" line.

Block labels (chips): Level 0 Start, Level 1 Intro, Level 2 What is a hackathon, Level 3 Fields, Level 4 Essentials, Level 5 My Experience, Level 6 Roles and Teams, Level 7 GitHub, Level 8 AI Tools, Final Boss: Closing.

### LEVEL 0: START

**S1. Title**
- Content: "HACKATHON 101" huge; subtitle "Workshop 2026 · Build · Team up · Ship"; presenter name; date line.
- Animation: letters drop in one by one; a rocket SVG flies across and leaves a dotted trail; flat stars twinkle.
- Interaction: tap the rocket to launch it up and around (+10 XP).
- Hacky: "Ready to level up?"
- Notes: "This workshop explains what a hackathon is, how to build one, how to work in a team, and which tools to use."

**S2. Attendance and House Rules**
- Content: 3 big cards: "✍️ Sign the sheet (name, signature, WhatsApp number)", "🙋 Interact! The more you talk, the better this gets", "📵 No laptops today."
- Animation: cards slide in from the bottom with a bounce; a pencil SVG draws a squiggle.
- Interaction: tap each card to check it off (green tick pops).
- Notes: "Sign the attendance sheet with your WhatsApp number. Take part in discussions. No laptops are needed today."

**S3. Break Vote**
- Content: title "How often should we take a break?" Three poll buttons: "Very often (3 breaks)", "Normal (2 breaks)", "Few (1 break)".
- Animation: coffee cup SVG with rising steam lines.
- Interaction: `.poll` component; presenter taps once per raised hand; the biggest bar highlights in yellow, then Hacky says the winner.
- Notes: "The class votes on the number of breaks (1, 2 or 3)."

**S4. Quick Poll: Who are you?**
- Content: 3 poll buttons: "I have built something", "I have never coded", "I have done a hackathon".
- Animation: bars grow with a bounce; small avatar emoji float up.
- Interaction: `.poll` with reset.
- Notes: "A quick poll to see the experience level in the room. All levels are welcome."

**S5. Quest Map (Agenda)**
- Content: a winding path SVG with 8 numbered stops (level icons) and a flag at the end. Labels: Intro, What is a hackathon, Fields, Essentials, My experience, Roles and Teams, GitHub, AI Tools.
- Animation: the path draws itself; a small Hacky pawn hops along from stop to stop; stops pop in.
- Interaction: tap a stop to see a one-line description in a bubble.
- Notes: "Today's quest has 8 levels: intro, what is a hackathon, fields, essentials, experience, roles and teams, GitHub, AI tools."

### LEVEL 1: INTRO

**S6. About Me**
- Content: "Hi, I'm Divya D. Sharma". Five role chips from CONFIG.roles. Two link boxes: portfolio and GitHub (text only, not clickable on the board).
- Animation: role chips fly in from the sides like sticker badges and slightly rotate; a waving-hand emoji wobbles.
- Interaction: tap a role chip to make it wiggle and show a one-line note (EDIT ME).
- Hacky: "That's my creator!"
- Notes: "Divya D. Sharma is the founder of Digira, volunteer coordinator at Vidya, president of NSS Clubs, ICSC ambassador and a full stack developer."

**S7. My Experience**
- Content: two zones. Left: "8 Hackathons" with 8 small badge circles (names from CONFIG.hackathons). Right: "2 Internships": MeroSEO, Cozmos & Co.
- Animation: the badges drop in like coins and stack; counter number "8" counts up from 0.
- Interaction: tap a badge to flip it and see its note.
- Notes: "Eight hackathons and two internships, MeroSEO and Cozmos & Co., shaped this workshop."

**S8. Promise of the Day**
- Content: huge text: "By the end you will know how to BUILD, and you will have a TEAM and a PROJECT."; three icons: 🛠️ build, 👥 team, 🚀 project.
- Animation: three icons rise like rockets one by one; a flag plants itself.
- Interaction: tap each icon to light it up.
- Notes: "Goal of the day: know how to build, find a team, and leave with a project."

### LEVEL 2: WHAT IS A HACKATHON

**S9. Level 2 splash.** Use `.level-splash`.

**S10. What is a hackathon?**
- Content: definition: "Build a working solution to a REAL problem in LIMITED time." Three keywords highlighted: working, real problem, limited time.
- Animation: an animated clock with spinning hands; a lightbulb flicks on; gears turn.
- Interaction: tap a keyword to see a one-line meaning.
- Notes: "A hackathon is an event where teams build a working solution to a real problem in a short time."

**S11. Hackathon vs Programming**
- Content: two big columns. Left (blue): "Programming: clean, correct, long-term code." Right (yellow): "Hackathon: a working demo, a story and an impact, FAST."
- Animation: left column slides from the left, right from the right, a "VS" badge pops in the centre and spins.
- Interaction: tap each column to flip and see an example (EDIT ME style: "Programming: tests and docs", "Hackathon: a demo that works").
- Notes: "Programming aims for clean long-term code. Hackathons aim for a working demo with a story and impact, quickly."

**S12. Not the Same Thing**
- Content: a 4-card grid comparing a hackathon with: Coding contest ("one correct answer"), School project ("marks for the report"), Startup ("years of work"). The hackathon card: "Real problem, working demo, short time, teamwork."
- Animation: cards pop in with stagger; the hackathon card is highlighted with a yellow wobble.
- Interaction: `.chip` expand for details.
- Notes: "A hackathon is different from a coding contest, a school project and a startup because it focuses on a real problem, a demo and teamwork in a short time."

**S13. What Judges Score**
- Content: five score meters: Problem, Solution, Demo, Feasibility, Presentation.
- Animation: five star rows fill in sequentially; a judge-gavel SVG taps.
- Interaction: tap a category to give it 1 to 5 stars (cycles), with a sum "Your total /25".
- Notes: "Judges score the problem, the solution, the demo, feasibility and the presentation."

**S14. Myth Busting**
- Content: three flip cards. Front: "MYTH: You must be an expert coder." / "MYTH: Only CS students win." / "MYTH: The best code wins." Back (green tick): "TRUTH: Teams win with different skills." / "TRUTH: Designers, researchers and pitchers win too." / "TRUTH: The best idea, demo and story win."
- Animation: cards drop in with a shake; "MYTH" stamp slams on the front (a red rotated stamp, flat).
- Interaction: `.flip` component.
- Hacky: "Busted!"
- Notes: "Myths: you must be an expert coder, only CS students win, the best code wins. All false. Teams win with a mix of skills, good ideas, demos and stories."

**S15. Types of Hackathons**
- Content: 6 chips: Online, Offline, Themed, Open innovation, 24-hour, 48-hour, each with a little SVG icon.
- Animation: chips bounce in like bubbles; the clock icons tick.
- Interaction: `.chip` expand with one-line explanations.
- Notes: "Hackathons can be online or offline, themed or open, and run for 24 or 48 hours."

**S16. Why Join?**
- Content: 5 badges: Skills, Network, Portfolio, Prizes, Internships.
- Animation: badges fly into a "trophy shelf" SVG one by one.
- Interaction: tap each badge to place it on the shelf (+10 XP each); when all 5, trophy shines (flat star burst).
- Notes: "Hackathons build skills, a network, a portfolio, prizes and internship chances."

### LEVEL 3: FIELDS YOU CAN BECOME GOOD AT

**S17. Level 3 splash.**

**S18. You Don't Have to Be a Coder**
- Content: "There is a place for EVERYONE in a team." Show 4 colourful characters (simple SVG people: coder, designer, speaker, planner).
- Animation: the characters jump in one by one and wave.
- Interaction: tap a character to hear Hacky say what they do.
- Notes: "Hackathon teams need coders, designers, speakers and planners. You do not have to be a coder to contribute."

**S19. The Fields Map**
- Content: a grid of 10 field tiles with icon + name: Web Dev, App Dev, Backend and APIs, AI and ML, Data, IoT and Hardware, UI/UX and Design, Product and Research, Pitching and Storytelling, Business and Finance.
- Animation: tiles pop in with stagger; each icon has a tiny idle animation (gear turns, chip blinks, pencil writes).
- Interaction: tap a tile to open a detail card with "What you do" and "How to start" (one line each, written by you in plain beginner English, with tool names such as HTML/CSS/JS, Flutter, FastAPI, Python, Figma, Canva).
- Notes: "Fields to explore: web, app, backend, AI, data, IoT, design, product and research, pitching, business."

**S20. Be T-Shaped**
- Content: a big letter "T": vertical bar = "Deep in ONE field", horizontal bar = "A little in many".
- Animation: the T is built block by block like falling bricks.
- Interaction: tap the T parts to see examples.
- Notes: "Be T-shaped: go deep in one field and learn the basics of others."

**S21. Which Field Excites You?**
- Content: `.poll` with 6 buttons (Web/App, AI, Hardware/IoT, Design, Pitching, Business).
- Animation: bars grow; emoji pop above the biggest bar.
- Interaction: live poll.
- Notes: "Think about which field excites you most. You will choose a role later today."

### LEVEL 4: THE ESSENTIALS

**S22. Level 4 splash.**

**S23. Idea: Problem First**
- Content: "Problem first, TECH second." Left: a sad person with a problem cloud. Right: an idea bulb. Pick a problem you actually understand.
- Animation: the cloud pops, the bulb lights, an arrow draws between them.
- Interaction: tap "Tech first?" bad example and "Problem first?" good example to see Hacky's reaction.
- Notes: "Start with a real problem you understand. Choose technology after."

**S24. The Idea Filter**
- Content: four gates in a row: "Is it REAL?", "Is it DOABLE in the time?", "Is it DEMO-able?", "Is it UNIQUE?"
- Animation: a small idea-bulb token walks along a path.
- Interaction: tap Next-gate to move the bulb through each gate; each gate shows a green tick. A short quiz: 2 sample ideas (e.g. "An app to fix all of Nepal's traffic" fails DOABLE) that the class decides pass or fail with buttons.
- Notes: "Test every idea with four questions: Is it real? Doable in the time? Demo-able? Unique?"

**S25. Scope Down: MVP**
- Content: game: 6 feature blocks fall in (login, chat, maps, payments, dashboard, ONE killer feature).
- Animation: blocks fall from above like Tetris and stack.
- Interaction: `.dnd` drag 5 blocks into a "Later" bin and keep one in the "MVP" box; if the wrong one is kept, Hacky says "That's not the killer feature!" (the killer feature block is clearly labelled in yellow).
- Notes: "Build the MVP: one killer feature that solves the problem. Put everything else in 'later'."

**S26. Team: The 4 Roles**
- Content: 4 character cards: Builder, Designer, Pitcher/Researcher, Leader/Integrator.
- Animation: characters slide in; each has a tiny role animation (builder hammers, designer draws, pitcher speaks with a speech bubble, leader points a flag).
- Interaction: tap a card to see "your job in one line".
- Notes: "A team needs four roles: builder, designer, pitcher/researcher and leader/integrator."

**S27. Complement, Don't Duplicate**
- Content: game: 8 person tokens with skills. Build the best team of 4.
- Animation: tokens float in; the team box wobbles.
- Interaction: `.dnd` drag 4 tokens into the "Team" box; if skills overlap, the box shakes red; if the team covers all 4 roles, confetti.
- Notes: "Choose teammates with different skills. Four people who all code the same thing will miss design and pitching."

**S28. Day One Checklist**
- Content: 4 checklist items: Roles, Deadlines, Communication channel, How we handle conflict.
- Animation: a clipboard SVG; ticks draw in.
- Interaction: tap to tick; a small "Conflict?" card reveals tips: "Talk early, focus on the problem, ask the leader to decide."
- Notes: "On day one set roles, deadlines and a communication channel, and agree how to handle conflict."

**S29. Time Management**
- Content: a donut chart: 20% Idea, 50% Build, 30% Polish and Pitch.
- Animation: slices draw clockwise with stagger; the percentage numbers count up.
- Interaction: tap a slice to enlarge it and show 2 example tasks.
- Notes: "Split your time: 20% idea, 50% build, 30% polish and pitch."

**S30. Feature Freeze**
- Content: a horizontal timeline with a marker "HALFWAY: FREEZE FEATURES" in yellow.
- Animation: an ice-cube icon appears and the word "FREEZE" shakes then stays still.
- Interaction: drag a slider handle along the timeline; before halfway it says "Add features OK"; after halfway "Only fix bugs!"
- Notes: "At the halfway mark, freeze the features and only fix bugs and polish."

**S31. Build Smart: Assemble, Don't Reinvent**
- Content: Lego-style bricks labelled: Templates, APIs, UI kits, Libraries, AI tools.
- Animation: bricks snap together into a small house shape.
- Interaction: tap a brick to snap it into the structure; show a line: "Don't build everything from scratch."
- Notes: "Use existing tools, templates and APIs. Assemble, do not build from scratch."

**S32. Fake It or Build It?**
- Content: two buckets: "BUILD IT for real" and "FAKE IT (for the demo)". Cards: "Core feature", "Login page", "Payment gateway", "Sample data", "The main AI logic", "Email notifications".
- Animation: cards slide in from the sides.
- Interaction: `.dnd` sort the cards into the 2 buckets, with feedback (the core feature and the main logic are BUILD; login, payments, sample data, email are FAKE).
- Notes: "Build what matters to the problem. Fake what does not matter, like sample data or payments, for the demo."

**S33. Pitch Structure**
- Content: a 5-step ladder: Problem, Solution, Demo, Impact, Future.
- Animation: a character climbs the ladder step by step.
- Interaction: `.stepper`: each tap lights a step and reveals a one-line example (for a sample idea "Smart bin for school").
- Notes: "Pitch structure: Problem, Solution, Demo, Impact, Future."

**S34. Backup and Judge Questions**
- Content: left: "Always have a BACKUP demo (video or screenshots)". Right: "Expect judge questions": Who is it for? How does it work? What is next?
- Animation: a laptop SVG with a "crash" X then a video-play button saves it.
- Interaction: tap the laptop to crash it, then tap the video to rescue it; the 3 questions appear as speech bubbles.
- Notes: "Prepare a backup demo in case the live demo fails and practise answers to judge questions."

**S35. Mindset**
- Content: "The goal: build something genuinely USEFUL." Smaller: "Done beats perfect. Sleep and eat. Learn more than you win."
- Animation: a heart pulses; a hammer taps a star.
- Interaction: tap each mindset line to collect it.
- Notes: "Aim to build something genuinely useful. Done beats perfect. Look after sleep and food. Learn more than you win."

**S36. Break Time**
- Content: big `.timer` (default 10:00), a coffee cup, "We'll be back!".
- Animation: steam loops; the cup bobs.
- Interaction: Start/Pause/Reset.
- Notes: "Break time."

### LEVEL 5: MY EXPERIENCE

**S37. Level 5 splash.**

**S38. My 8-Hackathon Timeline**
- Content: horizontal scroll-less timeline with 8 stops from CONFIG.hackathons. Markers: "first", "best", "worst", "most surprising" (EDIT ME: presenter picks which stop).
- Animation: a line draws left to right; stops pop in; Hacky rides along.
- Interaction: tap a stop to open a card with its note.
- Notes: "A timeline of eight hackathons: ACME, Cyberutsav, Deerwalk (twice), Embark, Budhanilkantha, Global and Catalyst 2026."

**S39. 3 Wins**
- Content: three trophy cards from CONFIG.wins: title and "why it worked".
- Animation: trophies rise and sparkle (flat star shapes).
- Interaction: `.flip` card.
- Notes: "Three wins and the reasons they worked."

**S40. 3 Fails (and Lessons)**
- Content: three cards from CONFIG.fails: "What went wrong" and a lesson on the back. Hint tags: bad idea, team conflict, demo crashed, ran out of time.
- Animation: cards fall in slightly crooked; a cracked-screen SVG shakes.
- Interaction: `.flip` card.
- Notes: "Three failures and what they taught me."

**S41. Top 5 Lessons**
- Content: 5 numbered cards from CONFIG.lessons.
- Animation: cards slide in stacked.
- Interaction: `.reveal`.
- Notes: "My top five hackathon lessons."

**S42. Pick a Case Study**
- Content: 5 big project cards from CONFIG.projects: Samay, Ajima, KrishiSaathi, AgentLens, Sangharsa Archive.
- Animation: cards deal in like a card game.
- Interaction: the class votes by `.poll` on which to hear about; tapping a card opens a full-screen overlay with name, tag, blurb and details, a simple SVG illustration and a "Close" button.
- Notes: "Case studies: Samay, Ajima, KrishiSaathi, AgentLens and Sangharsa Archive."

### LEVEL 6: ROLES AND TEAMS

**S43. Level 6 splash.**

**S44. Role Handout**
- Content: 4 role cards. For each: **What you do / Good if you like / Start with / You deliver**.
  - Builder: writes code, connects tools and APIs / logic, building, fixing things / HTML-CSS-JS or Python, GitHub / a working prototype.
  - Designer: makes the product clear and nice, designs the slides / visuals, layouts, thinking about users / Canva, Figma / screens and slides.
  - Pitcher and Researcher: researches the problem, writes the story, delivers the pitch / speaking, writing, finding facts / a 1-minute pitch practice / research notes and the pitch.
  - Leader and Integrator: keeps time, resolves conflict, merges the work, checks the demo / organising, seeing the big picture / task lists, short meetings, GitHub basics / a plan and a working final demo.
- Animation: cards flip up like a deck of cards.
- Interaction: tap a card to enlarge it.
- Notes: "Four roles with what they do, who they suit, how to start and what they deliver."

**S45. Explore Your Role (8-minute activity)**
- Content: instructions: "1. Read the roles. 2. Pick a 1st and 2nd role. 3. Pick a field. 4. Write on the interest list: name, WhatsApp, roles, field, level (beginner / some / experienced)." A big `.timer` set to 08:00.
- Animation: a magnifying glass sweeps over the 4 role icons.
- Interaction: timer Start/Pause/Reset.
- Notes: "Explore the roles. Write your name, WhatsApp number, two role choices, your field and your level on the interest list."

**S46. How Teams Get Formed**
- Content: a flow: Interest list → Teams of 4 (all roles covered) → Mix of levels → Announced in the WhatsApp group. Plus a note: "Not sure? Join as an Explorer and switch after Wednesday."
- Animation: a conveyor belt moves people icons into 4-person teams.
- Interaction: `.stepper`.
- Notes: "Teams of four are made from the interest list with all roles covered and mixed levels. Teams are announced in the WhatsApp group. You can switch roles after Wednesday."

### LEVEL 7: GITHUB

**S47. Level 7 splash.**

**S48. Why GitHub?**
- Content: three icons: Backup (cloud), Collaboration (people), Portfolio (briefcase).
- Animation: files fly up into a cloud; the cloud pulses.
- Interaction: tap each icon to open a one-line reason.
- Notes: "GitHub is a backup, a collaboration tool and a portfolio."

**S49. GitHub Words**
- Content: five flip cards: Repo, Commit, Branch, Pull Request, Merge, each with a one-line beginner definition and a tiny icon.
- Animation: cards fan out.
- Interaction: `.flip`.
- Notes: "Repo: project folder. Commit: saved snapshot. Branch: a safe copy to work on. Pull request: a request to add your work. Merge: combine the work."

**S50. Branch Game**
- Content: an SVG graph with a `main` line and space to draw branches. Buttons: "Create branch", "Commit", "Pull Request", "Merge".
- Animation: commits appear as circles on the line; branch lines curve out and curve back in on merge.
- Interaction: the presenter taps the buttons to add commits and branches for real; a counter of commits; a merge animates with a small celebration. Reset button.
- Notes: "Work on your own branch, commit often, open a pull request and merge into main."

**S51. Team Workflow and Mistakes**
- Content: left "Rules": One repo, a branch per person, never push straight to main. Right "Mistakes": Merge conflicts, committing secrets (passwords and API keys).
- Animation: a "conflict" scene with two arrows colliding, then resolving; a key icon tries to go into a lock and gets a red X.
- Interaction: tap "Conflict!" to see two versions of one line and choose which to keep (two buttons), with feedback.
- Notes: "Use one repo, one branch per person and never push to main. Avoid merge conflicts and never commit secrets such as passwords or API keys."

### LEVEL 8: AI TOOLS AND AGENTS

**S52. Level 8 splash.**

**S53. How AI Changes Hackathons**
- Content: before and after: "Before: slow prototypes, few ideas" vs "Now: fast prototypes, more ideas".
- Animation: a snail vs rocket race; the rocket wins.
- Interaction: tap "Race!" to replay.
- Notes: "AI helps teams build prototypes faster and explore more ideas."

**S54. Tool Categories**
- Content: 4 columns: Chat and brainstorming (Claude, ChatGPT); Coding agents (Claude Code, Cursor, etc.); Design and UI (Canva, v0, Figma); Automation (n8n).
- Animation: tool icons pop in like app icons.
- Interaction: `.chip` expand with "use it for...".
- Notes: "Tool types: chat and brainstorming, coding agents, design and UI, and automation."

**S55. What is an AI Agent?**
- Content: a loop diagram: Goal → Plan → Act (use tools) → Check → repeat. Plain words: "An AI that does steps for you, not just answers."
- Animation: a token loops around the cycle continuously with arrows pulsing.
- Interaction: tap each stage to highlight it and show a one-line example.
- Notes: "An AI agent takes a goal, plans, uses tools to act, checks the result and repeats."

**S56. Rules and Where AI Fails**
- Content: left "Rules: AI assists, YOU understand and own the work." Right "Where AI fails: hallucinations, unreviewed code."
- Animation: Hacky "thinking" pose; a spot-the-error magnifier.
- Interaction: `.quiz` with 3 spot-the-mistake mini questions (e.g. "AI says the capital of Nepal is Pokhara. What do you do?" with options: Trust it / Check it / Ignore it), right answer = check it.
- Notes: "AI helps but you must understand and check everything. AI can invent facts and write buggy code."

### FINAL BOSS: CLOSING

**S57. Level Badges Recap**
- Content: 8 level badges in a row.
- Animation: badges drop onto a shelf with confetti.
- Interaction: tap badges to hear Hacky recap each level in one line.
- Notes: "Recap of the 8 levels."

**S58. What Happens Next**
- Content: a 3-stop path: "Teams and projects" → "Wednesday online session" → "Physical session: products and pitching". Mentor line: `Mentor: Divya D. Sharma`.
- Animation: the path draws; Hacky walks it.
- Interaction: `.stepper`.
- Notes: "Next: teams and projects, a Wednesday online session, then a physical session on products and pitching, with Divya D. Sharma as mentor."

**S59. Wednesday Session**
- Content: text from `CONFIG.wednesdaySession`. A calendar SVG with Wednesday highlighted and a video-call icon.
- Animation: a calendar page flips to Wednesday.
- Interaction: tap the calendar to bounce.
- Notes: "Wednesday: one hour online, QnA and next steps. The link will be in the WhatsApp group."

**S60. Next Physical Session: Pick a Date**
- Content: text from `CONFIG.nextPhysicalSession`, with a `.poll` of 3 date buckets: "Late Poush", "Early Magh", "Mid Magh" (EDIT ME).
- Animation: calendar pages flutter.
- Interaction: live poll; show the leading option.
- Notes: "The next physical session will be between 29 Poush and Magh. The date will be decided by the group."

**S61. Homework**
- Content: checklist: "Create a GitHub account", "Join the WhatsApp group", "Explore and find the role you love".
- Animation: a clipboard with ticks that draw.
- Interaction: tap to tick (+10 XP).
- Notes: "Homework by Wednesday: create a GitHub account, join the WhatsApp group and explore the role you love."

**S62. Feedback**
- Content: "Help me improve!" Show 4 questions as text: What was most useful? What was confusing or missing? Rate out of 5. One thing to improve. A big dashed square labelled "QR CODE HERE" plus the text of `CONFIG.feedbackLink`.
- Animation: a speech bubble with stars bouncing.
- Interaction: tap 1-5 stars for a demo rating.
- Notes: "Please fill in the feedback form. Tell us what was useful, what was missing and what to improve."

**S63. Q&A and Thank You**
- Content: "QUESTIONS?" big; below "Thank you!" and `CONFIG.presenter`, portfolio and GitHub.
- Animation: confetti burst on entry; question marks float; Hacky cheers.
- Interaction: tap anywhere to launch more confetti.
- Notes: "Thank you. Ask questions in the group or on Wednesday."

(The final deck therefore has about 63 slides. Keep the "Slide counter" accurate with the real total.)

---

## 13. JAVASCRIPT ARCHITECTURE

Organise `script.js` into these clearly commented sections, in this order:

1. `CONFIG` (Section 11).
2. State: `currentIndex`, `slides` (NodeList), `xp`, `notesMode`, `isAnimating`.
3. `fitStage()`: scales the stage, called on load, resize, fullscreenchange.
4. `goTo(index, direction)`: handles transition classes, updates the counter, the hash, Hacky's bubble, restarts animations, locks input for 500ms.
5. `next()`, `prev()`.
6. Input handlers: keyboard, button clicks, swipe (pointer events with start/end coordinates; ignore if the pointerdown target is inside `.dnd-item`, `input`, `button`, `.timer` or `.poll`).
7. `buildGrid()`: builds the grid menu from `data-title`.
8. `buildNotes()`: builds the notes cards from `data-title` and `data-notes`.
9. `fillConfig()`: puts CONFIG values into elements marked `data-cfg`.
10. Components, each as `initFlip()`, `initReveal()`, `initChips()`, `initPolls()`, `initQuiz()`, `initDnd()`, `initTimers()`, `initSteppers()`, `initTickLists()`.
11. Special games: `initBranchGame()` (S50), `initScopeGame()` (S25), `initFakeBuildGame()` (S32), `initTeamBuilder()` (S27), `initFreezeSlider()` (S30), `initConflictDemo()` (S51).
12. `addXP(n, x, y)`: updates the XP chip and shows a floating "+n".
13. `confetti()`: creates 40 small flat squares/circles in blue, yellow and ink, animates them 2s, removes them.
14. `init()` on `DOMContentLoaded`: calls everything, then `goTo(hashIndex || 0)`.

Code quality rules:
- Use `const`/`let`, small functions, descriptive names.
- Event delegation where practical.
- Never crash if an element is missing (always null-check).
- No `alert()`, `prompt()` or `confirm()`.
- Do not use localStorage or any storage.

---

## 14. ACCESSIBILITY AND SMART-BOARD FRIENDLINESS

- All interactive elements are real `<button>`s (or `role="button"` with `tabindex="0"` and Enter/Space handling).
- Text and outline contrast is high (ink on white or on yellow).
- Touch targets at least 64x64px; no hover-only behaviour. Hover effects must also work on tap.
- `touch-action: manipulation` on buttons; `touch-action: none` on draggable items; `user-select: none` on the stage.
- Respect `prefers-reduced-motion`.
- Provide `lang="en"` and a proper `<title>`: "Hackathon 101 · Workshop 2026".

---

## 15. BUILD ORDER (follow exactly)

1. Create `style.css` with the design tokens, the stage, the slide frame, the buttons and every reusable component.
2. Create `index.html` with the stage, the controls, the counter, the XP chip, the mascot SVG and ALL slides (63) with `data-title`, `data-notes` and `data-hacky`.
3. Create `script.js` and implement navigation first. Test: all slides can be reached with the buttons, keys, swipe and hash.
4. Implement the components, then the special games.
5. Implement Notes mode and the grid menu.
6. Add the idle and entrance animations for every slide (check that EACH slide has at least one animation).
7. Run the Acceptance Checklist below and fix everything that fails.

---

## 16. ACCEPTANCE CHECKLIST (verify before you finish)

- [ ] Exactly 3 files: `index.html`, `style.css`, `script.js`. No external resources.
- [ ] The background of every slide is white; colours are only white, blue, yellow and navy (plus green/red feedback).
- [ ] There is NO gradient in `style.css` (search for `gradient` and confirm zero results).
- [ ] There is NO progress bar. Only the small `N / TOTAL` counter.
- [ ] Navigation works with: on-screen buttons, swipe, keyboard, hash.
- [ ] Every slide has an entrance animation and at least one other animation or interaction.
- [ ] The mascot appears on every slide and its bubble text changes.
- [ ] XP chip, confetti and feedback animations work.
- [ ] The Notes mode shows every slide's notes and can jump to a slide.
- [ ] The grid menu lists every slide and jumps correctly.
- [ ] All drag-and-drop games work with touch and mouse.
- [ ] The timers (break and role-explore) work.
- [ ] CONFIG placeholders show up as dashed yellow "EDIT ME" boxes when not edited.
- [ ] Text is at least 26px on the 1920x1080 canvas and nothing overflows its slide.
- [ ] No console errors on load or when navigating through all slides.

Finish by printing the short summary requested in Section 0.
