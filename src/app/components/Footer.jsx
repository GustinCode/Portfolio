import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className='border-t border-white/10 bg-[#08080a]'>
            <div className="container mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link href="/" className='flex items-center gap-2.5 opacity-85 hover:opacity-100 transition-opacity'>
                    <Image
                        src="/images/reversed-logo.svg"
                        alt="Gustavo Henrique logo"
                        height={32}
                        width={32}
                    />
                    <span className='text-sm font-medium text-zinc-300'>
                        Gustavo Henrique
                    </span>
                </Link>
                <p className='text-xs text-zinc-500'>
                    © {currentYear} Gustavo Henrique. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

export default Footer
