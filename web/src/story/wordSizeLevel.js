import { WORD_SIZES } from './wordSizes.js'

const RANK_SHARES = [0.03, 0.12, 0.28, 0.52, 0.76]

export function wordSizeLevel(rank, total) {
  const share = rank / total
  const smaller = RANK_SHARES.filter((limit) => share > limit).length
  return WORD_SIZES.length - 1 - smaller
}
