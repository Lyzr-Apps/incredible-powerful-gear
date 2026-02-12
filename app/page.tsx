'use client'

import { useState } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { FaHandSparkles, FaHeart, FaSpinner, FaStar } from 'react-icons/fa'

// Theme variables for Rose Garden
const THEME_VARS = {
  '--background': '350 30% 98%',
  '--foreground': '350 30% 10%',
  '--card': '350 30% 96%',
  '--card-foreground': '350 30% 10%',
  '--popover': '350 30% 94%',
  '--popover-foreground': '350 30% 10%',
  '--primary': '346 77% 50%',
  '--primary-foreground': '350 30% 98%',
  '--secondary': '350 25% 92%',
  '--secondary-foreground': '350 30% 15%',
  '--accent': '330 65% 45%',
  '--accent-foreground': '350 30% 98%',
  '--destructive': '0 84% 60%',
  '--destructive-foreground': '0 0% 98%',
  '--muted': '350 20% 90%',
  '--muted-foreground': '350 20% 45%',
  '--border': '350 25% 88%',
  '--input': '350 20% 80%',
  '--ring': '346 77% 50%',
} as React.CSSProperties

// TypeScript interface for agent response
interface GreetingAgentResponse {
  greeting: string
  timestamp: string
}

const GREETING_AGENT_ID = '698d927df5a7bcee1650d8df'

