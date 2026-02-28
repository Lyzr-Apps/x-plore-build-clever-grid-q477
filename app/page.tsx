'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import HeroSection from './sections/HeroSection'
import VibeMatchSection from './sections/VibeMatchSection'
import IcebreakerSection from './sections/IcebreakerSection'
import FeaturesSection from './sections/FeaturesSection'

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center" style={{ background: '#0a0a0f', color: '#fff' }}>
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-gray-400 mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const AGENTS = [
  {
    id: '69a366dabaa6e1c48dc21f92',
    name: 'X-plore Matchmaker',
    purpose: 'Analyzes your vibe, personality, and energy to find ideal match types',
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/10',
    borderColor: 'border-pink-500/20',
  },
  {
    id: '69a366dabaa6e1c48dc21f94',
    name: 'X-plore Icebreaker',
    purpose: 'Generates creative conversation starters and connection games',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    borderColor: 'border-cyan-500/20',
  },
]

export default function Page() {
  return (
    <ErrorBoundary>
      <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 50%, #0a0a0f 100%)', color: '#ffffff' }}>
        {/* Sticky top nav */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="text-xl font-black bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              X-plore
            </button>
            <div className="flex items-center gap-6">
              <button onClick={() => document.getElementById('vibe-match')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block">
                Vibe Match
              </button>
              <button onClick={() => document.getElementById('icebreaker')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block">
                Icebreaker
              </button>
              <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block">
                Features
              </button>
            </div>
          </div>
        </nav>

        {/* Sections */}
        <HeroSection />

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <VibeMatchSection />

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <IcebreakerSection />

        {/* Divider */}
        <div className="max-w-5xl mx-auto px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <FeaturesSection />

        {/* Agent Status Footer */}
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Powered By</h3>
              <div className="space-y-3">
                {AGENTS.map((agent) => (
                  <div key={agent.id} className={`flex items-center gap-3 p-3 rounded-xl ${agent.bgColor} border ${agent.borderColor}`}>
                    <div className={`w-2 h-2 rounded-full ${agent.color === 'text-pink-400' ? 'bg-pink-400' : 'bg-cyan-400'}`} />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${agent.color}`}>{agent.name}</p>
                      <p className="text-xs text-gray-400 truncate">{agent.purpose}</p>
                    </div>
                    <Badge className="bg-white/5 border-white/10 text-gray-400 text-[10px]">Ready</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-white/5">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-xl font-black bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
              X-plore
            </p>
            <p className="text-gray-500 text-sm">
              Where Expression Meets Connection
            </p>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  )
}
