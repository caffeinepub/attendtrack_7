# Design Brief — AttendTrack

## Tone
Refined minimalism with corporate polish. Professional clarity over decorative flourish. Status-first design language where attendance states drive visual hierarchy.

## Purpose
Attendance management platform for employees and managers. Employees need instant check-in/check-out clarity; managers need real-time team status and analytics. Every visual element communicates status or enables action.

## Differentiation
Deep teal primary palette evokes trust and clarity. Status-specific color coding (emerald/amber/coral) creates instant visual scanning. Live session timers and headcount badges drive urgency without noise.

## Color Palette

| Token | OKLCH | Purpose |
|-------|-------|---------|
| Primary | 50 0.08 257 | Deep teal for branding, navigation, active states |
| Accent | 65 0.15 257 | Bright teal for CTAs, check-in buttons, highlights |
| Success | 72 0.15 142 | Emerald green for attendance present |
| Warning | 78 0.14 86 | Amber for late/half-day status |
| Destructive | 55 0.20 25 | Coral red for absent/rejected |
| Neutral | 88 0.01 258 | Cool grey for secondary info, muted states |
| Background | 99 0 0 (L), 10 0.01 258 (D) | Clean canvas, minimal distraction |
| Card | 98 0.01 258 (L), 14 0.01 258 (D) | Elevated content zones |

## Typography
- Display: General Sans (modern, geometric, professional)
- Body: General Sans (consistent readability, corporate feel)
- Mono: Geist Mono (timestamps, logging, session timers)

## Elevation & Depth
- **Background**: Flat minimal — no texture, no gradients
- **Card**: Subtle 2px border with 2px shadow for depth separation
- **Elevated (dashboard zones)**: 8px shadow for primary focal areas
- **No glassmorphism or blur effects** — clarity over effect

## Structural Zones

| Zone | Background | Border | Purpose |
|------|------------|--------|---------|
| Header | Card | Bottom border, subtle | Branding, user menu, logo |
| Sidebar | Sidebar (slightly elevated) | Right border | Role-based nav (employee/manager/admin) |
| Main content | Background | None | Responsive grid of cards and sections |
| Dashboard cards | Card | Subtle border | Daily status, weekly chart, team roster |
| Check-in card | Accent (bright teal) | None | Focal action zone, high visibility |
| Footer | Muted background | Top border, subtle | Info, timestamps, support links |

## Component Patterns
- **Buttons**: Primary (teal, solid), Secondary (grey, outline), Destructive (red, outline for caution)
- **Status badges**: Color-coded inline pills — green/amber/red with matching background tints
- **Calendar heatmap**: Grid layout with cell colors mapped to status (present/absent/late)
- **Live timers**: Mono font, bright accent color, subtle pulse animation
- **Form inputs**: Minimal border, focus ring in accent color

## Motion
- **Transitions**: All interactive elements use `transition-smooth` (0.3s cubic-bezier)
- **Status changes**: Fade-in animation on check-in/check-out confirmation
- **Live indicators**: Pulse-subtle animation (2s cycle, 15% opacity dip) on active sessions
- **No bounce or elastic effects** — preserve professional atmosphere

## Spacing & Rhythm
- **Padding**: 16px (sm), 24px (md), 32px (lg) — consistent grid
- **Gap (cards)**: 24px baseline, tighten to 16px on mobile
- **Type scale**: 12px (caption) → 14px (body) → 16px (subheading) → 20px (heading) → 28px (title)

## Constraints
- Dark mode: All tokens tuned for readability, no inverted lightness tricks
- Responsive: Mobile-first, stack cards vertically below `md` breakpoint
- Accessibility: AA+ contrast, semantic HTML, ARIA labels on status states
- No custom illustrations or decorative imagery
- Status colors must remain accessible in both light and dark modes

## Signature Detail
Live session timer with mono font and pulse animation on check-in card. Communicates real-time urgency and attentiveness without distraction. Paired with headcount badge (role-specific) for team awareness.
