import React from 'react'
import { Link } from 'react-router-dom'
import { Calendar, Zap, Users, BarChart } from 'lucide-react'

export default function LandingPage() {
  const features = [
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Schedule posts across multiple platforms with AI-powered optimal timing suggestions.'
    },
    {
      icon: Zap,
      title: 'AI Caption Assistant',
      description: 'Generate engaging captions tailored for each platform using advanced AI technology.'
    },
    {
      icon: Users,
      title: 'Multi-Platform Publishing',
      description: 'Post to Twitter, Facebook, Instagram, and LinkedIn from a single dashboard.'
    },
    {
      icon: BarChart,
      title: 'Analytics & Insights',
      description: 'Track performance and engagement across all your social media accounts.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">
            Schedule social posts everywhere,{' '}
            <span className="text-primary">effortlessly</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            SocialSync AI helps creators and businesses schedule and publish content 
            across multiple social media platforms with the power of artificial intelligence.
          </p>
          <div className="space-x-4">
            <Link
              to="/signup"
              className="btn btn-primary px-8 py-3 text-lg"
            >
              Start Free Trial
            </Link>
            <Link
              to="/login"
              className="btn btn-secondary px-8 py-3 text-lg"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            Everything you need to dominate social media
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary/10 rounded-lg p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            Choose your plan
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="card p-6">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <p className="text-3xl font-bold mb-4">$0<span className="text-lg font-normal">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>1 social account</li>
                <li>10 posts per month</li>
                <li>Basic scheduling</li>
              </ul>
              <Link to="/signup" className="btn btn-secondary w-full">Get Started</Link>
            </div>

            {/* Pro Plan */}
            <div className="card p-6 ring-2 ring-primary">
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <p className="text-3xl font-bold mb-4">$29<span className="text-lg font-normal">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>5 social accounts</li>
                <li>100 posts per month</li>
                <li>AI caption assistant</li>
                <li>Smart scheduling</li>
              </ul>
              <Link to="/signup" className="btn btn-primary w-full">Start Pro Trial</Link>
            </div>

            {/* Business Plan */}
            <div className="card p-6">
              <h3 className="text-2xl font-bold mb-2">Business</h3>
              <p className="text-3xl font-bold mb-4">$79<span className="text-lg font-normal">/month</span></p>
              <ul className="space-y-2 mb-6">
                <li>15 social accounts</li>
                <li>Unlimited posts</li>
                <li>Advanced analytics</li>
                <li>Team features</li>
              </ul>
              <Link to="/signup" className="btn btn-secondary w-full">Get Business</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}