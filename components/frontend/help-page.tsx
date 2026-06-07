'use client'

import { useState } from 'react'
import { 
    Search, 
    MessageCircle, 
    Mail, 
    Phone, 
    MessageSquare 
} from 'lucide-react'

interface Article {
  id: number
  title: string
  description: string
  category: string
}

interface FAQ {
  id: number
  question: string
  answer: string
}

const articles: Article[] = [
  {
    id: 1,
    title: 'Getting Started with Our Platform',
    description: 'Learn the basics of how to set up your account and begin using our services.',
    category: 'Getting Started',
  },
  {
    id: 2,
    title: 'How to Reset Your Password',
    description: 'Step-by-step guide to reset your account password securely.',
    category: 'Account',
  },
  {
    id: 3,
    title: 'Troubleshooting Connection Issues',
    description: 'Solutions for common connection problems you may encounter.',
    category: 'Technical',
  },
  {
    id: 4,
    title: 'Managing Your Subscription',
    description: 'Learn how to upgrade, downgrade, or cancel your subscription plan.',
    category: 'Billing',
  },
  {
    id: 5,
    title: 'Data Privacy & Security',
    description: 'Understanding how we protect your data and your privacy rights.',
    category: 'Security',
  },
  {
    id: 6,
    title: 'Integrating Third-Party Tools',
    description: 'Guide to connecting external applications and services.',
    category: 'Integration',
  },
]

const faqs: FAQ[] = [
  {
    id: 1,
    question: 'What is SchoolPro?',
    answer:
      'SchoolPro is an online school management software that allows you to manage admissions, student information, scheduling and grading functionalities anytime and anywhere.',
  },
  {
    id: 2,
    question: 'How will SchoolPro support my unique educational system?',
    answer:
      'SchoolPro is able to support different kinds of educational systems. Grading criteria, class levels, timetable and reports cards are all customizable within minutes. We will demonstrate it to you during your 30-day trial period.',
  },
  {
    id: 3,
    question: 'What kind of software programs do I require to run SchoolPro?',
    answer:
      'All you need is a Web browser that can support HTML5 such as Google Chrome, Mozilla Firefox and Internet Explorer (IE 9 and above).',
  },
  {
    id: 4,
    question: 'Can I install SchoolPro on my own servers?',
    answer:
      'We currently only provide an online version of our software. In this way, we\'re able to guarantee availability of our servers, provide support to all users, as well as provide continuous upgrades in an efficient manner.',
  },
  {
    id: 5,
    question: 'How do I integrate my school\'s data with SchoolPro?',
    answer:
      'SchoolPro provides a step-by-step flow that will help you import your current data. Your files need to be in Microsoft Excel (.xls) format.',
  },
  {
    id: 6,
    question: 'Do you offer support to clients?',
    answer:
      'Our technical support can assist you with any technical problems you may face. Support is provided throughout the week by email (support@SchoolPro.com), by phone as well as live chat anytime during weekdays. This is absolutely free of charge.',
  },
  {
    id: 7,
    question: 'Does SchoolPro offer training services?',
    answer:
      'It is our hope that our interface is intuitive and easy to follow from the start. But if you encounter problems, you have access to our live chat support personnel who are always happy to assist you. We\'re also in the process of providing online videos that will walk you through some of our more involved processes. All in all, you will not need to pay for expensive training.',
  },
  {
    id: 8,
    question: 'Does SchoolPro offer custom software development?',
    answer:
      'Our philosophy and approach to a shared platform across many schools means that we cannot provide custom development for any specific school. However, we do provide upgrades and enhancements based on demand. So let us know what you need, and if there\'s a demand for it, we\'ll see if it\'s something that we can include in a future release, and at no additional charge.',
  },
  {
    id: 9,
    question: 'How much does SchoolPro cost?',
    answer:
      'We offer three paid plans. The Gaia Plan at only 99 cents/student/month, the Apollo Plan at only $1.49/student/month and finally the ultimate service with the Athena plan at $2.99/student/month. For more details go to the Pricing page. All prices are in US Dollars.',
  },
  {
    id: 10,
    question: 'Are there any hidden fees I should know about?',
    answer:
      'The only fee is the subscription fee. Everything is included with that price, including access to online training materials and support.',
  },
  {
    id: 11,
    question: 'Will I be bound to any long-term contracts?',
    answer:
      'No. We charge on a monthly basis, and you may terminate the account with a one month notice.',
  },
  {
    id: 12,
    question: 'How do you ensure continuous availability of the SchoolPro internet application?',
    answer:
      'We ensure that you have 99% uptime. To deliver this level of reliability, we host our applications on world-class data centers. These are the same data centers that carry traffic for international telcos.',
  },
  {
    id: 13,
    question: 'How does SchoolPro ensure my school\'s data is safe from loss?',
    answer:
      'Your school\'s data is important. At midnight every day, we backup your school\'s important data to a different physical location. This is fully automatic and you don\'t have to do anything to activate this service.',
  },
  {
    id: 14,
    question: 'What payment methods are accepted?',
    answer:
      'We provide our clients with several online credit card payment methods which include Visa, Master Card and American Express. We accept currency in US dollars and our payment gateway is powered by Stripe.',
  },
  {
    id: 15,
    question: 'This is an internet application. Is it safe for me to transmit my information via the Web?',
    answer:
      'Your data is treated as importantly as online banks treat financial information, which is why we use the same Secure Sockets Layer (SSL) technology when transmitting information between your computer and our servers.',
  },
]


