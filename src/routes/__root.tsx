import archivoCss from '@fontsource-variable/archivo/index.css?url'
import monoCss from '@fontsource-variable/jetbrains-mono/index.css?url'
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { NotFoundPage } from '#/components/NotFoundPage'
import { Providers } from '#/components/Providers'
import { SiteFooter } from '#/components/SiteFooter'
import { SiteHeader } from '#/components/SiteHeader'
import appCss from '#/styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      { name: 'theme-color', content: '#0b0e10' },
      { name: 'color-scheme', content: 'dark' },
      { title: 'Claybell Keyboards' },
      {
        name: 'description',
        content:
          'A personal archive of custom mechanical keyboards, photographed at the workbench.',
      },
      { property: 'og:site_name', content: 'Claybell Keyboards' },
      { property: 'og:type', content: 'website' },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'stylesheet', href: archivoCss },
      { rel: 'stylesheet', href: monoCss },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" style={{ colorScheme: 'dark' }}>
      <head>
        <HeadContent />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          {children}
          <SiteFooter />
        </Providers>
        <Scripts />
      </body>
    </html>
  )
}
