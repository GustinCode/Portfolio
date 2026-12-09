import React from 'react'
import NavLink from './NavLink'

const MenuOverlay = ({ links, onClose }) => {
    return (
        <ul className='flex flex-col py-4 px-6 space-y-2 border-t border-white/10 bg-[#08080a]/95 backdrop-blur-md md:hidden'>
            {links.map((link, index) => (
                <li key={index}>
                    <NavLink href={link.path} title={link.title} onClick={onClose} />
                </li>
            ))}
        </ul>
    )
}

export default MenuOverlay
