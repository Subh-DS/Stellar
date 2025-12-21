"use client";

import { useState } from "react";
import Link from "next/link";

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "How do I create an account?",
          a: "Click the 'Get Started' button on the homepage and connect your Stellar wallet (Freighter). Once connected, you can choose to register as a Client or Freelancer."
        },
        {
          q: "What wallet do I need?",
          a: "We support Freighter wallet, which is a browser extension for Stellar. You can download it from freighter.app. Make sure to fund your wallet with some XLM for transaction fees."
        },
        {
          q: "Is there a minimum deposit?",
          a: "The minimum job budget is $1 USDC. However, we recommend posting jobs with at least $10 to attract quality freelancers."
        }
      ]
    },
    {
      category: "Payments & Escrow",
      questions: [
        {
          q: "How does escrow work?",
          a: "When a client posts a job, the payment is locked in a smart contract. The funds are released to the freelancer only after the client approves the completed work. This protects both parties."
        },
        {
          q: "What are the platform fees?",
          a: "We charge a 5% platform fee on completed jobs. This is significantly lower than traditional freelance platforms which charge 20-30%. The fee is deducted from the payment when work is approved."
        },
        {
          q: "How fast are payments?",
          a: "Payments on Stellar are nearly instant! Once work is approved, the freelancer receives their USDC within seconds. No more waiting days for bank transfers."
        },
        {
          q: "What currency is used?",
          a: "We use USDC (a stablecoin pegged to the US Dollar) for all transactions. This ensures price stability and makes it easy to understand your earnings."
        }
      ]
    },
    {
      category: "For Clients",
      questions: [
        {
          q: "How do I post a job?",
          a: "From your Client Dashboard, click 'Post Job'. Fill in the job title, description, budget (in USDC), and deadline. The budget will be locked in escrow when you submit."
        },
        {
          q: "Can I cancel a job?",
          a: "Jobs can be cancelled before a freelancer accepts them. Once accepted, you'll need to work with the freelancer to resolve any issues."
        },
        {
          q: "How do I approve work?",
          a: "When a freelancer submits their work, you'll see a 'Pending Review' status on your dashboard. Review the deliverables and click 'Approve & Pay' to release the funds."
        }
      ]
    },
    {
      category: "For Freelancers",
      questions: [
        {
          q: "How do I find jobs?",
          a: "Browse the Job Marketplace to see all available jobs. You can filter by budget, deadline, and category. Click on any job to see details and accept it."
        },
        {
          q: "How do I submit work?",
          a: "From your Freelancer Dashboard, find the active job and click 'Submit Work'. Describe what you've completed and include any relevant deliverables or links."
        },
        {
          q: "How do I get paid?",
          a: "Once the client approves your work, payment is automatically sent to your wallet. You can then cash out or use the USDC for other transactions."
        },
        {
          q: "How do reviews work?",
          a: "After job completion, clients can leave a rating (1-5 stars) and review. Good reviews help you attract more clients and appear higher on the leaderboard."
        }
      ]
    },
    {
      category: "Disputes & Support",
      questions: [
        {
          q: "What if there's a dispute?",
          a: "If there's a disagreement about the work, try to communicate with the other party first. If you can't resolve it, contact our support team for mediation."
        },
        {
          q: "What happens if the deadline passes?",
          a: "If a freelancer doesn't submit work by the deadline, the client can request a refund. Extended deadlines can be negotiated between parties."
        },
        {
          q: "How do I contact support?",
          a: "You can reach our support team at support@stellarescrow.com or use the feedback form below. We typically respond within 24 hours."
        }
      ]
    }
  ];

  const guides = [
    {
      title: "Getting Started Guide",
      description: "Learn how to set up your wallet and start using the platform",
      icon: "🚀",
      link: "#"
    },
    {
      title: "Client Tutorial",
      description: "Step-by-step guide for posting jobs and managing projects",
      icon: "👔",
      link: "#"
    },
    {
      title: "Freelancer Tutorial",
      description: "How to find work, submit deliverables, and get paid",
      icon: "💼",
      link: "#"
    },
    {
      title: "Understanding Escrow",
      description: "Deep dive into how our smart contract escrow works",
      icon: "🔒",
      link: "#"
    },
    {
      title: "Wallet Setup",
      description: "Complete guide to setting up Freighter wallet",
      icon: "🔐",
      link: "#"
    },
    {
      title: "Best Practices",
      description: "Tips for success on the platform",
      icon: "⭐",
      link: "#"
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
           q.a.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gradient-radial bg-grid">
      {/* Header */}
      <div className="bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center text-3xl mx-auto mb-6">
            ❓
          </div>
          <h1 className="text-4xl font-bold mb-4">Help Center</h1>
          <p className="text-xl text-white/80 mb-8">
            Find answers to common questions and learn how to use the platform
          </p>
          
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search for help..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 focus:ring-2 focus:ring-blue-300 outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        
        {/* Quick Guides */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Guides</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {guides.map((guide, i) => (
              <a
                key={guide.title}
                href={guide.link}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-lg transition-all group animate-slideUp"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                  {guide.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {guide.title}
                </h3>
                <p className="text-sm text-gray-600">{guide.description}</p>
              </a>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          
          {filteredFaqs.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <span className="text-4xl block mb-4">🔍</span>
              <p className="text-gray-500">No results found for "{searchTerm}"</p>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredFaqs.map((category) => (
                <div key={category.category}>
                  <h3 className="text-lg font-bold text-gray-700 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    {category.category}
                  </h3>
                  <div className="space-y-3">
                    {category.questions.map((faq, i) => {
                      const faqId = `${category.category}-${i}`;
                      const isExpanded = expandedFaq === faqId;
                      return (
                        <div
                          key={faqId}
                          className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
                        >
                          <button
                            onClick={() => setExpandedFaq(isExpanded ? null : faqId)}
                            className="w-full p-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                          >
                            <span className="font-medium text-gray-900">{faq.q}</span>
                            <svg
                              className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </button>
                          {isExpanded && (
                            <div className="px-5 pb-5 pt-0">
                              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Contact Support */}
        <section className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Still Need Help?</h2>
              <p className="text-gray-600 mb-6">
                Can't find what you're looking for? Our support team is here to help.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    📧
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email Support</p>
                    <p className="text-sm text-gray-500">support@stellarescrow.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    💬
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Response Time</p>
                    <p className="text-sm text-gray-500">Usually within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                    placeholder="What can we help you with?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none resize-none"
                    rows={4}
                    placeholder="Describe your issue..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-violet-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Quick Links</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Dashboard", href: "/client/dashboard", icon: "📊" },
              { label: "Browse Jobs", href: "/jobs", icon: "💼" },
              { label: "Leaderboard", href: "/leaderboard", icon: "🏆" },
              { label: "Analytics", href: "/analytics", icon: "📈" },
              { label: "Profile", href: "/profile", icon: "👤" },
              { label: "About", href: "/about", icon: "ℹ️" }
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-lg border border-gray-200 text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-all"
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
