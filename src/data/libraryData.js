/**
 * Library data matching the actual blueprint.
 * L-shaped floor plan with Officer Room, Reception, Disabled Readers,
 * Book Shelves, Study Area, Central Study Tables, and bottom Study Room.
 *
 * Coordinate system (top-down view):
 *   X: -14 (left) to 14 (right)
 *   Z: -11 (top) to 11 (bottom)
 */

// ===== FLOOR SECTIONS (multiple rectangles forming L-shape) =====
export const floorSections = [
    // Upper main area
    { x: 2, z: -5.5, width: 24, depth: 11, label: 'Main Hall' },
    // Corridor (bottom-left)
    { x: -5, z: 5, width: 6, depth: 10, label: 'Corridor' },
    // Study room (bottom)
    { x: 6, z: 5.5, width: 16, depth: 9, label: 'Study Room' },
    // Officer Room (far left)
    { x: -13, z: -1, width: 4, depth: 4, label: 'Officer Room' },
]

// ===== OUTER WALL SEGMENTS =====
export const wallSegments = [
    // --- Top wall (gap for 2nd Entry/Exit) ---
    { x1: -10, z1: -11, x2: -8.5, z2: -11 },
    { x1: -6.5, z1: -11, x2: 14, z2: -11 },

    // --- Right wall ---
    { x1: 14, z1: -11, x2: 14, z2: 10 },

    // --- Bottom wall (gaps for 1st Entry/Exit and BS Skoda) ---
    { x1: 12, z1: 10, x2: 14, z2: 10 },
    { x1: 3, z1: 10, x2: 10, z2: 10 },
    { x1: -2, z1: 10, x2: 1, z2: 10 },
    { x1: -8, z1: 10, x2: -5, z2: 10 },

    // --- Left wall of corridor ---
    { x1: -8, z1: 0, x2: -8, z2: 10 },

    // --- Bottom of upper area connecting to corridor ---
    { x1: -10, z1: 0, x2: -8, z2: 0 },

    // --- Left wall of upper area ---
    { x1: -10, z1: -11, x2: -10, z2: 0 },

    // --- Officer Room ---
    { x1: -15, z1: -3, x2: -10, z2: -3 },
    { x1: -15, z1: 1, x2: -10, z2: 1 },
    { x1: -15, z1: -3, x2: -15, z2: 1 },

    // --- Reception right wall (partial) ---
    { x1: -5, z1: -3, x2: -5, z2: 0 },

    // --- Study room top wall (with door gap) ---
    { x1: -2, z1: 1, x2: -0.5, z2: 1 },
    { x1: 1.5, z1: 1, x2: 14, z2: 1 },

    // --- Corridor / Study room divider ---
    { x1: -2, z1: 1, x2: -2, z2: 10 },
]

// ===== ENTRY/EXIT POINTS =====
export const entryPoints = [
    { id: 'entry-2nd', label: '2nd Entry & Exit', x: -7.5, z: -11, rotation: 0, color: '#22c55e' },
    { id: 'entry-1st-exit', label: '1st Exit', x: -6.5, z: 10, rotation: Math.PI, color: '#f59e0b' },
    { id: 'entry-1st-entry', label: '1st Entry', x: -4, z: 10, rotation: Math.PI, color: '#22c55e' },
    { id: 'entry-bottom-entry', label: '1st Entry', x: 1.5, z: 10, rotation: Math.PI, color: '#22c55e' },
    { id: 'entry-bottom-exit', label: '1st Exit', x: 3, z: 10, rotation: Math.PI, color: '#f59e0b' },
    { id: 'entry-bs-skoda', label: 'BS Skoda', x: 11, z: 10, rotation: Math.PI, color: '#6366f1' },
]

