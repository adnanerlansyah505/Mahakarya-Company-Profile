import portfolio1 from '~/assets/images/portfolios/portfolio-1.png?url'
import portfolio2 from '~/assets/images/portfolios/portfolio-2.png?url'
import portfolio3 from '~/assets/images/portfolios/portfolio-3.png?url'
import portfolio4 from '~/assets/images/portfolios/portfolio-4.png?url'
import portfolio5 from '~/assets/images/portfolios/portfolio-5.png?url'
import portfolio6 from '~/assets/images/portfolios/portfolio-6.png?url'
import portfolio7 from '~/assets/images/portfolios/portfolio-7.png?url'
import portfolio8 from '~/assets/images/portfolios/portfolio-8.png?url'

export interface PortfolioItem {
  id: string
  title: string
  category: string
  image: string
  imageAlt: string
}

/**
 * Portofolio proyek yang telah dikerjakan PT Mahakarya Bangunan Nusantara.
 * Semua gambar berasal dari aset proyek hunian, sehingga kategorinya
 * dikelompokkan sebagai pekerjaan konstruksi bangunan.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: 'maple-cc-27',
    title: 'Maple CC-27',
    category: 'Konstruksi Bangunan',
    image: portfolio1,
    imageAlt: 'Tampak depan rumah Maple CC-27 dengan fasad modern dan rooftop',
  },
  {
    id: 'vernonia-da-01',
    title: 'Vernonia DA-01',
    category: 'Konstruksi Bangunan',
    image: portfolio2,
    imageAlt: 'Tampak depan rumah Vernonia DA-01 dengan fasad putih dan carport',
  },
  {
    id: 'vernonia-dd-01',
    title: 'Vernonia DD-01',
    category: 'Konstruksi Bangunan',
    image: portfolio3,
    imageAlt: 'Tampak depan rumah Vernonia DD-01 dengan balkon dan carport',
  },
  {
    id: 'vernonia-dg-02',
    title: 'Vernonia DG-02',
    category: 'Konstruksi Bangunan',
    image: portfolio4,
    imageAlt: 'Tampak depan rumah Vernonia DG-02 dengan fasad klasik modern',
  },
  {
    id: 'cluster-maple-cf-23',
    title: 'Cluster Maple blok CF-23',
    category: 'Konstruksi Bangunan',
    image: portfolio5,
    imageAlt: 'Tampak depan rumah Cluster Maple blok CF-23 dengan carport',
  },
  {
    id: 'maple-cd-32',
    title: 'Maple blok CD-32',
    category: 'Konstruksi Bangunan',
    image: portfolio6,
    imageAlt: 'Tampak depan rumah Maple blok CD-32 dengan aksen cokelat',
  },
  {
    id: 'maple-cd-38',
    title: 'Maple CD-38',
    category: 'Konstruksi Bangunan',
    image: portfolio7,
    imageAlt: 'Tampak depan rumah Maple CD-38 dengan fasad kayu modern',
  },
  {
    id: 'maple-cb-02',
    title: 'Maple blok CB-02',
    category: 'Konstruksi Bangunan',
    image: portfolio8,
    imageAlt: 'Tampak depan rumah Maple blok CB-02 dengan taman dan fasad modern',
  },
]
