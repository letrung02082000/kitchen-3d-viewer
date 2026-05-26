import { Suspense, useRef, useState } from 'react'
import KitchenScene, { type SceneHandle } from './scene/KitchenScene'
import { PRESETS } from './scene/CameraPresets'
import './App.css'

export default function App() {
  const sceneRef = useRef<SceneHandle>(null)
  const [nightMode, setNightMode] = useState(false)
  const [showDecor, setShowDecor] = useState(true)
  const [wireframe, setWireframe] = useState(false)
  const [tooltip, setTooltip] = useState<{
    text: string
    x: number
    y: number
  } | null>(null)

  return (
    <>
      <header className="app-header">
        <span className="logo">◰</span>
        <h1>Bếp Hàn Quốc — 3D Viewer</h1>
      </header>

      <aside className="panel panel-left">
        <div className="panel-title">Góc nhìn</div>
        {PRESETS.map((p) => (
          <button
            key={p.id}
            className="btn"
            onClick={() => sceneRef.current?.applyPreset(p)}
          >
            {p.label}
          </button>
        ))}
      </aside>

      <aside className="panel panel-right">
        <div className="panel-title">Chế độ</div>
        <button
          className={`btn ${nightMode ? 'active' : ''}`}
          onClick={() => setNightMode((v) => !v)}
        >
          {nightMode ? '☾ Ban đêm' : '☀ Ban ngày'}
        </button>
        <button
          className={`btn ${showDecor ? '' : 'active'}`}
          onClick={() => setShowDecor((v) => !v)}
        >
          {showDecor ? 'Ẩn đồ trang trí' : 'Hiện đồ trang trí'}
        </button>
        <button
          className={`btn ${wireframe ? 'active' : ''}`}
          onClick={() => setWireframe((v) => !v)}
        >
          {wireframe ? 'Tắt wireframe' : 'Wireframe'}
        </button>
      </aside>

      <footer className="app-footer">
        Kitchen 3D Viewer · 2026 · Three.js + R3F · click vào vật thể để xem thông tin
      </footer>

      <Suspense fallback={<Loading />}>
        <KitchenScene
          ref={sceneRef}
          nightMode={nightMode}
          showDecor={showDecor}
          wireframe={wireframe}
          onObjectClick={(text, screen) =>
            text
              ? setTooltip({ text, x: screen.x, y: screen.y })
              : setTooltip(null)
          }
        />
      </Suspense>

      {tooltip && (
        <div
          className="tooltip"
          style={{ left: tooltip.x + 14, top: tooltip.y + 14 }}
          onClick={() => setTooltip(null)}
        >
          {tooltip.text}
        </div>
      )}
    </>
  )
}

function Loading() {
  return (
    <div className="loading">
      <div className="spinner" />
      <span>Đang khởi tạo scene 3D…</span>
    </div>
  )
}
