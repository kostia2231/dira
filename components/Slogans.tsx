'use client'

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useTranslations } from "next-intl"

const SLOGAN_KEYS = ["first", "second", "third"] as const
const INTERVAL_MS = 5000
const ROLL_SECONDS = 1.1
// Opacity changes faster than the movement, so the two texts overlap only briefly.
const FADE_SECONDS = 0.5

export default function Slogans() {
  const t = useTranslations("welcome")
  const slogan = useTranslations("slogan")
  const [{ index, previous }, setState] = useState<{
    index: number
    previous: number | null
  }>({ index: 0, previous: null })
  const currentRef = useRef<HTMLSpanElement>(null)
  const previousRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setState((s) => ({
        index: (s.index + 1) % SLOGAN_KEYS.length,
        previous: s.index,
      }))
    }, INTERVAL_MS)
    return () => clearInterval(interval)
  }, [])

  // Drum roll: the old slogan leaves upwards while the next one rises from below.
  useGSAP(
    () => {
      const current = currentRef.current
      if (!current) return

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(current, { yPercent: 0, autoAlpha: 1 })
        if (previousRef.current) gsap.set(previousRef.current, { autoAlpha: 0 })
        return
      }

      const isFirst = previous === null
      const delay = isFirst ? 0.2 : 0
      gsap.fromTo(
        current,
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: ROLL_SECONDS,
          ease: isFirst ? "power4.out" : "power3.inOut",
          delay,
        },
      )
      gsap.fromTo(
        current,
        { autoAlpha: 0 },
        {
          autoAlpha: 1,
          duration: FADE_SECONDS,
          ease: "power1.out",
          // The new text starts to show once the old one is mostly gone.
          delay: isFirst ? delay : (ROLL_SECONDS - FADE_SECONDS) / 2,
        },
      )

      const leaving = previousRef.current
      if (leaving) {
        gsap.fromTo(
          leaving,
          { yPercent: 0 },
          { yPercent: -100, duration: ROLL_SECONDS, ease: "power3.inOut" },
        )
        gsap.fromTo(
          leaving,
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            duration: FADE_SECONDS,
            ease: "power1.in",
            delay: (ROLL_SECONDS - FADE_SECONDS) / 4,
          },
        )
      }
    },
    { dependencies: [index] },
  )

  return (
    <>
      <div className="flex flex-col justify-end h-full">
        <span>
          {t("path")}
        </span>
        {/* Both slogans share one grid cell; the padding keeps tall letters and
            descenders from being cut by the clipping box. */}
        <span className="grid overflow-hidden py-[0.12em] -my-[0.12em]">
          {previous !== null && (
            <span
              key={previous}
              ref={previousRef}
              aria-hidden="true"
              className="col-start-1 row-start-1"
              style={{ visibility: "hidden" }}
            >
              {slogan(SLOGAN_KEYS[previous])}
            </span>
          )}
          <span
            key={index}
            ref={currentRef}
            className="col-start-1 row-start-1"
            style={{ visibility: "hidden" }}
          >
            {slogan(SLOGAN_KEYS[index])}
          </span>
        </span>
      </div>
    </>
  )
}
