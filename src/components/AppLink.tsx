import { styled } from '@mui/material/styles'
import type { SxProps, Theme } from '@mui/material/styles'
import { Link } from '@tanstack/react-router'
import type { LinkComponentProps } from '@tanstack/react-router'
import type { ReactElement } from 'react'

type AppLinkProps = LinkComponentProps<'a'> & {
  sx?: SxProps<Theme>
}

const StyledLink = styled(Link)({
  color: 'inherit',
  textDecoration: 'none',
})

/**
 * A TanStack Router link that accepts MUI's `sx` prop. MUI's polymorphic
 * `component` prop loses TanStack's typed route, params and search props, so
 * the runtime-styled link is re-typed with TanStack's own component props.
 */
export const AppLink = StyledLink as unknown as (
  props: AppLinkProps,
) => ReactElement | null
