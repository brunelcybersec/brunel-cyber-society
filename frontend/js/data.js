/* ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE CONTENT
   ============================================================

   New here? Read HOW-TO-EDIT.md in the project root first.

   HOW IT WORKS
   - Events listed here appear on the events page, split
     automatically into "Upcoming events" and "Past events"
     based on each event's date: field, and on the homepage
     (the next 3 upcoming ones).
   - Blog posts appear on the blog page. The FIRST post in the
     list becomes the big featured card.
   - Committee members appear on the committee page.

   HOW TO EDIT
   - To add an event/post: copy one of the { ... } blocks,
     paste it where you want it in the list, change the text.
   - To remove one: delete its { ... } block (including the comma).
   - Keep events in date order, soonest first.
   - Every event needs a date: "YYYY-MM-DD" field (e.g. "2026-10-28").
     This is what the site uses to work out automatically whether
     it's upcoming or past, so it can't drift out of sync the way
     the old when/where text could.
   - Past events stay listed automatically. Delete really old ones
     occasionally if the Past events list gets too long.

   "tone" controls the tag colour:
     "cool" = teal   (we use it for workshops/guides)
     "warm" = orange (we use it for ctf/opinion)
     ""     = grey   (talks, news, anything else)

   Don't use double quotes inside your text — use ' instead.
   ============================================================ */

