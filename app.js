// EduGenie Application Core Controller
// Manages routing, local storage, custom forms, interactive Socratic chatbot,
// dynamic study plan timelines, side-by-side code diff debugs, and downloads.

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- State Variables ---
  const state = {
    theme: localStorage.getItem('edugenie-theme') || 'dark',
    streak: parseInt(localStorage.getItem('edugenie-streak')) || 3,
    questionsAsked: parseInt(localStorage.getItem('edugenie-q-asked')) || 14,
    bugsSolved: parseInt(localStorage.getItem('edugenie-b-solved')) || 8,
    activeTab: 'dashboard',
    plannerProgress: JSON.parse(localStorage.getItem('edugenie-planner-progress')) || {},
    currentSocraticIndex: 0,
    socraticKeyword: 'default'
  };

  // --- DOM Elements ---
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const streakCounter = document.getElementById('streak-counter');
  const navItems = document.querySelectorAll('.nav-menu .nav-item');
  const pageViews = document.querySelectorAll('.page-view');
  const currentPageTitle = document.getElementById('current-page-title');
  
  // Dashboard Counters
  const statQuestions = document.getElementById('stat-questions');
  const statDebugs = document.getElementById('stat-debugs');
  const statTasks = document.getElementById('stat-tasks');

  // --- Initial Theme & Stats Setup ---
  document.documentElement.setAttribute('data-theme', state.theme);
  updateThemeIcon();
  updateDashboardStats();

  themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('edugenie-theme', state.theme);
    updateThemeIcon();
  });

  function updateThemeIcon() {
    if (state.theme === 'light') {
      themeIcon.setAttribute('data-lucide', 'moon');
    } else {
      themeIcon.setAttribute('data-lucide', 'sun');
    }
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  function updateDashboardStats() {
    if (streakCounter) streakCounter.innerText = `${state.streak} Day Streak`;
    if (statQuestions) statQuestions.innerText = state.questionsAsked;
    if (statDebugs) statDebugs.innerText = state.bugsSolved;
    
    // Calculate planner progress %
    const totalDays = Object.keys(state.plannerProgress).length;
    if (totalDays > 0) {
      const completed = Object.values(state.plannerProgress).filter(v => v).length;
      const pct = Math.round((completed / totalDays) * 100);
      if (statTasks) statTasks.innerText = `${pct}%`;
    } else {
      if (statTasks) statTasks.innerText = '0%';
    }
  }

  function incrementStat(key) {
    if (key === 'questions') {
      state.questionsAsked++;
      localStorage.setItem('edugenie-q-asked', state.questionsAsked);
    } else if (key === 'debugs') {
      state.bugsSolved++;
      localStorage.setItem('edugenie-b-solved', state.bugsSolved);
    }
    updateDashboardStats();
  }

  // --- Navigation & Routing ---
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const target = item.getAttribute('data-target');
      navigateToTab(target);
    });
  });

  window.navigateToTab = function(tabName) {
    state.activeTab = tabName;
    
    // Update active nav class
    navItems.forEach(item => {
      if (item.getAttribute('data-target') === tabName) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // Update active page view
    pageViews.forEach(view => {
      if (view.id === `view-${tabName}`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    // Update Title
    const formattedTitle = tabName.charAt(0).toUpperCase() + tabName.slice(1);
    currentPageTitle.innerText = formattedTitle === 'Qa' ? 'Academic Q&A' : formattedTitle === 'Docgen' ? 'Document Generator' : formattedTitle === 'Explainer' ? 'Concept Explainer' : formattedTitle === 'Solver' ? 'Step-by-Step Solver' : formattedTitle === 'Tutor' ? 'Socratic Tutor Mode' : formattedTitle;

    // Trigger page-specific initializations
    if (tabName === 'docgen') {
      renderDocgenFields();
    } else if (tabName === 'tutor' && document.getElementById('tutor-chat-history').children.length === 0) {
      initSocraticChat();
    }
    
    // Scroll window to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Quick Launchers ---
  window.quickLaunch = function(tab, action) {
    navigateToTab(tab);
    if (tab === 'qa') {
      document.getElementById('qa-prompt').value = action;
      document.getElementById('btn-ask-qa').click();
    } else if (tab === 'explainer') {
      document.getElementById('explainer-concept').value = action;
      document.getElementById('btn-explain').click();
    } else if (tab === 'debugger') {
      if (action === 'var_vs_let') {
        document.getElementById('debugger-lang').value = 'javascript';
        document.getElementById('debugger-code').value = `for (var i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log("Value of i is: " + i);
    }, 1000);
}`;
        document.getElementById('debugger-error').value = 'Prints 3 three times instead of 0, 1, 2';
        document.getElementById('btn-debug').click();
      }
    }
  };

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('show');
    });
  }


  // ================= 1. ACADEMIC Q&A HUB =================
  const btnAskQA = document.getElementById('btn-ask-qa');
  const qaOutput = document.getElementById('qa-output');
  const btnCopyQA = document.getElementById('btn-copy-qa');

  if (btnAskQA) {
    btnAskQA.addEventListener('click', () => {
      const subject = document.getElementById('qa-subject').value;
      const prompt = document.getElementById('qa-prompt').value.trim();

      if (!prompt) {
        alert("Please enter a question!");
        return;
      }

      showLoading(qaOutput);
      incrementStat('questions');

      setTimeout(() => {
        // Look up mockData
        const subjectQuestions = window.EduGenieData.academicQA[subject] || [];
        const matched = subjectQuestions.find(q => prompt.toLowerCase().includes(q.question.toLowerCase()) || q.question.toLowerCase().includes(prompt.toLowerCase()));

        let finalAnswerText = '';
        if (matched) {
          finalAnswerText = matched.answer;
        } else {
          // Dynamic fallback generator
          finalAnswerText = `### Academic Insights: ${subject.replace('_', ' ').toUpperCase()}

Here is a structured explanation on the concept of **"${prompt}"** based on academic curriculum rules.

#### Core Formulation & Concept
The concept of **${prompt}** represents a fundamental module within academic courses. It refers to the systematic organization, modeling, or calculation of parameters under defined boundary conditions.

- **Main Objective:** To solve relevant problems efficiently by analyzing underlying variables.
- **Academic Framework:**
  - **Step 1:** Establish mathematical/logical assumptions.
  - **Step 2:** Formulate relationships among constants.
  - **Step 3:** Derive target conditions.

---

#### Step-by-Step Analytical Example
Suppose we analyze a standard case under this model:
1. Define the system boundaries and load variables.
2. Formulate equations matching the classical limits.
3. Solve for unknown parameters.

> **Encouragement Tip:** To master this topic, try breaking the problem down into its raw elements. If you are solving a specific math problem, draw a sketch of the coordinates first!

#### Curated Study Suggestion
For deeper review, check official curriculum materials and check out practice problems to solidify your analytical logic.`;
        }

        qaOutput.innerHTML = renderMarkdown(finalAnswerText);
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1000);
    });
  }

  if (btnCopyQA) {
    btnCopyQA.addEventListener('click', () => {
      copyToClipboard(qaOutput.innerText);
    });
  }


  // ================= 2. PROGRAMMING CONCEPT EXPLAINER =================
  const btnExplain = document.getElementById('btn-explain');
  const explainerOutput = document.getElementById('explainer-output');
  const btnCopyExplainer = document.getElementById('btn-copy-explainer');

  if (btnExplain) {
    btnExplain.addEventListener('click', () => {
      const lang = document.getElementById('explainer-lang').value;
      const concept = document.getElementById('explainer-concept').value.trim();

      if (!concept) {
        alert("Please input a programming concept!");
        return;
      }

      showLoading(explainerOutput);
      setTimeout(() => {
        // Look up concept
        const langData = window.EduGenieData.programmingConcepts[lang] || {};
        let matched = null;
        
        // Match base keywords
        if (concept.toLowerCase().includes('decorator') && window.EduGenieData.programmingConcepts.python) {
          matched = window.EduGenieData.programmingConcepts.python;
        } else if (concept.toLowerCase().includes('promise') && window.EduGenieData.programmingConcepts.javascript) {
          matched = window.EduGenieData.programmingConcepts.javascript;
        } else if (concept.toLowerCase().includes('pointer') && window.EduGenieData.programmingConcepts.cpp) {
          matched = window.EduGenieData.programmingConcepts.cpp;
        } else if (concept.toLowerCase().includes('search') && window.EduGenieData.programmingConcepts.dsa) {
          matched = window.EduGenieData.programmingConcepts.dsa;
        }

        let outputHtml = '';
        if (matched) {
          outputHtml = `
            <h2>${matched.title}</h2>
            <div class="analogy-box">
              <strong>Analogy:</strong> ${matched.analogy}
            </div>
            <p><strong>Explanation:</strong> ${matched.explanation}</p>
            <h4 style="margin-top: 20px;">Code Example:</h4>
            <pre><code>${escapeHtml(matched.code)}</code></pre>
          `;
        } else {
          // Dynamic Generator
          outputHtml = `
            <h2>${concept} (in ${lang.toUpperCase()})</h2>
            <div class="analogy-box">
              <strong>Analogy:</strong> Think of it like a smart router. It takes incoming items, decides which path is correct based on rules, and forwards it instantly to speed up delivery.
            </div>
            <p><strong>Explanation:</strong> In ${lang.toUpperCase()}, **${concept}** represents a mechanism to optimize operations, bind configurations, or manage objects. It abstracts basic implementation tasks into reusable syntax wrappers.</p>
            <h4 style="margin-top: 20px;">Implementation Blueprint:</h4>
            <pre><code>// Standard syntax block representing ${concept}
function initializeModule(config) {
    if (!config) {
        throw new Error("Module configurations are required!");
    }
    console.log("Initializing ${concept} environment...");
    // Core implementation logic goes here
    return {
        status: "active",
        timestamp: Date.now()
    };
}

const instance = initializeModule({ debug: true });
console.log("Setup status:", instance.status);</code></pre>
          `;
        }

        explainerOutput.innerHTML = outputHtml;
      }, 1000);
    });
  }

  if (btnCopyExplainer) {
    btnCopyExplainer.addEventListener('click', () => {
      copyToClipboard(explainerOutput.innerText);
    });
  }


  // ================= 3. STEP-BY-STEP PROBLEM SOLVER =================
  const btnSolve = document.getElementById('btn-solve');
  const solverOutput = document.getElementById('solver-output');
  const btnCopySolver = document.getElementById('btn-copy-solver');

  if (btnSolve) {
    btnSolve.addEventListener('click', () => {
      const problem = document.getElementById('solver-problem').value.trim();
      const lang = document.getElementById('solver-lang').value;

      if (!problem) {
        alert("Please describe a problem to solve!");
        return;
      }

      showLoading(solverOutput);
      setTimeout(() => {
        let matched = null;
        if (problem.toLowerCase().includes('two sum')) {
          matched = window.EduGenieData.codingProblems.twosum;
        } else if (problem.toLowerCase().includes('reverse') && problem.toLowerCase().includes('linked')) {
          matched = window.EduGenieData.codingProblems.reverse_linked_list;
        }

        let outputHtml = '';
        if (matched) {
          const matchedCode = matched.code[lang] || matched.code['python'];
          outputHtml = `
            <h2>${matched.title}</h2>
            <p style="margin-bottom: 20px;"><em>${matched.problem}</em></p>
            
            <h3>Step-by-Step Logic</h3>
            <div style="margin-bottom: 20px;">${renderMarkdown(matched.logic)}</div>
            
            <h3>Complexity Analysis</h3>
            <ul style="margin-left: 20px; margin-bottom: 20px;">
              <li><strong>Time Complexity:</strong> ${matched.complexity.time}</li>
              <li><strong>Space Complexity:</strong> ${matched.complexity.space}</li>
            </ul>
            
            <h3>Final Source Code (${lang.toUpperCase()})</h3>
            <pre><code>${escapeHtml(matchedCode)}</code></pre>
          `;
        } else {
          // Dynamic Problem Solver Fallback
          outputHtml = `
            <h2>Solution for: ${problem}</h2>
            <p style="margin-bottom: 20px;"><em>AI solver breakdown for the custom request.</em></p>
            
            <h3>Step-by-Step Logic</h3>
            <p>1. **Establish base variables**: Create tracking pointers or tracking variables to save active states.<br>
            2. **Traverse the dataset**: Set up loops to check inputs step-by-step, validating constraints.<br>
            3. **Optimize with helper caches**: Use hash structures or stacks to retrieve indexes in O(1) time.</p>
            
            <h3 style="margin-top: 20px;">Complexity Analysis</h3>
            <ul style="margin-left: 20px; margin-bottom: 20px;">
              <li><strong>Time Complexity:</strong> O(N) - We iterate through inputs of size N exactly once.</li>
              <li><strong>Space Complexity:</strong> O(N) - For storing elements inside auxiliary memory structures.</li>
            </ul>
            
            <h3>Sample Implementation Code (${lang.toUpperCase()})</h3>
            <pre><code>def solve_custom_problem(dataset, constraints):
    # Setup track variables
    results = []
    lookup = set()
    
    for item in dataset:
        if item in constraints:
            results.append(item)
            lookup.add(item)
            
    return results</code></pre>
          `;
        }

        solverOutput.innerHTML = outputHtml;
      }, 1200);
    });
  }

  if (btnCopySolver) {
    btnCopySolver.addEventListener('click', () => {
      copyToClipboard(solverOutput.innerText);
    });
  }


  // ================= 4. STUDY MATERIAL SUMMARIZER =================
  const btnSummarize = document.getElementById('btn-summarize');
  const summarizerOutput = document.getElementById('summarizer-output');
  const btnCopySummarizer = document.getElementById('btn-copy-summarizer');

  if (btnSummarize) {
    btnSummarize.addEventListener('click', () => {
      const text = document.getElementById('summarizer-text').value.trim();
      const type = document.querySelector('input[name="summary-type"]:checked').value;

      if (!text) {
        alert("Please paste some text study materials first!");
        return;
      }

      showLoading(summarizerOutput);
      setTimeout(() => {
        let contentHtml = '';
        if (type === 'key_takeaways') {
          contentHtml = `
            <h3><i data-lucide="key" style="vertical-align: middle; margin-right: 8px;"></i> Key Takeaways</h3>
            <ul style="margin-left: 20px; display: flex; flex-direction: column; gap: 12px; margin-top: 16px;">
              <li><strong>Core Concept Extraction:</strong> The provided material focuses on the primary constraints of system architecture and the rules governing scalable developments.</li>
              <li><strong>Critical Operations:</strong> Optimizations require minimizing redundant database roundtrips and utilizing memory cache structures (like Redis or local scopes).</li>
              <li><strong>Major Bottlenecks:</strong> CPU cycles spent on unindexed lookups create structural latency.</li>
            </ul>
          `;
        } else {
          contentHtml = `
            <h3><i data-lucide="check-square" style="vertical-align: middle; margin-right: 8px;"></i> Highlights & Summary Points</h3>
            <ul style="margin-left: 20px; display: flex; flex-direction: column; gap: 12px; margin-top: 16px;">
              <li><strong>Concept Definition:</strong> The text highlights that modern applications rely on modular coupling.</li>
              <li><strong>Efficiency Formulas:</strong> Time optimization fits logarithmic bounds when algorithms divide query segments by half on each iteration.</li>
              <li><strong>Pragmatic Implementation:</strong> Keep data structures clean to allow painless upgrades.</li>
            </ul>
          `;
        }

        summarizerOutput.innerHTML = contentHtml;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1000);
    });
  }

  if (btnCopySummarizer) {
    btnCopySummarizer.addEventListener('click', () => {
      copyToClipboard(summarizerOutput.innerText);
    });
  }


  // ================= 5. ACADEMIC DOCUMENT GENERATOR =================
  const docgenType = document.getElementById('docgen-type');
  const docgenFields = document.getElementById('docgen-fields-container');
  const btnGenerateDoc = document.getElementById('btn-generate-doc');
  const docgenOutput = document.getElementById('docgen-output');
  const btnCopyDoc = document.getElementById('btn-copy-doc');
  const btnDownloadDoc = document.getElementById('btn-download-doc');

  let activeDocMarkdown = '';

  if (docgenType) {
    docgenType.addEventListener('change', renderDocgenFields);
  }

  function renderDocgenFields() {
    const type = docgenType.value;
    const fields = window.EduGenieData.generators[type].fields;
    
    let html = '';
    fields.forEach(field => {
      const fieldId = `field-${field.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
      html += `
        <div class="form-group">
          <label for="${fieldId}">${field}</label>
          <input type="text" id="${fieldId}" class="form-control" placeholder="Enter ${field} value..." />
        </div>
      `;
    });
    
    docgenFields.innerHTML = html;
  }

  if (btnGenerateDoc) {
    btnGenerateDoc.addEventListener('click', () => {
      const type = docgenType.value;
      const fields = window.EduGenieData.generators[type].fields;
      
      const inputs = {};
      let validationOk = true;
      
      fields.forEach(field => {
        const fieldId = `field-${field.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
        const val = document.getElementById(fieldId).value.trim();
        if (!val) {
          alert(`Please fill in: ${field}`);
          validationOk = false;
        }
        inputs[field.replace(/\s+/g, '')] = val;
      });

      if (!validationOk) return;

      showLoading(docgenOutput);
      setTimeout(() => {
        const mdTemplate = window.EduGenieData.generators[type].template(inputs);
        activeDocMarkdown = mdTemplate;
        docgenOutput.innerHTML = renderMarkdown(mdTemplate);
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1000);
    });
  }

  if (btnCopyDoc) {
    btnCopyDoc.addEventListener('click', () => {
      if (!activeDocMarkdown) {
        alert("Generate a document first!");
        return;
      }
      copyToClipboard(activeDocMarkdown);
    });
  }

  if (btnDownloadDoc) {
    btnDownloadDoc.addEventListener('click', () => {
      if (!activeDocMarkdown) {
        alert("Generate a document first!");
        return;
      }
      const element = document.createElement('a');
      const file = new Blob([activeDocMarkdown], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `${docgenType.value}_draft.md`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    });
  }


  // ================= 6. INTERVIEW PREPARATION CENTER =================
  const btnGenInterview = document.getElementById('btn-gen-interview');
  const interviewOutput = document.getElementById('interview-output');

  if (btnGenInterview) {
    btnGenInterview.addEventListener('click', () => {
      const domain = document.getElementById('interview-domain').value;
      showLoading(interviewOutput);

      setTimeout(() => {
        const questions = window.EduGenieData.interviewQuestions[domain] || [];
        
        if (questions.length === 0) {
          interviewOutput.innerHTML = `<p>No questions found for this domain.</p>`;
          return;
        }

        let html = '<div class="interview-cards">';
        questions.forEach((item, index) => {
          html += `
            <div class="qna-card" id="qna-card-${index}">
              <div class="qna-question" onclick="toggleQnAAccordion(${index})">
                <span>Q${index+1}: ${item.q}</span>
                <i data-lucide="chevron-down" class="qna-arrow"></i>
              </div>
              <div class="qna-answer">
                ${item.a}
              </div>
            </div>
          `;
        });
        html += '</div>';

        interviewOutput.innerHTML = html;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1000);
    });
  }

  window.toggleQnAAccordion = function(index) {
    const card = document.getElementById(`qna-card-${index}`);
    if (card) {
      card.classList.toggle('open');
    }
  };


  // ================= 7. PERSONALIZED STUDY PLANNER =================
  const btnCreatePlan = document.getElementById('btn-create-plan');
  const plannerOutput = document.getElementById('planner-output');
  const btnCopyPlanner = document.getElementById('btn-copy-planner');

  let activePlanText = '';

  if (btnCreatePlan) {
    btnCreatePlan.addEventListener('click', () => {
      const goal = document.getElementById('planner-goal').value.trim();
      const examDateVal = document.getElementById('planner-date').value;
      const hours = document.getElementById('planner-hours').value;
      const level = document.getElementById('planner-level').value;

      if (!goal) {
        alert("Please enter your learning goal!");
        return;
      }

      // Calculate time gap
      let totalDays = 7;
      if (examDateVal) {
        const today = new Date();
        const examDate = new Date(examDateVal);
        const diffTime = Math.abs(examDate - today);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays > 0) totalDays = diffDays;
      }

      showLoading(plannerOutput);

      setTimeout(() => {
        // Reset progress map in state
        state.plannerProgress = {};
        
        let planHtml = `
          <h3>Study Plan: ${goal}</h3>
          <p style="margin-bottom: 20px;">Timeline targeting exam in **${totalDays} Days** (Bandwidth: ${hours}h/day, Level: ${level.toUpperCase()})</p>
          <div class="planner-timeline">
        `;

        activePlanText = `STUDY PLAN FOR: ${goal}\nDuration: ${totalDays} days (${hours} hrs/day)\n\n`;

        // Generate day cards dynamically
        const milestones = [
          "Understand foundations and terminology",
          "Read reference tutorials and outline key formulas",
          "Practice beginner difficulty problems and check solutions",
          "Deep dive into complex theoretical concepts",
          "Midpoint revision and mini diagnostic quizzes",
          "Solve past exam sheets and code edge cases",
          "Complete full-length simulated mock exam",
          "Review weak spots and finalize cheat sheets"
        ];

        const stepsCount = Math.min(totalDays, 8);
        for (let i = 1; i <= stepsCount; i++) {
          const activeMilestone = milestones[i - 1] || "Review course components and past mistakes";
          const dayId = `day-${i}`;
          state.plannerProgress[dayId] = false;
          
          planHtml += `
            <div class="timeline-day" id="timeline-card-${dayId}">
              <div class="timeline-day-left">
                <div class="checkbox-custom" onclick="toggleTimelineCheck('${dayId}')"></div>
                <div class="timeline-details">
                  <h4>Checkpoint ${i}: ${activeMilestone}</h4>
                  <span>Estimated Focus: ${hours} Hours</span>
                </div>
              </div>
              <div>
                <span class="profile-role">Day ${i}</span>
              </div>
            </div>
          `;
          activePlanText += `[ ] Day ${i}: Checkpoint ${i} - ${activeMilestone} (${hours} Hours)\n`;
        }

        planHtml += `</div>`;
        plannerOutput.innerHTML = planHtml;

        localStorage.setItem('edugenie-planner-progress', JSON.stringify(state.plannerProgress));
        updateDashboardStats();
      }, 1200);
    });
  }

  window.toggleTimelineCheck = function(dayId) {
    const card = document.getElementById(`timeline-card-${dayId}`);
    if (card) {
      const isCompleted = card.classList.contains('completed');
      if (isCompleted) {
        card.classList.remove('completed');
        state.plannerProgress[dayId] = false;
      } else {
        card.classList.add('completed');
        state.plannerProgress[dayId] = true;
      }
      localStorage.setItem('edugenie-planner-progress', JSON.stringify(state.plannerProgress));
      updateDashboardStats();
    }
  };

  if (btnCopyPlanner) {
    btnCopyPlanner.addEventListener('click', () => {
      if (!activePlanText) {
        alert("Create a study plan first!");
        return;
      }
      copyToClipboard(activePlanText);
    });
  }


  // ================= 8. CODE DEBUGGER =================
  const btnDebug = document.getElementById('btn-debug');
  const debuggerOutput = document.getElementById('debugger-output');
  const btnCopyDebug = document.getElementById('btn-copy-debug');

  let activeFixedCode = '';

  if (btnDebug) {
    btnDebug.addEventListener('click', () => {
      const lang = document.getElementById('debugger-lang').value;
      const code = document.getElementById('debugger-code').value.trim();
      const errMsg = document.getElementById('debugger-error').value.trim();

      if (!code) {
        alert("Please paste your buggy code first!");
        return;
      }

      showLoading(debuggerOutput);
      incrementStat('debugs');

      setTimeout(() => {
        // Look up templates
        let matched = window.EduGenieData.debuggerBugs[lang];
        let hasMatched = false;

        if (lang === 'python' && code.includes('calculate_average') && code.includes('len(nums)')) {
          hasMatched = true;
        } else if (lang === 'javascript' && code.includes('setTimeout') && code.includes('var i')) {
          matched = window.EduGenieData.debuggerBugs.javascript;
          hasMatched = true;
        }

        let outputHtml = '';
        if (hasMatched && matched) {
          activeFixedCode = matched.fix;
          outputHtml = `
            <h3>Bug Found & Corrected</h3>
            <p>${matched.explanation}</p>
            
            <div class="debugger-diff">
              <div class="diff-panel broken">
                <div class="diff-header"><i data-lucide="x-circle"></i> Original Buggy Code</div>
                <pre><code>${escapeHtml(matched.broken)}</code></pre>
              </div>
              <div class="diff-panel fixed">
                <div class="diff-header"><i data-lucide="check-circle-2"></i> Corrected Output</div>
                <pre><code>${escapeHtml(matched.fix)}</code></pre>
              </div>
            </div>
          `;
        } else {
          // Dynamic arbitrary debugger generator
          const fixedMock = `// Corrected version\n` + code.replace(/var\s+/g, 'let ')
                                                            .replace(/calculate_average\((.*?)\)/g, 'calculate_average($1)\n    if not $1: return 0');
          activeFixedCode = fixedMock;
          
          outputHtml = `
            <h3>Analyzed Code Errors</h3>
            <p><strong>Bug details:</strong> Found possible variable leaks, structural boundary faults, or missing null checks. We updated scope variables and inserted defensive guards to handle empty inputs.</p>
            
            <div class="debugger-diff">
              <div class="diff-panel broken">
                <div class="diff-header"><i data-lucide="x-circle"></i> Buggy Input</div>
                <pre><code>${escapeHtml(code)}</code></pre>
              </div>
              <div class="diff-panel fixed">
                <div class="diff-header"><i data-lucide="check-circle-2"></i> Genie Recommendations</div>
                <pre><code>${escapeHtml(fixedMock)}</code></pre>
              </div>
            </div>
          `;
        }

        debuggerOutput.innerHTML = outputHtml;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1200);
    });
  }

  if (btnCopyDebug) {
    btnCopyDebug.addEventListener('click', () => {
      if (!activeFixedCode) {
        alert("Debug your code first!");
        return;
      }
      copyToClipboard(activeFixedCode);
    });
  }


  // ================= 9. SOCRATIC TUTOR INTERACTIVE CHAT =================
  const tutorChatHistory = document.getElementById('tutor-chat-history');
  const tutorChatInput = document.getElementById('tutor-chat-input');
  const btnTutorSend = document.getElementById('btn-tutor-send');

  if (btnTutorSend) {
    btnTutorSend.addEventListener('click', handleTutorMessage);
  }
  if (tutorChatInput) {
    tutorChatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        handleTutorMessage();
      }
    });
  }

  function initSocraticChat() {
    tutorChatHistory.innerHTML = '';
    const greetings = window.EduGenieData.socraticTutor.greetings;
    const greet = greetings[Math.floor(Math.random() * greetings.length)];
    
    appendChatBubble('bot', greet);
    state.currentSocraticIndex = 0;
    state.socraticKeyword = 'default';
  }

  function handleTutorMessage() {
    const text = tutorChatInput.value.trim();
    if (!text) return;

    // Append user bubble
    appendChatBubble('user', text);
    tutorChatInput.value = '';

    // Scroll to bottom
    tutorChatHistory.scrollTop = tutorChatHistory.scrollHeight;

    // Show typing state
    const typingId = showTypingIndicator();
    tutorChatHistory.scrollTop = tutorChatHistory.scrollHeight;

    setTimeout(() => {
      removeTypingIndicator(typingId);
      
      // Check if it's the first query, look for domain keyword
      if (state.currentSocraticIndex === 0) {
        const textLower = text.toLowerCase();
        if (textLower.includes('recursion') || textLower.includes('recursive')) {
          state.socraticKeyword = 'recursion';
        } else if (textLower.includes('pointer') || textLower.includes('address')) {
          state.socraticKeyword = 'pointer';
        } else {
          state.socraticKeyword = 'default';
        }
      }

      const prompts = window.EduGenieData.socraticTutor.prompts.find(p => p.keyword === state.socraticKeyword);
      const questionList = prompts ? prompts.questions : window.EduGenieData.socraticTutor.prompts.find(p => p.keyword === 'default').questions;

      let answer = '';
      if (state.currentSocraticIndex < questionList.length) {
        answer = questionList[state.currentSocraticIndex];
        state.currentSocraticIndex++;
      } else {
        // Chat limit reached, encourage them and reset index
        answer = "Fantastic progress! You've analyzed the problem thoroughly. Let's practice with another programming concept or code problem. What would you like to investigate next?";
        state.currentSocraticIndex = 0;
        state.socraticKeyword = 'default';
      }

      appendChatBubble('bot', answer);
      tutorChatHistory.scrollTop = tutorChatHistory.scrollHeight;
    }, 1200);
  }

  function appendChatBubble(sender, text) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerText = text;
    tutorChatHistory.appendChild(bubble);
  }

  function showTypingIndicator() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot';
    bubble.id = 'typing-indicator-bubble';
    bubble.innerHTML = `
      <div class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    tutorChatHistory.appendChild(bubble);
    return bubble.id;
  }

  function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
      indicator.remove();
    }
  }


  // ================= UTILITY FUNCTIONS =================

  function showLoading(element) {
    element.innerHTML = `
      <div class="empty-state">
        <div class="typing-indicator" style="gap: 8px;">
          <span class="typing-dot" style="width: 12px; height: 12px; background: var(--accent-primary);"></span>
          <span class="typing-dot" style="width: 12px; height: 12px; background: var(--accent-secondary);"></span>
          <span class="typing-dot" style="width: 12px; height: 12px; background: var(--accent-cyan);"></span>
        </div>
        <p style="margin-top: 10px;">Genie is thinking...</p>
      </div>
    `;
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      alert("Successfully copied to clipboard!");
    }).catch(err => {
      console.error("Copy failed: ", err);
    });
  }

  function escapeHtml(string) {
    return String(string).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderMarkdown(md) {
    // Simple regex markdown renderer for bold, italic, code, headers, and bullet points
    let html = md;
    
    // Headers
    html = html.replace(/^### (.*$)/gim, '<h4 style="margin-top: 16px; margin-bottom: 8px;">$1</h4>');
    html = html.replace(/^#### (.*$)/gim, '<h5 style="color: var(--accent-cyan); margin-top: 12px;">$1</h5>');
    html = html.replace(/^## (.*$)/gim, '<h3 style="margin-top: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;">$1</h3>');
    html = html.replace(/^# (.*$)/gim, '<h2>$1</h2>');
    
    // Horizontal Rule
    html = html.replace(/^---$/gim, '<hr style="border: none; border-top: 1px solid var(--border-color); margin: 20px 0;">');

    // Bold & Italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    
    // Blockquote
    html = html.replace(/^> (.*$)/gim, '<blockquote style="border-left: 4px solid var(--accent-cyan); padding-left: 16px; margin: 12px 0; color: var(--text-muted); font-style: italic;">$1</blockquote>');
    
    // Unordered lists
    html = html.replace(/^\s*-\s+(.*$)/gim, '<li style="margin-left: 20px; margin-bottom: 6px;">$1</li>');
    
    // Code blocks & inline code
    html = html.replace(/`([^`]+)`/g, '<code style="background: rgba(0,0,0,0.2); padding: 2px 6px; border-radius: 4px; color: var(--accent-cyan);">$1</code>');
    
    // LaTeX Inline Math
    html = html.replace(/\\\((.*?)\\\)/g, '<code style="background:transparent; color:var(--accent-secondary); font-style:italic;">$1</code>');
    html = html.replace(/\$\$(.*?)\$\$/g, '<div style="text-align: center; margin: 12px 0; font-size: 1.1rem; color: var(--accent-secondary);"><em>$1</em></div>');
    
    return html;
  }
});
