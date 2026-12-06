import project1 from '~/assets/images/projects/project-1.png?url'
import project2 from '~/assets/images/projects/project-2.png?url'
import project3 from '~/assets/images/projects/project-3.png?url'
import project4 from '~/assets/images/projects/project-4.png?url'
import project5 from '~/assets/images/projects/project-5.png?url'
import project6 from '~/assets/images/projects/project-6.png?url'

export interface OngoingProjectImage {
  src: string
  alt: string
}

export interface OngoingProject {
  id: string
  title: string
  category: string
  images: OngoingProjectImage[]
}

/**
 * Proyek yang sedang dikerjakan. Setiap proyek memiliki beberapa foto
 * dokumentasi yang ditampilkan melalui galeri modal.
 */
export const ongoingProjects: OngoingProject[] = [
  {
    id: 'cluster-maple-ca-01',
    title: 'Proyek Blok CA-01 Cluster Maple',
    category: 'Konstruksi Bangunan',
    images: [
      {
        src: project1,
        alt: 'Progres struktur bangunan Proyek Blok CA-01 Cluster Maple',
      },
      {
        src: project2,
        alt: 'Pekerjaan struktur dan scaffolding Proyek Blok CA-01 Cluster Maple',
      },
      {
        src: project3,
        alt: 'Progres pekerjaan interior Proyek Blok CA-01 Cluster Maple',
      },
    ],
  },
  {
    id: 'cluster-maple-cd-01',
    title: 'Proyek Cluster Maple Blok CD-01',
    category: 'Konstruksi Bangunan',
    images: [
      {
        src: project5,
        alt: 'Progres struktur dan kolam Proyek Cluster Maple Blok CD-01',
      },
      {
        src: project6,
        alt: 'Tampak depan bangunan dalam proses renovasi Proyek Cluster Maple Blok CD-01',
      },
      {
        src: project4,
        alt: 'Progres pekerjaan interior Proyek Cluster Maple Blok CD-01',
      },
    ],
  },
]
