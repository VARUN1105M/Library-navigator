import { useMemo } from 'react'
import { shelvesData } from '../data/libraryData'

export default function ShelfInfo({ shelfId, onNavigate, onClose, books }) {
    const shelf = useMemo(() => shelvesData.find(s => s.shelf_id === shelfId), [shelfId])

    const shelfBooks = useMemo(() => {
        return (books || []).filter(b => b.shelf_id === shelfId)
    }, [shelfId, books])

    if (!shelf) return null

    return (
        <div className="flex flex-col h-full bg-[#0f172a] text-white">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-cyan-900/40 to-slate-900 p-6 border-b border-white/10 flex-shrink-0">
                <div className="flex items-center justify-between mb-4">
                    <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded text-xs font-bold tracking-wide uppercase shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                        {shelf.shelf_id}
                    </span>
                    <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                <h2 className="text-xl font-bold text-white mb-1.5 tracking-tight">{shelf.label}</h2>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <div className={`w-2 h-2 rounded-full ${shelfBooks.length > 0 ? 'bg-cyan-500 shadow-[0_0_8px_cyan]' : 'bg-gray-600'}`}></div>
                    <span>{shelf.category}</span>
                    <span className="text-gray-600">•</span>
                    <span>{shelfBooks.length} Books</span>
                </div>
            </div>

            {/* Action Bar */}
            <div className="p-4 border-b border-white/5 bg-[#0f172a]/50 flex-shrink-0">
                <button
                    onClick={() => onNavigate(shelf)}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-900/40 transition-all transform hover:-translate-y-0.5 active:scale-95 group"
                >
                    <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    Navigate Here
                </button>
            </div>

            {/* Book List */}
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar bg-[#0f172a]/30 space-y-3">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Shelf Contents</h3>

                {shelfBooks.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-xl bg-white/[0.02]">
                        <p className="text-gray-500 text-sm font-medium">Empty Shelf</p>
                        <p className="text-xs text-gray-600 mt-1">No books assigned yet</p>
                    </div>
                ) : (
                    shelfBooks.map((book) => (
                        <div key={book.id} className="group bg-[#1e293b]/40 hover:bg-[#1e293b] border border-white/5 hover:border-cyan-500/30 p-3 rounded-xl transition-all flex items-start gap-3 relative overflow-hidden">
                            {/* Decorative book spine */}
                            <div className="w-1.5 h-full absolute left-0 top-0 bottom-0 bg-gradient-to-b from-cyan-900 to-[#1e293b]"></div>

                            <div className="ml-2 flex-1 min-w-0">
                                <h4 className="text-sm font-semibold text-gray-200 truncate group-hover:text-cyan-300 transition-colors">{book.title}</h4>
                                <p className="text-xs text-gray-400 mb-2">{book.author}</p>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded text-gray-500 border border-white/5">{book.year}</span>
                                    {book.isbn && <span className="text-[10px] text-gray-600 font-mono tracking-tighter">ISBN: {book.isbn}</span>}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
