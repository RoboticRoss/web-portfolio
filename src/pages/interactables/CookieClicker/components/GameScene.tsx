import { useEffect, useRef, type RefObject } from 'react'
import Phaser from 'phaser'

interface GameSceneProps {
  onBitClick: () => void
  bitsPerSecond: number
  selectedProgramName?: string
  codingSpeed: number
  codedCharacters: number
  currentProgramCharacterCost: number
  currentProgramRamBonus?: number
  currentProgramBitRange?: { min: number; max: number }
  isCompiling: boolean
  compileTimeRemaining: number
  isProgramming: boolean
  isAutomated: boolean
  onProgrammingProgress: (newCodedChars: number) => void
  onCompileTimeReduction: () => void
  onStartProgramming: () => void
}

const CODING_KEYWORDS = [
  'function', 'const', 'let', 'var', 'if', 'else', 'for', 'while',
  'return', 'class', 'async', 'await', 'import', 'export', 'try', 'catch',
  'void', 'int', 'string', 'boolean', 'array', 'object', 'null', 'undefined',
  'true', 'false', 'this', 'super', 'static', 'public', 'private', 'protected'
]

const COMPILE_TIME = 1000 // 1 second compile time in milliseconds

export const useGameScene = ({
  onBitClick,
  bitsPerSecond,
  selectedProgramName,
  codingSpeed,
  codedCharacters,
  currentProgramCharacterCost,
  currentProgramRamBonus,
  currentProgramBitRange,
  isCompiling,
  compileTimeRemaining,
  isProgramming,
  isAutomated,
  onProgrammingProgress,
  onCompileTimeReduction,
  onStartProgramming
}: GameSceneProps): RefObject<HTMLDivElement | null> => {
  const gameRef = useRef<HTMLDivElement>(null)
  const phaserGameRef = useRef<Phaser.Game | null>(null)
  const bitsPerSecondRef = useRef(0)
  const selectedProgramNameRef = useRef<string | undefined>(selectedProgramName)
  const buttonTextRef = useRef<Phaser.GameObjects.Text | null>(null)
  const charProgressTextRef = useRef<Phaser.GameObjects.Text | null>(null)
  const bitRewardTextRef = useRef<Phaser.GameObjects.Text | null>(null)
  
  // Programming state
  const codingSpeedRef = useRef(codingSpeed)
  const codedCharactersRef = useRef(codedCharacters)
  const currentProgramCharacterCostRef = useRef(currentProgramCharacterCost)
  const currentProgramRamBonusRef = useRef(currentProgramRamBonus)
  const currentProgramBitRangeRef = useRef(currentProgramBitRange)
  const isCompilingRef = useRef(isCompiling)
  const compileTimeRemainingRef = useRef(compileTimeRemaining)
  const isProgrammingRef = useRef(isProgramming)
  const clickSpeedBoostRef = useRef(1) // Multiplier from sequential clicks
  const lastProgressUpdateRef = useRef(0) // Throttle React state updates
  const onProgrammingProgressRef = useRef(onProgrammingProgress)
  const onCompileTimeReductionRef = useRef(onCompileTimeReduction)
  const onStartProgrammingRef = useRef(onStartProgramming)
  
  // Update refs when callbacks change
  useEffect(() => {
    onProgrammingProgressRef.current = onProgrammingProgress
    onCompileTimeReductionRef.current = onCompileTimeReduction
    onStartProgrammingRef.current = onStartProgramming
  }, [onProgrammingProgress, onCompileTimeReduction, onStartProgramming])

  useEffect(() => {
    bitsPerSecondRef.current = bitsPerSecond
  }, [bitsPerSecond])

  useEffect(() => {
    selectedProgramNameRef.current = selectedProgramName
    if (buttonTextRef.current) {
      const displayText = selectedProgramName ? `PROGRAM: ${selectedProgramName.toUpperCase()}` : 'PROGRAM'
      buttonTextRef.current.setText(displayText)
      buttonTextRef.current.setFontSize(selectedProgramName ? '24px' : '32px')
    }
    // Update bit reward text when program changes
    if (bitRewardTextRef.current && currentProgramBitRangeRef.current) {
      const { min, max } = currentProgramBitRangeRef.current
      bitRewardTextRef.current.setText(`${min}-${max} bits`)
    }
  }, [selectedProgramName])

  useEffect(() => {
    codingSpeedRef.current = codingSpeed
  }, [codingSpeed])

  useEffect(() => {
    codedCharactersRef.current = codedCharacters
    if (charProgressTextRef.current && !isCompiling) {
      const progress = Math.min(codedCharacters, currentProgramCharacterCost)
      charProgressTextRef.current.setText(`${selectedProgramName || 'PROGRAM'} / ${progress.toFixed(0)} / ${currentProgramCharacterCost} chars`)
    }
  }, [codedCharacters, currentProgramCharacterCost, selectedProgramName, isCompiling])

  useEffect(() => {
    currentProgramCharacterCostRef.current = currentProgramCharacterCost
  }, [currentProgramCharacterCost])

  useEffect(() => {
    currentProgramRamBonusRef.current = currentProgramRamBonus
  }, [currentProgramRamBonus])

  useEffect(() => {
    currentProgramBitRangeRef.current = currentProgramBitRange
  }, [currentProgramBitRange])

  useEffect(() => {
    isCompilingRef.current = isCompiling
    // Visibility is handled in the update loop based on state
  }, [isCompiling])

  useEffect(() => {
    compileTimeRemainingRef.current = compileTimeRemaining
  }, [compileTimeRemaining])

  useEffect(() => {
    isProgrammingRef.current = isProgramming
  }, [isProgramming])

  useEffect(() => {
    isAutomatedRef.current = isAutomated
  }, [isAutomated])

  useEffect(() => {
    if (!gameRef.current) return

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 500,
      height: 500,
      parent: gameRef.current,
      backgroundColor: '#000000',
      audio: {
        disableWebAudio: true
      },
      scene: {
        preload: function (this: Phaser.Scene) {
          // Create keyword text style
          this.cache.text.add('keywordStyle', {
            fontSize: '16px',
            fontFamily: 'JetBrains Mono, monospace',
            color: '#00ff00'
          })
        },
        create: function (this: Phaser.Scene) {
          const width = 500
          const height = 500
          
          // Center: Program Button Box
          const buttonBoxX = width / 2
          const buttonBoxY = height / 2
          const buttonBoxWidth = 300
          const buttonBoxHeight = 200

          // Program Button Box Background
          const buttonBoxBg = this.add.rectangle(buttonBoxX, buttonBoxY, buttonBoxWidth, buttonBoxHeight, 0x001100)
          buttonBoxBg.setStrokeStyle(2, 0x00ff00)

          // Program Button
          const currentProgramName = selectedProgramNameRef.current
          const displayText = currentProgramName ? `PROGRAM: ${currentProgramName.toUpperCase()}` : 'PROGRAM'
          const buttonText = this.add.text(buttonBoxX, buttonBoxY - 50, displayText, {
            fontSize: currentProgramName ? '24px' : '32px',
            fontFamily: 'JetBrains Mono, monospace',
            color: '#00ff00',
            fontStyle: 'bold'
          })
          buttonText.setOrigin(0.5)
          buttonTextRef.current = buttonText

          // Button subtext (changes based on state)
          const buttonSubtext = this.add.text(buttonBoxX, buttonBoxY + 50, 'CLICK TO START', {
            fontSize: '14px',
            fontFamily: 'JetBrains Mono, monospace',
            color: '#00aa00'
          })
          buttonSubtext.setOrigin(0.5)

          // Progress label (shared position, color changes based on state)
          const progressLabel = this.add.text(buttonBoxX, buttonBoxY + 25, '', {
            fontSize: '12px',
            fontFamily: 'JetBrains Mono, monospace',
            color: '#00aa00',
            fontStyle: 'bold'
          })
          progressLabel.setOrigin(0.5)
          progressLabel.setVisible(false)
          const progressLabelRef = { current: progressLabel }
          
          // Keep charProgressTextRef for compatibility but use progressLabel instead
          charProgressTextRef.current = progressLabel

          // Bit reward range text (always visible under PROGRAM label)
          const bitRewardText = this.add.text(buttonBoxX, buttonBoxY - 25, '', {
            fontSize: '11px',
            fontFamily: 'JetBrains Mono, monospace',
            color: '#00ffff'
          })
          bitRewardText.setOrigin(0.5)
          bitRewardText.setVisible(true)
          bitRewardTextRef.current = bitRewardText

          // RAM bonus text (shown if program has RAM bonus, below progress text)
          const ramBonusText = this.add.text(buttonBoxX, buttonBoxY + 38, '', {
            fontSize: '11px',
            fontFamily: 'JetBrains Mono, monospace',
            color: '#00ffff'
          })
          ramBonusText.setOrigin(0.5)
          ramBonusText.setVisible(false)
          const ramBonusTextRef = { current: ramBonusText }

          // Store buttonSubtext reference for updates
          const buttonSubtextRef = { current: buttonSubtext }

          // Coding progress bar (main bar - always visible)
          const fillBarWidth = buttonBoxWidth - 40
          const fillBarHeight = 18
          const fillBarX = buttonBoxX
          const fillBarY = buttonBoxY - 20
          
          const fillBarBg = this.add.rectangle(fillBarX, fillBarY, fillBarWidth, fillBarHeight, 0x000000)
          fillBarBg.setStrokeStyle(1, 0x00ff00)
          
          const fillBarFill = this.add.rectangle(fillBarX - fillBarWidth/2, fillBarY, 0, fillBarHeight - 2, 0x00ff00)
          fillBarFill.setOrigin(0, 0.5)

          // Compile progress bar (blue bar - always visible, right beneath main bar, 50% height)
          const compileBarWidth = buttonBoxWidth - 40
          const compileBarHeight = 9 // 50% of 18
          const compileBarX = buttonBoxX
          const compileBarY = buttonBoxY + 2
          
          const compileBarBg = this.add.rectangle(compileBarX, compileBarY, compileBarWidth, compileBarHeight, 0x000000)
          compileBarBg.setStrokeStyle(1, 0x0088ff)
          
          const compileBarFill = this.add.rectangle(compileBarX - compileBarWidth/2, compileBarY, 0, compileBarHeight - 2, 0x0088ff)
          compileBarFill.setOrigin(0, 0.5)

          // Clickable button area
          const buttonArea = this.add.rectangle(buttonBoxX, buttonBoxY, buttonBoxWidth, buttonBoxHeight, 0x000000, 0)
          buttonArea.setInteractive({ useHandCursor: true })

          // Click handler
          buttonArea.on('pointerdown', () => {
            if (isCompilingRef.current) {
              // During compiling, reduce compile time by 0.1s
              onCompileTimeReductionRef.current()
              
              // Pulse the compile bar color
              compileBarFill.setFillStyle(0x00aaff)
              this.tweens.add({
                targets: compileBarFill,
                fillColor: 0x0088ff,
                duration: 200,
                ease: 'Power2'
              })
              
              // Particle effect - small blue particles
              const particleCount = 5
              for (let i = 0; i < particleCount; i++) {
                const particleX = buttonBoxX + (Math.random() - 0.5) * (buttonBoxWidth - 40)
                const particleY = compileBarY + (Math.random() - 0.5) * compileBarHeight
                
                const particle = this.add.circle(particleX, particleY, 2, 0x00aaff)
                particle.setAlpha(0.8)
                
                const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5
                const distance = 15 + Math.random() * 10
                const endX = particleX + Math.cos(angle) * distance
                const endY = particleY + Math.sin(angle) * distance
                
                this.tweens.add({
                  targets: particle,
                  x: endX,
                  y: endY,
                  alpha: 0,
                  scale: 0,
                  duration: 300,
                  ease: 'Power2',
                  onComplete: () => particle.destroy()
                })
              }
            } else {
              // Not compiling - handle programming
              if (!isProgrammingRef.current) {
                // First click - start programming
                onStartProgrammingRef.current()
                buttonSubtextRef.current.setText('CLICK TO SPEED UP')
              } else {
                // Sequential clicks - increase speed boost
                clickSpeedBoostRef.current = Math.min(clickSpeedBoostRef.current + 0.5, 5) // Max 5x boost
              }

              // Visual feedback based on program
              const programColors: Record<string, number> = {
                'Variable': 0x001100,
                'Function': 0x001122,
                'Class': 0x110011,
                'Module': 0x110022,
                'Library': 0x220011,
                'Framework': 0x220022
              }
              const color = programColors[selectedProgramNameRef.current || ''] || 0x001100
              
              // Brief flash without tween to avoid conflicts
              buttonBoxBg.setFillStyle(color)
              this.time.delayedCall(100, () => {
                if (!isProgrammingRef.current && !isCompilingRef.current) {
                  buttonBoxBg.setFillStyle(0x001100)
                }
              })

              // Falling coding keywords
              const keywordCount = 8 + Math.floor(Math.random() * 5)
              for (let i = 0; i < keywordCount; i++) {
                const keyword = CODING_KEYWORDS[Math.floor(Math.random() * CODING_KEYWORDS.length)]
                const startX = buttonBoxX + (Math.random() - 0.5) * (buttonBoxWidth - 40)
                const startY = buttonBoxY - buttonBoxHeight/2
                
                const keywordText = this.add.text(startX, startY, keyword, {
                  fontSize: '14px',
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#00ff00'
                })
                keywordText.setOrigin(0.5)
                
                // Random horizontal movement
                const endX = startX + (Math.random() - 0.5) * 100
                const endY = height + 50
                
                this.tweens.add({
                  targets: keywordText,
                  x: endX,
                  y: endY,
                  alpha: 0,
                  rotation: (Math.random() - 0.5) * 0.5,
                  duration: 1500 + Math.random() * 500,
                  ease: 'Power2',
                  onComplete: () => keywordText.destroy()
                })
              }
            }
          })

          // Hover effect (only when not programming or compiling)
          buttonArea.on('pointerover', () => {
            if (!isCompilingRef.current && !isProgrammingRef.current) {
              buttonBoxBg.setFillStyle(0x002200)
              buttonText.setColor('#00ff88')
            }
          })

          buttonArea.on('pointerout', () => {
            if (!isCompilingRef.current && !isProgrammingRef.current) {
              buttonBoxBg.setFillStyle(0x001100)
              buttonText.setColor('#00ff00')
            }
          })

          // Programming progress update loop - both bars always visible
          this.time.addEvent({
            delay: 16, // ~60fps
            callback: () => {
              // Always keep both bars visible - never hide them
              fillBarBg.setVisible(true)
              fillBarFill.setVisible(true)
              compileBarBg.setVisible(true)
              compileBarFill.setVisible(true)
              
              if (isProgrammingRef.current && !isCompilingRef.current) {
                // Update coded characters based on coding speed and click boost
                const speedPerFrame = (codingSpeedRef.current * clickSpeedBoostRef.current) / 60 // Convert per second to per frame
                const newCoded = codedCharactersRef.current + speedPerFrame
                const maxChars = currentProgramCharacterCostRef.current
                
                // Decay click boost slightly over time
                clickSpeedBoostRef.current = Math.max(1, clickSpeedBoostRef.current * 0.9995)
                
                // Clamp to max
                const clampedCoded = Math.min(newCoded, maxChars)
                codedCharactersRef.current = clampedCoded
                
                // Update coding bar visual (every frame for smooth animation)
                const progressPercent = (clampedCoded / maxChars) * 100
                const fillWidth = (progressPercent / 100) * (fillBarWidth - 2)
                fillBarFill.width = fillWidth
                
                // Keep compile bar empty during programming
                compileBarFill.width = 0
                
                // Update character progress text (every frame) - show current value
                if (charProgressTextRef.current) {
                  charProgressTextRef.current.setVisible(true)
                  charProgressTextRef.current.setText(`${clampedCoded.toFixed(0)} / ${maxChars} chars`)
                }
                
                // Show RAM bonus if applicable
                if (ramBonusTextRef.current && currentProgramRamBonusRef.current && currentProgramRamBonusRef.current > 0) {
                  ramBonusTextRef.current.setVisible(true)
                  ramBonusTextRef.current.setText(`RAM: +${currentProgramRamBonusRef.current}%`)
                } else if (ramBonusTextRef.current) {
                  ramBonusTextRef.current.setVisible(false)
                }
                
                // Bit reward is always visible, update it during programming
                if (bitRewardTextRef.current && currentProgramBitRangeRef.current) {
                  const { min, max } = currentProgramBitRangeRef.current
                  bitRewardTextRef.current.setText(`${min}-${max} bits`)
                }
                
                // Throttle React state updates to avoid excessive re-renders (every 100ms)
                const now = Date.now()
                if (now - lastProgressUpdateRef.current >= 100) {
                  onProgrammingProgressRef.current(clampedCoded)
                  lastProgressUpdateRef.current = now
                }
              } else if (isCompilingRef.current) {
                // During compiling - keep coding bar full, fill compile bar smoothly
                const maxChars = currentProgramCharacterCostRef.current
                fillBarFill.width = fillBarWidth - 2 // Keep coding bar full
                
                // Update compile progress bar (smooth animation every frame - interpolate for extra smoothness)
                const compileProgress = ((COMPILE_TIME - compileTimeRemainingRef.current) / COMPILE_TIME) * 100
                const targetFillWidth = (compileProgress / 100) * (compileBarWidth - 2)
                // Smooth interpolation for extra smoothness
                const currentWidth = compileBarFill.width
                const smoothWidth = currentWidth + (targetFillWidth - currentWidth) * 0.2
                compileBarFill.width = smoothWidth
                
                // Update progress label - blue color for compiling
                if (progressLabelRef.current) {
                  progressLabelRef.current.setVisible(true)
                  progressLabelRef.current.setColor('#0088ff')
                  progressLabelRef.current.setText('COMPILING...')
                }
                
                // Bit reward is always visible, update it during compiling
                if (bitRewardTextRef.current && currentProgramBitRangeRef.current) {
                  const { min, max } = currentProgramBitRangeRef.current
                  bitRewardTextRef.current.setText(`${min}-${max} bits`)
                }
                
                // Hide RAM text during compiling
                if (ramBonusTextRef.current) {
                  ramBonusTextRef.current.setVisible(false)
                }
              } else {
                // Not programming or compiling - reset both bars to empty
                fillBarFill.width = 0
                compileBarFill.width = 0
                clickSpeedBoostRef.current = 1
                
                // Hide progress label
                if (progressLabelRef.current) {
                  progressLabelRef.current.setVisible(false)
                  progressLabelRef.current.setText('')
                }
                if (bitRewardTextRef.current) {
                  bitRewardTextRef.current.setVisible(false)
                }
                if (ramBonusTextRef.current) {
                  ramBonusTextRef.current.setVisible(false)
                }
                if (buttonSubtextRef.current) {
                  buttonSubtextRef.current.setText('CLICK TO START')
                }
              }
            },
            loop: true
          })

          // Auto-processor particles
          this.time.addEvent({
            delay: 100,
            callback: () => {
              const currentBps = bitsPerSecondRef.current
              if (currentBps > 0 && Math.random() < 0.1) {
                const x = buttonBoxX + (Math.random() - 0.5) * buttonBoxWidth
                const y = buttonBoxY
                const particle = this.add.rectangle(x, y, 3, 3, 0x00ff00)
                particle.setAlpha(0.6)
                
                this.tweens.add({
                  targets: particle,
                  y: y - 40,
                  alpha: 0,
                  duration: 600,
                  onComplete: () => particle.destroy()
                })
              }
            },
            loop: true
          })

          // Terminal-style scanlines effect
          const scanlines = this.add.graphics()
          scanlines.lineStyle(1, 0x00ff00, 0.05)
          for (let y = 0; y < height; y += 2) {
            scanlines.moveTo(0, y)
            scanlines.lineTo(width, y)
          }
          scanlines.setDepth(100)
        }
      }
    }

    phaserGameRef.current = new Phaser.Game(config)

    return () => {
      if (phaserGameRef.current) {
        phaserGameRef.current.destroy(true)
        phaserGameRef.current = null
      }
    }
  }, [
    onBitClick,
    selectedProgramName,
    codingSpeed,
    currentProgramCharacterCost
    // Note: codedCharacters, isCompiling, compileTimeRemaining, isProgramming are tracked via refs
    // Note: Callbacks are also tracked via refs to avoid recreating the scene
  ])

  return gameRef
}

