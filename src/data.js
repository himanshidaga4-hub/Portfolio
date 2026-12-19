// All content comes from the resume. Nothing here is invented.
export const LINKS = {
  email: 'himanshidaga4@gmail.com',
  github: 'https://github.com/himanshidaga4-hub',
  linkedin: 'https://www.linkedin.com/in/himanshi-daga-9109aa2aa/',
  resume: '' // add a phone-free resume PDF URL here (e.g. '/Himanshi_Daga_Resume.pdf') and the Resume links appear
};

export const FILMS = [
  { n: 1, kind: 'Course project · Machine learning', title: 'Customer Churn Prediction', line: 'Random Forest with 78% recall and 0.62 F1, three customer segments and a live churn-risk simulator.' },
  { n: 2, kind: 'Team of 2 · Blockchain', title: 'Certificate Verification on Ethereum', line: 'SHA-256 hashes on-chain through a Solidity contract: issue, verify, revoke.' },
  { n: 3, kind: 'Full stack', title: 'GrowthPath', line: 'A career guidance platform with Node.js and Express REST APIs on MongoDB.' },
  { n: 4, kind: 'Python', title: 'GrowthPath with AI', line: 'A recommendation module that suggests suitable career paths from user inputs.' },
  { n: 5, kind: 'PHP · MySQL', title: 'Online Voting System', line: 'User authentication and database-backed vote recording.' },
  { n: 6, kind: 'MySQL · HTML · CSS', title: 'Event Management System', line: 'A registration schema with queries optimised for faster lookups.' }
];

export const CORE = [
  {
    kind: 'Course project · Machine learning', name: 'Churn Prediction', hook: 'Spot who is about to leave, and why.',
    beats: [
      ['The problem', '7,043 telecom customers with an imbalanced churn label: too noisy to act on directly.'],
      ['What I built', 'An end-to-end pipeline: cleaning, SMOTE for imbalance, feature selection from 30 down to 10, and five benchmarked models.'],
      ['The result', 'Random Forest won with 78% recall and a 0.62 F1-score. PCA and K-Means found 3 segments, shown in a dashboard with a live churn-risk simulator.']
    ],
    stack: 'Python · scikit-learn · SMOTE · PCA · K-Means · Random Forest', url: 'IBM Telco churn'
  },
  {
    kind: 'Team of 2 · Blockchain', name: 'Blockchain Certificates', hook: 'Certificates nobody can quietly fake.',
    beats: [
      ['The problem', 'Certificates are easy to copy or alter, and checking one by hand is slow.'],
      ['What I built', 'SHA-256 hashes stored on Ethereum through a Solidity contract that can issue, verify and revoke. No personal data goes on-chain.'],
      ['The result', 'Verification re-hashes a certificate and checks the on-chain record in under 2 seconds. Every tampered certificate was caught in testing.']
    ],
    stack: 'Solidity · Ethereum · Node.js · Web3.js · React · MetaMask', url: 'certificate verification'
  },
  {
    kind: 'Full stack · Career guidance', name: 'GrowthPath', hook: 'Career guidance that adapts to you.',
    beats: [
      ['The problem', 'Choosing a career path is hard without guidance that responds to your own inputs.'],
      ['What I built', 'Backend REST APIs with Node.js and Express.js, MongoDB for flexible storage, and a dynamic front end on top.'],
      ['The result', 'GrowthPath with AI adds a Python recommendation module that suggests suitable career paths based on user inputs.']
    ],
    stack: 'Node.js · Express.js · MongoDB · PHP · Python', url: 'growthpath'
  }
];

export const SKILLS = [
  ['C', 'k'], ['Python', 'k'], ['JavaScript', 'k'], ['PHP', 'k'],
  ['HTML', 'b'], ['CSS', 'b'], ['Node.js', 'b'], ['Express.js', 'b'], ['MySQL', 'b'], ['MongoDB', 'b'],
  ['Data Structures', 'w'], ['DBMS', 'w'], ['Machine Learning', 'w'], ['AI', 'w'],
  ['AWS', 'w'], ['Cybersecurity', 'w'], ['Blockchain', 'w'], ['Prompt Engineering', 'w']
];

// year: null means the resume gives no date for it
export const MILESTONES = [
  { y: 2016, label: '2016', period: '2016 – 2021', title: 'Class X', place: "St. Mary's School", line: 'Where the journey began.' },
  { y: 2021, label: '2021', period: '2021 – 2023', title: 'Class XII', place: 'Dedraj Sewali Devi Todi D.A.V. (KVB) School', line: 'Higher secondary, on the way to engineering.' },
  { y: 2023, label: '2023', period: '2023 – 2027', title: 'B.Tech, Computer Science & Engineering', place: 'Pandit Deendayal Energy University', line: 'Data structures, DBMS, machine learning and AI, plus six projects.' },
  { y: 2024.6, label: '2023–27', period: '2 months', title: 'Prompt Engineer', place: 'Beyond Academics', line: 'Wrote and tested prompts for AI tools such as ElevenLabs and HeyGen.' },
  { y: 2025.4, label: '2023–27', period: '1 month', title: 'Intern', place: 'NIC Asia Bank', line: 'Observed banking operations and customer service, and helped with documentation.' },
  { y: 2026.1, label: '2023–27', period: 'Achievements', title: 'AWS and cybersecurity certified', place: 'Six certifications and volunteering', line: 'AWS Cloud Practitioner, Technical, Security essentials and more.' },
  { y: 2027, label: '2027', period: "What's next", title: 'An entry-level developer role', place: 'Graduating, Class of 2027', line: 'Looking to build full-stack and ML products with a great team.' }
];

export const ACHIEVEMENTS = [
  { to: 78, suf: '%', dec: 0, cap: 'Recall from the Random Forest churn model.', sub: 'Best of five benchmarked models' },
  { to: 0.62, suf: '', dec: 2, cap: 'F1-score on the same model.', sub: 'Churn prediction, course project' },
  { to: 7043, suf: '', dec: 0, cap: 'Customers analysed, end to end.', sub: 'IBM Telco dataset' },
  { to: 3, suf: '', dec: 0, cap: 'Customer segments found with PCA and K-Means.', sub: 'Behavioural segmentation' },
  { to: 10, suf: '', dec: 0, cap: 'Features kept, down from 30.', sub: 'Feature selection' },
  { to: 2, pre: '<', suf: 's', dec: 0, cap: 'To verify a certificate against the chain.', sub: 'All tampered certificates caught in testing' }
];

export const CERTS = [
  ['AWS Cloud Practitioner Essentials', 'AWS'],
  ['AWS Technical Essentials', 'AWS'],
  ['AWS Security Essentials', 'AWS'],
  ['Fundamentals of Security on AWS', 'AWS'],
  ['Cybersecurity Assessment Certification', ''],
  ['Volunteer', 'Indo Quantum Summit']
];
