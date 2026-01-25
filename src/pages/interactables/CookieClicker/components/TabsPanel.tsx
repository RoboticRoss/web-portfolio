import React from 'react'
import { UpgradesPanel } from './UpgradesPanel'
import { ProgramsPanel } from './ProgramsPanel'
import { type Upgrade, type Program } from '../types'

interface TabsPanelProps {
  activeTab: 'hardware' | 'software'
  onTabChange: (tab: 'hardware' | 'software') => void
  hardwareUpgrades: Upgrade[]
  programs: Program[]
  bits: number
  unlockedTier: number
  unlockedProgramTier: number
  hardwareOwnership: Map<number, number>
  selectedProgram: number | null
  purchasedPrograms: Set<number>
  automatedPrograms: Set<number>
  onHardwareUpgrade: (upgrade: Upgrade, tier: number) => void
  onSelectProgram: (index: number) => void
  onAutomateProgram: (index: number) => void
}

export const TabsPanel: React.FC<TabsPanelProps> = ({
  activeTab,
  onTabChange,
  hardwareUpgrades,
  programs,
  bits,
  unlockedTier,
  unlockedProgramTier,
  hardwareOwnership,
  selectedProgram,
  purchasedPrograms,
  automatedPrograms,
  onHardwareUpgrade,
  onSelectProgram,
  onAutomateProgram
}) => {
  return (
    <div className="tabs-panel">
      <div className="tabs-header">
        <button
          className={`tab-button ${activeTab === 'hardware' ? 'active' : ''}`}
          onClick={() => onTabChange('hardware')}
        >
          HARDWARE
        </button>
        <button
          className={`tab-button ${activeTab === 'software' ? 'active' : ''}`}
          onClick={() => onTabChange('software')}
        >
          SOFTWARE
        </button>
      </div>
      <div className="tabs-content">
        {activeTab === 'hardware' ? (
          <UpgradesPanel
            upgrades={hardwareUpgrades}
            bits={bits}
            unlockedTier={unlockedTier}
            hardwareOwnership={hardwareOwnership}
            onUpgrade={onHardwareUpgrade}
          />
        ) : (
          <ProgramsPanel
            programs={programs}
            bits={bits}
            unlockedTier={unlockedProgramTier}
            selectedProgram={selectedProgram}
            purchasedPrograms={purchasedPrograms}
            automatedPrograms={automatedPrograms}
            onSelectProgram={onSelectProgram}
            onAutomateProgram={onAutomateProgram}
          />
        )}
      </div>
    </div>
  )
}

