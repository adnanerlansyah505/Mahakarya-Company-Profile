export interface NavItem {
  label: string
  to: string
}

export const navItems: NavItem[] = [
  { label: 'Beranda', to: '#beranda' },
  { label: 'Tentang Kami', to: '#tentang' },
  { label: 'Layanan', to: '#layanan' },
  { label: 'Portofolio', to: '#portofolio' },
  { label: 'Testimoni', to: '#testimoni' },
  { label: 'Kontak', to: '#kontak' },
]

export const footerServiceLinks = [
  'Konstruksi Bangunan',
  'Sipil & Infrastruktur',
  'Plumbing & Elektrikal',
  'Layanan Arsitektural',
]
