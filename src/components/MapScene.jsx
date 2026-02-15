import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Text, Line, useCursor, Billboard } from '@react-three/drei'
import * as THREE from 'three'
import {
    shelvesData, wallSegments, floorSections, tablesData,
    featuresData, entryPoints, roomLabels
} from '../data/libraryData'

/* ======================= TILE FORMAT FLOOR ======================= */
function Floor() {
    const gridHelper = useMemo(() => {
        const mainGrid = new THREE.GridHelper(64, 64, 0x94a3b8, 0xe2e8f0)
        mainGrid.position.y = 0.002
        return mainGrid
    }, [])

    return (
        <group>
            {floorSections.map((s, i) => (
                <group key={i}>
                    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[s.x, -0.01, s.z]} receiveShadow>
                        <planeGeometry args={[s.width, s.depth]} />
                        <meshStandardMaterial color="#f1f5f9" roughness={0.8} />
                    </mesh>
                    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[s.x, -0.005, s.z]}>
                        <planeGeometry args={[s.width - 0.2, s.depth - 0.2]} />
                        <meshBasicMaterial color="#e2e8f0" transparent opacity={0.3} />
                    </mesh>
                </group>
            ))}
            <primitive object={gridHelper} />
        </group>
    )
}

/* ======================= DETAILED WALLS ======================= */
function Walls() {
    const walls = useMemo(() => {
        return wallSegments.map((w) => {
            const dx = w.x2 - w.x1
            const dz = w.z2 - w.z1
            const length = Math.sqrt(dx * dx + dz * dz)
            const cx = (w.x1 + w.x2) / 2
            const cz = (w.z1 + w.z2) / 2
            const angle = Math.atan2(dz, dx)
            return { length, cx, cz, angle }
        })
    }, [])

    return (
        <group>
            {walls.map((w, i) => (
                <group key={i} position={[w.cx, 0.75, w.cz]} rotation={[0, -w.angle, 0]}>
                    <mesh castShadow receiveShadow position={[0, 0, 0]}>
                        <boxGeometry args={[w.length, 1.5, 0.2]} />
                        <meshStandardMaterial color="#cbd5e1" />
                    </mesh>
                    <mesh position={[0, -0.7, 0]}>
                        <boxGeometry args={[w.length + 0.02, 0.1, 0.22]} />
                        <meshStandardMaterial color="#475569" />
                    </mesh>
                    <mesh position={[0, 0.74, 0]}>
                        <boxGeometry args={[w.length, 0.05, 0.22]} />
                        <meshStandardMaterial color="#94a3b8" />
                    </mesh>
                </group>
            ))}
        </group>
    )
}

/* ======================= DOORS ======================= */
function Doors() {
    return (
        <group>
            {entryPoints.map((e) => (
                <group key={e.id} position={[e.x, 0, e.z]} rotation={[0, e.rotation || 0, 0]}>
                    <mesh position={[0, 1.1, 0]}>
                        <boxGeometry args={[2.2, 2.2, 0.1]} />
                        <meshStandardMaterial color="#334155" />
                    </mesh>
                    <mesh position={[-0.55, 1.1, 0]}>
                        <boxGeometry args={[1, 2, 0.05]} />
                        <meshStandardMaterial color="#93c5fd" transparent opacity={0.3} metalness={0.8} roughness={0.1} />
                    </mesh>
                    <mesh position={[0.55, 1.1, 0.02]}>
                        <boxGeometry args={[1, 2, 0.05]} />
                        <meshStandardMaterial color="#93c5fd" transparent opacity={0.3} metalness={0.8} roughness={0.1} />
                    </mesh>
                </group>
            ))}
        </group>
    )
}

