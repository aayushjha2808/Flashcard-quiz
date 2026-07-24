/**
 * CodeAlpha Flashcard Quiz App - Preloaded Sample Decks
 */

const DEFAULT_DECKS = [
    {
        id: "deck-web-dev",
        title: "Web Development Basics",
        description: "Core concepts of HTML5, CSS3, JavaScript, and Web APIs.",
        category: "Web Development",
        icon: "🌐",
        cards: [
            {
                id: "card-1",
                question: "What is the main difference between 'let', 'const', and 'var' in JavaScript?",
                answer: "'var' is function-scoped and hoists with undefined value.\n\n'let' and 'const' are block-scoped. 'let' can be reassigned, whereas 'const' creates an immutable binding (though object properties can still be mutated).",
                category: "Web Development",
                difficulty: "Medium",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-2",
                question: "What does CSS 'box-sizing: border-box' do?",
                answer: "It includes padding and border widths within the element's total specified width and height, preventing layout breakage when adding padding.",
                category: "Web Development",
                difficulty: "Easy",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-3",
                question: "Explain the concept of Event Delegation in JavaScript.",
                answer: "Event delegation is a technique of attaching a single event listener to a parent element to manage events for all of its current and future children, leveraging event bubbling.",
                category: "Web Development",
                difficulty: "Hard",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-4",
                question: "What is the Virtual DOM in modern web frameworks?",
                answer: "A lightweight in-memory representation of the real DOM. Frameworks compute diffs between current and new virtual trees to batch update only changed real DOM nodes efficiently.",
                category: "Web Development",
                difficulty: "Medium",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-5",
                question: "What is a Closure in JavaScript?",
                answer: "A closure is the combination of a function bundled together with references to its surrounding state (lexical environment), allowing an inner function to access an outer function's scope even after the outer function has executed.",
                category: "Web Development",
                difficulty: "Hard",
                mastered: false,
                bookmarked: false
            }
        ]
    },
    {
        id: "deck-cs-fundamentals",
        title: "Computer Science & Data Structures",
        description: "Essential algorithms, data structures, and computer organization.",
        category: "Computer Science",
        icon: "💻",
        cards: [
            {
                id: "card-cs-1",
                question: "What is the Time Complexity of QuickSort in Best, Average, and Worst cases?",
                answer: "Best Case: O(n log n)\nAverage Case: O(n log n)\nWorst Case: O(n²) (when pivot selection is poor, e.g., already sorted array with first/last element pivot).",
                category: "Computer Science",
                difficulty: "Medium",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-cs-2",
                question: "Explain the difference between a Stack and a Queue.",
                answer: "Stack: LIFO (Last In, First Out) structure. Operations: push, pop.\nQueue: FIFO (First In, First Out) structure. Operations: enqueue, dequeue.",
                category: "Computer Science",
                difficulty: "Easy",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-cs-3",
                question: "What is the primary benefit of a Hash Table?",
                answer: "Provides average O(1) constant time complexity for key-value lookups, insertions, and deletions using a hash function.",
                category: "Computer Science",
                difficulty: "Easy",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-cs-4",
                question: "What is the difference between BFS and DFS graph traversals?",
                answer: "BFS (Breadth-First Search): Explores neighbors level by level using a Queue (ideal for shortest paths).\nDFS (Depth-First Search): Explores as deep as possible along each branch before backtracking using a Stack or recursion.",
                category: "Computer Science",
                difficulty: "Medium",
                mastered: false,
                bookmarked: false
            }
        ]
    },
    {
        id: "deck-general-knowledge",
        title: "General Tech Trivia & Concepts",
        description: "Fun trivia and general technology knowledge.",
        category: "Trivia",
        icon: "⚡",
        cards: [
            {
                id: "card-gk-1",
                question: "What does HTTP and HTTPS stand for?",
                answer: "HTTP: HyperText Transfer Protocol\nHTTPS: HyperText Transfer Protocol Secure (encrypted via TLS/SSL).",
                category: "Trivia",
                difficulty: "Easy",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-gk-2",
                question: "What is Git and how does it differ from GitHub?",
                answer: "Git is a local distributed version control software.\nGitHub is a cloud-based hosting platform for Git repositories with collaboration tools.",
                category: "Trivia",
                difficulty: "Easy",
                mastered: false,
                bookmarked: false
            },
            {
                id: "card-gk-3",
                question: "What is the main purpose of REST APIs?",
                answer: "Representational State Transfer (REST) is an architectural style for designing networked applications using standard HTTP methods (GET, POST, PUT, DELETE) to manipulate stateless resources.",
                category: "Trivia",
                difficulty: "Medium",
                mastered: false,
                bookmarked: false
            }
        ]
    }
];
