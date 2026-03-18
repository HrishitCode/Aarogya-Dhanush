import type {
  AccordionItem,
  BtcpPage,
  FooterLink,
  JourneyPage,
  NavItem,
  PageData,
  FellowshipPage,
  AboutPage,
} from '../types'

export const navItems: NavItem[] = [
  { label: 'About', path: '/about' },
  { label: 'Fellowship', path: '/fellowship' },
  { label: 'Odyssey - 1', path: '/fellowship/odyssey-1' },
  { label: 'Odyssey - 2', path: '/fellowship/odyssey-2' },
  { label: 'Odyssey - BTCP', path: '/fellowship/odyssey-btcp' },
]

export const footerLinks: FooterLink[] = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/karmita-pandey-8368aa215/',
  },
  { label: 'Twitter', href: 'https://twitter.com/KarmitaPandey' },
]

const sharedCommunityGoalImage = {
  src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SS3H2O88-ZgxYUGuyvgoPshZJBOT0aouEF0l-Ffq7mEYGaK9idl_XRt9h0c3_WxfB6o8fW0YLsfVxB6vREwwmQM0cXhEom65wGkTdYMxsUXxJbI7zA6Cv4kJ1UHjZID6CowVR-1tmsR1Jtr_KUtT3byd3QKxHsSoZwkyqOM-o4HCJhWmihHCsF4VubjvsOPvH2GlIvTa6stbSSfBC89heznbUEBAuyTacZlX0g=w1280',
  alt: 'Classroom and community engagement moment',
}

