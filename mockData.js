// EduGenie Mock Data Store
// Provides rich data structures for mock AI answers, study plans, interview prep, resources, and debug cases.

const EduGenieData = {
  academicQA: {
    computer_science: [
      {
        question: "Explain the difference between SQL and NoSQL databases.",
        answer: `### SQL vs. NoSQL Databases

Both database types are excellent but serve different architectural needs. Here's a breakdown:

#### 1. SQL (Relational Databases)
- **Structure:** Tables with fixed rows and columns. Relational structure.
- **Schema:** Predefined, rigid schema.
- **Scalability:** Vertically scalable (requires upgrading hardware).
- **Transactions:** ACID (Atomicity, Consistency, Isolation, Durability) compliant, highly secure.
- **Best For:** Complex queries, transactional systems (e.g., banking apps).
- **Examples:** PostgreSQL, MySQL, SQLite, Oracle.

#### 2. NoSQL (Non-Relational Databases)
- **Structure:** Document-based (JSON), Key-Value pairs, Columnar, or Graph-based.
- **Schema:** Dynamic/flexible schema.
- **Scalability:** Horizontally scalable (adds more servers).
- **Transactions:** BASE model (Basically Available, Soft State, Eventual Consistency).
- **Best For:** Unstructured data, rapid development, real-time analytics, scale.
- **Examples:** MongoDB, Redis, Cassandra, Neo4j.

---
**Real-World Analogy:**
Think of a **SQL database** as a formal library catalogue cards folder: every card must have exactly the same fields (Author, Title, Year) in the exact same spot. A **NoSQL database** is like a collection of folders in a drawer: one folder might contain newspaper clippings, another has photos, and another has a written journal. They can all store different formats without breaking the system.`
      },
      {
        question: "What is the CPU scheduling algorithm and how does Round Robin work?",
        answer: `### CPU Scheduling & Round Robin Algorithm

CPU scheduling is the process by which the operating system decides which process gets CPU execution time. It ensures maximum CPU utilization and fairness.

#### Round Robin (RR) Scheduling
Round Robin is a preemptive scheduling algorithm designed especially for time-sharing systems.

- **How it Works:**
  1. The OS defines a small unit of time called a **Time Quantum** (typically 10-100 milliseconds).
  2. The ready queue is treated as a circular queue.
  3. The CPU scheduler goes around this queue, allocating the CPU to each process for a time interval of up to 1 time quantum.
  4. If the process finishes within the quantum, it releases the CPU. If not, it is preempted at the end of the quantum and placed at the back of the ready queue.

- **Example:**
  Suppose we have 3 processes: P1 (burst time 24ms), P2 (burst time 3ms), and P3 (burst time 3ms).
  *If Time Quantum = 4ms:*
  - P1 runs for 4ms (remaining 20ms). Preempted.
  - P2 runs for 3ms and completes.
  - P3 runs for 3ms and completes.
  - P1 runs for its remaining time in chunks of 4ms until done.

- **Pros:** Fair sharing, prevents starvation, simple to implement.
- **Cons:** Performance depends heavily on the time quantum. If too large, it behaves like FCFS. If too small, context-switching overhead becomes very high.`
      }
    ],
    mathematics: [
      {
        question: "What is Bayes' Theorem and what is its formula?",
        answer: `### Bayes' Theorem

Bayes' Theorem is a fundamental theorem in probability theory that calculates the probability of an event based on prior knowledge of conditions that might be related to the event.

#### The Formula
$$P(A|B) = \\frac{P(B|A) \\cdot P(A)}{P(B)}$$

Where:
- \\(P(A|B)\\) (Posterior Probability): The probability of event \\(A\\) occurring given that \\(B\\) has occurred.
- \\(P(B|A)\\) (Likelihood): The probability of event \\(B\\) occurring given that \\(A\\) has occurred.
- \\(P(A)\\) (Prior Probability): The probability of event \\(A\\) occurring before knowing anything about \\(B\\).
- \\(P(B)\\) (Evidence): The marginal probability of event \\(B\\).

#### Real-World Example
Suppose a clinic tests for a rare disease.
- \\(A\\): A patient has the disease (Prior \\(P(A) = 0.01\\), or 1%).
- \\(B\\): The patient tests positive.
- If the test is 90% accurate: \\(P(B|A) = 0.90\\).
- If the test also gives a false positive 5% of the time: \\(P(B|\\text{No } A) = 0.05\\).
- By Bayes' Theorem, even if a patient tests positive, the actual probability they have the disease is only about 15%. This shows how prior probability plays an extremely crucial role in logical reasoning.`
      },
      {
        question: "Explain the concept of Eigenvalues and Eigenvectors.",
        answer: `### Eigenvalues and Eigenvectors

In linear algebra, when a linear transformation (represented by a matrix \\(A\\)) is applied to a vector \\(v\\), the vector usually changes its direction. However, some special vectors only stretch or shrink, keeping their original direction.

#### Definition
An **Eigenvector** of a square matrix \\(A\\) is a non-zero vector \\(v\\) such that:
$$A v = \\lambda v$$

Where:
- \\(A\\) is a square matrix.
- \\(v\\) is the **eigenvector**.
- \\(\\lambda\\) (Lambda) is a scalar called the **eigenvalue** corresponding to \\(v\\).

#### Intuitive Explanation
Imagine stretching a sheet of rubber. Almost every point on the sheet moves in a new direction. But points on the horizontal axis might stay exactly on the horizontal axis—they just slide further out. A vector pointing along that axis is an **eigenvector**, and the factor by which it stretched is the **eigenvalue**.

- **Applications:**
  - Google PageRank (ranks pages based on eigenvalue centrality).
  - Principal Component Analysis (PCA) in data science.
  - Structural engineering (analyzing vibration and bridge stability).`
      }
    ],
    physics: [
      {
        question: "Explain Schrodinger's Cat experiment.",
        answer: `### Schrodinger's Cat Thought Experiment

Schrödinger's Cat is a famous thought experiment proposed by Austrian physicist Erwin Schrödinger in 1935. It was designed to illustrate the absurdity of the **Copenhagen interpretation** of quantum mechanics when applied to everyday macroscopic objects.

#### The Setup
1. A cat is placed inside a sealed, steel box.
2. Inside the box, there is a device containing a radioactive substance, a Geiger counter, a hammer, and a vial of poison.
3. If a single atom of the radioactive substance decays (which has a 50% probability of happening within one hour), the Geiger counter detects it, releases the hammer, breaks the vial of poison, and kills the cat.
4. If no decay occurs, the cat remains alive.

#### The Quantum Paradox
According to the Copenhagen interpretation of quantum mechanics, a quantum particle exists in a **superposition** of all possible states (both decayed and undecayed) until it is observed.
Since the fate of the cat is tied to the state of the atom:
- Before the box is opened, **the cat is simultaneously alive and dead** in a superposition of states.
- Only when the observer opens the box and looks inside does the superposition collapse into one definite state (alive OR dead).

#### Explanation & Real-World Meaning
Schrödinger didn't believe cats could be half-alive/half-dead. He used this paradox to argue that quantum mechanics was incomplete and that there is a boundary where quantum effects cease to apply directly to macroscopic objects. It highlights the mystery of "measurement" in physics.`
      }
    ],
    chemistry: [
      {
        question: "What are catalysts and how do they speed up chemical reactions?",
        answer: `### Catalysts and Activation Energy

A **catalyst** is a substance that increases the rate of a chemical reaction without undergoing any permanent chemical change itself.

#### How It Works
Chemical reactions require a minimum threshold of energy to occur, known as the **Activation Energy (\\(E_a\\))**.
- A catalyst provides an **alternative reaction pathway** that has a lower activation energy.
- With a lower energy barrier, a larger fraction of reactant molecules have enough kinetic energy to collide successfully and form products at a given temperature.

#### Key Features of Catalysts:
1. **Unchanged:** It is recovered chemically unchanged at the end of the reaction.
2. **Selectivity:** They are often highly specific (especially biological catalysts, called **enzymes**).
3. **No Equilibrium Shift:** A catalyst speeds up both the forward and reverse reactions equally, meaning it helps reach equilibrium faster but does not shift the equilibrium position.

#### Real-World Analogy:
Imagine climbing over a high mountain to get to the next valley. A catalyst acts like a **tunnel** bored straight through the mountain. It makes the journey much faster and requires far less effort, but you still start in the same place and end in the same place.`
      }
    ],
    biology: [
      {
        question: "Explain the process of CRISPR-Cas9 gene editing.",
        answer: `### CRISPR-Cas9 Gene Editing

**CRISPR-Cas9** is a revolutionary technology that allows scientists to make highly precise changes to the DNA of living organisms.

#### The Components
1. **Cas9 Enzyme:** The molecular "scissors" that can cut DNA at a specific location.
2. **Guide RNA (gRNA):** A custom-designed RNA sequence that matches the target DNA sequence. It guides the Cas9 enzyme directly to the spot that needs editing.

#### How the Process Works
1. **Targeting:** Scientists design a gRNA that matches the specific DNA sequence they want to modify.
2. **Binding:** The gRNA-Cas9 complex is introduced into the cell. The gRNA searches the genome and binds to the matching DNA sequence.
3. **Cleaving:** The Cas9 enzyme cuts across both strands of the DNA double helix at that precise location.
4. **Repairing:** The cell recognizes the DNA is broken and attempts to repair it. Scientists can exploit this repair process:
   - **Gene Knockout:** The cell repairs the cut imperfectly, disabling the gene.
   - **Gene Insertion:** Scientists inject a healthy DNA template along with CRISPR. The cell uses this template to patch the gap, effectively inserting a corrected gene.

#### Applications
- Treating genetic disorders (e.g., Sickle Cell Anemia, Huntington's disease).
- Creating pest-resistant crops.
- Advancing cancer therapies.`
      }
    ]
  },

  programmingConcepts: {
    python: {
      title: "Python Decorators",
      analogy: "Think of a gift wrapper. The gift is the original function. The wrapping paper and bow are the decorator. The decorator modifies the appearance and adds features (e.g., tags, card) without opening or changing the gift inside.",
      explanation: "In Python, a decorator is a function that takes another function as an argument, extends its behavior without explicitly modifying it, and returns a new function.",
      code: `def my_decorator(func):
    def wrapper():
        print("Something is happening BEFORE the function is called.")
        func()
        print("Something is happening AFTER the function is called.")
    return wrapper

@my_decorator
def say_hello():
    print("Hello World!")

# Calling the decorated function
say_hello()

# Output:
# Something is happening BEFORE the function is called.
# Hello World!
# Something is happening AFTER the function is called.`
    },
    javascript: {
      title: "Promises & Async/Await",
      analogy: "Think of ordering food at a restaurant. When you order, you get a receipt (a Promise). The receipt is not the food, but a guarantee you will get it. While the chef is cooking, you can check your phone (non-blocking). When the food is ready, the receipt is fulfilled and you eat. If they run out of ingredients, the promise is rejected and you get an explanation.",
      explanation: "A Promise in JavaScript is an object representing the eventual completion (or failure) of an asynchronous operation and its resulting value. Async/Await is a syntax that makes asynchronous code read like synchronous code.",
      code: `// Simulating fetching data
const fetchUserData = (userId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId) {
                resolve({ id: userId, username: "dev_genie" });
            } else {
                reject("User ID is required!");
            }
        }, 1500);
    });
};

// Using Async/Await
async function showUser() {
    try {
        console.log("Fetching user...");
        const user = await fetchUserData(42);
        console.log("User retrieved:", user.username);
    } catch (error) {
        console.error("Error:", error);
    }
}

showUser();`
    },
    cpp: {
      title: "Pointers and References",
      analogy: "Imagine your house. Your house itself is the variable holding your furniture. The street address (e.g., '123 Main St') is a Pointer: it points to where the house is. If you write down the address on a paper, that paper is a pointer variable. A Reference is like a nickname for your house (e.g., 'Home'): it refers to the exact same house directly without using an address.",
      explanation: "A pointer is a variable that stores the memory address of another variable. A reference is an alias, another name for an already existing variable.",
      code: `#include <iostream>
using namespace std;

int main() {
    int val = 10;
    int* ptr = &val;  // Pointer stores address of val
    int& ref = val;   // Reference is an alias for val

    cout << "Value: " << val << endl;
    cout << "Pointer Address: " << ptr << endl;
    cout << "Dereferenced Pointer Value: " << *ptr << endl;
    
    // Changing reference changes original value
    ref = 20;
    cout << "New Value of val: " << val << endl;
    
    return 0;
}`
    },
    dsa: {
      title: "Binary Search",
      analogy: "Think of searching for a word in a printed dictionary. You don't start on page 1 and read word by word (linear search). You open it right in the middle. If your word starts with 'S' and the middle page starts with 'M', you throw away the entire left half. You repeat this cut-in-half process until you find the word.",
      explanation: "Binary Search is an efficient algorithm for finding an item from a sorted list of items. It works by repeatedly dividing in half the portion of the list that could contain the item, reducing search time to logarithmic complexity.",
      code: `def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    
    while low <= high:
        mid = (low + high) // 2
        guess = arr[mid]
        
        if guess == target:
            return mid  # Target found, return index
        if guess > target:
            high = mid - 1  # Target is in the left half
        else:
            low = mid + 1   # Target is in the right half
            
    return -1  # Target not found

# Sorted list is required!
nums = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
print(binary_search(nums, 23)) # Output: 5`
    }
  },

  codingProblems: {
    twosum: {
      title: "Two Sum Problem",
      difficulty: "Easy",
      problem: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.",
      logic: `1. **Brute Force Approach**: Check every pair in the array and see if their sum matches the target. This takes \\(O(N^2)\\) time.
2. **Optimized Approach (Hash Map)**:
   - We can trade space for time. As we traverse the array, we check if the complement (i.e., \\(\\text{target} - \\text{current\\_number}\\)) is already in our Hash Map.
   - If it is, we have found our pair! Return the indices.
   - If not, insert the current number and its index into the Hash Map.
   - This allows us to find the pair in a single pass.`,
      complexity: {
        time: "O(N) - We traverse the list of length N only once. Map lookups take O(1) time.",
        space: "O(N) - In the worst case, we store up to N elements in the hash map."
      },
      code: {
        python: `def twoSum(nums, target):
    seen = {} # val -> index
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
        javascript: `function twoSum(nums, target) {
    const seen = new Map(); // value -> index
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`
      }
    },
    reverse_linked_list: {
      title: "Reverse a Linked List",
      difficulty: "Medium",
      problem: "Given the head of a singly linked list, reverse the list, and return its new head.",
      logic: `1. We can reverse the list iteratively by keeping track of three pointers:
   - \\\`prev\\\`: Initially pointing to \\\`None\\\` (will become the new end of the list).
   - \\\`curr\\\`: Initially pointing to the \\\`head\\\`.
   - \\\`next_node\\\`: A temporary pointer to store the next node before breaking the connection.
2. Loop through the list:
   - Store the next node: \\\`next_node = curr.next\\\`
   - Reverse the pointer direction: \\\`curr.next = prev\\\`
   - Move \\\`prev\\\` one step forward: \\\`prev = curr\\\`
   - Move \\\`curr\\\` one step forward: \\\`curr = next_node\\\`
3. At the end of the loop, \\\`prev\\\` will point to the new head of the reversed list.`,
      complexity: {
        time: "O(N) - We visit every node in the linked list exactly once.",
        space: "O(1) - We only use a constant amount of auxiliary pointers."
      },
      code: {
        python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverseList(head: ListNode) -> ListNode:
    prev = None
    curr = head
    while curr:
        next_node = curr.next  # Save next node
        curr.next = prev       # Reverse link
        prev = curr            # Move prev forward
        curr = next_node       # Move curr forward
    return prev`,
        cpp: `struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(NULL) {}
};

ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* next_node = curr->next; // Save next node
        curr->next = prev;                // Reverse link
        prev = curr;                      // Move prev forward
        curr = next_node;                 // Move curr forward
    }
    return prev;
}`
      }
    }
  },

  generators: {
    assignment: {
      title: "Assignment Outline Generator",
      fields: ["Subject", "Topic", "Word Count", "Difficulty Level"],
      template: (inputs) => `
# ASSIGNMENT COVER PAGE
**Course:** ${inputs.Subject}
**Topic:** ${inputs.Topic}
**Level:** ${inputs.DifficultyLevel || "Undergraduate"}
**Expected Length:** ~${inputs.WordCount || "1000"} words
**Generated Date:** ${new Date().toLocaleDateString()}

---

## Part 1: Introduction & Context
- Define the scope of ${inputs.Topic}.
- Historical context, background information, and current relevance in modern research.
- State the thesis statement or core objective of the study.

## Part 2: Literature Review / Theoretical Framework
- Identify 3 main theories, paradigms, or algorithms related to this topic.
- Discuss industry standard solutions and state-of-the-art developments.
- Compare and contrast different analytical models.

## Part 3: Core Discussion & Problem Analysis
- Detailed breakdown of components.
- Case studies or application examples demonstrating ${inputs.Topic} in action.
- Critiques, limitations, and standard drawbacks of current approaches.

## Part 4: Conclusion & Future Scope
- Summarize the key findings of the assignment.
- Propose potential solutions or future domains of application.
- Closing remarks.

## Part 5: Practice Questions / Self-Check
1. How does the core mechanism of this topic address classical scalability bottlenecks?
2. What are the ethical or practical implications of deploying this in a production environment?
3. Provide a mathematical or logical formulation illustrating the primary constraints of this model.
`
    },
    report: {
      title: "Academic Report Template",
      fields: ["Project Title", "Technology Stack / Subject", "Author Name"],
      template: (inputs) => `
# TECHNICAL PROJECT REPORT

**Title:** ${inputs.ProjectTitle}  
**Domain:** ${inputs.TechnologyStack || "Computer Science / General Engineering"}  
**Author:** ${inputs.AuthorName || "Student Name"}  
**Date:** ${new Date().toLocaleDateString()}  

---

## Abstract
This report presents the design, architectural formulation, implementation details, and verification metrics for **${inputs.ProjectTitle}**. The system is built using modern software practices to achieve high reliability, efficiency, and scalability.

## 1. Introduction
- **Problem Statement:** Provide an overview of the core problems this project aims to solve.
- **Objectives:** List 3-4 specific milestones that the project successfully delivers.
- **Significance:** Why is this solution important and who are the key stakeholders?

## 2. Methodology & Architecture
A description of the system's engineering design and component breakdowns:
- **Core Technology Stack:** Utilizing ${inputs.TechnologyStack} for its performance and modern ecosystem support.
- **Data Flow Diagram:** Representation of inputs, core processing pipelines, and output channels.
- **Key Modules:** 
  1. Frontend/User Interaction Layer.
  2. Logic/Control Processing Block.
  3. Storage & Integration Services.

## 3. Implementation Details
*Include code snippets, configuration scripts, or experimental setups here.*
- Detail critical algorithms used.
- Explain challenges faced during coding/configuration and how they were resolved.

## 4. Results & Verification
- Detailed tables or graphs of tests.
- Performance statistics (throughput, response latency, accuracy metrics).
- Edge cases successfully handled by the application.

## 5. References & Bibliography
1. standard documentation references.
2. Relevant textbook citations.
3. Industry publications.
`
    },
    presentation: {
      title: "Presentation Slides Outline",
      fields: ["Slide Count", "Topic Name", "Target Audience"],
      template: (inputs) => `
# PRESENTATION SLIDES OUTLINE
**Topic:** ${inputs.TopicName}
**Target Audience:** ${inputs.TargetAudience || "Academic Review Board"}
**Suggested Slide Count:** ${inputs.SlideCount || "8"} Slides

---

### Slide 1: Title Slide
- **Title:** ${inputs.TopicName}: A Modern Perspective
- **Subtitle:** Design, Analysis, and Scope
- **Presenter Name:** [Insert Your Name]

### Slide 2: The Hook & Problem Statement
- **Visual suggestion:** A diagram showing the current pain points in the field.
- **Bullet Points:**
  - What is the current industry challenge?
  - Who does this affect directly?
  - The cost of not solving this problem.

### Slide 3: Proposed Solution / Innovation
- **Visual suggestion:** An clean architecture diagram or conceptual model.
- **Bullet Points:**
  - Introducing the core methodology.
  - How it differs from traditional workarounds.
  - 3 main advantages of this approach.

### Slide 4: Deep Dive / Technical Architecture
- **Bullet Points:**
  - Key structural pillars.
  - Data flows and system design parameters.
  - Core algorithms driving the solution.

### Slide 5: Case Study / Implementation Demo
- **Bullet Points:**
  - Demonstration of a practical prototype.
  - User feedback and deployment results.
  - Key success metrics.

### Slide 6: Critical Analysis & Limitations
- **Bullet Points:**
  - Edge cases where this solution is constrained.
  - Known trade-offs (e.g., speed vs. memory, cost vs. complexity).
  - Safety and compliance boundaries.

### Slide 7: Future Outlook & Conclusion
- **Bullet Points:**
  - Planned optimizations.
  - Emerging opportunities.
  - Re-emphasizing the core takeaway.

### Slide 8: Q&A Session
- **Title:** Thank You! Questions?
- **Contact:** [Your Email / Portfolio]
`
    },
    viva: {
      title: "Viva Voce Questions",
      fields: ["Project Topic", "Core Concepts Tested"],
      template: (inputs) => `
# VIVA QUESTIONS & SAMPLE ANSWERS
**Topic:** ${inputs.ProjectTopic}
**Concepts:** ${inputs.CoreConceptsTested || "General Fundamentals"}

---

### Q1: What is the core working principle of your project ${inputs.ProjectTopic}?
* **Ideal Answer:** Start with a high-level summary (30 seconds), then describe the primary tech stack and details. "The core principle is to solve X by using Y. The architecture processes inputs through module A, applies algorithm B, and stores outputs in C. This provides a throughput improvement compared to basic solutions."

### Q2: What were the major limitations or trade-offs you encountered during the implementation?
* **Ideal Answer:** Be honest but highlight engineering decisions. "A key trade-off was between memory consumption and runtime speed. We prioritized runtime speed by utilizing Hash Maps, which increased space complexity to O(N) but achieved efficient O(1) searches."

### Q3: If you had another 3 months to work on this, what features would you add?
* **Ideal Answer:** Mention scalability, deployment, or deeper algorithms. "I would integrate real-time caching using Redis, build a fully automated CI/CD pipeline, and write unit tests to achieve 90%+ code coverage."

### Q4: How does your implementation handle security and data integrity?
* **Ideal Answer:** Mention validation, sanitization, and access layers. "Inputs are strictly sanitized to prevent injection attacks, configurations are loaded via environment variables, and any sensitive data is hashed before saving."
`
    }
  },

  interviewQuestions: {
    frontend: [
      {
        q: "What is Event Delegation in JavaScript and how does it work?",
        a: "Event delegation is a pattern of handling events on parent elements rather than on individual children. Because events 'bubble up' the DOM tree, an event triggered on a child will trigger the listener on its parent. We use \`event.target\` to identify which child actually fired the event. This is highly efficient as it saves memory by attaching a single event listener instead of hundreds."
      },
      {
        q: "Explain CSS Specificity and how it is calculated.",
        a: "Specificity is the weight applied to a CSS rule, which determines which styles are applied to an element when multiple rules conflict. It is calculated as a 4-part hierarchy: Inline styles (1,0,0,0) > IDs (0,1,0,0) > Classes, attributes, and pseudo-classes (0,0,1,0) > Elements and pseudo-elements (0,0,0,1). Universal selector (*) has no specificity weight."
      }
    ],
    backend: [
      {
        q: "What is Database Normalization and why is it important?",
        a: "Database normalization is the process of structuring a relational database to reduce data redundancy and improve data integrity. It involves organizing tables into normal forms (1NF, 2NF, 3NF, BCNF). By breaking large tables into smaller related tables, we prevent anomalies during INSERT, UPDATE, and DELETE operations."
      },
      {
        q: "Explain the difference between a Process and a Thread.",
        a: "A process is an independent execution unit with its own dedicated memory space allocated by the OS. A thread is the smallest unit of execution within a process. Multiple threads share the same memory space of their parent process. Processes are heavyweight and context switches are slow, whereas threads are lightweight and share memory but can lead to synchronization bugs (race conditions)."
      }
    ],
    ai_ml: [
      {
        q: "What is the Overfitting problem in Machine Learning and how do you prevent it?",
        a: "Overfitting occurs when a machine learning model learns the noise and details in the training data so well that it performs poorly on unseen test data. To prevent it, we can: use regularization (L1/L2), get more training data, simplify the model architecture, apply dropout (in deep learning), or use early stopping."
      },
      {
        q: "Explain the difference between Supervised and Unsupervised Learning.",
        a: "Supervised learning uses labeled training data, meaning each training example is paired with its correct output label (e.g. classification, regression). Unsupervised learning works with unlabeled data, aiming to discover underlying patterns, groupings, or structures on its own (e.g. clustering like K-Means, dimensionality reduction like PCA)."
      }
    ],
    hr: [
      {
        q: "Describe a time you had a conflict with a teammate and how you resolved it.",
        a: "Use the STAR method: Situation (describe project), Task (what was the dispute), Action (open communication, scheduled a 1-on-1, analyzed facts objectively, found a compromise), and Result (the project was delivered on time and team relationships were strengthened)."
      },
      {
        q: "Where do you see yourself in 5 years?",
        a: "Focus on professional growth, mastery of the domain, and contributing to high-impact projects. 'In 5 years, I want to become a deep technical expert in software architecture, taking on leadership responsibilities, mentoring junior developers, and contributing to core design decisions.'"
      }
    ]
  },

  resources: {
    computer_science: [
      { name: "MDN Web Docs", type: "Documentation", url: "https://developer.mozilla.org" },
      { name: "GeeksforGeeks", type: "Tutorials", url: "https://www.geeksforgeeks.org" },
      { name: "OS-Dev Wiki", type: "Reference", url: "https://wiki.osdev.org" }
    ],
    mathematics: [
      { name: "3Blue1Brown (YouTube)", type: "Video Lectures", url: "https://www.youtube.com/c/3blue1brown" },
      { name: "Khan Academy", type: "Practice Platform", url: "https://www.khanacademy.org" },
      { name: "MIT OpenCourseWare - Math", type: "Course", url: "https://ocw.mit.edu" }
    ],
    coding_practice: [
      { name: "LeetCode", type: "Practice Platform", url: "https://leetcode.com" },
      { name: "HackerRank", type: "Practice Platform", url: "https://www.hackerrank.com" },
      { name: "Codewars", type: "Practice Platform", url: "https://www.codewars.com" }
    ]
  },

  debuggerBugs: {
    python: {
      broken: `def calculate_average(nums):
    total = 0
    for num in nums:
        total += num
    return total / len(nums)

# Test with empty list
print(calculate_average([]))`,
      fix: `def calculate_average(nums):
    if not nums:  # Fix: Handle division by zero
        return 0
    total = 0
    for num in nums:
        total += num
    return total / len(nums)

# Test with empty list
print(calculate_average([]))`,
      explanation: "The original code throws a \`ZeroDivisionError\` when an empty list \`[]\` is passed because \`len(nums)\` is \`0\`, and you cannot divide a number by zero. Adding a simple guard clause \`if not nums: return 0\` handles the edge case safely."
    },
    javascript: {
      broken: `for (var i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log("Value of i is: " + i);
    }, 1000);
}`,
      fix: `for (let i = 0; i < 3; i++) { // Fix: use let instead of var
    setTimeout(function() {
        console.log("Value of i is: " + i);
    }, 1000);
}`,
      explanation: "Using \`var\` creates a function-scoped or globally-scoped variable. By the time the \`setTimeout\` callback executes (1 second later), the loop has already finished, and \`i\` has reached \`3\`. Therefore, it prints 'Value of i is: 3' three times. Changing \`var\` to \`let\` gives \`i\` block scope, creating a new binding for each iteration of the loop, printing 0, 1, 2 as expected."
    }
  },

  socraticTutor: {
    greetings: [
      "Hello! I am your Socratic Tutor. Instead of just giving you the answers, I will ask guiding questions so we can discover the solutions together! What concept or problem are you working on today?",
      "Hi there! Welcome to Socratic Mode. Ready to challenge your brain? What topic would you like to explore or debug?"
    ],
    prompts: [
      {
        keyword: "recursion",
        questions: [
          "To understand recursion, what is the very first thing we need to prevent an infinite loop? What do we call this boundary case?",
          "Excellent. And if we have a base case, how does the function make progress toward it in each step?",
          "Can you write down what would happen if we call \`factorial(3)\`? Walk through the call stack step by step."
        ]
      },
      {
        keyword: "pointer",
        questions: [
          "Let's talk pointers! If a normal variable stores a value, like \`int x = 5\`, what does a pointer store instead?",
          "Correct! It stores a memory address. Now, if we want to get the actual value stored at that address, what operator do we use? What is this process called?",
          "Perfect. What do you think happens if we modify the value through the dereferenced pointer? Does the original variable \`x\` change?"
        ]
      },
      {
        keyword: "default",
        questions: [
          "That's a great starting point. What is your current understanding of this topic?",
          "If you had to break this down into smaller sub-problems, what would the first step look like?",
          "Let's look at the parameters. What inputs does this problem expect, and what should the ideal output be?"
        ]
      }
    ]
  }
};

// Make it available globally in browser environments
if (typeof window !== 'undefined') {
  window.EduGenieData = EduGenieData;
}
