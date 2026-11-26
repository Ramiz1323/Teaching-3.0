import React from 'react'

const Navbar = () => {
    return (
        <header className='Navbar border-b top-0 sticky w-full border-slate-800 bg-[#0b101d]/90 backdrop-blur-md'>
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                {/* Brand Logo */}
                <a href="#" className='flex items-center text-xl font-extrabold tracking-tight'>
                    <span>X</span>
                    <span>Mentor</span>
                </a>

                {/* Nav Links */}
                <nav className='md:flex items-center gap-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-400'>
                    <a href="" className='transition-colors hover:text-white'>
                        Features
                    </a>
                    <a href="" className='transition-colors hover:text-white'>
                        How it works
                    </a>
                    <a href="" className='transition-colors hover:text-white'>
                        Tech
                    </a>
                </nav>

                {/* Auth Actions */}
                <div className="flex items-center gap-4">
                    <button className='border border-slate-700 rounded-lg bg-[#111827] px-4 py-1.5 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:bg-slate-800'>
                        Sign In
                    </button>
                    <button className='flex items-center gap-1.5 rounded-lg bg-[#38bef8] px-4 py-1.5 text-sm font-semibold text-slate-950 shadow-[0_0_0_20px_rgba(56, 189, 248, 0.05)] transition hover:bg-[#7dd3fc] '>
                        Get Started ➜
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Navbar