export default function Home() {
  const [name, setName] = useState('')
  const [greetingData, setGreetingData] = useState<GreetingAgentResponse | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [useSampleData, setUseSampleData] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  // Sample data for demonstration
  const sampleGreeting: GreetingAgentResponse = {
    greeting: "Hello Sarah! 🌹 It's wonderful to meet you! May your day be filled with joy, laughter, and beautiful moments. You bring such light to the world!",
    timestamp: new Date().toISOString()
  }

  const handleGetGreeting = async () => {
    // Validate input
    if (!name.trim() && !useSampleData) {
      setError('Please enter your name')
      return
    }

    setError('')
    setIsLoading(true)
    setActiveAgentId(GREETING_AGENT_ID)

    try {
      if (useSampleData) {
        // Simulate delay for sample data
        await new Promise(resolve => setTimeout(resolve, 800))
        setGreetingData(sampleGreeting)
      } else {
        const message = `Generate a warm, personalized greeting for ${name.trim()}`
        const result = await callAIAgent(message, GREETING_AGENT_ID)

        if (result.success && result.response?.result) {
          const agentData = result.response.result as GreetingAgentResponse
          setGreetingData({
            greeting: agentData?.greeting ?? 'Hello! Welcome!',
            timestamp: agentData?.timestamp ?? new Date().toISOString()
          })
        } else {
          setError('Failed to generate greeting. Please try again.')
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.')
      console.error('Error calling greeting agent:', err)
    } finally {
      setIsLoading(false)
      setActiveAgentId(null)
    }
  }

  const handleToggleSampleData = () => {
    setUseSampleData(!useSampleData)
    if (!useSampleData) {
      // Turning ON - populate with sample data
      setName('Sarah')
      setGreetingData(sampleGreeting)
      setError('')
    } else {
      // Turning OFF - clear everything
      setName('')
      setGreetingData(null)
      setError('')
    }
  }

  const formatTimestamp = (timestamp: string) => {
    try {
      const date = new Date(timestamp)
      return date.toLocaleString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      })
    } catch {
      return timestamp
    }
  }

  return (
    <div style={THEME_VARS} className="min-h-screen bg-gradient-to-br from-[hsl(350,35%,97%)] via-[hsl(340,30%,95%)] to-[hsl(330,25%,96%)]">
      {/* Header */}
      <header className="bg-card/60 backdrop-blur-md border-b border-border/50 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FaHandSparkles className="w-7 h-7 text-primary" />
            <h1 className="text-2xl font-serif font-bold text-foreground tracking-tight">Hello There!</h1>
          </div>
          <div className="flex items-center gap-3">
            <Label htmlFor="sample-toggle" className="text-sm font-medium text-foreground cursor-pointer">
              Sample Data
            </Label>
            <button
              id="sample-toggle"
              onClick={handleToggleSampleData}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                useSampleData ? 'bg-primary' : 'bg-input'
              }`}
              role="switch"
              aria-checked={useSampleData}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  useSampleData ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12 max-w-3xl">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4 tracking-tight">
            Welcome to Your Personal Greeting Generator
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed" style={{ lineHeight: '1.55' }}>
            Experience warm, personalized greetings crafted just for you. Enter your name and let our AI create a special welcome message.
          </p>
        </div>

        {/* Input Card with Glass Effect */}
        <Card className="mb-8 bg-card/75 backdrop-blur-2xl border border-white/20 shadow-xl" style={{ borderRadius: '0.875rem' }}>
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-serif font-semibold text-card-foreground">What's your name?</CardTitle>
            <CardDescription className="text-muted-foreground">
              Tell us your name and we'll create a personalized greeting for you
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name-input" className="text-sm font-medium text-foreground">
                Your Name
              </Label>
              <Input
                id="name-input"
                type="text"
                placeholder="Enter your name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !isLoading) {
                    handleGetGreeting()
                  }
                }}
                disabled={isLoading}
                className="w-full text-base bg-background/50 border-input focus:ring-ring"
                style={{ borderRadius: '0.875rem' }}
              />
              {error && (
                <p className="text-sm text-destructive font-medium">{error}</p>
              )}
            </div>

            <Button
              onClick={handleGetGreeting}
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base py-6 transition-all duration-300 hover:shadow-lg shadow-primary/25"
              style={{ borderRadius: '0.875rem' }}
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <FaSpinner className="w-4 h-4 animate-spin" />
                  Generating Greeting...
                </span>
              ) : (
                'Get Greeting'
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Response Display */}
        {!greetingData && !isLoading && (
          <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-muted/50 mb-6">
              <FaHeart className="w-10 h-10 text-muted-foreground/40" />
            </div>
            <p className="text-muted-foreground text-lg">
              Enter your name above to receive your personalized greeting
            </p>
          </div>
        )}

        {greetingData && (
          <Card
            className="bg-card/75 backdrop-blur-2xl border border-white/20 shadow-xl animate-in fade-in duration-700"
            style={{ borderRadius: '0.875rem' }}
          >
            <CardContent className="pt-8 pb-8 text-center space-y-6">
              {/* Decorative Stars */}
              <div className="flex items-center justify-center gap-3 mb-4">
                <FaStar className="w-5 h-5 text-accent" />
                <FaHeart className="w-6 h-6 text-primary" />
                <FaStar className="w-5 h-5 text-accent" />
              </div>

              {/* Greeting Text */}
              <div className="max-w-2xl mx-auto">
                <p className="text-2xl font-serif font-semibold text-foreground leading-relaxed tracking-tight" style={{ lineHeight: '1.55', letterSpacing: '-0.01em' }}>
                  {greetingData.greeting}
                </p>
              </div>

              {/* Timestamp */}
              <div className="pt-4">
                <Badge variant="secondary" className="text-sm px-4 py-1.5 bg-secondary/60 text-secondary-foreground font-medium">
                  {formatTimestamp(greetingData.timestamp)}
                </Badge>
              </div>

              {/* Decorative Bottom Accent */}
              <div className="flex items-center justify-center gap-2 pt-4">
                <div className="h-px w-12 bg-border"></div>
                <FaHandSparkles className="w-4 h-4 text-primary" />
                <div className="h-px w-12 bg-border"></div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Agent Info Section */}
        <Card className="mt-12 bg-card/60 backdrop-blur-md border border-border/50" style={{ borderRadius: '0.875rem' }}>
          <CardContent className="pt-6 pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${activeAgentId === GREETING_AGENT_ID ? 'bg-primary animate-pulse' : 'bg-muted'}`}></div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Greeting Agent</p>
                  <p className="text-xs text-muted-foreground">Generates warm, personalized greetings</p>
                </div>
              </div>
              {activeAgentId === GREETING_AGENT_ID && (
                <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/30">
                  Active
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
