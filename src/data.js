// All portfolio content lives here, so updating the site means editing this file only.

export const profile = {
  firstName: 'Vamshi Krishna',
  lastName: 'Suthrala',
  role: 'Software Engineer',
  company: 'Spotflock Technologies',
  location: 'Hyderabad, India',
  email: 'suthralavamshikrishna@gmail.com',
  phone: '+91 90306 99007',
  phoneHref: 'tel:+919030699007',
  github: 'https://github.com/Vamshi9007',
  linkedin: '', // paste your LinkedIn profile URL here to show it in the contact section
  whatsapp: 'https://wa.me/919030699007',
}

export const roles = ['AI applications', 'RAG systems', 'CAD tooling', 'full-stack products']

export const intro =
  'I build AI software that reads the hard stuff — long technical documents and engineering drawings — and turns it into answers people can trust. Today that means Python, FastAPI and React on top of Gemini and Claude, backed by a solid grounding in Java, Spring Boot and SQL.'

export const stats = [
  { value: 3, suffix: '', label: 'AI products built at Spotflock' },
  { value: 2, suffix: '', label: 'LLM families in production — Gemini & Claude' },
  { value: 500, suffix: '+', label: 'Programming problems solved in Java' },
]

export const skillGroups = [
  { title: 'Languages', items: ['Python', 'Java', 'JavaScript (ES6+)', 'SQL'] },
  {
    title: 'Backend',
    items: ['FastAPI', 'REST APIs', 'Server-Sent Events', 'JWT (RS256)', 'Spring Boot', 'Hibernate', 'JDBC', 'Servlets / JSP'],
  },
  {
    title: 'AI / RAG',
    items: ['Google Gemini', 'Anthropic Claude', 'Vision LLMs', 'Retrieval-Augmented Generation', 'Docling', 'pgvector', 'Hybrid search', 'Reranking', 'Prompt engineering'],
  },
  { title: 'CAD & Geometry', items: ['ezdxf', 'Shapely', 'DXF / DWG parsing', 'WebGL CAD viewer'] },
  {
    title: 'Frontend',
    items: ['React', 'React Hooks', 'React Router', 'Vite', 'Axios', 'Browser Extensions (MV3)', 'HTML / CSS', 'Responsive design'],
  },
  { title: 'Data & Tools', items: ['PostgreSQL', 'MySQL', 'Redis', 'BullMQ', 'Git', 'VS Code'] },
]

export const marquee = ['Python', 'FastAPI', 'React', 'Gemini', 'Claude', 'pgvector', 'Redis', 'ezdxf', 'Shapely', 'Java', 'Spring Boot', 'PostgreSQL']

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Spotflock Technologies (Phoenix Group)',
    period: 'Sep 2026 — Present',
    place: 'Hyderabad, Telangana',
    current: true,
    points: [
      'Build Phoenix GPT, a multi-tenant RAG chat assistant inside the Phoenix portal, with Python, FastAPI, React, Gemini and Claude.',
      'Built the TDR Module for floor-wise TDR calculation from CAD drawings, and an AI drawing-review browser extension.',
      "Developed Phoenix GPT's document ingestion pipeline and hybrid search with reranking on PostgreSQL + pgvector and Redis.",
    ],
  },
  {
    role: 'Technical Supervisor',
    company: 'Divis Laboratories Limited',
    period: 'Sep 2023 — Aug 2025',
    place: 'Visakhapatnam, Andhra Pradesh',
    points: ['Supervised manufacturing operations for GMP/SOP compliance, troubleshooting, staff training and audit preparation.'],
  },
  {
    role: 'Android Developer Intern',
    company: 'Apkapay',
    period: 'Apr 2023 — Aug 2023',
    place: 'Hyderabad, Telangana',
    points: ['Designed and developed an end-to-end application with Java server-side logic and MySQL for data storage and retrieval.'],
  },
]

export const projects = [
  {
    id: 'phoenix',
    name: 'Phoenix GPT',
    kicker: 'Enterprise RAG assistant',
    stack: ['Python', 'FastAPI', 'React', 'Gemini', 'Claude', 'PostgreSQL + pgvector', 'Redis'],
    summary:
      'A multi-tenant chat assistant that answers questions from a company’s own documents — with citations pointing to the exact pages used.',
    points: [
      ['Ingestion', 'Uploads are queued through Redis/BullMQ. Docling reads PDF, DOCX or JSON, keeps headings and tables, and splits large files into ~50-page parts so Gemini processes them in parallel.'],
      ['Indexing', 'Each part becomes small searchable chunks with embeddings in PostgreSQL + pgvector. A newer version of a document replaces the old one automatically.'],
      ['Chat', 'Users pick projects, data source and answer length. Answers stream in live from Gemini or Claude, with page-level citations.'],
      ['Retrieval', 'Every question is access-checked, analysed for keywords, run through vector + keyword search together, reranked, and only the best matches reach the model.'],
    ],
  },
  {
    id: 'tdr',
    name: 'TDR Module',
    kicker: 'Transferable Development Rights calculator',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'ezdxf', 'Shapely'],
    summary:
      'Upload a massing drawing and get each tower’s TDR, floor by floor — straight from the CAD geometry.',
    points: [
      ['Geometry', 'Reads the plot, towers and floors from DXF/DWG with ezdxf and Shapely, then applies configurable floor-wise rate slabs.'],
      ['Road widening', 'A revised drawing is compared with the original to decide between taking TDR or rebuilding.'],
      ['Audit', 'Results are locked with a SHA-256-sealed audit snapshot.'],
    ],
  },
  {
    id: 'reporter',
    name: 'Drawing Issue Reporter',
    kicker: 'AI drawing review',
    stack: ['Browser Extension', 'JavaScript', 'FastAPI', 'PostgreSQL', 'Vision LLM'],
    summary:
      'Select any area of a drawing in the portal, ask a question, and a vision model reviews it in context.',
    points: [
      ['Extension', 'A Chrome/Firefox extension lets users box an area of a drawing and ask about it.'],
      ['Review', 'The backend sends the selection plus the full drawing to a vision LLM, then stores the question, screenshots and answer in PostgreSQL.'],
    ],
  },
]

export const education = {
  school: 'Avanthi Institute of Engineering and Technology',
  degree: 'B.Tech, Mechanical Engineering',
  detail: 'CGPA 7.12',
  period: '2020 — 2023',
  place: 'Hyderabad, Telangana',
}

export const certifications = [
  { title: 'Android Application Development', issuer: 'Great Learning Academy', link: 'https://www.mygreatlearning.com/certificate/FIZUQXFF' },
  { title: 'Online Computer Programming', issuer: 'Guvi', link: '' },
]
