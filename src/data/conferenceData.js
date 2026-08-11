// ── Central content file ────────────────────────────────────────────
// Update conference copy, dates, speakers, and links here.
// Nothing else in the codebase should need to change when this file
// is edited.

// TODO: Replace with the real Google Form (or other registration) URL.
export const REGISTRATION_URL = "YOUR_GOOGLE_FORM_URL";

export const CONFERENCE = {
  eyebrow: "DCH CONFERENCE 2026",
  headlineTop: "INTERVIEW",
  headlineBottom: "READY",
  subtitle: "Positioning Yourself to Get Hired",
  description:
    "Get ready for two days of practical conversations, career insights, and everything you need to become INTERVIEW READY.",
  dateShort: "16th – 17th September 2026",
  format: "Online Event",
  platform: "Google Meet",
  organization: "David Career Hub (DCH)",
  organizationShort: "DCH",
  tagline: "Where Talent Meets Opportunities.",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about-conference" },
  { label: "Speakers", href: "#speakers" },
  { label: "Schedule", href: "#schedule" },
  { label: "Details", href: "#details" },
  { label: "Contact", href: "#footer" },
];

export const SPEAKERS = [
  {
    id: "funmilayo",
    name: "Funmilayo Tumule",
    role: "YourFavoriteHR",
    subrole: "Founder, Favorite Brand Academy",
    tag: null,
    image: null, // TODO: replace with real speaker photo
    linkedin: "#",
  },
  {
    id: "adedoyin",
    name: "Adedoyin A. Nathaniel, MBA, SPHRi",
    role: "HR Professional",
    subrole: null,
    tag: null,
    image: null, // TODO: replace with real speaker photo
    linkedin: "#",
  },
  {
    id: "elishama",
    name: "Elishama Daramola",
    role: null,
    subrole: null,
    tag: "MODERATOR",
    image: null, // TODO: replace with real speaker photo
    linkedin: "#",
  },
  {
    id: "edafe",
    name: "Edafe David",
    role: "King of CV",
    subrole: null,
    tag: "HOST",
    image: null, // TODO: replace with real speaker photo
    linkedin: "#",
  },
];


export const ABOUT_CONFERENCE = {
  eyebrow: "About the Conference",
  title: "What is DCH Conference?",
  description:
    "DCH Conference is an annual career and professional development conference organised by David Career Hub, bringing people together for meaningful conversations about careers, opportunities, employability, skills, networking, personal branding, professional development, and the changing world of work.",
};

export const WHY_THIS_CONFERENCE = {
  eyebrow: "Why This Conference?",
  title: "Talent Alone Isn't Always Enough",
  paragraphs: [
    "The conference was created from a simple observation: there are many talented students, graduates, job seekers, and professionals looking for opportunities, but many people do not always have access to the right information, people, guidance, and conversations that can help them move forward.",
    "DCH Conference creates a space where these things come together — real conversations, real connections, and insights people can actually apply.",
  ],
  pullQuote:
    "You can be talented and still be overlooked. You can be qualified and still struggle to get noticed.",
};

export const WHO_ITS_FOR = {
  eyebrow: "Who Is It For?",
  title: "Built for Anyone Ready to Move Forward",
  personas: [
    { label: "Students", description: "Preparing for the world of work" },
    { label: "Graduates", description: "Trying to find their footing" },
    { label: "Job Seekers", description: "Looking for their next opportunity" },
    { label: "Professionals", description: "Looking to grow and reposition" },
  ],
  tags: [
    "Young Professionals",
    "Experienced Professionals",
    "Employers",
    "Entrepreneurs",
    "Industry Experts",
    "Career Professionals",
  ],
  note: "And anyone who wants to become better positioned for what comes next.",
  freeNote: "DCH Conference 2026 is FREE to attend.",
};

export const TAKEAWAYS = {
  eyebrow: "What You'll Take Away",
  title: "Learn. Connect. Grow. Discover. Position.",
  description:
    "DCH Conference is more than a conference — it's a platform for learning, connection, visibility, professional growth, and opportunity.",
  items: [
    {
      icon: "FiBookOpen",
      label: "Learn",
      description: "Gain insights from keynotes and panel discussions you can actually apply to your career.",
    },
    {
      icon: "FiUsers",
      label: "Connect",
      description: "Build real relationships through networking and interactive sessions.",
    },
    {
      icon: "FiTrendingUp",
      label: "Grow",
      description: "Walk away with a clearer direction and the confidence to move forward.",
    },
    {
      icon: "FiCompass",
      label: "Discover",
      description: "Find an opportunity, idea, or connection you wouldn't have found otherwise.",
    },
    {
      icon: "FiTarget",
      label: "Position",
      description: "Learn to present yourself as prepared, visible, and ready for what's next.",
    },
  ],
};

export const SCHEDULE = {
  eyebrow: "Schedule",
  title: "Two Days of Practical Conversations",
  days: [
    { label: "Day 1", date: "16th September 2026" },
    { label: "Day 2", date: "17th September 2026" },
  ],
  formats: [
    "Keynote Sessions",
    "Panel Discussions",
    "Practical Conversations",
    "Networking Opportunities",
    "Interactive Sessions",
    "Career-Focused Discussions",
  ],
  note: "Full session-by-session agenda will be shared closer to the event.",
};

export const ABOUT_DCH = {
  eyebrow: "ABOUT DCH",
  heading: "David Career Hub (DCH)",
  tagline: "Where Talent Meets Opportunities.",
  description:
    "David Career Hub (DCH) is a community committed to helping individuals grow, connect and access opportunities that advance their careers.",
};

export const ABOUT_PAGE = {
  dch: {
    eyebrow: "About David Career Hub",
    title: "What is David Career Hub?",
    intro:
      "David Career Hub (DCH) is a career development and professional growth platform created to help students, graduates, job seekers, and professionals position themselves for meaningful career opportunities.",
    paragraphs: [
      "DCH was built on the understanding that getting ahead in your career is about more than having a degree or simply being qualified. You need to know how to communicate your value, present yourself professionally, develop relevant skills, build meaningful professional relationships, prepare for opportunities, and understand how to navigate the world of work.",
      "Through DCH, we provide support in areas such as professional CV and resume development, cover letters, interview preparation, career consultation, LinkedIn and personal positioning, job application guidance, professional development, career education, and access to opportunities.",
      "But DCH is more than CVs and job applications. We are building a platform where people can learn, grow, connect with others, discover opportunities, and gain the knowledge and confidence they need to move forward in their careers.",
      "Our goal is to help people move from simply having qualifications to becoming properly positioned, prepared, and visible for opportunities.",
    ],
    pullQuote:
      "You can be talented and still be overlooked. You can be qualified and still struggle to get noticed.",
    closing:
      "Sometimes, what you need is the right information, preparation, positioning, visibility, and access. That is what David Career Hub exists to help you build.",
    tagline: "David Career Hub — Where Talent Meets Opportunities.",
  },
};

export const SOCIAL_LINKS = [
  { icon: "FaLinkedinIn", label: "LinkedIn", href: "#" },
  { icon: "FaInstagram", label: "Instagram", href: "#" },
  { icon: "FaXTwitter", label: "X (Twitter)", href: "#" },
  { icon: "FaYoutube", label: "YouTube", href: "#" },
];

export const CONTACT = {
  // TODO: Replace with the organizer's official contact details.
  email: "hello@davidcareerhub.com",
  phone: "+234 800 000 0000",
  location: "Nigeria",
};
