// Articles for the Journal of Bio Agro Chemical Research.
// Files live in /public/journal/ — add a new article by dropping its PDF there and adding an entry below.
const base = import.meta.env.BASE_URL;

export const JOURNAL_ARTICLES = [
  {
    slug: 'chickpea-wilt-biocontrol',
    type: 'Research Article',
    title: 'Effect of different biocontrol agents on the management of Chickpea Wilt Caused by Fusarium oxysporum f. sp. ciceri',
    authors: 'Rajni Kumari, Ram Chandra*, Drishti Karn',
    affiliation: 'Department of Mycology and Plant Pathology, Institute of Agricultural Sciences, Banaras Hindu University, Varanasi – 221005',
    summary:
      'Evaluates microbial seed biopriming (Trichoderma, Bacillus, Pseudomonas and indigenous isolates) on chickpea germination, seedling growth and biomass, as an eco-friendly component of integrated Fusarium wilt management.',
    keywords: ['Cicer arietinum', 'Biopriming', 'Trichoderma', 'PGPR', 'Biological control'],
    pdf: `${base}journal/chickpea-wilt-biocontrol.pdf`,
    docx: `${base}journal/chickpea-wilt-biocontrol.docx`,
  },
  {
    slug: 'microplastics-soil-health',
    type: 'Review Article',
    title: 'Soil Under Threat: Understanding Microplastic Impacts to Strengthen Nature-Based Approaches for Climate and Soil Health',
    authors: 'Aditi Singh, P.K. Sharma*, Madhulika',
    affiliation: 'Department of Soil Science and Agricultural Chemistry, Institute of Agricultural Sciences, Banaras Hindu University, Varanasi – 221005, Uttar Pradesh',
    summary:
      'Reviews how micro- and nanoplastics enter agricultural soils and affect soil structure, water dynamics, nutrient cycling and microbial communities, and argues for nature-based solutions to restore soil health.',
    keywords: ['Microplastics', 'Soil pollution', 'Environmental contaminants', 'Nature-based solutions', 'Soil health'],
    pdf: `${base}journal/microplastics-soil-health.pdf`,
    docx: `${base}journal/microplastics-soil-health.docx`,
  },
  {
    slug: 'hpv-awareness-prayagraj',
    type: 'Survey Study',
    title: 'HPV Awareness Assessment — A Survey Study in Selected Site in India: Prayagraj (Uttar Pradesh)',
    authors: 'Sarita Agrawal, Tamanna Aziz*',
    affiliation: 'S.S. Khanna Girls’ Degree College, Prayagraj, Uttar Pradesh',
    summary:
      'A digital questionnaire survey (376 responses) assessing awareness of the HPV vaccine and cervical-cancer screening, finding low awareness and a need for school-level health education.',
    keywords: ['HPV vaccine', 'Cervical cancer', 'India', 'Prayagraj'],
    pdf: `${base}journal/hpv-awareness-prayagraj.pdf`,
    docx: `${base}journal/hpv-awareness-prayagraj.docx`,
  },
  {
    slug: 'maruca-vitrata-blackgram',
    type: 'Research Article',
    title: 'Climatic change on population dynamics of spotted pod borer Maruca vitrata Geyer kharif Black gram crop Vigna mungo (Linn.)',
    authors: 'Arpita Singh*, Vijay Laxmi, Ankit Pal, Amitesh Verma',
    affiliation: 'Department of Entomology, T.D. P.G. College, Jaunpur, Uttar Pradesh – 222002 (Veer Bahadur Singh Purvanchal University)',
    summary:
      'Field study (kharif 2024-25) of weekly Maruca vitrata larval populations and infestation on black gram, with Chlorantraniliprole 18.5% SC found most effective against the pest.',
    keywords: ['Maruca vitrata', 'Population dynamics', 'Black gram', 'Chlorantraniliprole'],
    pdf: `${base}journal/maruca-vitrata-blackgram.pdf`,
    docx: null,
  },
];
