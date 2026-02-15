import { useState } from 'react'

export default function LoginModal({ onLogin, onClose }) {
    const [role, setRole] = useState('reader')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (role === 'admin' && password !== 'admin123') {
            setError('Invalid admin password (try: admin123)')
            return
        }
        onLogin({ role, name: role === 'admin' ? 'Administrator' : 'Reader' })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in-up">
            <div className="glass-panel w-full max-w-sm p-6 relative">
                <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <h2 className="text-xl font-bold text-white mb-6 text-center">Login to LibNav</h2>

                <div className="flex bg-white/5 p-1 rounded-lg mb-6">
                    <button
                        onClick={() => { setRole('reader'); setError('') }}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'reader' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        Reader
                    </button>
                    <button
                        onClick={() => setRole('admin')}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${role === 'admin' ? 'bg-cyan-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        Admin
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {role === 'admin' && (
                        <div>
                            <label className="block text-xs font-medium text-gray-400 mb-1">Admin Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                                placeholder="Enter password..."
                            />
                        </div>
                    )}

                    {error && <p className="text-xs text-red-400 text-center">{error}</p>}

                    <button
                        type="submit"
                        className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 transition-all transform hover:-translate-y-0.5"
                    >
                        {role === 'admin' ? 'Login as Admin' : 'Continue as Reader'}
                    </button>
                </form>
            </div>
        </div>
    )
}
