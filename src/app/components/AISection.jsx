"use client"
import React, { useState, useRef } from 'react'
import ProjectCard from './ProjectCard'
import aiProjectData from "../data/aiProjectData.json"
import ProjectTag from './ProjectTag'
import { motion, useInView } from "framer-motion"

const AISection = () => {
    const [tag, setTag] = useState("All");
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    // Automatically hides section if a user cloning the repo leaves aiProjectData.json empty
    if (!Array.isArray(aiProjectData) || aiProjectData.length === 0) {
        return null;
    }

    const availableTags = [
        "All",
        ...new Set(
            aiProjectData
                .flatMap((project) => project.tag || [])
                .filter((item) => item && item !== "All")
        )
    ];

    const handleTagChange = (newTag) => {
        setTag(newTag);
    }

    const filteredProjects = aiProjectData.filter((project) =>
        tag === "All" ? true : (project.tag || []).includes(tag)
    );

    const cardVariants = {
        initial: { y: 24, opacity: 0 },
        animate: { y: 0, opacity: 1 }
    }

    return (
        <section id='ai' className='pt-12 border-t border-white/10'>
            <div className='text-center mb-8'>
                <span className='text-xs font-semibold uppercase tracking-widest text-primary block mb-2'>
                    Artificial Intelligence & Automation
                </span>
                <h2 className='text-3xl sm:text-4xl font-bold text-white tracking-tight'>
                    AI
                </h2>
                <p className='text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto mt-2.5'>
                    Autonomous multi-agent orchestrators, deterministic media pipelines, and natural language systems built for real-world workflows.
                </p>
            </div>

            {availableTags.length > 1 && (
                <div className='flex flex-row flex-wrap justify-center items-center gap-2 pb-8'>
                    {availableTags.map((tagName) => (
                        <ProjectTag
                            key={tagName}
                            onClick={handleTagChange}
                            name={tagName}
                            isSelected={tag === tagName}
                        />
                    ))}
                </div>
            )}

            <ul ref={ref} className='grid md:grid-cols-2 gap-6 lg:gap-8'>
                {filteredProjects.map((project, index) => (
                    <motion.li
                        key={project.id ?? index}
                        variants={cardVariants}
                        initial="initial"
                        animate={isInView ? "animate" : "initial"}
                        transition={{ duration: 0.35, delay: index * 0.1 }}
                    >
                        <ProjectCard
                            title={project.title}
                            description={project.description}
                            imgUrl={project.image}
                            stack={project.stack}
                            gitUrl={project.github}
                            previewUrl={project.preview}
                        />
                    </motion.li>
                ))}
            </ul>
        </section>
    )
}

export default AISection
