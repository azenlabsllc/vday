"use client";

import { useState } from "react";

type Course = {
  platform: string;
  title: string;
  description: string;
  emoji: string;
  url: string;
  color: string;
};

type CourseCategory = {
  heading: string;
  icon: string;
  subtitle: string;
  courses: Course[];
};

const courseCategories: CourseCategory[] = [
  {
    heading: "Dentistry & Clinical Skills",
    icon: "🦷",
    subtitle: "Stay sharp and level up your clinical knowledge",
    courses: [
      {
        platform: "Coursera",
        title: "Dental Medicine & Oral Health",
        description: "University-backed courses on oral pathology, radiology, and clinical best practices",
        emoji: "🦷",
        url: "https://www.coursera.org/search?query=dental",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "Dental Radiography & Imaging Essentials",
        description: "Master dental X-rays, CBCT interpretation and advanced imaging techniques",
        emoji: "📷",
        url: "https://www.udemy.com/courses/search/?q=dental+radiography",
        color: "#a435f0",
      },
      {
        platform: "Coursera",
        title: "Implant Dentistry",
        description: "Comprehensive guide to dental implant planning, placement, and restoration",
        emoji: "🔧",
        url: "https://www.coursera.org/search?query=implant+dentistry",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "Orthodontics & Clear Aligners",
        description: "Learn aligner treatment planning and modern orthodontic techniques",
        emoji: "😁",
        url: "https://www.udemy.com/courses/search/?q=orthodontics",
        color: "#a435f0",
      },
      {
        platform: "Udemy",
        title: "Cosmetic Dentistry — Veneers, Bonding & Smile Design",
        description: "Learn smile makeover techniques including veneers, composite bonding & whitening",
        emoji: "✨",
        url: "https://www.udemy.com/courses/search/?q=cosmetic+dentistry",
        color: "#a435f0",
      },
      {
        platform: "Coursera",
        title: "Periodontics — Gum Disease & Treatment",
        description: "Deep dive into periodontal assessment, scaling, root planing & surgical techniques",
        emoji: "🩺",
        url: "https://www.coursera.org/search?query=periodontics",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "Endodontics — Root Canal Mastery",
        description: "Step-by-step root canal procedures, instrumentation, and retreatment protocols",
        emoji: "🔬",
        url: "https://www.udemy.com/courses/search/?q=endodontics+root+canal",
        color: "#a435f0",
      },
      {
        platform: "LinkedIn Learning",
        title: "Dental Practice Management",
        description: "Run a modern dental office — scheduling, patient communication & team management",
        emoji: "🏢",
        url: "https://www.linkedin.com/learning/search?keywords=dental+practice+management",
        color: "#0a66c2",
      },
    ],
  },
  {
    heading: "Medical Billing & Coding",
    icon: "🏥",
    subtitle: "High-demand remote career — perfect for healthcare professionals",
    courses: [
      {
        platform: "Coursera",
        title: "Medical Billing & Coding Fundamentals",
        description: "Learn ICD-10, CPT codes, and insurance claim processing from scratch",
        emoji: "📋",
        url: "https://www.coursera.org/search?query=medical+billing+coding",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "CPC Certification Prep — Medical Coding",
        description: "Complete preparation for the Certified Professional Coder exam",
        emoji: "🎯",
        url: "https://www.udemy.com/courses/search/?q=medical+coding+CPC",
        color: "#a435f0",
      },
      {
        platform: "LinkedIn Learning",
        title: "Revenue Cycle Management in Healthcare",
        description: "Understand the full billing lifecycle from patient registration to payment",
        emoji: "💰",
        url: "https://www.linkedin.com/learning/search?keywords=medical+billing",
        color: "#0a66c2",
      },
      {
        platform: "Udemy",
        title: "Dental Billing & Insurance Claims",
        description: "Specialized course on dental procedure codes, claim submissions & denials",
        emoji: "🦷",
        url: "https://www.udemy.com/courses/search/?q=dental+billing",
        color: "#a435f0",
      },
      {
        platform: "Udemy",
        title: "Medical Coding — ICD-10-CM Complete Training",
        description: "In-depth ICD-10-CM coding with real-world case studies and practice exercises",
        emoji: "📖",
        url: "https://www.udemy.com/courses/search/?q=ICD-10+medical+coding",
        color: "#a435f0",
      },
      {
        platform: "Coursera",
        title: "Healthcare IT & Electronic Health Records",
        description: "Learn EHR systems, HIPAA compliance, and health information management",
        emoji: "🖥️",
        url: "https://www.coursera.org/search?query=health+information+management",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "Medical Insurance Billing — Claim Denials & Appeals",
        description: "Master denial management, appeals process, and maximize reimbursement rates",
        emoji: "📝",
        url: "https://www.udemy.com/courses/search/?q=medical+insurance+billing+claims",
        color: "#a435f0",
      },
      {
        platform: "LinkedIn Learning",
        title: "HIPAA Compliance Training",
        description: "Essential HIPAA rules, patient privacy, and data security for healthcare professionals",
        emoji: "🔒",
        url: "https://www.linkedin.com/learning/search?keywords=HIPAA+compliance",
        color: "#0a66c2",
      },
    ],
  },
  {
    heading: "Digital Marketing",
    icon: "📱",
    subtitle: "Build an online presence or start a freelance marketing career",
    courses: [
      {
        platform: "Coursera",
        title: "Google Digital Marketing & E-Commerce Certificate",
        description: "Google's official program covering SEO, SEM, email marketing, and analytics",
        emoji: "🚀",
        url: "https://www.coursera.org/professional-certificates/google-digital-marketing-ecommerce",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "The Complete Digital Marketing Course",
        description: "12 courses in 1 — social media, SEO, YouTube, email, Facebook ads & more",
        emoji: "📈",
        url: "https://www.udemy.com/course/learn-digital-marketing-course/",
        color: "#a435f0",
      },
      {
        platform: "LinkedIn Learning",
        title: "Become a Digital Marketing Specialist",
        description: "Structured learning path for content strategy, PPC, and brand marketing",
        emoji: "🎯",
        url: "https://www.linkedin.com/learning/paths/become-a-digital-marketing-specialist",
        color: "#0a66c2",
      },
      {
        platform: "Udemy",
        title: "Instagram & TikTok Marketing Masterclass",
        description: "Grow a brand from zero using short-form content and social media strategy",
        emoji: "📲",
        url: "https://www.udemy.com/courses/search/?q=instagram+tiktok+marketing",
        color: "#a435f0",
      },
      {
        platform: "Skool",
        title: "AI Video Bootcamp",
        description: "Learn to create scroll-stopping video content using AI tools and automation",
        emoji: "🤖",
        url: "https://www.skool.com/aivideobootcamp/about",
        color: "#5865f2",
      },
    ],
  },
  {
    heading: "UX/UI Design",
    icon: "🎨",
    subtitle: "Creative + remote-friendly — design apps & websites from anywhere",
    courses: [
      {
        platform: "Coursera",
        title: "Google UX Design Professional Certificate",
        description: "Learn the full UX process — research, wireframing, prototyping & testing",
        emoji: "✏️",
        url: "https://www.coursera.org/professional-certificates/google-ux-design",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "Complete Figma UI/UX Design Course",
        description: "Hands-on Figma training from beginner to designing full app interfaces",
        emoji: "🖼️",
        url: "https://www.udemy.com/courses/search/?q=figma+ui+ux",
        color: "#a435f0",
      },
      {
        platform: "LinkedIn Learning",
        title: "Become a UX Designer",
        description: "Structured path covering user research, interaction design & portfolios",
        emoji: "🎨",
        url: "https://www.linkedin.com/learning/paths/become-a-user-experience-designer",
        color: "#0a66c2",
      },
    ],
  },
  {
    heading: "Virtual Assistance & Freelancing",
    icon: "💻",
    subtitle: "Start earning remotely with in-demand admin & business skills",
    courses: [
      {
        platform: "Udemy",
        title: "Virtual Assistant Training — Work From Home",
        description: "Everything you need to start a VA business — tools, clients & workflows",
        emoji: "🏠",
        url: "https://www.udemy.com/courses/search/?q=virtual+assistant",
        color: "#a435f0",
      },
      {
        platform: "Coursera",
        title: "Google Project Management Certificate",
        description: "Learn Agile, Scrum, and project planning — highly valued for remote roles",
        emoji: "📊",
        url: "https://www.coursera.org/professional-certificates/google-project-management",
        color: "#0056d2",
      },
      {
        platform: "Udemy",
        title: "Freelancing on Upwork & Fiverr — Complete Guide",
        description: "Build a profile, land clients, and scale a freelancing business step by step",
        emoji: "💼",
        url: "https://www.udemy.com/courses/search/?q=freelancing+upwork",
        color: "#a435f0",
      },
      {
        platform: "LinkedIn Learning",
        title: "Bookkeeping & Accounting Basics",
        description: "Learn QuickBooks and bookkeeping fundamentals for remote finance roles",
        emoji: "📒",
        url: "https://www.linkedin.com/learning/search?keywords=bookkeeping",
        color: "#0a66c2",
      },
    ],
  },
];

