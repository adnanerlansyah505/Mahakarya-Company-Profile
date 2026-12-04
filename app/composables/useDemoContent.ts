interface DemoFlagged {
  isDemo: boolean
}

/**
 * Menyaring data demonstrasi agar tidak ikut dirilis ke produksi.
 * - Di lingkungan pengembangan (dev), konten demo ditampilkan untuk
 *   keperluan visual testing.
 * - Di produksi, konten demo disembunyikan kecuali
 *   NUXT_PUBLIC_SHOW_DEMO_CONTENT=true diaktifkan.
 */
export function useDemoContent() {
  const config = useRuntimeConfig()
  const showDemoContent = String(config.public.showDemoContent) === 'true'

  const showDemo = import.meta.dev || showDemoContent

  function published<T extends DemoFlagged>(items: T[]): T[] {
    return showDemo ? items : items.filter(item => !item.isDemo)
  }

  return { isDev: import.meta.dev, showDemo, published }
}