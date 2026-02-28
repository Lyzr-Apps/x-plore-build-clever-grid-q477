'use client'

import React from 'react'
import { FiHeart, FiStar, FiZap, FiMessageCircle, FiCompass } from 'react-icons/fi'
import { RiGameLine } from 'react-icons/ri'
import { HiOutlineFire } from 'react-icons/hi'
import { Card, CardContent } from '@/components/ui/card'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
  gradient: string
  iconColor: string
}

const features: Feature[] = [
  {
    icon: <FiHeart size={28} />,
    title: 'Expression First',
    description: 'Your personality leads, not just your photos. Show the world who you really are through vibes, energy, and authentic expression.',
    gradient: 'from-pink-500/15 to-rose-500/5',
    iconColor: 'text-pink-400',
  },
  {
    icon: <FiStar size={28} />,
    title: 'No Pay Walls',
    description: 'Fun is not locked behind a subscription. Every feature, every vibe check, every icebreaker -- completely free, always.',
    gradient: 'from-yellow-500/15 to-amber-500/5',
    iconColor: 'text-yellow-400',
  },
  {
    icon: <FiZap size={28} />,
    title: 'AI-Powered Vibes',
    description: 'Smart matching based on energy and personality, not just shallow algorithms. We understand the nuances that make connections spark.',
    gradient: 'from-purple-500/15 to-indigo-500/5',
    iconColor: 'text-purple-400',
  },
  {
    icon: <FiMessageCircle size={28} />,
    title: 'Kill The Hey',
    description: 'Never start with a boring message again. Our icebreaker engine crafts bold, creative openers that actually get responses.',
    gradient: 'from-cyan-500/15 to-blue-500/5',
    iconColor: 'text-cyan-400',
  },
  {
    icon: <RiGameLine size={28} />,
    title: 'Connection Games',
    description: 'Play your way to real connections. Fun challenges and prompts that break down walls and build genuine rapport.',
    gradient: 'from-green-500/15 to-emerald-500/5',
    iconColor: 'text-green-400',
  },
  {
    icon: <HiOutlineFire size={28} />,
    title: 'Date Sparks',
    description: 'Creative date ideas tailored to your energy and match type. From adventurous outings to cozy night-ins, never run out of inspiration.',
    gradient: 'from-orange-500/15 to-red-500/5',
    iconColor: 'text-orange-400',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FiCompass className="text-purple-400" size={28} />
            <h2 className="text-4xl md:text-5xl font-black">
              <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                Why X-plore?
              </span>
            </h2>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We built the anti-boring dating platform. Every feature is designed to help you
            express yourself and make connections that actually matter.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className={`bg-gradient-to-br ${feature.gradient} backdrop-blur-xl border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl group`}
            >
              <CardContent className="p-8 space-y-4">
                <div className={`${feature.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
