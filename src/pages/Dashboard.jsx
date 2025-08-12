import React from 'react'
import { Link } from 'react-router-dom'
import { usePost } from '../contexts/PostContext'
import { useAuth } from '../contexts/AuthContext'
import { PenTool, Calendar, BarChart, Users } from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const { posts } = usePost()
  const { user } = useAuth()

  const recentPosts = posts.slice(0, 5)
  const scheduledCount = posts.filter(post => post.status === 'scheduled').length
  const publishedCount = posts.filter(post => post.status === 'published').length

  const stats = [
    { label: 'Scheduled Posts', value: scheduledCount, icon: Calendar },
    { label: 'Published Posts', value: publishedCount, icon: BarChart },
    { label: 'Connected Accounts', value: user?.connectedAccounts?.length || 0, icon: Users },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Welcome back!
        </h1>
        <p className="text-gray-400">
          Here's what's happening with your social media presence.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Link
          to="/compose"
          className="card p-6 hover:bg-gray-700 transition-colors group"
        >
          <PenTool className="w-8 h-8 text-primary mb-3" />
          <h3 className="text-lg font-semibold text-white mb-1">Create Post</h3>
          <p className="text-sm text-gray-400">Compose and schedule new content</p>
        </Link>

        {stats.map((stat, index) => (
          <div key={index} className="card p-6">
            <stat.icon className="w-8 h-8 text-primary mb-3" />
            <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Posts */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">Recent Posts</h2>
          <Link
            to="/calendar"
            className="text-primary hover:underline text-sm"
          >
            View all posts
          </Link>
        </div>

        {recentPosts.length === 0 ? (
          <div className="text-center py-8">
            <PenTool className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-400 mb-2">No posts yet</h3>
            <p className="text-gray-500 mb-4">Start by creating your first social media post</p>
            <Link to="/compose" className="btn btn-primary">
              Create Your First Post
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <div key={post.id} className="border border-gray-700 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-white line-clamp-2">{post.content}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    post.status === 'scheduled' 
                      ? 'bg-blue-500/10 text-blue-400'
                      : post.status === 'published'
                      ? 'bg-green-500/10 text-green-400'
                      : 'bg-red-500/10 text-red-400'
                  }`}>
                    {post.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center space-x-2">
                    <span>Platforms:</span>
                    <div className="flex space-x-1">
                      {post.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="px-2 py-1 bg-gray-700 rounded text-xs"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span>
                    {post.status === 'scheduled' ? 'Scheduled for' : 'Published'} {format(new Date(post.scheduledTime), 'MMM d, h:mm a')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}