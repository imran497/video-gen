# MilestoneVid - Milestone Video Generator

## Overview
MilestoneVid is a web application that helps indie developers create stunning animated celebration videos for their achievements. Users can generate short videos with slot machine-style counter animations and confetti effects to share milestones like follower counts, MRR, revenue, or any custom metric.

**Current State**: MVP Complete - Fully functional video generation and download

## Recent Changes (2024-11-25)
- **Major**: Switched to client-side video generation using canvas-confetti and MediaRecorder API
- Video generation now happens in the browser (faster, more reliable)
- Beautiful confetti effects using canvas-confetti library
- Videos export as WebM with VP9 codec for excellent quality and compatibility
- Full playback controls work in-browser preview
- Instant video generation (~4 seconds vs 15+ seconds server-side)

## Project Architecture

### Frontend (`client/src/`)
- **Pages**:
  - `home.tsx`: Main application page with control panel and preview
- **Components**:
  - `control-panel.tsx`: Number inputs, label customization, preset buttons, generate/download actions
  - `video-preview.tsx`: Canvas-based animation preview with playback controls
  - `theme-toggle.tsx`: Dark/light mode switcher
- **Lib**:
  - `video-recorder.ts`: Client-side video generation using canvas-confetti and MediaRecorder
- **Styling**: Tailwind CSS with shadcn/ui components, custom design tokens

### Backend (`server/`)
- **Routes**: Express server with static file serving
- **Storage**: In-memory storage (MemStorage)

### Shared (`shared/`)
- **Schema**: Video configuration types and validation schemas

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui, canvas-confetti, Wouter
- **Video Generation**: Browser-based using MediaRecorder API + canvas-confetti
- **Video Format**: WebM with VP9 codec (1080x1920, 30fps)
- **Backend**: Express.js, Node.js

## User Preferences
- Clean, modern design with smooth animations
- Two-column layout on desktop, stacked on mobile
- Beautiful loading states and error handling
- Professional typography (Inter + Space Grotesk)
- Delightful micro-interactions and confetti effects

## Key Features
1. **Counter Animation**: Slot machine-style rolling from start to end number with easing
2. **Custom Labels**: Text input with 6 preset options (Followers, MRR, Revenue, Users, Subscribers, Downloads)
3. **Live Preview**: Real-time canvas preview with play/pause/reset controls
4. **Confetti Effects**: Beautiful celebration animation using canvas-confetti at milestone moment
5. **Video Export**: Download as WebM (instant, high-quality)
6. **Dark Mode**: Full theme support with smooth transitions

## Development Notes
- Video generation uses offscreen canvas at 1080x1920 (9:16 portrait for mobile/social)
- MediaRecorder captures at 30fps with 5Mbps bitrate
- Easing function: ease-out-quad for natural acceleration/deceleration
- Form validation ensures end number > start number
- All interactive elements have proper test IDs for e2e testing
- Videos loop automatically in preview
