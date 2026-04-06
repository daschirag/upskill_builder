const questions = {
  JavaScript: [
    {
      id: 'js1',
      question: 'Which keyword declares a block-scoped variable in JavaScript?',
      options: ['var', 'let', 'define', 'static'],
      correct: 'let'
    },
    {
      id: 'js2',
      question: 'What does the "===" operator check?',
      options: [
        'Value only',
        'Type only',
        'Value and type',
        'Reference equality'
      ],
      correct: 'Value and type'
    },
    {
      id: 'js3',
      question: 'Which method removes the last element of an array?',
      options: ['shift()', 'pop()', 'splice()', 'slice()'],
      correct: 'pop()'
    },
    {
      id: 'js4',
      question: 'What is a closure in JavaScript?',
      options: [
        'A loop that closes after execution',
        'A function with access to its outer scope variables',
        'A method to close a file',
        'An error handling mechanism'
      ],
      correct: 'A function with access to its outer scope variables'
    },
    {
      id: 'js5',
      question: 'What does async/await do in JavaScript?',
      options: [
        'Runs code in parallel threads',
        'Handles synchronous code only',
        'Makes asynchronous code look synchronous',
        'Blocks the event loop'
      ],
      correct: 'Makes asynchronous code look synchronous'
    }
  ],

  React: [
    {
      id: 'r1',
      question: 'What hook is used to manage state in a functional component?',
      options: ['useEffect', 'useContext', 'useState', 'useRef'],
      correct: 'useState'
    },
    {
      id: 'r2',
      question: 'What is the purpose of useEffect?',
      options: [
        'To manage component state',
        'To handle side effects like API calls',
        'To create context',
        'To memoize values'
      ],
      correct: 'To handle side effects like API calls'
    },
    {
      id: 'r3',
      question: 'What is the virtual DOM?',
      options: [
        'A browser API',
        'A lightweight copy of the real DOM used for diffing',
        'A CSS framework',
        'A Node.js module'
      ],
      correct: 'A lightweight copy of the real DOM used for diffing'
    },
    {
      id: 'r4',
      question: 'How do you pass data from parent to child in React?',
      options: ['State', 'Props', 'Context only', 'Redux only'],
      correct: 'Props'
    },
    {
      id: 'r5',
      question: 'What does the key prop do in a list?',
      options: [
        'Styles each item',
        'Helps React identify which items changed',
        'Adds event listeners',
        'Enables animation'
      ],
      correct: 'Helps React identify which items changed'
    }
  ],

  'Node.js': [
    {
      id: 'n1',
      question: 'What is Node.js?',
      options: [
        'A browser-based JavaScript framework',
        'A JavaScript runtime built on Chrome V8 engine',
        'A CSS preprocessor',
        'A database management system'
      ],
      correct: 'A JavaScript runtime built on Chrome V8 engine'
    },
    {
      id: 'n2',
      question: 'Which module is used to create an HTTP server in Node.js?',
      options: ['fs', 'http', 'path', 'os'],
      correct: 'http'
    },
    {
      id: 'n3',
      question: 'What does npm stand for?',
      options: [
        'Node Package Module',
        'New Project Manager',
        'Node Package Manager',
        'Network Protocol Module'
      ],
      correct: 'Node Package Manager'
    },
    {
      id: 'n4',
      question: 'What is middleware in Express.js?',
      options: [
        'A database connector',
        'Functions that execute during request/response cycle',
        'A frontend framework',
        'A routing library'
      ],
      correct: 'Functions that execute during request/response cycle'
    },
    {
      id: 'n5',
      question: 'Which method reads a file asynchronously in Node.js?',
      options: [
        'fs.readFileSync()',
        'fs.openFile()',
        'fs.readFile()',
        'fs.getFile()'
      ],
      correct: 'fs.readFile()'
    }
  ],

  MongoDB: [
    {
      id: 'm1',
      question: 'What type of database is MongoDB?',
      options: ['Relational', 'Document-based NoSQL', 'Graph', 'Key-Value'],
      correct: 'Document-based NoSQL'
    },
    {
      id: 'm2',
      question: 'Which method inserts a document in MongoDB?',
      options: ['insertOne()', 'addOne()', 'createDoc()', 'pushOne()'],
      correct: 'insertOne()'
    },
    {
      id: 'm3',
      question: 'What is Mongoose?',
      options: [
        'A MongoDB GUI tool',
        'An ODM library for MongoDB and Node.js',
        'A NoSQL query language',
        'A MongoDB hosting service'
      ],
      correct: 'An ODM library for MongoDB and Node.js'
    },
    {
      id: 'm4',
      question: 'Which operator updates a field value in MongoDB?',
      options: ['$set', '$update', '$change', '$modify'],
      correct: '$set'
    },
    {
      id: 'm5',
      question: 'What does the find() method return?',
      options: [
        'A single document',
        'A cursor to matching documents',
        'A boolean',
        'A count of documents'
      ],
      correct: 'A cursor to matching documents'
    }
  ],

  CSS: [
    {
      id: 'c1',
      question: 'What does CSS stand for?',
      options: [
        'Computer Style Sheets',
        'Cascading Style Sheets',
        'Creative Style System',
        'Coded Style Syntax'
      ],
      correct: 'Cascading Style Sheets'
    },
    {
      id: 'c2',
      question: 'Which property makes a flex container?',
      options: [
        'display: block',
        'display: flex',
        'position: flex',
        'flex: container'
      ],
      correct: 'display: flex'
    },
    {
      id: 'c3',
      question: 'What does the box model include?',
      options: [
        'Content, padding, border, margin',
        'Content, font, color, border',
        'Width, height, color, font',
        'Margin, font, display, position'
      ],
      correct: 'Content, padding, border, margin'
    },
    {
      id: 'c4',
      question: 'Which unit is relative to the viewport width?',
      options: ['px', 'em', 'vw', 'rem'],
      correct: 'vw'
    },
    {
      id: 'c5',
      question: 'What property controls element stacking order?',
      options: ['order', 'z-index', 'stack', 'layer'],
      correct: 'z-index'
    }
  ]
};

module.exports = { questions };