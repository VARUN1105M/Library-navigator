import { useState, useCallback, useEffect, useRef } from 'react'
import MapScene from './components/MapScene'
import BookSearch from './components/BookSearch'
import ShelfInfo from './components/ShelfInfo'
import Minimap from './components/Minimap'
import ZoomControls from './components/ZoomControls'
import LoginModal from './components/LoginModal'
import AddBookModal from './components/AddBookModal'
import { shelvesData, booksData } from './data/libraryData'
import { findPath, getEntrancePosition } from './logic/pathfinding'

/* ================== MOVEMENT HOOK (Inline for Simplicity) ================== */
import { worldToGrid } from './logic/pathfinding'
import { mapGrid } from './data/libraryData'

function useUserMovement(initialPosition) {
  const [position, setPosition] = useState(initialPosition)
  const pressedKeys = useRef(new Set())
  const rafRef = useRef()
  const moveRef = useRef({ x: 0, z: 0 })

  useEffect(() => {
    const handleKeyDown = (e) => pressedKeys.current.add(e.key.toLowerCase())
    const handleKeyUp = (e) => pressedKeys.current.delete(e.key.toLowerCase())

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    let lastTime = performance.now()

    const loop = (time) => {
      const delta = (time - lastTime) / 16.67 // normalize to ~60fps
      lastTime = time

      let dx = 0
      let dz = 0
      const speed = 0.15 * delta

      if (pressedKeys.current.has('w') || pressedKeys.current.has('arrowup')) dz -= speed
      if (pressedKeys.current.has('s') || pressedKeys.current.has('arrowdown')) dz += speed
      if (pressedKeys.current.has('a') || pressedKeys.current.has('arrowleft')) dx -= speed
      if (pressedKeys.current.has('d') || pressedKeys.current.has('arrowright')) dx += speed

      dx += moveRef.current.x * speed
      dz += moveRef.current.z * speed

      if (Math.abs(dx) > 0.001 || Math.abs(dz) > 0.001) {
        setPosition(prev => {
          const nextX = prev.x + dx
          const nextZ = prev.z + dz

          const { col, row } = worldToGrid(nextX, nextZ)

          if (row < 0 || row >= mapGrid.length || col < 0 || col >= mapGrid[0].length) return prev

          if (mapGrid[row][col] === 0) {
            return { x: nextX, z: nextZ }
          }

          const xOnly = worldToGrid(nextX, prev.z)
          if (mapGrid[xOnly.row]?.[xOnly.col] === 0) return { x: nextX, z: prev.z }

          const zOnly = worldToGrid(prev.x, nextZ)
          if (mapGrid[zOnly.row]?.[zOnly.col] === 0) return { x: prev.x, z: nextZ }

          return prev
        })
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

  const setJoystick = (x, z) => { moveRef.current = { x, z } }

  return { position, setPosition, setJoystick }
}

export default function App() {
  const [user, setUser] = useState(null)
  const [books, setBooks] = useState(booksData)
  const [selectedBook, setSelectedBook] = useState(null)
  const [highlightedShelfId, setHighlightedShelfId] = useState(null)
  const [highlightedRow, setHighlightedRow] = useState(null) // Precision highlighting
  const [selectedShelfId, setSelectedShelfId] = useState(null)
  const [pathPoints, setPathPoints] = useState(null)
  const [cameraTarget, setCameraTarget] = useState(null)
  const [showInfo, setShowInfo] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const [showAddBook, setShowAddBook] = useState(false)
  const [showNav, setShowNav] = useState(false)

  const { position: userPosition, setPosition: setUserPosition, setJoystick } = useUserMovement(getEntrancePosition())

  const handleLogin = (userData) => { setUser(userData); setShowWelcome(true) }

  const handleBookSelect = useCallback((book) => {
    setSelectedBook(book)
    setHighlightedShelfId(book.shelf_id)
    setHighlightedRow(book.row) // Identify specific level
    setSelectedShelfId(book.shelf_id)
    setShowInfo(true)
    setShowWelcome(false)
    const shelf = shelvesData.find(s => s.shelf_id === book.shelf_id)
    if (shelf) setCameraTarget({ x: shelf.x, z: shelf.z })
  }, [])

  const handleShelfClick = useCallback((shelf) => {
    setSelectedShelfId(shelf.shelf_id)
    setHighlightedShelfId(shelf.shelf_id)
    setHighlightedRow(null) // Selecting rack generally clears specific row highlight
    setShowInfo(true)
    setShowWelcome(false)
    setCameraTarget({ x: shelf.x, z: shelf.z })
  }, [])

  const handleNavigate = useCallback((shelf) => {
    const path = findPath(userPosition.x, userPosition.z, shelf.x, shelf.z)
    setPathPoints(path)
    setCameraTarget({ x: shelf.x, z: shelf.z })
    setShowNav(true)
  }, [userPosition])

  const handleCloseInfo = useCallback(() => {
    setShowInfo(false); setSelectedShelfId(null); setHighlightedRow(null); setPathPoints(null); setShowNav(false)
  }, [])

  const handleAddBook = (book) => {
    setBooks([...books, { id: books.length + 1, ...book }])
    setShowAddBook(false)
  }

  const startWalking = () => {
    if (!pathPoints || pathPoints.length < 2) return
    let idx = 0
    const interval = setInterval(() => {
      if (idx >= pathPoints.length) {
        clearInterval(interval)
        return
      }
      setUserPosition({ x: pathPoints[idx].x, z: pathPoints[idx].z })
      idx++
    }, 50)
    setShowNav(false)
  }

  const joystickRef = useRef(null)
  const handleTouchStart = (e) => {
    e.preventDefault(); handleTouchMove(e)
  }
  const handleTouchMove = (e) => {
    const touch = e.touches[0]
    const rect = joystickRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (touch.clientX - cx) / (rect.width / 2)
    const dy = (touch.clientY - cy) / (rect.height / 2)
    setJoystick(Math.max(-1, Math.min(1, dx)), Math.max(-1, Math.min(1, dy)))
  }
  const handleTouchEnd = () => setJoystick(0, 0)

  useEffect(() => { if (showWelcome) setTimeout(() => setShowWelcome(false), 8000) }, [showWelcome])

  if (!user) return <div className="relative w-full h-full bg-[#0f172a]"><div className="absolute inset-0 opacity-30 blur-sm"><MapScene /></div><LoginModal onLogin={handleLogin} /></div>

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0f172a] text-white font-sans">
      <div className="absolute inset-0 z-0">
        <MapScene
          highlightedShelfId={highlightedShelfId}
          highlightedRow={highlightedRow}
          selectedShelfId={selectedShelfId}
          pathPoints={pathPoints}
          userPosition={userPosition}
          cameraTarget={cameraTarget}
          onShelfClick={handleShelfClick}
          books={books}
        />
      </div>

      <div className="absolute top-0 left-0 right-0 z-20 p-4 pointer-events-none flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="glass-panel px-4 py-2 pointer-events-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">LibNav</h1>
            <p className="text-[10px] text-gray-400 -mt-0.5">{user.role === 'admin' ? 'Admin Mode' : 'Reader View'}</p>
          </div>
        </div>
        <div className="w-full md:max-w-md pointer-events-auto shadow-2xl glass-panel p-2"><BookSearch onBookSelect={handleBookSelect} books={books} /></div>
        <div className="hidden md:flex pointer-events-auto gap-3">
          {user.role === 'admin' && <button onClick={() => setShowAddBook(true)} className="glass-panel px-4 py-2 flex items-center gap-2 hover:bg-white/10 text-cyan-400 font-bold text-sm">Add Book</button>}
          <button onClick={() => setUser(null)} className="glass-panel px-3 py-2 text-red-400 hover:text-red-300">Logout</button>
        </div>
      </div>

      {user.role === 'admin' && <button onClick={() => setShowAddBook(true)} className="md:hidden absolute bottom-32 right-4 z-30 w-12 h-12 rounded-full bg-cyan-600 shadow-lg flex items-center justify-center text-white pointer-events-auto">+</button>}
      {showAddBook && <AddBookModal shelves={shelvesData} onAdd={handleAddBook} onClose={() => setShowAddBook(false)} />}

      {showInfo && selectedShelfId && (
        <div className="absolute left-0 bottom-0 w-full md:w-80 md:left-4 md:top-24 md:bottom-auto z-30 animate-fade-in-up pointer-events-auto">
          <div className="bg-[#0f172a]/95 backdrop-blur-xl border-t md:border border-white/10 p-5 rounded-t-2xl md:rounded-2xl shadow-2xl md:max-h-[80vh] overflow-y-auto">
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4 md:hidden"></div>
            <ShelfInfo shelfId={selectedShelfId} books={books} onNavigate={handleNavigate} onClose={handleCloseInfo} />
          </div>
        </div>
      )}

      <div className="absolute right-4 bottom-24 md:bottom-32 z-20 flex flex-col gap-2 pointer-events-auto"><ZoomControls /></div>
      <div className="hidden md:block absolute right-4 bottom-4 z-20 pointer-events-auto">
        <Minimap userPosition={userPosition} highlightedShelfId={highlightedShelfId} selectedShelfId={selectedShelfId} pathPoints={pathPoints} />
      </div>

      {showNav && pathPoints && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 animate-bounce pointer-events-auto">
          <button onClick={startWalking} className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-full font-bold shadow-lg shadow-green-500/30 flex items-center gap-2 transform transition-all active:scale-95">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
            Start Walking
          </button>
        </div>
      )}

      <div className="md:hidden absolute bottom-4 left-4 z-30 pointer-events-auto">
        <div
          ref={joystickRef}
          className="w-24 h-24 rounded-full bg-white/10 border-2 border-white/20 backdrop-blur-sm shadow-xl relative touch-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-10 h-10 rounded-full bg-cyan-500/50 shadow-inner"></div>
          </div>
          <div className="absolute bottom-full left-0 w-full text-center text-[10px] text-gray-400 mb-1">Move</div>
        </div>
      </div>
    </div>
  )
}
