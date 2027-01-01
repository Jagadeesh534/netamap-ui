import { ArrowRight, Search, Map, Landmark, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSearch, useText } from '../store'
import { useDirectory } from '../services'
import { ap } from '../routes/paths'
import { Count } from '../components/ui/Count'
export function HomePage() {
  const { states, seats, people } = useDirectory()
  const t = useText()
  const show = useSearch((s) => s.show)
  return (
    <section className="intro">
      <div className="eyebrow">
        {t("India's public representative explorer", 'భారత ప్రజా ప్రతినిధుల సమాచారం')}
      </div>
      <h1>
        {t('Know who', 'మీకోసం')}
        <br />
        {t('represents ', 'ప్రాతినిధ్యం ')}
        <em>{t('you.', 'ఎవరు?')}</em>
      </h1>
      <p>
        {t(
          'Explore your constituency, discover your elected representatives and understand their public records.',
          'మీ నియోజకవర్గం, ఎన్నికైన ప్రజాప్రతినిధులు, వారి ప్రజా రికార్డుల గురించి తెలుసుకోండి.',
        )}
      </p>
      <button className="searchbox" onClick={() => show(true)}>
        <Search size={21} />
        <span>
          {t('Search state, district, constituency or MLA', 'రాష్ట్రం, జిల్లా, నియోజకవర్గం లేదా ఎమ్మెల్యే')}
        </span>
        <kbd>{/Mac|iPhone/.test(navigator.platform) ? '⌘' : 'Ctrl'} K</kbd>
      </button>
      <Link className="primary" to={ap}>
        {t('Explore Andhra Pradesh', 'ఆంధ్రప్రదేశ్‌ను అన్వేషించండి')}
        <ArrowRight size={19} />
      </Link>
      <div className="stats">
        {[Map, Landmark, Users].map((Icon, i) => (
          <div key={i}>
            <strong>
              <Icon />
              <Count value={[states.length, seats.length, people.length][i]} />
            </strong>
            {
              [
                t('States covered', 'రాష్ట్రాలు'),
                t('Constituencies', 'నియోజకవర్గాలు'),
                t('MLA profiles', 'ఎమ్మెల్యే వివరాలు'),
              ][i]
            }
          </div>
        ))}
      </div>
    </section>
  )
}
