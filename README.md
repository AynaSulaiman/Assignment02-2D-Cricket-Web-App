# Assignment #02 - 2D Cricket Web Application (React)

This project implements a single-player 2D cricket batting game using **React + Vite**.

## Implemented Requirements

- 2D cricket ground and pitch layout
- Batsman and ball rendered on pitch
- Dynamic scoreboard:
  - Total runs
  - Wickets fallen
  - Overs and balls remaining
- Batting style selection:
  - Aggressive (higher wicket chance, higher boundary chance)
  - Defensive (lower wicket chance, lower boundary chance)
- Probability-based power bar:
  - Outcomes: `Wicket, 0, 1, 2, 3, 4, 6`
  - Segment widths are proportional to probability values
  - Each style distribution sums to exactly `1.00`
- Continuously moving slider over power bar
- Shot outcome depends only on slider segment at click time (no random outcome selection)
- Bowling animation before outcome is applied
- Bat swing animation when shot is played
- Proper game progression:
  - 2 overs (12 balls)
  - 2 wickets limit
  - Match ends when overs complete or wickets exhausted
- Restart game resets runs, wickets, overs/balls, style, and state
- Bonus: Dynamic commentary system with multiple hardcoded lines per outcome

## Probability Distributions

### Aggressive
- Wicket: 0.40
- 0: 0.10
- 1: 0.10
- 2: 0.10
- 3: 0.05
- 4: 0.10
- 6: 0.15

### Defensive
- Wicket: 0.15
- 0: 0.25
- 1: 0.25
- 2: 0.15
- 3: 0.08
- 4: 0.08
- 6: 0.04

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Submission Checklist

1. ZIP source code folder as: `22i-1054-H.zip`
2. Create PDF report as: `22i-1054-H-Report.pdf`
3. Submit GitHub repository link
