import portfolio from '../../data/portfolio'
import { socialIcons } from '../../lib/icons'
import { cn, linkProps } from '../../lib/utils'

interface SocialLinksProps {
  /** `light` for light backgrounds, `dark` for dark ones. */
  tone?: 'light' | 'dark'
  size?: 'sm' | 'md'
  className?: string
}

/** Renders every entry of `socials` from your portfolio data. */
export default function SocialLinks({ tone = 'dark', size = 'md', className }: SocialLinksProps) {
  if (portfolio.socials.length === 0) return null

  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {portfolio.socials.map((social) => {
        const { icon: Icon, label } = socialIcons[social.platform]
        const href = social.platform === 'email' && !social.url.startsWith('mailto:')
          ? `mailto:${social.url}`
          : social.url
        return (
          <li key={`${social.platform}-${social.url}`}>
            <a
              {...linkProps(href)}
              aria-label={social.label ?? label}
              title={social.label ?? label}
              className={cn(
                'grid place-items-center rounded-full transition duration-300 hover:-translate-y-0.5',
                size === 'md' ? 'size-11' : 'size-10',
                tone === 'dark'
                  ? 'border border-white/15 bg-white/5 text-slate-200 hover:border-white/40 hover:bg-white/10 hover:text-white'
                  : 'border border-slate-200 bg-white text-slate-600 shadow-sm hover:border-primary-300 hover:text-primary-700 hover:shadow-md',
              )}
            >
              <Icon className={size === 'md' ? 'size-5' : 'size-[18px]'} aria-hidden />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
