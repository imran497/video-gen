# MilestoneVid - Milestone Video Generator

## Overview
MilestoneVid is a web application that helps indie developers create stunning animated celebration videos for their achievements. Users can generate short videos with slot machine-style counter animations and confetti effects to share milestones like follower counts, MRR, revenue, or any custom metric.

**Current State**: MVP in development - Frontend complete with beautiful UI, backend implementation in progress

## Recent Changes (2024-11-24)
- Created complete data schema for video configuration
- Implemented all frontend components with exceptional visual polish:
  - Two-column responsive layout (control panel + preview)
  - Beautiful control panel with number inputs, label customization, and preset buttons
  - Live video preview canvas with 16:9 aspect ratio
  - Smooth counter animation with easing functions
  - Confetti celebration effects using canvas-confetti
  - Playback controls (play/pause/reset)
  - Dark mode support with theme toggle
  - Loading state with spinner in generate button
- Configured design tokens (Inter + Space Grotesk fonts)
- Added SEO meta tags and proper page title
- Implemented backend video generation with Node Canvas and FFmpeg
- Fixed critical bug: temp frames now stored in os.tmpdir() to prevent cleanup issues
- Integrated frontend with backend API for video generation and download

## Project Architecture

### Frontend (`client/src/`)
- **Pages**:
  - `home.tsx`: Main application page with control panel and preview
- **Components**:
  - `control-panel.tsx`: Number inputs, label customization, preset buttons, generate/download actions
  - `video-preview.tsx`: Canvas-based animation preview with playback controls
  - `theme-toggle.tsx`: Dark/light mode switcher
- **Styling**: Tailwind CSS with shadcn/ui components, custom design tokens

### Backend (`server/`)
- **Routes**: `/api/generate-video` (to be implemented)
- **Storage**: In-memory storage (MemStorage)
- **Video Generation**: Canvas-based rendering with FFmpeg export (planned)

### Shared (`shared/`)
- **Schema**: Video configuration types and validation schemas

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, shadcn/ui, canvas-confetti, Wouter (routing)
- **Backend**: Express.js, Node.js
- **Animation**: HTML5 Canvas API for rendering
- **Video Export**: FFmpeg (planned for MP4 generation)

## User Preferences
- Clean, modern design with smooth animations
- Two-column layout on desktop, stacked on mobile
- Beautiful loading states and error handling
- Professional typography (Inter + Space Grotesk)
- Delightful micro-interactions and confetti effects

## Key Features
1. **Counter Animation**: Slot machine-style rolling from start to end number
2. **Custom Labels**: Text input with preset options (Followers, MRR, Revenue, etc.)
3. **Live Preview**: Real-time canvas preview with playback controls
4. **Confetti Effects**: Celebration animation at milestone moment
5. **Video Export**: Download as MP4 (backend integration pending)
6. **Dark Mode**: Full theme support with smooth transitions

## Development Notes
- Canvas rendering at 2x resolution for sharp output
- Easing function: ease-out-quad for natural acceleration/deceleration
- 16:9 aspect ratio for social media compatibility
- Form validation ensures end number > start number
- All interactive elements have proper test IDs for e2e testing
