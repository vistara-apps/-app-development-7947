import React, { useState } from 'react'
import { usePost } from '../contexts/PostContext'
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isSameMonth } from 'date-fns'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const { posts } = usePost()

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const getPostsForDay = (day) => {
    return posts.filter(post => isSameDay(new Date(post.scheduledTime), day))
  }

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate)
    newDate.setMonth(newDate.getMonth() + direction)
    setCurrentDate(newDate)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-white">Content Calendar</h1>
        <Link to="/compose" className="btn btn-primary flex items-center">
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </Link>
      </div>

      {/* Calendar Header */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigateMonth(-1)}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-xl font-semibold text-white">
            {format(currentDate, 'MMMM yyyy')}
          </h2>
          <button
            onClick={() => navigateMonth(1)}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Day Headers */}
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="p-3 text-center text-sm font-medium text-gray-400">
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {days.map(day => {
            const dayPosts = getPostsForDay(day)
            const isToday = isSameDay(day, new Date())
            const isCurrentMonth = isSameMonth(day, currentDate)

            return (
              <div
                key={day.toISOString()}
                className={`min-h-[120px] p-2 border border-gray-700 ${
                  isCurrentMonth ? 'bg-surface' : 'bg-gray-800'
                } ${isToday ? 'ring-2 ring-primary' : ''}`}
              >
                <div className={`text-sm font-medium mb-2 ${
                  isCurrentMonth ? 'text-white' : 'text-gray-500'
                } ${isToday ? 'text-primary' : ''}`}>
                  {format(day, 'd')}
                </div>
                
                <div className="space-y-1">
                  {dayPosts.slice(0, 3).map(post => (
                    <div
                      key={post.id}
                      className="text-xs p-1 rounded bg-primary/20 text-primary truncate"
                      title={post.content}
                    >
                      {post.content.substring(0, 30)}...
                    </div>
                  ))}
                  {dayPosts.length > 3 && (
                    <div className="text-xs text-gray-400">
                      +{dayPosts.length - 3} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Upcoming Posts */}
      <div className="mt-8 card p-6">
        <h3 className="text-xl font-semibold text-white mb-6">Upcoming Posts</h3>
        <div className="space-y-4">
          {posts
            .filter(post => new Date(post.scheduledTime) > new Date())
            .sort((a, b) => new Date(a.scheduledTime) - new Date(b.scheduledTime))
            .slice(0, 5)
            .map(post => (
              <div key={post.id} className="flex items-start justify-between p-4 border border-gray-700 rounded-lg">
                <div className="flex-1">
                  <p className="text-white mb-2">{post.content}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span>{format(new Date(post.scheduledTime), 'MMM d, h:mm a')}</span>
                    <div className="flex space-x-1">
                      {post.platforms.map(platform => (
                        <span key={platform} className="px-2 py-1 bg-gray-700 rounded text-xs">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs">
                  {post.status}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}