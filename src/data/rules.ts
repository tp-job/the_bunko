import type { RuleSet } from '../types/rule'
import ruleData from './rule_data/rule_data.json'

export const ruleSets = ruleData as RuleSet[]

export const getRuleSet = (slug: string | undefined): RuleSet | undefined =>
  ruleSets.find((set) => set.slug === slug)
