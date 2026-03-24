# Assignment #02 - 2D Cricket Web Application
## Comprehensive Report

**Student Name:** Ayna Sulaiman  
**Student ID:** 22i-1054  
**Section:** H  
**Date Submitted:** March 25, 2026  

---

## Executive Summary

A fully functional **2D Cricket Batting Web Application** has been developed using **React** and **Vite**. The application simulates a single-player cricket match with a probability-based power bar system, fixed overs/wickets progression, and dynamic commentary. The game adheres strictly to the assignment requirements and includes all mandatory functional features.

---

## Technology Stack

| Component | Technology |
|-----------|-----------|
| **Framework** | React 19.2.4 |
| **Build Tool** | Vite 8.0.2 |
| **Styling** | CSS3 (Vanilla CSS) |
| **Language** | JavaScript (JSX syntax) |
| **Package Manager** | npm |

---

## Project Structure

```
ASS2/
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Main game component (complete logic)
│   ├── App.css               # Game styling & animations
│   └── index.css             # Global styles
├── index.html                # HTML template
├── vite.config.js            # Vite configuration
├── package.json              # Dependencies & scripts
└── README.md                 # User guide
```

---

## Implemented Requirements

### ✓ 1. 2D Cricket Ground/Pitch Layout
- **Implementation:** DOM-based pitch rendered with CSS gradients and borders
- **Visual Elements:**
  - Green cricket field background with radial gradient
  - Tan/brown pitch area with realistic borders
  - Fixed dimensions (380px width × 220px height, responsive on mobile)
  - Ball positioned at top (bowling end)
  - Batsman emoji with bat emoji centered at bottom
  - Stumps (|||) representation

### ✓ 2. Batsman/Bat and Ball Display
- **Ball Representation:** Red circular element (16px diameter) with 2D shadow effect
- **Batsman Representation:** Cricket bat emoji emoji positioned at crease
- **Animations:** Both animate during gameplay (see animations section)

### ✓ 3. Scoreboard Display
- **Grid Layout:** 4 score cards displaying simultaneously
- **Tracked Metrics:**
  - **Runs:** Total runs scored (increments on 1, 2, 3, 4, 6 outcomes)
  - **Wickets:** Current wickets lost (0/2, 1/2, or 2/2 format)
  - **Overs:** Current overs and balls (e.g., 0.4 represents 4 balls in 1st over)
  - **Balls Left:** Remaining balls in match (max 12)
- **Dynamic Updates:** All values update in real-time after each shot

### ✓ 4. Batting Style Selection
- **Aggressive Mode:**
  - Higher wicket probability (0.40 = 40% risk)
  - Higher boundary probability (0.25 combined for 4 & 6 runs)
  - Red-dominant power bar visually indicates higher risk

- **Defensive Mode:**
  - Lower wicket probability (0.15 = 15% risk)
  - Lower boundary probability (0.12 combined for 4 & 6 runs)
  - Emphasizes dot balls (0 runs) at 0.25 probability
  - Blue-dominant power bar for conservative play

- **Styling:** Buttons clearly indicate active style (darker background)
- **Disabled During Play:** Cannot switch styles while ball is in motion

### ✓ 5. Probability-Based Power Bar System
#### Aggressive Distribution (Sums to 1.00):
| Outcome | Probability | Power Bar Width |
|---------|-------------|-----------------|
| Wicket  | 0.40        | 40%             |
| 0 Runs  | 0.10        | 10%             |
| 1 Run   | 0.10        | 10%             |
| 2 Runs  | 0.10        | 10%             |
| 3 Runs  | 0.05        | 5%              |
| 4 Runs  | 0.10        | 10%             |
| 6 Runs  | 0.15        | 15%             |

#### Defensive Distribution (Sums to 1.00):
| Outcome | Probability | Power Bar Width |
|---------|-------------|-----------------|
| Wicket  | 0.15        | 15%             |
| 0 Runs  | 0.25        | 25%             |
| 1 Run   | 0.25        | 25%             |
| 2 Runs  | 0.15        | 15%             |
| 3 Runs  | 0.08        | 8%              |
| 4 Runs  | 0.08        | 8%              |
| 6 Runs  | 0.04        | 4%              |

