# راهنمای ایجاد Components در Figma - Nomadverse

## 1. Button Components

### Primary Button
**مشخصات پایه:**
- Width: 140px (Auto-layout)
- Height: 48px
- Border Radius: 8px
- Background: #030213
- Text: White, 16px, Medium weight
- Padding: 12px 24px
- Gap: 8px (for icon + text)

**States:**
- Default: Background #030213
- Hover: Background #1a1a2e, Scale 1.02
- Active: Background #000000
- Disabled: Background #cccccc, Text #999999

**Variants:**
```
Property 1: Size (Large/Medium/Small)
Property 2: State (Default/Hover/Active/Disabled)  
Property 3: Icon (None/Left/Right)
```

### Secondary Button  
**مشخصات پایه:**
- Same dimensions as Primary
- Background: Transparent
- Border: 1px solid #030213
- Text: #030213, 16px, Medium weight

## 2. Card Components

### Property Card
**مشخصات کلی:**
- Width: 350px
- Height: 400px  
- Border Radius: 12px
- Shadow: 0 4px 12px rgba(0,0,0,0.1)
- Background: White

**ساختار Layers:**
```
🔲 Property Card (Auto Layout - Vertical)
├── 🖼️ Image Container (350×200px)
│   ├── Property Image (Fill container)
│   ├── Type Badge (Top Left, margin 12px)
│   └── Rating Badge (Top Right, margin 12px)
├── 📄 Content Container (Padding 20px)
│   ├── Location Row (Auto Layout - Horizontal)
│   │   ├── 📍 Icon (16×16px)
│   │   ├── Location Text (14px, Secondary color)
│   │   └── Property ID Badge (Right aligned)
│   ├── Title (H3 style, margin 8px top)
│   ├── Amenities Row (Auto Layout - Horizontal, gap 12px)
│   ├── Pricing Section (margin 16px top)
│   │   ├── Ownership Price Row
│   │   └── Membership Price Row  
│   └── CTA Button (Full width, margin 16px top)
```

**Component Properties:**
```
Property 1: Property Type (Van/Cabin/Tent/Villa/Apartment)
Property 2: Location (Dubai/Abu Dhabi/Sharjah/Barcelona/Valencia)
Property 3: State (Default/Hover)
```

### User Dashboard Card
**مشخصات:**
- Width: Fill container
- Min Height: 120px
- Border Radius: 16px  
- Background: Gradient or solid
- Padding: 24px

## 3. Badge Components

### Property Type Badge
**مشخصات:**
- Height: 24px
- Border Radius: 12px
- Background: White با 90% opacity
- Text: Black, 12px, Medium
- Padding: 4px 12px

**Variants for Property Types:**
- Van: Green background
- Cabin: Brown background  
- Tent: Orange background
- Villa: Blue background
- Apartment: Purple background

### Status Badge
**مشخصات:**
- Height: 20px
- Border Radius: 10px
- Padding: 2px 8px
- Font: 10px, Medium

