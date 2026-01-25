import React from 'react'
import { type Upgrade } from '../types'
import { formatBits } from '../utils/formatters'
import { calculateHardwareCost } from '../data/upgrades'

interface UpgradesPanelProps {
  upgrades: Upgrade[]
  bits: number
  unlockedTier: number
  hardwareOwnership: Map<number, number> // Map of tier -> count owned
  onUpgrade: (upgrade: Upgrade, tier: number) => void
}

export const UpgradesPanel: React.FC<UpgradesPanelProps> = ({
  upgrades,
  bits,
  unlockedTier,
  hardwareOwnership,
  onUpgrade
}) => {
  // Only show unlocked upgrades + the next locked one (linked list style)
  const maxVisible = Math.min(unlockedTier + 2, upgrades.length) // Show unlocked + next locked
  const visibleUpgrades = upgrades.slice(0, maxVisible)

  return (
    <div className="upgrades-panel">
      <h2 className="terminal-heading">&gt; MODULES.ini</h2>
      <div className="upgrades-list">
        {visibleUpgrades.map((upgrade, localIndex) => {
          const tier = localIndex // The tier is the same as the local index
          const isUnlocked = tier <= unlockedTier
          const owned = hardwareOwnership.get(tier) || 0
          const currentCost = calculateHardwareCost(upgrade.baseCost, owned)
          const affordable = bits >= currentCost
          const totalBps = upgrade.bps * owned
          
          return (
            <button
              key={tier}
              className={`upgrade-button ${isUnlocked ? 'unlocked' : 'locked'} ${affordable && isUnlocked ? 'affordable' : 'unaffordable'}`}
              onClick={() => isUnlocked && onUpgrade(upgrade, tier)}
              disabled={!isUnlocked || bits < currentCost}
            >
              <div className="upgrade-header">
                <span className="upgrade-name">
                  {isUnlocked ? upgrade.name : '?????'}
                </span>
                <span className="upgrade-cost">{formatBits(currentCost)}</span>
              </div>
              <div className="upgrade-details">
                {isUnlocked ? (
                  <>
                    <span className="upgrade-description">{upgrade.description}</span>
                    <div className="upgrade-stats">
                      <span className="upgrade-ownership">Owned: {owned}</span>
                      <span className="upgrade-bps">+{formatBits(upgrade.bps)}/s each</span>
                      {owned > 0 && (
                        <span className="upgrade-total-bps">Total: {formatBits(totalBps)}/s</span>
                      )}
                    </div>
                  </>
                ) : (
                  <span className="upgrade-description locked-text">CLASSIFIED</span>
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

