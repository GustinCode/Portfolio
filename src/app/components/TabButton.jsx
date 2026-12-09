import React from 'react'
import { motion } from "framer-motion"

const variants = {
    default: { width: 0 },
    active: { width: "100%" }
}

const TabButton = ({ active, selectTab, children }) => {
    const buttonClasses = active ? "text-white" : "text-zinc-500 hover:text-zinc-300"
    return (
        <button
            type="button"
            onClick={selectTab}
            className="mr-6 pb-1 text-left focus:outline-none"
        >
            <span className={`text-sm font-medium tracking-wide transition-colors ${buttonClasses}`}>
                {children}
            </span>
            <motion.div
                animate={active ? "active" : "default"}
                variants={variants}
                transition={{ duration: 0.2 }}
                className='h-0.5 bg-primary mt-1.5 rounded-full'
            />
        </button>
    )
}

export default TabButton