function CreditCard() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="card-scene" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`credit-card ${isFlipped ? "flipped" : ""}`}>
        {/* Front */}
        <div className="card-face card-front">
          <div className="card-shine" />
          <div className="card-pattern" />
          <div className="card-header">
            <div className="card-chip">
              <div className="chip-line" />
              <div className="chip-line" />
              <div className="chip-line" />
              <div className="chip-line" />
            </div>
            <div className="card-contactless">
              <span>💳</span>
            </div>
          </div>
          <div className="card-number">
            <span>5187</span>
            <span>2550</span>
            <span>0878</span>
            <span>0045</span>
          </div>
          <div className="card-bottom">
            <div className="card-info">
              <div className="card-label">CARD HOLDER</div>
              <div className="card-value">BABY GIRL</div>
            </div>
            <div className="card-info">
              <div className="card-label">EXPIRES</div>
              <div className="card-value">02 / 31</div>
            </div>
          </div>
          <div className="card-brand">
            <div className="card-title-text">Invest In Baby Girl</div>
            <div className="card-brand-logo">💝</div>
          </div>
        </div>

        {/* Back */}
        <div className="card-face card-back">
          <div className="card-shine" />
          <div className="card-stripe" />
          <div className="card-cvv-section">
            <div className="card-label">CVV</div>
            <div className="cvv-box">💕💕💕</div>
          </div>
          <div className="card-back-text">
            <p>This card grants access to knowledge,</p>
            <p>growth, and becoming the best version of yourself.</p>
            <p className="card-small-text">Valid wherever dreams are accepted 💫</p>
          </div>
          <div className="card-back-footer">
            <span>Tap to flip back</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GiftPage() {
  return (
    <div className="gift-page">
      <div className="gift-hero">
        <h1 className="gift-title fade-in">Your Gift, My Love 💝</h1>
        <p className="gift-subtitle fade-in-delay">
          Since you said yes... here&apos;s your invest in baby girl card 🎉
        </p>
      </div>

      <div className="card-wrapper fade-in-delay-2">
        <CreditCard />
        <p className="tap-hint">✨ Tap the card to flip it ✨</p>
      </div>

      <div className="courses-section">
        <h2 className="courses-title fade-in">
          Pick Any Course You Want 🎁
        </h2>
        <p className="courses-subtitle fade-in-delay">
          Invest in yourself love, here are some random paths to explore 👑 </p>

        {courseCategories.map((category, catIdx) => (
          <div key={catIdx} className="course-category">
            <div className="category-header">
              <span className="category-icon">{category.icon}</span>
              <div>
                <h3 className="category-heading">{category.heading}</h3>
                <p className="category-subtitle">{category.subtitle}</p>
              </div>
            </div>
            <div className="courses-grid">
              {category.courses.map((course, i) => (
                <a
                  key={i}
                  href={course.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="course-card"
                  style={{ animationDelay: `${(catIdx * 4 + i) * 0.08}s` }}
                >
                  <div
                    className="course-platform-badge"
                    style={{ backgroundColor: course.color }}
                  >
                    {course.platform}
                  </div>
                  <div className="course-emoji">{course.emoji}</div>
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="courses-note">
        <p>These are just your husband&apos;s suggestions 😄</p>
        <p>If you find something else that excites you, go for it — the card is yours! 💳✨</p>
      </div>

      <div className="gift-footer">
        <p>Made with all my love, 💕</p>
        <p className="footer-small">Happy Valentine&apos;s Day 2026 🌹</p>
      </div>
    </div>
  );
}
