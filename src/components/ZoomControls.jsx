export default function ZoomControls() {
    return (
        <div className="glass-panel flex flex-col gap-1 p-1.5">
            <button
                onClick={() => {
                    // Dispatch custom event for zoom
                    window.dispatchEvent(new CustomEvent('map-zoom', { detail: { direction: 'in' } }))
                }}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer text-lg font-bold"
                title="Zoom In"
                id="zoom-in-btn"
            >
                +
            </button>
            <div className="w-full h-px bg-white/10"></div>
            <button
                onClick={() => {
                    window.dispatchEvent(new CustomEvent('map-zoom', { detail: { direction: 'out' } }))
                }}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer text-lg font-bold"
                title="Zoom Out"
                id="zoom-out-btn"
            >
                −
            </button>
            <div className="w-full h-px bg-white/10"></div>
            <button
                onClick={() => {
                    window.dispatchEvent(new CustomEvent('map-zoom', { detail: { direction: 'reset' } }))
                }}
                className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-white/10 transition-all text-[var(--color-text-muted)] hover:text-[var(--color-text)] cursor-pointer"
                title="Reset View"
                id="zoom-reset-btn"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12a9 9 0 0118 0 9 9 0 01-18 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l2 2" />
                </svg>
            </button>
        </div>
    )
}
