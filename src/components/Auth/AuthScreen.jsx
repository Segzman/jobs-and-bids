import { AuthForm } from './AuthForm'

export function AuthScreen() {
    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 p-4">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-200/20 blur-3xl" />
                <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-purple-200/20 blur-3xl" />
            </div>

            <div className="relative z-10 w-full max-w-md flex flex-col items-center">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2">
                        Jobs<span className="text-blue-600">&</span>Bids
                    </h1>
                    <p className="text-slate-500 text-lg">Swipe. Match. Get it done.</p>
                </div>

                <AuthForm />
            </div>
        </div>
    )
}
