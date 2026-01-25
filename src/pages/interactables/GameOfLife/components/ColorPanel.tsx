import React from 'react'
import { type ColorRGB } from '../types'

interface ColorPanelProps {
  aliveColor: ColorRGB
  deadColor: ColorRGB
  gridColor: ColorRGB
  onAliveColorChange: (color: ColorRGB) => void
  onDeadColorChange: (color: ColorRGB) => void
  onGridColorChange: (color: ColorRGB) => void
}

// Helper function to convert RGB to hex
function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }).join('')
}

// Helper function to convert hex to RGB
function hexToRgb(hex: string): ColorRGB {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 }
}

export const ColorPanel: React.FC<ColorPanelProps> = ({
  aliveColor,
  deadColor,
  gridColor,
  onAliveColorChange,
  onDeadColorChange,
  onGridColorChange
}) => {
  return (
    <div className="settings-section">
      <h3>Colors</h3>
      <div className="color-controls">
        <div className="color-control">
          <label>Alive Cells</label>
          <div className="color-picker-wrapper">
            <input
              type="color"
              value={rgbToHex(aliveColor.r, aliveColor.g, aliveColor.b)}
              onChange={(e) => onAliveColorChange(hexToRgb(e.target.value))}
              className="color-picker"
            />
          </div>
        </div>

        <div className="color-control">
          <label>Dead Cells</label>
          <div className="color-picker-wrapper">
            <input
              type="color"
              value={rgbToHex(deadColor.r, deadColor.g, deadColor.b)}
              onChange={(e) => onDeadColorChange(hexToRgb(e.target.value))}
              className="color-picker"
            />
          </div>
        </div>

        <div className="color-control">
          <label>Grid Lines</label>
          <div className="color-picker-wrapper">
            <input
              type="color"
              value={rgbToHex(gridColor.r, gridColor.g, gridColor.b)}
              onChange={(e) => onGridColorChange(hexToRgb(e.target.value))}
              className="color-picker"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
