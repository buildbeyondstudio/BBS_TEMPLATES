# data.json - Complete Structure Reference

## Full File Structure Overview

```json
{
  // ═══════════════════════════════════════════════════════════════
  // BRAND IDENTITY
  // ═══════════════════════════════════════════════════════════════
  "brand": {
    "name": "DOZZED",
    "tagline": "Redefining India's Coffee Culture",
    "description": "Redefining India's Coffee Culture",
    "logo": "/logo.png"
  },

  // ═══════════════════════════════════════════════════════════════
  // NAVIGATION
  // ═══════════════════════════════════════════════════════════════
  "navigation": [
    { "label": "Home", "href": "/" },
    { "label": "About", "href": "/#about" },
    { "label": "Instagram", "href": "/#instagram" },
    { "label": "Menu", "href": "/menu" },
    { "label": "Contact", "href": "/#contact" }
  ],

  // ═══════════════════════════════════════════════════════════════
  // HERO SECTION
  // ═══════════════════════════════════════════════════════════════
  "hero": {
    "label": "Coffee & Eatery — New Delhi",
    "headline": [
      "REDEFINING",
      "INDIA'S",
      { "text": "COFFEE", "highlight": true },
      "CULTURE"
    ],
    "subheadline": "House-roasted. Mass-served. Always fresh.\nA proudly homegrown Indian brand.",
    "cta": [
      { "label": "View Menu", "href": "/menu", "variant": "primary" },
      { "label": "Our Story", "href": "#about", "variant": "ghost" }
    ],
    "image": "/hero.png",
    "imageAlt": "DOZZED Café",
    "badges": [
      {
        "text": "Est. 2024",
        "position": "bottom-left",
        "bgColor": "brand-gold",
        "textColor": "brand-green"
      },
      {
        "text": "Mass Premium",
        "position": "top-right",
        "bgColor": "brand-cream",
        "textColor": "brand-green"
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // ABOUT SECTION
  // ═══════════════════════════════════════════════════════════════
  "about": {
    "label": "Our Story",
    "heading": "More Than\nJust a Café",
    "content": [
      "DOZZED was born from a simple but powerful belief — that great coffee should be accessible to everyone, not just the few. We set out to create a space where quality meets community, where every cup tells a story.",
      "Rooted in the heart of Delhi NCR, we source and roast our own beans in-house — ensuring every sip is as fresh as it gets. Our open coffee bar lets you watch the craft unfold right before your eyes.",
      "This is more than a café. It's a movement. A proudly homegrown Indian brand redefining what coffee culture can look like in India."
    ],
    "stats": [
      { "icon": "coffee", "label": "House-Roasted Beans" },
      { "icon": "map-pin", "label": "Delhi NCR" },
      { "icon": "store", "label": "100+ Store Expansion Plan" }
    ],
    "cta": {
      "label": "Explore Our Menu →",
      "href": "/menu"
    },
    "images": [
      { "src": "/cafe-images/image1.png", "alt": "Café Interior" },
      { "src": "/cafe-images/image2.png", "alt": "Coffee Shot" },
      { "src": "/cafe-images/image3.png", "alt": "Food / Plating Shot" }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // FOUNDER SECTION
  // ═══════════════════════════════════════════════════════════════
  "founder": {
    "label": "The Visionary Behind DOZZED",
    "name": ["Ashwin", "Singh", { "text": "Takiar", "highlight": true }],
    "content": [
      "Ashwin Singh Takiar is not your typical café founder. A content creator with hundreds of thousands of followers, a pro-drift driver, and a former competitive bodybuilder — he brings an extraordinary energy to everything he builds.",
      "DOZZED is his most personal venture yet. Built on the belief that India deserves a coffee culture it can truly call its own — premium, authentic, and community-driven. Every detail of DOZZED reflects Ashwin's relentless pursuit of excellence."
    ],
    "image": "/founder-image.png",
    "imageAlt": "Founder Ashwin Singh Takiar",
    "identities": [
      "Content Creator",
      "Crypto Trader",
      "Pro-Drift Driver",
      "Enterpreneur"
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // FEATURES SECTION
  // ═══════════════════════════════════════════════════════════════
  "features": {
    "label": "What Makes DOZZED Different",
    "heading": "The DOZZED Experience",
    "items": [
      {
        "icon": "coffee",
        "title": "Quality Coffee For Everyone",
        "description": "House-roasted, specialty-grade coffee at affordable prices. We've democratized the coffee experience—everyone deserves a great cup without the premium price tag."
      },
      {
        "icon": "utensils-crossed",
        "title": "Gourmet Menu & Pairings",
        "description": "Artisanal flavors blended with Indian tastes. From gourmet sandwiches to Neopolitan pizzas, sourdough wraps, and house-made pastries—crafted to delight every palate."
      },
      {
        "icon": "flame",
        "title": "Instagrammable Social Hub",
        "description": "Modern, vibrant interiors designed for the Instagram generation. A perfect blend of high-energy social vibes and focused, cozy workspace for everyone."
      },
      {
        "icon": "droplet",
        "title": "A Lifestyle Brand",
        "description": "More than coffee—it's a movement for the masses. Built on authenticity, community, and the \"Self-Made\" philosophy. Join the DOZZED community today."
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // INSTAGRAM SECTION
  // ═══════════════════════════════════════════════════════════════
  "instagram": {
    "label": "Follow Along",
    "heading": "Stay In The Loop",
    "handle": "dozzedcoffee"
  },

  // ═══════════════════════════════════════════════════════════════
  // CONTACT SECTION
  // ═══════════════════════════════════════════════════════════════
  "contact": {
    "label": "Get In Touch",
    "heading": "LET'S BREW SOMETHING\nGREAT.",
    "subheading": "Whether you're looking for a partnership, event catering, or just want to say hello — we're all ears.",
    "items": [
      {
        "icon": "map-pin",
        "title": "Visit Us",
        "text": "C4A 46, A, Block C4A, Janakpuri, New Delhi, Delhi, 110058",
        "highlight": true
      },
      {
        "icon": "phone",
        "title": "Call Us",
        "text": "+91 8802956251",
        "phone": "918802956251",
        "isLink": true
      },
      {
        "icon": "message-circle",
        "title": "WhatsApp",
        "text": "+91 8802956251",
        "phone": "918802956251",
        "isLink": true
      }
    ],
    "form": {
      "placeholders": {
        "name": "Your Name",
        "mobile": "Your Mobile Number",
        "message": "Your Message"
      },
      "button": "Send via WhatsApp"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MAP SECTION
  // ═══════════════════════════════════════════════════════════════
  "map": {
    "location": "C4A 46, A, Block C4A, Janakpuri, New Delhi, Delhi, 110058",
    "mapUrl": "https://maps.app.goo.gl/dmjCxPWWcYC645jy5",
    "embedMap": "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.333897820803!2d77.08569867528858!3d28.61975327567169!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d05ce370a0d4d%3A0x30d239b3d4e4e9c8!2sDozzed%20Coffee%20%26%20Eatery!5e0!3m2!1sen!2sus!4v1774464586560!5m2!1sen!2sus",
    "heading": "Visit DOZZED",
    "directionButtonLabel": "Get Directions →"
  },

  // ═══════════════════════════════════════════════════════════════
  // FOOTER SECTION
  // ═══════════════════════════════════════════════════════════════
  "footer": {
    "tagline": "House-roasted. Mass-served. Always fresh.",
    "quickLinks": [
      { "label": "Home", "href": "/" },
      { "label": "About", "href": "/#about" },
      { "label": "Instagram", "href": "/#instagram" },
      { "label": "Menu", "href": "/menu" },
      { "label": "Contact", "href": "/#contact" }
    ],
    "contact": {
      "label": "Find Us",
      "location": "C4A 46, A, Block C4A, Janakpuri, New Delhi, Delhi, 110058",
      "phone": "+91 8802956251",
      "phoneRaw": "918802956251"
    },
    "hours": {
      "label": "Opening Hours",
      "items": [
        { "days": "Everyday", "hours": "12 pm–3 am" },
        {
          "days": "Tuesday (Mahavir Janma Kalyanak)",
          "hours": "12 pm–3 am",
          "note": "Hours might differ"
        }
      ]
    },
    "socials": {
      "instagram": "https://instagram.com/dozzedcoffee"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // COLOR REFERENCE (for documentation)
  // ═══════════════════════════════════════════════════════════════
  "colors": {
    "primary": "#1B4332",
    "primaryDark": "#0F2B1F",
    "secondary": "#FAF3E0",
    "accent": "#C8A96E",
    "text": "#1A1A1A",
    "textMuted": "#6B7280"
  }
}
```

