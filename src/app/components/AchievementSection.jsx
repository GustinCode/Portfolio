"use client"
import React from 'react'
import achievementList from "../data/achievementList";
import dynamic from "next/dynamic";

const AnimatedNumbers = dynamic(() => import("react-animated-numbers"), { ssr: false })

const AchievementSection = () => {
    return (
        <section aria-label="Key metrics">
            <div className="rounded-2xl border border-white/10 bg-zinc-900/40 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {achievementList.map((achievement, index) => (
                    <div key={index} className='flex flex-col items-center justify-center py-6 px-6'>
                        <div className='text-white text-3xl sm:text-4xl font-bold tracking-tight flex items-center'>
                            {achievement.prefix}
                            <AnimatedNumbers
                                useThousandsSeparator
                                animateToNumber={parseInt(achievement.value, 10)}
                                locale="en-US"
                                className="text-white text-3xl sm:text-4xl font-bold"
                                transitions={(index) => ({
                                    type: "spring",
                                    mass: 1,
                                    damping: 100,
                                    stiffness: 140 * (index + 1)
                                })}
                            />
                            {achievement.postfix}
                        </div>
                        <p className='text-zinc-400 text-xs uppercase tracking-widest mt-1.5 font-medium'>
                            {achievement.metric}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default AchievementSection
