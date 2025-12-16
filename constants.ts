import { DayPlan, Difficulty } from './types';

export const CURRICULUM: DayPlan[] = [
  {
    day: 1,
    topic: "Arrays & Hashing",
    description: "The foundation of DSA. Learn to use Hash Maps for O(1) lookups, manage array interactions, and master frequency counting.",
    problems: [
      { id: "p1", title: "Contains Duplicate", difficulty: Difficulty.Easy, pattern: "Hash Set" },
      { id: "p2", title: "Valid Anagram", difficulty: Difficulty.Easy, pattern: "Hash Map / Frequency Array" },
      { id: "p3", title: "Two Sum", difficulty: Difficulty.Easy, pattern: "Hash Map" },
      { id: "p4", title: "Group Anagrams", difficulty: Difficulty.Medium, pattern: "Hash Map Sorting" },
      { id: "p24", title: "Top K Frequent Elements", difficulty: Difficulty.Medium, pattern: "Bucket Sort / Heap" },
      { id: "p25", title: "Product of Array Except Self", difficulty: Difficulty.Medium, pattern: "Prefix & Suffix Products" },
      { id: "p26", title: "Valid Sudoku", difficulty: Difficulty.Medium, pattern: "Hash Set / Matrix" },
      { id: "p27", title: "Longest Consecutive Sequence", difficulty: Difficulty.Medium, pattern: "Hash Set" },
      { id: "p28", title: "Subarray Sum Equals K", difficulty: Difficulty.Medium, pattern: "Prefix Sum + Hash Map" },
      { id: "p29", title: "First Missing Positive", difficulty: Difficulty.Hard, pattern: "Cyclic Sort / Index Hashing" },
      { id: "p30", title: "Majority Element", difficulty: Difficulty.Easy, pattern: "Boyer-Moore Voting" },
      { id: "p31", title: "Find All Numbers Disappeared in an Array", difficulty: Difficulty.Easy, pattern: "Negative Marking" },
      { id: "p32", title: "Isomorphic Strings", difficulty: Difficulty.Easy, pattern: "Hash Map Mapping" },
      { id: "p33", title: "Next Permutation", difficulty: Difficulty.Medium, pattern: "Array Manipulation" },
    ]
  },
  {
    day: 2,
    topic: "Two Pointers",
    description: "Essential for iterating through arrays/strings to compare elements from different ends.",
    problems: [
      { id: "p5", title: "Valid Palindrome", difficulty: Difficulty.Easy, pattern: "Two Pointers" },
      { id: "p6", title: "Two Sum II - Input Array Sorted", difficulty: Difficulty.Medium, pattern: "Two Pointers" },
      { id: "p7", title: "3Sum", difficulty: Difficulty.Medium, pattern: "Two Pointers + Sorting" },
      { id: "p8", title: "Container With Most Water", difficulty: Difficulty.Medium, pattern: "Two Pointers (Greedy)" },
    ]
  },
  {
    day: 3,
    topic: "Sliding Window",
    description: "Used for subarray/substring problems to optimize nested loops from O(N^2) to O(N).",
    problems: [
      { id: "p9", title: "Best Time to Buy and Sell Stock", difficulty: Difficulty.Easy, pattern: "Fixed Window (Logic)" },
      { id: "p10", title: "Longest Substring Without Repeating Characters", difficulty: Difficulty.Medium, pattern: "Variable Window" },
      { id: "p11", title: "Longest Repeating Character Replacement", difficulty: Difficulty.Medium, pattern: "Variable Window + Frequency" },
    ]
  },
  {
    day: 4,
    topic: "Stack",
    description: "LIFO data structure. Crucial for parsing, backtracking, and 'next greater element' problems.",
    problems: [
      { id: "p12", title: "Valid Parentheses", difficulty: Difficulty.Easy, pattern: "Stack" },
      { id: "p13", title: "Min Stack", difficulty: Difficulty.Medium, pattern: "Auxiliary Stack" },
      { id: "p14", title: "Evaluate Reverse Polish Notation", difficulty: Difficulty.Medium, pattern: "Stack Math" },
      { id: "p15", title: "Daily Temperatures", difficulty: Difficulty.Medium, pattern: "Monotonic Stack" },
    ]
  },
  {
    day: 5,
    topic: "Linked List",
    description: "Pointer manipulation. Learn the 'Fast & Slow Pointers' trick for cycle detection.",
    problems: [
      { id: "p16", title: "Reverse Linked List", difficulty: Difficulty.Easy, pattern: "Iterative/Recursive" },
      { id: "p17", title: "Merge Two Sorted Lists", difficulty: Difficulty.Easy, pattern: "Dummy Node" },
      { id: "p18", title: "Reorder List", difficulty: Difficulty.Medium, pattern: "Fast/Slow Pointers" },
      { id: "p19", title: "Remove Nth Node From End of List", difficulty: Difficulty.Medium, pattern: "Two Pointers (Gap)" },
    ]
  },
  {
    day: 6,
    topic: "Trees",
    description: "Recursion, DFS, and BFS. The basis for graph theory.",
    problems: [
      { id: "p20", title: "Invert Binary Tree", difficulty: Difficulty.Easy, pattern: "DFS" },
      { id: "p21", title: "Maximum Depth of Binary Tree", difficulty: Difficulty.Easy, pattern: "DFS/BFS" },
      { id: "p22", title: "Same Tree", difficulty: Difficulty.Easy, pattern: "DFS" },
      { id: "p23", title: "Subtree of Another Tree", difficulty: Difficulty.Easy, pattern: "Serialization / DFS" },
    ]
  },
  {
    day: 7,
    topic: "Heaps / Priority Queue",
    description: "Efficiently find min/max elements. Key for scheduling and 'Top K' problems.",
    problems: [
      { id: "p34", title: "Kth Largest Element in a Stream", difficulty: Difficulty.Easy, pattern: "Min Heap" },
      { id: "p35", title: "Last Stone Weight", difficulty: Difficulty.Easy, pattern: "Max Heap" },
      { id: "p36", title: "K Closest Points to Origin", difficulty: Difficulty.Medium, pattern: "Max Heap (Selection)" },
      { id: "p37", title: "Task Scheduler", difficulty: Difficulty.Medium, pattern: "Max Heap + Queue" },
    ]
  },
  {
    day: 8,
    topic: "Binary Search",
    description: "O(log n) search. Applies to sorted arrays and 'search space' reduction.",
    problems: [
      { id: "p38", title: "Binary Search", difficulty: Difficulty.Easy, pattern: "Standard" },
      { id: "p39", title: "Search a 2D Matrix", difficulty: Difficulty.Medium, pattern: "2D Mapping" },
      { id: "p40", title: "Koko Eating Bananas", difficulty: Difficulty.Medium, pattern: "Answer Range Search" },
      { id: "p41", title: "Search in Rotated Sorted Array", difficulty: Difficulty.Medium, pattern: "Modified Binary Search" },
      { id: "p42", title: "Time Based Key-Value Store", difficulty: Difficulty.Medium, pattern: "Map + Binary Search" },
    ]
  },
  {
    day: 9,
    topic: "Backtracking",
    description: "Brute force with recursion. Explore all possibilities to find valid solutions.",
    problems: [
      { id: "p43", title: "Subsets", difficulty: Difficulty.Medium, pattern: "Cascading / Backtracking" },
      { id: "p44", title: "Combination Sum", difficulty: Difficulty.Medium, pattern: "Decision Tree" },
      { id: "p45", title: "Permutations", difficulty: Difficulty.Medium, pattern: "Swapping" },
      { id: "p46", title: "Subsets II", difficulty: Difficulty.Medium, pattern: "Handling Duplicates" },
    ]
  },
  {
    day: 10,
    topic: "Tries",
    description: "Prefix trees for efficient string search and autocomplete features.",
    problems: [
      { id: "p47", title: "Implement Trie (Prefix Tree)", difficulty: Difficulty.Medium, pattern: "Tree Construction" },
      { id: "p48", title: "Design Add and Search Words", difficulty: Difficulty.Medium, pattern: "DFS on Trie" },
      { id: "p49", title: "Word Search II", difficulty: Difficulty.Hard, pattern: "Backtracking + Trie" },
    ]
  },
  {
    day: 11,
    topic: "Graphs (Basics)",
    description: "Nodes and edges. Master Breadth-First Search (BFS) and Depth-First Search (DFS).",
    problems: [
      { id: "p50", title: "Number of Islands", difficulty: Difficulty.Medium, pattern: "Grid DFS/BFS" },
      { id: "p51", title: "Max Area of Island", difficulty: Difficulty.Medium, pattern: "Grid DFS" },
      { id: "p52", title: "Clone Graph", difficulty: Difficulty.Medium, pattern: "DFS + Hash Map" },
      { id: "p53", title: "Pacific Atlantic Water Flow", difficulty: Difficulty.Medium, pattern: "Multi-source DFS" },
    ]
  },
  {
    day: 12,
    topic: "Graphs (Advanced)",
    description: "Topological Sorting, Union Find, and detecting cycles in directed graphs.",
    problems: [
      { id: "p54", title: "Course Schedule", difficulty: Difficulty.Medium, pattern: "Topological Sort (Kahn's)" },
      { id: "p55", title: "Redundant Connection", difficulty: Difficulty.Medium, pattern: "Union Find" },
      { id: "p56", title: "Rotting Oranges", difficulty: Difficulty.Medium, pattern: "Multi-source BFS" },
      { id: "p57", title: "Word Ladder", difficulty: Difficulty.Hard, pattern: "BFS (Shortest Path)" },
    ]
  },
  {
    day: 13,
    topic: "1-D Dynamic Programming",
    description: "Optimization through subproblems. Memoization and tabulation techniques.",
    problems: [
      { id: "p58", title: "Climbing Stairs", difficulty: Difficulty.Easy, pattern: "Fibonacci Sequence" },
      { id: "p59", title: "House Robber", difficulty: Difficulty.Medium, pattern: "Choice at Step" },
      { id: "p60", title: "House Robber II", difficulty: Difficulty.Medium, pattern: "Circular Array DP" },
      { id: "p61", title: "Longest Palindromic Substring", difficulty: Difficulty.Medium, pattern: "Expand from Center" },
      { id: "p62", title: "Palindromic Substrings", difficulty: Difficulty.Medium, pattern: "Expand from Center" },
    ]
  },
  {
    day: 14,
    topic: "2-D Dynamic Programming",
    description: "Grid-based DP. Often involves counting paths or finding optimal routes.",
    problems: [
      { id: "p63", title: "Unique Paths", difficulty: Difficulty.Medium, pattern: "Grid Tabulation" },
      { id: "p64", title: "Longest Common Subsequence", difficulty: Difficulty.Medium, pattern: "2D Matrix DP" },
      { id: "p65", title: "Best Time to Buy and Sell Stock with Cooldown", difficulty: Difficulty.Medium, pattern: "State Machine" },
      { id: "p66", title: "Coin Change", difficulty: Difficulty.Medium, pattern: "Unbounded Knapsack" },
    ]
  },
  {
    day: 15,
    topic: "Greedy",
    description: "Local optimal choices leading to global solutions. Often simpler than DP.",
    problems: [
      { id: "p67", title: "Maximum Subarray", difficulty: Difficulty.Medium, pattern: "Kadane's Algorithm" },
      { id: "p68", title: "Jump Game", difficulty: Difficulty.Medium, pattern: "Reachability" },
      { id: "p69", title: "Jump Game II", difficulty: Difficulty.Medium, pattern: "BFS / Greedy Range" },
      { id: "p70", title: "Gas Station", difficulty: Difficulty.Medium, pattern: "Delta Accumulation" },
      { id: "p71", title: "Hand of Straights", difficulty: Difficulty.Medium, pattern: "Map / Sorting" },
    ]
  },
  {
    day: 16,
    topic: "Intervals",
    description: "Dealing with overlapping time slots or ranges. Requires sorting.",
    problems: [
      { id: "p72", title: "Insert Interval", difficulty: Difficulty.Medium, pattern: "Linear Scan" },
      { id: "p73", title: "Merge Intervals", difficulty: Difficulty.Medium, pattern: "Sorting by Start" },
      { id: "p74", title: "Non-overlapping Intervals", difficulty: Difficulty.Medium, pattern: "Sorting by End" },
      { id: "p75", title: "Meeting Rooms", difficulty: Difficulty.Easy, pattern: "Sorting" },
    ]
  },
  {
    day: 17,
    topic: "Math & Geometry",
    description: "Matrix manipulation and mathematical tricks without complex structures.",
    problems: [
      { id: "p76", title: "Rotate Image", difficulty: Difficulty.Medium, pattern: "Transpose + Reverse" },
      { id: "p77", title: "Spiral Matrix", difficulty: Difficulty.Medium, pattern: "Boundary Simulation" },
      { id: "p78", title: "Set Matrix Zeroes", difficulty: Difficulty.Medium, pattern: "In-place Markers" },
      { id: "p79", title: "Happy Number", difficulty: Difficulty.Easy, pattern: "Fast/Slow Pointers (Math)" },
      { id: "p80", title: "Plus One", difficulty: Difficulty.Easy, pattern: "Array Math" },
    ]
  },
  {
    day: 18,
    topic: "Bit Manipulation",
    description: "Low-level binary operations. XOR tricks are very common in interviews.",
    problems: [
      { id: "p81", title: "Single Number", difficulty: Difficulty.Easy, pattern: "XOR" },
      { id: "p82", title: "Number of 1 Bits", difficulty: Difficulty.Easy, pattern: "Hamming Weight" },
      { id: "p83", title: "Counting Bits", difficulty: Difficulty.Easy, pattern: "DP + Bitwise" },
      { id: "p84", title: "Reverse Bits", difficulty: Difficulty.Easy, pattern: "Bit Shifting" },
      { id: "p85", title: "Missing Number", difficulty: Difficulty.Easy, pattern: "XOR / Gauss Sum" },
    ]
  },
  {
    day: 19,
    topic: "Advanced Trees",
    description: "BST properties, level-order traversal, and tree construction.",
    problems: [
      { id: "p86", title: "Lowest Common Ancestor of a BST", difficulty: Difficulty.Medium, pattern: "BST Property" },
      { id: "p87", title: "Binary Tree Level Order Traversal", difficulty: Difficulty.Medium, pattern: "BFS / Queue" },
      { id: "p88", title: "Validate Binary Search Tree", difficulty: Difficulty.Medium, pattern: "Range Validation" },
      { id: "p89", title: "Kth Smallest Element in a BST", difficulty: Difficulty.Medium, pattern: "In-order Traversal" },
      { id: "p90", title: "Construct Binary Tree from Preorder and Inorder", difficulty: Difficulty.Medium, pattern: "Recursion / Slicing" },
    ]
  },
  {
    day: 20,
    topic: "Design Problems",
    description: "Designing classes and data structures with specific time complexity constraints.",
    problems: [
      { id: "p91", title: "LRU Cache", difficulty: Difficulty.Medium, pattern: "Doubly Linked List + Map" },
      { id: "p92", title: "Implement Queue using Stacks", difficulty: Difficulty.Easy, pattern: "Two Stacks" },
      { id: "p93", title: "Find Median from Data Stream", difficulty: Difficulty.Hard, pattern: "Two Heaps" },
      { id: "p94", title: "Design Twitter", difficulty: Difficulty.Medium, pattern: "Hash Map + Heap" },
    ]
  },
  {
    day: 21,
    topic: "Bit Manipulation II",
    description: "Advanced bitwise operations often used to avoid arithmetic operators.",
    problems: [
      { id: "p95", title: "Sum of Two Integers", difficulty: Difficulty.Medium, pattern: "Adder Logic (XOR/AND)" },
      { id: "p96", title: "Reverse Integer", difficulty: Difficulty.Medium, pattern: "Modulo Arithmetic" },
    ]
  },
  {
    day: 22,
    topic: "Binary Search II",
    description: "Harder variants of Binary Search on different answer spaces.",
    problems: [
      { id: "p97", title: "Median of Two Sorted Arrays", difficulty: Difficulty.Hard, pattern: "Partitioning" },
      { id: "p98", title: "Find Minimum in Rotated Sorted Array", difficulty: Difficulty.Medium, pattern: "Modified Binary Search" },
    ]
  },
  {
    day: 23,
    topic: "Sliding Window II",
    description: "Complex window conditions and optimization.",
    problems: [
      { id: "p99", title: "Minimum Window Substring", difficulty: Difficulty.Hard, pattern: "Two Pointers + Map" },
      { id: "p100", title: "Sliding Window Maximum", difficulty: Difficulty.Hard, pattern: "Monotonic Deque" },
      { id: "p101", title: "Permutation in String", difficulty: Difficulty.Medium, pattern: "Fixed Window + Arrays" },
    ]
  },
  {
    day: 24,
    topic: "Backtracking II",
    description: "Classic combinatorial problems. N-Queens is a quintessential hard problem.",
    problems: [
      { id: "p102", title: "Word Search", difficulty: Difficulty.Medium, pattern: "Grid DFS" },
      { id: "p103", title: "Palindrome Partitioning", difficulty: Difficulty.Medium, pattern: "DFS + String" },
      { id: "p104", title: "Letter Combinations of a Phone Number", difficulty: Difficulty.Medium, pattern: "Mapping" },
      { id: "p105", title: "N-Queens", difficulty: Difficulty.Hard, pattern: "Matrix constraint" },
    ]
  },
  {
    day: 25,
    topic: "Shortest Path Algorithms",
    description: "Dijkstra's Algorithm and Bellman-Ford scenarios.",
    problems: [
      { id: "p106", title: "Network Delay Time", difficulty: Difficulty.Medium, pattern: "Dijkstra's (Heap)" },
      { id: "p107", title: "Cheapest Flights Within K Stops", difficulty: Difficulty.Medium, pattern: "Bellman-Ford / BFS" },
    ]
  },
  {
    day: 26,
    topic: "Hard Tree Problems",
    description: "Complex path finding and serialization in trees.",
    problems: [
      { id: "p108", title: "Binary Tree Maximum Path Sum", difficulty: Difficulty.Hard, pattern: "Post-order DFS" },
      { id: "p109", title: "Serialize and Deserialize Binary Tree", difficulty: Difficulty.Hard, pattern: "BFS / Pre-order" },
    ]
  },
  {
    day: 27,
    topic: "Advanced Stacks",
    description: "Monotonic stacks for histogram and area problems.",
    problems: [
      { id: "p110", title: "Largest Rectangle in Histogram", difficulty: Difficulty.Hard, pattern: "Monotonic Stack" },
      { id: "p111", title: "Car Fleet", difficulty: Difficulty.Medium, pattern: "Sorting + Stack" },
    ]
  },
  {
    day: 28,
    topic: "String Manipulation",
    description: "Parsing and encoding strings efficiently.",
    problems: [
      { id: "p112", title: "Longest Common Prefix", difficulty: Difficulty.Easy, pattern: "Horizontal Scanning" },
      { id: "p113", title: "Encode and Decode Strings", difficulty: Difficulty.Medium, pattern: "Chunking / Delimiters" },
      { id: "p114", title: "Text Justification", difficulty: Difficulty.Hard, pattern: "Simulation / Greedy" },
    ]
  },
  {
    day: 29,
    topic: "System Design / Applied",
    description: "Object-oriented design applied to real-world systems.",
    problems: [
      { id: "p115", title: "Design Underground System", difficulty: Difficulty.Medium, pattern: "HashMap Mapping" },
      { id: "p116", title: "Design Browser History", difficulty: Difficulty.Medium, pattern: "Doubly Linked List / Stacks" },
    ]
  },
  {
    day: 30,
    topic: "Final Challenge",
    description: "The 'Boss Level' problems. High difficulty, requiring mastery of multiple concepts.",
    problems: [
      { id: "p117", title: "Trapping Rain Water", difficulty: Difficulty.Hard, pattern: "Two Pointers / DP" },
      { id: "p118", title: "Regular Expression Matching", difficulty: Difficulty.Hard, pattern: "2D DP" },
      { id: "p119", title: "Merge k Sorted Lists", difficulty: Difficulty.Hard, pattern: "Min Heap / Divide & Conquer" },
    ]
  }
];