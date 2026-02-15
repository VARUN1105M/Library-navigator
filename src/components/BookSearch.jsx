import { useState, useRef, useEffect, useMemo } from 'react'
import { categoriesData, shelvesData } from '../data/libraryData'

export default function BookSearch({ onBookSelect, onCategoryFilter, books }) {
    const [query, setQuery] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const [activeCategory, setActiveCategory] = useState('All')
    const inputRef = useRef()
    const containerRef = useRef()

    const safeBooks = books || []

    const filteredBooks = useMemo(() => {
        let results = safeBooks
        if (activeCategory !== 'All') {
            const shelfIds = shelvesData.filter(s => s.category === activeCategory).map(s => s.shelf_id)
            results = results.filter(b => shelfIds.includes(b.shelf_id))
        }
        if (query.trim()) {
            const q = query.toLowerCase()
            results = results.filter(b => b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
        }
        return results.slice(0, 50)
    }, [safeBooks, query, activeCategory])

    useEffect(() => {
        const handler = (e) => { if (containerRef.current && !containerRef.current.contains(e.target)) setIsOpen(false) }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    return (
        <div ref={containerRef} className="relative w-full z-50">
            <div className="relative group">
                <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Search books, authors..."
                    value={query}
                    onChange={(e) => { setQuery(e.target.value); setIsOpen(true) }}
                    onFocus={() => setIsOpen(true)}
                    className="w-full bg-[#1e293b]/80 border border-white/10 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-lg"
                />
                {query && (
                    <button
                        onClick={() => { setQuery(''); inputRef.current.focus() }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full p-1 transition-colors"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide px-1">
                {categoriesData.map(cat => (
                    <button key={cat.id} onClick={() => { setActiveCategory(cat.name); onCategoryFilter?.(cat.name) }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${activeCategory === cat.name
                                ? 'bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-900/40'
                                : 'bg-[#1e293b]/60 border-white/5 text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/10'
                            }`}>
                        <span>{cat.icon}</span><span>{cat.name}</span>
                    </button>
                ))}
            </div>

            {isOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-[#0f172a]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden animate-fade-in-up max-h-[60vh] overflow-y-auto z-50">
                    {filteredBooks.length === 0 ? (
                        <div className="text-center py-8 px-4">
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-3">
                                <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <p className="text-sm font-medium text-gray-300">No books found</p>
                            <p className="text-xs text-gray-500 mt-1">Try adjusting your search</p>
                        </div>
                    ) : (
                        <div className="py-2">
                            <div className="px-3 py-1.5 flex items-center justify-between border-b border-white/5 mb-1">
                                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Results ({filteredBooks.length})</span>
                            </div>
                            {filteredBooks.map((book) => (
                                <button key={book.id} onClick={() => { onBookSelect(book); setIsOpen(false); setQuery(book.title) }}
                                    className="w-full text-left px-4 py-3 hover:bg-white/5 transition-colors border-l-2 border-transparent hover:border-cyan-500 flex items-start gap-3 group">
                                    <div className="w-8 h-10 bg-[#1e293b] rounded border border-white/10 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                                        <span className="text-xs">📖</span>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-medium text-gray-200 truncate group-hover:text-cyan-400 transition-colors">{book.title}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{book.author}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide">
                                            {book.shelf_id}
                                        </span>
                                        <span className="text-[10px] text-gray-600">{book.year}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
