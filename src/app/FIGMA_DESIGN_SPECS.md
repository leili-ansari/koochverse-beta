# Nomadverse - مشخصات طراحی برای Figma

## رنگ‌های پایه (Color Palette)

### Light Mode
- **Background**: #ffffff
- **Primary**: #030213 (تیره، برای دکمه‌های اصلی)
- **Secondary**: #f5f5f7 (روشن، برای پس‌زمینه کارت‌ها)
- **Accent**: #e9ebef (خاکستری روشن)
- **Yellow Accent**: #fbbf24 (زرد برای تأکیدات)
- **Text Primary**: #030213
- **Text Secondary**: #717182
- **Border**: rgba(0, 0, 0, 0.1)

### Dark Mode
- **Background**: #1a1a1a
- **Primary**: #ffffff
- **Secondary**: #2a2a2a
- **Text Primary**: #ffffff
- **Text Secondary**: #a1a1a1

## تایپوگرافی (Typography)

### Font Stack
- **Primary**: Inter, system-ui, sans-serif
- **Monospace**: 'Monaco', 'Menlo', monospace (برای کدهای ورود)

### سایزهای فونت
- **H1**: 48px (Desktop) / 32px (Mobile)
- **H2**: 32px (Desktop) / 24px (Mobile)  
- **H3**: 24px (Desktop) / 20px (Mobile)
- **H4**: 20px
- **Body**: 16px
- **Small**: 14px
- **Caption**: 12px

### وزن فونت‌ها
- **Bold**: 600 (عناوین اصلی)
- **Medium**: 500 (عناوین فرعی، دکمه‌ها)
- **Normal**: 400 (متن عادی)

## Grid System و Layout

### Container
- **Max Width**: 1200px
- **Padding**: 24px (Desktop) / 16px (Mobile)
- **Margin**: Auto center

### Grid
- **Desktop**: 12 columns
- **Tablet**: 8 columns  
- **Mobile**: 4 columns
- **Gap**: 24px

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## مشخصات کامپوننت‌ها

### Header
- **Height**: 80px
- **Background**: Transparent با backdrop-blur
- **Logo**: 32px height
- **Navigation Items**: 16px font, medium weight
- **Login Button**: Primary style

### Hero Section
- **Min Height**: 600px
- **Background**: Full-screen image با overlay 40% opacity
- **Title**: H1 size، white color
- **Subtitle**: 20px، white با 90% opacity
- **CTA Buttons**: Large size، gap 16px

### Property Cards
- **Size**: 350px × 400px
- **Border Radius**: 12px
- **Shadow**: 0 4px 12px rgba(0,0,0,0.1)
- **Hover**: Scale 1.02، shadow افزایش
- **Image Height**: 200px
- **Padding**: 24px

### Badges
- **Border Radius**: 20px
- **Padding**: 6px 12px
- **Font Size**: 12px
- **Font Weight**: Medium

## مشخصات تصاویر مورد نیاز

### Hero Section
- **Format**: JPG/WebP
- **Size**: 1920×1080px minimum
- **Subject**: Digital nomad working on laptop at scenic location
- **Style**: Professional, lifestyle photography
- **Filter**: Slight desaturation for text overlay

### Property Types

#### 1. Fully Equipped Van (UAE001)
- **Size**: 800×600px
- **Subject**: Mercedes Sprinter interior with workspace
- **Elements**: Laptop setup, built-in desk, modern interior
- **Lighting**: Natural daylight
- **Color Palette**: Warm wood tones, white, gray

#### 2. Forest Cabin (UAE002)  
- **Size**: 800×600px
- **Subject**: Scandinavian-style wooden cabin workspace
- **Elements**: Desk by window, forest view, minimalist setup
- **Lighting**: Soft natural light
- **Color Palette**: Wood tones, green nature accents

#### 3. Glamping Tent (UAE003)
- **Size**: 800×600px  
- **Subject**: Safari-style tent with modern workspace
- **Elements**: Comfortable seating, desk area, elegant interior
- **Lighting**: Warm ambient lighting
- **Color Palette**: Earth tones, cream, khaki

#### 4. Two-Story Villa (UAE004)
- **Size**: 800×600px
- **Subject**: Modern villa home office space
- **Elements**: Large windows, contemporary furniture, spacious
- **Lighting**: Bright natural light
- **Color Palette**: White, gray, blue accents

