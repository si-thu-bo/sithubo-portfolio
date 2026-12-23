/*
  Project content and local image file mapping.
  Each image value is a file name inside public/assets/<localFolder or id>/.
  Cloudinary URLs live in cloudinary-links.js — paste links there to replace images.
  No project facts are invented here; edit the placeholder copy when details are known.
*/

const projects = [
  {
    id: 'animal-census', title: 'Animal Census',
    tech: ['Flutter', 'Node.js', 'React.js'],
    folder: 'Animal Census',
    coverImage: '7.png',
    screenshots: ['1.jpeg','2.jpeg','3.jpeg','4.jpeg','5.jpeg','6.jpeg','7.png','8.jpeg','9.jpeg'],
    description: 'Project description placeholder — add the approved summary when the project brief is finalized.',
    overview: 'A mobile and web-based animal census solution for collecting structured animal records and presenting census information through clear forms, summaries, and reporting views.',
    features: ['Animal record and census data entry screens.', 'Summary and reporting views for reviewing collected information.'],
    responsibilities: 'Mobile interface development with Flutter, backend/API integration with Node.js, and web reporting interface work with React.js.'
  },
  {
    id: 'football-app', title: 'Football App', tech: ['Flutter', 'Node.js'], folder: 'Football Apk',
    coverImage: '1.png',
    screenshots: ['1.png','2.png','3.png','4.png','5.png'],
    description: 'Project description placeholder — add the approved summary when the project brief is finalized.',
    overview: 'A football-focused mobile application with structured screens for browsing football information, team views, and match-related content.',
    features: ['Football information screens organized for quick browsing.', 'Team and match-related views presented in a mobile-first interface.'],
    responsibilities: 'Flutter mobile interface development and Node.js backend/API integration.'
  },
  {
    id: 'pos-management-system', title: 'POS Management System', tech: ['Flutter', 'Node.js'], folder: 'POS', localFolder: 'pos',
    coverImage: '1.jpg',
    screenshots: ['1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','6.jpg'],
    description: 'Project description placeholder — add the approved summary when the project brief is finalized.',
    overview: 'A point-of-sale management solution covering sales workflows, product information, stock views, history, reports, and settings screens.',
    features: ['Sales and product selection workflow.', 'Stock, sales history, reporting, and settings views.'],
    responsibilities: 'Requirements gathering, Flutter application development, Node.js backend/API integration, and client communication/support.'
  },
  {
    id: 'phone-search-app', title: 'Phone Search App', tech: ['Flutter', 'Node.js'], folder: 'Sithu Mobile', localFolder: 'phone-search',
    coverImage: 'home.jpg',
    screenshots: ['home.jpg','1.png','2.png','3.png','4.png','5.png','6.png','7.png'],
    description: 'Project description placeholder — add the approved summary when the project brief is finalized.',
    overview: 'A phone discovery and comparison application with catalog browsing, search results, phone details, reviews, comparison, and dark-mode screens.',
    features: ['Phone catalog and search result views.', 'Phone details, reviews, comparison, and dark-mode interface screens.'],
    responsibilities: 'Flutter mobile interface development and Node.js backend/API integration for phone information workflows.'
  },
  {
    id: '2d', title: '2D', tech: ['Flutter', 'Node.js'], folder: '2D',
    coverImage: '1.jpg',
    screenshots: ['1.jpg','2.jpg','3.jpg','4.jpg','5.jpg','6.jpg','7.jpg','8.jpg','9.jpg'],
    description: 'Project description placeholder — add the approved summary when the project brief is finalized.',
    overview: 'A mobile application with dashboard-style screens, summary information, list views, and structured data presentation based on the supplied screenshots.',
    features: ['Dashboard and summary information views.', 'Structured list and detail screens for browsing app data.'],
    responsibilities: 'Flutter mobile interface development and Node.js backend/API integration.'
  }
];