export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaqId, setExpandedFaqId] = useState<number | null>(null)

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main className="min-h-screen bg-background py-8">     
      {/* Articles Section */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-2 sm:px-6 lg:px-8">
          <div className="mb-4">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Help Articles</h2>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-border bg-card py-3 pl-10 pr-4 text-foreground 
                placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Articles Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <div
                key={article.id}
                className="group cursor-pointer rounded-lg border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-md"
              >
                <div className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {article.category}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-card-foreground group-hover:text-primary">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground">{article.description}</p>
              </div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <p className="text-muted-foreground">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-2">
      <div className="mt-12 rounded-lg bg-primary/5 p-6 text-center sm:p-8">
        <div className="mx-auto max-w-4xl px-2 sm:px-6 lg:px-8">
          <div className="mb-2 text-center">
            <div className="mb-2 inline-block rounded-full bg-primary/10 px-4 py-2">
              <p className="text-sm font-semibold text-primary">FREQUENTLY ASKED QUESTIONS</p>
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              You ask? <span className="italic">We answer</span>
            </h2>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="rounded-lg border border-border bg-card transition-all"
              >
                <button
                  onClick={() =>
                    setExpandedFaqId(expandedFaqId === faq.id ? null : faq.id)
                  }
                  className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-muted"
                >
                  <h3 className="font-semibold text-card-foreground">{faq.question}</h3>
                  <span
                    className={`text-2xl text-muted-foreground transition-transform ${
                      expandedFaqId === faq.id ? 'rotate-45' : ''
                    }`}
                  >
                    +
                  </span>
                </button>

                {expandedFaqId === faq.id && (
                  <div className="border-t border-border px-6 py-4">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
            <p className="py-2 text-muted-foreground">Need further support?</p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-2 font-semibold text-primary-foreground hover:opacity-90"
            >
              Contact us →
            </a>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-2">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground">Get in Touch</h2>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid gap-3 md:grid-cols-4">
            {/* Email Card */}
            <div className="group rounded-lg border border-border bg-card p-10 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <Mail className="size-6 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">Email Support</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Send us an email and we&apos;ll respond within 24 hours
              </p>
              <a
                href="mailto:support@example.com"
                className="inline-flex items-center text-primary hover:underline"
              >
                support@example.com
              </a>
            </div>

            {/* Chat Card */}
            <div className="group rounded-lg border border-border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <MessageCircle className="size-6 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">Live Chat</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Chat with our support team in real-time during business hours
              </p>
              <button className="inline-flex items-center text-primary hover:underline cursor-pointer">
                Start Chat →
              </button>
            </div>

            {/* WhatsApp Card */}
            <div className="group rounded-lg border border-border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <MessageSquare className="size-6 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">WhatsApp</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Message us on WhatsApp for quick support and assistance
              </p>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-primary hover:underline"
              >
                Message us →
              </a>
            </div>

            {/* Phone Card */}
            <div className="group rounded-lg border border-border bg-card p-8 text-center transition-all hover:border-primary hover:shadow-lg">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-primary/10 p-4">
                  <Phone className="size-6 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-xl font-semibold text-card-foreground">Phone Support</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                Call us Monday-Friday, 9 AM - 6 PM EST
              </p>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center text-primary hover:underline"
              >
                +1 (234) 567-890
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
