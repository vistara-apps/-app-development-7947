import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const PostContext = createContext({})

export const usePost = () => {
  const context = useContext(PostContext)
  if (!context) {
    throw new Error('usePost must be used within a PostProvider')
  }
  return context
}

export const PostProvider = ({ children }) => {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)

  // Demo posts for development
  useEffect(() => {
    if (user) {
      setPosts([
        {
          id: '1',
          content: 'Just launched our new AI-powered social media scheduler! 🚀 #SocialSync #AI #SocialMedia',
          platforms: ['twitter', 'linkedin'],
          scheduledTime: new Date(Date.now() + 86400000), // Tomorrow
          status: 'scheduled',
          mediaUrls: [],
          userId: user.id
        },
        {
          id: '2',
          content: 'The future of content creation is here. AI assistants are changing how we engage with our audience.',
          platforms: ['facebook', 'linkedin'],
          scheduledTime: new Date(Date.now() + 172800000), // Day after tomorrow
          status: 'scheduled',
          mediaUrls: [],
          userId: user.id
        }
      ])
    }
  }, [user])

  const createPost = async (postData) => {
    setLoading(true)
    try {
      const newPost = {
        id: Math.random().toString(36).substr(2, 9),
        ...postData,
        userId: user.id,
        status: 'scheduled',
        createdAt: new Date()
      }
      setPosts(prev => [...prev, newPost])
      return { data: newPost, error: null }
    } catch (error) {
      return { data: null, error }
    } finally {
      setLoading(false)
    }
  }

  const updatePost = async (postId, updates) => {
    try {
      setPosts(prev => prev.map(post => 
        post.id === postId ? { ...post, ...updates } : post
      ))
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const deletePost = async (postId) => {
    try {
      setPosts(prev => prev.filter(post => post.id !== postId))
      return { error: null }
    } catch (error) {
      return { error }
    }
  }

  const value = {
    posts,
    loading,
    createPost,
    updatePost,
    deletePost,
  }

  return (
    <PostContext.Provider value={value}>
      {children}
    </PostContext.Provider>
  )
}