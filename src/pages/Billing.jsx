import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Check, Crown, Zap } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Billing() {
  const { user } = useAuth()

  const plans = [
    {
      name: 'Free',
      price: 0,
      interval: 'month',
      features: [
        '1 social account',
        '10 posts per month',
        'Basic scheduling',
        'Email support'
      ],
      current: user?.subscriptionTier === 'free',
      popular: false
    },
    {
      name: 'Pro',
      price: 29,
      interval: 'month',
      features: [
        '5 social accounts',
        '100 posts per month',
        'AI caption assistant',
        'Smart scheduling',
        'Priority support',
        'Analytics dashboard'
      ],
      current: user?.subscriptionTier === 'pro',
      popular: true
    },
    {
      name: 'Business',
      price: 79,
      interval: 'month',
      features: [
        '15 social accounts',
        'Unlimited posts',
        'Advanced analytics',
        'Team collaboration',
        'Custom branding',
        'API access',
        'Dedicated support'
      ],
      current: user?.subscriptionTier === 'business',
      popular: false
    }
  ]

  const handleUpgrade = (planName) => {
    // Demo implementation - would integrate with Stripe
    toast.success(`Upgrading to ${planName} plan...`)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Billing & Subscription</h1>
        <p className="text-gray-400">Manage your subscription and billing information</p>
      </div>

      {/* Current Plan */}
      <div className="card p-6 mb-8">
        <h3 className="text-lg font-semibold text-white mb-4">Current Plan</h3>
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-xl font-bold text-white capitalize">
              {user?.subscriptionTier || 'Free'} Plan
            </h4>
            <p className="text-gray-400">
              {user?.subscriptionTier === 'free' 
                ? 'No billing information required'
                : `Billed monthly • Next payment: ${new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}`
              }
            </p>
          </div>
          {user?.subscriptionTier !== 'free' && (
            <div className="text-right">
              <div className="text-2xl font-bold text-white">
                ${user?.subscriptionTier === 'pro' ? '29' : '79'}
              </div>
              <div className="text-sm text-gray-400">per month</div>
            </div>
          )}
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-6 text-center">
          Choose your plan
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card p-6 relative ${
                plan.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <Crown className="w-4 h-4 mr-1" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400">/{plan.interval}</span>
                </div>
                {plan.current && (
                  <div className="inline-flex items-center px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">
                    <Check className="w-4 h-4 mr-1" />
                    Current Plan
                  </div>
                )}
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-300">
                    <Check className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handleUpgrade(plan.name)}
                disabled={plan.current}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  plan.current
                    ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    : plan.popular
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                }`}
              >
                {plan.current ? 'Current Plan' : `Upgrade to ${plan.name}`}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Usage Stats */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Current Usage</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-300">Connected Accounts</span>
              <span className="text-white font-medium">
                {user?.connectedAccounts?.length || 0} / {user?.subscriptionTier === 'free' ? '1' : user?.subscriptionTier === 'pro' ? '5' : '15'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full" 
                style={{
                  width: `${Math.min(((user?.connectedAccounts?.length || 0) / (user?.subscriptionTier === 'free' ? 1 : user?.subscriptionTier === 'pro' ? 5 : 15)) * 100, 100)}%`
                }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-300">Posts This Month</span>
              <span className="text-white font-medium">
                5 / {user?.subscriptionTier === 'free' ? '10' : user?.subscriptionTier === 'pro' ? '100' : '∞'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full" 
                style={{
                  width: user?.subscriptionTier === 'free' ? '50%' : '5%'
                }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-300">AI Generations</span>
              <span className="text-white font-medium">
                12 / {user?.subscriptionTier === 'free' ? '0' : '∞'}
              </span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{ width: '20%' }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}