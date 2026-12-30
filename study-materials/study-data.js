// ============================================================
// study-data.js — single source of truth for Study Materials
// Flip "available" to true (and add resources) to activate a
// category. Coming Soon categories never expose a route.
// ============================================================
(function () {
  'use strict';

  var categories = [
    {
      id: 'coding-notes',
      title: 'Coding Notes',
      keywords: 'programming code dsa algorithms data structures interview c cpp java python notes cheat sheet',
      icon: 'code',
      available: true,
      description: 'Programming language notes, data structures and algorithms, problem-solving techniques and interview preparation in one collection.',
      highlights: [
        'Programming language notes',
        'Data Structures and Algorithms',
        'Problem-solving techniques',
        'Coding interview preparation',
        'Programming concepts and cheat sheets'
      ],
      topics: [
        'Data Structures & Algorithms',
        'Problem Solving',
        'Programming Concepts',
        'Interview Preparation'
      ],
      updated: 'December 2026',
      resources: [
        {
          id: 'dsa-foundations',
          title: 'DSA Foundations',
          description: 'Big-O analysis, arrays and strings, linked lists, stacks, queues, hash tables, trees, heaps, graphs, sorting and searching with complexity tables.',
          topic: 'Data Structures & Algorithms',
          file: 'resources/coding/dsa-foundations.pdf',
          pages: 3,
          updated: 'December 2026',
          keywords: 'big o complexity arrays strings linked list stack queue hash table tree heap graph sorting searching binary search'
        },
        {
          id: 'problem-solving-patterns',
          title: 'Problem-Solving Patterns',
          description: 'A pattern playbook for unseen problems: two pointers, sliding window, hashing, binary search on the answer, backtracking, dynamic programming and greedy methods.',
          topic: 'Problem Solving',
          file: 'resources/coding/problem-solving-patterns.pdf',
          pages: 3,
          updated: 'December 2026',
          keywords: 'pattern two pointers sliding window hashing binary search recursion backtracking dynamic programming greedy'
        },
        {
          id: 'programming-concepts-cheatsheet',
          title: 'Programming Concepts Cheat Sheet',
          description: 'OOP pillars, SOLID principles, SQL quick reference, operating systems, computer networks and essential Git commands on one revision sheet.',
          topic: 'Programming Concepts',
          file: 'resources/coding/programming-concepts-cheatsheet.pdf',
          pages: 3,
          updated: 'December 2026',
          keywords: 'oop solid sql dbms operating system networking osi tcp ip http git cheat sheet'
        },
        {
          id: 'complete-professional-programming-notes',
          title: 'Complete Professional Programming Notes',
          description: 'Looking for comprehensive, professionally structured programming notes? Explore the complete collection of coding and technology notes covering multiple programming languages, frameworks, databases, computer science concepts, and development technologies.',
          topic: 'Programming Concepts',
          url: 'https://books.goalkicker.com/',
          site: 'books.goalkicker.com',
          cta: 'View Complete Notes',
          updated: 'December 2026',
          keywords: 'complete professional programming notes goalpicker books reference collection languages frameworks databases computer science external website'
        },
        {
          id: 'coding-interview-preparation',
          title: 'Coding Interview Preparation',
          description: 'Interview stages, how to communicate while coding, DSA revision priorities, STAR behavioural answers, system design basics and a 14-day revision plan.',
          topic: 'Interview Preparation',
          file: 'resources/coding/coding-interview-preparation.pdf',
          pages: 3,
          updated: 'December 2026',
          keywords: 'interview preparation behavioral star system design resume mock plan'
        }
      ]
    },
    {
      id: 'btech-notes',
      title: 'B.Tech Notes',
      keywords: 'btech b.tech engineering first year semester subject notes university exam mathematics physics c programming',
      icon: 'cap',
      available: true,
      description: 'First-year engineering subjects, semester-wise academic notes, subject-wise study materials and university examination preparation.',
      highlights: [
        'First-year engineering subjects',
        'Semester-wise academic notes',
        'Subject-wise study materials',
        'Engineering fundamentals',
        'University examination preparation'
      ],
      topics: [
        'Engineering Mathematics',
        'Applied Physics',
        'Programming Fundamentals',
        'Exam Preparation'
      ],
      updated: 'December 2026',
      resources: [
        {
          id: 'engineering-mathematics-1',
          title: 'Engineering Mathematics I',
          description: 'Calculus, partial differentiation, matrices, ordinary differential equations and series with key formulas and exam tips for semester one.',
          topic: 'Engineering Mathematics',
          file: 'resources/btech/engineering-mathematics-1.pdf',
          pages: 2,
          updated: 'December 2026',
          keywords: 'mathematics calculus limits derivatives partial differentiation matrices eigenvalues differential equations series semester 1'
        },
        {
          id: 'first-year-physics',
          title: 'Engineering Physics',
          description: 'Wave optics, lasers and fibre optics, electromagnetism, quantum mechanics basics and semiconductor physics in a concise revision guide.',
          topic: 'Applied Physics',
          file: 'resources/btech/first-year-physics.pdf',
          pages: 3,
          updated: 'December 2026',
          keywords: 'physics optics interference diffraction laser fibre electromagnetism maxwell quantum semiconductor diode'
        },
        {
          id: 'programming-and-problem-solving-c',
          title: 'Programming and Problem Solving in C',
          description: 'C fundamentals, control flow, functions, arrays, strings, pointers, structures and files, plus the programs that appear most in first-year exams.',
          topic: 'Programming Fundamentals',
          file: 'resources/btech/programming-and-problem-solving-c.pdf',
          pages: 3,
          updated: 'December 2026',
          keywords: 'c programming functions recursion arrays strings pointers structures files loops semester 1'
        },
        {
          id: 'university-exam-preparation',
          title: 'University Exam Preparation',
          description: 'A repeatable study system: syllabus analysis, a four-week revision cycle, active recall, previous-year papers, answer writing and exam-week routines.',
          topic: 'Exam Preparation',
          file: 'resources/btech/university-exam-preparation.pdf',
          pages: 2,
          updated: 'December 2026',
          keywords: 'exam preparation syllabus revision timetable previous year papers active recall answer writing study plan'
        }
      ]
    },
    {
      id: 'computer-science-engineering',
      title: 'Computer Science & Engineering',
      keywords: 'cse computer science engineering os dbms networks theory compiler system design',
      icon: 'cpu',
      available: false,
      description: 'Core computer science subjects, operating systems, databases, networks and the theory foundations behind modern software.',
      highlights: [
        'Operating Systems and DBMS',
        'Computer Networks',
        'Theory of Computation',
        'Compiler Design',
        'System Design Basics'
      ],
      topics: []
    },
    {
      id: 'ai-machine-learning',
      title: 'AI & Machine Learning',
      keywords: 'ai ml artificial intelligence machine learning deep learning neural networks nlp vision',
      icon: 'spark',
      available: false,
      description: 'Machine learning foundations, deep learning, model evaluation and applied AI project notes for beginners and intermediate learners.',
      highlights: [
        'Machine Learning foundations',
        'Deep Learning and Neural Networks',
        'Model Evaluation',
        'NLP and Computer Vision',
        'Applied AI Projects'
      ],
      topics: []
    },
    {
      id: 'cybersecurity',
      title: 'Cybersecurity',
      keywords: 'cyber security ethical hacking penetration network defense web security',
      icon: 'shield',
      available: false,
      description: 'Security fundamentals, ethical hacking labs, network defense and secure coding practices for the modern web.',
      highlights: [
        'Security Fundamentals',
        'Ethical Hacking Labs',
        'Network Defense',
        'Web Application Security',
        'Secure Coding Practices'
      ],
      topics: []
    },
    {
      id: 'interview-preparation',
      title: 'Interview Preparation',
      keywords: 'interview preparation aptitude reasoning hr behavioral mock company questions',
      icon: 'briefcase',
      available: false,
      description: 'Aptitude, behavioural rounds, mock interviews and company-wise preparation tracks to help you walk in ready.',
      highlights: [
        'Aptitude and Reasoning',
        'DSA Mock Interviews',
        'Behavioural Rounds',
        'System Design Interviews',
        'Company-Wise Tracks'
      ],
      topics: []
    }
  ];

  // Loose key: lowercase, letters and digits only. Lets "Coding Notes",
  // "coding_notes" and "coding-notes" all resolve to the same collection,
  // so a slightly different URL never dead-ends on "Collection Not Found".
  function key(str) {
    return String(str === null || str === undefined ? '' : str)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '');
  }

  function getCategory(id) {
    var k = key(id);
    if (!k) return null;

    var i;
    // 1. exact id
    for (i = 0; i < categories.length; i++) {
      if (categories[i].id === id) return categories[i];
    }
    // 2. normalized id or title
    for (i = 0; i < categories.length; i++) {
      if (key(categories[i].id) === k || key(categories[i].title) === k) return categories[i];
    }
    // 3. unambiguous prefix, e.g. "coding" -> coding-notes
    if (k.length >= 3) {
      for (i = 0; i < categories.length; i++) {
        var ck = key(categories[i].id);
        if (ck.indexOf(k) === 0 || k.indexOf(ck) === 0) return categories[i];
      }
    }
    return null;
  }

  function isAvailable(cat) {
    return !!(cat && cat.available === true);
  }

  function getAvailableCategories() {
    return categories.filter(isAvailable);
  }

  function getComingSoonCategories() {
    return categories.filter(function (cat) { return !isAvailable(cat); });
  }

  // Only available categories resolve to a detail URL. Coming Soon
  // categories deliberately return null — no route is generated.
  function categoryHref(cat, base) {
    if (!isAvailable(cat)) return null;
    var prefix = base || 'study-materials/';
    return prefix + 'category.html?category=' + encodeURIComponent(cat.id);
  }

  function totalResources() {
    return categories.reduce(function (sum, cat) {
      return sum + (isAvailable(cat) && Array.isArray(cat.resources) ? cat.resources.length : 0);
    }, 0);
  }

  window.OST_STUDY = {
    categories: categories,
    getCategory: getCategory,
    isAvailable: isAvailable,
    getAvailableCategories: getAvailableCategories,
    getComingSoonCategories: getComingSoonCategories,
    categoryHref: categoryHref,
    totalResources: totalResources
  };
})();
