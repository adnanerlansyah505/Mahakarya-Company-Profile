interface DemoFlagged {
  isDemo: boolean
}

/**
 * Menyaring data demonstrasi agar tidak ikut dirilis ke produksi.
 * - Di lingkungan pengembangan (dev), konten demo ditampilkan untuk
 *   keperluan visual testing.
 * - Di produksi, konten demo disembunyikan dan hanya konten terverifikasi
 *   (isDemo: false) yang ditampilkan.
 */
export function useDemoContent() {
  const isDev = import.meta.dev

  function published<T extends DemoFlagged>(items: T[]): T[] {
    return isDev ? items : items.filter(item => !item.isDemo)
  }

  return { isDev, published }
}