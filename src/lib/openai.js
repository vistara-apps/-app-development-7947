import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateCaption(prompt, platform) {
  try {
    const platformInstructions = {
      twitter: "Keep it under 280 characters. Use relevant hashtags and make it engaging for Twitter's fast-paced audience.",
      facebook: "Write a more detailed post that encourages engagement. Can be longer and more conversational.",
      instagram: "Create an engaging caption with relevant hashtags. Should be visual-focused and inspiring.",
      linkedin: "Write a professional post that provides value. Should be business-focused and educational."
    }

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are a social media expert. Create engaging captions for ${platform}. ${platformInstructions[platform] || 'Create an engaging and relevant post.'}`
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 200,
      temperature: 0.7,
    })

    return completion.choices[0].message.content
  } catch (error) {
    console.error('Error generating caption:', error)
    return "Unable to generate caption at this time. Please try again."
  }
}

export { openai }