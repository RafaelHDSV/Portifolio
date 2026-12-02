export type GithubRepoCounts = {
  publicRepos: number
  privateRepos?: number
  totalRepos: number
  hasPrivateBreakdown: boolean
}

/**
 * Builds display counts from the authenticated GitHub `/user` payload.
 * Without `total_private_repos` (missing token / public-only), only public is known.
 */
export function formatGithubRepoCounts (
  publicRepos: number,
  privateRepos?: number | null
): GithubRepoCounts {
  const publicCount = Number.isFinite(publicRepos) ? Math.max(0, publicRepos) : 0

  if (privateRepos === undefined || privateRepos === null) {
    return {
      publicRepos: publicCount,
      totalRepos: publicCount,
      hasPrivateBreakdown: false
    }
  }

  const privateCount = Math.max(0, privateRepos)
  return {
    publicRepos: publicCount,
    privateRepos: privateCount,
    totalRepos: publicCount + privateCount,
    hasPrivateBreakdown: true
  }
}
