import React from 'react'

const ProjectTag = ({ name, onClick, isSelected }) => {
    const buttonStyles = isSelected
        ? "border-primary/60 bg-primary/10 text-primary"
        : "border-white/10 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-white/25"

    return (
        <button
            type="button"
            className={`${buttonStyles} rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer`}
            onClick={() => onClick(name)}
        >
            {name}
        </button>
    )
}

export default ProjectTag
