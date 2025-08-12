import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePost } from '../contexts/PostContext'
import { generateCaption } from '../lib/openai'
import toast from 'react-hot-toast'
import { Sparkles, Calendar, Image, Send } from 'lucide-react'

export default function PostComposer() {
  const [content, setContent] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState([])
  const [scheduledTime, setScheduledTime] = useState('')
  const [mediaFiles, setMediaFiles] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [aiPrompt, setAiPrompt] = useState('')
  
  const { createPost, loading } = usePost()
  const navigate = useNavigate()

  const platforms = [
    { id: 'twitter', name: 'Twitter', color: 'bg-blue-500' },
    { id: 'facebook', name: 'Facebook', color: 'bg-blue-600' },
    { id: 'instagram', name: 'Instagram', color: 'bg-pink-500' },
    { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-700' },
  ]

  const handlePlatformToggle = (platformId) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    )
  }

  const handleGenerateCaption = async () => {
    if (!aiPrompt.trim()) {
      toast.error('Please enter a prompt for AI generation')
      return
    }

    if (selectedPlatforms.length === 0) {
      toast.error('Please select at least one platform')
      return
    }

    setIsGenerating(true)
    try {
      // Generate for the first selected platform
      const platform = selectedPlatforms[0]
      const generatedContent = await generateCaption(aiPrompt, platform)
      setContent(generatedContent)
      toast.success('Caption generated successfully!')
    } catch (error) {
      toast.error('Failed to generate caption')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!content.trim()) {
      toast.error('Please enter post content')
      return
    }

    if (selectedPlatforms.length === 0) {
      toast.error('Please select at least one platform')
      return
    }

    if (!scheduledTime) {
      toast.error('Please select a scheduled time')
      return
    }

    const postData = {
      content,
      platforms: selectedPlatforms,
      scheduledTime: new Date(scheduledTime),
      mediaUrls: mediaFiles,
    }

    const { error } = await createPost(postData)
    
    if (error) {
      toast.error('Failed to create post')
    } else {
      toast.success('Post scheduled successfully!')
      navigate('/dashboard')
    }
  }

  const getSuggestedTimes = () => {
    const now = new Date()
    const suggestions = []
    
    // Add suggestions for optimal posting times
    const times = [
      { label: 'In 1 hour', offset: 1 },
      { label: 'Tomorrow 9 AM', offset: 24, hour: 9 },
      { label: 'Tomorrow 2 PM', offset: 24, hour: 14 },
      { label: 'Tomorrow 6 PM', offset: 24, hour: 18 },
    ]

    times.forEach(time => {
      const date = new Date(now)
      if (time.hour !== undefined) {
        date.setDate(date.getDate() + 1)
        date.setHours(time.hour, 0, 0, 0)
      } else {
        date.setHours(date.getHours() + time.offset)
      }
      suggestions.push({
        label: time.label,
        value: date.toISOString().slice(0, 16)
      })
    })

    return suggestions
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create New Post</h1>
        <p className="text-gray-400">Compose and schedule your social media content</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* AI Caption Assistant */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-primary" />
            AI Caption Assistant
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                What would you like to post about?
              </label>
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., Launching a new product, sharing industry insights..."
                className="input w-full"
              />
            </div>
            <button
              type="button"
              onClick={handleGenerateCaption}
              disabled={isGenerating}
              className="btn btn-secondary"
            >
              {isGenerating ? 'Generating...' : 'Generate Caption'}
            </button>
          </div>
        </div>

        {/* Post Content */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Post Content</h3>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind? Share your thoughts..."
            rows={6}
            className="input w-full resize-none"
            required
          />
          <div className="mt-2 text-sm text-gray-400">
            {content.length} characters
          </div>
        </div>

        {/* Platform Selection */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Select Platforms</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => handlePlatformToggle(platform.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedPlatforms.includes(platform.id)
                    ? 'border-primary bg-primary/10'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <div className={`w-8 h-8 ${platform.color} rounded-full mx-auto mb-2`}></div>
                <div className="text-sm font-medium text-white">{platform.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Scheduling */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Calendar className="w-5 h-5 mr-2" />
            Schedule Post
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Select Date & Time
              </label>
              <input
                type="datetime-local"
                value={scheduledTime}
                onChange={(e) => setScheduledTime(e.target.value)}
                min={new Date().toISOString().slice(0, 16)}
                className="input w-full md:w-auto"
                required
              />
            </div>
            
            {/* Quick Schedule Options */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Quick Options
              </label>
              <div className="flex flex-wrap gap-2">
                {getSuggestedTimes().map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setScheduledTime(suggestion.value)}
                    className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors"
                  >
                    {suggestion.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Media Upload */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Image className="w-5 h-5 mr-2" />
            Media (Optional)
          </h3>
          <div className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center">
            <Image className="w-12 h-12 text-gray-500 mx-auto mb-4" />
            <p className="text-gray-400 mb-2">Drag and drop images or videos</p>
            <p className="text-sm text-gray-500">PNG, JPG, MP4 up to 10MB</p>
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              className="hidden"
              onChange={(e) => setMediaFiles(Array.from(e.target.files))}
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="btn btn-secondary px-6 py-3"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary px-6 py-3 flex items-center"
          >
            {loading ? (
              'Scheduling...'
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Schedule Post
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}