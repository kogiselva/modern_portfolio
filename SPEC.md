# Kogila Selvaganesh - Modern React Portfolio

## Project Overview
- **Project Name**: Portfolio Website
- **Type**: Single Page React Application
- **Core Functionality**: Professional portfolio showcasing skills, projects, and career transition story
- **Target Users**: Recruiters, hiring managers, potential clients

---

## UI/UX Specification

### Layout Structure
- **Navigation**: Fixed top navbar with smooth scroll links
- **Hero Section**: Full viewport height with name, title, and CTA buttons
- **About Section**: Career transition narrative
- **Skills Section**: Categorized skill cards
- **Projects Section**: Project cards with links
- **Contact Section**: Contact form and social links
- **Footer**: Minimal footer with copyright

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primary**: `#0D1B2A` (Deep Navy)
- **Secondary**: `#1B263B` (Dark Slate)
- **Accent**: `#E0AFA0` (Dusty Rose)
- **Accent Alt**: `#F4D58D` (Warm Gold)
- **Text Primary**: `#EAEAEA` (Off White)
- **Text Secondary**: `#A0A0A0` (Muted Gray)
- **Success**: `#4ECDC4` (Teal)

#### Typography
- **Headings**: "Playfair Display", serif - elegant and distinctive
- **Body**: "Source Sans 3", sans-serif - clean and readable
- **Accent**: "Caveat", cursive - for decorative elements

#### Font Sizes
- Hero Name: 4rem (mobile: 2.5rem)
- Section Titles: 2.5rem (mobile: 1.8rem)
- Subheadings: 1.5rem
- Body: 1rem
- Small: 0.875rem

#### Spacing System
- Section Padding: 100px vertical
- Container Max Width: 1200px
- Card Gap: 2rem
- Component Gap: 1rem

#### Visual Effects
- Glassmorphism cards with backdrop blur
- Subtle gradient overlays
- Smooth hover transitions (0.3s ease)
- Floating animation on hero elements
- Staggered fade-in animations on scroll

### Components

#### 1. Navbar
- Transparent background, becomes solid on scroll
- Logo/Name on left
- Navigation links: About, Skills, Projects, Contact
- Mobile: Hamburger menu

#### 2. Hero Section
- Animated typing effect for subtitle
- Two buttons: "View Projects" (primary), "Download Resume" (outline)
- Decorative floating shapes
- Profile placeholder or initial

#### 3. About Section
- Photo placeholder area
- Career transition story with highlighted key points
- "What I Focus On" section
- Strengths as bullet points with icons

#### 4. Skills Section
- 4 category cards (Frontend, Backend, Database, Tools)
- Each skill displayed as pill/tag with hover effect
- Icon for each category
- Grid layout: 2x2 on tablet, 4x1 on desktop

#### 5. Projects Section
- Project cards with:
  - Project image placeholder
  - Project name
  - Description
  - Tech stack tags
  - Features list
  - Live Demo & GitHub buttons
- 2-column grid on desktop, 1-column on mobile

#### 6. Contact Section
- Left side: Contact info (email, phone, LinkedIn, GitHub)
- Right side: Contact form (name, email, message fields)
- Form validation with error messages
- Submit button with loading state

#### 7. Footer
- Copyright text
- Social links

---

## Functionality Specification

### Core Features
1. **Smooth Scroll Navigation** - Click nav links to scroll to sections
2. **Scroll-triggered Animations** - Elements animate in on scroll
3. **Responsive Design** - Fully functional on all devices
4. **Contact Form** - Controlled React form with validation
5. **Interactive Hover States** - All interactive elements have feedback
6. **PDF Resume Download** - Button triggers download (placeholder link)

### User Interactions
- Navbar scroll effect
- Button hover/click states
- Form input focus states
- Project card hover effects
- Skill tag hover animations

### Data Handling
- Static content (no backend)
- Form submission logs to console (demo)

---

## Content Specification

### Personal Info
- **Name**: Kogila Selvaganesh
- **Title**: Frontend & MERN Stack Developer
- **Location**: Sivakasi, Tamil Nadu
- **Phone**: 9894039804
- **Email**: kogiselvarahu@gmail.com
- **LinkedIn**: linkedin.com/in/kogila-selvaganesh-b9165a35b

### Career Story
> "I am a B.E. graduate with professional experience in teaching and administration. After a career break, I transitioned into full-stack web development with a strong focus on React and Node.js. I have built dynamic web applications including a MERN-based resort booking system with authentication and admin panel. I am passionate about building clean, scalable, and user-friendly web applications."

### Skills

**Frontend**
- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- Tailwind CSS
- Bootstrap

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Tools**
- Git
- GitHub
- Vercel
- Render
- Postman
- VS Code

### Projects

**1. GrowMyTherapy – Mental Health Platform**
- Tech: React.js, Tailwind CSS, React Router
- Features: Responsive UI, Routing, State management, API integration, Form validation
- Links: Live Demo, GitHub

**2. Nandhini Resort Booking Website**
- Tech: React.js, Node.js, Express.js, MongoDB, JWT
- Features: Booking interface, RESTful APIs, JWT authentication, CRUD operations
- Links: Live Demo, GitHub

---

## Acceptance Criteria

1. ✅ Page loads without errors
2. ✅ All sections visible and properly styled
3. ✅ Navigation scrolls smoothly to sections
4. ✅ Responsive on mobile, tablet, and desktop
5. ✅ All buttons have hover effects
6. ✅ Contact form validates inputs
7. ✅ Animations play on scroll
8. ✅ Colors match specification exactly
9. ✅ Fonts load correctly
10. ✅ No console errors

---

## Tech Stack
- React 18
- CSS3 (Custom + Variables)
- React Icons
- Google Fonts
- No external UI frameworks (custom styling)
