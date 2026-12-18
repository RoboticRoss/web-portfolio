import React, { useEffect, useState, useCallback, useMemo } from 'react'
import Navbar from '../../../components/layout/Navbar'
import Footer from '../../../components/layout/Footer'
import { useGameScene } from './components/GameScene'
import { TabsPanel } from './components/TabsPanel'
import { HARDWARE_UPGRADES, PROGRAMS, calculateHardwareCost } from './data/upgrades'
import { type Upgrade } from './types'
import { formatBits } from './utils/formatters'
import './IdleGame.css'

const COMPILE_TIME = 1000 // Fixed 1 second compile time in milliseconds

const IdleGame = () => {
  useEffect(() => {
    document.title = 'Idle Game | Ross Goldbaum'
  }, [])

  const [bits, setBits] = useState(0)
  const [progress, setProgress] = useState(0)
  const [unlockedTier, setUnlockedTier] = useState(0) // Track which hardware tier is unlocked (0 = first upgrade)
  const [unlockedProgramTier, setUnlockedProgramTier] = useState(0) // Track which program tier is unlocked
  const [activeTab, setActiveTab] = useState<'hardware' | 'software'>('hardware')
  
  // Hardware ownership tracking
  const [hardwareOwnership, setHardwareOwnership] = useState<Map<number, number>>(new Map())
  
  // Program selection and ownership
  const [selectedProgram, setSelectedProgram] = useState<number | null>(0) // Start with first program (Variable)
  const [purchasedPrograms, setPurchasedPrograms] = useState<Set<number>>(new Set([0])) // First program is free
  const [automatedPrograms, setAutomatedPrograms] = useState<Set<number>>(new Set()) // Programs that run automatically
  
  // Coding speed (characters per second)
  const [codingSpeed, setCodingSpeed] = useState(1) // Default: 1 char/sec
  
  // Program coding progress
  const [codedCharacters, setCodedCharacters] = useState(0) // Characters coded for current program
  const [isCompiling, setIsCompiling] = useState(false) // Whether currently compiling
  const [compileTimeRemaining, setCompileTimeRemaining] = useState(COMPILE_TIME) // Remaining compile time in ms
  const [isProgramming, setIsProgramming] = useState(false) // Whether currently programming (clicked to start)
  
  // RAM bonuses (additive percentage boosts)
  const [ramBonuses, setRamBonuses] = useState(0) // Total RAM bonus percentage

  // Debug: Give bits for playtesting
  const [debugBitsInput, setDebugBitsInput] = useState('')
  
  const handleGiveBits = () => {
    const amount = parseInt(debugBitsInput, 10)
    if (!isNaN(amount) && amount > 0) {
      setBits(prev => prev + amount)
      setDebugBitsInput('')
    }
  }

  // Calculate total BPS from hardware ownership
  const baseBitsPerSecond = useMemo(() => {
    let total = 0
    hardwareOwnership.forEach((count, tier) => {
      const upgrade = HARDWARE_UPGRADES[tier]
      if (upgrade) {
        total += upgrade.bps * count
      }
    })
    return total
  }, [hardwareOwnership])

  // Calculate effective BPS with RAM bonuses (additive)
  const effectiveBitsPerSecond = useMemo(() => {
    return baseBitsPerSecond * (1 + ramBonuses / 100)
  }, [baseBitsPerSecond, ramBonuses])

  // Handle coding speed upgrade (2x multiplier per click)
  const handleCodingSpeedUpgrade = useCallback(() => {
    setCodingSpeed(prev => prev * 2)
  }, [])

  // Memoize onBitClick to prevent Phaser game from reinitializing
  // Now it uses the selected program to give random bits
  const handleBitClick = useCallback(() => {
    if (selectedProgram === null) return
    
    const program = PROGRAMS[selectedProgram]
    if (!program) return
    
    // Generate random bits within the program's range
    const bitReward = Math.floor(Math.random() * (program.bitRange.max - program.bitRange.min + 1)) + program.bitRange.min
    setBits(prev => prev + bitReward)
    
    // Add RAM bonus if applicable (1% per full bar, additive)
    if (program.ramBonus > 0) {
      setRamBonuses(prev => prev + program.ramBonus)
    }
  }, [selectedProgram])

  const selectedProgramName = selectedProgram !== null ? PROGRAMS[selectedProgram]?.name : undefined

  // Get current program's character cost
  const currentProgramCharacterCost = useMemo(() => {
    if (selectedProgram === null) return 0
    const program = PROGRAMS[selectedProgram]
    return program ? program.characterCost : 0
  }, [selectedProgram])

  // Get current program's RAM bonus
  const currentProgramRamBonus = useMemo(() => {
    if (selectedProgram === null) return undefined
    const program = PROGRAMS[selectedProgram]
    return program ? program.ramBonus : undefined
  }, [selectedProgram])

  // Get current program's bit range
  const currentProgramBitRange = useMemo(() => {
    if (selectedProgram === null) return undefined
    const program = PROGRAMS[selectedProgram]
    return program ? program.bitRange : undefined
  }, [selectedProgram])

  // Check if current program is automated
  const isCurrentProgramAutomated = useMemo(() => {
    if (selectedProgram === null) return false
    return automatedPrograms.has(selectedProgram)
  }, [selectedProgram, automatedPrograms])

  // Handle programming progress updates (called from GameScene)
  const handleProgrammingProgress = useCallback((newCodedChars: number) => {
    setCodedCharacters(newCodedChars)
    
    if (newCodedChars >= currentProgramCharacterCost && !isCompiling) {
      // Program is complete, start compiling
      setIsCompiling(true)
      setCompileTimeRemaining(COMPILE_TIME)
      setIsProgramming(false)
    }
  }, [currentProgramCharacterCost, isCompiling])

  // Handle compile time reduction (called from GameScene)
  const handleCompileTimeReduction = useCallback(() => {
    if (isCompiling) {
      setCompileTimeRemaining(prev => Math.max(0, prev - 100))
    }
  }, [isCompiling])

  const gameRef = useGameScene({
    onBitClick: handleBitClick,
    bitsPerSecond: effectiveBitsPerSecond,
    selectedProgramName,
    codingSpeed,
    codedCharacters,
    currentProgramCharacterCost,
    currentProgramRamBonus,
    currentProgramBitRange,
    isCompiling,
    compileTimeRemaining,
    isProgramming: isProgramming || isCurrentProgramAutomated,
    onProgrammingProgress: handleProgrammingProgress,
    onCompileTimeReduction: handleCompileTimeReduction,
    onStartProgramming: () => setIsProgramming(true)
  })

  // Handle compile completion
  useEffect(() => {
    if (isCompiling && compileTimeRemaining <= 0) {
      // Compile complete, give bits and reset
      const program = PROGRAMS[selectedProgram!]
      if (program) {
        const bitReward = Math.floor(Math.random() * (program.bitRange.max - program.bitRange.min + 1)) + program.bitRange.min
        setBits(prevBits => prevBits + bitReward)
        
        // Add RAM bonus if applicable
        if (program.ramBonus > 0) {
          setRamBonuses(prev => prev + program.ramBonus)
        }
      }
      setCodedCharacters(0)
      setIsCompiling(false)
      setCompileTimeRemaining(COMPILE_TIME)
    }
  }, [isCompiling, compileTimeRemaining, selectedProgram])

  // Update compile time countdown
  useEffect(() => {
    if (!isCompiling) return
    
    const interval = setInterval(() => {
      setCompileTimeRemaining(prev => {
        const newTime = prev - 100
        if (newTime <= 0) {
          return 0
        }
        return newTime
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isCompiling])

  // Reset coding progress when program changes
  useEffect(() => {
    setCodedCharacters(0)
    setIsCompiling(false)
    setIsProgramming(false)
    setCompileTimeRemaining(COMPILE_TIME)
  }, [selectedProgram])

  // Handle automation purchase
  const handleAutomateProgram = (index: number) => {
    const program = PROGRAMS[index]
    if (!program) return
    
    // Check if already automated
    if (automatedPrograms.has(index)) return
    
    // Check if program is purchased
    if (!purchasedPrograms.has(index)) return
    
    // Automation costs 4x the base cost
    const automationCost = program.cost * 4
    
    if (bits >= automationCost) {
      setBits(prev => prev - automationCost)
      setAutomatedPrograms(prev => new Set([...prev, index]))
    }
  }

  // Update big progress bar based on bits (unchanged)
  const MAX_PROGRESS = 1000000 // 1 million bits to fill the progress bar (1 GB for display)
  useEffect(() => {
    const newProgress = Math.min((bits / MAX_PROGRESS) * 100, 100)
    setProgress(newProgress)
  }, [bits])

  // Unlock hardware tiers when user has 1/3 of the cost
  useEffect(() => {
    if (unlockedTier < HARDWARE_UPGRADES.length - 1) {
      const nextTier = unlockedTier + 1
      const nextUpgrade = HARDWARE_UPGRADES[nextTier]
      if (nextUpgrade) {
        const unlockThreshold = nextUpgrade.baseCost / 3
        if (bits >= unlockThreshold) {
          setUnlockedTier(nextTier)
        }
      }
    }
  }, [bits, unlockedTier])

  // Unlock program tiers when user has 1/3 of the cost
  useEffect(() => {
    if (unlockedProgramTier < PROGRAMS.length - 1) {
      const nextTier = unlockedProgramTier + 1
      const nextProgram = PROGRAMS[nextTier]
      if (nextProgram && nextProgram.cost > 0) {
        const unlockThreshold = nextProgram.cost / 3
        if (bits >= unlockThreshold) {
          setUnlockedProgramTier(nextTier)
        }
      }
    }
  }, [bits, unlockedProgramTier])

  // Auto-processor logic (with RAM bonuses)
  useEffect(() => {
    if (effectiveBitsPerSecond <= 0) return

    const interval = setInterval(() => {
      setBits(prev => prev + effectiveBitsPerSecond)
    }, 1000)

    return () => clearInterval(interval)
  }, [effectiveBitsPerSecond])

  const handleHardwareUpgrade = (upgrade: Upgrade, tier: number) => {
    const owned = hardwareOwnership.get(tier) || 0
    const currentCost = calculateHardwareCost(upgrade.baseCost, owned)
    
    if (bits >= currentCost && tier <= unlockedTier) {
      setBits(prev => prev - currentCost)
      setHardwareOwnership(prev => {
        const newMap = new Map(prev)
        newMap.set(tier, (newMap.get(tier) || 0) + 1)
        return newMap
      })
      
      // Unlock the next tier when an upgrade is purchased
      if (tier === unlockedTier && unlockedTier < HARDWARE_UPGRADES.length - 1) {
        setUnlockedTier(prev => prev + 1)
      }
    }
  }

  const handleLaunch = () => {
    // Rick roll!
    window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ', '_blank')
  }

  const handleSelectProgram = (index: number) => {
    const program = PROGRAMS[index]
    if (!program) return
    
    // Check if program is already purchased
    if (purchasedPrograms.has(index)) {
      // Already purchased, switch to it for free
      setSelectedProgram(index)
      return
    }
    
    // Check if program is unlocked
    if (index > unlockedProgramTier) return
    
    // If program costs bits, check affordability and purchase
    if (program.cost > 0) {
      if (bits >= program.cost) {
        setBits(prev => prev - program.cost)
        setPurchasedPrograms(prev => new Set([...prev, index]))
        setSelectedProgram(index)
        
        // Unlock the next tier when a program is purchased
        if (index === unlockedProgramTier && unlockedProgramTier < PROGRAMS.length - 1) {
          setUnlockedProgramTier(prev => prev + 1)
        }
      }
    } else {
      // Free program, just select it (already in purchasedPrograms)
      setSelectedProgram(index)
    }
  }

  return (
    <div className="idle-game-page">
      <Navbar />
      <div className="idle-game-container">
        <div className="idle-game-header">
          <h1 className="terminal-title">&gt; SYSTEM_INIT.exe</h1>
          <div className="bit-stats">
            <div className="bit-count">
              <span className="stat-label">BITS:</span>
              <span className="stat-value">{formatBits(bits)}</span>
            </div>
            <div className="bit-rate">
              <span className="stat-label">BPS:</span>
              <span className="stat-value">{formatBits(effectiveBitsPerSecond)}/s</span>
            </div>
            <div className="coding-speed">
              <span className="stat-label">
                CODING:
                <span className="help-tooltip-wrapper">
                  <span className="help-icon">?</span>
                  <span className="help-tooltip">
                    Coding speed determines how fast your program's progress bar fills up. 
                    Click the 2x button to double your coding speed. Sequential clicks while 
                    programming will temporarily boost the speed even further.
                  </span>
                </span>
              </span>
              <span className="stat-value">{codingSpeed.toFixed(1)} char/s</span>
              <button 
                className="coding-speed-upgrade"
                onClick={handleCodingSpeedUpgrade}
                title="Double coding speed (2x)"
              >
                2x
              </button>
            </div>
            {ramBonuses > 0 && (
              <div className="ram-bonus">
                <span className="stat-label">
                  RAM:
                  <span className="help-tooltip-wrapper">
                    <span className="help-icon">?</span>
                    <span className="help-tooltip">
                      RAM bonuses are percentage boosts to your total Bits Per Second (BPS). 
                      Each completed program with a RAM bonus adds to your total RAM bonus, 
                      which multiplies your hardware BPS. RAM bonuses stack additively.
                    </span>
                  </span>
                </span>
                <span className="stat-value">+{ramBonuses.toFixed(1)}%</span>
              </div>
            )}
          </div>
          <div className="debug-panel">
            <span className="debug-label">[DEBUG]</span>
            <input
              type="number"
              className="debug-input"
              placeholder="Bits amount"
              value={debugBitsInput}
              onChange={(e) => setDebugBitsInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleGiveBits()
                }
              }}
              min="1"
            />
            <button className="debug-button" onClick={handleGiveBits}>
              GIVE BITS
            </button>
          </div>
        </div>

        <div className="main-content-layout">
          <div className="game-layout">
            <div className="game-wrapper">
              <div ref={gameRef} className="phaser-game"></div>
            </div>
            
            <TabsPanel
              activeTab={activeTab}
              onTabChange={setActiveTab}
              hardwareUpgrades={HARDWARE_UPGRADES}
              programs={PROGRAMS}
              bits={bits}
              unlockedTier={unlockedTier}
              unlockedProgramTier={unlockedProgramTier}
              hardwareOwnership={hardwareOwnership}
              selectedProgram={selectedProgram}
              purchasedPrograms={purchasedPrograms}
              onHardwareUpgrade={handleHardwareUpgrade}
              automatedPrograms={automatedPrograms}
              onAutomateProgram={handleAutomateProgram}
              onSelectProgram={handleSelectProgram}
            />
          </div>
          
          <div className="progress-bar-wrapper">
            <div 
              className={`progress-bar-container ${progress >= 100 ? 'launch-ready' : ''}`}
              onClick={progress >= 100 ? handleLaunch : undefined}
              style={{ cursor: progress >= 100 ? 'pointer' : 'default' }}
            >
              <div className="progress-bar-label">
                {progress >= 100 ? 'LAUNCH ???' : 'SYSTEM PROGRESS'}
              </div>
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <div className="progress-bar-text">
                {progress >= 100 ? (
                  <span className="ready-text">READY</span>
                ) : (
                  <div className="progress-info">
                    <span className="progress-bits">
                      {bits.toFixed(1)} bits / 1 GB
                    </span>
                    <span className="progress-percentage">
                      {progress.toFixed(2)}%
                    </span>
                  </div>
                )}
              </div>
            </div>
            
            {/* Program progress bar - only show when compiling */}
            {selectedProgram !== null && isCompiling && (
              <div className="program-progress-container">
                <div className="program-progress-label">
                  COMPILING...
                </div>
                <div className="program-progress-bg">
                  <div 
                    className="program-progress-fill" 
                    style={{ width: '100%' }}
                  ></div>
                </div>
                <div className="program-progress-text">
                  {((COMPILE_TIME - compileTimeRemaining) / COMPILE_TIME * 100).toFixed(2)}%
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default IdleGame