---

## 🔑 Key Structure Notes

### Highlight Syntax

```json
{ "text": "COFFEE", "highlight": true }
```

**Used in:** hero, founder
**Renders as:** Highlighted text (usually gold color)

### Icon Mapping

```json
{ "icon": "coffee", "label": "..." }
```

**Available icons:** coffee, map-pin, store, utensils-crossed, flame, droplet
**Maps to:** Lucide React icons

### Multi-line Text

```json
"heading": "More Than\nJust a Café"
```

**Use:** `\n` for line breaks
**Renders as:** Multiple `<br />` tags

### Link Items

```json
{
  "icon": "phone",
  "title": "Call Us",
  "text": "+91 8802956251",
  "phone": "918802956251",
  "isLink": true
}
```

**isLink:** true = renders as `<a>`, false = renders as `<p>`

### Form Placeholders

```json
"form": {
  "placeholders": {
    "name": "Your Name",
    "mobile": "Your Mobile Number",
    "message": "Your Message"
  },
  "button": "Send via WhatsApp"
}
```

**Used by:** Contact section form

---

## 📝 Customization Examples

### Change Navigation Order

```json
"navigation": [
  { "label": "Menu", "href": "/menu" },  // ← moved first
  { "label": "Home", "href": "/" },
  ...
]
```

### Change Hero Headline

```json
"hero": {
  "headline": [
    "YOUR", "NEW",
    { "text": "HEADLINE", "highlight": true }
  ]
}
```

### Change Brand Colors

```json
"colors": {
  "primary": "#NEW_COLOR",
  "accent": "#NEW_COLOR"
}
```

### Change Opening Hours

```json
"footer": {
  "hours": {
    "items": [
      { "days": "Mon-Fri", "hours": "8 am–10 pm" },
      { "days": "Sat-Sun", "hours": "9 am–11 pm" }
    ]
  }
}
```

---

**All paths are relative to `/public/` directory**