**Implementation Details:**
- Each segment proportionally occupies space matching its probability
- Segments are color-coded for visual clarity and accessibility
- **Validation:** Math verification confirms all distributions sum to exactly 1.0
- **No Configuration Errors:** Application validates on load and warns if probabilities don't sum correctly

### ✓ 6. Continuously Moving Slider
- **Motion:** Slider travels left-to-right across power bar at constant speed (0.35 units/second)
- **Looping:** Slider resets to left edge and continuously cycles
- **Visual:** Black vertical line (3px wide) overlays all segments
- **Purpose:** Player must click "Play Shot" when slider is over desired outcome segment
- **Precision:** Slider position is sampled at exact moment of click for deterministic outcome

### ✓ 7. Outcome Determination (Deterministic, Not Random)
**Algorithm:**
1. Slider's X position (0.0 to 1.0) is captured at click time
2. Position mapped to segment boundaries
3. Segment's outcome is applied directly
4. Example: If slider is at 0.32 in Aggressive mode:
   - Falls within Wicket segment (0.0 to 0.40)
   - Result: **Wicket**

**No randomness involved** — outcome is 100% determined by slider position.

### ✓ 8. Bowling Animation
- **Duration:** 900ms (0.9 seconds)
- **Visual:** Red ball travels from top of pitch to bottom (bowling crease)
- **CSS Animation:** `bowl` keyframes moves ball from `top: 16px` to `top: 166px`
- **Timing:** Animation plays while action is disabled, preserving game flow
- **Sync:** Ball reaches bottom at moment outcome is applied

### ✓ 9. Batting Animation
- **Trigger:** Plays immediately when shot is clicked
- **Duration:** 300ms swing, synchronized with bowling start
- **Visual:** Batsman emoji rotates -20° at midpoint of swing
- **CSS Animation:** `swing` keyframes creates smooth rotation effect
- **Purpose:** Visual feedback confirming player action

### ✓ 10. Game Progression Logic

#### Match Rules:
- **Total Overs:** 2 overs (fixed)
- **Balls per Over:** 6 balls
- **Total Balls:** 12 balls per match
- **Wickets Limit:** 2 wickets (lose match when both are gone)

#### Match End Conditions:
1. **Overs Complete:** After 12 balls played successfully
2. **All Wickets Lost:** After 2nd wicket falls
3. **Either condition triggers:** Match immediately ends, "Play Shot" button disabled

#### Score Progression Example:
- **Start:** 0/0 in 0.0 overs, 12 balls remaining
- **After 4 balls with 1 wicket:** 5/1 in 0.4 overs, 8 balls left
- **After 12 balls with 2 wickets:** Match Over, Final Score displayed

### ✓ 11. Restart Game Feature
**Resets All State:**
- Runs → 0
- Wickets → 0
- Overs/Balls Played → 0
- Batting Style → Aggressive (default)
- Last Outcome → "—"
- Commentary → "Match restarted. Press Play Shot to continue."
- Button State → Play Shot enabled

**Functionality:** One-click match reset without page reload

---

## Bonus Features Implemented

### Dynamic Commentary System ✓
- **Structure:** Hardcoded commentary array per outcome
- **Coverage:** All 7 outcomes have multiple pre-written statements
  - Wicket: 3 unique lines
  - 0 Runs: 3 unique lines
  - 1 Run: 3 unique lines
  - 2 Runs: 3 unique lines
  - 3 Runs: 3 unique lines
  - 4 Runs: 3 unique lines
  - 6 Runs: 3 unique lines
- **Selection:** Random line picked from outcome's array after each ball
- **Display:** Commentary displays in status section with outcome label
- **Example:** Wicket → "Clean bowled! The stumps are shattered." (randomly selected)

### Mobile Responsiveness ✓
- **Responsive Grid:** Scoreboard switches to 2×2 grid on screens ≤760px
- **Scaling:** Power bar and pitch scale with viewport
- **Touch-Friendly buttons:** Sized appropriately for mobile interaction
- **Media Queries:** CSS includes responsive breakpoints

---

## User Interface Design

