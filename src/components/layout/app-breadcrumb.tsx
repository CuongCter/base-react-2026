import { Link, useMatches } from '@tanstack/react-router'
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

/**
 * Builds the trail from the matched routes:
 * - `staticData.breadcrumb`: an i18n key (static pages),
 * - `loaderData.crumb`: a ready-made label returned by the route loader (dynamic pages).
 */
export function AppBreadcrumb() {
  const { t } = useTranslation()
  const crumbs = useMatches({
    select: (matches) =>
      matches.flatMap((match) => {
        const loaderCrumb = (match.loaderData as { crumb?: unknown } | undefined)?.crumb
        const label = typeof loaderCrumb === 'string' ? loaderCrumb : undefined
        const key = match.staticData.breadcrumb
        return label || key ? [{ id: match.id, pathname: match.pathname, label, key }] : []
      }),
  })

  if (crumbs.length === 0) return null

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1
          const text = crumb.label ?? (crumb.key ? t(crumb.key) : '')
          return (
            <Fragment key={crumb.id}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{text}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={crumb.pathname}>{text}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
