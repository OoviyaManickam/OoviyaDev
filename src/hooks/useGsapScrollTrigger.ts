import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapScrollTrigger(
  callback: (gsap: typeof import('gsap').default, ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger) => gsap.core.Timeline | gsap.core.Tween | ScrollTrigger | void,
  deps: React.DependencyList = []
) {
  const ctx = useRef<gsap.Context | null>(null)

  useEffect(() => {
    ctx.current = gsap.context(() => {
      callback(gsap, ScrollTrigger)
    })
    return () => ctx.current?.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
