import React from 'react'
interface SoftwareUpgrade {
  name: string
  description: string
  cost: number
  effect: {
    type: 'hardware_multiplier' | 'bits_per_click' | 'coding_speed'
    value: number
  }
}
import { formatBits } from '../utils/formatters'

interface SoftwareUpgradesPanelProps {
  upgrades: SoftwareUpgrade[]
  bits: number
  unlockedTier: number
  purchasedSoftware: Set<number>
  onUpgrade: (upgrade: SoftwareUpgrade, index: number) => void
}

export const SoftwareUpgradesPanel: React.FC<SoftwareUpgradesPanelProps> = ({
  upgrades,
  bits,
  unlockedTier,
  purchasedSoftware,
  onUpgrade
}) => {
  // Only show unlocked upgrades + the next locked one (linked list style)
  const maxVisible = Math.min(unlockedTier + 2, upgrades.length)
  const visibleUpgrades = upgrades.slice(0, maxVisible)

  return (
    <div className="upgrades-panel">
      <h2 className="terminal-heading">&gt; SOFTWARE_MODULES.ini</h2>
      <div className="upgrades-list">
        {visibleUpgrades.map((upgrade, localIndex) => {
          const tier = localIndex
          const isUnlocked = tier <= unlockedTier
          const affordable = bits >= upgrade.cost
          const purchased = purchasedSoftware.has(tier)
          const effectText = upgrade.effect.type === 'hardware_multiplier' 
            ? `x${upgrade.effect.value.toFixed(2)} hardware`
            : upgrade.effect.type === 'bits_per_click'
            ? `+${upgrade.effect.value} bits/program`
            : `x${upgrade.effect.value.toFixed(2)} speed`
          
          return (
            <button
              key={tier}
              className={`upgrade-button ${isUnlocked ? 'unlocked' : 'locked'} ${purchased ? 'purchased' : affordable && isUnlocked ? 'affordable' : 'unaffordable'}`}
              onClick={() => {
                if (isUnlocked && !purchased && affordable) {
                  onUpgrade(upgrade, tier)
                }
              }}
              disabled={!isUnlocked || purchased || bits < upgrade.cost}
            >
              <div className="upgrade-header">
                <span className="upgrade-name">
                  {isUnlocked ? upgrade.name : '?????'}
                </span>
                <span className="upgrade-cost">{formatBits(upgrade.cost)}</span>
              </div>
              <div className="upgrade-details">
                {isUnlocked ? (
                  <span className="upgrade-description">{upgrade.description}</span>
                ) : (
                  <span className="upgrade-description locked-text">CLASSIFIED</span>
                )}
                {isUnlocked && <span className="upgrade-bps">{effectText}</span>}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