const odysseyOneGoals: AccordionItem[] = [
  {
    id: 'odyssey-1-goal-1',
    title: 'GOAL 1: Leading Self',
    bullets: [
      'Designed and executed lessons using the 5 Magic Questions in 100% of plans, ensuring clarity and student ownership.',
      'Achieved 60%+ average in weekly assessments through intentional planning and data-driven instruction.',
      'Visited homes of 100% students, using contextual insights to inform classroom strategies.',
      'Maintained calm and focused execution, modeling resilience and adaptability in class.',
      'Facilitated 6+ experiential formats: digital room, films, nature walks, games, experiments, and dream discussions.',
      'Led 0.4% growth in Reading Comprehension from MOY to EOY.',
      'Drove 8% increase in Math Mastery from MOY to EOY.',
      'Identified strengths in factual recall and vocabulary, targeting inference and grammar for further growth.',
      'Prioritized joyful learning, building student confidence, curiosity, and participation.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SQ_IRnwJyk7e0jyMOYh1UbfuphaFM_8VnJbiCj1nBt5RoKKI5vmEC_PRyfmMuIEFrSsIrmI1VEH0hp47UD3vXGM-6J3bfzd2MIg_omZKH6xNVEtRFSU548ViBDwEQgFFlYLPZSu1D8pPOpNTy1wlCP-GQBo3bin_LkoX9Purj8Ael8wv_7KaSuL=w1280', alt: 'Odyssey 1 leading self classroom display' },
  },
  {
    id: 'odyssey-1-goal-2',
    title: 'GOAL 2: Leading Others',
    bullets: [
      '80% students engaged in empathy-building and peer collaboration.',
      'Led assemblies on social themes like literacy and multilingualism.',
      'Curated a classroom magazine with contributions from 10+ students; raised Rs 11,000 through a fundraiser for printing.',
      'Conducted 2 menstruation and hygiene sessions, boosting confidence among all girls.',
      'Ensured 100% student participation during the online learning transitions.',
      'Built a culture of voice, respect, and collective leadership in the Sunflower Squad.',
      "Conducted a Nukkad Natak on Mental Health Awareness Day with Lakshya The Theatre Society, Kamala Nehru College, Delhi University.",
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0STxJg_m3pO09fsKA_MKoduyW2nC5ihHJg6806NRkjK6kADnH66oTUYEAxb5iaTlVmpNsnTDxCnx5IckOMlILhbN-m_vOz_qgBJePjDC2QVETC3sXvbq9A6tn_wT22X113zoFzbvx7-UK_K5DNXO7s3ZwQql3DFlfPLLi6Wxk6_KlwOlgot0CjkHnD8=w1280', alt: 'Students presenting and collaborating together' },
  },
  {
    id: 'odyssey-1-goal-3',
    title: 'GOAL 3: Leading India',
    bullets: [
      '100% students identified constitutional values or violations in real-life situations.',
      '85% students demonstrated empathy and initiated action toward local issues.',
      'Conducted 3+ group activities on justice, equality, and rights.',
      'Facilitated individual reflection tasks linking personal experiences to constitutional principles.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0STm3C5r3TKu618AdRe59vyiPZXHlOsF6J_oEz5bvsxRpusnT96CKJg7vwgH7h3wz7FFOdl9fsekdwsPQH71LYIg30vUJ9FsmhBx0YXpiq5UaVmAun1B5Kc6KRtqZAdLR6BRuLmf_Ht2PGWlsD_KbjbmPzcHQBKc69Z_BHO9-Ea3j3vl069MEuUoMfw=w1280', alt: 'Students working through civic learning activities' },
  },
  {
    id: 'odyssey-1-goal-4',
    title: 'GOAL 4: Mastering 5 Magic Questions',
    bullets: [
      'Incorporated the 5 Magic Questions in 80% of lessons in Year One.',
      'Built consistent habits of planning, executing, and reflecting through these questions.',
      'Strengthened student engagement and clarity of learning by aligning lessons with the 5 Magic Questions.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SThJa5hJtiz8e25HS9JzWSj0cAOVoKBKVnIcQVy3lHTu-Y6LctDIkn4xFcP_IWN6B4gC_mLYJ_htHAEDr3rlGHzsLZz-88ae94Ug-6IQAZNIRy60XAu_T1XVRL7BQBmGg6GFHlM6TXAQMWXJGEdU3XsJzTN3m_g3nJFL4pCc6Yh2RzBJ5Ajzyjc=w1280', alt: 'Instructional planning and classroom reflection artifacts' },
  },
  {
    id: 'odyssey-1-goal-5',
    title: 'GOAL 5: Visiting Homes & Communities',
    bullets: [
      'Achieved 100% parental engagement in Year One through home visits, phone calls, and parent meetings.',
      'Completed at least one home visit per student, ensuring every family was reached.',
      'Established strong school-home partnerships by making families active stakeholders in the classroom journey.',
    ],
    image: sharedCommunityGoalImage,
  },
]

const odysseyTwoGoals: AccordionItem[] = [
  {
    id: 'odyssey-2-goal-1',
    title: 'GOAL 1: Leading Self',
    subtitle: 'Building intentionality, discipline & instructional rigor',
    bullets: [
      'Designed lessons rooted in the 5 Magic Questions, building clarity and increasing student ownership.',
      'Drove consistent classroom routines, resulting in 75%+ students demonstrating improved independence in classwork.',
      'Facilitated multisensory learning experiences: digital labs, films, nature walks, experiments, and games.',
      'Led foundational academic growth with targeted small-group instruction.',
      'Math Half-Yearly pass rate: 75% and 71% across sections. Science Half-Yearly pass rate: 75% and 78%.',
      'Strengthened reading behaviours through structured reading time and visible literacy supports.',
      'Demonstrated resilience in transitions and maintained calm, intentional execution in class.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SRWHZuimD3DAzSGwPqlT0g16wCGiZS3eKoChqIy-h0g2NnOujZ61qaYs_9ZQxdSb9ks6ThkeZ_hCAZwLs7XprQPUNrxj21NmItMKexC39oi3roQFdJlBC4FbTjPIgS1wrnKGNwlR5vFsVb_uVq_O8zXh5DxMh1pawcAVG-oqxCn8RZXdL_5K0BvdFw=w1280', alt: 'Odyssey 2 instructional planning and classroom learning' },
  },
  {
    id: 'odyssey-2-goal-2',
    title: 'GOAL 2: Leading Others',
    subtitle: 'Nurturing empathy, collaboration & leadership in students',
    bullets: [
      'Built a warm, inclusive classroom culture prioritizing respect, voice, and collective problem-solving.',
      'Students engaged in regular reflective circles and empathy-building conversations.',
      'Initiated student-led projects including magazine contributions, assemblies, and thematic discussions.',
      'Ensured strong peer collaboration through group tasks, debates, and inquiry-led activities.',
      'Boosted student confidence through safe spaces for sharing and leadership opportunities.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SRh-1Fniut4EdbtioiT1yb6vR9DjpdsKIG-IvLY96AePYn8ua3__jjxPms1prLnVPWJBQfWY-4CJMWhTDKTrG09kjPh4Q11T2aB0QRqcg7gelqy7_wPrY_LWgu4VjarkY5KvIxk9ZV65BLctcHINCwhnJqXFv16NW764vQipJX2Jr-1ZR47IZ_Q07g=w1280', alt: 'Student collaboration and circle discussion' },
  },
  {
    id: 'odyssey-2-goal-3',
    title: 'GOAL 3: Leading India',
    subtitle: 'Empowering Students Through Health Literacy, Agency & Community Action',
    bullets: [
      'Conducted a detailed student and parent need analysis to understand awareness gaps related to cervical cancer and adolescent health.',
      'Designed and implemented a Cervavac awareness pilot with student-led presentations, interactive sessions, poster-making, and myth-busting discussions.',
      'Collected external feedback from medical and NGO stakeholders to strengthen accuracy and impact.',
      'Uploaded project artifacts, documentation, and reflections to the BTCP portal.',
      'Enabled students to connect learning with agency, health rights, and community well-being.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0STFMgEbkyY2Vk26P4xfARJTgna20MffXW-IrECmJQMVXM5OnjY_tCDtPeNhs-shnsfQsTN0dyViYdaZlpgUTB3MT8KKBRMMh4Csl6Pc-hW0tLiNdktb6owExZmkvt_G4F5pAmEu6GLqHJqNPxET2pvP4DZCDTak0LBp1Irl0AqtQcWS_uLtJKYhB_A=w1280', alt: 'Health literacy and student-led awareness work' },
  },
  {
    id: 'odyssey-2-goal-4',
    title: 'GOAL 4: Mastering 5 Magic Questions',
    subtitle: 'Strengthening Instructional Clarity, Intentionality & Student Ownership',
    bullets: [
      'Incorporated the 5 Magic Questions with increasing consistency across Year Two lessons.',
      'Aligned every unit and lesson to the MQ framework to help students understand why, what, and how they are learning.',
      'Used select MQs actively during live teaching to boost engagement, self-reflection, and ownership.',
      'Built habits of continuous improvement by using MQs to reflect after lessons and refine future decisions.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SQIxqAiidUp5CNDDJ_RUw-mgNdz1m8yq1_oLjHX6m3QFhlAF0lduAMX6BKbbeDriDFifY-zYkvQWcssVAnlD-V3nJVhefakAVknGfodEPUF5MCtf5aFlMQeKL1MuJipciVz25E7daBYv0bI6YGV4JZ-G5sS5TAvQnnR5iz4exTjm1JmzIGIUjQM=w1280', alt: 'Students working with reflective classroom prompts' },
  },
  {
    id: 'odyssey-2-goal-5',
    title: 'GOAL 5: Visiting Homes & Communities',
    subtitle: 'Building Deep Relationships Rooted in Context, Trust & Shared Responsibility',
    bullets: [
      'Achieved high parental engagement through home visits, phone calls, WhatsApp touchpoints, and parent-teacher conversations.',
      'Conducted home visits for a majority of students, helping understand family contexts and learning needs.',
      'Built trust-based partnerships with parents, strengthening their involvement in academic progress and well-being.',
      'Integrated community insights into classroom strategies so instruction remained grounded in lived realities.',
    ],
    image: sharedCommunityGoalImage,
  },
  {
    id: 'odyssey-2-goal-6',
    title: 'GOAL 6: Arogya Dhanush: Be The Change Project',
    subtitle: 'Empowering Students Through Health Literacy, Agency & Community Action',
    bullets: [
      'Conducted a detailed student and parent need analysis to understand awareness gaps related to cervical cancer, adolescent health, and HPV vaccination.',
      'Designed and facilitated a health literacy pilot with student-led presentations, poster-making, myth-busting discussions, and reflective conversations.',
      'Introduced students to accurate information about HPV, cancer prevention, and vaccination through age-appropriate, research-backed content.',
      'Encouraged students to create awareness materials to share with peers, siblings, and families.',
      'Initiated external expert feedback to ensure accuracy and contextual relevance.',
      'Uploaded project artifacts, reflections, and student voice to the BTCP portal.',
    ],
    image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SS3H2O88-ZgxYUGuyvgoPshZJBOT0aouEF0l-Ffq7mEYGaK9idl_XRt9h0c3_WxfB6o8fW0YLsfVxB6vREwwmQM0cXhEom65wGkTdYMxsUXxJbI7zA6Cv4kJ1UHjZID6CowVR-1tmsR1Jtr_KUtT3byd3QKxHsSoZwkyqOM-o4HCJhWmihHCsF4VubjvsOPvH2GlIvTa6stbSSfBC89heznbUEBAuyTacZlX0g=w1280', alt: 'Arogya Dhanush student awareness activity' },
  },
]

export const pages: PageData[] = [
  {
    kind: 'about',
    path: '/about',
    navLabel: 'About',
    hero: {
      eyebrow: 'Karmita Pandey',
      title: 'Praxis-rooted education, policy curiosity, and community-led change.',
      subtitle:
        'A Philosophy graduate and Teach For India Fellow teaching Science, Math, and literacy while building student agency beyond the classroom.',
      image: {
        src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SRmzgQPCycqIq_7vr_6odLE0PU59htRJiVZWC7sqR6g5Rh5d3EcvwaClyumxcVsiUKCprI4x_RWgd3vJqwyYcjA4FsnudVigNT4frOh9Mm0s3kgb_pKeyr-Hw6gUmp50diwSTYEjiB5eViC6V15bFNDVCJK8wCxmWTDURGQy0pJwVYGfr_Vk2gnRS65OodiNGCNzFex_8DCl3vJVLXOoFlHdatKt4395rMBkc8=w1280',
        alt: 'Portrait of Karmita Pandey',
      },
    },
    paragraphs: [
      'I’m Karmita Pandey- a Philosophy graduate and Teach For India Fellow, currently teaching Science, Math, and literacy to 90 seventh-grade students at Sarvodaya Senior Secondary School, Masjid Moth. My approach to education is rooted in the concept of praxis- the continuous cycle of transforming thought into action and action into lasting change.',
      'In my classroom, I focus on fostering student agency, encouraging my students to lead themselves, uplift others, and make a meaningful impact in their communities. Beyond the classroom, I actively engage with stakeholders to understand the lived realities of my students and co-create localized, sustainable solutions.',
      'My passion for policy and governance drives me to bridge grassroots experiences with systemic reform. I believe in nurturing young leaders who question courageously, lead with purpose, and envision a future where they are empowered to make a difference.',
      'Through my journey, I aim to build a generation that not only learns but also reimagines what is possible- for themselves, for others, and for India.',
    ],
  } satisfies AboutPage,
  {
    kind: 'fellowship',
    path: '/fellowship',
    navLabel: 'Fellowship',
    hero: {
      eyebrow: 'THEORIA. PRAXIS. PHILIA.',
      title: 'Theory to praxis, thought to transformation.',
      subtitle:
        'An inquiry-driven movement where reflection leads to action, and wisdom is lived through love.',
      image: {
        src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SS3nbWpLmSX5gjgBOtL15gBNa8e54OgQZ6JA-Awm7rI1q_2cCUZkkYG_sD8waRLlSyHuLulZHSLrDpV7IBrkgeERg0rAhW99u3yOv6kqGJI5pVD9vO47X4S4YwIO1tVM33VfwYBKNhTsxx4MIhONT4rkGeA0Pwk1SLYbFiNY0mCt-bX0VfCHQ67TtLTM792wjw-81N3GeFNQ8OWDstTzIsmTNiFEYSr5GfI=w1280',
        alt: 'Teach For India fellowship classroom moment',
      },
    },
    narrative: [
      'My fellowship has been more than a professional chapter- it has been a living journey where teaching, learning, and leadership intertwined like threads in a single tapestry. Each day in the classroom became an act of reflection and courage; each conversation, an opening into a larger world of understanding.',
      'I entered the classroom not just to teach, but to listen- to the laughter, silences, and questions that reveal what truly matters to children. I saw the classroom as both an inquiry lab and a living world: a space where ideas breathe, where curiosity becomes collaboration, and where every lesson invites us to reflect, connect, and grow together.',
      'Over time, I came to realize that the heart of education is not only about mastery of concepts, but about understanding lives- about seeing the child not as a learner alone, but as a thinker, a dreamer, and a citizen in the making.',
      'My work became a commitment to teach not just content, but curiosity and compassion; to learn not only methods, but meanings and stories; and to lead not through authority, but through authenticity, heart, and hope.',
      'Through it all, I discovered that leadership is not about standing ahead, but about walking alongside- creating spaces where others can think freely, express fearlessly, and dream boundlessly.',
    ],
    highlightsIntro:
      'Each of these moments captures how classroom dreams transformed into movements- built on purpose, creativity, and community.',
    highlights: [
      {
        title: 'City Conference 2024- Ushas: Voices of Dawn',
        body: 'Selected from over 400 Teach For India fellows, Ushas represented the collective imagination of my students: a student-led magazine celebrating expression, identity, and light.',
        image: {
          src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SSd4zwGDhM8a8otUBVo7-ilYR2Zw-DXJ-ndINqy3KykGPD0pCEmGkDmt1b1pDmPXCZDm8TUf8XSe4WuEaQnW9vz9NoxpOXVtUslT51WS031hACnBsNKk2TlyGP0e3I0bH9ui646hrYPDA27lMOYWzcLmnXwb_IEYA-LyYBNwVp3dYJOky2uPPYEGLByOIIlLt0-FGvnEdtk7RnhWzICcZSAaGHJctp0a0ASmEA=w1280',
          alt: 'Ushas highlight from city conference 2024',
        },
      },
      {
        title: 'City Conference 2025- Arogya Dhanush',
        body: 'Built in collaboration with the Indian Cancer Society, the campaign connected health and education through preventive healthcare and HPV vaccine awareness.',
        image: {
          src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SRElNMaZawbwir-lAsW0N-lP_3LEBD1c8dgPh77Wjt4JciXn8vS1whWzSdTZF1fKSTKLkJbRXEpsRXtrPvL9vmJZAK6Oh-k3oEDWoqa0f-w9IV6SsiiwFCPVIwYISvw-ocF3M3LwwRGq_OBIaI2cAuMwgUo6XZDV8J3XRmPg9pyHEXtM9l-M79_LNSibCcy03HqIl1Blo7JYNtL8_ZPuPkd6pis96KkEaJEvZY=w1280',
          alt: 'Arogya Dhanush city conference 2025 display',
        },
      },
      {
        title: 'BTCP- Beyond the Classroom Praxis',
        body: 'BTCP became a lived philosophy where theory met action through classroom reflections, community engagement, and student-led public work.',
        image: {
          src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SR39bqLU5__HfJH5znxK4wWtJtt0EonqI8OP1rFm4I2hbJLCfRdBRkdpSU_G7OPLy9WSYABAKWUvuhmNNrNxCQP9RPjAplt9RZYuGncIZ8JdUAxgb3_wnHNztF8Yww72mTlWJgj94NMzE-VzI_qqXILZ8eOUwrQ7xc1klL6j_QrRMXWESWtjKQEEobsxaToUp8ArpPtYtPaHTq-lcM54jBy8wHfULQf1yBazBM=w1280',
          alt: 'Beyond the Classroom Praxis project highlight',
        },
      },
    ],
  } satisfies FellowshipPage,
  {
    kind: 'journey',
    path: '/fellowship/odyssey-1',
    navLabel: 'Odyssey - 1',
    hero: {
      eyebrow: 'Odyssey: Anodos - The Ascent Begins',
      title: 'Rooted in reality, reaching for the sun.',
      quote: 'Stepping into the unknown, guided by purpose, fueled by hope and love.',
      image: {
        src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SSJOprwL4hydSKOaot002InQS9-CBvlSIcLyU5uQG189rcnJYl6YfneD6PqVTuGmcmtx_fRpYp6UNSNWwygqTiKcPtFGMI9DKPjekOcFAwrJd7OIgV3U2_K-BM_c2dSo4ha1G8bERZ7t7dHvgkk8t3krmGsd4wBIfsKvMTjRQqP3Pg6sEAmfgJX=w1280',
        alt: 'Odyssey year one classroom photograph',
      },
    },
    intro: [
      'Class 6C, a first-year intervention classroom of 35 students in Sarvodaya Senior Secondary School, Masjid Moth, represented both a challenge and an invitation. When I entered in 2024, the culture was fragile, foundational skills were low, and the absence of shared routines made learning unpredictable.',
      'But beneath the silence was untapped curiosity. This reality became the starting point of our transformation- not just academic, but cultural and philosophical. We co-created the identity of the Sunflower Squad to symbolize growth, unity, and turning toward light, even in adversity.',
      'From building a classroom culture plan to establishing systems of accountability, peer leadership, and joy-based learning, every step became a praxis of our belief that education must be rooted in relationship, rigor, and reflection.',
    ],
    metrics: [
      { label: 'Learning circles', value: '4' },
      { label: 'Lessons delivered', value: '200+' },
      { label: 'Reading growth', value: '0.4%' },
      { label: 'Math mastery growth', value: '8%' },
    ],
    accordionTitle: 'Fellow Goals',
    goals: odysseyOneGoals,
  } satisfies JourneyPage,
  {
    kind: 'journey',
    path: '/fellowship/odyssey-2',
    navLabel: 'Odyssey - 2',
    hero: {
      eyebrow: 'Odyssey: Praxis - The Power of Becoming',
      title: 'Rooted in relationship, rising in responsibility.',
      quote: 'Where belief became action, and action became change.',
      image: {
        src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SQ3xQumSWmVmofiWI71QFvVqHYYbbQgXCKLtT0DlRhBgAudhFBALqu1Awg9-0Fu0Pccz5ATzpKBUkDzyJMNYSyE6S2DdFfytKhA6YP7GZjlVbskvW2VavJ7c7n7bUtG2qWLxFmBjFzX0HBue-DsLJLcwgtIWDYnWDvu1mFeJh7DR6u5pV-NuUtq=w1280',
        alt: 'Odyssey year two classroom and community photograph',
      },
    },
    intro: [
      'In my second year of the Fellowship, the journey expanded- from one classroom to two, from 35 to 90 young minds in Grades 7A and 7C at Sarvodaya Senior Secondary School, Masjid Moth.',
      'What began as an experiment in building culture and curiosity evolved into a pursuit of depth, independence, and collective purpose. Students took charge of morning meetings, peer tutoring, and classroom governance.',
      'English communication became a shared goal, with learners using reading circles, debates, and reflection journals to express themselves with confidence. Academically, the focus deepened on conceptual mastery, critical thinking, and interdisciplinary learning.',
    ],
    metrics: [
      { label: 'Students reached', value: '90' },
      { label: 'Lessons delivered', value: '1000+' },
      { label: 'Measured growth', value: '80%' },
      { label: 'Sections taught', value: '2' },
    ],
    accordionTitle: 'Fellow Goals',
    goals: odysseyTwoGoals,
  } satisfies JourneyPage,
  {
    kind: 'btcp',
    path: '/fellowship/odyssey-btcp',
    navLabel: 'Odyssey - BTCP',
    hero: {
      eyebrow: 'Odyssey: BTCP - Beyond the Classroom Praxis',
      title: 'Arogya Dhanush: Surakshit Maa Aur Betiya, Sajag Bharat.',
      subtitle:
        'Test the Mother. Vaccinate the Daughter. Together, Build an Aware Bharat.',
      quote:
        'When the classroom became a movement: and learning stepped into the world.',
      supportText:
        'In knowledge partnership with the Indian Cancer Society.',
      image: {
        src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SQMHIWUfG6vz6rvS7AiC6FhRAwwf1InQgCRfG7v7tJa-pmPEocd8Eug6SGD88DgcQJSv3q6TNvEtn1Z9vgLGkuWoSeu8fJIl0l1neYEoBl3aChcGGsRF6pEFroawV6NrBTma4jOnAu7OtSrsnIpUNebwoh04gG_cXUvb240tmY5h4QrisAUJLqGUZrM8Ftvh32ucLJmRtNC3IxcFimWjuHE4GHH31cMBmJlstQ=w1280',
        alt: 'Arogya Dhanush campaign banner and classroom movement',
      },
    },
    partnerHref: 'https://indiancancersocietydelhi.in/',
    seed: [
      'One afternoon, while discussing vaccinations, I asked my students, "If there were a vaccine that could prevent cancer, would you take it?" The word cancer fell heavy in the room. Fear and silence followed.',
      'A student responded hesitantly: "Ma’am, what if I take the vaccine and then get cancer? Maine to COVID vaccine bhi nahi lagai." That moment revealed that my students were not just uninformed- they were carrying the same stigma and misconceptions that shape public health silence.',
      'Before this intervention, most of my girls had never been taught about menstruation, reproductive health, or the possibility of cervical cancer. During community visits, I saw the same patterns among mothers: low awareness, low agency, and very little access to accurate information.',
      'That was the spark. This BTCP was born from the realization that health awareness is not just about information- it is about empowerment, voice, and agency.',
    ],
    why: [
      'Cervical cancer is one of the few cancers that can be prevented through a simple vaccine, yet India continues to bear one-fourth of the world’s cervical cancer burden. The science exists. The policy exists. But awareness, access, and acceptance still lag behind.',
      'In schools like Sarvodaya Senior Secondary School, Masjid Moth, most girls aged 11 to 14 have never heard of HPV, cervical cancer, or the vaccine that can protect them. Teachers feel unequipped to talk about reproductive health, and parents are often unaware, hesitant, or constrained by cost and stigma.',
      'The result is a widening equity gap: those who most need preventive healthcare remain the last to receive it. If we can inform before we vaccinate, we can empower before we prevent.',
    ],
    vision: [
      'We envision an India where every girl grows up protected from preventable cancers, where mothers and daughters are equally informed, and where health conversations are led not by fear, but by knowledge and dignity.',
      'Arogya Dhanush seeks to bridge the gap between policy and people, turning government intent into local action through school-based HPV awareness and vaccination pilots.',
    ],
    beliefs: [
      'Awareness is the first vaccine. Knowledge must precede prevention.',
      'Equity is non-negotiable. No child’s protection should depend on privilege.',
      'Communities can lead change. When parents, teachers, and students unite, prevention becomes a movement.',
    ],
    journeyTitle: 'Our Journey of Action',
    journey: [
      {
        id: 'btcp-ideation',
        title: 'Ideation & Genesis: From Question to Vision',
        paragraphs: [
          'The idea of Arogya Dhanush took shape when classroom conversations around vaccination revealed deep fear and silence around reproductive health. I realized this was not just a lack of information- it was a gap in trust and access.',
          'This led to the creation of Beyond The Classroom Praxis (BTCP), where the purpose of education extended into real-world empowerment. What began as a discussion with curious sixth graders evolved into a living experiment in awareness, agency, and equity.',
          '"If we can inform before we vaccinate, we empower before we prevent."',
        ],
        image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SSkS4VDZi5GeslUgI294U0c-VMQOO-czq2NP8LGMVtnn3Ve3jVQPlkADc4ICVEd2dKN8QR2sbJGVLH2UOnxiT8Um6a1gWWxy33bEdEQbAlka60fzZUd8R6Wzu22VcCOfz5hiWrxEvDnbvKPPqnjppBwd-Ix-gpwYVu0G3qYrNnfyRIHLxVfJ_AcRgQz5Jkdb44gtgff-lr-BbnuidXRas_0P0W_q56DPq3l=w1280', alt: 'Early ideation and classroom awareness session' },
      },
      {
        id: 'btcp-planning',
        title: 'Planning & Partnerships: Building Bridges, Not Bypasses',
        paragraphs: [
          'Translating the vision into action meant navigating systems, permissions, and mindsets. The first step was reaching out to the Indian Cancer Society for guidance and collaboration.',
          'Together, we crafted an awareness module for parents and a storytelling-based pedagogy for children, blending science with empathy and information with imagination.',
          'Permissions from the Department of Education, the Deputy Director of Education, and the Head of School required trust, clarity, and persistence. Once secured, we trained School Management Committee members and partnered with Rajiv Gandhi Cancer and Research Institute during their screening month.',
        ],
        image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SRe2AxAmFvcIN5sqbhtVAIQHPy9ouj37U_GWaYd27kcNK1u9Umsgcbep-RB1AenIAf4I3ZU8N9pzHkHwevHdcru4nKEMoXwpyBPdbAlTtEylfXiKxTxQZZ4VRGznC5P7sXvLVRakFJr5q3gsH8r9Gq63Q6XexNbuO7O56YzKB2_EwjrBnrc0EHjpIOyA6J2aShjNW_20GdyeiuIXurEN4G5MTUr2i4DRHkz=w1280', alt: 'Planning session and stakeholder collaboration' },
      },
      {
        id: 'btcp-implementation',
        title: 'Implementation & Engagement: Bringing Awareness to Life',
        bullets: [
          'Conducted multiple field visits to understand community context, beliefs, and awareness gaps.',
          'Facilitated 6 awareness sessions with students, around 40 students per session, using storytelling, visuals, and age-appropriate discussions.',
          'Led awareness sessions with roughly 50 mothers, focusing on preventive health, trust-building, and open dialogue.',
          'Engaged teachers as co-facilitators, enabling continuity and reinforcing classroom safety for sensitive conversations.',
          'Used a non-clinical, empathy-first approach to normalize questions and reduce fear and stigma.',
        ],
        image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SQ6B7LV14T-Pc9g7n_LoMzT6XXIxYKdbAmAXvj-KI3ykdZEf63Q5xD31vZ1hTF6DtsScipUOmHYoKyUXONY6uJziZltr97IlOvh4MN_FyGXAQBtd8_RCNy3IKuV_gsTCeeYbchlMhUI_TDdiUC2asJv3HdNqKhhlhOwGnZ5OfLCaVdrggRWJAbSMRe-qdrjtC0U7CDco0d0BkkTeE6bk2VupTRHNgPJUKzqUQw=w1280', alt: 'Student awareness and implementation session' },
      },
      {
        id: 'btcp-outreach',
        title: 'Outreach & Ripple Effect',
        bullets: [
          'Extended the initiative beyond a single school through scaling to 18 additional Teach For India schools.',
          'Enabled students to act as information carriers, initiating conversations at home and in the community.',
          'Strengthened school-community linkages by involving parents, teachers, and School Management Committee members.',
          'Shifted reproductive health from a taboo topic to a shared, actionable conversation.',
          'Demonstrated a scalable, school-led model for preventive health awareness within government school systems.',
        ],
        image: { src: 'https://lh3.googleusercontent.com/sitesv/APaQ0SQrRJEeMCLxKbIFd9m1G9RZlBOxbqhMMYVApe0vq-GR5GLzCpjYM8ZvenVHTKM08Srd_dKloQfzKK4GcY8tOQ_fdTbgLvprQq8bSU_H8ZiXczvK6F_143yvtT12TpDpsy7Z8R-StXxccZXV2qDKDsjmjwOzxSxHLbxR_Hlk6vQqXsR2iAo-6QIdDMrmrbxgDg4oYIAh_B0YJLDqawrA6HgLX9kYJz7YmBjO=w1280', alt: 'Outreach, ripple effect, and wider campaign engagement' },
      },
    ],
    timeline: [
      {
        date: '6 Oct 2025',
        title: 'ICS Office Session',
        body: 'A focused group of 14 participants, including SMC members and Student Health Champions, attended the first HPV awareness session at the ICS office.',
      },
      {
        date: '11 Oct 2025',
        title: 'Delhi City Conference Stall',
        body: 'A student-led stall showcased Project Arogya Dhanush to 500+ visitors, highlighting how informed awareness can empower communities.',
      },
      {
        date: '15 Oct 2025',
        title: 'School Parent Session',
        body: 'The first school-level parent session reached 30 mothers, leading to 25 registrations for free Pap smear tests and strong demand for future HPV vaccination drives.',
      },
      {
        date: '6 Nov 2025',
        title: 'Student Session 1',
        body: 'Around 70 grade 6 students joined an interactive session on HPV and cancer prevention through stories, Q&A, and myth-busting activities.',
      },
      {
        date: '10 Nov 2025',
        title: 'Student Session 2',
        body: 'A group of 74 grade 7 students engaged in candid health conversations around cancer, pollution, and prevention.',
      },
      {
        date: '13 Nov 2025',
        title: 'Student Session 3',
        body: '50 grade 8 students joined a Children’s Day awareness session focused on early knowledge of HPV and cervical health.',
      },
      {
        date: 'Ongoing 2026',
        title: 'School Scale-Up Initiative',
        body: 'Expanded Project Arogya Dhanush to 18 additional Teach For India schools, building a replicable, school-led preventive health model.',
      },
      {
        date: 'In Progress 2026',
        title: 'National Radio Awareness Feature',
        body: 'A student-led radio segment on cervical cancer awareness and prevention is in development for a national broadcast platform.',
      },
    ],
    sdgs: [
      {
        title: 'Good Health & Well-Being',
        body: 'Builds preventive health literacy among adolescents by normalizing conversations on HPV and cervical cancer, fostering early awareness and long-term health-seeking behavior.',
      },
      {
        title: 'Quality Education',
        body: 'Integrates health education into the school experience through participatory and inquiry-based learning tied to real-life well-being.',
      },
      {
        title: 'Gender Equality',
        body: 'Challenges stigma surrounding women’s health by creating safe spaces for dialogue, empowering girls with knowledge, voice, and bodily autonomy.',
      },
      {
        title: 'Partnerships for the Goals',
        body: 'Demonstrates the power of collaboration between education, healthcare, and community actors, translating policy intent into accessible local action.',
      },
    ],
  } satisfies BtcpPage,
]

export const pageByPath = new Map(pages.map((page) => [page.path, page]))
