import { useTranslation } from 'react-i18next'
import { publicIdentity } from '../content/portfolio'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeSwitcher } from './ThemeSwitcher'

export function Header() {
  const { t } = useTranslation()
  const name = publicIdentity.name ?? t('brand')
  return <header className="site-header" id="inicio"><div className="container header-inner">
    <a className="brand" href="#inicio">{publicIdentity.signature && <b className="brand-signature">{publicIdentity.signature} </b>}{name}<span>{t('brandSub')}</span></a>
    <div className="header-controls"><LanguageSwitcher /><ThemeSwitcher /></div>
    <nav aria-label={t('navigation')}><ul>{['competencias', 'experiencia', 'projetos', 'formacao', 'contato'].map(id => <li key={id}><a className={id === 'contato' ? 'nav-contact' : undefined} href={`#${id === 'competencias' ? 'atuacao' : id}`}>{t(`nav.${id}`)}</a></li>)}</ul></nav>
  </div></header>
}
