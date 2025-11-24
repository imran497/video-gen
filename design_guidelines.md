# Design Guidelines: Milestone Video Generator

## Design Approach

**Selected Approach**: Reference-Based with Creative Tool Inspiration

Draw from modern creative tools (Canva, Kapwing) for intuitive controls combined with Linear's clean interface aesthetic. Focus on immediate visual feedback and playful interactions suitable for celebration content.

**Core Principles**:
- Instant gratification: Preview updates in real-time
- Delightful simplicity: Complex output, simple inputs
- Creative empowerment: Professional results without expertise

## Layout System

**Spacing Foundation**: Use Tailwind units of 2, 4, 6, 8, 12, and 16 for consistent rhythm

**Primary Layout**: Two-column split layout (Desktop)
- Left Panel (40%): Control panel with inputs and settings
- Right Panel (60%): Live video preview canvas
- Mobile: Stack vertically with preview first, controls below

**Container Strategy**:
- Max-width: 1400px for optimal wide-screen experience
- Preview area: Maintains 9:16 aspect ratio (vertical video format)
- Control panel: Fixed width with scrollable content

## Typography Hierarchy

**Font Selection**: Google Fonts
- Primary: Inter (UI, controls, labels)
- Display: Space Grotesk (preview template numbers and text)

**Hierarchy**:
- H1 (App Title): 2xl, bold
- H2 (Section Headers): lg, semibold  
- Labels: sm, medium
- Input Values: xl, bold (emphasize numbers)
- Preview Counter: 6xl-8xl, black (hero number display)
- Preview Label: xl, medium

## Component Library

### Control Panel Components

**Number Input Cards**:
- Prominent numeric inputs for start/end values
- Large touch targets (min 48px height)
- Clear labels above inputs
- Inline validation feedback

**Text Customization**:
- Single-line input for custom label text
- Character counter (recommend 20 char max)
- Preset quick-select buttons (Followers, MRR, Revenue, Users)

**Template Selector** (Future-ready):
- Horizontal scrollable card gallery
- Preview thumbnails showing animation style
- Active state with distinct border treatment

**Action Buttons**:
- Primary CTA: "Generate Preview" (prominent, full-width)
- Secondary: "Download Video" (appears after generation)
- Tertiary: "Reset" (subtle, top-right of panel)

### Preview Canvas

**Video Preview Container**:
- Centered 9:16 canvas with subtle shadow
- Dark background to simulate video environment
- Play/Pause control overlay (appears on hover)
- Timeline scrubber at bottom

**Counter Display**:
- Massive numbers centered in frame
- Slot machine rolling animation effect
- Label text positioned below counter
- Confetti layer overlaying entire canvas

**Preview States**:
- Idle: Shows starting number with gentle pulse
- Generating: Progress indicator
- Ready: Playable video with controls
- Error: Friendly error message with retry option

## Navigation & Header

**Minimal Top Bar**:
- App logo/name (left)
- Help/Documentation icon (right)
- No complex navigation needed for single-purpose tool

## Interaction Patterns

**Real-time Preview Updates**:
- Number inputs trigger instant preview refresh
- Text changes update preview immediately
- No "apply" button needed - live feedback

**Generation Flow**:
1. Input numbers → Preview updates
2. Customize text → Preview reflects changes  
3. Click Generate → Animation plays in preview
4. Download button activates when ready

**Animation Specifications**:
- Counter duration: 2-3 seconds for rolling effect
- Confetti: Triggers at exact milestone moment
- Easing: Accelerated start, decelerated finish (excitement build-up)

## Accessibility Considerations

- All inputs have visible labels
- Preview includes keyboard controls (spacebar to play/pause)
- Download includes file naming option
- High contrast maintained throughout UI
- Focus states on all interactive elements

## Responsive Behavior

**Desktop (lg+)**:
- Side-by-side layout with fixed proportions
- Preview maintains aspect ratio, scales to fit

**Tablet (md)**:
- Maintain two-column with adjusted ratios (50/50)
- Slightly smaller preview

**Mobile (base)**:
- Single column stack
- Preview: Full width, auto height (maintain 9:16)
- Controls: Full width cards with comfortable spacing (p-4)
- Sticky download button at bottom when video ready

## Images

No hero image needed. This is a tool-focused application where the video preview canvas serves as the primary visual anchor. The interface should feel clean and uncluttered, letting the user's generated content be the hero element.