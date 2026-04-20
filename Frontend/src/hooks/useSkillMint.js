import { useContext } from 'react'
import { SkillMintContext } from '../context/skillmint-context-instance.js'

export function useSkillMint() {
  const context = useContext(SkillMintContext)

  if (!context) {
    throw new Error('useSkillMint must be used within SkillMintProvider')
  }

  return context
}
