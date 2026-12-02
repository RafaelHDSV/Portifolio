import { describe, expect, it } from 'vitest'
import { formatGithubRepoCounts } from './formatGithubRepoCounts'

describe('formatGithubRepoCounts', () => {
  it('returns public-only when private is unknown', () => {
    expect(formatGithubRepoCounts(35)).toEqual({
      publicRepos: 35,
      totalRepos: 35,
      hasPrivateBreakdown: false
    })
    expect(formatGithubRepoCounts(35, null)).toEqual({
      publicRepos: 35,
      totalRepos: 35,
      hasPrivateBreakdown: false
    })
  })

  it('adds private and total when private is known', () => {
    expect(formatGithubRepoCounts(35, 76)).toEqual({
      publicRepos: 35,
      privateRepos: 76,
      totalRepos: 111,
      hasPrivateBreakdown: true
    })
  })

  it('treats zero private as a valid breakdown', () => {
    expect(formatGithubRepoCounts(10, 0)).toEqual({
      publicRepos: 10,
      privateRepos: 0,
      totalRepos: 10,
      hasPrivateBreakdown: true
    })
  })

  it('clamps negative inputs', () => {
    expect(formatGithubRepoCounts(-2, -5)).toEqual({
      publicRepos: 0,
      privateRepos: 0,
      totalRepos: 0,
      hasPrivateBreakdown: true
    })
  })
})
