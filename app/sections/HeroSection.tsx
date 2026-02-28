'use client'

import React from 'react'
import { FiHeart, FiZap, FiStar, FiCompass, FiArrowRight } from 'react-icons/fi'

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gradient-to-br from-pink-500/30 to-purple-600/20 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-gradient-to-br from-blue-500/25 to-cyan-400/15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-gradient-to-br from-orange-500/20 to-pink-500/15 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating icons */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[15%] left-[10%] text-pink-500/30 animate-bounce" style={{ animationDuration: '3s' }}>
          <FiHeart size={28} />
        </div>
        <div className="absolute top-[20%] right-[15%] text-purple-500/30 animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.5s' }}>
          <FiStar size={24} />
        </div>
        <div className="absolute bottom-[25%] left-[20%] text-cyan-400/30 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '1s' }}>
          <FiZap size={22} />
        </div>
        <div className="absolute bottom-[30%] right-[10%] text-orange-400/30 animate-bounce" style={{ animationDuration: '2.8s', animationDelay: '1.5s' }}>
          <FiCompass size={26} />
        </div>
        <div className="absolute top-[40%] left-[5%] text-pink-400/20 animate-bounce" style={{ animationDuration: '4s', animationDelay: '0.8s' }}>
          <FiHeart size={18} />
        </div>
        <div className="absolute top-[10%] left-[50%] text-blue-400/25 animate-bounce" style={{ animationDuration: '3.2s', animationDelay: '2s' }}>
          <FiStar size={20} />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-7xl md:text-9xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              X-plore
            </span>
          </h1>
          <div className="h-1 w-32 mx-auto mt-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 rounded-full" />
        </div>

        {/* Tagline */}
        <p className="text-2xl md:text-4xl font-bold text-white mb-4">
          Where Expression Meets Connection
        </p>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Forget boring swipes and generic profiles. X-plore matches you based on your
          energy, vibe, and personality. Because real connections start with real expression.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollTo('vibe-match')}
            className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/25 flex items-center justify-center gap-3"
          >
            <FiCompass size={22} />
            Discover Your Vibe
            <FiArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollTo('icebreaker')}
            className="group px-8 py-4 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-purple-500/15 flex items-center justify-center gap-3"
          >
            <FiZap size={22} />
            Break The Ice
            <FiArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Stats/trust */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 text-gray-500">
          <div className="flex items-center gap-2">
            <FiHeart className="text-pink-500" size={16} />
            <span className="text-sm">Expression-First Matching</span>
          </div>
          <div className="flex items-center gap-2">
            <FiZap className="text-purple-500" size={16} />
            <span className="text-sm">AI-Powered Vibes</span>
          </div>
          <div className="flex items-center gap-2">
            <FiStar className="text-cyan-400" size={16} />
            <span className="text-sm">Zero Pay Walls</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-1">
          <div className="w-1.5 h-3 bg-white/40 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
