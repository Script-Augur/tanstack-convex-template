import { Children, isValidElement } from 'react'

import type { ReactElement, ReactNode } from 'react'

Case.displayName = 'SwitchOn.Case'
Default.displayName = 'SwitchOn.Default'

/**
 * One branch in a {@link SwitchOn}. Does not render by itself; the parent reads
 * `predicate` and mounts `children` for the first matching branch.
 *
 * @param predicate - When `true`, this branch is eligible. Order among siblings matters.
 * @param children - Content to mount if this is the first eligible branch.
 *
 * @example
 * ```tsx
 * <Case predicate={isAdmin}>
 *   <AdminDashboard />
 * </Case>
 * ```
 */
export function Case(_props: { predicate: boolean; children: ReactNode }) {
  return null
}

/**
 * Fallback branch in a {@link SwitchOn}. Mounts when no prior {@link Case} matches.
 * List it last (same position as the final `else` in an `if / else if` chain).
 *
 * @param children - Content to mount when every {@link Case} `predicate` is `false`.
 *
 * @example
 * ```tsx
 * <SwitchOn>
 *   <Case predicate={isLoading}>Loading…</Case>
 *   <Case predicate={isError}>Could not load.</Case>
 *   <Default>
 *     <ContentTable rows={rows} />
 *   </Default>
 * </SwitchOn>
 * ```
 */
export function Default(_props: { children: ReactNode }) {
  return null
}

/**
 * Ordered exclusive render: mounts the `children` of the first {@link Case} whose
 * `predicate` is `true`, otherwise {@link Default} when present. Returns `null`
 * when no branch matches. Non-`Case` / non-`Default` children are skipped.
 *
 * @param children - {@link Case} elements first (most specific first), then an
 *   optional {@link Default} for the fallback branch.
 *
 * @example
 * ```tsx
 * return (
 *   <SwitchOn>
 *     <Case predicate={showRoster}>
 *       <RosterPanel monthId={monthId!} />
 *     </Case>
 *     <Case predicate={showSite}>
 *       <SitePanel schoolId={schoolId} />
 *     </Case>
 *     <Default>
 *       <DistrictPanel yearId={yearId!} />
 *     </Default>
 *   </SwitchOn>
 * )
 * ```
 */
export function SwitchOn(props: { children: ReactNode }) {
  let fallback: ReactNode = null

  for (const child of Children.toArray(props.children)) {
    if (isCaseElement(child)) {
      if (child.props.predicate) return child.props.children
      continue
    }
    if (isDefaultElement(child)) {
      fallback = child.props.children
    }
  }

  return fallback
}

function isCaseElement(
  child: ReactNode
): child is ReactElement<{ predicate: boolean; children: ReactNode }> {
  return isValidElement(child) && child.type === Case
}

function isDefaultElement(
  child: ReactNode
): child is ReactElement<{ children: ReactNode }> {
  return isValidElement(child) && child.type === Default
}
