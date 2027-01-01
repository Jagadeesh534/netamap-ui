import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { geoIdentity, geoPath } from 'd3-geo'
import { select } from 'd3-selection'
import { zoom, zoomIdentity, type ZoomTransform } from 'd3-zoom'
import 'd3-transition'
import { Plus, Minus, LocateFixed, ChevronRight, Info } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useDirectory } from '../../services'
import { useText } from '../../store'
import type { Region } from '../../types'
import type { Layer } from '../../services/maps'
import labels from '../../assets/maps/labels.json'
import { ap } from '../../routes/paths'

const points: Record<string, number[]> = labels
const projection = geoIdentity().reflectY(true).scale(20).translate([-1320, 800])
const path = geoPath(projection)
const anchor = projection([79.68, 15.76])!

type View = 'india' | 'districts' | 'seats'
type Props = {
  view: View
  regions: Region[]
  hover: string
  onHover: (id: string) => void
  choose: (id: string) => void
}
function fit(layer: Layer, width: number, height: number) {
  const [[x, y], [right, bottom]] = path.bounds(layer)
  const k = Math.min(width / (right - x), height / (bottom - y))
  return zoomIdentity
    .translate(width / 2, height / 2)
    .scale(k)
    .translate(-(x + right) / 2, -(y + bottom) / 2)
}
export function ExplorerMap({ view, regions, hover, onHover, choose }: Props) {
  const { maps } = useDirectory()
  const svg = useRef<SVGSVGElement>(null),
    group = useRef<SVGGElement>(null),
    tag = useRef<HTMLDivElement>(null)
  const [tooltip, setTooltip] = useState({ x: 0, y: 0, name: '' })
  const [soon, setSoon] = useState('')
  const reduced = useReducedMotion()
  const camera = useMemo(
    () =>
      zoom<SVGSVGElement, unknown>()
        .clickDistance(4)
        .duration(reduced ? 0 : 350),
    [reduced],
  )
  const t = useText()
  const home = view === 'india'
  const ids = regions.map((r) => r.id).join(',')
  const layers = useMemo(() => {
    const features = maps.seats.features.filter((f) => ids.split(',').includes(f.properties.id))
    return { ...maps, seats: { ...maps.seats, features } }
  }, [maps, ids])
  const shapes = useMemo(
    () =>
      Object.entries(layers).map(([key, layer]) => ({
        key,
        paths: layer.features.map((f) => ({
          ...f.properties,
          d: path(f)!,
          point: points[f.properties.id]
            ? projection(points[f.properties.id] as [number, number])!
            : path.centroid(f),
        })),
      })),
    [layers],
  )
  const target = useRef(zoomIdentity)
  const first = useRef(true)
  const last = useRef(view)
  useEffect(() => {
    if (soon) {
      const timer = setTimeout(() => setSoon(''), 2400)
      return () => clearTimeout(timer)
    }
  }, [soon])
  useLayoutEffect(() => {
    const el = svg.current!,
      g = group.current!,
      label = tag.current!
    const root = select(el)
    const draw = ({ transform: z }: { transform: ZoomTransform }) => {
      g.setAttribute('transform', z.toString())
      const [x, y] = z.apply(anchor)
      label.style.transform = 'translate(' + x + 'px,' + y + 'px)'
      const size = 1 / z.k
      g.style.setProperty('--inverse', String(size))
    }
    camera.on('zoom', draw).on('start', () => {
      setTooltip({ x: 0, y: 0, name: '' })
      onHover('')
    })
    root.call(camera)
    function resize() {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      const small = width < 540
      const dx = width * (small ? 0.068 : 0.065),
        dy = height * 0.055
      const z = fit(layers[view], width - 2 * dx, height - 2 * dy)
      target.current = zoomIdentity.translate(z.x + dx - (small ? 6 : 0), z.y + dy).scale(z.k)
      camera.scaleExtent([z.k * 0.7, z.k * 10])
      root.interrupt()
      if (last.current !== view && !first.current && !reduced) {
        root.transition().duration(850).call(camera.transform, target.current)
      } else root.call(camera.transform, target.current)
      last.current = view
      first.current = false
    }
    resize()
    let initial = true
    const observer = new ResizeObserver(() => {
      if (!initial) resize()
      initial = false
    })
    observer.observe(el)
    return () => {
      root.interrupt().on('.zoom', null)
      observer.disconnect()
    }
  }, [layers, view, reduced, onHover, camera])
  function change(amount: number) {
    const root = select(svg.current!)
      .transition()
      .duration(reduced ? 0 : 360)
    if (amount) root.call(camera.scaleBy, amount)
    else root.call(camera.transform, target.current)
  }
  return (
    <div
      className="map"
      onPointerLeave={() => {
        onHover('')
        setTooltip({ ...tooltip, name: '' })
      }}
    >
      <svg
        className="atlas"
        ref={svg}
        role="group"
        aria-label={
          home
            ? 'Map of India'
            : view === 'districts'
              ? 'Andhra Pradesh districts'
              : 'Assembly constituencies'
        }
        onClick={() => setSoon('')}
      >
        <g ref={group}>
          {shapes.map(({ key, paths }) => (
            <g
              key={key}
              aria-hidden={view !== key}
              className={'layer ' + key + ' ' + (key === view ? 'visible-map' : '')}
            >
              <defs>
                <clipPath id={'clip-' + key}>
                  {paths.map(({ id, d }) => (
                    <path key={id} d={d} clipRule="evenodd" />
                  ))}
                </clipPath>
              </defs>
              <g clipPath={'url(#clip-' + key + ')'}>
                <rect className="land" width="680" height="720" />
                <image
                  href="/maps/night.webp"
                  width="680"
                  height="720"
                  preserveAspectRatio="none"
                  className="texture"
                  opacity=".76"
                />
              </g>
              {paths.map(({ id, name, d }) => {
                const active = regions.some((r) => r.id === id)
                const focus = id === hover && view === key
                const featured = key === 'india' && id === 'andhra-pradesh'
                return (
                  <g
                    key={id}
                    className={
                      'shape ' +
                      (active ? 'available ' : '') +
                      (featured ? 'featured ' : '') +
                      (focus ? 'focused' : '')
                    }
                  >
                    <path
                      className="region"
                      d={d}
                      fillRule="evenodd"
                      vectorEffect="non-scaling-stroke"
                      role="button"
                      aria-label={name}
                      tabIndex={view === key && active ? 0 : -1}
                      onPointerMove={(e) => {
                        if (e.pointerType === 'touch' || e.buttons || featured) return
                        const rect = svg.current!.getBoundingClientRect()
                        setTooltip({
                          name,
                          x: Math.min(rect.width - 154, Math.max(4, e.clientX - rect.left + 15)),
                          y: Math.max(4, e.clientY - rect.top - 62),
                        })
                        onHover(id)
                      }}
                      onPointerLeave={() => {
                        onHover('')
                        setTooltip((p) => ({ ...p, name: '' }))
                      }}
                      onFocus={() => onHover(id)}
                      onBlur={() => onHover('')}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && active) choose(id)
                      }}
                      onClick={(e) => {
                        e.stopPropagation()
                        if (active) {
                          setSoon('')
                          choose(id)
                        } else setSoon(name)
                      }}
                    />
                  </g>
                )
              })}
              {key !== 'india' &&
                paths
                  .filter((p) => regions.some((r) => r.id === p.id))
                  .map(({ id, point, name }) => (
                    <g key={'label' + id} transform={'translate(' + point.join(',') + ')'}>
                      <g className={'marker ' + (key === 'seats' ? 'numbered' : '')}>
                        <circle r={key === 'seats' ? 9 : 4} />
                        <text y={key === 'districts' ? -9 : 4}>
                          {key === 'districts' ? name : regions.findIndex((r) => r.id === id) + 1}
                        </text>
                      </g>
                    </g>
                  ))}
            </g>
          ))}
        </g>
      </svg>
      <div ref={tag} className={'anchor ' + (home ? 'shown' : '')}>
        <i />
        <Link to={ap} tabIndex={home ? 0 : -1}>
          {t('Andhra Pradesh', 'ఆంధ్రప్రదేశ్')}
          <ChevronRight size={16} />
        </Link>
      </div>
      {tooltip.name && (
        <div className="tip" style={{ top: tooltip.y, left: tooltip.x }}>
          {tooltip.name}
          <small>
            {regions.some((r) => r.id === hover)
              ? t('Explore', 'అన్వేషించండి')
              : t('Coming soon', 'త్వరలో')}
          </small>
        </div>
      )}
      {soon && (
        <div className="toast" role="status">
          {soon} · {t('Coming soon', 'త్వరలో')}
        </div>
      )}
      <div className="compass">
        N
        <svg viewBox="0 0 30 33">
          <path fill="currentColor" d="m15 1 12 30-12-7L3 31Z" />
          <path fill="#52647b" d="m15 1 12 30-12-7Z" />
        </svg>
      </div>
      <div className="controls">
        {[Plus, Minus, LocateFixed].map((Icon, i) => (
          <button
            key={i}
            title={['Zoom in', 'Zoom out', 'Reset map'][i]}
            aria-label={['Zoom in', 'Zoom out', 'Reset map'][i]}
            onClick={() => change([1.45, 1 / 1.45, 0][i])}
          >
            <Icon size={20} />
          </button>
        ))}
      </div>
      <Link className="credits" to="/about#maps" title="Map sources">
        <Info size={15} /> {t('Map sources', 'మ్యాప్ మూలాలు')}
      </Link>
    </div>
  )
}
