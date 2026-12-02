import { describe, expect, it } from 'vitest'
import {
  formatGithubRepoCounts,
  pickPrivateRepoCount
} from './formatGithubRepoCounts'

describe('pickPrivateRepoCount', () => {
  it('returns the first finite candidate', () => {
    expect(pickPrivateRepoCount(undefined, null, 76)).toBe(76)
    expect(pickPrivateRepoCount(12, 76)).toBe(12)
  })

  it('returns undefined when nothing usable is present', () => {
    expect(pickPrivateRepoCount(undefined, null)).toBeUndefined()
  })
})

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
