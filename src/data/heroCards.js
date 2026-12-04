// Kartu kolase hero:  kolom, aspect ratio, rotasi, split travel, parallax speed.
// 4 Columns with organic asymmetry matching real editorial contact prints & Image 1:
// - Varied aspect ratios (square 1:1, tall portrait 3:4, wide 16:9, classic 4:3 & 16/11)
// - Staggered column vertical baselines (0px, 36px, -28px, 24px)
// - Micro-rotations (-1.4deg to +1.5deg) for tactile depth
// - Asymmetric split translation distances
// Motion: spring-smoothed scroll parallax; curtain ring staging (inner columns part first,
// outer wings follow by 120ms). The headline sits BELOW the collage (z-8 vs z-10) so the
// curtain physically uncovers it instead of the text stacking on top of the photos.
// Entrance choreography ~2.6s: grid settles 0–1.5s, curtain glides 0.87–2.28s,
// text emerges from 1.2s, headline and CTA settle ~2.5–2.6s. Long S-curve easing
// keeps the reveal readable.
export const columnsData = [
  // Column 1 (Left Outer)
  {
    colIdx: 0,
    offsetY: 'mt-0',
    splitTop: -230,
    splitBottom: 235,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=600&q=80',
        alt: 'Drumkit overhead rehearsal',
        aspect: 'aspect-[4/3]',
        rotate: -1.2,
        delay: 0.03,
      },
      {
        src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
        alt: 'Live drum solo performance',
        aspect: 'aspect-[16/11]',
        rotate: 0.8,
        delay: 0.07,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
        alt: 'Concert stage illumination',
        aspect: 'aspect-[1/1]',
        rotate: -0.6,
        delay: 0.05,
      },
      {
        src: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=600&q=80',
        alt: 'Acoustic guitar fingerstyle',
        aspect: 'aspect-[16/10]',
        rotate: 1.0,
        delay: 0.1,
      },
    ],
    parallaxSpeed: -35,
  },
  // Column 2 (Left Inner - staggered down)
  {
    colIdx: 1,
    offsetY: 'mt-7 sm:mt-9',
    splitTop: -275,
    splitBottom: 280,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1522083165195-3424ed129620?auto=format&fit=crop&w=600&q=80',
        alt: 'Acoustic guitar lesson',
        aspect: 'aspect-[16/9]',
        rotate: 1.2,
        delay: 0.08,
      },
      {
        src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=600&q=80',
        alt: 'Contemporary dance stage',
        aspect: 'aspect-[4/3]',
        rotate: -1.4,
        delay: 0.04,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1521302200778-33500795e128?auto=format&fit=crop&w=600&q=80',
        alt: 'Grand piano keys practice',
        aspect: 'aspect-[5/4]',
        rotate: 0.9,
        delay: 0.09,
      },
      {
        src: 'https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?auto=format&fit=crop&w=600&q=80',
        alt: 'Theatre stage performance',
        aspect: 'aspect-[4/3]',
        rotate: -0.8,
        delay: 0.12,
      },
    ],
    parallaxSpeed: 30,
  },
  // Column 3 (Right Inner - staggered up)
  {
    colIdx: 2,
    offsetY: '-mt-6 sm:-mt-8',
    // Travels further than its neighbours: its 3/4 portrait card hangs lowest and
    // would otherwise rest on top of the eyebrow. -320 keeps ~45px of clear air
    // above the eyebrow at 1440x900 and more on shorter/narrower viewports.
    splitTop: -320,
    splitBottom: 275,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80',
        alt: 'Vocal studio recording mic',
        aspect: 'aspect-[5/4]',
        rotate: -0.9,
        delay: 0.05,
      },
      {
        src: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=600&q=80',
        alt: 'Band live sound stage',
        aspect: 'aspect-[3/4]',
        rotate: 1.5,
        delay: 0.09,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?auto=format&fit=crop&w=600&q=80',
        alt: 'Guitar mentorship session',
        aspect: 'aspect-[16/11]',
        rotate: -1.1,
        delay: 0.08,
      },
      {
        src: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80',
        alt: 'Cellist orchestra session',
        aspect: 'aspect-[1/1]',
        rotate: 0.7,
        delay: 0.11,
      },
    ],
    parallaxSpeed: -35,
  },
  // Column 4 (Right Outer - staggered down)
  {
    colIdx: 3,
    offsetY: 'mt-5 sm:mt-6',
    splitTop: -240,
    splitBottom: 245,
    topGroup: [
      {
        src: 'https://images.unsplash.com/photo-1526478806334-5fd488fcaabc?auto=format&fit=crop&w=600&q=80',
        alt: 'Electric bass guitarist on stage',
        aspect: 'aspect-[4/3]',
        rotate: 1.1,
        delay: 0.08,
      },
      {
        src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
        alt: 'Youth strings rehearsal',
        aspect: 'aspect-[16/10]',
        rotate: -1.3,
        delay: 0.06,
      },
    ],
    bottomGroup: [
      {
        src: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=600&q=80',
        alt: 'Brass saxophone performance',
        aspect: 'aspect-[4/3]',
        rotate: 0.8,
        delay: 0.09,
      },
      {
        src: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=600&q=80',
        alt: 'Stage performance lighting',
        aspect: 'aspect-[16/9]',
        rotate: -0.6,
        delay: 0.12,
      },
    ],
    parallaxSpeed: 30,
  },
]

// Src semua 16 kartu — dipakai Preloader untuk <link rel=preload> agar gambar
// hero sudah siap saat entrance dimulai (Hero di-mount setelah preloader exit).
export const heroImageUrls = columnsData.flatMap((c) => [...c.topGroup, ...c.bottomGroup]).map((c) => c.src)
