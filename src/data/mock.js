export const ROLES = [
  { id: 'frontend', label: 'Frontend', desc: 'React, CSS, browser APIs' },
  { id: 'backend', label: 'Backend', desc: 'Node, APIs, databases' },
  { id: 'fullstack', label: 'Full Stack', desc: 'End-to-end MERN' },
  { id: 'data', label: 'Data Analyst', desc: 'SQL, Python, dashboards' },
  { id: 'devops', label: 'DevOps', desc: 'CI/CD, containers, cloud' },
];

export const QUESTIONS = {
  frontend: [
    {
      id: 'f1',
      type: 'voice',
      text: 'Tell me about yourself and the React project on your resume.',
      hint: 'Keep it under two minutes. Lead with the problem you solved.',
    },
    {
      id: 'f2',
      type: 'voice',
      text: 'How would you stop a large list from re-rendering when its parent updates?',
      hint: 'Mention memoization and stable references.',
    },
    {
      id: 'f3',
      type: 'code',
      fnName: 'twoSum',
      text: 'Given an array of integers and a target, return the indices of the two numbers that add up to the target. Think out loud as you code.',
      starter: 'function twoSum(nums, target) {\n  \n}\n',
      tests: [
        { input: [[2, 7, 11, 15], 9], output: [0, 1] },
        { input: [[3, 2, 4], 6], output: [1, 2] },
        { input: [[3, 3], 6], output: [0, 1] },
        { input: [[1, 5, 9], 14], output: [] },
      ],
      hint: 'Explain your approach before you write any code.',
    },
  ],
  backend: [
    { id: 'b1', type: 'voice', text: 'Walk me through how you would design a REST API for a booking system.' },
    { id: 'b2', type: 'voice', text: 'When would you choose a SQL database over a document database?' },
  ],
  fullstack: [
    { id: 's1', type: 'voice', text: 'How does a request travel from a React button click to MongoDB and back?' },
    { id: 's2', type: 'voice', text: 'How do you keep JWT authentication secure across a React frontend and an Express API?' },
  ],
  data: [
    { id: 'd1', type: 'voice', text: 'Explain the difference between an inner join and a left join, with an example.' },
    { id: 'd2', type: 'voice', text: 'How would you explain a drop in conversion rate to a non-technical manager?' },
  ],
  devops: [
    { id: 'o1', type: 'voice', text: 'What happens between pushing a commit and the new version going live?' },
    { id: 'o2', type: 'voice', text: 'How do you debug a container that starts locally but crashes in production?' },
  ],
};

export const SESSIONS = [
  {
    id: 's-1042',
    roleId: 'frontend',
    role: 'Frontend',
    topic: 'React hooks and list rendering',
    date: '12 Dec 2026',
    score: 82,
    categories: { technical: 84, communication: 78, confidence: 74, problemSolving: 88, completeness: 80 },
    summary: 'Strong React fundamentals and clear reasoning. Confidence dipped during the coding round, when you went quiet for several seconds.',
    strengths: ['Explained memoization with a concrete example', 'The Two Sum solution ran in linear time'],
    improvements: ['Narrate silences: say what you are checking', 'State edge cases before writing code'],
    excerpts: [
      { q: 'How would you stop a large list from re-rendering?', a: 'I would memoize the row with React.memo and keep callbacks stable with useCallback.' },
    ],
  },
  {
    id: 's-1038',
    roleId: 'fullstack',
    role: 'Full Stack',
    topic: 'Request lifecycle in MERN',
    date: '09 Dec 2026',
    score: 68,
    categories: { technical: 70, communication: 66, confidence: 62, problemSolving: 71, completeness: 67 },
    summary: 'Good overview of the stack. Answers lost detail once the question moved from the client to the database.',
    strengths: ['Clear client-side flow', 'Mentioned validation on the server'],
    improvements: ['Go deeper on Mongoose schema and indexing', 'Close answers with a short summary'],
    excerpts: [
      { q: 'How does a request travel from a React button click to MongoDB?', a: 'The click calls a fetch, Express routes it to a controller, and Mongoose queries the collection.' },
    ],
  },
  {
    id: 's-1031',
    roleId: 'backend',
    role: 'Backend',
    topic: 'REST API design',
    date: '05 Dec 2026',
    score: 74,
    categories: { technical: 76, communication: 72, confidence: 70, problemSolving: 75, completeness: 74 },
    summary: 'Solid resource naming and status codes. Pagination and error shape need more attention.',
    strengths: ['Correct use of HTTP verbs', 'Sensible resource naming'],
    improvements: ['Describe pagination and error responses', 'Discuss idempotency for bookings'],
    excerpts: [
      { q: 'Design a REST API for a booking system.', a: 'Bookings as a resource, POST to create, GET with filters for listing.' },
    ],
  },
  {
    id: 's-1024',
    roleId: 'data',
    role: 'Data Analyst',
    topic: 'SQL joins',
    date: '01 Dec 2026',
    score: 79,
    categories: { technical: 82, communication: 80, confidence: 76, problemSolving: 78, completeness: 77 },
    summary: 'Accurate join explanations with a clear example. Could tie the answer back to business impact.',
    strengths: ['Precise join definitions', 'Used a real example'],
    improvements: ['Link technical answers to business outcomes'],
    excerpts: [
      { q: 'Explain an inner join versus a left join.', a: 'An inner join keeps only matching rows, a left join keeps every row from the left table.' },
    ],
  },
  {
    id: 's-1019',
    roleId: 'frontend',
    role: 'Frontend',
    topic: 'Hooks basics',
    date: '27 Nov 2026',
    score: 61,
    categories: { technical: 63, communication: 58, confidence: 55, problemSolving: 64, completeness: 62 },
    summary: 'A first attempt with the right instincts. Hook rules and effect cleanup need practice.',
    strengths: ['Recognised when state is needed'],
    improvements: ['Explain dependency arrays', 'Speak more slowly and pause between points'],
    excerpts: [
      { q: 'What does useEffect return?', a: 'It returns a cleanup function, I think, but I am not sure when it runs.' },
    ],
  },
];
