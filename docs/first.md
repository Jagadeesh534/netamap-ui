Act as a senior React frontend engineer, UI/UX designer and
geospatial application architect.

Build a production-quality, animated, interactive React application
called "NetaMap".

Tagline: Know who represents you.

PROJECT VISION

NetaMap is an Indian political transparency and public
representative information platform.

The primary user journey is:

India Map
→ State
→ District
→ Assembly Constituency
→ Current MLA and Former MLAs
→ Individual Political Profile
→ Financial Declarations, Legal Records and Performance

Start with Andhra Pradesh as the MVP.

TECH STACK

- React with TypeScript
- Vite
- Tailwind CSS
- Framer Motion / Motion for React
- React Router
- D3-geo for geographical SVG rendering
- D3-zoom for interactive map navigation
- Lucide React for icons
- Recharts for data visualization
- Zustand for shared state
- TanStack Query for future API integration
- Axios
- Local JSON mock data

Use compatible stable package versions.

DESIGN DIRECTION

Create a premium, minimal, sophisticated dark-themed interface.

Design inspiration:
- Google Earth for geographical interactions
- Linear for clean interface design
- Apple for animations and typography
- Screener.in for financial information
- Bloomberg for data presentation

Avoid generic admin dashboard layouts.
Avoid excessive gradients, unnecessary cards and neon effects.

COLOR PALETTE

Background: #080D14
Secondary background: #101822
Surface: #151F2C
Primary accent: #2DD4BF
Selected region: #14B8A6
Primary text: #F1F5F9
Secondary text: #94A3B8
Borders: #243244
Warning: #F59E0B
Error: #EF4444
Success: #22C55E

Typography:
- Inter or Manrope
- Large, clean headings
- Comfortable spacing
- Consistent typography hierarchy
- Subtle rounded corners

==================================================
1. LANDING PAGE
==================================================

Create a full-screen interactive geographical experience.

HEADER

Left:
- Custom minimal NetaMap logo
- NetaMap brand name

Center:
- Explore
- Representatives
- Compare
- About

Right:
- Global search
- Dark/light theme toggle
- Language selector (English and Telugu)

MAIN CONTENT

Left section (35% width):

Small label:
INDIA'S PUBLIC REPRESENTATIVE EXPLORER

Large heading:
"Know who
represents you."

Description:
Explore your constituency, discover your elected
representatives and understand their public records.

Search input:
"Search state, district, constituency or MLA"

Primary CTA:
Explore Andhra Pradesh

Below:
- States covered
- Constituencies covered
- Representative profiles available

Calculate statistics dynamically from the available data.

Right section (65% width):

Large interactive SVG map of India.

Map requirements:
- Accurate geographical boundaries
- Individual state SVG paths
- Subtle geographical grid background
- Smooth hover transitions
- Highlight Andhra Pradesh using teal
- Display state name tooltip on hover
- Gentle outer glow on the selected state
- Zoom in, zoom out and reset controls
- Pan and zoom support
- Touch gesture support
- Selected region animation
- Other states display "Coming soon" when selected

The map must be the visual centerpiece of the website.

Use authentic GeoJSON or TopoJSON boundary data.
Use Survey of India-aligned political boundaries.
Check data licensing and attribution requirements.

Never draw an arbitrary polygon and present it as an
accurate geographical map.

If verified map data is unavailable, create a clearly
labelled placeholder and document how to replace it.

==================================================
2. STATE SELECTION ANIMATION
==================================================

When a user clicks Andhra Pradesh:

1. Fade out the introductory content.
2. Smoothly zoom into Andhra Pradesh.
3. Fade surrounding states.
4. Transition into the Andhra Pradesh district map.
5. Animate a contextual information panel into view.
6. Update the breadcrumb navigation.

Animation duration: approximately 700–1000ms.

Avoid complete page reloads.

Use shared layout animations and smooth SVG transitions.

==================================================
3. ANDHRA PRADESH STATE PAGE
==================================================

