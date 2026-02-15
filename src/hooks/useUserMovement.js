import { useState, useEffect, useRef } from 'react'
import { mapGrid } from '../data/libraryData'
import { worldToGrid } from '../logic/pathfinding'

const MOVEMENT_SPEED = 0.15 // Units per tick (~60fps)

export function useUserMovement(initialPosition) {
    const [position, setPosition] = useState(initialPosition)
    const [isMoving, setIsMoving] = useState(false)
    const keysDown = useRef({})
    const rafRef = useRef()

    useEffect(() => {
        const handleKeyDown = (e) => { keysDown.current[e.key] = true; setIsMoving(true) }
        const handleKeyUp = (e) => { keysDown.current[e.key] = false }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)

        const loop = () => {
            let dx = 0
            let dz = 0

            if (keysDown.current['ArrowUp'] || keysDown.current['w'] || keysDown.current['W']) dz -= MOVEMENT_SPEED
            if (keysDown.current['ArrowDown'] || keysDown.current['s'] || keysDown.current['S']) dz += MOVEMENT_SPEED
            if (keysDown.current['ArrowLeft'] || keysDown.current['a'] || keysDown.current['A']) dx -= MOVEMENT_SPEED
            if (keysDown.current['ArrowRight'] || keysDown.current['d'] || keysDown.current['D']) dx += MOVEMENT_SPEED

            if (dx !== 0 || dz !== 0) {
                setIsMoving(true)
                setPosition(prev => {
                    const nextX = prev.x + dx
                    const nextZ = prev.z + dz

                    // Collision Check
                    const gridPos = worldToGrid(nextX, nextZ)
                    const gridX = gridPos.col
                    const gridZ = gridPos.row

                    // Check bounds
                    if (gridZ < 0 || gridZ >= mapGrid.length || gridX < 0 || gridX >= mapGrid[0].length) {
                        return prev // Out of bounds
                    }

                    // Check if walkable (0 = walkable, 1 = blocked)
                    // Allow slight clipping (edges) but prevent full entry
                    if (mapGrid[gridZ][gridX] === 0) {
                        return { x: nextX, z: nextZ }
                    } else {
                        // Try sliding along X
                        if (mapGrid[worldToGrid(nextX, prev.z).row]?.[worldToGrid(nextX, prev.z).col] === 0) return { x: nextX, z: prev.z }
                        // Try sliding along Z
                        if (mapGrid[worldToGrid(prev.x, nextZ).row]?.[worldToGrid(prev.x, nextZ).col] === 0) return { x: prev.x, z: nextZ }
                        return prev
                    }
                })
            } else {
                setIsMoving(false)
            }
            rafRef.current = requestAnimationFrame(loop)
        }

        rafRef.current = requestAnimationFrame(loop)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
            cancelAnimationFrame(rafRef.current)
        }
    }, [])

    return { position, isMoving, setPosition }
}
