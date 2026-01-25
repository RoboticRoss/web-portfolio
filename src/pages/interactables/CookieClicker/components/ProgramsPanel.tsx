import React from 'react'
import { type Program } from '../types'
import { formatBits } from '../utils/formatters'

interface ProgramsPanelProps {
  programs: Program[]
  bits: number
  unlockedTier: number
  selectedProgram: number | null
  purchasedPrograms: Set<number>
  automatedPrograms: Set<number>
  onSelectProgram: (index: number) => void
  onAutomateProgram: (index: number) => void
}

export const ProgramsPanel: React.FC<ProgramsPanelProps> = ({
  programs,
  bits,
  unlockedTier,
  selectedProgram,
  purchasedPrograms,
  automatedPrograms,
  onSelectProgram,
  onAutomateProgram
}) => {
  // Only show unlocked programs + the next locked one (linked list style)
  const maxVisible = Math.min(unlockedTier + 2, programs.length)
  const visiblePrograms = programs.slice(0, maxVisible)

  return (
    <div className="upgrades-panel">
      <h2 className="terminal-heading">&gt; PROGRAMS.ini</h2>
      <div className="upgrades-list">
        {visiblePrograms.map((program, localIndex) => {
          const tier = localIndex
          const isUnlocked = tier <= unlockedTier
          const isPurchased = purchasedPrograms.has(tier)
          const isAutomated = automatedPrograms.has(tier)
          const affordable = bits >= program.cost
          const automationCost = program.cost * 4
          const canAffordAutomation = bits >= automationCost
          const isSelected = selectedProgram === tier
          const canSelect = isPurchased || (isUnlocked && affordable)
          
          return (
            <div key={tier} className="program-item-wrapper">
              <button
                className={`upgrade-button ${isUnlocked ? 'unlocked' : 'locked'} ${isSelected ? 'selected' : ''} ${isPurchased ? 'purchased' : ''} ${canSelect ? 'affordable' : 'unaffordable'}`}
                onClick={() => {
                  if (canSelect) {
                    onSelectProgram(tier)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
                disabled={!isUnlocked || (!isPurchased && bits < program.cost)}
              >
                <div className="upgrade-header">
                  <span className="upgrade-name">
                    {isUnlocked ? program.name : '?????'}
                  </span>
                  {isPurchased ? (
                    <span className="upgrade-cost purchased-badge">PURCHASED</span>
                  ) : program.cost > 0 ? (
                    <span className="upgrade-cost">{formatBits(program.cost)}</span>
                  ) : (
                    <span className="upgrade-cost">FREE</span>
                  )}
                </div>
                <div className="upgrade-details">
                  {isUnlocked ? (
                    <>
                      <span className="upgrade-description">{program.description}</span>
                      <div className="upgrade-stats">
                        <span className="upgrade-bps">
                          Bits: {program.bitRange.min}-{program.bitRange.max}
                        </span>
                        <span className="upgrade-chars">
                          Chars: {program.characterCost}
                        </span>
                        {program.ramBonus > 0 && (
                          <span className="upgrade-ram-bonus">
                            RAM: +{program.ramBonus}% BPS
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <span className="upgrade-description locked-text">CLASSIFIED</span>
                  )}
                </div>
              </button>
              {isPurchased && !isAutomated && (
                <button
                  className="automate-button"
                  onClick={(e) => {
                    e.stopPropagation()
                    onAutomateProgram(tier)
                  }}
                  disabled={!canAffordAutomation}
                  title={`Automate this program (costs ${formatBits(automationCost)})`}
                >
                  AUTOMATE ({formatBits(automationCost)})
                </button>
              )}
              {isAutomated && (
                <div className="automated-badge">
                  AUTOMATED
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