Breadcrumb:
India > Andhra Pradesh

Left information panel:

- State name
- State overview
- District count
- Assembly constituency count
- Available representative profiles
- District search
- Scrollable district list

Right:

Interactive Andhra Pradesh district map.

Features:
- Highlight district on hover
- Synchronize map hover with district list
- Floating district information tooltip
- Click district to zoom
- Smooth animated selection
- Back to India button

Initially implement complete sample navigation for:
- Visakhapatnam
- Guntur
- NTR

Keep the architecture ready for all districts.

==================================================
4. DISTRICT PAGE
==================================================

Example:

India > Andhra Pradesh > Visakhapatnam

Display:

- District overview
- Assembly constituency count
- Searchable constituency list
- Interactive constituency map when boundaries exist
- Selected constituency highlight

Sample constituencies:

- Bheemili
- Visakhapatnam East
- Visakhapatnam South
- Visakhapatnam North
- Visakhapatnam West
- Gajuwaka
- Pendurthi

Maintain separate data models for administrative
districts and assembly constituency boundaries.

Support constituencies that overlap multiple districts.

==================================================
5. CONSTITUENCY PAGE
==================================================

Example:

India > Andhra Pradesh > Visakhapatnam
> Visakhapatnam East

Create a visually engaging constituency dashboard.

CURRENT MLA SECTION

- Profile image or silhouette
- Full name
- Political party
- Age
- Education
- Election year
- Winning margin
- Vote percentage
- Declared assets
- Declared liabilities
- View full profile button

FORMER MLAs SECTION

Create an animated vertical election timeline.

2024
2019
2014
2009
2004

Each entry should contain:

- Representative name
- Party
- Election year
- Tenure
- Vote share
- Profile button

Include a Compare Representatives button.

Add animated election result charts.

==================================================
6. MLA PROFILE PAGE
==================================================

Create a detailed, professional representative profile.

Header:
- Portrait
- Name
- Party
- Constituency
- Current or former MLA status
- Tenure
- Last verified date
- Data sources

Create horizontal animated tabs:

1. Overview
2. Political Career
3. Financial Declarations
4. Legal Records
5. Assembly Performance
6. Election History
7. Sources

OVERVIEW

- Biography
- Education
- Profession
- Political experience
- Elections contested
- Elections won

FINANCIAL DECLARATIONS

- Total declared assets
- Movable assets
- Immovable assets
- Liabilities
- Declared income
- Election-wise asset growth chart
- Asset and liability comparison chart

Never imply that an increase in declared assets
automatically indicates corruption.

LEGAL RECORDS

Display separate categories:

- Declared criminal cases
- Corruption-related proceedings
- Pending proceedings
- Convictions
- Acquittals
- Quashed proceedings
- Appeals

Each case should be an expandable accordion containing:

- Case reference number
- Neutral description
- Allegation
- Investigating authority
- Relevant legislation
- Filing date
- Court name
- Current legal status
- Chronological case timeline
- Supporting source links
- Last verified date

Use clearly differentiated status badges.

Do not create corruption scores.
Do not present allegations as established facts.
Do not fabricate allegations about real politicians.

ASSEMBLY PERFORMANCE

- Attendance percentage
- Questions raised
- Debates participated in
- Bills introduced
- Performance charts

Show "Data unavailable" whenever information is missing.

==================================================
7. GLOBAL SEARCH
==================================================

Create a Spotlight-style animated search modal.

Keyboard shortcut:
Cmd + K on Mac
Ctrl + K on Windows

Search across:

- States
- Districts
- Constituencies
- Current MLAs
- Former MLAs

Include:
- Instant search results
- Keyboard navigation
- Recent searches stored locally
- Grouped search results
- Escape key to close

==================================================
8. ANIMATION REQUIREMENTS
==================================================

Implement:

