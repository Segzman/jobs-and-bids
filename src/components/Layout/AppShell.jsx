import { useState, useEffect } from 'react'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'

export function AppShell({ children, activeView, onNavigate, isPro }) {
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768)
        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => window.removeEventListener('resize', checkMobile)
    }, [])

    return (
        <div className="flex flex-col h-[100dvh] w-full bg-slate-50 overflow-hidden font-sans text-slate-900">
            {isMobile && <TopBar activeTab={activeView} onTabChange={onNavigate} />}

            <main className="flex-1 relative overflow-hidden w-full md:max-w-md lg:max-w-lg mx-auto bg-white shadow-2xl md:my-8 md:rounded-3xl md:border md:border-slate-200 transition-all duration-300">
                {children}
            </main>

            {isMobile && <BottomNav activeTab={activeView} onTabChange={onNavigate} isPro={isPro} />}
        </div>
    )
}