// ===== ROOM LABELS =====
export const roomLabels = [
    { label: 'Disabled Readers\nSection', x: -3, z: -8, fontSize: 0.35 },
    { label: 'Study Area', x: 8, z: -4, fontSize: 0.35 },
    { label: 'Central Study\nTables', x: 5, z: -1, fontSize: 0.3 },
    { label: 'Officer\nRoom', x: -13, z: -1, fontSize: 0.28 },
    { label: 'Reception', x: -7.5, z: -1.5, fontSize: 0.28 },
    { label: 'Pathway', x: -3, z: -4.5, fontSize: 0.22 },
    { label: 'Pathway', x: -6, z: 0, fontSize: 0.22 },
    { label: 'Rule', x: -1, z: -8, fontSize: 0.22 },
]

// ===== SHELVES =====
export const shelvesData = [
    // --- Disabled Readers Section (top-left, 2 vertical shelf units) ---
    { shelf_id: 'DR-1', label: 'Disabled Readers A', x: -8, y: 0.5, z: -9.5, width: 1.2, height: 1.2, depth: 2, color: '#b08968', category: 'Disabled Readers' },
    { shelf_id: 'DR-2', label: 'Disabled Readers B', x: -8, y: 0.5, z: -7, width: 1.2, height: 1.2, depth: 2, color: '#b08968', category: 'Disabled Readers' },

    // --- Book Shelves - Horizontal rows (top-right) ---
    { shelf_id: 'BH-1', label: 'Book Shelf Row 1', x: 5.5, y: 0.5, z: -10, width: 5, height: 1.2, depth: 0.5, color: '#c4956a', category: 'General' },
    { shelf_id: 'BH-2', label: 'Book Shelf Row 2', x: 5.5, y: 0.5, z: -9, width: 5, height: 1.2, depth: 0.5, color: '#c4956a', category: 'General' },
    { shelf_id: 'BH-3', label: 'Book Shelf Row 3', x: 5.5, y: 0.5, z: -8, width: 5, height: 1.2, depth: 0.5, color: '#c4956a', category: 'General' },
    { shelf_id: 'BH-4', label: 'Book Shelf Row 4', x: 5.5, y: 0.5, z: -7, width: 5, height: 1.2, depth: 0.5, color: '#c4956a', category: 'General' },

    // --- Book Shelves - Vertical (right wall) ---
    { shelf_id: 'BV-1', label: 'Right Wall Shelf 1', x: 12.5, y: 0.5, z: -9, width: 0.5, height: 1.2, depth: 2.5, color: '#a07855', category: 'General' },
    { shelf_id: 'BV-2', label: 'Right Wall Shelf 2', x: 13.2, y: 0.5, z: -9, width: 0.5, height: 1.2, depth: 2.5, color: '#a07855', category: 'General' },
    { shelf_id: 'BV-3', label: 'Right Wall Shelf 3', x: 12.5, y: 0.5, z: -5, width: 0.5, height: 1.2, depth: 3, color: '#a07855', category: 'General' },
    { shelf_id: 'BV-4', label: 'Right Wall Shelf 4', x: 13.2, y: 0.5, z: -5, width: 0.5, height: 1.2, depth: 3, color: '#a07855', category: 'General' },

    // --- Book Shelves - Diagonal connector (angled shelves top-right) ---
    { shelf_id: 'BD-1', label: 'Diagonal Shelf 1', x: 9.5, y: 0.5, z: -7, width: 2.2, height: 1.2, depth: 0.5, color: '#b08968', category: 'General' },
    { shelf_id: 'BD-2', label: 'Diagonal Shelf 2', x: 10.5, y: 0.5, z: -6, width: 2, height: 1.2, depth: 0.5, color: '#b08968', category: 'General' },
    { shelf_id: 'BD-3', label: 'Diagonal Shelf 3', x: 11.5, y: 0.5, z: -5, width: 1.5, height: 1.2, depth: 0.5, color: '#b08968', category: 'General' },
]