**Variants:**
- Owner: Green (#10B981)
- Member: Blue (#3B82F6)  
- Available: Gray (#6B7280)
- Booked: Red (#EF4444)

## 4. Input Components

### Text Input
**مشخصات پایه:**
- Width: Fill container
- Height: 48px
- Border Radius: 8px
- Background: #f3f3f5
- Border: 1px solid transparent
- Text: 16px, Normal weight
- Padding: 12px 16px

**States:**
- Default: Border transparent
- Focus: Border #030213, Shadow 0 0 0 3px rgba(3,2,19,0.1)
- Error: Border #EF4444
- Disabled: Background #e5e5e5

### Entry Code Input
**مشخصات خاص:**
- Font: Monospace
- Text Transform: Uppercase
- Placeholder: "e.g., OWN001 or MEM001"

## 5. Navigation Components

### Header
**مشخصات:**
- Width: Fill screen
- Height: 80px
- Background: Transparent با backdrop-blur
- Padding: 0 24px (Desktop) / 0 16px (Mobile)

**ساختار:**
```
🔲 Header (Auto Layout - Horizontal, Space Between)
├── 🔲 Logo Section
│   ├── 📍 Logo Icon (32×32px)  
│   └── Nomadverse Text (20px, Bold)
├── 🔲 Navigation (Desktop only)
│   ├── Properties Link
│   ├── Membership Link  
│   └── Locations Link
└── 🔲 Actions Section
    ├── Income Calculator Button (Ghost)
    └── Sign In Button (Primary)
```

### Mobile Navigation
**همبرگر منو:**
- Icon: 24×24px
- Menu: Full screen overlay
- Animation: Slide from top

## 6. Layout Components

### Section Container
**مشخصات:**
- Max Width: 1200px
- Margin: 0 auto
- Padding: 80px 24px (Desktop) / 60px 16px (Mobile)

### Grid System
**Desktop (1200px+):**
- 12 columns
- Gap: 24px
- Margins: 24px

**Tablet (768px - 1199px):**
- 8 columns  
- Gap: 20px
- Margins: 20px

**Mobile (< 768px):**
- 4 columns
- Gap: 16px
- Margins: 16px

## 7. Modal/Dialog Components

### Property Details Modal
**مشخصات:**
- Width: 800px (Desktop) / 95vw (Mobile)
- Max Height: 90vh
- Border Radius: 16px
- Background: White
- Shadow: 0 25px 50px rgba(0,0,0,0.25)

**ساختار:**
```
🔲 Modal Container
├── 🔲 Header (Padding 24px)
│   ├── Title (H2 style)
│   └── Close Button (Top right)
├── 🔲 Content (Scrollable)
│   ├── Image Gallery
│   ├── Details Section  
│   ├── Amenities List
│   └── Pricing Information
└── 🔲 Footer (Padding 24px)
    └── Action Buttons
```

### Auth Dialog
**مشخصات:**
- Width: 400px
- Border Radius: 12px
- Tabs: Login/Signup

## 8. Auto-Layout راهنمای تنظیمات

### عمودی (Vertical) Stacks
- **Gap**: 16px (معمولی), 24px (sections), 8px (متن‌های مرتبط)
- **Padding**: 20-24px برای cards, 16px برای mobile
- **Alignment**: Fill container برای width

### افقی (Horizontal) Stacks  
- **Gap**: 12px (buttons), 8px (icons + text), 16px (separate elements)
- **Alignment**: Center برای icons, Space Between برای headers

## 9. Responsive Behavior

### Breakpoint Rules در Figma:
1. **Desktop Frame**: 1440px width
2. **Tablet Frame**: 768px width  
3. **Mobile Frame**: 375px width

### تنظیمات Auto-Layout برای Responsive:
- **Fill container** برای width ها
- **Constraints**: Left & Right برای full width
- **Min/Max Width** برای محدودیت سایز

## 10. Animation Specifications

### Micro-interactions:
- **Hover Scale**: 1.02 (buttons), 1.05 (images)
- **Duration**: 200ms (buttons), 300ms (cards)
- **Easing**: Ease-out

### Page Transitions:
- **Fade**: 300ms ease-in-out
- **Slide**: 250ms ease-out
- **Scale**: 200ms ease-out (modals)

## 11. Icon System

### Icon Set: Lucide React
- **Sizes**: 16px, 20px, 24px
- **Stroke Width**: 1.5px
- **Style**: Outline
- **Colors**: Inherit from parent

### مهم Icons:
- MapPin (locations)
- Users (membership)  
- Home (properties)
- TrendingUp (income)
- Calendar (bookings)
- Wifi (amenities)
- Car (parking)

## 12. نکات مهم برای Figma Setup

### 1. Color Styles Setup:
```
Primary/Black
Primary/White  
Secondary/Light
Secondary/Dark
Text/Primary
Text/Secondary
Background/Light
Background/Dark
```

### 2. Text Styles Setup:
```
Heading/H1
Heading/H2  
Heading/H3
Body/Large
Body/Regular
Body/Small
Caption/Regular
Button/Medium
```

### 3. Component Organization:
```
📁 Design System
├── 📁 Foundations
│   ├── Colors
│   ├── Typography
│   └── Icons
├── 📁 Components
│   ├── Buttons
│   ├── Cards
│   ├── Forms
│   └── Navigation
└── 📁 Patterns
    ├── Headers
    ├── Sections
    └── Modals
```

### 4. Page Structure:
```  
📄 Cover Page (معرفی project)
📄 Design System  
📄 Components Library
📄 Desktop Designs
📄 Tablet Designs
📄 Mobile Designs
📄 Prototyping
```

## 13. Export Settings برای Development

### Images:
- **Format**: PNG برای transparency، JPG برای photos
- **Scale**: 1x, 2x (retina)
- **Optimization**: ✅ 

### Icons:
- **Format**: SVG
- **Include ID**: ✅
- **Simplify Stroke**: ✅

### Assets Export:
- **Naming**: kebab-case (property-card-image.jpg)
- **Organization**: By component type

---

با این راهنما می‌توانید یک کتابخانه کامل از components در Figma ایجاد کنید که کاملاً مطابق با کد React شما باشد.