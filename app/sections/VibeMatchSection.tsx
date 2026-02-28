'use client'

import React, { useState } from 'react'
import { FiCompass, FiRefreshCw, FiStar, FiZap, FiTarget } from 'react-icons/fi'
import { HiOutlineSparkles, HiOutlineFire } from 'react-icons/hi'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const AGENT_ID = '69a366dabaa6e1c48dc21f92'

interface VibeProfile {
  title: string
  emoji_aura: string
  description: string
  energy_level: string
  spirit_animal: string
}

interface MatchType {
  name: string
  compatibility: number
  why: string
  spark_factor: string
}

interface DiscoveryPrompt {
  question: string
  category: string
  fun_factor: number
}

interface DateSpark {
  idea: string
  vibe: string
  adventure_level: string
  best_for: string
}

interface ExpressionEnergy {
  score: number
  label: string
  boost_tip: string
}

interface MatchmakerResponse {
  vibe_profile?: VibeProfile
  match_types?: MatchType[]
  discovery_prompt?: DiscoveryPrompt
  date_spark?: DateSpark
  expression_energy?: ExpressionEnergy
}

const VIBE_TAGS = [
  'Night Owl', 'Adventure Seeker', 'Foodie', 'Creative Soul', 'Gym Rat',
  'Bookworm', 'Music Lover', 'Travel Junkie', 'Gamer', 'Hopeless Romantic'
]

function StarRating({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <FiStar
          key={i}
          size={14}
          className={i < count ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}
        />
      ))}
    </div>
  )
}

function EnergyCircle({ score }: { score: number }) {
  const radius = 50
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 10) * circumference
  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke="url(#energyGrad)" strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} className="transition-all duration-1000" />
        <defs>
          <linearGradient id="energyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-black text-white">{score}</span>
        <span className="text-xs text-gray-400">/10</span>
      </div>
    </div>
  )
}