/* ======================= BOOKS GENERATOR (WITH ROW HIGHLIGHT) ======================= */
function BooksOnShelf({ width, height, depth, levels = 4, realBooks = [], highlightedRow }) {
    const books = useMemo(() => {
        const items = []
        const shelfHeight = height / levels
        const plankThickness = 0.05
        const isVertical = depth > width
        const majorDim = isVertical ? depth : width
        const minorDim = isVertical ? width : depth
        const isDoubleSided = minorDim > 0.3

        for (let i = 0; i < levels; i++) {
            const shelfLevel = i + 1
            const plankY = -height / 2 + (i * shelfHeight)
            const bookBaseY = plankY + plankThickness
            const maxBookH = (shelfHeight - plankThickness) * 0.85
            const isTargetRow = highlightedRow === shelfLevel

            const levelBooks = realBooks.filter(b => b.row === shelfLevel)

            const fillRow = (offset, isBackSide) => {
                let currentPos = -majorDim / 2 + 0.1
                while (currentPos < majorDim / 2 - 0.1) {
                    const realBook = levelBooks.find(b => !b.placed) // Simple fill logic
                    if (realBook) realBook.placed = true // Prevent Dupes in theory, but useMemo resets anyway

                    let thickness = 0.03 + Math.random() * 0.05
                    if (realBook) thickness = 0.06

                    if (currentPos + thickness > majorDim / 2 - 0.05) break

                    if (!realBook && Math.random() > 0.92) {
                        currentPos += thickness + 0.15
                        continue
                    }

                    const bookHeight = maxBookH * (realBook ? 0.9 : (0.8 + Math.random() * 0.2))
                    const bookDepth = (minorDim / 2) * 0.85

                    let color
                    if (realBook) {
                        color = new THREE.Color(realBook.color || '#fbbf24')
                    } else {
                        color = new THREE.Color().setHSL(Math.random(), 0.6, 0.3 + Math.random() * 0.2)
                    }

                    const lean = realBook ? 0 : (Math.random() - 0.5) * 0.15
                    let pos = { x: 0, y: bookBaseY + bookHeight / 2, z: 0 }
                    let rot = [0, 0, lean]

                    if (isVertical) {
                        pos.x = offset
                        pos.z = currentPos + thickness / 2
                        rot = [0, isBackSide ? Math.PI / 2 : -Math.PI / 2, lean]
                    } else {
                        pos.x = currentPos + thickness / 2
                        pos.z = offset
                        rot = [0, isBackSide ? Math.PI : 0, lean]
                    }

                    items.push({
                        x: pos.x, y: pos.y, z: pos.z,
                        w: thickness, h: bookHeight, d: bookDepth,
                        rot, color,
                        isReal: !!realBook,
                        isTargetRow // Flag for specific highlighting
                    })
                    currentPos += thickness + 0.005
                }
            }
            fillRow(minorDim / 4, false)
            if (isDoubleSided) fillRow(-minorDim / 4, true)
        }
        return items
    }, [width, height, depth, levels, realBooks, highlightedRow])

    return (
        <group>
            {books.map((b, i) => (
                <mesh key={i} position={[b.x, b.y, b.z]} rotation={b.rot}>
                    <boxGeometry args={[b.w, b.h, b.d]} />
                    <meshStandardMaterial
                        color={b.color}
                        roughness={b.isReal ? 0.2 : 0.6}
                        metalness={b.isReal ? 0.3 : 0}
                        emissive={b.isTargetRow ? "#22d3ee" : (b.isReal ? b.color : '#000000')}
                        emissiveIntensity={b.isTargetRow ? 0.5 : (b.isReal ? 0.2 : 0)}
                    />
                </mesh>
            ))}
        </group>
    )
}

