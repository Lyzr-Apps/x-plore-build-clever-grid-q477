'use client'

import React, { useState } from 'react'
import { FiZap, FiStar, FiCopy, FiShuffle, FiMessageCircle, FiSend } from 'react-icons/fi'
import { HiOutlineSparkles, HiOutlineLightningBolt } from 'react-icons/hi'
import { RiGameLine, RiMagicLine } from 'react-icons/ri'
import { callAIAgent } from '@/lib/aiAgent'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const AGENT_ID = '69a366dabaa6e1c48dc21f94'

interface Icebreaker {
  message: string
  tone: string
  best_for: string
  boldness_level: number
}

interface ConnectionChallenge {
  name: string
  rules: string
  fun_factor: number
  time_needed: string
}

interface VibeCheck {
  question: string
  what_it_reveals: string
  depth_level: string
}

interface WouldYouRather {
  option_a: string
  option_b: string
  what_it_says: string
}

interface ExpressionPrompt {
  prompt: string
  type: string
  creativity_level: number
}

interface IcebreakerResponse {
  icebreakers?: Icebreaker[]
  connection_challenge?: ConnectionChallenge
  vibe_check?: VibeCheck
  would_you_rather?: WouldYouRather
  expression_prompt?: ExpressionPrompt
}

const CONTEXT_TAGS = [
  'First Message', 'Matched on Dating App', 'Crush at Work',
  'Friend of a Friend', 'Met at a Party', 'DM Slide', 'Reconnecting'
]

function BoldnessMeter({ level }: { level: number }) {
  return (
    <div className="flex gap-1 items-center">
      {Array.from({ length: 5 }, (_, i) => (
        <div
          key={i}
          className={`h-2 rounded-full transition-all ${i < level ? 'w-5 bg-gradient-to-r from-pink-500 to-purple-500' : 'w-3 bg-white/10'}`}
        />
      ))}
    </div>
  )
}

function StarRating({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }, (_, i) => (
        <FiStar
          key={i}
          size={14}
          className={i < count ? 'text-yellow-400 fill-current' : 'text-gray-600'}
        />
      ))}
    </div>
  )
}