export default function VibeMatchSection() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<MatchmakerResponse | null>(null)

  const addTag = (tag: string) => {
    setInput(prev => {
      if (prev.includes(tag)) return prev
      return prev ? `${prev}, ${tag}` : tag
    })
  }

  const handleDiscover = async () => {
    if (!input.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await callAIAgent(input, AGENT_ID)
      if (res.success) {
        const data = res?.response?.result as MatchmakerResponse
        setResult(data ?? null)
      } else {
        setError('Something went wrong analyzing your vibe. Try again!')
      }
    } catch {
      setError('Connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = () => {
    setResult(null)
    setInput('')
  }

  return (
    <section id="vibe-match" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FiCompass className="text-pink-500" size={28} />
            <h2 className="text-4xl md:text-5xl font-black">
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
                Discover Your Vibe
              </span>
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tell us who you are -- your energy, interests, and what makes you tick.
            Our AI will map your personality and find your ideal match types.
          </p>
        </div>

        {/* Input Area */}
        <div className="mb-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell us about your vibe... What are you into? What's your energy like? What makes you come alive?"
              rows={4}
              className="w-full bg-transparent text-white placeholder-gray-500 text-lg resize-none outline-none border-none"
            />
            {/* Quick Vibe Tags */}
            <div className="flex flex-wrap gap-2 mt-4 mb-4">
              {VIBE_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => addTag(tag)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${input.includes(tag) ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white' : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-white/20'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {/* Submit button */}
            <button
              onClick={handleDiscover}
              disabled={loading || !input.trim()}
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-pink-500/25 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <FiRefreshCw className="animate-spin" size={20} />
                  Analyzing your vibe...
                </>
              ) : (
                <>
                  <HiOutlineSparkles size={22} />
                  Discover My Vibe
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="text-center text-red-400 bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mb-8">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* Vibe Profile */}
            {result?.vibe_profile && (
              <Card className="bg-white/5 backdrop-blur-xl border-white/10 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-purple-600/10 pointer-events-none" />
                <CardHeader className="relative">
                  <div className="flex items-center gap-3">
                    <HiOutlineSparkles className="text-pink-400" size={24} />
                    <CardTitle className="text-white text-2xl font-black">Your Vibe Profile</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="relative space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="text-5xl">{result.vibe_profile?.emoji_aura ?? ''}</div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1">{result.vibe_profile?.title ?? 'Your Vibe'}</h3>
                      <p className="text-gray-300 leading-relaxed">{result.vibe_profile?.description ?? ''}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4">
                    <Badge className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-pink-500/30 text-pink-300 px-4 py-1.5">
                      <FiZap size={14} className="mr-1" /> Energy: {result.vibe_profile?.energy_level ?? 'N/A'}
                    </Badge>
                    <Badge className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-cyan-300 px-4 py-1.5">
                      <FiTarget size={14} className="mr-1" /> Spirit Animal: {result.vibe_profile?.spirit_animal ?? 'N/A'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Match Types */}
            {Array.isArray(result?.match_types) && result.match_types.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <HiOutlineFire className="text-orange-400" size={22} />
                  Your Match Types
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {result.match_types.map((match, idx) => (
                    <Card key={idx} className="bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02]">
                      <CardContent className="p-6 space-y-4">
                        <h4 className="text-lg font-bold text-white">{match?.name ?? 'Match'}</h4>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">Compatibility</span>
                            <span className="text-pink-400 font-bold">{match?.compatibility ?? 0}%</span>
                          </div>
                          <Progress value={match?.compatibility ?? 0} className="h-2 bg-white/5" />
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">{match?.why ?? ''}</p>
                        <Badge className="bg-orange-500/15 border-orange-500/30 text-orange-300">
                          <FiZap size={12} className="mr-1" /> {match?.spark_factor ?? 'N/A'}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Discovery Prompt + Date Spark */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Discovery Prompt */}
              {result?.discovery_prompt && (
                <Card className="bg-gradient-to-br from-blue-500/10 to-cyan-500/5 backdrop-blur-xl border-white/10">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <FiCompass className="text-cyan-400" size={20} />
                      <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Discovery Prompt</span>
                    </div>
                    <p className="text-white text-lg font-medium leading-relaxed">
                      &ldquo;{result.discovery_prompt?.question ?? ''}&rdquo;
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-cyan-500/15 border-cyan-500/30 text-cyan-300">
                        {result.discovery_prompt?.category ?? 'General'}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400 mr-1">Fun Factor</span>
                        <StarRating count={result.discovery_prompt?.fun_factor ?? 0} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Date Spark */}
              {result?.date_spark && (
                <Card className="bg-gradient-to-br from-orange-500/10 to-pink-500/5 backdrop-blur-xl border-white/10">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <HiOutlineFire className="text-orange-400" size={20} />
                      <span className="text-sm font-semibold text-orange-400 uppercase tracking-wider">Date Spark</span>
                    </div>
                    <p className="text-white text-lg font-medium leading-relaxed">{result.date_spark?.idea ?? ''}</p>
                    <div className="flex flex-wrap gap-2">
                      <Badge className="bg-pink-500/15 border-pink-500/30 text-pink-300">
                        Vibe: {result.date_spark?.vibe ?? 'N/A'}
                      </Badge>
                      <Badge className="bg-orange-500/15 border-orange-500/30 text-orange-300">
                        Adventure: {result.date_spark?.adventure_level ?? 'N/A'}
                      </Badge>
                      <Badge className="bg-purple-500/15 border-purple-500/30 text-purple-300">
                        Best For: {result.date_spark?.best_for ?? 'N/A'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Expression Energy */}
            {result?.expression_energy && (
              <Card className="bg-white/5 backdrop-blur-xl border-white/10">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-shrink-0">
                      <EnergyCircle score={result.expression_energy?.score ?? 0} />
                      <p className="text-center mt-2 text-sm font-bold text-purple-400">{result.expression_energy?.label ?? ''}</p>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h4 className="text-lg font-bold text-white mb-2">Expression Energy</h4>
                      <p className="text-gray-300 leading-relaxed">{result.expression_energy?.boost_tip ?? ''}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Refresh */}
            <div className="text-center">
              <button
                onClick={handleRefresh}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-gray-300 font-medium hover:bg-white/10 transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                <FiRefreshCw size={16} />
                Try a Different Vibe
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
