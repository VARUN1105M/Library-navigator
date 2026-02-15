import { useMemo } from 'react'
import { shelvesData, tablesData, wallSegments, entryPoints, floorSections } from '../data/libraryData'

export default function Minimap({ userPosition, highlightedShelfId, selectedShelfId, pathPoints }) {
    const MAP_W = 220
    const MAP_H = 180
    const PAD = 12

    const WX_MIN = -16, WX_MAX = 15, WZ_MIN = -12, WZ_MAX = 11

    const toM = (wx, wz) => ({
        x: PAD + ((wx - WX_MIN) / (WX_MAX - WX_MIN)) * (MAP_W - 2 * PAD),
        y: PAD + ((wz - WZ_MIN) / (WZ_MAX - WZ_MIN)) * (MAP_H - 2 * PAD),
    })

    const pathLine = useMemo(() => {
        if (!pathPoints || pathPoints.length < 2) return ''
        return pathPoints.map((p, i) => {
            const { x, y } = toM(p.x, p.z)
            return `${i === 0 ? 'M' : 'L'}${x},${y}`
        }).join(' ')
    }, [pathPoints])

    return (
        <div className="glass-panel p-2.5 select-none">
            <p className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-wider mb-1.5 font-medium text-center">
                Minimap
            </p>
            <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="rounded-lg bg-[#080c14]">

                {/* Floor sections */}
                {floorSections.map((s, i) => {
                    const tl = toM(s.x - s.width / 2, s.z - s.depth / 2)
                    const br = toM(s.x + s.width / 2, s.z + s.depth / 2)
                    return <rect key={`fl-${i}`} x={tl.x} y={tl.y} width={br.x - tl.x} height={br.y - tl.y} fill="#1e2433" rx={1} />
                })}

                {/* Walls */}
                {wallSegments.map((w, i) => {
                    const a = toM(w.x1, w.z1)
                    const b = toM(w.x2, w.z2)
                    return <line key={`w-${i}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#4a5568" strokeWidth={1.5} />
                })}

                {/* Tables */}
                {tablesData.map((t, i) => {
                    const tl = toM(t.x - t.width / 2, t.z - t.depth / 2)
                    const br = toM(t.x + t.width / 2, t.z + t.depth / 2)
                    return <rect key={`t-${i}`} x={tl.x} y={tl.y} width={br.x - tl.x} height={br.y - tl.y} fill="#475569" opacity={0.5} rx={1} />
                })}

                {/* Shelves */}
                {shelvesData.map(s => {
                    const { x, y } = toM(s.x, s.z)
                    const w = Math.max(3, (s.width / (WX_MAX - WX_MIN)) * (MAP_W - 2 * PAD))
                    const h = Math.max(3, (s.depth / (WZ_MAX - WZ_MIN)) * (MAP_H - 2 * PAD))
                    const isH = highlightedShelfId === s.shelf_id
                    const isS = selectedShelfId === s.shelf_id
                    return <rect key={s.shelf_id} x={x - w / 2} y={y - h / 2} width={w} height={h}
                        fill={isS ? '#38bdf8' : isH ? '#fbbf24' : s.color} opacity={isS || isH ? 1 : 0.6} rx={1} />
                })}

                {/* Entry markers */}
                {entryPoints.map(e => {
                    const { x, y } = toM(e.x, e.z)
                    return <circle key={e.id} cx={x} cy={y} r={3} fill={e.color} opacity={0.8} />
                })}

                {/* Path */}
                {pathLine && <path d={pathLine} fill="none" stroke="#38bdf8" strokeWidth={1.5} strokeLinecap="round" opacity={0.8} />}

                {/* User */}
                {userPosition && (() => {
                    const { x, y } = toM(userPosition.x, userPosition.z)
                    return (
                        <>
                            <circle cx={x} cy={y} r={5} fill="#22c55e" opacity={0.3}>
                                <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
                            </circle>
                            <circle cx={x} cy={y} r={3} fill="#22c55e" />
                        </>
                    )
                })()}
            </svg>
        </div>
    )
}
