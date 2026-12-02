import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { MAP_TILES } from '@/config/site'
import { variantUrl } from '@/lib/assets'
import { PIN_COLOURS, type MapPin } from './types'

function pinIcon(colour: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="44" viewBox="0 0 34 44" aria-hidden="true">
    <path d="M17 43s15-14.2 15-26A15 15 0 0 0 2 17c0 11.8 15 26 15 26z" fill="${colour}" stroke="#fff" stroke-width="2"/>
    <circle cx="17" cy="17" r="5.5" fill="#fff"/></svg>`
  return L.divIcon({
    html: svg,
    className: 'klytos-pin',
    iconSize: [34, 44],
    iconAnchor: [17, 43],
    popupAnchor: [0, -38],
  })
}

/** Scroll-wheel zoom stays off until the map is clicked/focused, so the page scrolls normally. */
function WheelGuard() {
  const map = useMap()
  useEffect(() => {
    const container = map.getContainer()
    const enable = () => map.scrollWheelZoom.enable()
    const disable = () => map.scrollWheelZoom.disable()
    map.on('click', enable)
    map.on('focus', enable)
    container.addEventListener('mouseleave', disable)
    map.on('blur', disable)
    return () => {
      map.off('click', enable)
      map.off('focus', enable)
      map.off('blur', disable)
      container.removeEventListener('mouseleave', disable)
    }
  }, [map])
  return null
}

export default function LeafletMap({ pins, zoom = 15 }: { pins: MapPin[]; zoom?: number }) {
  const icons = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(PIN_COLOURS).map(([k, colour]) => [k, pinIcon(colour)]),
      ) as Record<keyof typeof PIN_COLOURS, L.DivIcon>,
    [],
  )
  const first = pins[0]
  if (!first) return null

  // Several pins: open directly at the fitted bounds (no zoom-then-refit, no wasted tile loads).
  const view =
    pins.length > 1
      ? {
          bounds: L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number])),
          boundsOptions: { padding: [48, 48] as [number, number], maxZoom: 15 },
        }
      : { center: [first.lat, first.lng] as [number, number], zoom }

  return (
    <MapContainer {...view} scrollWheelZoom={false} keyboard className="size-full">
      <TileLayer
        url={MAP_TILES.url}
        attribution={MAP_TILES.attribution}
        maxZoom={MAP_TILES.maxZoom}
      />
      <WheelGuard />
      {pins.map((pin) => (
        <Marker
          key={pin.id}
          position={[pin.lat, pin.lng]}
          icon={icons[pin.status ?? 'office']}
          title={pin.title}
          alt={pin.title}
          keyboard
        >
          <Popup>
            <div className="flex gap-3">
              {pin.thumb && (
                <img
                  src={variantUrl(pin.thumb, 480)}
                  alt=""
                  width={72}
                  height={72}
                  className="size-[72px] shrink-0 rounded-lg object-cover"
                />
              )}
              <div className="min-w-0 text-sm">
                <p className="font-display text-ink !m-0 text-base font-semibold">{pin.title}</p>
                {pin.subtitle && <p className="text-muted !m-0 mt-0.5">{pin.subtitle}</p>}
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                  {pin.href && (
                    <Link
                      to={pin.href}
                      className="!text-brand font-medium underline-offset-2 hover:underline"
                    >
                      View project
                    </Link>
                  )}
                  {pin.directions && (
                    <a
                      href={pin.directions}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!text-accent font-medium underline-offset-2 hover:underline"
                    >
                      Directions
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