- Smooth page transitions
- Animated SVG map zoom
- Staggered list animations
- Subtle card hover effects
- Animated number counters
- Chart entrance animations
- Sliding information panels
- Smooth accordion expansion
- Animated breadcrumb transitions
- Skeleton loading states
- Smooth theme transitions
- Subtle button press feedback

Maintain responsive interactions and target 60fps.

Respect prefers-reduced-motion.

Do not overload the interface with unnecessary animations.

==================================================
9. PROJECT ARCHITECTURE
==================================================

Use a scalable, feature-oriented folder structure:

src/
  assets/
    maps/
    images/
    icons/
  components/
    common/
    layout/
    maps/
    charts/
    search/
    ui/
  features/
    geography/
    representatives/
    elections/
    legal-records/
    financial-records/
    comparison/
  pages/
    HomePage.tsx
    StatePage.tsx
    DistrictPage.tsx
    ConstituencyPage.tsx
    RepresentativePage.tsx
    ComparePage.tsx
    AboutPage.tsx
  hooks/
  services/
    api/
    mock/
  store/
  types/
  data/
  routes/
  utils/
  constants/
  styles/

Create reusable components.

Avoid writing the entire application inside App.tsx.

==================================================
10. ROUTING
==================================================

Implement clean, shareable routes:

/
 /states/andhra-pradesh
 /states/andhra-pradesh/districts/visakhapatnam
 /constituencies/visakhapatnam-east
 /representatives/:representativeId
 /compare
 /about

Support browser back and forward navigation.

Preserve map selection and navigation state where practical.

==================================================
11. DATA AND BACKEND INTEGRATION
==================================================

Do not implement a backend yet.

Create TypeScript interfaces for:

- State
- District
- Constituency
- Representative
- PoliticalParty
- Election
- ElectionResult
- FinancialDeclaration
- LegalCase
- CaseTimelineEvent
- AssemblyPerformance
- DataSource

Use local JSON through a service abstraction.

Prepare for future Spring Boot REST APIs:

GET /api/v1/states
GET /api/v1/states/{id}/districts
GET /api/v1/districts/{id}/constituencies
GET /api/v1/constituencies/{id}/representatives
GET /api/v1/representatives/{id}
GET /api/v1/representatives/{id}/cases
GET /api/v1/representatives/{id}/assets
GET /api/v1/representatives/{id}/elections

Use environment configuration:

VITE_API_BASE_URL
VITE_USE_MOCK_DATA=true

Components must access data through services,
never directly import mock JSON into page components.

Use fictional representative names and fictional case
records throughout the prototype.

Clearly display a "Demo Data" indicator.

==================================================
12. RESPONSIVENESS
==================================================

Optimize for:

- Desktop
- MacBook Air 13-inch
- Tablets
- iPhone 15 Pro
- Other mobile devices

On mobile:

- Full-width map
- Draggable bottom information sheet
- Collapsible navigation
- Touch-friendly map controls
- Horizontal scrollable profile tabs
- Responsive charts

==================================================
13. DEVELOPMENT INSTRUCTIONS
==================================================

First inspect the existing workspace.

If empty, initialize a Vite React TypeScript project.

Install required dependencies.

Preserve existing unrelated files.

Implement the project in phases:

Phase 1:
Project configuration, design system, navigation,
interactive India map and landing page.

Phase 2:
Andhra Pradesh district and constituency navigation.

Phase 3:
Current and former MLA profiles.

Phase 4:
Financial charts and legal records.

Phase 5:
Search, comparison, responsive design and refinement.

Complete each phase before proceeding to the next.

Do not stop after generating a plan.
Actually create the files and implement the application.

Run the development server.
Run TypeScript checks and production build.
Fix all build and runtime errors.

Test desktop and mobile layouts.

Provide a README with:
- Installation instructions
- Run commands
- Folder structure
- Map data sources and licensing
- Mock data replacement instructions
- Future Spring Boot integration instructions

The final application should feel like a polished,
trustworthy, modern civic technology product.

Prioritize the interactive map experience and visual
quality of the landing page above everything else.