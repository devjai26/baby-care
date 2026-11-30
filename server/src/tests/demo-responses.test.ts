import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { DEMO_SCENARIOS, detectLanguage, selectDemoAnswer } from '../data/demo-responses.js'

function pick(message: string, options: { isUrgent?: boolean; isCaution?: boolean } = {}) {
  return selectDemoAnswer({
    message,
    history: [],
    isUrgent: options.isUrgent ?? false,
    isCaution: options.isCaution ?? false,
  })
}

describe('demo library', () => {
  it('ships at least eight curated scenarios covering several categories', () => {
    assert.ok(DEMO_SCENARIOS.length >= 8)

    const categories = new Set(DEMO_SCENARIOS.map((scenario) => scenario.category))
    assert.ok(categories.size >= 5)
  })

  it('matches a question to the right category', () => {
    assert.equal(pick('How do I burp my baby?').category, 'feeding')
    assert.equal(pick('How can I help my baby sleep better?').category, 'sleep')
    assert.equal(pick('How do I change a nappy?').category, 'hygiene')
    assert.equal(pick('Is tummy time important?').category, 'development')
    assert.equal(pick('How do I bathe my baby?').category, 'hygiene')
    assert.equal(pick('How do I know if my baby is feeding enough?').category, 'feeding')
  })

  it('returns a curated emergency answer with no follow-up chips', () => {
    const answer = pick('My baby is not breathing', { isUrgent: true })

    assert.equal(answer.category, 'health')
    assert.deepEqual(answer.suggestions, [])
    assert.match(answer.reply, /emergency/i)
  })

  it('answers Hinglish questions in Hinglish', () => {
    const answer = pick('Mera baby feed karne ke baad ro raha hai, kya karun?')

    assert.equal(detectLanguage('Mera baby feed karne ke baad ro raha hai'), 'hi')
    assert.match(answer.reply, /dakaar|aap/i)
  })

  it('uses recent history to keep follow-up context', () => {
    const answer = selectDemoAnswer({
      message: 'what if that does not work?',
      history: [
        { role: 'user', content: 'How do I burp my baby?' },
        { role: 'assistant', content: 'Hold him upright on your shoulder...' },
      ],
      isUrgent: false,
      isCaution: false,
    })

    assert.equal(answer.category, 'feeding')
  })

  it('falls back to a useful opening answer for an unknown first message', () => {
    const answer = pick('Hello there')

    assert.equal(answer.category, 'general')
    assert.ok(answer.suggestions.length > 0)
  })
})
