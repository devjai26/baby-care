import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { assessSafety, maxSafetyLevel } from '../utils/safety.js'

describe('assessSafety', () => {
  it('leaves ordinary parenting questions at normal', () => {
    assert.equal(assessSafety('How do I burp my baby?').level, 'normal')
    assert.equal(assessSafety('How can I help my baby sleep better?').level, 'normal')
  })

  it('escalates first-person symptom reports', () => {
    assert.equal(assessSafety('My baby is not breathing properly right now.').level, 'urgent')
    assert.equal(assessSafety('My baby is having a seizure.').level, 'urgent')
    assert.equal(assessSafety('He is unresponsive and will not wake up.').level, 'urgent')
    assert.equal(assessSafety('Her lips are turning blue.').level, 'urgent')
  })

  it('treats any fever in a young infant as urgent', () => {
    assert.equal(assessSafety('My baby feels warm, I think he has a fever.', { ageInDays: 18 }).level, 'urgent')
    assert.equal(assessSafety('Baby has a temperature of 38.2 C', { ageInDays: 40 }).level, 'urgent')
  })

  it('does not shout urgent at educational questions', () => {
    assert.equal(assessSafety('What is a seizure?').level, 'normal')
    assert.equal(assessSafety('Can a febrile seizure cause brain damage?').level, 'normal')
  })

  it('flags symptoms worth watching as caution', () => {
    assert.equal(assessSafety('My baby has been throwing up after every feed.').level, 'caution')
    assert.equal(assessSafety('He seems to have a blocked nose today.').level, 'caution')
  })

  it('returns normal for empty input', () => {
    assert.equal(assessSafety('   ').level, 'normal')
  })
})

describe('maxSafetyLevel', () => {
  it('keeps the more severe level', () => {
    assert.equal(maxSafetyLevel('normal', 'urgent'), 'urgent')
    assert.equal(maxSafetyLevel('caution', 'normal'), 'caution')
    assert.equal(maxSafetyLevel('caution', 'caution'), 'caution')
  })
})