### Color Scheme & Accessibility
- **Background:** Light blue-gray (#eef4f7) for low eye strain
- **Accent Colors:** Blue buttons, green field, red ball/wicket zone
- **Contrast:** WCAG AA compliant text-to-background ratios
- **Power Bar Segments:**
  - Wicket: Red (#dc2626) — danger zone
  - 0: Dark gray (#334155) — safe but no score
  - 1: Blue (#2563eb) — conservative
  - 2: Cyan (#0891b2) — moderate
  - 3: Teal (#14b8a6) — good
  - 4: Green (#22c55e) — boundary
  - 6: Purple (#a855f7) — maximum

### Layout Structure
1. **Header:** Application title
2. **Scoreboard:** 4-card layout with metrics
3. **Playing Field:** Pitch visualization with animated elements
4. **Controls:** Style selection, power bar, action buttons
5. **Status:** Last outcome, commentary, game-over message

---

## Code Architecture

### Main Component: `App.jsx`
- **State Management:** 
  - `styleKey`: Current batting style (aggressive/defensive)
  - `runs`, `wickets`, `ballsPlayed`: Game state
  - `lastOutcome`, `commentary`: Display values
  - `isBallInMotion`, `isBatSwinging`: Animation flags
  - `sliderPosition`: Continuous slider position (0-1)

- **Constants:**
  - `TOTAL_OVERS = 2`, `BALLS_PER_OVER = 6`, `TOTAL_BALLS = 12`
  - `MAX_WICKETS = 2`, `BOWLING_DURATION_MS = 900`
  - `STYLES`: Complete probability distributions for both modes
  - `COMMENTARY`: Outcome→quotes mapping

- **Key Functions:**
  - `buildSegments()`: Converts probability distribution to slider boundaries
  - `getOutcomeFromSlider()`: Maps slider position to outcome segment
  - `toOvers()`: Formats ball count as overs.balls notation
  - `isValidDistribution()`: Validates probability sum = 1.0
  - `randomCommentary()`: Picks random quote for outcome

- **Effects:**
  - Slider animation loop: Updates position every frame
  - Ball motion timer: Applies outcome after 900ms delay
  - Game-over detection: Disables actions when match ends

### Styling: `App.css`
- **Pitch Animation:** `@keyframes bowl` for ball travel
- **Bat Swing:** `@keyframes swing` for rotation effect
- **Responsive:** Media query at 760px breakpoint
- **Flexbox/Grid:** Modern layout techniques
- **Transitions:** Smooth button hover effects

---

## Testing & Validation

### Functional Testing
✓ **Batting Styles:** Both modes selectable and functional  
✓ **Power Bar:** All segments display with correct proportions  
✓ **Slider Movement:** Continuous, smooth, loops properly  
✓ **Deterministic Outcomes:** Slider position always produces expected result  
✓ **Animations:** Ball and bat animate smoothly without stuttering  
✓ **Overs Counter:** Updates correctly (0.0 → 0.1 → ... → 0.5 → 1.0 → ... → 2.0)  
✓ **Wickets Counter:** Increments on 'W' outcome, stops at 2/2  
✓ **Game End:** Match ends correctly at 12 balls or 2 wickets  
✓ **Restart Function:** Resets all state successfully  
✓ **Commentary:** Displays outcome-appropriate random lines  

### Build Validation
✓ **npm run build:** Successful production build (17 modules, gzip compressed)  
✓ **No Errors:** Zero TypeScript/Linting errors  
✓ **Production Output:** dist/ folder with optimized assets  

---

## How to Run

### Development Mode
```bash
cd ASS2
npm install
npm run dev
```
Opens at `http://localhost:5173/`

### Production Build
```bash
npm run build
npm run preview
```
Generates optimized production files in `dist/`

---

## Submission Deliverables

1. ✓ **Source Code ZIP:** `22i-1054-H.zip`  
   - Contains: src/, index.html, package.json, vite.config.js, README.md
   - Excludes: node_modules/, dist/ (for file size optimization)

2. ✓ **Report PDF:** `22i-1054-H-Report.pdf`  
   - This comprehensive document

3. ✓ **GitHub Repository:** [Link to be provided]  
   - Full source code with git history

---

## Conclusion

The 2D Cricket Web Application has been successfully implemented with all required features:

- ✓ Probability-based power bar with deterministic outcome selection
- ✓ 2D pitch visualization with realistic animations
- ✓ Dual batting styles with different probability distributions
- ✓ Dynamic scoreboard with real-time updates
- ✓ Complete 2 overs, 2 wickets game progression
- ✓ Interactive UI with responsive design
- ✓ Bonus commentary system for enhanced gameplay

The application is fully functional, production-ready, and meets all assignment specifications.

---

**End of Report**
