import { useState } from 'react'

export default function AddBookModal({ shelves, onAdd, onClose }) {
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [shelfId, setShelfId] = useState('')
    const [year, setYear] = useState('')
    const [isbn, setIsbn] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title || !author || !shelfId) return
        onAdd({
            title,
            author,
            shelf_id: shelfId,
            year: parseInt(year) || 2024,
            isbn: isbn || 'N/A',
            row: Math.floor(Math.random() * 4) + 1,
            column: Math.floor(Math.random() * 6) + 1,
        })
        onClose()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in-up">
            <div className="glass-panel w-full max-w-md p-6 relative">
                <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-white">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <h2 className="text-xl font-bold text-white mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Add New Book
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Title</label>
                            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required placeholder="Book Title" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:border-cyan-500 outline-none transition-colors" />
                        </div>

                        <div className="col-span-2">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Author</label>
                            <input type="text" value={author} onChange={e => setAuthor(e.target.value)} required placeholder="Author Name" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:border-cyan-500 outline-none transition-colors" />
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Shelf Location</label>
                            <select value={shelfId} onChange={e => setShelfId(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none transition-colors appearance-none">
                                <option value="" disabled>Select Shelf</option>
                                {shelves.map(s => (
                                    <option key={s.shelf_id} value={s.shelf_id} className="bg-gray-800 text-white">{s.shelf_id} ({s.category})</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">Year</label>
                            <input type="number" value={year} onChange={e => setYear(e.target.value)} placeholder="YYYY" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:border-cyan-500 outline-none transition-colors" />
                        </div>

                        <div className="col-span-2">
                            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1 block">ISBN (Optional)</label>
                            <input type="text" value={isbn} onChange={e => setIsbn(e.target.value)} placeholder="ISBN-13" className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:border-cyan-500 outline-none transition-colors" />
                        </div>
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button type="button" onClick={onClose} className="flex-1 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300 transition-colors">Cancel</button>
                        <button type="submit" className="flex-1 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/20 transition-all transform hover:-translate-y-0.5">Add Book</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
