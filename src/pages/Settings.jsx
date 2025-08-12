import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import toast from 'react-hot-toast'
import { Twitter, Facebook, Instagram, Linkedin, Plus, Trash2 } from 'lucide-react'

export default function Settings() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('accounts')

  const socialPlatforms = [
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'text-blue-400' },
    { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'text-blue-600' },
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'text-pink-500' },
    { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: 'text-blue-700' },
  ]

  const handleConnectAccount = (platform) => {
    // Demo implementation
    toast.success(`${platform} account connected successfully!`)
  }

  const handleDisconnectAccount = (platform) => {
    toast.success(`${platform} account disconnected`)
  }

  const tabs = [
    { id: 'accounts', name: 'Social Accounts' },
    { id: 'profile', name: 'Profile' },
    { id: 'notifications', name: 'Notifications' },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and social media connections</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-700 mb-8">
        <nav className="flex space-x-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-300'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Social Accounts Tab */}
      {activeTab === 'accounts' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Connected Accounts</h3>
            <p className="text-gray-400 mb-6">
              Connect your social media accounts to start scheduling posts
            </p>
            
            <div className="space-y-4">
              {socialPlatforms.map(platform => {
                const isConnected = user?.connectedAccounts?.includes(platform.id)
                const Icon = platform.icon
                
                return (
                  <div key={platform.id} className="flex items-center justify-between p-4 border border-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-6 h-6 ${platform.color}`} />
                      <div>
                        <h4 className="text-white font-medium">{platform.name}</h4>
                        <p className="text-sm text-gray-400">
                          {isConnected ? 'Connected' : 'Not connected'}
                        </p>
                      </div>
                    </div>
                    
                    {isConnected ? (
                      <button
                        onClick={() => handleDisconnectAccount(platform.name)}
                        className="flex items-center px-3 py-2 text-red-400 hover:text-red-300 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Disconnect
                      </button>
                    ) : (
                      <button
                        onClick={() => handleConnectAccount(platform.name)}
                        className="flex items-center px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Connect
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Account Limits</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Connected Accounts</span>
                <span className="text-white">{user?.connectedAccounts?.length || 0} / 1</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Posts This Month</span>
                <span className="text-white">5 / 10</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Subscription</span>
                <span className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-sm">
                  {user?.subscriptionTier || 'Free'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Profile Information</h3>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                readOnly
                className="input w-full bg-gray-800"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Company (Optional)
              </label>
              <input
                type="text"
                placeholder="Enter your company name"
                className="input w-full"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </form>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Notification Preferences</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-white font-medium mb-3">Email Notifications</h4>
              <div className="space-y-3">
                {[
                  'Post published successfully',
                  'Post failed to publish',
                  'Weekly summary report',
                  'New feature announcements'
                ].map((notification, index) => (
                  <label key={index} className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded border-gray-600 bg-gray-700" />
                    <span className="text-gray-300">{notification}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-3">Push Notifications</h4>
              <div className="space-y-3">
                {[
                  'Scheduled post reminders',
                  'Account connection issues',
                  'Monthly usage reports'
                ].map((notification, index) => (
                  <label key={index} className="flex items-center space-x-3">
                    <input type="checkbox" className="rounded border-gray-600 bg-gray-700" />
                    <span className="text-gray-300">{notification}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button className="btn btn-primary">Save Preferences</button>
          </div>
        </div>
      )}
    </div>
  )
}