/* ======================= SHELF (WITH ROW HIGHLIGHT) ======================= */
function Shelf({ data, isHighlighted, isSelected, onClick, books, highlightedRow }) {
    const meshRef = useRef()
    const [hovered, setHovered] = useState(false)
    useCursor(hovered)

    const levels = 4
    const frameThickness = 0.05
    const isVertical = data.depth > data.width
    const shelfY = data.height / 2

    const shelfBooks = useMemo(() => {
        return (books || []).filter(b => b.shelf_id === data.shelf_id)
    }, [books, data.shelf_id])

    const shelfParts = useMemo(() => {
        const parts = []
        const w = data.width
        const h = data.height
        const d = data.depth
        const minorDim = isVertical ? w : d
        const isDoubleSided = minorDim > 0.3

        // Frame
        parts.push({ pos: [0, h / 2 - frameThickness / 2, 0], size: [w, frameThickness, d] })
        parts.push({ pos: [0, -h / 2 + frameThickness / 2, 0], size: [w, frameThickness, d] })

        if (isVertical) {
            parts.push({ pos: [0, 0, -d / 2 + frameThickness / 2], size: [w, h, frameThickness] })
            parts.push({ pos: [0, 0, d / 2 - frameThickness / 2], size: [w, h, frameThickness] })
        } else {
            parts.push({ pos: [-w / 2 + frameThickness / 2, 0, 0], size: [frameThickness, h, d] })
            parts.push({ pos: [w / 2 - frameThickness / 2, 0, 0], size: [frameThickness, h, d] })
        }

        if (isDoubleSided) {
            if (isVertical) parts.push({ pos: [0, 0, 0], size: [0.02, h, d] })
            else parts.push({ pos: [0, 0, 0], size: [w, h, 0.02] })
        } else {
            if (isVertical) parts.push({ pos: [0, 0, 0], size: [0.02, h, d] })
            else parts.push({ pos: [0, 0, -d / 2 + 0.01], size: [w, h, 0.02] })
        }

        // Planks
        const shelfHeight = h / levels
        for (let i = 0; i < levels; i++) {
            const shelfLevel = i + 1
            const y = -h / 2 + (i * shelfHeight) + frameThickness / 2
            parts.push({
                pos: [0, y, 0],
                size: [w - (isVertical ? 0 : 0.02), frameThickness, d - (isVertical ? 0.02 : 0)],
                isTargetRow: highlightedRow === shelfLevel // Mark for highlight
            })
        }

        return parts
    }, [data, highlightedRow]) // Recompute if highlightRow changes for this shelf

    useFrame((state, delta) => {
        if (!meshRef.current) return
        const scale = (isSelected || isHighlighted) ? 1.02 + Math.sin(state.clock.elapsedTime * 8) * 0.01 : 1
        meshRef.current.scale.set(scale, scale, scale)

        // Highlight Frame & Planks
        if (isSelected || isHighlighted) {
            meshRef.current.children.forEach(c => {
                if (c.userData?.isPart) {
                    const isTarget = c.userData.isTargetRow
                    // If a specific row is highlighted, ONLY highlight that row (and the frame barely)
                    if (highlightedRow) {
                        if (isTarget) {
                            c.material.emissive.setHex(0x22d3ee) // Bright Cyan for target plank
                            c.material.emissiveIntensity = 0.6
                        } else {
                            c.material.emissive.setHex(0x1e293b) // Dim others
                            c.material.emissiveIntensity = 0.1
                        }
                    } else {
                        // General rack highlight
                        c.material.emissive.setHex(isSelected ? 0x38bdf8 : 0xfbbf24)
                        c.material.emissiveIntensity = 0.3
                    }
                }
            })
        } else {
            meshRef.current.children.forEach(c => c.userData?.isPart && (c.material.emissiveIntensity = 0))
        }
    })

    return (
        <group
            position={[data.x, shelfY, data.z]}
            onClick={(e) => { e.stopPropagation(); onClick(data) }}
            onPointerEnter={(e) => { e.stopPropagation(); setHovered(true) }}
            onPointerLeave={() => setHovered(false)}
        >
            <group ref={meshRef}>
                {shelfParts.map((p, i) => (
                    <mesh key={i} position={p.pos} castShadow receiveShadow userData={{ isPart: true, isTargetRow: p.isTargetRow }}>
                        <boxGeometry args={p.size} />
                        <meshStandardMaterial color={data.color} roughness={0.5} />
                    </mesh>
                ))}

                <BooksOnShelf
                    width={data.width}
                    height={data.height}
                    depth={data.depth}
                    levels={levels}
                    realBooks={shelfBooks}
                    highlightedRow={isHighlighted || isSelected ? highlightedRow : null} // Pass only if this shelf is active
                />
            </group>

            {(hovered || isHighlighted || isSelected) && (
                <group position={[0, data.height / 2 + 0.8, 0]}>
                    <Billboard follow={true} lockX={false} lockY={false} lockZ={false}>
                        <mesh>
                            <planeGeometry args={[1.6, 0.5]} />
                            <meshBasicMaterial color="#0f172a" transparent opacity={0.9} />
                        </mesh>
                        <Text fontSize={0.25} color="white" anchorX="center" anchorY="middle" position={[0, 0, 0.01]}>
                            {data.shelf_id}
                        </Text>
                    </Billboard>
                </group>
            )}
        </group>
    )
}

