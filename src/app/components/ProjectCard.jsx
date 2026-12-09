import React from 'react'
import Image from 'next/image'
import { ArrowTopRightOnSquareIcon, CodeBracketIcon, EyeIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'

const ProjectCard = ({ imgUrl, title, description, stack = [], gitUrl, previewUrl }) => {
    const isPrivateRepo = !gitUrl || gitUrl === "#";
    const hasPreview = Boolean(previewUrl && previewUrl !== "#");
    const isExternalImage = typeof imgUrl === "string" && /^https?:\/\//i.test(imgUrl);

    return (
        <article className='h-full flex flex-col rounded-2xl border border-white/10 bg-zinc-900/40 hover:border-white/25 transition-all duration-300 overflow-hidden group'>
            <div className='h-48 sm:h-56 relative overflow-hidden bg-zinc-950 border-b border-white/10'>
                <Image
                    src={imgUrl || "/images/projects/template_project_image.jpeg"}
                    alt={`${title} preview`}
                    fill
                    unoptimized={isExternalImage}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className='object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                />

                {isPrivateRepo && (
                    <span className='absolute top-3 right-3 z-10 flex items-center gap-1 rounded-full bg-black/80 border border-white/15 px-2.5 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md'>
                        <LockClosedIcon className='h-3 w-3 text-primary' />
                        Private Repo
                    </span>
                )}

                <div className="overlay items-center justify-center gap-3 absolute inset-0 bg-black/70 opacity-0 hidden sm:flex group-hover:opacity-100 transition-opacity duration-300 z-10">
                    {!isPrivateRepo && (
                        <Link
                            href={gitUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View source code of ${title}`}
                            className='h-11 w-11 flex items-center justify-center rounded-full border border-white/25 bg-zinc-900/90 text-zinc-200 hover:border-white hover:text-white transition-colors'
                        >
                            <CodeBracketIcon className='h-5 w-5' />
                        </Link>
                    )}
                    {hasPreview && (
                        <Link
                            href={previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live preview of ${title}`}
                            className='h-11 w-11 flex items-center justify-center rounded-full border border-white/25 bg-zinc-900/90 text-zinc-200 hover:border-white hover:text-white transition-colors'
                        >
                            <EyeIcon className='h-5 w-5' />
                        </Link>
                    )}
                    {isPrivateRepo && !hasPreview && (
                        <span className='rounded-full border border-white/20 bg-zinc-900/90 px-3.5 py-1.5 text-xs font-medium text-zinc-200'>
                            Private Case Study
                        </span>
                    )}
                </div>
            </div>

            <div className='p-6 flex-1 flex flex-col justify-between'>
                <div>
                    <h3 className='text-lg font-semibold text-white tracking-tight mb-2'>
                        {title}
                    </h3>
                    <p className='text-zinc-400 text-sm leading-relaxed'>
                        {description}
                    </p>
                </div>

                <div className='mt-5 space-y-4'>
                    {Array.isArray(stack) && stack.length > 0 && (
                        <div className='flex flex-wrap gap-1.5'>
                            {stack.map((tech) => (
                                <span
                                    key={tech}
                                    className='rounded-md bg-zinc-950/80 border border-white/10 px-2.5 py-0.5 text-xs text-zinc-300'
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    )}

                    <div className='flex items-center gap-4 pt-3 border-t border-white/10 text-xs font-medium'>
                        {!isPrivateRepo ? (
                            <Link
                                href={gitUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className='inline-flex items-center gap-1.5 text-zinc-300 hover:text-primary transition-colors'
                            >
                                <CodeBracketIcon className='h-4 w-4' />
                                Source Code
                            </Link>
                        ) : (
                            <span className='inline-flex items-center gap-1.5 text-zinc-500'>
                                <LockClosedIcon className='h-3.5 w-3.5' />
                                Proprietary Code
                            </span>
                        )}

                        {hasPreview && (
                            <Link
                                href={previewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className='inline-flex items-center gap-1.5 text-primary hover:text-white transition-colors ml-auto'
                            >
                                Live Demo
                                <ArrowTopRightOnSquareIcon className='h-3.5 w-3.5' />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </article>
    )
}

export default ProjectCard
