import React from 'react'

interface MainControlsProps {
  isPlaying: boolean
  onPlayPause: () => void
  onReset: () => void
}

export const MainControls: React.FC<MainControlsProps> = ({
  isPlaying,
  onPlayPause,
  onReset
}) => {
  return (
    <div className="main-controls-container">
      <div className="main-controls-column">
        <button
          className={`main-button ${isPlaying ? 'pause' : 'play'}`}
          onClick={onPlayPause}
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button className="main-button reset small" onClick={onReset}>
          Reset
        </button>
      </div>
    </div>
  )
}

interface SliderControlsProps {
  speed: number
  showGrid: boolean
  drawMode: 'alive' | 'dead'
  onSpeedChange: (speed: number) => void
  onShowGridChange: (show: boolean) => void
  onDrawModeChange: (mode: 'alive' | 'dead') => void
}

export const SliderControls: React.FC<SliderControlsProps> = ({
  speed,
  showGrid,
  drawMode,
  onSpeedChange,
  onShowGridChange,
  onDrawModeChange
}) => {
  const speedMultipliers = [
    { label: '0.25x', value: 400 },
    { label: '0.5x', value: 200 },
    { label: '1.0x', value: 100 },
    { label: '2.0x', value: 50 },
    { label: '5.0x', value: 20 }
  ]

  return (
    <div className="slider-controls-container">
      <div className="control-group">
        <label className="speed-label">Speed:</label>
        <div className="speed-buttons">
          {speedMultipliers.map(({ label, value }) => (
            <button
              key={value}
              className={`speed-button ${speed === value ? 'active' : ''}`}
              onClick={() => onSpeedChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="control-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={showGrid}
            onChange={(e) => onShowGridChange(e.target.checked)}
          />
          <span>Show Grid</span>
        </label>
      </div>

      <div className="control-group">
        <label className="switch-label">Draw Mode:</label>
        <div className="draw-mode-switch">
          <button
            className={`switch-button ${drawMode === 'alive' ? 'active' : ''}`}
            onClick={() => onDrawModeChange('alive')}
          >
            Draw
          </button>
          <button
            className={`switch-button ${drawMode === 'dead' ? 'active' : ''}`}
            onClick={() => onDrawModeChange('dead')}
          >
            Erase
          </button>
        </div>
      </div>
    </div>
  )
}
