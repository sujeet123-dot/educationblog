// ============================================================
// MANUAL POSTS - Add new posts daily by copying the template
// below and pasting at the TOP of the manualPosts array.
// ============================================================
//
// TEMPLATE (copy this block):
// {
//   id: 'post-YYYYMMDD-N',        // unique ID, e.g. post-20260421-1
//   title: 'Your Article Title',
//   excerpt: 'One or two sentence summary shown in the card.',
//   content: `Full article body here. Use backtick string.
//
//   You can have multiple paragraphs.
//
//   **Bold text** with double asterisks.`,
//   category: 'Learning Revolution', // Learning Revolution | Careers | Reports & Data | Abroad
//   author: 'Author Name',
//   date: 'YYYY-MM-DD',
//   image: 'https://images.unsplash.com/photo-XXXXXXXXXX?w=800&auto=format&fit=crop',
//   tags: ['Tag1', 'Tag2', 'Tag3'],
//   featured: false,               // set true for ONE post to be hero on homepage
//   source: 'manual',
// },
// ============================================================

export const manualPosts = [
  {
    id: 'post-20260420-1',
    title: 'Jharkhand Launches Integrated LMS for Live Online College Classes',
    excerpt: 'The state government has unveiled a comprehensive Learning Management System to bring quality education to remote areas through live streaming technology.',
    content: `The Jharkhand government has taken a significant step forward in digital education by launching an integrated Learning Management System (LMS) designed to facilitate live online college classes across the state.

The new platform aims to bridge the educational gap between urban and rural areas by providing students in remote regions access to quality higher education through their smartphones and computers.

The Chief Minister announced the initiative at a ceremony in Ranchi, emphasizing that the LMS would initially connect 45 government colleges and gradually expand to all state-funded institutions by end of 2026.

The system features live streaming of lectures, recorded sessions for later viewing, interactive quizzes, assignment submission portals, and direct communication channels between students and faculty members.

**Key Features of the Platform**

The LMS includes automated attendance tracking, performance analytics for faculty, a digital library with over 50,000 resources, and integration with the national SWAYAM portal. Students can access content offline through a dedicated mobile app designed for low-bandwidth environments.

Education officials stated that over 200,000 students across the state are expected to benefit from this initiative, with particular focus on first-generation college students who often struggle with transportation and other logistical challenges.

The government has allocated ₹85 crore for the project's first phase, with an additional ₹40 crore earmarked for teacher training and digital infrastructure upgrades in remote districts.`,
    category: 'Learning Revolution',
    author: 'Education Desk',
    date: '2026-04-20',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&auto=format&fit=crop',
    tags: ['LMS', 'Online Education', 'Jharkhand', 'Digital Learning'],
    featured: true,
    source: 'manual',
  },
  {
    id: 'post-20260419-1',
    title: 'Kerala Launches AI-Driven Free Entrance Coaching Programme',
    excerpt: "Kerala's new AI-powered coaching program offers free entrance exam preparation to students across the state, democratizing access to competitive exam training.",
    content: `Kerala has set a new benchmark in public education by launching an AI-driven free entrance coaching programme targeting students preparing for medical, engineering, and other competitive examinations.

The programme, developed in collaboration with leading EdTech companies and IIT professors, uses artificial intelligence to personalize learning pathways for each student based on their strengths and weaknesses.

Students can access the platform through a dedicated mobile application that tracks their progress, identifies knowledge gaps, and recommends targeted practice materials. The system adapts in real-time to student performance, ensuring efficient use of study time.

**Who Can Benefit?**

The initiative is open to all Class 11 and 12 students enrolled in Kerala government and aided schools. Students can register through their school's HM portal or directly via the programme's website using their Aadhaar-linked ID.

The initiative is expected to benefit approximately 150,000 students who previously could not afford private coaching, which often costs between ₹50,000 to ₹2,00,000 per year.

Education Minister stated that this programme represents Kerala's commitment to ensuring that quality education and career opportunities are not determined by economic status. Early pilot results from 12 districts show an average 23% improvement in mock test scores after 3 months of use.`,
    category: 'Learning Revolution',
    author: 'Priya Menon',
    date: '2026-04-19',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop',
    tags: ['AI Education', 'Kerala', 'Entrance Exam', 'Free Coaching'],
    featured: false,
    source: 'manual',
  },
  {
    id: 'post-20260418-1',
    title: 'Top 10 Emerging Careers in Education Technology for 2026',
    excerpt: 'The EdTech sector is creating unprecedented career opportunities. Discover the most in-demand roles and the skills you need to secure them.',
    content: `The education technology sector is experiencing explosive growth, creating a wealth of new career opportunities that did not exist a decade ago. As schools and universities accelerate their digital transformation, the demand for professionals who can bridge technology and pedagogy has never been higher.

**1. Learning Experience Designer (LXD)**
LXDs create engaging digital learning experiences using principles from cognitive science, game design, and instructional design. Average salary: ₹12–18 LPA.

**2. AI Education Specialist**
These professionals implement and manage AI-powered tools in educational settings, helping teachers leverage technology effectively. Average salary: ₹15–22 LPA.

**3. Education Data Analyst**
With the proliferation of learning management systems, schools generate enormous amounts of data. Education data analysts help institutions understand learning outcomes and improve instruction.

**4. Virtual Reality Curriculum Developer**
As VR becomes more accessible in classrooms, developers who can create immersive educational experiences are increasingly sought after.

**5. Online Learning Community Manager**
These professionals build and nurture digital learning communities, ensuring student engagement in online environments. Average salary: ₹8–14 LPA.

**6. Instructional Designer**
Organizations increasingly need instructional designers who can create blended learning programmes for corporate and academic clients.

**Getting Started**

Most of these roles require a combination of domain expertise (education, psychology, or a subject area) and technical skills (e-learning tools, data analysis, or development). Several universities now offer dedicated EdTech management programmes to help professionals make this transition.`,
    category: 'Careers',
    author: 'Rahul Sharma',
    date: '2026-04-18',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop',
    tags: ['EdTech Careers', 'Technology', 'Jobs', 'Future of Work'],
    featured: false,
    source: 'manual',
  },
  {
    id: 'post-20260417-1',
    title: 'UNESCO Report: Global Learning Poverty Drops 15% in Five Years',
    excerpt: 'New UNESCO data shows significant progress in global literacy, with technology-enabled learning playing a crucial role in reaching previously underserved populations.',
    content: `A landmark UNESCO report released this week reveals that global learning poverty — defined as the percentage of children unable to read and understand a simple text by age 10 — has dropped by 15 percentage points over the past five years.

The 2026 Global Education Monitoring Report attributes this progress to several factors, including increased investment in early childhood education, the scaling of digital learning solutions, and improved teacher training programmes.

**Regional Highlights**

Sub-Saharan Africa showed the most dramatic improvement, with learning poverty rates dropping from 87% to 71% in the measured period. South Asia also recorded significant gains, with countries like Bangladesh and Nepal implementing successful literacy programmes at scale.

India improved its learning poverty rate from 55% to 43%, largely driven by the NIPUN Bharat mission and increased adoption of the DIKSHA digital content platform.

The report highlights that technology-enabled learning has been particularly effective in reaching children in conflict-affected zones and remote rural areas. Low-cost tablets with pre-loaded educational content have proven transformative in regions with limited internet connectivity.

**Challenges Ahead**

However, the report also cautions that significant challenges remain. An estimated 300 million children worldwide still lack basic literacy skills, and the learning crisis is most acute in fragile and conflict-affected states. The report calls for sustained investment of at least 6% of GDP in education across developing nations.`,
    category: 'Reports & Data',
    author: 'International Desk',
    date: '2026-04-17',
    image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=800&auto=format&fit=crop',
    tags: ['UNESCO', 'Global Education', 'Literacy', 'Research'],
    featured: false,
    source: 'manual',
  },
  {
    id: 'post-20260416-1',
    title: "Singapore's Education Model: What India Can Learn",
    excerpt: "Singapore consistently tops global education rankings. Education experts analyze the key factors behind its success and what developing nations can adapt.",
    content: `Singapore has long been the envy of education systems worldwide, consistently topping international assessments like PISA and TIMSS. As India seeks to reform its own education landscape under NEP 2020, many are looking to Singapore's model for inspiration.

**The Singapore Difference**

At the heart of Singapore's success lies its unwavering focus on teacher quality. Singapore selects teachers from the top third of university graduates and invests heavily in their continuous professional development. Teachers are viewed as nation-builders, a status that carries both prestige and responsibility.

Each teacher receives 100 hours of funded professional development annually. School principals are given autonomy to innovate and are held accountable for outcomes through a robust performance management framework.

**Curriculum Rigor with Flexibility**

Singapore's curriculum is known for its rigor, particularly in mathematics and sciences. However, recent reforms have introduced greater flexibility to foster creativity and critical thinking.

The "Teach Less, Learn More" philosophy, introduced in the early 2000s, shifted focus from content delivery to deeper understanding and application of knowledge. This reform significantly improved student engagement and creativity scores.

**What India Can Adapt**

Education experts suggest that India could benefit from Singapore's approach to teacher recruitment and retention, its emphasis on learning outcomes over inputs, and its sophisticated use of data to identify and support struggling students early.

The challenge for India lies in scale: Singapore's system serves a city of 5.7 million, while India must provide quality education to 1.4 billion citizens across vastly different geographic, economic, and cultural contexts.`,
    category: 'Abroad',
    author: 'Ananya Krishnan',
    date: '2026-04-16',
    image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=800&auto=format&fit=crop',
    tags: ['Singapore', 'Global Education', 'Education Policy', 'International'],
    featured: false,
    source: 'manual',
  },
  {
    id: 'post-20260415-1',
    title: 'NEP 2020 Implementation: Progress Report and Challenges Ahead',
    excerpt: "Six years into India's National Education Policy, a comprehensive review reveals both remarkable progress and persistent implementation challenges across states.",
    content: `Six years after India unveiled its National Education Policy (NEP) 2020, a comprehensive review released by the Ministry of Education paints a mixed picture of progress and persistent challenges.

The review, conducted across 28 states and union territories, found that while foundational literacy and numeracy programmes have shown significant improvement, the implementation of other NEP provisions — particularly around higher education restructuring and multidisciplinary learning — has been uneven.

**Successes**

The NIPUN Bharat mission, launched to ensure foundational literacy by Grade 3, has shown promising results, with 23 states reporting above-target improvements in learning outcomes. The introduction of regional languages as mediums of instruction has also been widely welcomed, with 19 states now offering instruction in mother tongue up to Class 5.

**Persistent Challenges**

Teacher preparation remains a significant bottleneck. The transition to a 4-year integrated teacher education programme has stalled in several states due to infrastructure and regulatory challenges.

The review also noted that the proposed credit transfer system for higher education has been implemented in only 12% of institutions, and the Academic Bank of Credits (ABC) has seen lower-than-expected uptake among students.

**The Road Ahead**

Experts emphasize that NEP's success ultimately depends on sustained investment in teacher quality, learning materials, and assessment reforms. The central government has committed to increasing education spending to 6% of GDP by 2030, but current spending stands at approximately 4.1%.`,
    category: 'Reports & Data',
    author: 'Policy Desk',
    date: '2026-04-15',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop',
    tags: ['NEP 2020', 'India Education', 'Policy', 'Review'],
    featured: false,
    source: 'manual',
  },
  {
    id: 'post-20260414-1',
    title: 'Study Abroad Applications Hit Record High as Indian Students Look Beyond STEM',
    excerpt: 'A record 1.3 million Indian students applied for foreign university admissions this year, with a notable shift toward liberal arts, design, and social sciences.',
    content: `Indian students are heading abroad in record numbers in 2026, with overseas university applications hitting an all-time high of 1.3 million — a 22% increase over the previous year, according to data from the Association of Indian Universities.

While engineering and computer science remain the most popular courses, a notable trend is emerging: Indian students are increasingly diversifying into liberal arts, design, social sciences, and environmental studies.

**Top Destinations**

Canada, the United States, the United Kingdom, and Australia continue to be the top four destinations, collectively accounting for 74% of all applications. However, Germany, Netherlands, and Ireland have seen the sharpest growth, with applications rising 45%, 38%, and 31% respectively.

Japan and South Korea are emerging as new favourites, particularly for students interested in technology, robotics, and design.

**Shifting Motivations**

Education consultants note a shift in student motivation. While job prospects remain the primary driver, an increasing number of students cite quality of life, research opportunities, and cultural exposure as key factors in their destination choice.

The average family investment in an overseas degree now stands at ₹45–80 lakh, making education loans the fastest-growing category in retail banking.

**Government Support**

Several state governments, including Telangana, Punjab, and Gujarat, have launched scholarship programmes for meritorious students pursuing foreign university education in identified priority fields.`,
    category: 'Abroad',
    author: 'Sneha Patel',
    date: '2026-04-14',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop',
    tags: ['Study Abroad', 'Indian Students', 'International Education', 'Scholarship'],
    featured: false,
    source: 'manual',
  },
];
