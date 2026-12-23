/* ============================================================
   EDIT THIS FILE ONLY. Everything on the page comes from here.
   ============================================================ */

window.SITE_CONFIG = {

  /* ---------- CONTENT ---------- */
  pageTitle: "AMINE | Freelancer",
  logo: "logo.png1",            // change to "logo.jpg" or "logo.png" after uploading your photo
  name: "AMINE",
  tagline: "Guendouz",

  footer: "© {year} AMINE. All rights reserved.",

  /* ---------- BUTTONS (replace the links with your real ones) ---------- */
  links: [
    { label: "Instagram", subtitle: "Follow me", url: "https://www.instagram.com/laroserouiba?dmpr=bXJicnRsNXVuaGd6", icon: "instagram" },
    { label: "WhatsApp",  subtitle: "Contact me", url: "https://wa.me/213000000000", icon: "whatsapp" },
    { label: "Email",     subtitle: "Work with me", url: "mailto:you@mail.com", icon: "email" },
    { label: "Phone",     subtitle: "Call me", url: "tel:+213000000000", icon: "phone" }
    { label: "Facebook",     subtitle: "Follow us", url: "https://www.facebook.com/share/1TWLNZgqVq/?mibextid=wwXIfr", icon: "facebook" }
  ],

  /* ---------- THEME ---------- */
  activeTheme: "mytheme",

  themes: {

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
        nameFont: "Poppins",
        bodyFont: "Poppins",
        nameWeight: 700,
        nameColor: "#ffffff",
        taglineColor: "#cfc6c0",
        nameShadow: "0 0 18px rgba(255,255,255,.35)",
        footerColor: "rgba(207,198,192,.6)"
      },
      button: {
        background: "#0b5d36",
        textColor: "#f2ebe6",
        subtitleColor: "#cfe3d8",
        borderColor: "#1c8a54",
        shadowColor: "rgba(0,0,0,.4)",
        radius: "999px",
        hoverBackground: "#12804a",
        hoverTextColor: "#ffffff",
        hoverEffect: "lift",
        hoverGlow: "rgba(30,180,100,.5)"
      }
    }
  }
};