window.SITE_DATA = {

  events: [
    {
      when: "Tuesday 22nd September 2026",
      where: "11am - 5pm",
      title: "Brunel Freshers 2026",
      desc: "Completed — thank you to everyone who stopped by, met the committee and joined the society.",
      tag: "past event",
      tone: "",
      date: "2026-09-22"
    },
    {
      when: "28 Sep",
      where: "7:00pm",
      title: "Meet and Greet",
      desc: "Come say hi, meet the committee and other members, and hear what we have planned for the year.",
      tag: "social",
      tone: "",
      date: "2026-09-28",
      gallery: [
        "/assets/events/meet-and-greet-intro-call-1.jpg",
        "/assets/events/meet-and-greet-intro-call-2.jpg"
      ],
      preview: {
        pill: "social",
        cap: "FIRST SOCIAL OF THE YEAR",
        title: "Meet and Greet",
        desc: "An informal evening to meet the committee and fellow members, hear what's planned for the year, and settle in before the workshops kick off. Snacks, introductions and zero pressure.",
        img: "/assets/events/meet-and-greet.jpg"
      }
    },
    {
      when: "28 Oct",
      where: "1:00pm - 5:00pm",
      title: "HackerRank Collaboration Hackathon",
      desc: "HackerRank is teaming up with Brunel Cyber Security Society and Brunel Blockchain Society to run a collaborative hackathon. More details to follow.",
      tag: "hackathon",
      tone: "warm",
      date: "2026-10-28"
    },
    {
      when: "Wed 9 Dec",
      where: "10:00am - 6:00pm",
      title: "Winter Agentic Hackathon 2026",
      desc: "Our Global Challenge Hackathon: spend one day building an application with your favourite AI tools. Teams of 4-5 (come solo and we'll match you), free food and drinks, and certificates for the winners. Only 50 places, one ticket per person.",
      tag: "hackathon",
      tone: "warm",
      date: "2026-12-09",
      start: "10:00",
      end: "18:00",
      location: "Michael Sterling 357, Brunel University London",
      gallery: [
        "/assets/events/winter-agentic-hackathon-2026-wide.jpg",
        "/assets/events/winter-agentic-hackathon-2026-title.jpg",
        "/assets/events/winter-agentic-hackathon-2026-room-1.jpg",
        "/assets/events/winter-agentic-hackathon-2026-room-2.jpg",
        "/assets/events/winter-agentic-hackathon-2026-prizes.jpg",
        "/assets/events/winter-agentic-hackathon-2026-ideas.jpg",
        "/assets/events/winter-agentic-hackathon-2026-crew.jpg"
      ],
      preview: {
        pill: "hackathon",
        cap: "GLOBAL CHALLENGE HACKATHON",
        title: "Winter Agentic Hackathon 2026",
        desc: "Build with AI agents in one full day at Michael Sterling 357. Teams of 4-5, 5-minute pitches, free food and drinks, and certificates for the winners. Free entry, only 50 places, so book your ticket on Eventbrite.",
        img: "/assets/events/winter-agentic-hackathon-2026-wide.jpg",
        link: "https://www.eventbrite.com/e/winter-agentic-hackathon-2026-tickets-2005553118365?aff=oddtdtcreator"
      }
    }
  ],

  /* ----------------------------------------------------------
   EVENT POP-UP  (homepage)
   ----------------------------------------------------------
   A pop-up that advertises one upcoming event. It shows once per
   visit on the homepage, after the boot screen, and stops by itself
   after the end of the 'until' date ("YYYY-MM-DD").
   - To turn it off early: set show: false
   - For a new event: change the text, the image and the until date
   - link: where the main button goes (an https:// link or a /page)
   - imgAlt: a short description of the image for screen readers
   ---------------------------------------------------------- */
  popup: {
    show: true,
    until: "2026-12-09",
    label: "GLOBAL CHALLENGE HACKATHON",
    title: "Winter Agentic Hackathon 2026",
    when: "Wed 9 Dec · 10am - 6pm · Michael Sterling 357",
    text: "Spend one day building an application with your favourite AI tools. Teams of 4-5 (come solo and we'll match you), free food and drinks, and certificates for the winners. Only 50 places, one ticket per person.",
    img: "/assets/events/winter-agentic-hackathon-2026-wide.jpg",
    imgAlt: "Winter Agentic Hackathon 2026 poster: build with AI agents, only 50 places",
    button: "Book your free ticket",
    link: "https://www.eventbrite.com/e/winter-agentic-hackathon-2026-tickets-2005553118365?aff=oddtdtcreator"
  },

  /* ----------------------------------------------------------
     CALENDAR  (events page)
     ----------------------------------------------------------
     The events above are also published as a calendar feed at
     https://brunelcs.org/events.ics, rebuilt automatically on every
     deploy, so students who subscribe see new events by themselves.
     Nothing to do here for that.

     Optional extra times on an event, so calendars show the right hours
     instead of an all-day entry (24-hour clock, UK time):
       start: "19:00", end: "21:00", location: "Eastern Gateway 128"
     Without them, times are read from the 'where' text when possible
     (e.g. "1:00pm - 5:00pm"), otherwise the event is all-day.

     googleEmbed: optional. If the committee creates a public Google
     Calendar, paste its embed link (Settings > Integrate calendar >
     "Embed code", the https://calendar.google.com/calendar/embed?... part)
     and it appears on the events page. Leave "" to show only the feed.
     ---------------------------------------------------------- */
  calendar: {
    googleEmbed: ""
  },

  /* ----------------------------------------------------------
     HALL OF FAME  (hall-of-fame.html)
     ----------------------------------------------------------
     ctftimeTeamId: the number in our CTFtime team page URL
       (https://ctftime.org/team/12345 -> "12345"). Leave "" until the
       team is registered on CTFtime.
     results: one { } per competition, newest first. Only add results
       you can back up (a scoreboard, certificate or official email).
     members: optional spotlight. Only add people who have agreed to be
       listed. Use [] for none.
     ---------------------------------------------------------- */
  hallOfFame: {
    ctftimeTeamId: "",
    results: [
      {
        event: "Hack the Heck",
        dates: "11 Dec 2026",
        organiser: "CodeWall · sponsored by AWS",
        team: "BrunelCS",
        rank: "4th",
        field: "of 25 teams",
        score: "4 black box CTFs",
        link: "https://luma.com/woinor1c"
      },
      {
        event: "Operation Cymbal: Cold Room 2026",
        dates: "29 Oct - 1 Nov 2026",
        organiser: "Google Cloud Security · Hack The Box",
        team: "BrunelCS",
        rank: "321st",
        field: "of 1,716 teams",
        score: "18/18 challenges · 2,075 pts",
        link: "#cymbal"
      }
    ],
    members: [
      {
        name: "Mohammed",
        role: "Hack the Heck 2026",
        note: "Took on black-box challenges at Hack the Heck as part of the team that placed 4th out of 25.",
        photo: "/assets/committee/mohammed.jpg"
      },
      {
        name: "Faisal",
        role: "Hack the Heck 2026",
        note: "Represented BCSS at Hack the Heck, helping the team place 4th out of 25.",
        photo: "/assets/committee/foysal.jpeg"
      },
      {
        name: "Alex",
        role: "Operation Cymbal 2026",
        note: "Represented BCSS at Operation Cymbal 2026 & earned the team's Hack The Box certificate.",
        photo: "/assets/committee/alex.png"
      }
    ]
  },

  /* ----------------------------------------------------------
     OUR OWN POSTS  (shown on blog.html, always listed first)
     ----------------------------------------------------------
     Use this for society announcements, write-ups, or anything we
     want featured - same shape as the posts below, but written by
     us and NEVER touched by the daily CyberTutor sync (it is
     outside the CYBERTUTOR markers), so it is safe to edit here.
       link : leave "" for no link, or point it at a page/section
              on our own site, e.g. "/pages/security-basics.html#phishing".
              A full https:// link opens in a new tab; a same-site
              link like that does not.
     ---------------------------------------------------------- */
  ownPosts: [
    {
      date: "12 dec 2026",
      title: "Scam alert: fake tuition fee invoices are hitting Brunel inboxes",
      desc: "An email from an outside address, with a PDF invoice for £1,250 and a bank transfer request. Here are the six red flags and what to do if you've seen or paid it.",
      tag: "phishing",
      tone: "warm",
      image: "/assets/alerts/tuition-scam-alert.webp",
      link: "/pages/security-basics.html#phishing"
    },
    {
      date: "25 oct 2026",
      title: "A phishing campaign is targeting Brunel students right now",
      desc: "Brunel's IT Security team has flagged emails disguised as training, career and opportunity offers that push you to click, register or respond fast. Here's how to spot them and what to do if one lands in your inbox.",
      tag: "phishing",
      tone: "cool",
      image: "",
      link: "/pages/security-basics.html#phishing"
    }
  ],

  /* ----------------------------------------------------------
     BLOG POSTS  (shown on blog.html)
     ----------------------------------------------------------
     These mirror our CyberTutor newsletter on Substack. The first
     post becomes the big featured card. To add the newest post,
     copy a { } block to the TOP of the list and fill it in:
       link : the full Substack URL (https://...). Any https link
              opens in a new tab automatically.
       desc : a one-line teaser. Keep it short.
     This list is AUTO-GENERATED from the CyberTutor Substack feed.
     Everything between the CYBERTUTOR markers is overwritten on sync
     (the daily GitHub Action, or: node backend/tools/sync-cybertutor.mjs),
     so edit posts on Substack, not here. First post = featured card.
     ---------------------------------------------------------- */
  /* CYBERTUTOR:START */
  posts: [
    {
      date:  "31 dec 2026",
      title: "Africa, Latin America Face Cyber-Risks as Digital Transformation Accelerates",
      desc:  "Cyberattacks targeting Africa and Latin America increased significantly in 2026 as rapid digital transformation expanded opportunities for cybercriminals. Both regions face growing threats from ransomware, phishing,…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!G-un!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff33e01df-af6c-4a0a-a4de-8821578d891e_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/africa-latin-america-face-cyber-risks"
    },
    {
      date:  "30 dec 2026",
      title: "3 AI Adoption Risks That Can Be Corrected — If You Act Now",
      desc:  "The rapid adoption of AI in 2026 has created new cybersecurity risks, giving threat actors more opportunities to exploit vulnerabilities, misconfigured systems, and insecure AI technologies. Organisations can reduce…",
      tag:   "ai",
      tone:  "cool",
      image: "https://substackcdn.com/image/fetch/$s_!6ilr!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6ebaa358-36c0-4ffb-9ad5-0902b390c529_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/3-ai-adoption-risks-that-can-be-corrected"
    },
    {
      date:  "29 dec 2026",
      title: "A Tour of Hacktivism in the United States",
      desc:  "Hacktivism involves using hacking techniques to promote political or social causes, including data leaks, website defacement and DDoS attacks. The discussion explores the evolving hacktivism landscape in the United…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!hlma!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fefe4c2ef-3bc6-4f19-9286-8559af93fdcd_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/a-tour-of-hacktivism-in-the-united"
    },
    {
      date:  "28 dec 2026",
      title: "Re-Evaluating the Cyber Crystal Ball: Did 2026 Live Up to Expectations?",
      desc:  "The review of 2026 cybersecurity predictions reveals a mixed outcome: AI significantly lowered the barrier to sophisticated cyberattacks, digital sovereignty became a growing priority, and cyber-resilience gained…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!c6X6!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F10de1f3a-62f8-489d-9f8e-fc8cf5f76253_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/re-evaluating-the-cyber-crystal-ball"
    },
    {
      date:  "27 dec 2026",
      title: "Healthcare Gets New AI-Focused Playbooks",
      desc:  "The Coalition for Health AI (CHAI) has introduced two cybersecurity playbooks to help healthcare organizations defend against increasingly fast AI-powered attacks while protecting critical patient care services.…",
      tag:   "ai",
      tone:  "cool",
      image: "https://substackcdn.com/image/fetch/$s_!chPc!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F15d4977f-35e1-4d0b-ad1a-34a03dc233f3_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/healthcare-gets-new-ai-focused-playbooks"
    },
    {
      date:  "26 dec 2026",
      title: "F5 Bets Agent Intent Will Become a Critical Security Control",
      desc:  "F5’s $700 million acquisition of AI security startup Zenity highlights a growing shift in enterprise cybersecurity: protecting AI agents requires governing their intent, not just controlling their permissions. While…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!utiM!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbfd1abcd-136d-4dec-a767-b7d18dca0867_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/f5-bets-agent-intent-will-become"
    },
    {
      date:  "25 dec 2026",
      title: "As AI Finds More Flaws, Insurers Debate the Breach Risk",
      desc:  "Artificial intelligence is accelerating vulnerability discovery for both cybercriminals and security teams, but insurers remain divided on whether this will lead to a significant increase in data breaches. While…",
      tag:   "vuln",
      tone:  "warm",
      image: "https://substackcdn.com/image/fetch/$s_!MT_o!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdbfad9d5-b781-485a-b208-23bb47ad984e_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/as-ai-finds-more-flaws-insurers-debate"
    },
    {
      date:  "23 dec 2026",
      title: "AI Auditors Are Training Up to Find Proof of Governance in Action",
      desc:  "As organizations increasingly adopt AI, many struggle to enforce their governance policies and provide evidence that controls actually work. To address this gap, EC-Council launched the Certified AI Governance…",
      tag:   "ai",
      tone:  "cool",
      image: "https://substackcdn.com/image/fetch/$s_!cxLQ!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F930a806d-d061-44e3-b00e-0dc0c2b28eda_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/ai-auditors-are-training-up-to-find"
    },
    {
      date:  "22 dec 2026",
      title: "1Password Breach Illustrates the Dangers of Fake Interviews",
      desc:  "The 2026 1Password breach highlights the growing danger of fake job interviews targeting developers. An attacker posing as a recruiter tricked an employee into downloading malware disguised as a coding challenge,…",
      tag:   "breach",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!3Gf4!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F595852f5-9dc0-4d11-83c8-b8b8cb32befb_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/1password-breach-illustrates-the"
    }
  ],
  /* CYBERTUTOR:END */

  /* "Further reading" links shown at the bottom of the blog page.
     These are EXTERNAL sites — edit freely. Only list sources you genuinely
     recommend. Add/remove with the same { } pattern; comma after each but
     the last. */
  reads: [
    { name: "The Hacker News", url: "https://thehackernews.com/", note: "Daily security news" },
    { name: "Krebs on Security", url: "https://krebsonsecurity.com/", note: "Investigative writeups" },
    { name: "PortSwigger Academy", url: "https://portswigger.net/web-security", note: "Free hands-on web labs" },
    { name: "CTFtime", url: "https://ctftime.org/", note: "Upcoming CTFs & rankings" }
  ],

  /* "Learn with" platforms on the resources page. Edit freely.
     level is just a label: use "beginner", "intermediate", "advanced"
     or "reference" (or anything short). Comma after each but the last. */
  learn: [
    { name: "OverTheWire", url: "https://overthewire.org/wargames/", level: "beginner", note: "Wargames played over SSH, starting from absolute zero. Bandit is where we tell every beginner to start." },
    { name: "picoCTF", url: "https://picoctf.org/", level: "beginner", note: "Carnegie Mellon's permanent beginner CTF. Gentle difficulty curve, great for your first hundred flags." },
    { name: "TryHackMe", url: "https://tryhackme.com/", level: "beginner", note: "Guided rooms with built-in virtual machines. The free tier covers more than enough for the first year." },
    { name: "Hack The Box", url: "https://www.hackthebox.com/", level: "intermediate", note: "Less hand-holding, more realism. Where to go once TryHackMe starts feeling comfortable." },
    { name: "CTFtime", url: "https://ctftime.org/", level: "all levels", note: "The calendar of every CTF competition worldwide, and where our team's ranking lives." },
    { name: "OWASP", url: "https://owasp.org/", level: "reference", note: "The reference for web security. The Top 10 list and Juice Shop project come up in half our workshops." }
  ],

  /* ----------------------------------------------------------
     COMMITTEE  (shown on the committee page)
     ----------------------------------------------------------
     One { } block per person, in the order they should appear.
       name     : full name. Leave "" to show a 'Your name here' placeholder.
       role      : their title, e.g. "secretary".
       email    : their personal committee email address.
       initials  : 1-3 letters shown when there is no photo (or while it loads).
       photo     : path to their picture, e.g. "/assets/committee/parmbir.jpg".
                   Leave "" for no photo (the initials show instead).
                   The file must exist in the assets folder with EXACTLY
                   this name (capitals matter). See HOW-TO-EDIT.md.
       accent    : "warm" or "cool" — just alternates the card tint. Keep
                   them alternating (warm, cool, warm, cool...) for a tidy grid.
       bio       : optional short paragraph. Leave "" to hide it.
       duties    : optional list of responsibilities. Use [] for none.
     ---------------------------------------------------------- */
  committee: [
    {
      name: "Mohammed Zuoriki",
      role: "founder / president",
      email: "m.zuoriki@brunelcs.org",
      initials: "MZ",
      photo: "/assets/committee/mohammed.jpg",
      accent: "warm",
      bio: "Mohammed Zuoriki is the Founder and President of Brunel Cyber Security Society. He provides overall leadership and strategic direction for the society, oversees committee operations, represents the society at events, and serves as a principal point of contact with the Union. He is also responsible for supporting membership administration and ensuring the effective delivery of the society's activities.",
      duties: []
    },
    {
      name: "Alex Javadi",
      role: "vice president",
      email: "a.javadi@brunelcs.org",
      initials: "AJ",
      photo: "/assets/committee/alex.png",
      accent: "cool",
      bio: "Alex Javadi serves as Vice President of Brunel Cyber Security Society. He supports the President in the management and coordination of the society, assists with committee operations, and helps ensure that organisational responsibilities are carried out effectively. In the absence of the President and Secretary, he may also act as a point of contact between the society and the Union.",
      duties: []
    },
    {
      name: "Abdirahman Abdikadir",
      role: "secretary",
      email: "a.abdikadir@brunelcs.org",
      initials: "AA",
      photo: "/assets/committee/abdirahman.jpg",
      accent: "warm",
      bio: "Abdirahman Abdikadir serves as Secretary of Brunel Cyber Security Society. He is responsible for maintaining accurate records of committee meetings, documenting key decisions and actions, and supporting formal communication with the Union. He also assists the committee with administrative coordination and the effective management of society documentation.",
      duties: []
    },
    {
      name: "Parmbir Singh Nandha",
      role: "treasurer / co-founder",
      email: "p.singh@brunelcs.org",
      initials: "PN",
      photo: "/assets/committee/parmbir.jpg",
      accent: "warm",
      bio: "Parmbir Singh Nandha is a Co-Founder and Treasurer of Brunel Cyber Security Society. He oversees the society's financial administration, including budgeting, expenditure monitoring and financial planning. He also supports sponsorship activity and works with the committee to ensure that society funds and resources are managed responsibly.",
      duties: []
    },
    {
      name: "Lawand Salah",
      role: "web officer",
      email: "l.salah@brunelcs.org",
      initials: "LS",
      photo: "/assets/committee/lawand.jpg",
      accent: "cool",
      bio: "Lawand Salah serves as Web Officer of Brunel Cyber Security Society. He is responsible for the development and maintenance of the society's website, publishing events and resources, and supporting improvements to its online presence.",
      duties: []
    },
    {
      name: "Foysal Islam",
      role: "event officer",
      email: "f.islam@brunelcs.org",
      initials: "FI",
      photo: "/assets/committee/foysal.jpeg", //TODO: replace with Foysal's photo when available
      accent: "warm",
      bio: "Foysal Islam serves as Event Officer of Brunel Cyber Security Society. He is responsible for planning and organising the society's events and workshops, coordinating with the committee, and helping promote activities to members throughout the year.",
      duties: []
    },
  ]

};
