export function useScrolled(threshold = 8) {
  const isScrolled = ref(false)

  function update() {
    isScrolled.value = window.scrollY > threshold
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', update)
  })

  return { isScrolled }
}

export function useActiveSection(sectionIds: string[]) {
  const activeSection = ref(sectionIds[0] ?? '')

  onMounted(() => {
    const sections = sectionIds
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (sections.length === 0) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) {
          activeSection.value = visible.target.id
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    sections.forEach(section => observer.observe(section))

    onBeforeUnmount(() => {
      observer.disconnect()
    })
  })

  return { activeSection }
}

export function scrollToHash(hash: string) {
  const id = hash.replace('#', '')
  const element = document.getElementById(id)

  if (!element) {
    return
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  })
}
