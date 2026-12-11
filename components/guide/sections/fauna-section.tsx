'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Check, ExternalLink } from 'lucide-react'
import { ActionLink } from '@/components/guide/action-link'
import { FilterChips } from '@/components/guide/filter-chips'
import { SectionHeading } from '@/components/guide/section-heading'
import { guidebook, type Animal } from '@/lib/guidebook'
import { cn } from '@/lib/utils'

const STORAGE_KEY = 'casa-corsica-seen-fauna'

export function FaunaSection() {
  const [category, setCategory] = useState('all')
  const [seen, setSeen] = useState<Record<string, boolean>>({})

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) setSeen(JSON.parse(saved) as Record<string, boolean>)
    } catch {
      // If storage is unavailable, the section still works for the current visit.
    }
  }, [])

  const toggleSeen = (animal: Animal) => {
    setSeen((current) => {
      const next = { ...current, [animal.id]: !current[animal.id] }
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage restrictions; state remains available in this session.
      }
      return next
    })
  }

  const animals = guidebook.fauna.animals.filter(
    (animal) => category === 'all' || animal.category === category,
  )

  return (
    <div className="flex flex-col gap-6">
      <SectionHeading
        eyebrow="Local fauna"
        title="Meet the locals"
        intro="Keep an eye out for wildlife around Shelley Point and the West Coast. Please observe animals from a safe distance."
      />

      <FilterChips
        label="Filter by animal type"
        options={guidebook.fauna.categories}
        value={category}
        onChange={setCategory}
      />

      <div className="flex flex-col gap-4">
        {animals.map((animal) => {
          const isSeen = Boolean(seen[animal.id])
          return (
            <article
              key={animal.id}
              className={cn(
                'overflow-hidden rounded-2xl border bg-card text-card-foreground transition-all duration-500',
                isSeen && 'opacity-45 grayscale-[35%]',
              )}
            >
              <div className="relative aspect-[16/10] bg-muted">
                <Image
                  src={animal.image || '/placeholder.svg'}
                  alt={animal.name}
                  fill
                  sizes="(min-width: 640px) 600px, 100vw"
                  className="object-cover"
                  loading="lazy"
                />
                <label className="absolute right-3 top-3 flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-background/95 px-3 py-2 text-sm font-semibold shadow-sm backdrop-blur">
                  <input
                    type="checkbox"
                    checked={isSeen}
                    onChange={() => toggleSeen(animal)}
                    className="peer sr-only"
                  />
                  <span
                    className={cn(
                      'flex size-5 items-center justify-center rounded-md border-2 border-primary bg-background text-primary-foreground transition-colors',
                      isSeen && 'border-primary bg-primary',
                    )}
                    aria-hidden
                  >
                    {isSeen && <Check className="size-3.5" />}
                  </span>
                  Seen
                </label>
              </div>
              <div className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1.5">
                    <h2 className="font-serif text-xl font-medium leading-tight text-balance">{animal.name}</h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">{animal.description}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-xs font-medium capitalize text-secondary-foreground">
                    {animal.category}
                  </span>
                </div>
                <ActionLink
                  href={animal.wikipediaUrl}
                  external
                  variant="outline"
                  aria-label={`Read more about ${animal.name} on Wikipedia`}
                >
                  Read more
                  <ExternalLink className="size-4" aria-hidden />
                </ActionLink>
              </div>
            </article>
          )
        })}
        {animals.length === 0 && (
          <p className="rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
            No animals in this category yet.
          </p>
        )}
      </div>
    </div>
  )
}
