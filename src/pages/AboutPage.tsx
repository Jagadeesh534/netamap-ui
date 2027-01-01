import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { ap } from '../routes/paths'
import { useText } from '../store'
import { demo } from '../services'
export default function AboutPage() {
  const t = useText()
  useEffect(() => {
    if (location.hash === '#maps') document.getElementById('maps')?.scrollIntoView()
  }, [])
  return (
    <main className="page about">
      <div className="eyebrow">{t('About NetaMap', 'NetaMap గురించి')}</div>
      <h1>{t('Know who represents you.', 'మీకు ప్రాతినిధ్యం ఎవరు?')}</h1>
      <p>
        {t(
          'Find your assembly constituency on the map, explore election history and compare the public records of current and former MLAs.',
          'మ్యాప్‌లో మీ అసెంబ్లీ నియోజకవర్గాన్ని గుర్తించి, ప్రస్తుత మరియు మాజీ ఎమ్మెల్యేల రికార్డులను పోల్చండి.',
        )}
      </p>
      {demo && (
        <section>
          <h2>{t('Demo data', 'నమూనా సమాచారం')}</h2>
          <p>
            {t(
              'NetaMap is an independent prototype. All representatives, parties, election results, terms, financial figures, legal proceedings and verification dates are fictional. Any resemblance to a real person is coincidental. This is not an official electoral register.',
              'ఇది స్వతంత్ర నమూనా. ప్రతినిధులు, పార్టీలు, ఎన్నికల ఫలితాలు, ఆర్థిక గణాంకాలు, న్యాయ విచారణలు, ధృవీకరణ తేదీలు అన్నీ కల్పితం.',
            )}
          </p>
          <p>
            The demo covers seven constituencies each in Visakhapatnam, Guntur and NTR. It applies
            the same boundaries to every example election. Actual constituencies can change over
            time and may cross administrative districts.
          </p>
        </section>
      )}
      <section id="maps">
        <h2>{t('Map sources', 'మ్యాప్ మూలాలు')}</h2>
        <p>
          State and union territory outlines use Survey of India data. The Andhra Pradesh district
          layer uses a 2023 LGD/BharatMaps snapshot. Assembly boundaries use a separate
          LGD/BharatMaps layer. These simplified maps show historical coverage and may differ from
          current boundaries.
        </p>
        <p>
          Thanks to <a href="https://datameet.org/">DataMeet</a> and{' '}
          <a href="https://github.com/ramSeraph/indian_admin_boundaries/releases">ramSeraph</a> for
          collecting and distributing the data under the{' '}
          <a href="https://github.com/ramSeraph/indianopenmaps/blob/main/DATA_LICENSE.md">
            Indian Open Maps terms
          </a>
          .
        </p>
        <p>
          Night lights are from{' '}
          <a href="https://science.nasa.gov/earth/earth-observatory/earth-at-night/maps/">
            NASA Earth Observatory, Black Marble 2016
          </a>
          , by Joshua Stevens, using Suomi NPP VIIRS data from Miguel Román, NASA Goddard Space
          Flight Center.
        </p>
      </section>
      <Link className="primary" to={ap}>
        {t('Explore Andhra Pradesh', 'ఆంధ్రప్రదేశ్‌ను అన్వేషించండి')}
        <ArrowRight size={18} />
      </Link>
    </main>
  )
}