export default function IcebreakerSection() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<IcebreakerResponse | null>(null)
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null)

  const addTag = (tag: string) => {
    setInput(prev => {
      if (prev.includes(tag)) return prev
      return prev ? `${prev}, ${tag}` : tag
    })
  }

  const handleGenerate = async () => {
    if (!input.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await callAIAgent(input, AGENT_ID)
      if (res.success) {
        const data = res?.response?.result as IcebreakerResponse
        setResult(data ?? null)
      } else {
        setError('Something went wrong. Try again!')
      }
    } catch {
      setError('Connection error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIdx(idx)
    setTimeout(() => setCopiedIdx(null), 2000)
  }

  const handleShuffle = () => {
    setResult(null)
    handleGenerate()
  }

  return (
    <section id="icebreaker" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FiZap className="text-cyan-400" size={28} />
            <h2 className="text-4xl md:text-5xl font-black">
              <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Break The Ice
              </span>
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Never send &quot;hey&quot; again. Get bold, creative, and uniquely-you icebreakers
            powered by AI that actually understands conversation dynamics.
          </p>
        </div>

        {/* Input Area */}
        <div className="mb-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Who are you trying to connect with? Tell us about them, the situation, or what vibe you're going for..."
              rows={4}
              className="w-full bg-transparent text-white placeholder-gray-500 text-lg resize-none outline-none border-none"
            />
            {/* Quick Context Tags */}
            <div className="flex flex-wrap gap-2 mt-4 mb-4">
              {CONTEXT_TAGS.map((tag) => (
                <button
                  key={tag}
                  onClick={() => addTag(tag)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${input.includes(tag) ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white' : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-white/20'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
            {/* Submit */}
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="w-full py-4 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-500/25 disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <FiShuffle className="animate-spin" size={20} />
                  Crafting icebreakers...
                </>
              ) : (
                <>
                  <HiOutlineLightningBolt size={22} />
                  Generate Icebreakers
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
            {/* Icebreaker Messages */}
            {Array.isArray(result?.icebreakers) && result.icebreakers.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <FiMessageCircle className="text-cyan-400" size={22} />
                  Your Icebreakers
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {result.icebreakers.map((ib, idx) => (
                    <Card key={idx} className="bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all duration-300">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <p className="text-white text-xl font-medium leading-relaxed mb-4">
                              &ldquo;{ib?.message ?? ''}&rdquo;
                            </p>
                            <div className="flex flex-wrap items-center gap-3">
                              <Badge className="bg-cyan-500/15 border-cyan-500/30 text-cyan-300">
                                {ib?.tone ?? 'Unknown'}
                              </Badge>
                              <Badge className="bg-purple-500/15 border-purple-500/30 text-purple-300">
                                <FiSend size={10} className="mr-1" /> {ib?.best_for ?? 'Anyone'}
                              </Badge>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-400">Boldness</span>
                                <BoldnessMeter level={ib?.boldness_level ?? 0} />
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleCopy(ib?.message ?? '', idx)}
                            className="flex-shrink-0 p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
                            title="Copy to clipboard"
                          >
                            {copiedIdx === idx ? (
                              <span className="text-xs text-green-400 font-medium px-1">Copied!</span>
                            ) : (
                              <FiCopy size={18} />
                            )}
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Connection Challenge + Vibe Check */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Connection Challenge */}
              {result?.connection_challenge && (
                <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 backdrop-blur-xl border-white/10">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <RiGameLine className="text-purple-400" size={22} />
                      <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Connection Challenge</span>
                    </div>
                    <h4 className="text-xl font-bold text-white">{result.connection_challenge?.name ?? ''}</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{result.connection_challenge?.rules ?? ''}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-gray-400 mr-1">Fun Factor</span>
                        <StarRating count={result.connection_challenge?.fun_factor ?? 0} />
                      </div>
                      <Badge className="bg-purple-500/15 border-purple-500/30 text-purple-300">
                        {result.connection_challenge?.time_needed ?? 'N/A'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Vibe Check */}
              {result?.vibe_check && (
                <Card className="bg-gradient-to-br from-cyan-500/10 to-blue-500/5 backdrop-blur-xl border-white/10">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <HiOutlineSparkles className="text-cyan-400" size={22} />
                      <span className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">Vibe Check</span>
                    </div>
                    <p className="text-white text-lg font-medium leading-relaxed">
                      &ldquo;{result.vibe_check?.question ?? ''}&rdquo;
                    </p>
                    <p className="text-gray-400 text-sm">{result.vibe_check?.what_it_reveals ?? ''}</p>
                    <Badge className="bg-cyan-500/15 border-cyan-500/30 text-cyan-300">
                      Depth: {result.vibe_check?.depth_level ?? 'N/A'}
                    </Badge>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Would You Rather */}
            {result?.would_you_rather && (
              <div>
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <RiMagicLine className="text-orange-400" size={22} />
                  Would You Rather
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-gradient-to-br from-pink-500/10 to-rose-500/5 backdrop-blur-xl border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <span className="text-xs text-pink-400 font-bold uppercase tracking-widest">Option A</span>
                      <p className="text-white text-lg font-medium mt-3">{result.would_you_rather?.option_a ?? ''}</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-gradient-to-br from-blue-500/10 to-indigo-500/5 backdrop-blur-xl border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:scale-[1.02] cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <span className="text-xs text-blue-400 font-bold uppercase tracking-widest">Option B</span>
                      <p className="text-white text-lg font-medium mt-3">{result.would_you_rather?.option_b ?? ''}</p>
                    </CardContent>
                  </Card>
                </div>
                <p className="text-center text-gray-400 text-sm mt-3 italic">{result.would_you_rather?.what_it_says ?? ''}</p>
              </div>
            )}

            {/* Expression Prompt */}
            {result?.expression_prompt && (
              <Card className="bg-gradient-to-br from-orange-500/10 to-yellow-500/5 backdrop-blur-xl border-white/10">
                <CardContent className="p-6 space-y-3">
                  <div className="flex items-center gap-2 mb-2">
                    <RiMagicLine className="text-orange-400" size={20} />
                    <span className="text-sm font-semibold text-orange-400 uppercase tracking-wider">Expression Prompt</span>
                  </div>
                  <p className="text-white text-lg font-medium leading-relaxed">{result.expression_prompt?.prompt ?? ''}</p>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-orange-500/15 border-orange-500/30 text-orange-300">
                      {result.expression_prompt?.type ?? 'Creative'}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-gray-400 mr-1">Creativity</span>
                      <StarRating count={result.expression_prompt?.creativity_level ?? 0} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Shuffle */}
            <div className="text-center">
              <button
                onClick={handleShuffle}
                disabled={loading}
                className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-gray-300 font-medium hover:bg-white/10 transition-all duration-300 flex items-center gap-2 mx-auto disabled:opacity-50"
              >
                <FiShuffle size={16} />
                Shuffle - Generate New Icebreakers
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