#### 5. High-Rise Apartment (UAE005)
- **Size**: 800×600px
- **Subject**: Urban apartment with city view workspace
- **Elements**: Modern desk, floor-to-ceiling windows, city skyline
- **Lighting**: Golden hour or blue hour
- **Color Palette**: Modern neutrals, glass, steel

### Location Images
- **Dubai**: Modern cityscape with Burj Khalifa
- **Abu Dhabi**: Sheikh Zayed Grand Mosque or Emirates Palace
- **Sharjah**: Cultural landmarks or desert scenes
- **Barcelona**: Gothic Quarter or Park Güell
- **Valencia**: City of Arts and Sciences

## Icons و Elements

### Icon Set
- **Style**: Lucide React (outline style)
- **Size**: 16px (small), 20px (medium), 24px (large)
- **Color**: Inherits from parent

### مهم: Property IDs
هر property باید ID منحصر به فرد داشته باشد:
- UAE001, UAE002, UAE003, UAE004, UAE005
- ESP001, ESP002, ESP003, ESP004, ESP005 (برای اسپانیا)

## ساختار Layers در Figma

### صفحه اصلی (Landing Page)
```
📁 Landing Page
├── 📁 Header
│   ├── Logo
│   ├── Navigation
│   └── CTA Button
├── 📁 Hero Section  
│   ├── Background Image
│   ├── Overlay
│   ├── Content Container
│   │   ├── Badge
│   │   ├── Title
│   │   ├── Subtitle
│   │   └── CTA Buttons
├── 📁 Concept Section
├── 📁 Properties Section
│   └── 📁 Property Cards (5 cards)
│       ├── Image
│       ├── Badge (Property Type)
│       ├── Rating
│       ├── Content
│       └── CTA Button
├── 📁 Membership Section
├── 📁 Locations Section
└── 📁 Footer
```

### داشبورد کاربر
```
📁 User Dashboard
├── 📁 Header
├── 📁 Welcome Section
├── 📁 Current Stay Card
├── 📁 Available Properties
└── 📁 Quick Actions
```

## Animation و Interactions

### Hover Effects
- **Cards**: Scale 1.02, shadow increase
- **Buttons**: Background color transition (200ms)
- **Images**: Scale 1.05 (300ms ease-in-out)

### Transitions
- **Page Changes**: Fade in/out (300ms)
- **Modal Open**: Scale from 0.95 to 1 (200ms)
- **Loading States**: Skeleton animation

## Responsive Behavior

### Mobile Adaptations
- **Hero Text**: Stack vertically, smaller font sizes  
- **Property Grid**: 1 column
- **Navigation**: Hamburger menu
- **Padding**: Reduce from 24px to 16px

### Tablet Adaptations  
- **Property Grid**: 2 columns
- **Hero**: Maintain desktop layout but smaller text

## راهنمای ایجاد در Figma

### قدم 1: Setup
1. صفحه جدید با نام "Nomadverse" ایجاد کنید
2. Color Styles را تعریف کنید
3. Text Styles را تعریف کنید  
4. Grid Layout را تنظیم کنید

### قدم 2: Components
1. Button components ایجاد کنید
2. Card components ایجاد کنید
3. Badge components ایجاد کنید
4. Input components ایجاد کنید

### قدم 3: Pages
1. Landing page layout
2. Dashboard layouts
3. Mobile versions

### قدم 4: Prototyping
1. Navigation flows اضافه کنید
2. Hover states تعریف کنید
3. Modal interactions اضافه کنید

## نکات مهم برای تصاویر

1. **کیفیت**: همه تصاویر حداقل 2x resolution
2. **سازگاری**: فرمت‌های WebP برای وب
3. **SEO**: Alt text های مناسب
4. **Performance**: Compressed اما با کیفیت
5. **Brand**: همه تصاویر باید با هویت brand هماهنگ باشند

## فایل‌های Export مورد نیاز

### برای Development
- **Icons**: SVG format
- **Images**: WebP + JPG fallback
- **Assets**: PNG برای elements با transparency

### برای Design Handoff
- **Specs**: Auto-layout specifications
- **Colors**: Hex codes
- **Typography**: Font specs with line-heights
- **Spacing**: Margin و padding values

---

## راه‌های دریافت تصاویر

1. **Unsplash**: برای تصاویر lifestyle
2. **Adobe Stock**: برای تصاویر premium
3. **Custom Photography**: برای تصاویر اختصاصی properties

با این مشخصات می‌توانید Nomadverse را در Figma بازسازی کنید و تصاویر را به راحتی جایگزین کنید.