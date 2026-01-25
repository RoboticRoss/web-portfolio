import React from 'react'

interface RulesPanelProps {
  surviveRules: number[]
  birthRules: number[]
  onSurviveRuleToggle: (value: number) => void
  onBirthRuleToggle: (value: number) => void
}

export const RulesPanel: React.FC<RulesPanelProps> = ({
  surviveRules,
  birthRules,
  onSurviveRuleToggle,
  onBirthRuleToggle
}) => {
  return (
    <div className="settings-panel">
      <div className="settings-section">
        <h3>Survival Rules</h3>
        <p>Cell survives with these neighbor counts:</p>
        <div className="rule-buttons">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(num => (
            <button
              key={num}
              className={`rule-button ${surviveRules.includes(num) ? 'active' : ''}`}
              onClick={() => onSurviveRuleToggle(num)}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-section">
        <h3>Birth Rules</h3>
        <p>Dead cell becomes alive with these neighbor counts:</p>
        <div className="rule-buttons">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(num => (
            <button
              key={num}
              className={`rule-button ${birthRules.includes(num) ? 'active' : ''}`}
              onClick={() => onBirthRuleToggle(num)}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}






