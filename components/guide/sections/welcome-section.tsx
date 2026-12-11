'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  Car,
  ChevronRight,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  House,
  KeyRound,
  LogIn,
  LogOut,
  MessageSquareHeart,
  Palette,
  PawPrint,
  Snowflake,
  Sun,
  Utensils,
  Wifi,
  Wind,
  type LucideIcon,
} from 'lucide-react'
import { CopyButton } from '@/components/guide/copy-button'
import { guidebook } from '@/lib/guidebook'
import type { Section } from '@/hooks/use-section'

const tiles: { section: Section; label: string; description: string; icon: LucideIcon }[] = [
  { section: 'explore', label: 'Things to Do', description: 'Beaches, whales & day trips', icon: Compass },
  { section: 'eat', label: 'Eat & Drink', description: 'Seafood, coffee & sundowners', icon: Utensils },
  { section: 'art', label: 'The Art', description: `Works by ${guidebook.art.artist}`, icon: Palette },
  { section: 'fauna', label: 'Local Fauna', description: 'Wildlife you might see', icon: PawPrint },
  { section: 'house', label: 'House Guide', description: 'Appliances, rules & FAQs', icon: House },
  { section: 'suggest', label: 'Suggestions', description: 'Leave us a note', icon: MessageSquareHeart },
]

