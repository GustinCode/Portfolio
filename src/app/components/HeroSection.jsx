"use client"
import React from 'react'
import Image from 'next/image'
import { TypeAnimation } from 'react-type-animation';
import { motion } from "framer-motion"
import { ArrowDownTrayIcon, ArrowRightIcon } from '@heroicons/react/24/outline'

const HeroSection = () => {
    return (
        <section className='pt-4 sm:pt-8'>
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
                <div className="lg:col-span-7 text-center lg:text-left">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/70 px-3.5 py-1.5 text-xs font-medium text-zinc-300 mb-6">
                        <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        Available for software & AI opportunities
                    </div>

                    <h1 className="text-white mb-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                        <span className='text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-primary'>
                            Gustavo Henrique
                        </span>
                        <span className="block text-2xl sm:text-3xl lg:text-4xl font-medium text-zinc-400 mt-2 min-h-[2.5rem]">
                            <TypeAnimation
                                sequence={[
                                    'Full-Stack Developer',
                                    2800,
                                    'AI & Automation Developer',
                                    2800,
                                    'Mobile & Web Builder',
                                    2400
                                ]}
                                wrapper="span"
                                speed={40}
                                repeat={Infinity}
                            />
                        </span>
                    </h1>

                    <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                        Christian software developer focused on building clean web products, scalable backends, and practical multi-agent AI automations.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                        <a
                            href="#contact"
                            className='inline-flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto rounded-full bg-white text-zinc-950 font-medium text-sm hover:bg-zinc-200 transition-colors'
                        >
                            Get in Touch
                            <ArrowRightIcon className="h-4 w-4" />
                        </a>

                        <a
                            href="/curriculum/CV.GustavoHenrique.pdf"
                            download="CV_Gustavo_Henrique.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className='inline-flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto rounded-full border border-white/15 bg-zinc-900/70 text-zinc-100 font-medium text-sm hover:bg-zinc-800/90 hover:border-primary/50 transition-all'
                        >
                            <ArrowDownTrayIcon className="h-4 w-4 text-primary" />
                            Download CV
                        </a>
                    </div>
                </div>

                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-zinc-950 flex items-center justify-center shadow-2xl">
                        <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_70%)] pointer-events-none" />
                        <Image
                            src="/images/reversed-logo.svg"
                            alt="Gustavo Henrique emblem"
                            width={180}
                            height={180}
                            priority
                            className="relative z-10 w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 object-contain opacity-95"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    )
}

export default HeroSection
