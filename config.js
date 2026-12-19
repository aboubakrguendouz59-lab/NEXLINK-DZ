/* ============================================================
   EDIT THIS FILE ONLY. Everything on the page comes from here.
   Save → upload to GitHub → Vercel updates the site by itself.
   ============================================================ */

window.SITE_CONFIG = {

  /* ---------- 1) CONTENT ---------- */
  pageTitle: "NEXLINK-DZ",            // text shown in the browser tab
  logo: "logo.png",                     // your photo/logo file (put it in the same folder) or a full https:// link
  name: "ABOUBAKR",                 // big title under the photo
  tagline: "Freelancer & Web Designer", // small line under the title ("" to hide it)

  /* ---------- 2) FOOTER (copyright) ---------- */
  footer: "© {year} NEXLINK DZ. All rights reserved.", // {year} updates by itself

  /* ---------- 3) BUTTONS ----------
     label     : text on the button
     subtitle  : small line under the label (optional, "" to hide)
     url       : where it goes. Examples:
                   Instagram : "https://instagram.com/yourname"
                   WhatsApp  : "https://wa.me/213XXXXXXXXX"    (country code, no + and no spaces)
                   Phone     : "tel:+213XXXXXXXXX"
                   Email     : "mailto:you@mail.com"
                   Map       : "https://maps.google.com/?q=your+shop"
     icon      : a built-in name:
                   instagram, facebook, tiktok, whatsapp, phone, map,
                   review, email, youtube, telegram, website, x
                 OR your own image ("myicon.png" or "https://...")
                 OR an emoji ("🌸")
                 OR "" for no icon
     Optional per-button colors (override the theme for this button only):
       background, textColor, hoverBackground, hoverTextColor

     TO ADD A BUTTON: copy one line, paste it, change it.
     TO REMOVE ONE: delete its line.
     TO REORDER: move the lines up/down.                                        */
  links: [
    { label: "Instagram", subtitle: "Follow me on Instagram", url: "https://instagram.com/yourname", icon: "instagram" },
    { label: "Facebook",  subtitle: "", url: "https://facebook.com/yourpage", icon: "facebook" },
    { label: "TikTok",    subtitle: "", url: "https://tiktok.com/@yourname",  icon: "tiktok" },
    { label: "WhatsApp",  subtitle: "Contact us", url: "https://wa.me/213000000000", icon: "whatsapp" },
    { label: "Phone",     subtitle: "Call us", url: "tel:+213000000000", icon: "phone" },
    { label: "Leave us a review", subtitle: "", url: "https://g.page/r/your-review-link", icon: "review" }
  ],

  /* ---------- 4) THEME ----------
     Pick a ready-made look: "gold", "burgundy", "pink", "glass", "cream"
     …or edit any theme below, or copy one and give it your own name.            */
  activeTheme: "mytheme",
    mytheme: {
      background: {
        type: "gradient",
        colors: ["#0d1013", "#16201c", "#0b4a2c"],
        angle: 160,
        animated: true,
        speed: 20
      },
      dots: { show: true, count: 35, color: "#ffffff" },
      logo: { size: 140, borderColor: "#d9d4d0", glow: "rgba(20,160,90,.35)" },
      text: {
        nameFont: "Poppins", bodyFont: "Lato", nameWeight: 700,
        nameColor: "#ffffff", taglineColor: "#cfc6c0",
        nameShadow: "0 0 18px rgba(255,255,255,.35)",
        footerColor: "rgba(207,198,192,.6)"
      },
      button: {
        background: "#0b5d36", textColor: "#f2ebe6", subtitleColor: "#cfe3d8",
        borderColor: "#1c8a54", shadowColor: "rgba(0,0,0,.4)", radius: "999px",
        hoverBackground: "#12804a", hoverTextColor: "#ffffff",
        hoverEffect: "lift", hoverGlow: "rgba(30,180,100,.5)"
      }
    },
      dots: { show: true, count: 45, color: "#ffffff" },  // floating sparkles
      logo: { size: 140, borderColor: "#e8e0d8", glow: "rgba(255,170,80,.35)" },
      text: {
        nameFont: "Roboto",              // any Google Font name: "Playfair Display", "Cairo", "Poppins"…
        bodyFont: "Lato",
        nameWeight: 800,
        nameColor: "#ffffff",
        taglineColor: "#f3e3c4",
        nameShadow: "0 0 18px rgba(255,255,255,.55)", // glow/shadow behind text ("none" to remove)
        footerColor: "rgba(255,255,255,.65)"
      },
      button: {
        background: "#DDAF52",
        textColor: "#1a1208",
        subtitleColor: "#3a2a10",
        borderColor: "#c4913b",
        shadowColor: "rgba(0,0,0,.35)",
        radius: "999px",                 // "999px" = pill, "16px" = rounded, "0" = square
        hoverBackground: "#f0c56a",
        hoverTextColor: "#000000",
        hoverEffect: "lift",             // "lift", "scale", "glow" or "none"
        hoverGlow: "rgba(240,197,106,.6)"
      }
    },

    /* ---- BURGUNDY (wine red, cream buttons) ---- */
    burgundy: {
      background: { type: "gradient", colors: ["#7a1230", "#4a0a1c", "#2a0511"], angle: 160, animated: true, speed: 20 },
      dots: { show: true, count: 40, color: "#ffffff" },
      logo: { size: 140, borderColor: "#ecd9de", glow: "rgba(255,120,150,.35)" },
      text: {
        nameFont: "Roboto", bodyFont: "Lato", nameWeight: 800,
        nameColor: "#ffffff", taglineColor: "#ffffff",
        nameShadow: "0 0 18px rgba(255,255,255,.5)",
        footerColor: "rgba(255,255,255,.65)"
      },
      button: {
        background: "#FFF3C8", textColor: "#6b0f2a", subtitleColor: "#8a3a50",
        borderColor: "#f6cfd0", shadowColor: "rgba(0,0,0,.35)", radius: "999px",
        hoverBackground: "#ffffff", hoverTextColor: "#4a0a1c",
        hoverEffect: "lift", hoverGlow: "rgba(255,230,200,.6)"
      }
    },

    /* ---- PINK (soft pink, rose buttons) ---- */
    pink: {
      background: { type: "gradient", colors: ["#e8a6b8", "#f0b9c8", "#f7d5de"], angle: 180, animated: false, speed: 20 },
      dots: { show: true, count: 30, color: "#ffffff" },
      logo: { size: 140, borderColor: "#fde8ee", glow: "rgba(255,255,255,.5)" },
      text: {
        nameFont: "Roboto", bodyFont: "Lato", nameWeight: 800,
        nameColor: "#ffffff", taglineColor: "#ffffff",
        nameShadow: "0 3px 12px rgba(120,30,60,.35)",
        footerColor: "rgba(120,30,60,.75)"
      },
      button: {
        background: "#ac4766", textColor: "#ffffff", subtitleColor: "#fbe3ea",
        borderColor: "#c4637f", shadowColor: "rgba(120,30,60,.25)", radius: "999px",
        hoverBackground: "#93354f", hoverTextColor: "#ffffff",
        hoverEffect: "lift", hoverGlow: "rgba(172,71,102,.5)"
      }
    },

    /* ---- GLASS (dark plum, see-through buttons) ---- */
    glass: {
      background: { type: "gradient", colors: ["#3b1623", "#52203a", "#6a2a42"], angle: 150, animated: true, speed: 22 },
      dots: { show: true, count: 40, color: "#ffffff" },
      logo: { size: 140, borderColor: "#d9d0d3", glow: "rgba(255,150,190,.3)" },
      text: {
        nameFont: "Roboto", bodyFont: "Lato", nameWeight: 800,
        nameColor: "#ffffff", taglineColor: "#ffe9c9",
        nameShadow: "0 0 18px rgba(255,255,255,.5)",
        footerColor: "rgba(255,233,201,.6)"
      },
      button: {
        background: "rgba(122,36,70,.85)", textColor: "#ffe9c9", subtitleColor: "#e8c9b0",
        borderColor: "#9c3a63", shadowColor: "rgba(0,0,0,.3)", radius: "999px",
        hoverBackground: "rgba(150,50,90,.95)", hoverTextColor: "#ffffff",
        hoverEffect: "glow", hoverGlow: "rgba(255,120,180,.55)"
      }
    },

    /* ---- CREAM (light, elegant serif, red buttons) ---- */
    cream: {
      background: { type: "gradient", colors: ["#fbf1d8", "#f5e3c3", "#f3d6c2"], angle: 160, animated: false, speed: 20 },
      dots: { show: false, count: 0, color: "#ffffff" },
      logo: { size: 140, borderColor: "#fffaf0", glow: "rgba(200,90,90,.25)" },
      text: {
        nameFont: "Playfair Display", bodyFont: "Lato", nameWeight: 700,
        nameColor: "#a3263d", taglineColor: "#a3263d",
        nameShadow: "0 3px 8px rgba(120,30,40,.2)",
        footerColor: "rgba(163,38,61,.75)"
      },
      button: {
        background: "#a8263c", textColor: "#ffffff", subtitleColor: "#fbe0e3",
        borderColor: "#c2415a", shadowColor: "rgba(120,30,40,.25)", radius: "999px",
        hoverBackground: "#8c1a2e", hoverTextColor: "#ffffff",
        hoverEffect: "lift", hoverGlow: "rgba(168,38,60,.5)"
      }
    }
  }
};
