/* =========================================================
   Frz site — ONE FILE TO EDIT for projects, social links and "Next up".
   ---------------------------------------------------------
   HOW TO CHANGE A PROJECT STATUS
     Find the project below and change its "status" to one of:
       "finished"  -> Finished
       "ongoing"   -> Ongoing
       "paused"    -> Paused
       "pending"   -> Pending
     The card badge, the filter tabs and the detail view update by themselves.

   HOW TO ADD THE DISCORD LINK
     Put the full invite link in contact.discord below.
     While it is "#", the Discord buttons show a short "coming soon" toast.

   HOW TO ADD FUTURE PROJECTS
     Add items to the "future" list below (same shape as the first one).
     Optional translations: js/i18n.js can hold "future.<id>.title" and
     "future.<id>.desc". Without them, the text you type here is shown.

   PROJECT FIELDS
     id      short key, no spaces (used for links and translations)
     name    shown name
     status  "finished" | "ongoing" | "paused" | "pending"
     tag     small label under the status (optional)
     desc    one or two lines: what it is
     learned what I learned (optional)
     next    what is next (optional)
     image   "art:<name>" for the built-in drawn art (see js/projects.js),
             or a path / https URL to a real image file
     links   list of { labelKey, href }. labelKey is a text key from
             js/i18n.js (link.open, link.guide, link.sample, link.channel,
             link.code, link.ask) OR use "label": "Your text" instead.
     personal  true for personal projects (shows a small note)
     note    extra note text (optional)
   Order in this list = order on the page. Biggest first.
   ========================================================= */
window.FRZ_DATA = {
  contact: {
    email: "suraj.net4@gmail.com",
    github: "https://github.com/surajnet4-stack",
    /* >>> PASTE THE DISCORD INVITE LINK HERE (replace "#") <<< */
    discord: "#"
  },

  projects: [
    {
      id: "azurewaves",
      name: "AzureWaves",
      status: "ongoing",
      tag: "Music app",
      desc: "A music app I am building right now. Some parts work, some are still on the bench.",
      learned: "I am learning how to keep audio smooth on a low-end PC.",
      next: "Finish the player and ship a first build.",
      image: "art:azurewaves",
      links: []
    },
    {
      id: "azure",
      name: "Azure",
      status: "finished",
      tag: "App · Windows 11 · personal",
      desc: "A light, fast Discord client for Windows 11. Written in Rust, with no Electron and no web view.",
      learned: "Rust and egui can make a desktop app that starts quick and stays small.",
      next: "Small fixes only. No big update planned.",
      image: "art:azure",
      links: [
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/Azure" }
      ]
    },
    {
      id: "billbook",
      name: "BillBook",
      status: "finished",
      tag: "Web app · works offline",
      desc: "A free offline bill maker for small shops in India. It works offline, puts a UPI QR on every bill, and shares the bill on WhatsApp.",
      learned: "Offline first matters in shops with a weak network.",
      next: "Small fixes and updates only.",
      image: "art:billbook",
      links: [
        { labelKey: "link.open", href: "https://surajnet4-stack.github.io/billbook/" },
        { labelKey: "link.guide", href: "https://surajnet4-stack.github.io/billbook/guide/", ghost: true },
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/billbook", ghost: true }
      ]
    },
    {
      id: "azureboost",
      name: "Azure Boost",
      status: "finished",
      tag: "App · Windows 11 · personal",
      desc: "A small Windows 11 helper. It frees RAM in one safe click and shows live gauges for RAM, CPU, GPU, temperature and game FPS.",
      learned: "A gauge should speak plain words, not just show numbers.",
      next: "Small fixes only.",
      image: "art:azureboost",
      links: [
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/Azure-Boost" }
      ]
    },
    {
      id: "uhdboost",
      name: "UHD-Boost",
      status: "ongoing",
      tag: "Minecraft mod · client-side · personal",
      desc: "A client-side Minecraft performance mod for low-end laptops: Intel UHD 620 graphics and 8 GB RAM. I am still tuning it.",
      learned: "On an integrated GPU the cost is fill rate and shared memory, not triangle count.",
      next: "Keep tuning the render scale and culling so the FPS holds steady.",
      image: "art:uhdboost",
      links: [
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/UHD-Boost" }
      ]
    },
    {
      id: "frzsite",
      name: "Frz site",
      status: "ongoing",
      tag: "This site · this site",
      desc: "This site. Built from a few plain HTML, CSS and JavaScript files. It has themes, nine languages, a sound switch and this project book.",
      learned: "A page can feel alive with only HTML, CSS and a little JavaScript.",
      next: "New themes, new projects and the Discord link.",
      image: "art:frzsite",
      links: [
        { labelKey: "link.open", href: "https://surajnet4-stack.github.io/frz-site/" },
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/frz-site", ghost: true }
      ]
    },
    {
      id: "true60",
      name: "True in 60",
      status: "ongoing",
      tag: "YouTube · 2D animation · personal",
      desc: "My YouTube Shorts channel. True stories, told in 60 seconds, drawn in 2D animation.",
      learned: "A story lands harder when it is tight and short.",
      next: "More stories and better animation.",
      image: "art:true60",
      personal: true,
      note: "Personal project. Not for sale.",
      links: [
        { labelKey: "link.channel", href: "https://www.youtube.com/@vill56790" }
      ]
    },
    {
      id: "ironyard",
      name: "Iron Yard Fitness",
      status: "finished",
      tag: "Sample website · one page",
      desc: "A one-page demo website for a made-up gym. It shows plans, classes and timings, with a WhatsApp button to message the gym.",
      learned: "A small gym needs few words and one clear button.",
      next: "The base for real gym and shop websites.",
      image: "art:ironyard",
      links: [
        { labelKey: "link.sample", href: "https://surajnet4-stack.github.io/gym-sample/" },
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/gym-sample", ghost: true }
      ]
    },
    {
      id: "neonarena",
      name: "Neon Arena",
      status: "finished",
      tag: "Game · 3D WebGL",
      desc: "A mobile-first 3D fighting game that runs in the browser. Built with WebGL and no libraries.",
      learned: "How to make a 3D game run in a phone browser with no libraries at all.",
      next: "No big update planned. Finished for now.",
      image: "art:neonarena",
      links: [
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/neon-arena" }
      ]
    },
    {
      id: "fourvill",
      name: "4vill-personal",
      status: "paused",
      tag: "Java · older project",
      desc: "An older Java project. I am not working on it right now.",
      learned: "Old code shows what to do better next time.",
      next: "On pause. I may open it again.",
      image: "art:terminal",
      links: [
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/4vill-presonal" }
      ]
    },
    {
      id: "animeclicker",
      name: "Anime Clicker Simulator",
      status: "finished",
      tag: "Game · HTML · older project",
      desc: "A small clicker game made in HTML for fun.",
      learned: "How to keep a small game fun with a few simple rules.",
      next: "Done. No update planned.",
      image: "art:clicker",
      links: [
        { labelKey: "link.code", href: "https://github.com/surajnet4-stack/Anime-Clicker-Simulator" }
      ]
    },
    {
      id: "lingoquent",
      name: "LingoQuest",
      status: "paused",
      tag: "Game idea · on pause",
      desc: "An older language-learning game idea. It is on pause for now.",
      learned: "Learning works better in small steps.",
      next: "On pause. It needs a new plan.",
      image: "art:lingo",
      links: []
    }
  ],

  /* >>> ADD FUTURE PROJECTS HERE <<< */
  future: [
    {
      id: "more",
      title: "More coming soon",
      desc: "New projects are on the bench. They will land here when they start.",
      status: "pending"
    }
  ]
};
