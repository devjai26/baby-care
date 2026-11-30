/** Joins conditional class names. Kept tiny on purpose — no need for a dependency. */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}
