"use client";
import React, { useState, useTransition } from 'react'
import Image from 'next/image'
import {
    AcademicCapIcon,
    ArrowTopRightOnSquareIcon,
    CheckBadgeIcon
} from '@heroicons/react/24/outline'
import TabButton from './TabButton';
import SkillIcon from './SkillIcon';
import TabData from "../data/TabData"

const AboutSection = () => {
    const [tab, setTab] = useState("skills");
    const [, startTransition] = useTransition();

    const handleTabChange = (id) => {
        startTransition(() => {
            setTab(id)
        });
    }

    const tabItem = TabData.find(item => item.id === tab) || TabData[0];

    const renderTabContent = () => {
        if (tab === "skills") {
            return (
                <ul className='grid grid-cols-2 sm:grid-cols-3 gap-2.5'>
                    {tabItem.content.map((item, index) => {
                        const skillName = typeof item === "string" ? item : item.name;
                        const skillIcon = typeof item === "string" ? item : item.icon;
                        return (
                            <li
                                key={skillName || index}
                                className='flex items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/50 hover:bg-zinc-900 hover:border-white/20 px-3 py-2.5 text-sm text-zinc-200 transition-colors'
                            >
                                <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-950/90'>
                                    <SkillIcon icon={skillIcon} name={skillName} />
                                </span>
                                <span className='truncate font-medium'>
                                    {skillName}
                                </span>
                            </li>
                        );
                    })}
                </ul>
            );
        }

        if (tab === "education") {
            return (
                <ol className='relative border-l border-white/10 ml-3 space-y-3.5'>
                    {tabItem.content.map((item, index) => {
                        const isString = typeof item === "string";
                        const title = isString ? item : (item.title || item.name);
                        const institution = isString ? null : item.institution;
                        const badge = isString ? null : (item.badge || item.period);

                        return (
                            <li key={title || index} className='relative pl-6'>
                                <span className='absolute -left-3 top-3.5 flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-zinc-950 text-primary'>
                                    <AcademicCapIcon className='h-3.5 w-3.5' />
                                </span>
                                <div className='rounded-xl border border-white/10 bg-zinc-900/50 hover:bg-zinc-900/80 hover:border-white/20 px-4 py-3 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2'>
                                    <div>
                                        <h3 className='text-sm sm:text-base font-medium text-zinc-100 leading-snug'>
                                            {title}
                                        </h3>
                                        {institution && (
                                            <p className='text-xs text-zinc-400 mt-0.5'>
                                                {institution}
                                            </p>
                                        )}
                                    </div>
                                    {badge && (
                                        <span className='self-start sm:self-center shrink-0 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary'>
                                            {badge}
                                        </span>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ol>
            );
        }

        return (
            <ul className='grid grid-cols-1 sm:grid-cols-2 gap-2.5'>
                {tabItem.content.map((item, index) => {
                    const isString = typeof item === "string";
                    const title = isString ? item : (item.title || item.name);
                    const issuer = isString ? null : item.issuer;
                    const category = isString ? null : item.category;
                    const url = isString ? null : item.url;

                    const cardInner = (
                        <>
                            <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-950/90 text-primary mt-0.5'>
                                <CheckBadgeIcon className='h-4 w-4' />
                            </span>
                            <div className='min-w-0 flex-1'>
                                <div className='flex items-start justify-between gap-2'>
                                    <h3 className='text-sm font-medium text-zinc-100 leading-snug'>
                                        {title}
                                    </h3>
                                    {url && (
                                        <ArrowTopRightOnSquareIcon className='h-3.5 w-3.5 shrink-0 text-zinc-500 group-hover:text-primary transition-colors mt-0.5' />
                                    )}
                                </div>
                                {(issuer || category) && (
                                    <div className='flex flex-wrap items-center gap-1.5 mt-1.5 text-xs text-zinc-400'>
                                        {issuer && <span>{issuer}</span>}
                                        {issuer && category && <span className='text-zinc-600'>•</span>}
                                        {category && (
                                            <span className='text-primary/90 font-medium'>
                                                {category}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    );

                    return (
                        <li key={title || index}>
                            {url ? (
                                <a
                                    href={url}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='group h-full flex items-start gap-3 rounded-xl border border-white/10 bg-zinc-900/50 hover:bg-zinc-900 hover:border-white/25 px-3.5 py-3 transition-colors'
                                >
                                    {cardInner}
                                </a>
                            ) : (
                                <div className='h-full flex items-start gap-3 rounded-xl border border-white/10 bg-zinc-900/50 hover:bg-zinc-900/80 hover:border-white/20 px-3.5 py-3 transition-colors'>
                                    {cardInner}
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
        );
    };

    return (
        <section id='about' className='text-white'>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                <div className="lg:col-span-5 flex justify-center lg:justify-start order-2 lg:order-1 lg:sticky lg:top-28">
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-900/50 p-2 shadow-xl max-w-sm w-full">
                        <Image
                            className='rounded-xl w-full h-auto object-cover'
                            src="/images/gustphoto.jpg"
                            alt='Gustavo Henrique portrait'
                            width={420}
                            height={420}
                        />
                    </div>
                </div>

                <div className='lg:col-span-7 text-left flex flex-col justify-center order-1 lg:order-2'>
                    <span className='text-xs font-semibold uppercase tracking-widest text-primary mb-2'>
                        About Me
                    </span>
                    <h2 className='text-3xl sm:text-4xl font-bold text-white tracking-tight mb-4'>
                        Engineering clean interfaces, reliable APIs & intelligent workflows
                    </h2>
                    <p className='text-zinc-400 text-base leading-relaxed mb-3'>
                        I am a Software Engineering student and Full-Stack Developer focused on building modern web applications, offline-first mobile apps, and AI-powered automation pipelines.
                    </p>
                    <p className='text-zinc-400 text-base leading-relaxed'>
                        Experienced across React, Next.js, TypeScript, Node.js/Express, Python, Flutter, multi-agent AI orchestration, SQL/NoSQL databases, and Docker — quick to adapt, collaborative, and focused on shipping maintainable solutions.
                    </p>

                    <div className="flex flex-row border-b border-white/10 mt-8">
                        {TabData.map((section) => (
                            <TabButton
                                key={section.id}
                                selectTab={() => handleTabChange(section.id)}
                                active={tab === section.id}
                            >
                                {section.title}
                            </TabButton>
                        ))}
                    </div>

                    <div className='mt-6 min-h-[12rem]'>
                        {renderTabContent()}
                    </div>
                </div>
            </div>
        </section>
    )
};

export default AboutSection
