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
      date:  "22 dec 2026",
      title: "1Password Breach Illustrates the Dangers of Fake Interviews",
      desc:  "The 2026 1Password breach highlights the growing danger of fake job interviews targeting developers. An attacker posing as a recruiter tricked an employee into downloading malware disguised as a coding challenge,…",
      tag:   "breach",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!3Gf4!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F595852f5-9dc0-4d11-83c8-b8b8cb32befb_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/1password-breach-illustrates-the"
    },
    {
      date:  "21 dec 2026",
      title: "How CISOs Are Compressing Post-Quantum Migration Plans",
      desc:  "Organisations are accelerating their post-quantum cryptography (PQC) migration plans as AI-driven research raises concerns about weaknesses in existing encryption methods and the future risk of quantum computers…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!SuNt!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F26747d78-b337-4bb8-89a9-1f2a3426a6ea_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/how-cisos-are-compressing-post-quantum"
    },
    {
      date:  "20 dec 2026",
      title: "What We Missed: Chinese Code Found in Air Force's Platform One",
      desc:  "The US Air Force suspended access to its Platform One software delivery platform after researchers discovered Chinese code from companies including Alibaba, Tencent, Huawei and Baidu within 22 container images,…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!i1Vz!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fba823d76-5583-4e34-9c03-3dc23e08a8d7_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/what-we-missed-chinese-code-found"
    },
    {
      date:  "19 dec 2026",
      title: "Amid Increasing Attacks, Small Businesses Need More Government Support",
      desc:  "Small and medium-sized businesses (SMEs) are increasingly vulnerable to cyberattacks due to limited budgets, cybersecurity expertise, and growing dependence on digital technology, creating risks for entire supply…",
      tag:   "policy",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!KWna!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F057a5fd1-1718-4ef9-a731-09188b1113cf_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/amid-increasing-attacks-small-businesses"
    },
    {
      date:  "18 dec 2026",
      title: "UAE, Saudi Institutions Targeted by Hackers for Hire",
      desc:  "Cybersecurity group TA393, also known as Bahamut, has been conducting highly targeted phishing campaigns against government, investment, and energy organisations in Saudi Arabia and the UAE, potentially on behalf of…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!xa7q!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F26adc2a8-5c97-4253-a776-20a00115582b_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/uae-saudi-institutions-targeted-by"
    },
    {
      date:  "17 dec 2026",
      title: "Privacy Is Hard. NIST Updates Framework to Make It Easier",
      desc:  "The US National Institute of Standards and Technology (NIST) has released Privacy Framework 1.1 , updating its guidance to address growing privacy risks associated with AI, machine learning, and large language…",
      tag:   "news",
      tone:  "",
      image: "https://substackcdn.com/image/fetch/$s_!hT8m!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2ae0a92-aff1-407b-810b-dcc0bf890e17_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/privacy-is-hard-nist-updates-framework"
    },
    {
      date:  "16 dec 2026",
      title: "Kryptos Logic's Ties to Intellexa Reveals Scope of Spyware Ecosystem",
      desc:  "Amnesty International has accused cybersecurity firm Kryptos Logic, previously praised for helping stop the 2017 WannaCry ransomware outbreak, of supplying zero-day exploits to Intellexa, the maker of Predator…",
      tag:   "malware",
      tone:  "warm",
      image: "https://substackcdn.com/image/fetch/$s_!zeZW!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fffd8604b-c10f-418e-87b0-b94051441576_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/kryptos-logics-ties-to-intellexa"
    },
    {
      date:  "15 dec 2026",
      title: "US Government Agencies Hit by AI-Driven NemesIIS Attacks",
      desc:  "A threat actor exploited the critical Microsoft NemesIIS vulnerability (CVE-2026-142748) to compromise web servers across dozens of US government organizations, installing 150 hidden, password-protected web shells on…",
      tag:   "ai",
      tone:  "cool",
      image: "https://substackcdn.com/image/fetch/$s_!5mPW!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc0744953-d814-4c4f-83e0-9178f46da1b5_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/us-government-agencies-hit-by-ai"
    },
    {
      date:  "14 dec 2026",
      title: "International Police Take Down Chaos Ransomware, Arrest 4",
      desc:  "International law enforcement agencies have dismantled parts of the Chaos ransomware group , arresting four suspected members in Ukraine and seizing the group's infrastructure in Germany. Authorities estimate that…",
      tag:   "malware",
      tone:  "warm",
      image: "https://substackcdn.com/image/fetch/$s_!Me--!,w_848,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3700ef96-35bd-4eee-89e2-45455a7e0b86_1672x941.png",
      link:  "https://mohammedzuoriki.substack.com/p/international-police-take-down-chaos"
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