/* ======================= DETAILED TABLE ======================= */
function DetailedTable({ t }) {
    const tableColor = "#855e42"
    const legColor = "#2d3748"

    return (
        <group position={[t.x, 0, t.z]}>
            <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
                <boxGeometry args={[t.width, 0.08, t.depth]} />
                <meshStandardMaterial color={tableColor} roughness={0.5} />
            </mesh>

            {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([xSig, zSig], i) => (
                <mesh key={i} position={[xSig * (t.width / 2 - 0.15), 0.375, zSig * (t.depth / 2 - 0.15)]} castShadow>
                    <cylinderGeometry args={[0.04, 0.04, 0.75, 8]} />
                    <meshStandardMaterial color={legColor} />
                </mesh>
            ))}

            {Array.from({ length: Math.floor(t.width / 0.8) }).map((_, i) => {
                const xOffset = -t.width / 2 + 0.4 + i * 0.8
                return (
                    <group key={i}>
                        {[1, -1].map((side, j) => (
                            <group key={j} position={[xOffset, 0, side * (t.depth / 2 + 0.4)]} rotation={[0, side === 1 ? Math.PI : 0, 0]}>
                                <mesh position={[0, 0.45, 0]} castShadow>
                                    <boxGeometry args={[0.4, 0.05, 0.4]} />
                                    <meshStandardMaterial color="#475569" />
                                </mesh>
                                <mesh position={[0, 0.75, -0.18]} castShadow>
                                    <boxGeometry args={[0.4, 0.6, 0.05]} />
                                    <meshStandardMaterial color="#475569" />
                                </mesh>
                                <mesh position={[0, 0.225, 0]}>
                                    <cylinderGeometry args={[0.03, 0.03, 0.45]} />
                                    <meshStandardMaterial color="#1e293b" />
                                </mesh>
                                <mesh position={[0, 0.02, 0]}>
                                    <cylinderGeometry args={[0.2, 0.2, 0.04]} />
                                    <meshStandardMaterial color="#1e293b" />
                                </mesh>
                            </group>
                        ))}
                    </group>
                )
            })}
        </group>
    )
}

/* ======================= FEATURES ======================= */
function DetailedFeatures() {
    return (
        <group>
            {featuresData.map((f, i) => (
                <group key={i} position={[f.x, 0, f.z]}>
                    {f.type === 'rule' ? (
                        <mesh position={[0, 1.25, 0]} castShadow>
                            <cylinderGeometry args={[f.width / 2, f.width / 2, 2.5, 32]} />
                            <meshStandardMaterial color="#e2e8f0" />
                        </mesh>
                    ) : (
                        <group>
                            <mesh position={[0, 0.5, 0]} castShadow>
                                <boxGeometry args={[f.width, 1, f.depth]} />
                                <meshStandardMaterial color={f.color} />
                            </mesh>
                            <mesh position={[0, 1.02, 0]}>
                                <boxGeometry args={[f.width + 0.15, 0.05, f.depth + 0.15]} />
                                <meshStandardMaterial color="#f8fafc" />
                            </mesh>
                        </group>
                    )}
                </group>
            ))}
        </group>
    )
}

