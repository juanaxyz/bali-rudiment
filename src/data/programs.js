// Data program dari owner (Juni 2026). Copy bahasa Indonesia diterjemahkan ke
// bahasa site. Jangan kembalikan ke kategori fiktif (Instrumental Lessons /
// Vocal & Performing Arts / Audio Production & Tech / Ensemble & Masterclass).
//
// ponytail: Music Theory & Teacher Training belum dapat detail copy dari owner —
// kartunya men-link ke /book, bukan halaman detail.
// ponytail: foto program masih Unsplash — tunggu foto otentik dari owner.

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`

export const corePrograms = [
  {
    slug: 'private-lessons',
    name: 'PRIVATE INSTRUMENTAL LESSONS',
    tagline: 'One-on-one · All levels',
    blurb:
      'Drums, piano, guitar, violin, and more — private lessons built around your pace and goals.',
    image: img('photo-1514525253161-7a46d19cd819'),
  },
  {
    slug: 'vlog-podcast',
    name: 'VLOG & PODCAST',
    tagline: 'Content & Communication',
    blurb:
      'Two of the most popular content formats online today — and a great way for young people to learn public speaking, storytelling, teamwork, and video editing.',
    image: img('photo-1614707267537-b85aaf00c4b7'),
    body: [
      'Vlogging and podcasting are two of the most popular content formats online today — and for good reason. Both are engaging and entertaining, and they offer young people a great way to learn new things: public speaking, storytelling, acting, teamwork, broadcasting, and video editing.',
      'Why should children learn to make vlogs and podcasts? To develop good communication skills, to build critical thinking, and to grow in confidence and in the ability to connect with others. Putting yourself out there can feel daunting at first — but as experience builds, so does confidence in your own ability. And that is a good feeling.',
    ],
  },
  {
    slug: 'music-production',
    name: 'MUSIC PRODUCTION',
    tagline: 'Studio & Sound',
    blurb:
      'Digital music making from the ground up — experiment with sounds and effects until your track is unmistakably yours.',
    image: img('photo-1598488035139-bdbb2231ce04'),
    body: [
      'Our Music Production program is built to help children start producing music early. We give them the chance to learn the fundamentals of making music digitally — and the possibilities for experimenting with sounds and effects until you find the perfect combination for your song are close to endless. You can be your own DJ.',
      'Building a project and creating something you are genuinely proud of is an extraordinary feeling. If you are looking for a creative and rewarding hobby, digital music production is for you.',
    ],
  },
  {
    slug: 'music-theory',
    name: 'MUSIC THEORY',
    tagline: 'Reading & Harmony',
    blurb:
      'Notation, harmony, and ear training — the grammar behind every instrument you play.',
    image: img('photo-1577896851231-70ef18881754'),
  },
  {
    slug: 'dance-like-a-star',
    name: 'DANCE LIKE A STAR!',
    tagline: 'Hip Hop · Traditional · More',
    blurb:
      'Dance as expression and confidence — hip hop, traditional dance, and every style in between.',
    image: img('photo-1465847899084-d164df4dedc6'),
    body: [
      'Why is dancing so important for children from an early age? Dance is physical, social, and emotional — a way to express yourself and your feelings creatively, with a real effect on self-confidence. Dancing makes you comfortable in your own skin, and it shows in your body language and in your whole attitude. It also helps you feel more confident in other parts of everyday life.',
      'Hip hop, traditional dance, or any other style — all of it is here for you at Bali Rudiment. Come dance, and leave the daily routine behind for a while.',
    ],
  },
  {
    slug: 'musical-theatre',
    name: 'MUSICAL THEATRE',
    tagline: 'Sing · Act · Dance',
    blurb:
      'Music, dance, and acting in one stage package — a full performance experience built on teamwork.',
    image: img('photo-1493225457124-a3eb161ffa5f'),
    body: [
      'Musical theatre is a unique and compelling form of entertainment that brings music, dance, and acting together at once — a complete package that leaves a deep impression on your child. They will be introduced to a range of musical styles, to other histories and cultures, to social themes, and above all to working as a team to create a beautiful show.',
      'If you have never been involved in musical theatre before, come and try it here. You may just discover a hidden talent and grow a passion that stays with you.',
    ],
  },
  {
    slug: 'teacher-training',
    name: 'TEACHER TRAINING',
    tagline: 'Pelatihan Guru',
    blurb: 'Training the next generation of music and performing-arts educators.',
    image: img('photo-1573496359142-b8d87734a5a2'),
  },
  {
    slug: 'diploma-masterclass',
    name: 'DIPLOMA & MASTERCLASS',
    tagline: 'Career Pathway',
    blurb:
      'A diploma that prepares students for degree programs and professional auditions.',
    image: img('photo-1546410531-bb4caa6b424d'),
    body: [
      'A diploma in music is a major asset for anyone who wants to pursue a career in the music industry. This program equips students with the skills and knowledge needed to succeed in a competitive musical world — in short, the diploma guides and prepares students toward a bachelor’s or master’s degree.',
      'The Diploma program gives you the chance to meet others who share your interests, learn from experienced instructors, and audition for college music programs or professional orchestras.',
    ],
  },
]

// Program spesial — gratis untuk semua siswa (copy owner).
export const specialPrograms = [
  {
    slug: 'music-workshop',
    name: 'MUSIC WORKSHOP',
    tagline: 'Open to everyone',
    blurb:
      'One of our special programs, designed to help students learn about and appreciate music. Anyone who wants to join is welcome.',
    body: [
      'The Music Workshop is one of our special programs, designed to help students learn about and appreciate music. Anyone who wants to join is welcome — and there is a great deal to be gained from it.',
      'Workshop participants learn about different musical genres, how to read musical notation, and other essential techniques — while meeting new people, performing in front of an audience, and picking up new skills.',
    ],
  },
  {
    slug: 'choir',
    name: 'CHOIR',
    tagline: 'Paduan Suara',
    blurb:
      'A great step toward better vocal skills and new friendships — no professional singing background needed.',
    body: [
      'Joining a choir is a great step toward improving your vocal skills and the chance to meet new people. Anyone can take part in this special program — you do not need to be a professional singer to participate.',
      'Singing in a choir can be a fun and rewarding experience. Being part of one helps you develop confidence and communication skills — and a choir is often a close, supportive community with a real family feeling. Whether you join a choir that already exists or start the activity on your own initiative, there are plenty of good reasons to get involved.',
    ],
  },
  {
    slug: 'percussion-ensemble',
    name: 'PERCUSSION ENSEMBLE',
    tagline: 'Rhythm & Groove',
    blurb:
      'Have fun with unique sounds and add new colors to your music — the most efficient path to percussion mastery.',
    body: [
      'Want to have fun with unique sounds and add new colors to your music? Our Percussion Ensemble is exactly the right place for all of it.',
      'The Percussion Ensemble is the most efficient way for students to develop their percussion talent, both technically and musically. Percussionists are known as some of the most gifted people in music — and by joining an ensemble, you get the chance to learn from some of the best musicians around and sharpen your own skills.',
    ],
  },
  {
    slug: 'chamber-orchestra',
    name: 'CHAMBER ORCHESTRA',
    tagline: 'The Classical Repertoire',
    blurb:
      'Perform some of the most beautiful and challenging works ever written, in collaboration with other musicians.',
    body: [
      'The prospect of joining a Chamber Orchestra is deeply exciting for any musician — the chance to learn from some of the best musicians in the world is not to be missed. Anyone with a real passion for music and the willingness to commit to practice and to spectacular performance can join our Chamber Orchestra.',
      'You will have the chance to perform some of the most beautiful and challenging works ever written, and you will gain valuable experience collaborating with other musicians. Our Chamber Orchestra gives musicians the chance to grow and develop through a learning experience no other ensemble can match.',
    ],
  },
]

export const allPrograms = [...corePrograms, ...specialPrograms]

export function getProgram(slug) {
  return allPrograms.find((p) => p.slug === slug)
}
