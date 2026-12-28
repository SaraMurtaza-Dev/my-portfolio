# Personal Portfolio — AI Developer

A modern, accessible personal portfolio for an AI developer specializing in autonomous agent systems, tool use, workflow orchestration, and high-performance full-stack AI applications.

Built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, and **GSAP**.

---

## ✦ Technical Stack & Architecture

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 (Semantic design tokens with light editorial palette)
- **Typography**: Manrope (Headings and body) & JetBrains Mono (Technical badges and metrics) loaded via `next/font/google`
- **Animations**: GSAP (`@gsap/react`, ScrollTrigger) with full `prefers-reduced-motion` compliance
- **Icons**: Lucide React
- **Architecture**: Server Components for zero-bundle static rendering; lightweight, isolated Client Components for interactions and animations

---

## ✦ Getting Started

### Prerequisites

- Node.js 18.18+ or 20+
- npm, pnpm, or yarn

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/SaraMurtaza/protfolio.git
cd protfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Validation

```bash
# Type check with TypeScript
npx tsc --noEmit

# Run Next.js production build
npm run build

# Start production server
npm start

# Run ESLint checks
npm run lint
```

---

## ✦ Content Customization & Configuration

All portfolio content, personal information, case studies, skills, and work history are centralized in a single typed configuration file:

📁 **`src/data/portfolio.ts`**

### Where to Replace Your Information

| Item | Location in `src/data/portfolio.ts` | Description |
| :--- | :--- | :--- |
| **Name & Role** | `portfolioData.profile.name`, `role`, `specialty` | Displayed across hero, navbar, metadata, and footer |
| **Email & Socials** | `portfolioData.profile.email`, `github`, `linkedin` | Contact links and mailto button with clipboard copy feedback |
| **Resume** | `portfolioData.profile.resumeUrl` | Place your PDF in `public/resume.pdf` and set `resumeUrl: '/resume.pdf'`. The button only appears when defined. |
| **Portrait** | `portfolioData.profile.portraitUrl` | Place your image in `public/portrait.jpg` and set `portraitUrl: '/portrait.jpg'`. If omitted, the layout balances using editorial typography. |
| **Availability** | `portfolioData.profile.availability` | Set status and custom label, or set to `undefined` to hide the badge. |
| **Biography** | `portfolioData.profile.bio.paragraphs` | Two concise paragraphs written in a direct first-person voice. |
| **Principles** | `portfolioData.profile.bio.workingPrinciples` | Three core technical and engineering tenets. |
| **Skills** | `portfolioData.skills` | 4 categories with contextual evidence and connected project slugs (no arbitrary percentage ratings). |
| **Projects** | `portfolioData.projects` | Array of projects with full case study sections (`overview`, `problem`, `architecture`, `aiImplementation`, `challenge`, `results`, etc.). |
| **Experience** | `portfolioData.experience` | Vertical career and education timeline. Section hides automatically if array is empty. |
| **Design Colors** | `src/app/globals.css` | Edit CSS variables (`--bg-page`, `--accent`, `--border`, etc.). |

---

## ✦ Content-Completion Checklist

Track which content is verified vs. placeholder/sample:

- [x] **Name**: Sara Murtaza
- [x] **Role**: AI Developer
- [x] **Specialty**: Agentic applications and full-stack AI development
- [x] **Email**: `s.murtaza.dev@gmail.com`
- [x] **GitHub**: `https://github.com/SaraMurtaza`
- [x] **LinkedIn**: `https://www.linkedin.com/in/sara-murtaza-05b0793b1/`
- [x] **Availability**: Available for select opportunities & AI consulting
- [x] **Biography**: First-person bio focused on deterministic agent systems and full-stack AI
- [x] **Skills**: 4 categories with evidence-based descriptions (no arbitrary percentage ratings)
- [x] **Experience**: FISTA Solutions (AI Developer), Virtual University of Pakistan (BSCS), Superior College
- [ ] **Resume File**: Place your resume in `public/resume.pdf` and enable `resumeUrl` in `src/data/portfolio.ts`
- [ ] **Resend API Key**: Add your free API key to `.env.local` (`RESEND_API_KEY=re_...`) for direct email delivery
- [ ] **Portrait Photo**: Optional portrait image path in `public/`
- [ ] **Custom Domain**: Update `websiteUrl` in `src/data/portfolio.ts` for canonical SEO URLs
- [ ] **Production Projects**: Replace sample showcase entries (`isSample: true`) with live production links when deployed

---

## ✦ Design System & Palette Tokens

The website implements a calm, light, editorial visual direction:

| Token | Hex Value | Role & Usage |
| :--- | :--- | :--- |
| **Page background** | `#F9FAF4` | Warm porcelain / light cream main canvas & light surfaces |
| **Brand Anchor** | `#4A6163` | Deep slate teal / muted charcoal (headings, badges, primary dark actions) |
| **Warm Accent** | `#F9A66C` | Warm apricot / soft peach-orange (primary interactive CTA buttons, active tabs, focus rings) |
| **Amber Highlight** | `#FFC94B` | Golden amber / sunflower yellow (specular highlights, featured badges, middle gradient stops) |
| **Coral Accent** | `#F17A7E` | Soft watermelon coral (button hover states, lively energetic tags, gradient endpoints) |
| **Surface** | `#FFFFFF` | Cards, elevated containers, and input fields |
| **Border** | `#E4E4E7` | Surface borders and structural dividers |

---

## ✦ GSAP Motion & Accessibility

- **Hero Entrance**: Staggered upward reveals for role badge, headline, copy, CTAs, and diagram (0.6–0.8s, 16–20px offset).
- **Section Reveals**: Scroll-triggered subtle elevation (`once: true`) as sections enter the viewport.
- **Micro-Interactions**: 2–4px card lifts with subtle shadow expansion on capable pointer devices.
- **Reduced-Motion Support**: Built using `gsap.matchMedia('(prefers-reduced-motion: reduce)')`. Users with motion sensitivities receive immediate settled layout states with no movement-based transforms.
- **Native Scrolling & A11y**: Preserves browser default scrolling, text selection, and native cursor behavior. Conforms to WCAG 2.2 AA standards (4.5:1 text contrast, accessible focus rings, ~44px minimum touch targets, ARIA landmarks, and a skip-to-content link).

---

## ✦ Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub.
2. Import the repository on [Vercel](https://vercel.com).
3. Next.js App Router will be detected automatically.
4. Deploy with zero additional configuration needed.

---

## ✦ License

MIT © Sara Murtaza
