export type TimeSlot = {
  start: number
  end: number
}

export function overlaps(first: TimeSlot, second: TimeSlot): boolean {
  const firstEndsBeforeSecondStarts = first.end <= second.start
  const secondEndsBeforeFirstStarts = second.end <= first.start

  return !(firstEndsBeforeSecondStarts || secondEndsBeforeFirstStarts)
}
