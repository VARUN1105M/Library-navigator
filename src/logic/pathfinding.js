import PF from 'pathfinding'
import { mapGrid } from '../data/libraryData'

const COLS = 30
const ROWS = 22
const WORLD_X_MIN = -15
const WORLD_X_MAX = 15
const WORLD_Z_MIN = -11
const WORLD_Z_MAX = 11

export function worldToGrid(worldX, worldZ) {
    const col = Math.round(worldX - WORLD_X_MIN)
    const row = Math.round(worldZ - WORLD_Z_MIN)
    return {
        col: Math.max(0, Math.min(COLS - 1, col)),
        row: Math.max(0, Math.min(ROWS - 1, row)),
    }
}

export function gridToWorld(col, row) {
    return { x: col + WORLD_X_MIN, z: row + WORLD_Z_MIN }
}

export function findPath(startX, startZ, endX, endZ) {
    const grid = new PF.Grid(mapGrid.map(row => [...row]))
    const start = worldToGrid(startX, startZ)
    const end = worldToGrid(endX, endZ)

    grid.setWalkableAt(start.col, start.row, true)
    grid.setWalkableAt(end.col, end.row, true)

    const finder = new PF.AStarFinder({ allowDiagonal: true, dontCrossCorners: true })
    const rawPath = finder.findPath(start.col, start.row, end.col, end.row, grid)

    if (!rawPath || rawPath.length === 0) return []

    const smoothed = PF.Util.smoothenPath(
        new PF.Grid(mapGrid.map(row => [...row])),
        rawPath
    )

    return smoothed.map(([col, row]) => gridToWorld(col, row))
}

export function getEntrancePosition() {
    return { x: -7.5, z: -10.5 }  // Near 2nd Entry/Exit
}