// ===== TABLES =====
export const tablesData = [
    // Central Study Tables (upper area)
    { id: 'central-1', label: 'Central Study Table', x: 5, z: -1.5, width: 5, depth: 2, color: '#64748b' },

    // Study Room tables (bottom, 2 rows × 4 columns)
    { id: 'st-1', label: 'Study Table 1', x: 0.5, z: 3.5, width: 3, depth: 1.2, color: '#64748b' },
    { id: 'st-2', label: 'Study Table 2', x: 4.5, z: 3.5, width: 3, depth: 1.2, color: '#64748b' },
    { id: 'st-3', label: 'Study Table 3', x: 8.5, z: 3.5, width: 3, depth: 1.2, color: '#64748b' },
    { id: 'st-4', label: 'Study Table 4', x: 12, z: 3.5, width: 3, depth: 1.2, color: '#64748b' },

    { id: 'st-5', label: 'Study Table 5', x: 0.5, z: 7, width: 3, depth: 1.2, color: '#64748b' },
    { id: 'st-6', label: 'Study Table 6', x: 4.5, z: 7, width: 3, depth: 1.2, color: '#64748b' },
    { id: 'st-7', label: 'Study Table 7', x: 8.5, z: 7, width: 3, depth: 1.2, color: '#64748b' },
    { id: 'st-8', label: 'Study Table 8', x: 12, z: 7, width: 3, depth: 1.2, color: '#64748b' },
]

// ===== FEATURES (desks, etc.) =====
export const featuresData = [
    { type: 'desk', label: 'Reception Desk', x: -7, z: -1, width: 1.5, depth: 1, color: '#475569' },
    { type: 'desk', label: 'Officer Desk', x: -13, z: -1, width: 1.2, depth: 0.8, color: '#475569' },
    { type: 'rule', label: 'Rule', x: -1, z: -8.5, width: 1.5, depth: 1, color: '#94a3b8' },
]

