# راهنمای جایگزینی تصاویر Nomadverse

## تصاویر فعلی و جایگزین‌های پیشنهادی

### 1. Hero Section Background
**تصویر فعلی**: Digital nomad working on laptop at beach
**مشخصات جدید**:
- **ابعاد**: 1920×1080px
- **موضوع**: فرد جوان در حال کار با لپ‌تاپ در مکان زیبا
- **کلیدواژه جستجو**: "digital nomad workspace mountain", "remote work cafe lifestyle", "nomad working sunset"
- **فیلتر**: کاهش اشباع رنگ 20% برای خوانایی متن

### 2. Property Types - تصاویر اصلی

#### UAE001 - Fully Equipped Van
**تصویر فعلی**: Van interior workspace
**جایگزین‌های پیشنهادی**:
- Mercedes Sprinter campervan interior with modern workspace
- Van life setup with laptop and coffee
- Mobile office interior with wooden desk
**کلیدواژه**: "luxury campervan interior workspace", "van life office setup"

#### UAE002 - Forest Cabin  
**تصویر فعلی**: Forest cabin workspace
**جایگزین‌های پیشنهادی**:
- Scandinavian cabin with large windows and desk
- Wooden cabin interior with modern workspace
- Forest retreat home office
**کلیدواژه**: "cabin workspace forest view", "wooden home office nature"

#### UAE003 - Glamping Tent
**تصویر فعلی**: Glamping tent interior
**جایگزین‌های پیشنهادی**:
- Safari tent with modern furniture and workspace
- Luxury camping interior with desk area
- Glamping accommodation with work setup
**کلیدواژه**: "luxury glamping interior workspace", "safari tent office setup"

#### UAE004 - Two-Story Villa
**تصویر فعلی**: Modern villa workspace
**جایگزین‌های پیشنهادی**:
- Contemporary villa home office with garden view
- Modern house workspace with large windows
- Mediterranean villa interior office
**کلیدواژه**: "modern villa home office", "luxury house workspace"

#### UAE005 - High-Rise Apartment
**تصویر فعلی**: City apartment workspace
**جایگزین‌های پیشنهادی**:
- Urban apartment with skyline view and modern desk
- High-rise office setup with city lights
- Modern apartment workspace with floor-to-ceiling windows
**کلیدواژه**: "urban apartment workspace city view", "high rise home office"

## نحوه جایگزینی تصاویر در Figma

### قدم 1: آماده‌سازی تصاویر
1. تصاویر را از منابع معتبر دانلود کنید
2. ابعاد را طبق جدول زیر تنظیم کنید:

| نوع تصویر | ابعاد (px) | فرمت | کیفیت |
|-----------|------------|-------|--------|
| Hero Background | 1920×1080 | JPG | 85% |
| Property Cards | 800×600 | JPG | 80% |
| Thumbnails | 400×300 | WebP | 75% |
| Icons/Badges | 24×24 to 48×48 | PNG/SVG | 100% |

### قدم 2: Import به Figma
1. File → Import تصاویر را وارد کنید
2. در پنل Assets سازماندهی کنید
3. نام‌گذاری استاندارد:
   - `hero-background-nomad-workspace.jpg`
   - `property-UAE001-van-interior.jpg`
   - `property-UAE002-cabin-workspace.jpg`

### قدم 3: جایگزینی در Components
1. Property Card component را انتخاب کنید
2. روی تصویر کلیک راست کرده و "Replace Image" انتخاب کنید
3. تصویر جدید را از Assets انتخاب کنید
4. Position و Scale را تنظیم کنید (معمولاً Fill)

## سازماندهی Assets در Figma

### ساختار پوشه‌بندی پیشنهادی:
```
📁 Assets
├── 📁 Hero Images
│   ├── hero-main.jpg
│   ├── hero-alt-1.jpg
│   └── hero-alt-2.jpg
├── 📁 Property Images
│   ├── 📁 Vans (UAE001)
│   ├── 📁 Cabins (UAE002)  
│   ├── 📁 Tents (UAE003)
│   ├── 📁 Villas (UAE004)
│   └── 📁 Apartments (UAE005)
├── 📁 Location Images
│   ├── 📁 UAE
│   └── 📁 Spain
└── 📁 UI Elements
    ├── Icons
    ├── Badges
    └── Patterns
```

## رنگ‌بندی و فیلترهای پیشنهادی

### Hero Section
- **Overlay**: Linear gradient از شفاف تا black با 40% opacity
- **Text Contrast**: اطمینان از contrast ratio حداقل 4.5:1

### Property Images  
- **Saturation**: کاهش 10-15% برای یکنواختی
- **Contrast**: افزایش 5-10% برای وضوح بیشتر
- **Warmth**: افزایش جزئی برای حس گرم و دوستانه

### موقعیت‌های مکانی
- **UAE Images**: تأکید بر معماری مدرن و صحرا
- **Spain Images**: تأکید بر معماری تاریخی و ساحل

## چک‌لیست کیفیت تصاویر

### ✅ تصاویر باید دارای این ویژگی‌ها باشند:
- [ ] وضوح بالا (minimum 72 DPI)
- [ ] نور طبیعی و مناسب
- [ ] ترکیب‌بندی متعادل
- [ ] عدم وجود watermark یا logo
- [ ] هماهنگی با brand color palette
- [ ] قابلیت خواندن متن روی آن (برای hero)
- [ ] نمایش کیفیت premium و professional

### ❌ تصاویر نباید دارای این مشکلات باشند:
- [ ] کیفیت پایین یا pixel شدگی
- [ ] نور مصنوعی خیلی قوی
- [ ] ازدحام و شلوغی بیش از حد
- [ ] رنگ‌های ناهماهنگ با brand
- [ ] Elements غیرمرتبط با nomad lifestyle
- [ ] کیفیت غیرحرفه‌ای

## منابع پیشنهادی برای تصاویر

### رایگان:
1. **Unsplash** - تصاویر lifestyle با کیفیت
2. **Pexels** - تصاویر workspace و travel
3. **Pixabay** - تصاویر عمومی مناسب

### Premium:
1. **Adobe Stock** - تصاویر حرفه‌ای
2. **Shutterstock** - مجموعه گسترده
3. **Getty Images** - کیفیت بالا

### کلیدواژه‌های مفید برای جستجو:
- "digital nomad lifestyle"
- "remote work setup"  
- "home office inspiration"
- "workspace design"
- "nomadic living"
- "travel workspace"
- "modern cabin interior"
- "luxury camping"
- "urban apartment office"

## نکات طراحی برای جایگزینی

### 1. حفظ Aspect Ratio
همیشه نسبت ابعاد اصلی را حفظ کنید تا layout خراب نشود.

### 2. Focus Point
مطمئن شوید نقطه کانونی تصویر در مرکز یا قسمت مناسب قرار دارد.

### 3. Text Overlay
برای تصاویری که متن روی آنها قرار می‌گیرد، قسمت‌های خالی و مناسب برای متن داشته باشند.

### 4. Brand Consistency  
همه تصاویر باید احساس یکسان و هماهنگ با brand ایجاد کنند.

### 5. Mobile Optimization
تصاویر باید در سایزهای کوچک هم خوب دیده شوند.

---

با این راهنما می‌توانید تصاویر Nomadverse را به راحتی در Figma جایگزین کنید و طراحی حرفه‌ای‌تری ایجاد کنید.