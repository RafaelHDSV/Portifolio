export type GithubRepoCounts = {
  publicRepos: number
  privateRepos?: number
  totalRepos: number
  hasPrivateBreakdown: boolean
}

/** First defined REST private-count field wins (`total_private_repos` or `owned_private_repos`). */
export function pickPrivateRepoCount (
  ...candidates: Array<number | null | undefined>
): number | undefined {
  for (const value of candidates) {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return Math.max(0, value)
    }
  }
  return undefined
}

/**
 * Builds display counts from the authenticated GitHub profile.
 * Without a private count (REST omitted + GraphQL fallback failed), only public is known.
 */
export function formatGithubRepoCounts (
  publicRepos: number,
  privateRepos?: number | null
): GithubRepoCounts {
  const publicCount = Number.isFinite(publicRepos) ? Math.max(0, publicRepos) : 0
  const resolvedPrivate = pickPrivateRepoCount(privateRepos)

  if (resolvedPrivate === undefined) {
    return {
      publicRepos: publicCount,
      totalRepos: publicCount,
      hasPrivateBreakdown: false
    }
  }

  return {
    publicRepos: publicCount,
    privateRepos: resolvedPrivate,
    totalRepos: publicCount + resolvedPrivate,
    hasPrivateBreakdown: true
  }
}