// ===== BOOKS =====
export const booksData = [
    // Disabled Readers shelves
    { id: 1, title: 'Accessible Reading Vol. 1', author: 'Library Board', shelf_id: 'DR-1', row: 1, column: 1, year: 2020 },
    { id: 2, title: 'Large Print Classics', author: 'Various', shelf_id: 'DR-1', row: 1, column: 2, year: 2019 },
    { id: 3, title: 'Braille Literature', author: 'Library Board', shelf_id: 'DR-2', row: 1, column: 1, year: 2021 },
    { id: 4, title: 'Audio Book Collection', author: 'Various', shelf_id: 'DR-2', row: 1, column: 2, year: 2022 },

    // Horizontal book shelves
    { id: 5, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', shelf_id: 'BH-1', row: 1, column: 1, year: 1925 },
    { id: 6, title: '1984', author: 'George Orwell', shelf_id: 'BH-1', row: 1, column: 2, year: 1949 },
    { id: 7, title: 'To Kill a Mockingbird', author: 'Harper Lee', shelf_id: 'BH-1', row: 1, column: 3, year: 1960 },
    { id: 8, title: 'Pride and Prejudice', author: 'Jane Austen', shelf_id: 'BH-2', row: 1, column: 1, year: 1813 },
    { id: 9, title: 'The Hobbit', author: 'J.R.R. Tolkien', shelf_id: 'BH-2', row: 1, column: 2, year: 1937 },
    { id: 10, title: 'Harry Potter', author: 'J.K. Rowling', shelf_id: 'BH-2', row: 1, column: 3, year: 1997 },
    { id: 11, title: 'Dune', author: 'Frank Herbert', shelf_id: 'BH-3', row: 1, column: 1, year: 1965 },
    { id: 12, title: 'Brave New World', author: 'Aldous Huxley', shelf_id: 'BH-3', row: 1, column: 2, year: 1932 },
    { id: 13, title: 'Fahrenheit 451', author: 'Ray Bradbury', shelf_id: 'BH-4', row: 1, column: 1, year: 1953 },
    { id: 14, title: 'Lord of the Flies', author: 'William Golding', shelf_id: 'BH-4', row: 1, column: 2, year: 1954 },

    // Right wall vertical shelves
    { id: 15, title: 'Sapiens', author: 'Yuval Noah Harari', shelf_id: 'BV-1', row: 1, column: 1, year: 2011 },
    { id: 16, title: 'A Brief History of Time', author: 'Stephen Hawking', shelf_id: 'BV-1', row: 2, column: 1, year: 1988 },
    { id: 17, title: 'Cosmos', author: 'Carl Sagan', shelf_id: 'BV-2', row: 1, column: 1, year: 1980 },
    { id: 18, title: 'The Selfish Gene', author: 'Richard Dawkins', shelf_id: 'BV-2', row: 2, column: 1, year: 1976 },
    { id: 19, title: 'Clean Code', author: 'Robert C. Martin', shelf_id: 'BV-3', row: 1, column: 1, year: 2008 },
    { id: 20, title: 'Design Patterns', author: 'Erich Gamma', shelf_id: 'BV-3', row: 2, column: 1, year: 1994 },
    { id: 21, title: 'The Pragmatic Programmer', author: 'Andy Hunt', shelf_id: 'BV-4', row: 1, column: 1, year: 1999 },
    { id: 22, title: 'Intro to Algorithms', author: 'Thomas Cormen', shelf_id: 'BV-4', row: 2, column: 1, year: 2009 },

    // Diagonal shelves
    { id: 23, title: 'Meditations', author: 'Marcus Aurelius', shelf_id: 'BD-1', row: 1, column: 1, year: 180 },
    { id: 24, title: 'The Republic', author: 'Plato', shelf_id: 'BD-1', row: 1, column: 2, year: -375 },
    { id: 25, title: 'Atomic Habits', author: 'James Clear', shelf_id: 'BD-2', row: 1, column: 1, year: 2018 },
    { id: 26, title: 'Project Hail Mary', author: 'Andy Weir', shelf_id: 'BD-2', row: 1, column: 2, year: 2021 },
    { id: 27, title: 'The Midnight Library', author: 'Matt Haig', shelf_id: 'BD-3', row: 1, column: 1, year: 2020 },
    { id: 28, title: 'Flatland', author: 'Edwin Abbott', shelf_id: 'BD-3', row: 1, column: 2, year: 1884 },
]

// ===== CATEGORIES =====
export const categoriesData = [
    { id: 1, name: 'All', icon: '📚' },
    { id: 2, name: 'General', icon: '📖' },
    { id: 3, name: 'Disabled Readers', icon: '♿' },
]

// ===== PATHFINDING GRID =====
// 30 cols × 22 rows, 1 unit per cell
// World X: -15 to 15 → col = X + 15
// World Z: -11 to 11 → row = Z + 11
// 0 = walkable, 1 = blocked (wall/shelf/table/outside)

function generateGrid() {
    const COLS = 30
    const ROWS = 22
    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(1)) // default blocked

    // Mark walkable floor areas
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const wx = c - 15 // world X
            const wz = r - 11 // world Z

            // Upper main area: X: -10 to 14, Z: -11 to 0
            if (wx >= -10 && wx <= 14 && wz >= -11 && wz <= 0) {
                grid[r][c] = 0
            }
            // Corridor: X: -8 to -2, Z: 0 to 10
            if (wx >= -8 && wx <= -2 && wz >= 0 && wz <= 10) {
                grid[r][c] = 0
            }
            // Study room: X: -2 to 14, Z: 1 to 10
            if (wx >= -2 && wx <= 14 && wz >= 1 && wz <= 10) {
                grid[r][c] = 0
            }
            // Officer Room: X: -15 to -10, Z: -3 to 1
            if (wx >= -15 && wx <= -10 && wz >= -3 && wz <= 1) {
                grid[r][c] = 0
            }
        }
    }

    // Block shelves
    const blockRect = (x, z, w, d) => {
        for (let bz = Math.floor(z - d / 2); bz <= Math.ceil(z + d / 2); bz++) {
            for (let bx = Math.floor(x - w / 2); bx <= Math.ceil(x + w / 2); bx++) {
                const c = bx + 15
                const r = bz + 11
                if (c >= 0 && c < COLS && r >= 0 && r < ROWS) grid[r][c] = 1
            }
        }
    }

    shelvesData.forEach(s => blockRect(s.x, s.z, s.width, s.depth))
    tablesData.forEach(t => blockRect(t.x, t.z, t.width, t.depth))
    featuresData.forEach(f => blockRect(f.x, f.z, f.width, f.depth))

    return grid
}

export const mapGrid = generateGrid()