/* ======================= NAVIGATION PATH ======================= */
function NavigationPath({ pathPoints }) {
    const curvePoints = useMemo(() => {
        if (!pathPoints || pathPoints.length < 2) return null
        const pts = pathPoints.map(p => new THREE.Vector3(p.x, 0.08, p.z))
        const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.5)
        return curve.getPoints(120)
    }, [pathPoints])

    if (!curvePoints) return null
    const linePoints = curvePoints.map(p => [p.x, p.y + 0.05, p.z])

    return (
        <group>
            <Line points={linePoints} color="#0ea5e9" lineWidth={3} dashed dashSize={0.4} gapSize={0.2} />
            <Line points={linePoints.map(p => [p[0], 0.02, p[2]])} color="#38bdf8" lineWidth={6} transparent opacity={0.25} />

            {pathPoints.length > 0 && (
                <group position={[pathPoints[pathPoints.length - 1].x, 1.2, pathPoints[pathPoints.length - 1].z]}>
                    <mesh position={[0, 0, 0]}>
                        <coneGeometry args={[0.3, 0.6, 16]} />
                        <meshStandardMaterial color="#ef4444" emissive="#ef4444" />
                    </mesh>
                    <pointLight color="#ef4444" distance={3} intensity={2} />
                </group>
            )}
        </group>
    )
}

/* ======================= MAIN SCENE ======================= */
export default function MapScene({ highlightedShelfId, selectedShelfId, pathPoints, userPosition, cameraTarget, onShelfClick, books, highlightedRow }) {
    return (
        <Canvas
            camera={{ position: [0, 18, 14], fov: 45 }}
            shadows
            dpr={[1, 2]}
            style={{ background: '#0f172a' }}
            gl={{ antialias: true, alpha: false, preserveDrawingBuffer: true }}
        >
            <fog attach="fog" args={['#0f172a', 20, 65]} />

            <ambientLight intensity={0.5} color="#e2e8f0" />
            <directionalLight
                position={[20, 30, 10]}
                intensity={1.0}
                castShadow
                shadow-mapSize-width={2048}
                shadow-mapSize-height={2048}
                shadow-camera-far={60}
                shadow-camera-left={-25}
                shadow-camera-right={25}
                shadow-camera-top={25}
                shadow-camera-bottom={-25}
            />
            <pointLight position={[-8, 8, -8]} intensity={0.4} color="#fcd34d" distance={15} />

            <group>
                <Floor />
                <Walls />
                <Doors />
                <DetailedFeatures />

                {tablesData.map(t => <DetailedTable key={t.id} t={t} />)}

                {shelvesData.map((shelf) => (
                    <Shelf
                        key={shelf.shelf_id}
                        data={shelf}
                        isHighlighted={highlightedShelfId === shelf.shelf_id}
                        isSelected={selectedShelfId === shelf.shelf_id}
                        onClick={onShelfClick}
                        books={books}
                        highlightedRow={highlightedRow} // Pass row highlight
                    />
                ))}

                {entryPoints.map((e) => (
                    <Text key={e.id} position={[e.x, 2.8, e.z]} fontSize={0.35} color="white" outlineWidth={0.02} outlineColor="#000" anchorY="bottom">
                        {e.label}
                    </Text>
                ))}
                {roomLabels.map((r, i) => (
                    <Text key={i} position={[r.x, 0.05, r.z]} rotation={[-Math.PI / 2, 0, 0]} fontSize={r.fontSize + 0.15} color="#64748b" fillOpacity={0.7}>
                        {r.label}
                    </Text>
                ))}

                <NavigationPath pathPoints={pathPoints} />

                {userPosition && (
                    <group position={[userPosition.x, 0, userPosition.z]}>
                        <mesh position={[0, 1.2, 0]}>
                            <sphereGeometry args={[0.3]} />
                            <meshStandardMaterial color="#22c55e" emissive="#22c55e" />
                        </mesh>
                        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                            <ringGeometry args={[0.4, 0.5]} />
                            <meshBasicMaterial color="#22c55e" transparent opacity={0.5} />
                        </mesh>
                    </group>
                )}
            </group>

            <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} minDistance={5} maxDistance={45} dampingFactor={0.1} />
        </Canvas>
    )
}