export function WelcomeSection({ onNavigate }: { onNavigate: (section: Section) => void }) {
  const { property, welcome } = guidebook

  return (
    <div className="flex flex-col gap-8">
      <section className="relative -mx-4 -mt-4 overflow-hidden" aria-labelledby="welcome-title">
        <div className="relative aspect-[4/5] max-h-[70svh] w-full sm:aspect-[16/10]">
          <Image
            src={property.heroImage || '/placeholder.svg'}
            alt={`Living room at ${property.name}`}
            fill
            priority
            sizes="(min-width: 640px) 640px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">{property.location}</p>
            <h1 id="welcome-title" className="font-serif text-5xl font-medium leading-none">
              {property.name}
            </h1>
            <p className="font-serif text-lg italic text-white/90">{property.tagline}</p>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="host-title">
        <p className="text-pretty leading-relaxed">{welcome.greeting}</p>
      </section>

      <section className="grid grid-cols-2 gap-3" aria-label="Check-in and check-out">
        <TimeCard icon={LogIn} label="Check-in" time={welcome.checkIn} note="from" />
        <TimeCard icon={LogOut} label="Check-out" time={welcome.checkOut} note="by" />
        <p className="col-span-2 flex gap-3 rounded-2xl bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">
          <KeyRound className="mt-0.5 size-5 shrink-0 text-oak" aria-hidden />
          {welcome.checkInNotes}
        </p>
      </section>
      <section className="flex flex-col gap-3 rounded-2xl border bg-card p-4" aria-labelledby="wifi-title">
        <h2 id="wifi-title" className="flex items-center gap-2 font-serif text-xl font-medium">
          <Wifi className="size-5 text-oak" aria-hidden />
          Wi-Fi
        </h2>
        <CopyButton label="Network" value={welcome.wifi.network} />
        <p className="text-sm leading-relaxed text-muted-foreground">
          Password and QR code can be found on the fridge.
        </p>
      </section>

      <section className="flex flex-col gap-2 rounded-2xl border bg-card p-4" aria-labelledby="parking-title">
        <h2 id="parking-title" className="flex items-center gap-2 font-serif text-xl font-medium">
          <Car className="size-5 text-oak" aria-hidden />
          Parking
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{welcome.parking}</p>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4" aria-labelledby="forecast-title">
        <h2 id="forecast-title" className="font-serif text-xl font-medium">
          Weather Forecast for St Helena Bay
        </h2>
        <WeatherSection />
      </section>

      <nav aria-labelledby="guide-nav-title" className="flex flex-col gap-3">
        <h2 id="guide-nav-title" className="font-serif text-2xl font-medium">
          Explore the guide
        </h2>
        <ul className="grid grid-cols-2 gap-3">
          {tiles.map(({ section, label, description, icon: Icon }) => (
            <li key={section}>
              <button
                type="button"
                onClick={() => onNavigate(section)}
                className="group flex h-full min-h-32 w-full flex-col justify-between gap-3 rounded-2xl border bg-card p-4 text-left transition-colors hover:bg-muted active:scale-[0.98]"
              >
                <span className="flex w-full items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <ChevronRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="font-medium leading-tight">{label}</span>
                  <span className="text-xs leading-snug text-muted-foreground">{description}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

function TimeCard({ icon: Icon, label, time, note }: { icon: LucideIcon; label: string; time: string; note: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border bg-card p-4">
      <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <Icon className="size-4 text-oak" aria-hidden />
        {label}
      </span>
      <span className="font-serif text-3xl font-medium">
        <span className="sr-only">{note} </span>
        {time}
      </span>
    </div>
  )
}

type WeatherDay = {
  date: string
  weatherCode: number
  maxTemperature: number
  minTemperature: number
  maxWindSpeed: number
  rainProbability: number | null
  precipitationSum: number | null
}

const ST_HELEN_BAY = { latitude: -32.42, longitude: 17.58 }

function getWeatherCondition(code: number): { icon: LucideIcon; label: string } {
  if (code === 0) return { icon: Sun, label: 'Clear' }
  if (code <= 2) return { icon: CloudSun, label: 'Partly cloudy' }
  if (code === 3) return { icon: Cloud, label: 'Overcast' }
  if (code === 45 || code === 48) return { icon: CloudFog, label: 'Fog' }
  if (code >= 51 && code <= 57) return { icon: CloudRain, label: 'Drizzle' }
  if (code >= 61 && code <= 67) return { icon: CloudRain, label: 'Rain' }
  if (code >= 71 && code <= 77) return { icon: Snowflake, label: 'Snow' }
  if (code >= 80 && code <= 82) return { icon: CloudRain, label: 'Showers' }
  if (code >= 85 && code <= 86) return { icon: Snowflake, label: 'Snow showers' }
  if (code >= 95) return { icon: CloudLightning, label: 'Thunderstorm' }
  return { icon: Cloud, label: 'Cloudy' }
}

function WeatherSection() {
  const [days, setDays] = useState<WeatherDay[] | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const loadWeather = async () => {
      try {
        const params = new URLSearchParams({
          latitude: String(ST_HELEN_BAY.latitude),
          longitude: String(ST_HELEN_BAY.longitude),
          daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,precipitation_sum,wind_speed_10m_max',
          timezone: 'Africa/Johannesburg',
          forecast_days: '3',
        })

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error('Weather request failed')

        const data = await response.json()
        const daily = data.daily
        if (!daily?.time) throw new Error('Weather data unavailable')

        setDays(
          daily.time.slice(0, 3).map((date: string, index: number) => ({
            date,
            weatherCode: daily.weather_code[index],
            maxTemperature: daily.temperature_2m_max[index],
            minTemperature: daily.temperature_2m_min[index],
            maxWindSpeed: daily.wind_speed_10m_max[index],
            rainProbability: daily.precipitation_probability_max?.[index] ?? null,
            precipitationSum: daily.precipitation_sum?.[index] ?? null,
          })),
        )
      } catch (error) {
        if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true)
      }
    }

    void loadWeather()
    return () => controller.abort()
  }, [])

  const labels = ['Today', 'Tomorrow', 'Day after']

  return (
    <section className="flex flex-col gap-2" aria-label="Three-day weather forecast">
      <div className="grid grid-cols-3 gap-2" aria-live="polite">
        {labels.map((label, index) => {
          const day = days?.[index]
          const condition = day ? getWeatherCondition(day.weatherCode) : null
          const ConditionIcon = condition?.icon ?? Cloud

          return (
            <article key={label} className="flex min-h-40 flex-col items-center rounded-2xl border bg-card p-3 text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
              {day ? (
                <>
                  <ConditionIcon className="mt-2 size-8 text-oak" aria-hidden />
                  <p className="mt-1 text-[0.7rem] leading-tight text-muted-foreground">{condition?.label}</p>
                  <p className="mt-2 font-serif text-xl font-medium">
                    {Math.round(day.maxTemperature)}°C <span className="text-sm text-muted-foreground">/ {Math.round(day.minTemperature)}°C</span>
                  </p>
                  <div className="mt-auto flex flex-col gap-1 pt-2 text-[0.6rem] leading-tight text-muted-foreground">
                    <span className="flex items-center justify-center gap-1">
                      <Wind className="size-3.5" aria-hidden />
                      {Math.round(day.maxWindSpeed)} km/h
                    </span>
                    {day.rainProbability !== null && (
                      <span className="flex items-center justify-center gap-1">
                        <Droplets className="size-2.5" aria-hidden />
                        {Math.round(day.rainProbability)}%
                        {day.precipitationSum !== null && (
                          <> · {day.precipitationSum.toFixed(1)} mm</>
                        )}
                      </span>
                    )}
                  </div>
                </>
              ) : (
                <p className="mt-6 text-xs text-muted-foreground">
                  {failed ? 'Weather unavailable' : 'Loading weather…'}
                </p>
              )}
            </article>
          )
        })}
      </div>

      <p className="text-[0.65rem] leading-snug text-muted-foreground">
        Weather data by{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          Open-Meteo.com
        </a>
      </p>
    </section>
  )
}
