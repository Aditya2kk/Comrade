/* Comrade student workspace logic */

(function () {
  'use strict';

  const STORAGE_KEY = 'comrade_os_v2_state';

  /* ========================================================================
     1. CURRICULUM & DOMAIN DATA
     ======================================================================== */
  const TRACK_CATALOG = {
    'Full-Stack Development': {
      baseHours: 240,
      roleTitle: 'Full-Stack Web Engineer',
      salaryBands: ['₹4 – ₹6 LPA', '₹6 – ₹10 LPA', '₹9 – ₹15 LPA', '₹12 – ₹20 LPA'],
      stages: [
        {
          id: 'fs-m1',
          name: 'Month 1: HTML, CSS & Modern JavaScript',
          topics: ['Semantic HTML & Accessibility', 'Flexbox & CSS Grid Mastery', 'ES6+, Closures & Promises', 'DOM Events & Fetch API']
        },
        {
          id: 'fs-m2',
          name: 'Month 2: React & API Integration',
          topics: ['React Components & Props', 'Hooks (useState, useEffect, Custom)', 'Routing & State Architecture', 'REST API Integration & Auth Flows']
        },
        {
          id: 'fs-m3',
          name: 'Month 3: Backend, Databases & Deployment',
          topics: ['Node.js & Express REST APIs', 'MongoDB / PostgreSQL Schema Design', 'JWT Auth & Middleware Security', 'CI/CD Cloud Deployment & Capstone']
        }
      ],
      sampleTasks: {
        recovery: [
          { title: 'Revise JavaScript Promises with 2 short examples', duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
        ],
        balanced: [
          { title: 'Practice JavaScript Promises & Async/Await patterns', duration: '45m', minutes: 45, tag: 'Concept', difficulty: 'Medium' },
          { title: 'Build live Fetch API GitHub profile widget', duration: '60m', minutes: 60, tag: 'Project', difficulty: 'Medium' },
          { title: 'Review CSS Grid responsive layout breakpoints', duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
        ],
        accelerated: [
          { title: 'Implement custom Promise.all polyfill from scratch', duration: '50m', minutes: 50, tag: 'DSA', difficulty: 'Hard' },
          { title: 'Build full CRUD React dashboard with API error handling', duration: '90m', minutes: 90, tag: 'Project', difficulty: 'Hard' },
          { title: 'Refactor state management using custom hooks', duration: '45m', minutes: 45, tag: 'Practice', difficulty: 'Medium' },
          { title: 'Review Express JWT authentication flow notes', duration: '30m', minutes: 30, tag: 'Revision', difficulty: 'Easy' }
        ]
      }
    },
    'DSA & Problem Solving': {
      baseHours: 210,
      roleTitle: 'Software Engineer (DSA Strong)',
      salaryBands: ['₹5 – ₹8 LPA', '₹8 – ₹14 LPA', '₹12 – ₹22 LPA', '₹18 – ₹30 LPA'],
      stages: [
        {
          id: 'dsa-m1',
          name: 'Month 1: Arrays, Strings & Two Pointers',
          topics: ['Time & Space Complexity Analysis', 'Prefix Sums & Hashing', 'Sliding Window Patterns', 'Two Pointers & Sorting']
        },
        {
          id: 'dsa-m2',
          name: 'Month 2: Linked Lists, Stacks & Binary Search',
          topics: ['Fast & Slow Pointer Patterns', 'Monotonic Stack & Queue', 'Binary Search on Answer', 'Recursion & Backtracking']
        },
        {
          id: 'dsa-m3',
          name: 'Month 3: Trees, Graphs & Dynamic Programming',
          topics: ['Binary Trees & BST Traversals', 'BFS, DFS & Shortest Paths', '1D & 2D DP Memoization', 'Timed Mock Coding Rounds']
        }
      ],
      sampleTasks: {
        recovery: [
          { title: 'Solve 1 Easy Sliding Window problem + write dry-run notes', duration: '30m', minutes: 30, tag: 'DSA', difficulty: 'Easy' }
        ],
        balanced: [
          { title: 'Solve 2 Medium Sliding Window DSA problems', duration: '50m', minutes: 50, tag: 'DSA', difficulty: 'Medium' },
          { title: 'Watch HashMap collision & frequency map lecture', duration: '35m', minutes: 35, tag: 'Concept', difficulty: 'Easy' },
          { title: 'Revise Two Pointer edge cases from yesterday', duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
        ],
        accelerated: [
          { title: 'Solve 3 LeetCode Medium/Hard Graph BFS problems', duration: '90m', minutes: 90, tag: 'DSA', difficulty: 'Hard' },
          { title: 'Timed 45-min OA Coding Simulation (2 unseen Qs)', duration: '45m', minutes: 45, tag: 'Practice', difficulty: 'Hard' },
          { title: 'Optimize space complexity on DP tabulation patterns', duration: '45m', minutes: 45, tag: 'Concept', difficulty: 'Medium' },
          { title: 'Re-solve 2 previously skipped problems without hints', duration: '35m', minutes: 35, tag: 'Revision', difficulty: 'Medium' }
        ]
      }
    },
    'Machine Learning': {
      baseHours: 270,
      roleTitle: 'ML & Applied AI Engineer',
      salaryBands: ['₹5 – ₹8 LPA', '₹8 – ₹14 LPA', '₹12 – ₹20 LPA', '₹16 – ₹28 LPA'],
      stages: [
        {
          id: 'ml-m1',
          name: 'Month 1: Python, NumPy & Data Wrangling',
          topics: ['Vectorized NumPy Operations', 'Pandas Cleaning & Feature Eng', 'EDA with Matplotlib & Seaborn', 'Linear Algebra & Probability Basics']
        },
        {
          id: 'ml-m2',
          name: 'Month 2: Classical Machine Learning',
          topics: ['Linear & Logistic Regression', 'Decision Trees & Random Forests', 'Cross-Validation & Regularization', 'End-to-End Scikit-Learn Pipeline']
        },
        {
          id: 'ml-m3',
          name: 'Month 3: Deep Learning, PyTorch & Deployment',
          topics: ['Neural Networks & Backprop', 'CNNs & Transfer Learning', 'LLM Prompting & RAG Basics', 'FastAPI Model Inference Deployment']
        }
      ],
      sampleTasks: {
        recovery: [
          { title: 'Clean 1 Kaggle CSV dataset using Pandas groupby', duration: '30m', minutes: 30, tag: 'Practice', difficulty: 'Easy' }
        ],
        balanced: [
          { title: 'Implement Logistic Regression pipeline in Scikit-Learn', duration: '50m', minutes: 50, tag: 'Practice', difficulty: 'Medium' },
          { title: 'Study Precision, Recall & ROC-AUC trade-offs', duration: '35m', minutes: 35, tag: 'Concept', difficulty: 'Medium' },
          { title: 'Revise NumPy broadcasting rules & matrix shapes', duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
        ],
        accelerated: [
          { title: 'Train & tune XGBoost classifier with Optuna', duration: '80m', minutes: 80, tag: 'Project', difficulty: 'Hard' },
          { title: 'Build FastAPI endpoint serving live ML predictions', duration: '65m', minutes: 65, tag: 'Project', difficulty: 'Hard' },
          { title: 'Derive gradient descent updates for L2 regularization', duration: '40m', minutes: 40, tag: 'Concept', difficulty: 'Medium' },
          { title: 'Review overfitting mitigation techniques', duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
        ]
      }
    },
    'Placement Preparation': {
      baseHours: 180,
      roleTitle: 'Campus Placement Ready SDE',
      salaryBands: ['₹4 – ₹7 LPA', '₹7 – ₹12 LPA', '₹10 – ₹16 LPA', '₹14 – ₹22 LPA'],
      stages: [
        {
          id: 'pl-m1',
          name: 'Month 1: Core CS & Quantitative Aptitude',
          topics: ['OOPs Design & Polymorphism', 'DBMS Normalization & ACID', 'OS Processes, Threads & Deadlocks', 'Speed Math & Logical Aptitude']
        },
        {
          id: 'pl-m2',
          name: 'Month 2: Coding Sheet & SQL Mastery',
          topics: ['Top 50 Placement DSA Problems', 'Complex SQL Joins & Window Funcs', 'Computer Networks (HTTP/TCP/DNS)', 'System Design Basics for Freshers']
        },
        {
          id: 'pl-m3',
          name: 'Month 3: Resume Projects & Mock Interviews',
          topics: ['Project Architecture Deep-Dive', 'STAR Behavioral HR Answers', 'Timed Aptitude & Coding Mocks', 'Live Technical Interview Drills']
        }
      ],
      sampleTasks: {
        recovery: [
          { title: 'Revise 10 DBMS ACID & Indexing interview flashcards', duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
        ],
        balanced: [
          { title: 'Solve 2 array & string placement coding problems', duration: '45m', minutes: 45, tag: 'DSA', difficulty: 'Medium' },
          { title: 'Practice 5 SQL JOIN & GROUP BY interview queries', duration: '40m', minutes: 40, tag: 'Practice', difficulty: 'Medium' },
          { title: 'Revise OS Deadlock prevention conditions', duration: '25m', minutes: 25, tag: 'Concept', difficulty: 'Easy' }
        ],
        accelerated: [
          { title: 'Complete full 60-min timed placement coding test', duration: '60m', minutes: 60, tag: 'DSA', difficulty: 'Hard' },
          { title: 'Write architectural deep-dive pitch for 2 resume projects', duration: '55m', minutes: 55, tag: 'Project', difficulty: 'Medium' },
          { title: 'Practice 15 Quantitative Aptitude speed problems', duration: '40m', minutes: 40, tag: 'Practice', difficulty: 'Medium' },
          { title: 'Record 10-min mock HR & OOPs interview answers', duration: '30m', minutes: 30, tag: 'Revision', difficulty: 'Hard' }
        ]
      }
    }
  };

  /* ========================================================================
     2. INITIAL STATE & PERSISTENCE
     ======================================================================== */
  function createDefaultState() {
    return {
      user: {
        user_id: 'usr_adi_01',
        name: 'Aditya',
        initials: 'AD',
        email: 'aditya@student.dev',
        phone: '+91 98765 43210',
        callLanguage: 'English',
        callLanguageCustom: '',
        niche: 'Web Dev Learner',
        plan: 'Pro'
      },
      goal: {
        track: 'Full-Stack Development',
        skillLevel: 'Beginner',
        dailyHours: 2.0,
        deadlineMonths: 3,
        strategy: 'Realistic Timeline',
        roadmapId: 'rm_fs_3m'
      },
      adaptiveMode: 'balanced',
      mood: 'Focused',
      missedDays: 0,
      activeView: 'view-home',
      activeFilter: 'all',
      stats: {
        streak: 4,
        completedCount: 11,
        skippedCount: 1,
        hoursStudied: 11.5,
        weeklyHours: [2.2, 2.5, 1.8, 2.0, 1.5, 1.5, 0]
      },
      tasks: [
        {
          id: 'task-1',
          title: 'Practice JavaScript Promises & Async/Await patterns',
          duration: '45m',
          minutes: 45,
          tag: 'Concept',
          difficulty: 'Medium',
          status: 'completed',
          skipReason: ''
        },
        {
          id: 'task-2',
          title: 'Build live Fetch API GitHub profile widget',
          duration: '60m',
          minutes: 60,
          tag: 'Project',
          difficulty: 'Medium',
          status: 'pending',
          skipReason: ''
        },
        {
          id: 'task-3',
          title: 'Review CSS Grid responsive layout breakpoints',
          duration: '25m',
          minutes: 25,
          tag: 'Revision',
          difficulty: 'Easy',
          status: 'pending',
          skipReason: ''
        }
      ],
      completedTopics: {
        'fs-m1::0': true,
        'fs-m1::1': true,
        'fs-m1::2': true
      },
      partner: {
        name: 'Rahul Kapoor',
        relation: 'Parent',
        phone: '+91 98111 22334',
        contact: 'rahul.mentor@example.com',
        parentCallOptIn: true,
        thresholdDays: 5,
        channels: { email: true, whatsapp: true, weekly: true }
      },
      adaptationLogs: [
        { text: 'Generated 3-Month Full-Stack roadmap tailored to Beginner skill level (2.0h/day).', time: '2 days ago' },
        { text: 'Kept Balanced mode (3 daily tasks) after 4 consecutive active days.', time: 'Today, 09:00' }
      ],
      behaviorLogs: [
        { text: 'Discipline score healthy at 92%. Monitoring daily check-in signals.', time: 'Today, 09:05', level: 'info' },
        { text: 'Mood logged as Focused — optimal pacing confirmed.', time: 'Today, 09:12', level: 'info' }
      ],
      callLogs: [
        {
          call_time: 'Nov 28, 08:30 PM',
          target: 'Student (+91 98765 43210)',
          call_reason: 'Missed 2 consecutive days',
          conversation_summary: 'Student reported college lab overload; agreed to lighten Friday to 1 focused revision task.',
          action_taken: 'Answered · Reduced to Recovery'
        },
        {
          call_time: 'Nov 23, 07:15 PM',
          target: 'Student (+91 98765 43210)',
          call_reason: 'Repeated skips on Async JS',
          conversation_summary: 'Diagnosed confusion on Promises; broke topic into 20-min bite-sized practice blocks.',
          action_taken: 'Answered · Guided Warmup Added'
        }
      ],
      partnerLogs: [
        { text: 'Weekly Progress Digest sent to Rahul Kapoor (Streak: 4 days, 92% discipline).', time: 'Nov 30, 08:00 PM' }
      ],
      readBroadcastIds: [],
      customCourses: {}
    };
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = createDefaultState();
        return {
          ...def,
          ...parsed,
          user: { ...def.user, ...(parsed.user || {}) },
          goal: { ...def.goal, ...(parsed.goal || {}) },
          stats: { ...def.stats, ...(parsed.stats || {}) },
          partner: {
            ...def.partner,
            ...(parsed.partner || {}),
            channels: { ...def.partner.channels, ...((parsed.partner && parsed.partner.channels) || {}) }
          }
        };
      }
    } catch (e) {
      console.warn('Could not load saved state:', e);
    }
    return createDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save state:', e);
    }
  }

  /* ========================================================================
     3. RUNTIME HELPERS (Toasts, Time, Calculations)
     ======================================================================== */
  function escapeHtml(str) {
    if (str == null) return '';
    return String(str).replace(/[&<>'"]/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    }[c]));
  }

  function nowStamp() {
    return new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  }

  function fullStamp() {
    return new Date().toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  }

  function getInitials(name) {
    const parts = (name || 'U').trim().split(/\s+/);
    return parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  }

  function getDisciplineScore() {
    const total = state.stats.completedCount + state.stats.skippedCount;
    const base = total > 0 ? Math.round((state.stats.completedCount / total) * 100) : 88;
    const inactivityPenalty = state.missedDays * 9;
    return Math.max(15, Math.min(100, base - inactivityPenalty));
  }

  function getBurnoutRisk() {
    const disc = getDisciplineScore();
    let risk = 100 - disc;
    if (state.mood === 'Tired') risk += 15;
    if (state.mood === 'Overwhelmed') risk += 28;
    if (state.missedDays >= 2) risk += state.missedDays * 6;
    return Math.max(8, Math.min(96, Math.round(risk)));
  }

  function showToast(title, message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast-item ${type}`;
    el.innerHTML = `<div class="toast-title">${escapeHtml(title)}</div><div>${escapeHtml(message)}</div>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(14px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 4200);
  }

  /* 4. Feasibility & Future Self calculations */
  function evaluateFeasibility(trackName, skillLevel, dailyHours, deadlineMonths) {
    const track = TRACK_CATALOG[trackName] || TRACK_CATALOG['Full-Stack Development'];
    const skillFactor = skillLevel === 'Beginner' ? 1.0 : skillLevel === 'Intermediate' ? 0.72 : 0.48;
    const requiredHours = Math.round(track.baseHours * skillFactor);
    const availableDays = Math.round(deadlineMonths * 30 * 0.85); // realistic ~85% adherence
    const capacityHours = Math.round(availableDays * dailyHours);
    const neededDaily = Math.round((requiredHours / Math.max(1, availableDays)) * 10) / 10;

    const ratio = capacityHours / Math.max(1, requiredHours);
    const score = Math.max(22, Math.min(98, Math.round(ratio * 88)));

    let verdict = 'Realistic & Sustainable';
    let tone = 'healthy';
    let analysis = `Your ${dailyHours}h/day commitment gives you ~${capacityHours} deep hours over ${deadlineMonths} month(s), comfortably covering the ~${requiredHours} hours needed for ${trackName}.`;

    if (ratio < 0.72) {
      verdict = 'Unrealistic — High Burnout Risk';
      tone = 'danger';
      analysis = `Reaching ${trackName} proficiency from ${skillLevel} level requires ~${requiredHours} hours, but ${dailyHours}h/day for ${deadlineMonths} month(s) only yields ~${capacityHours} hours. You'd need ${neededDaily}h/day — most learners quit within 10 days at this mismatch.`;
    } else if (ratio < 0.96) {
      verdict = 'Tight — Needs Strict Consistency';
      tone = 'warn';
      analysis = `You need ~${requiredHours} hours and your schedule produces ~${capacityHours} hours (${neededDaily}h/day ideal). Achievable only with zero multi-day gaps or a slight scope adjustment.`;
    }

    const realisticMonths = Math.max(deadlineMonths, Math.ceil(requiredHours / Math.max(1, dailyHours * 25.5)));
    const accelHours = Math.min(6, Math.max(dailyHours + 1, Math.ceil(neededDaily * 2) / 2));

    const strategies = [
      {
        id: 'realistic',
        title: `Realistic Timeline (${realisticMonths} Months @ ${dailyHours}h/day)`,
        desc: 'Keeps your current daily schedule sustainable with built-in revision buffers.',
        recommended: ratio < 0.96,
        apply: { deadlineMonths: realisticMonths, dailyHours, adaptiveMode: 'balanced', strategy: 'Realistic Timeline' }
      },
      {
        id: 'accelerated',
        title: `Accelerated Plan (${deadlineMonths} Months @ ${accelHours.toFixed(1)}h/day)`,
        desc: 'Holds your strict deadline by upgrading daily workload & switching to Accelerated mode.',
        recommended: false,
        apply: { deadlineMonths, dailyHours: accelHours, adaptiveMode: 'accelerated', strategy: 'Accelerated Plan' }
      },
      {
        id: 'reduced',
        title: `Reduced Scope / MVP Track (${deadlineMonths} Months @ ${dailyHours}h/day)`,
        desc: 'Focuses strictly on the top 65% highest-ROI interview & project fundamentals.',
        recommended: ratio >= 0.96,
        apply: { deadlineMonths, dailyHours, adaptiveMode: 'balanced', strategy: 'Reduced Scope (MVP)' }
      }
    ];

    return { requiredHours, capacityHours, neededDaily, score, verdict, tone, analysis, strategies };
  }

  /* ========================================================================
     5. NAVIGATION & VIEW ROUTING
     ======================================================================== */
  const VIEW_TITLES = {
    'view-home': 'Home',
    'view-today': 'Today',
    'view-roadmap': 'Roadmap',
    'view-feasibility': 'Feasibility',
    'view-behavior': 'Behaviour',
    'view-voice': 'Calls & Accountability',
    'view-future': 'Future self',
    'view-analytics': 'Progress',
    'view-plans': 'Plans',
    'view-about': 'About Comrade',
    'view-contact': 'Contact & Support'
  };

  const WORKSPACE_VIEWS = new Set([
    'view-today', 'view-roadmap', 'view-feasibility', 'view-behavior',
    'view-voice', 'view-future', 'view-analytics'
  ]);

  function switchView(viewId) {
    if (viewId === 'view-partner') viewId = 'view-voice';
    if (!VIEW_TITLES[viewId]) viewId = 'view-home';
    state.activeView = viewId;

    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-view') === viewId);
    });

    // Highlight Workspace dropdown trigger whenever any workspace module is open
    const wsTrigger = document.getElementById('btn-workspace-dropdown');
    if (wsTrigger) {
      wsTrigger.classList.toggle('active', WORKSPACE_VIEWS.has(viewId));
    }
    document.getElementById('workspace-dropdown')?.classList.remove('open');
    wsTrigger?.setAttribute('aria-expanded', 'false');

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === viewId);
    });

    const titleEl = document.getElementById('current-view-title');
    if (titleEl) titleEl.textContent = VIEW_TITLES[viewId];

    // Close mobile sidebar if open
    closeMobileSidebar();
    saveState();

    // Refresh view-specific canvases
    if (viewId === 'view-feasibility') renderFeasibilityView();
    if (viewId === 'view-future') renderFutureSelfView();
    if (viewId === 'view-analytics') renderAnalyticsView();
  }

  function closeMobileSidebar() {
    document.getElementById('app-sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('open');
  }

  /* 6. Focus timer */
  let timerSeconds = 25 * 60;
  let timerInterval = null;

  function formatTimer(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function updateTimerDisplay() {
    const disp = document.getElementById('timer-display');
    const dot = document.getElementById('timer-status-dot');
    const btn = document.getElementById('btn-timer-toggle');
    if (disp) disp.textContent = formatTimer(timerSeconds);
    if (dot) dot.classList.toggle('running', Boolean(timerInterval));
    if (btn) btn.textContent = timerInterval ? 'Pause' : 'Start';
  }

  function startFocusTimer(minutes) {
    if (typeof minutes === 'number' && minutes > 0) {
      stopFocusTimer();
      timerSeconds = minutes * 60;
    }
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerDisplay();
      } else {
        stopFocusTimer();
        state.stats.hoursStudied = Math.round((state.stats.hoursStudied + 0.4) * 10) / 10;
        saveState();
        renderAll();
        showToast('Focus Session Complete!', 'Great deep work! Logged study time to your progress tracker.', 'success');
      }
    }, 1000);
    updateTimerDisplay();
  }

  function stopFocusTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    updateTimerDisplay();
  }

  /* ========================================================================
     7. RENDERERS FOR ALL MODULES
     ======================================================================== */
  function renderAll() {
    renderSidebar();
    renderTodayView();
    renderRoadmapView();
    renderFeasibilityView();
    renderBehaviorView();
    renderVoiceSettings();
    renderVoiceCallLogs();
    renderFutureSelfView();
    renderAnalyticsView();
    renderPlansView();
    renderBroadcasts();
  }

  /* ---- ADMIN BROADCASTS → STUDENT NOTIFICATIONS & HOME BANNER ---- */
  const BROADCAST_STORAGE_KEY = 'comrade_broadcasts_v1';
  let showAllNotifs = false;

  function getMatchingBroadcasts() {
    let all = [];
    try {
      const raw = localStorage.getItem(BROADCAST_STORAGE_KEY);
      all = raw ? JSON.parse(raw) : [];
    } catch (_) {
      all = [];
    }
    if (!Array.isArray(all)) return [];
    return all.filter(b => {
      if (b.audience === 'At-Risk Students') return state.missedDays >= 2;
      if (b.audience === 'Pro Subscribers') return state.user.plan === 'Pro';
      return true; // All Learners
    });
  }

  function renderBroadcasts() {
    const items = getMatchingBroadcasts();
    const readSet = new Set(Array.isArray(state.readBroadcastIds) ? state.readBroadcastIds : []);
    const unreadCount = items.filter(b => !readSet.has(b.id)).length;

    const badge = document.getElementById('notif-unread-badge');
    if (badge) {
      badge.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
      badge.style.display = unreadCount > 0 ? 'inline-flex' : 'none';
    }

    const notifList = document.getElementById('notif-list');
    const moreBtn = document.getElementById('btn-notif-more');
    const hiddenCount = Math.max(0, items.length - 6);

    if (notifList) {
      if (items.length === 0) {
        notifList.innerHTML = '<div class="notif-empty">No notifications yet.</div>';
      } else {
        const visibleItems = showAllNotifs ? items : items.slice(0, 6);
        notifList.innerHTML = visibleItems.map(b => {
          const isUnread = !readSet.has(b.id);
          return `
            <div class="notif-item ${isUnread ? 'unread' : ''}">
              <div class="notif-item-top">
                <strong>${escapeHtml(b.sender || 'Comrade Admin')}</strong>
                <span class="notif-item-time">${escapeHtml(b.time || '')}</span>
              </div>
              <p class="notif-item-msg">${escapeHtml(b.message)}</p>
              <span class="notif-item-aud">${escapeHtml(b.audience || 'All Learners')}${isUnread ? ' · New' : ''}</span>
            </div>
          `;
        }).join('');
      }
    }

    if (moreBtn) {
      if (hiddenCount > 0) {
        moreBtn.disabled = false;
        moreBtn.textContent = showAllNotifs ? 'Show less' : `More (${hiddenCount} older)`;
      } else {
        moreBtn.disabled = true;
        moreBtn.textContent = 'More';
      }
    }
  }

  function markAllBroadcastsRead() {
    const items = getMatchingBroadcasts();
    const existing = new Set(Array.isArray(state.readBroadcastIds) ? state.readBroadcastIds : []);
    items.forEach(b => existing.add(b.id));
    state.readBroadcastIds = Array.from(existing);
    saveState();
    renderBroadcasts();
  }

  function renderSidebar() {
    const disc = getDisciplineScore();
    const pendingCount = state.tasks.filter(t => t.status === 'pending').length;

    document.getElementById('sidebar-goal-title').textContent = state.goal.track;
    document.getElementById('sidebar-goal-meta').textContent =
      `${state.goal.skillLevel} · ${state.goal.deadlineMonths} Mo · ${Number(state.goal.dailyHours).toFixed(1)}h/day`;

    document.getElementById('nav-pending-badge').textContent = pendingCount;
    const adaptMap = { recovery: 'Recovery', balanced: 'Balanced', accelerated: 'Accel' };
    document.getElementById('nav-adaptive-tag').textContent = adaptMap[state.adaptiveMode] || 'Balanced';

    const behDot = document.getElementById('nav-behavior-dot');
    behDot.className = 'nav-status-dot ' + (state.missedDays >= 3 ? 'danger' : state.missedDays >= 1 ? 'warn' : 'healthy');

    document.getElementById('sidebar-streak-val').textContent = `${state.stats.streak} Days`;
    document.getElementById('sidebar-discipline-val').textContent = `${disc}%`;
    document.getElementById('sidebar-target-val').textContent = `${Number(state.goal.dailyHours).toFixed(1)}h / day`;

    document.getElementById('user-initials').textContent = state.user.initials;
    document.getElementById('user-full-name').textContent = state.user.name;
    document.getElementById('user-niche-label').textContent = state.user.niche;

    const planPill = document.getElementById('sidebar-plan-pill');
    planPill.textContent = state.user.plan === 'Pro' ? 'PRO' : 'FREE';
    planPill.classList.toggle('free', state.user.plan !== 'Pro');

    // Sync Home Hub quick KPIs
    const ht = document.getElementById('home-track-val');
    const hd = document.getElementById('home-discipline-val');
    const hs = document.getElementById('home-streak-val');
    const hp = document.getElementById('home-pending-val');
    if (ht) ht.textContent = state.goal.track;
    if (hd) hd.textContent = `${disc}%`;
    if (hs) hs.textContent = `${state.stats.streak} Days`;
    if (hp) hp.textContent = `${pendingCount} Task${pendingCount === 1 ? '' : 's'}`;
  }

  /* ---- VIEW 1: Today's Focus ---- */
  function renderTodayView() {
    const total = state.tasks.length;
    const completed = state.tasks.filter(t => t.status === 'completed').length;
    const skipped = state.tasks.filter(t => t.status === 'skipped').length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Greeting
    const hour = new Date().getHours();
    const greet = hour < 5 ? 'Up late' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    const greetEl = document.getElementById('today-greeting');
    if (greetEl) greetEl.textContent = `${greet}, ${state.user.name}`;

    // Mentor note
    const banner = document.getElementById('mentor-banner-box');
    const pacingBadge = document.getElementById('mentor-pacing-badge');
    const adaptChip = document.getElementById('mentor-adaptive-chip');
    const adviceEl = document.getElementById('mentor-advice-message');

    const modeLabels = { recovery: 'Recovery load', balanced: 'Balanced load', accelerated: 'Stretch load' };
    adaptChip.textContent = modeLabels[state.adaptiveMode] || 'Balanced load';

    banner.classList.remove('warning', 'danger');
    pacingBadge.classList.remove('healthy', 'warn', 'danger');

    const remaining = total - completed;
    if (state.missedDays >= 5) {
      banner.classList.add('danger');
      pacingBadge.classList.add('danger');
      pacingBadge.textContent = `${state.partner.name} has been told`;
      adviceEl.textContent = `Five quiet days, ${state.user.name}. I've let ${state.partner.name} know, and cut today down to one easy task. Do just that one.`;
    } else if (state.missedDays >= 2) {
      banner.classList.add('warning');
      pacingBadge.classList.add('warn');
      pacingBadge.textContent = `${state.missedDays} days missed`;
      adviceEl.textContent = `It's been ${state.missedDays} days. One short task today resets the count — or take a quick call and we'll work out what's in the way.`;
    } else if (completed === total && total > 0) {
      pacingBadge.classList.add('healthy');
      pacingBadge.textContent = 'Done for today';
      adviceEl.textContent = `That's everything for today. ${state.stats.streak} days in a row now — go rest, you've earned it.`;
    } else if (state.mood === 'Overwhelmed' || state.mood === 'Tired') {
      banner.classList.add('warning');
      pacingBadge.classList.add('warn');
      pacingBadge.textContent = state.mood === 'Tired' ? 'Running low' : 'Feeling stretched';
      adviceEl.textContent = `You said you're ${state.mood === 'Tired' ? 'tired' : 'stressed'}. A smaller day still counts — I can drop you to a single task if you'd like.`;
    } else if (skipped > 0) {
      banner.classList.add('warning');
      pacingBadge.classList.add('warn');
      pacingBadge.textContent = 'Plan adjusted';
      adviceEl.textContent = `You skipped ${skipped === 1 ? 'one task' : skipped + ' tasks'} today. That's fine — I've noted why, and tomorrow will account for it.`;
    } else if (completed > 0) {
      pacingBadge.classList.add('healthy');
      pacingBadge.textContent = 'On track';
      adviceEl.textContent = `Good start. ${remaining === 1 ? 'One task' : remaining + ' tasks'} left to reach today's ${Number(state.goal.dailyHours).toFixed(1)} hours.`;
    } else {
      pacingBadge.classList.add('healthy');
      pacingBadge.textContent = 'On track';
      adviceEl.textContent = `${total === 1 ? 'One task' : total + ' tasks'} today, about ${Number(state.goal.dailyHours).toFixed(1)} hours. Start with the shortest one — momentum does the rest.`;
    }

    // Mood buttons
    document.getElementById('active-mood-label').textContent = state.mood;
    document.querySelectorAll('.mood-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-mood') === state.mood);
    });

    // Weekly Consistency Heatmap
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const todayIdx = 3; // Thu as active focus slot for clean 7-day spread
    const grid = document.getElementById('consistency-days-grid');
    document.getElementById('weekly-consistency-sub').textContent =
      state.missedDays > 0 ? `${state.missedDays} missed day(s) simulated` : `${state.stats.streak}-day active streak`;

    grid.innerHTML = days.map((d, i) => {
      let cls = 'future';
      let icon = '·';
      if (i < todayIdx) {
        if (state.missedDays > 0 && i >= todayIdx - Math.min(todayIdx, state.missedDays)) {
          cls = 'missed';
          icon = '✕';
        } else {
          cls = 'completed';
          icon = '✓';
        }
      } else if (i === todayIdx) {
        cls = 'today';
        icon = (completed === total && total > 0) ? '✓' : `${completed}/${total}`;
      }
      return `
        <div class="day-box ${cls}">
          <span class="day-name">${d}</span>
          <div class="day-status-indicator">${icon}</div>
        </div>
      `;
    }).join('');

    // Task Completion Header & Bar
    document.getElementById('task-completion-fraction').textContent = `${completed} of ${total} finished`;
    document.getElementById('daily-progress-fill').style.width = `${pct}%`;

    // Task Feed
    const feed = document.getElementById('task-list-feed');
    const filtered = state.tasks.filter(t => {
      if (state.activeFilter === 'all') return true;
      return t.status === state.activeFilter;
    });

    if (filtered.length === 0) {
      feed.innerHTML = `<div style="text-align:center;padding:24px;color:var(--ink-3);font-size:0.84rem;">Nothing in this filter. Hit <strong>Regenerate</strong> or add a task below.</div>`;
      return;
    }

    feed.innerHTML = '';
    filtered.forEach(task => {
      const row = document.createElement('div');
      row.className = `task-row ${task.status}`;
      const isDone = task.status === 'completed';

      row.innerHTML = `
        <div class="task-row-left">
          <button class="task-checkbox" aria-label="Toggle task complete">${isDone ? '✓' : ''}</button>
          <div class="task-row-info">
            <span class="task-label">${escapeHtml(task.title)}</span>
            <span class="tag-badge">${escapeHtml(task.tag)}</span>
            <span class="diff-badge ${escapeHtml(task.difficulty)}">${escapeHtml(task.difficulty)}</span>
            <span class="duration-badge">${escapeHtml(task.duration)}</span>
            ${task.status === 'skipped' && task.skipReason ? `<span class="skip-reason-tag">Skipped: ${escapeHtml(task.skipReason)}</span>` : ''}
          </div>
        </div>
        <div class="task-row-actions">
          ${!isDone ? `<button class="btn-task-action focus" title="Start Focus Timer for this task">Focus</button>` : ''}
          ${task.status !== 'skipped' ? `<button class="btn-task-action skip" title="Mark Skipped">Skip</button>` : ''}
          <button class="btn-task-action delete" title="Delete Task">✕</button>
        </div>
      `;

      row.querySelector('.task-checkbox').addEventListener('click', () => toggleTask(task.id));
      const focusBtn = row.querySelector('.btn-task-action.focus');
      if (focusBtn) {
        focusBtn.addEventListener('click', () => {
          startFocusTimer(task.minutes || 25);
          showToast('Focus Timer Started', `Deep focus locked for "${task.title}" (${task.duration}).`, 'info');
        });
      }
      const skipBtn = row.querySelector('.btn-task-action.skip');
      if (skipBtn) {
        skipBtn.addEventListener('click', () => openSkipReasonModal(task.id));
      }
      row.querySelector('.btn-task-action.delete').addEventListener('click', () => deleteTask(task.id));

      feed.appendChild(row);
    });
  }

  function toggleTask(id) {
    const task = state.tasks.find(t => t.id === id);
    if (!task) return;

    const hrsDelta = Math.round(((task.minutes || 30) / 60) * 10) / 10;
    if (task.status === 'completed') {
      task.status = 'pending';
      state.stats.completedCount = Math.max(0, state.stats.completedCount - 1);
      state.stats.hoursStudied = Math.max(0, Math.round((state.stats.hoursStudied - hrsDelta) * 10) / 10);
      state.stats.weeklyHours[3] = Math.max(0, Math.round((state.stats.weeklyHours[3] - hrsDelta) * 10) / 10);
    } else {
      if (task.status === 'skipped') {
        state.stats.skippedCount = Math.max(0, state.stats.skippedCount - 1);
        task.skipReason = '';
      }
      task.status = 'completed';
      state.stats.completedCount++;
      state.stats.hoursStudied = Math.round((state.stats.hoursStudied + hrsDelta) * 10) / 10;
      state.stats.weeklyHours[3] = Math.round((state.stats.weeklyHours[3] + hrsDelta) * 10) / 10;
      if (state.missedDays > 0) {
        state.missedDays = 0;
        state.stats.streak = Math.max(1, state.stats.streak + 1);
        addBehaviorLog('Student completed a task — inactivity streak cleared!', 'info');
      }
      showToast('Task Completed', `+${hrsDelta}h logged. Discipline score updated to ${getDisciplineScore()}%.`, 'success');
    }

    saveState();
    renderAll();
  }

  let pendingSkipTaskId = null;
  function openSkipReasonModal(id) {
    pendingSkipTaskId = id;
    document.getElementById('skip-reason-modal')?.classList.add('active');
  }

  function confirmSkipTask(reason) {
    const task = state.tasks.find(t => t.id === pendingSkipTaskId);
    if (!task) return;
    if (task.status === 'completed') {
      state.stats.completedCount = Math.max(0, state.stats.completedCount - 1);
    }
    task.status = 'skipped';
    task.skipReason = reason;
    state.stats.skippedCount++;

    addBehaviorLog(`Task skipped ("${task.title}") — Reason: ${reason}.`, 'warn');

    if (reason.includes('burnout') || reason.includes('time')) {
      setAdaptiveMode('recovery', `Auto-switched to Recovery mode after task skip (${reason}).`);
    } else if (reason.includes('difficult')) {
      addAdaptationLog(`Queued simpler breakdown warmup for "${task.title}".`);
      showToast('Roadmap Adapted', 'AI logged topic difficulty and scheduled a gentler warmup.', 'warn');
    } else {
      showToast('Skip Logged', 'Behavior Engine updated. Try a 25-min Focus Timer to regain flow.', 'warn');
    }

    document.getElementById('skip-reason-modal')?.classList.remove('active');
    pendingSkipTaskId = null;
    saveState();
    renderAll();
  }

  function deleteTask(id) {
    state.tasks = state.tasks.filter(t => t.id !== id);
    saveState();
    renderAll();
  }

  function generateDailyTasksForMode(mode) {
    const track = TRACK_CATALOG[state.goal.track] || TRACK_CATALOG['Full-Stack Development'];
    const pool = track.sampleTasks[mode] || track.sampleTasks.balanced;
    state.tasks = pool.map((item, idx) => ({
      id: `task-${Date.now()}-${idx}`,
      ...item,
      status: 'pending',
      skipReason: ''
    }));
  }

  /* Roadmap view */
  function setAdaptiveMode(mode, logReason) {
    state.adaptiveMode = mode;
    if (mode === 'recovery') {
      // Trim pending tasks to 1 core task if more than 1 pending
      const pending = state.tasks.filter(t => t.status === 'pending');
      if (pending.length > 1) {
        const keepId = pending[0].id;
        state.tasks = state.tasks.filter(t => t.status !== 'pending' || t.id === keepId);
      } else if (pending.length === 0) {
        generateDailyTasksForMode('recovery');
      }
    } else if (mode === 'accelerated') {
      const hasHard = state.tasks.some(t => t.difficulty === 'Hard' && t.status === 'pending');
      if (!hasHard) {
        const track = TRACK_CATALOG[state.goal.track] || TRACK_CATALOG['Full-Stack Development'];
        const stretch = track.sampleTasks.accelerated[0];
        state.tasks.push({
          id: `task-stretch-${Date.now()}`,
          ...stretch,
          status: 'pending',
          skipReason: ''
        });
      }
    }

    addAdaptationLog(logReason || `Switched Adaptive Roadmap to ${mode.toUpperCase()} mode.`);
    saveState();
    renderAll();
  }

  function addAdaptationLog(text) {
    state.adaptationLogs.unshift({ text, time: `Today, ${nowStamp()}` });
    if (state.adaptationLogs.length > 8) state.adaptationLogs.pop();
  }

  function addBehaviorLog(text, level = 'info') {
    state.behaviorLogs.unshift({ text, time: `Today, ${nowStamp()}`, level });
    if (state.behaviorLogs.length > 10) state.behaviorLogs.pop();
  }

  function renderRoadmapView() {
    renderCoursesSwitcher();
    const track = TRACK_CATALOG[state.goal.track] || TRACK_CATALOG['Full-Stack Development'];
    document.getElementById('roadmap-track-label').textContent =
      `Track: ${state.goal.track} · ${state.goal.deadlineMonths}-Month ${state.goal.strategy} (${state.goal.skillLevel})`;

    // Mode buttons
    document.querySelectorAll('.mode-pill-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-mode') === state.adaptiveMode);
    });

    const diffBar = document.getElementById('adaptive-diff-bar');
    if (state.adaptiveMode === 'recovery') {
      diffBar.innerHTML = `<span><strong>Recovery load:</strong> Daily work reduced from 3 tasks to 1 core task so restarting stays light.</span><span class="badge-inline amber">Burnout guard</span>`;
    } else if (state.adaptiveMode === 'accelerated') {
      diffBar.innerHTML = `<span><strong>Stretch load:</strong> Added harder drills to stay ahead of your ${state.goal.deadlineMonths}-month target.</span><span class="badge-inline emerald">Accelerated</span>`;
    } else {
      diffBar.innerHTML = `<span><strong>Balanced load:</strong> Standard 3-task mix (concept, practice, revision) paced to ${Number(state.goal.dailyHours).toFixed(1)}h/day.</span><span class="badge-inline blue">Steady pace</span>`;
    }

    // Overall progress calculation
    let totalTopics = 0;
    let doneTopics = 0;
    track.stages.forEach(st => {
      st.topics.forEach((_, idx) => {
        totalTopics++;
        if (state.completedTopics[`${st.id}::${idx}`]) doneTopics++;
      });
    });
    const overallPct = totalTopics > 0 ? Math.round((doneTopics / totalTopics) * 100) : 0;
    document.getElementById('roadmap-progress-summary').textContent = `${doneTopics} of ${totalTopics} milestone topics mastered`;
    document.getElementById('roadmap-percent-label').textContent = `${overallPct}%`;
    document.getElementById('roadmap-progress-bar').style.width = `${overallPct}%`;

    // Render stages
    const feed = document.getElementById('roadmap-stages-feed');
    feed.innerHTML = '';

    let foundCurrent = false;
    track.stages.forEach(stage => {
      const stageDoneCount = stage.topics.filter((_, i) => state.completedTopics[`${stage.id}::${i}`]).length;
      const isCompleted = stageDoneCount === stage.topics.length;
      const isCurrent = !isCompleted && !foundCurrent;
      if (isCurrent) foundCurrent = true;

      const badgeText = isCompleted ? 'Mastered' : isCurrent ? 'Current Stage' : 'Upcoming';
      const badgeCls = isCompleted ? 'completed' : isCurrent ? 'current' : 'upcoming';

      const card = document.createElement('div');
      card.className = `stage-feed-item ${isCurrent ? 'active' : ''}`;
      card.innerHTML = `
        <div class="stage-header-line">
          <span class="stage-header-title">${escapeHtml(stage.name)}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="fraction-pill">${stageDoneCount}/${stage.topics.length} done</span>
            <span class="stage-badge-tag ${badgeCls}">${badgeText}</span>
          </div>
        </div>
        <div class="stage-topics-grid"></div>
      `;

      const topicsGrid = card.querySelector('.stage-topics-grid');
      stage.topics.forEach((topic, idx) => {
        const key = `${stage.id}::${idx}`;
        const done = Boolean(state.completedTopics[key]);
        const item = document.createElement('div');
        item.className = `topic-item-card ${done ? 'done' : ''}`;
        item.innerHTML = `
          <div class="topic-left">
            <span class="topic-check">${done ? '✓' : ''}</span>
            <span>${escapeHtml(topic)}</span>
          </div>
          <button class="btn-push-today" title="Add this topic to Today's Tasks">+ Today</button>
        `;

        item.querySelector('.topic-left').addEventListener('click', () => {
          state.completedTopics[key] = !done;
          saveState();
          renderRoadmapView();
          showToast(done ? 'Topic Unchecked' : 'Milestone Topic Mastered!', topic, done ? 'info' : 'success');
        });

        item.querySelector('.btn-push-today').addEventListener('click', () => {
          state.tasks.push({
            id: `task-rm-${Date.now()}`,
            title: `Study & practice: ${topic}`,
            duration: '45m',
            minutes: 45,
            tag: 'Concept',
            difficulty: state.adaptiveMode === 'accelerated' ? 'Hard' : 'Medium',
            status: 'pending',
            skipReason: ''
          });
          saveState();
          renderAll();
          showToast('Added to Today', `"${topic}" added to Today's Focus checklist.`, 'success');
        });

        topicsGrid.appendChild(item);
      });

      feed.appendChild(card);
    });

    // Adaptation Log Feed
    const logFeed = document.getElementById('adaptation-log-feed');
    logFeed.innerHTML = state.adaptationLogs.map(entry => `
      <div class="log-item">
        <span class="log-item-text">${escapeHtml(entry.text)}</span>
        <span class="log-item-time">${escapeHtml(entry.time)}</span>
      </div>
    `).join('');
  }

  /* Feasibility view */
  function syncFeasibilityInputsFromState() {
    document.getElementById('feas-track').value = state.goal.track;
    document.getElementById('feas-skill').value = state.goal.skillLevel;
    document.getElementById('feas-hours').value = state.goal.dailyHours;
    document.getElementById('feas-months').value = state.goal.deadlineMonths;
  }

  function renderFeasibilityView() {
    const track = document.getElementById('feas-track').value;
    const skill = document.getElementById('feas-skill').value;
    const hours = parseFloat(document.getElementById('feas-hours').value);
    const months = parseInt(document.getElementById('feas-months').value, 10);

    document.getElementById('feas-hours-readout').textContent = `${hours.toFixed(1)} hrs / day`;
    document.getElementById('feas-months-readout').textContent = `${months} Month${months > 1 ? 's' : ''}`;

    const res = evaluateFeasibility(track, skill, hours, months);

    document.getElementById('feas-verdict-title').textContent = res.verdict;
    document.getElementById('feas-score-num').textContent = `${res.score}%`;
    const ring = document.getElementById('feas-score-ring');
    ring.className = 'feas-score-ring ' + (res.tone === 'danger' ? 'danger' : res.tone === 'warn' ? 'warn' : '');

    document.getElementById('feas-analysis-copy').textContent = res.analysis;
    document.getElementById('feas-req-hours').textContent = `${res.requiredHours} hrs`;
    document.getElementById('feas-cap-hours').textContent = `${res.capacityHours} hrs`;
    document.getElementById('feas-needed-daily').textContent = `${res.neededDaily}h / day`;

    const cardsWrap = document.getElementById('feas-plan-cards');
    cardsWrap.innerHTML = '';
    res.strategies.forEach(strat => {
      const card = document.createElement('div');
      card.className = `feas-plan-card ${strat.recommended ? 'recommended' : ''}`;
      card.innerHTML = `
        <div class="feas-plan-info">
          <strong>${escapeHtml(strat.title)} ${strat.recommended ? '<span class="badge-inline emerald" style="margin-left:6px;">Recommended</span>' : ''}</strong>
          <p>${escapeHtml(strat.desc)}</p>
        </div>
        <button class="btn-primary-sm">Apply Plan</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        state.goal.track = track;
        state.goal.skillLevel = skill;
        state.goal.dailyHours = strat.apply.dailyHours;
        state.goal.deadlineMonths = strat.apply.deadlineMonths;
        state.goal.strategy = strat.apply.strategy;
        state.adaptiveMode = strat.apply.adaptiveMode;
        generateDailyTasksForMode(state.adaptiveMode);
        addAdaptationLog(`Feasibility Engine applied "${strat.apply.strategy}" for ${track} (${strat.apply.deadlineMonths} mo @ ${strat.apply.dailyHours}h/day).`);
        saveState();
        syncFeasibilityInputsFromState();
        renderAll();
        showToast('Goal Strategy Applied', `Roadmap & daily tasks regenerated for ${track}.`, 'success');
      });
      cardsWrap.appendChild(card);
    });
  }

  /* Behaviour view */
  function renderBehaviorView() {
    const risk = getBurnoutRisk();
    const missed = state.missedDays;

    document.getElementById('beh-missed-days').textContent = `${missed} Day${missed === 1 ? '' : 's'}`;
    document.getElementById('beh-missed-sub').textContent =
      missed === 0 ? 'No inactivity gap detected' : `Escalation rule for Day ${missed} active`;

    const riskEl = document.getElementById('beh-risk-level');
    const riskLabel = risk >= 65 ? 'Critical' : risk >= 40 ? 'Elevated' : 'Low';
    riskEl.textContent = `${riskLabel} (${risk}%)`;
    riskEl.style.color = risk >= 65 ? 'var(--rose)' : risk >= 40 ? 'var(--amber)' : 'var(--emerald)';

    document.getElementById('beh-mood-signal').textContent = state.mood;

    const tierEl = document.getElementById('beh-active-tier');
    if (missed >= 5) {
      tierEl.textContent = 'Tier 4 · Partner Alert';
      tierEl.style.color = 'var(--rose)';
    } else if (missed >= 3) {
      tierEl.textContent = 'Tier 3 · Warn + Adapt';
      tierEl.style.color = 'var(--rose)';
    } else if (missed >= 2) {
      tierEl.textContent = 'Tier 2 · AI Voice Call';
      tierEl.style.color = 'var(--amber)';
    } else if (missed >= 1) {
      tierEl.textContent = 'Tier 1 · Reminder';
      tierEl.style.color = 'var(--amber)';
    } else {
      tierEl.textContent = 'Tier 0 · Monitor';
      tierEl.style.color = 'var(--blue-primary)';
    }

    // Simulator Buttons Active State
    document.querySelectorAll('.sim-day-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-missed'), 10) === missed);
    });

    // Ladder Highlighting
    document.querySelectorAll('.ladder-step').forEach(step => {
      const tierDay = parseInt(step.getAttribute('data-tier'), 10);
      const statusSpan = step.querySelector('.ladder-status');
      step.classList.remove('triggered', 'critical');

      if (missed >= tierDay) {
        step.classList.add(tierDay >= 3 ? 'critical' : 'triggered');
        statusSpan.textContent = missed === tierDay ? 'ACTIVE NOW' : 'Triggered';
      } else {
        statusSpan.textContent = 'Standby';
      }
    });

    // Behavior Log Feed
    const logFeed = document.getElementById('behavior-log-feed');
    logFeed.innerHTML = state.behaviorLogs.map(entry => `
      <div class="log-item">
        <span class="log-item-text">${escapeHtml(entry.text)}</span>
        <span class="log-item-time">${escapeHtml(entry.time)}</span>
      </div>
    `).join('');
  }

  function simulateMissedDays(days) {
    state.missedDays = days;
    if (days === 0) {
      addBehaviorLog('Inactivity cleared — back to Tier 0 Healthy Monitoring.', 'info');
      showToast('Back on Track', 'Behavior Engine reset to Active Streak (Day 0).', 'success');
    } else if (days === 1) {
      addBehaviorLog('Day 1 missed — sent study notification to student.', 'warn');
      showToast('Day 1 Notification Sent', `Reminder sent to ${state.user.name}: complete 1 quick 25m task today to protect your ${state.stats.streak}-day streak.`, 'warn');
    } else if (days === 2) {
      const activeLang = getActiveCallLanguage();
      const studentPhone = state.user.phone || '+91 98765 43210';
      addBehaviorLog(`Day 2 missed — automatic AI phone call queued in ${activeLang} to ${studentPhone} (auto-reschedules if missed).`, 'warn');
      showToast(
        'Day 2 Automatic AI Call Triggered',
        `Comrade calls ${studentPhone} in ${activeLang}. If not picked up, it auto-reschedules — and reminds your parent only if you opted in.`,
        'warn'
      );
    } else if (days === 3) {
      addBehaviorLog('Day 3 missed — warning issued and plan switched to Recovery.', 'danger');
      setAdaptiveMode('recovery', 'Behaviour engine (Day 3 missed) lowered workload to 1 recovery task.');
      showToast('Day 3 warning & lighter plan', 'Daily work trimmed from 3 tasks to 1 easy task so restarting feels manageable.', 'danger');
    } else if (days >= 5) {
      addBehaviorLog(`Day 5 missed — notified ${state.partner.name} (${state.partner.relation}).`, 'danger');
      state.partnerLogs.unshift({
        text: `Escalation sent to ${state.partner.name} (${state.partner.contact}): "${state.user.name} has been quiet for 5 days."`,
        time: `Today, ${nowStamp()}`
      });
      showToast('Day 5 partner alert sent', `Message dispatched to ${state.partner.name} at ${state.partner.contact}.`, 'danger');
    }
    saveState();
    renderAll();
  }

  /* Calls & accountability view */
  const LANGUAGE_CATALOG = [
    { name: 'Spanish', native: 'Español', tags: 'espanol castilian latin' },
    { name: 'Spanglish', native: 'Spanish + English', tags: 'bilingual spanish' },
    { name: 'Kannada', native: 'ಕನ್ನಡ', tags: 'karnataka south indian' },
    { name: 'Punjabi', native: 'ਪੰਜਾਬੀ', tags: 'punjab gurmukhi' },
    { name: 'Malayalam', native: 'മലയാളം', tags: 'kerala south indian' },
    { name: 'Odia', native: 'ଓଡ଼ିଆ', tags: 'oriya odisha' },
    { name: 'Urdu', native: 'اردو', tags: 'hindustani' },
    { name: 'Assamese', native: 'অসমীয়া', tags: 'assam northeast' },
    { name: 'Konkani', native: 'कोंकणी', tags: 'goa' },
    { name: 'Sanskrit', native: 'संस्कृतम्', tags: 'classical indian' },
    { name: 'Nepali', native: 'नेपाली', tags: 'gorkhali' },
    { name: 'Bhojpuri', native: 'भोजपुरी', tags: 'bihar up' },
    { name: 'Maithili', native: 'मैथिली', tags: 'bihar' },
    { name: 'Rajasthani', native: 'राजस्थानी', tags: 'marwari' },
    { name: 'Haryanvi', native: 'हरियाणवी', tags: 'haryana' },
    { name: 'Sindhi', native: 'سنڌي / सिन्धी', tags: 'indian' },
    { name: 'Kashmiri', native: 'کٲشُر / कॉशुर', tags: 'kashmir' },
    { name: 'Dogri', native: 'डोगरी', tags: 'jammu' },
    { name: 'Manipuri', native: 'মৈতৈলোন্', tags: 'meitei manipur' },
    { name: 'Tulu', native: 'ತುಳು', tags: 'karnataka mangalore' },
    { name: 'French', native: 'Français', tags: 'francais europe' },
    { name: 'German', native: 'Deutsch', tags: 'deutschland' },
    { name: 'Japanese', native: '日本語', tags: 'nihongo japan' },
    { name: 'Korean', native: '한국어', tags: 'hangul korea' },
    { name: 'Mandarin Chinese', native: '中文 (普通话)', tags: 'china chinese' },
    { name: 'Cantonese', native: '粵語', tags: 'chinese hong kong' },
    { name: 'Arabic', native: 'العربية', tags: 'middle east' },
    { name: 'Russian', native: 'Русский', tags: 'russia' },
    { name: 'Portuguese', native: 'Português', tags: 'brazil portugal' },
    { name: 'Italian', native: 'Italiano', tags: 'italy' },
    { name: 'Dutch', native: 'Nederlands', tags: 'netherlands' },
    { name: 'Turkish', native: 'Türkçe', tags: 'turkey' },
    { name: 'Indonesian', native: 'Bahasa Indonesia', tags: 'indonesia' },
    { name: 'Malay', native: 'Bahasa Melayu', tags: 'malaysia' },
    { name: 'Thai', native: 'ไทย', tags: 'thailand' },
    { name: 'Vietnamese', native: 'Tiếng Việt', tags: 'vietnam' },
    { name: 'Filipino / Tagalog', native: 'Tagalog', tags: 'philippines' },
    { name: 'Polish', native: 'Polski', tags: 'poland' },
    { name: 'Swedish', native: 'Svenska', tags: 'sweden' },
    { name: 'Norwegian', native: 'Norsk', tags: 'norway' },
    { name: 'Danish', native: 'Dansk', tags: 'denmark' },
    { name: 'Finnish', native: 'Suomi', tags: 'finland' },
    { name: 'Greek', native: 'Ελληνικά', tags: 'greece' },
    { name: 'Hebrew', native: 'עברית', tags: 'israel' },
    { name: 'Persian / Farsi', native: 'فارسی', tags: 'iran farsi' },
    { name: 'Swahili', native: 'Kiswahili', tags: 'africa' },
    { name: 'Ukrainian', native: 'Українська', tags: 'ukraine' },
    { name: 'Czech', native: 'Čeština', tags: 'czechia' },
    { name: 'Romanian', native: 'Română', tags: 'romania' },
    { name: 'Hungarian', native: 'Magyar', tags: 'hungary' },
    { name: 'Sinhala', native: 'සිංහල', tags: 'sri lanka' },
    { name: 'Burmese', native: 'မြန်မာဘာသာ', tags: 'myanmar' },
    { name: 'Pashto', native: 'پښتو', tags: 'afghanistan' },
    { name: 'Catalan', native: 'Català', tags: 'spain' },
    { name: 'Esperanto', native: 'Esperanto', tags: 'international' },
    { name: 'English', native: 'English', tags: 'global' },
    { name: 'Hindi', native: 'हिन्दी', tags: 'india' },
    { name: 'Hinglish', native: 'Hindi + English', tags: 'india' },
    { name: 'Marathi', native: 'मराठी', tags: 'maharashtra' },
    { name: 'Tamil', native: 'தமிழ்', tags: 'tamil nadu' },
    { name: 'Telugu', native: 'తెలుగు', tags: 'andhra telangana' },
    { name: 'Bengali', native: 'বাংলা', tags: 'bangla west bengal' },
    { name: 'Gujarati', native: 'ગુજરાતી', tags: 'gujarat' }
  ];

  function highlightMatch(text, query) {
    if (!query) return escapeHtml(text);
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return escapeHtml(text);
    return (
      escapeHtml(text.slice(0, idx)) +
      '<mark>' + escapeHtml(text.slice(idx, idx + query.length)) + '</mark>' +
      escapeHtml(text.slice(idx + query.length))
    );
  }

  function attachLanguageAutocomplete(inputId, menuId) {
    const input = document.getElementById(inputId);
    const menu = document.getElementById(menuId);
    if (!input || !menu) return;

    let activeIndex = -1;
    let currentItems = [];

    function closeMenu() {
      menu.classList.remove('open');
      menu.innerHTML = '';
      activeIndex = -1;
      currentItems = [];
    }

    function pickValue(val) {
      input.value = val;
      closeMenu();
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function renderSuggestions() {
      const q = input.value.trim();
      const ql = q.toLowerCase();

      let matches;
      if (!ql) {
        matches = LANGUAGE_CATALOG.slice(0, 8);
      } else {
        const starts = [];
        const contains = [];
        LANGUAGE_CATALOG.forEach(item => {
          const nameL = item.name.toLowerCase();
          const nativeL = item.native.toLowerCase();
          const tagsL = item.tags.toLowerCase();
          if (nameL.startsWith(ql) || nativeL.startsWith(ql)) {
            starts.push(item);
          } else if (nameL.includes(ql) || nativeL.includes(ql) || tagsL.includes(ql)) {
            contains.push(item);
          }
        });
        matches = starts.concat(contains).slice(0, 8);
      }

      currentItems = matches.map(m => m.name);
      activeIndex = matches.length > 0 ? 0 : -1;

      if (matches.length === 0 && q) {
        currentItems = [q];
        activeIndex = 0;
        menu.innerHTML = `
          <button type="button" class="lang-suggest-item active" data-lang-val="${escapeHtml(q)}">
            <span class="lang-suggest-name">Use custom language: <strong>${escapeHtml(q)}</strong></span>
            <span class="lang-suggest-native">Custom</span>
          </button>
        `;
      } else {
        menu.innerHTML = matches.map((m, idx) => `
          <button type="button" class="lang-suggest-item ${idx === 0 ? 'active' : ''}" data-lang-val="${escapeHtml(m.name)}">
            <span class="lang-suggest-name">${highlightMatch(m.name, q)}</span>
            <span class="lang-suggest-native">${escapeHtml(m.native)}</span>
          </button>
        `).join('');
      }

      menu.querySelectorAll('.lang-suggest-item').forEach(btn => {
        btn.addEventListener('mousedown', (e) => {
          e.preventDefault();
          pickValue(btn.getAttribute('data-lang-val'));
        });
      });
      menu.classList.add('open');
    }

    input.addEventListener('input', renderSuggestions);
    input.addEventListener('focus', renderSuggestions);
    input.addEventListener('blur', () => {
      setTimeout(closeMenu, 140);
    });
    input.addEventListener('keydown', (e) => {
      if (!menu.classList.contains('open') || currentItems.length === 0) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % currentItems.length;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + currentItems.length) % currentItems.length;
      } else if (e.key === 'Enter' && activeIndex >= 0) {
        e.preventDefault();
        pickValue(currentItems[activeIndex]);
        return;
      } else if (e.key === 'Escape') {
        closeMenu();
        return;
      } else {
        return;
      }
      menu.querySelectorAll('.lang-suggest-item').forEach((el, idx) => {
        el.classList.toggle('active', idx === activeIndex);
      });
    });
  }

  function getActiveCallLanguage() {
    if (state.user.callLanguage === 'Other' && state.user.callLanguageCustom) {
      return state.user.callLanguageCustom;
    }
    return state.user.callLanguage || 'English';
  }

  function syncParentOptInUI(optIn) {
    const fieldsWrap = document.getElementById('voice-parent-fields-wrap');
    const pPhone = document.getElementById('voice-parent-phone');
    const optOutBtn = document.getElementById('btn-optout-parent-call');
    if (fieldsWrap) fieldsWrap.style.display = optIn ? 'block' : 'none';
    if (pPhone) pPhone.required = Boolean(optIn);
    if (optOutBtn) optOutBtn.style.display = optIn ? 'inline-flex' : 'none';
  }

  function renderVoiceSettings() {
    const studentPhone = state.user.phone || '+91 98765 43210';
    const parentPhone = state.partner.phone || '+91 98111 22334';
    const optIn = Boolean(state.partner.parentCallOptIn);
    const activeLang = getActiveCallLanguage();

    const sInput = document.getElementById('voice-student-phone');
    const langSel = document.getElementById('voice-call-language');
    const langOtherWrap = document.getElementById('voice-call-language-other-wrap');
    const langOtherInput = document.getElementById('voice-call-language-other');
    const pName = document.getElementById('voice-parent-name');
    const pRel = document.getElementById('voice-parent-relation');
    const pPhone = document.getElementById('voice-parent-phone');
    const pContact = document.getElementById('voice-parent-contact');
    const pOpt = document.getElementById('voice-parent-optin');
    const chWa = document.getElementById('voice-ch-whatsapp');
    const chEm = document.getElementById('voice-ch-email');
    const chWk = document.getElementById('voice-ch-weekly');

    if (sInput) sInput.value = studentPhone;
    if (langSel) langSel.value = state.user.callLanguage || 'English';
    if (langOtherWrap) langOtherWrap.style.display = (state.user.callLanguage === 'Other') ? 'flex' : 'none';
    if (langOtherInput) langOtherInput.value = state.user.callLanguageCustom || '';
    if (pName) pName.value = state.partner.name;
    if (pRel) pRel.value = state.partner.relation;
    if (pPhone) pPhone.value = parentPhone;
    if (pContact) pContact.value = state.partner.contact || '';
    if (pOpt) pOpt.checked = optIn;
    if (chWa) chWa.checked = Boolean(state.partner.channels?.whatsapp);
    if (chEm) chEm.checked = Boolean(state.partner.channels?.email);
    if (chWk) chWk.checked = Boolean(state.partner.channels?.weekly);
    syncParentOptInUI(optIn);

    const langPill = document.getElementById('voice-lang-pill');
    const flowStudent = document.getElementById('voice-flow-student-num');
    const flowRetry = document.getElementById('voice-flow-retry-label');
    const flowParent = document.getElementById('voice-flow-parent-num');
    const flowParentLabel = document.getElementById('voice-flow-parent-label');
    const stage2Box = document.getElementById('voice-flow-stage2-box');
    const statusPill = document.getElementById('voice-optin-status-pill');

    if (langPill) langPill.textContent = `Language: ${activeLang}`;
    if (flowStudent) flowStudent.textContent = `${studentPhone} · ${activeLang}`;
    if (flowRetry) flowRetry.textContent = 'Auto-rescheduled later';
    if (flowParentLabel) flowParentLabel.textContent = optIn ? `AI Reminder to ${state.partner.name} (${state.partner.relation})` : 'Parent / Relative Call Opted Out';
    if (flowParent) flowParent.textContent = optIn ? parentPhone : 'Opted out — you can opt in anytime';
    if (stage2Box) stage2Box.classList.toggle('opted-out', !optIn);
    if (statusPill) {
      statusPill.textContent = optIn ? 'Parent Opt-In: ON' : 'Parent Opt-In: OFF';
      statusPill.className = `badge-inline ${optIn ? 'emerald' : 'amber'}`;
    }
  }

  function renderVoiceCallLogs() {
    const tbody = document.getElementById('call-log-tbody');
    document.getElementById('call-log-count').textContent = `${state.callLogs.length} calls logged`;
    tbody.innerHTML = state.callLogs.map(c => {
      const targetLabel = c.target || `Student (${state.user.phone || '+91 98765 43210'})`;
      const isEscalated = /parent|relative|guardian|escalat/i.test(targetLabel) || /escalat|no response/i.test(c.action_taken || '');
      const statusTone = /reschedul|no response/i.test(c.action_taken || '') ? 'amber' : isEscalated ? 'rose' : 'emerald';
      return `
        <tr>
          <td style="font-family:var(--font-mono);white-space:nowrap;">${escapeHtml(c.call_time)}</td>
          <td style="white-space:nowrap;"><strong>${escapeHtml(targetLabel)}</strong></td>
          <td><span class="badge-inline amber">${escapeHtml(c.call_reason)}</span></td>
          <td>${escapeHtml(c.conversation_summary)}</td>
          <td><span class="badge-inline ${statusTone}">${escapeHtml(c.action_taken)}</span></td>
        </tr>
      `;
    }).join('');
  }

  /* Future self simulator */
  function renderFutureSelfView() {
    const hours = parseFloat(document.getElementById('sim-daily-hours').value);
    const consistency = parseInt(document.getElementById('sim-consistency').value, 10);
    const horizon = parseInt(document.getElementById('sim-horizon').value, 10);

    document.getElementById('sim-hours-val').textContent = `${hours.toFixed(1)} hrs / day`;
    document.getElementById('sim-consistency-val').textContent = `${consistency}%`;
    document.getElementById('sim-horizon-val').textContent = `${horizon} Months`;
    document.getElementById('future-horizon-inline').textContent = horizon;

    const track = TRACK_CATALOG[state.goal.track] || TRACK_CATALOG['Full-Stack Development'];
    const effectiveHoursPerMonth = hours * 30 * (consistency / 100);
    const totalDeepHours = Math.round(effectiveHoursPerMonth * horizon);
    const etaMonths = Math.max(1.2, Math.round((track.baseHours / Math.max(8, effectiveHoursPerMonth)) * 10) / 10);

    const projects = Math.max(1, Math.min(8, Math.floor(totalDeepHours / 75)));
    const readiness = Math.max(24, Math.min(98, Math.round((totalDeepHours / (track.baseHours * 1.45)) * 100)));

    let salaryIdx = 0;
    if (readiness >= 85) salaryIdx = 3;
    else if (readiness >= 68) salaryIdx = 2;
    else if (readiness >= 48) salaryIdx = 1;
    const salaryRange = track.salaryBands[salaryIdx];

    const tierLabel = readiness >= 85 ? 'Top 10% Interview Candidate'
      : readiness >= 68 ? 'Strong Shortlist Candidate'
      : readiness >= 48 ? 'Junior / Intern Ready'
      : 'Foundation Still Building';

    // Slip comparison (40% consistency)
    const slipEffPerMonth = hours * 30 * 0.40 * 0.78; // extra context-switching penalty
    const slipMonths = Math.max(etaMonths + 2.5, Math.round((track.baseHours / Math.max(5, slipEffPerMonth)) * 10) / 10);
    const slipReadiness = Math.max(15, Math.round(readiness * 0.39));

    // Banner
    const callout = document.getElementById('future-callout-banner');
    if (consistency < 60) {
      callout.className = 'future-callout-banner warn';
      callout.innerHTML = `At <strong>${consistency}% consistency</strong>, finishing ${escapeHtml(state.goal.track)} stretches to <strong>${etaMonths} months</strong>. Raising it to 85% cuts months off your timeline.`;
    } else {
      callout.className = 'future-callout-banner';
      callout.innerHTML = `Studying <strong>${hours.toFixed(1)} hours a day at ${consistency}% discipline</strong> adds up to <strong>${totalDeepHours} focused hours</strong> in ${horizon} months.`;
    }

    document.getElementById('future-headline').textContent = `${readiness >= 70 ? 'Job-Ready' : 'Rising'} ${track.roleTitle}`;
    document.getElementById('future-subline').textContent =
      `Studying ${hours.toFixed(1)}h/day at ${consistency}% consistency for ${horizon} months (~${totalDeepHours} deep hours)`;
    document.getElementById('future-eta-months').textContent = `${etaMonths} Months`;
    document.getElementById('future-projects-count').textContent = `${projects} Portfolio App${projects > 1 ? 's' : ''}`;
    document.getElementById('future-interview-score').textContent = `${readiness}%`;
    document.getElementById('future-salary-range').textContent = salaryRange;
    document.getElementById('future-readiness-tier').textContent = tierLabel;
    document.getElementById('future-readiness-fill').style.width = `${readiness}%`;

    // Unlocked skills
    const allTopics = track.stages.flatMap(s => s.topics);
    const unlockedCount = Math.max(2, Math.min(allTopics.length, Math.round((readiness / 100) * allTopics.length)));
    document.getElementById('future-skills-list').innerHTML = allTopics.slice(0, unlockedCount)
      .map(t => `<span class="stage-module-pill">✓ ${escapeHtml(t)}</span>`).join('');

    // Slip Card
    document.getElementById('future-slip-quote').innerHTML =
      `“At a 40% consistency level, your ${escapeHtml(state.goal.track)} goal may take <strong>${slipMonths} months</strong> instead of ${etaMonths} months — costing you months of career momentum.”`;
    document.getElementById('future-slip-months').textContent = `${slipMonths} Months`;
    document.getElementById('future-slip-projects').textContent = `${Math.max(1, Math.floor(projects / 3))} Incomplete`;
    document.getElementById('future-slip-readiness').textContent = `${slipReadiness}%`;
    document.getElementById('future-slip-salary').textContent = track.salaryBands[0];
  }

  /* Progress & charts */
  function renderAnalyticsView() {
    const disc = getDisciplineScore();
    document.getElementById('analytics-completed-val').textContent = state.stats.completedCount;
    document.getElementById('analytics-skipped-val').textContent = state.stats.skippedCount;
    document.getElementById('analytics-hours-val').textContent = `${state.stats.hoursStudied}h`;
    document.getElementById('analytics-target-desc').textContent = `Target: ${Number(state.goal.dailyHours).toFixed(1)}h / day`;
    document.getElementById('analytics-discipline-val').textContent = `${disc}%`;
    document.getElementById('analytics-streak-desc').textContent = `${state.stats.streak} consecutive days active`;

    // 7-Day Bar Chart SVG
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const vals = state.stats.weeklyHours;
    const weeklySum = vals.reduce((a, b) => a + b, 0).toFixed(1);
    document.getElementById('chart-weekly-total').textContent = `${weeklySum}h this week`;

    const target = Number(state.goal.dailyHours) || 2.0;
    const maxVal = Math.max(target + 1, ...vals, 3.5);
    const svgW = 460;
    const svgH = 195;
    const padB = 28;
    const padT = 18;
    const chartH = svgH - padB - padT;
    const targetY = padT + chartH - (target / maxVal) * chartH;

    const barsSvg = vals.map((v, i) => {
      const colW = svgW / 7;
      const barW = 28;
      const x = i * colW + (colW - barW) / 2;
      const h = Math.max(3, (v / maxVal) * chartH);
      const y = padT + chartH - h;
      const barCls = v >= target ? 'chart-bar hit' : v > 0 ? 'chart-bar part' : 'chart-bar zero';
      return `
        <g>
          <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="3" class="${barCls}" />
          ${v > 0 ? `<text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" class="chart-value">${v.toFixed(1)}h</text>` : ''}
          <text x="${x + barW / 2}" y="${svgH - 8}" text-anchor="middle" class="chart-day">${days[i]}</text>
        </g>
      `;
    }).join('');

    document.getElementById('chart-study-hours').innerHTML = `
      <svg viewBox="0 0 ${svgW} ${svgH}" width="100%" height="195" role="img" aria-label="7-day study hours bar chart">
        <line x1="8" y1="${padT + chartH}" x2="${svgW - 8}" y2="${padT + chartH}" class="chart-baseline"/>
        <line x1="8" y1="${targetY}" x2="${svgW - 8}" y2="${targetY}" class="chart-target"/>
        <text x="${svgW - 10}" y="${targetY - 5}" text-anchor="end" class="chart-target-label">Target ${target.toFixed(1)}h</text>
        ${barsSvg}
      </svg>
    `;

    // Discipline Donut Ring SVG
    const done = state.stats.completedCount;
    const skipped = state.stats.skippedCount;
    const pending = state.tasks.filter(t => t.status === 'pending').length;
    const total = Math.max(1, done + skipped + pending);
    const r = 56;
    const circ = 2 * Math.PI * r;
    const doneLen = (done / total) * circ;
    const pendLen = (pending / total) * circ;
    const skipLen = (skipped / total) * circ;

    document.getElementById('chart-discipline-donut').innerHTML = `
      <svg viewBox="0 0 150 150" width="150" height="150">
        <circle cx="75" cy="75" r="${r}" fill="none" class="donut-track" stroke-width="11"/>
        <circle cx="75" cy="75" r="${r}" fill="none" class="donut-done" stroke-width="11"
          stroke-dasharray="${doneLen} ${circ}" transform="rotate(-90 75 75)"/>
        <circle cx="75" cy="75" r="${r}" fill="none" class="donut-pend" stroke-width="11"
          stroke-dasharray="${pendLen} ${circ}" stroke-dashoffset="${-doneLen}" transform="rotate(-90 75 75)"/>
        <circle cx="75" cy="75" r="${r}" fill="none" class="donut-skip" stroke-width="11"
          stroke-dasharray="${skipLen} ${circ}" stroke-dashoffset="${-(doneLen + pendLen)}" transform="rotate(-90 75 75)"/>
        <text x="75" y="79" text-anchor="middle" class="donut-num">${disc}%</text>
        <text x="75" y="96" text-anchor="middle" class="donut-cap">discipline</text>
      </svg>
    `;

    document.getElementById('chart-discipline-legend').innerHTML = `
      <div class="donut-legend-row"><div class="donut-legend-left"><span class="legend-dot completed"></span>Completed</div><strong>${done}</strong></div>
      <div class="donut-legend-row"><div class="donut-legend-left"><span class="legend-dot today"></span>Pending Today</div><strong>${pending}</strong></div>
      <div class="donut-legend-row"><div class="donut-legend-left"><span class="legend-dot missed"></span>Skipped</div><strong>${skipped}</strong></div>
    `;

    // Local schema summary
    document.getElementById('schema-summary-grid').innerHTML = `
      <div class="schema-box">
        <div class="schema-box-title">users_table</div>
        <div class="schema-box-val">${escapeHtml(state.user.user_id)} · ${escapeHtml(state.goal.skillLevel)} · ${Number(state.goal.dailyHours).toFixed(1)}h/d</div>
      </div>
      <div class="schema-box">
        <div class="schema-box-title">tasks_table</div>
        <div class="schema-box-val">${state.tasks.length} active today · ${pending} pending</div>
      </div>
      <div class="schema-box">
        <div class="schema-box-title">progress_table</div>
        <div class="schema-box-val">streak=${state.stats.streak}d · score=${disc}%</div>
      </div>
      <div class="schema-box">
        <div class="schema-box-title">call_logs_table</div>
        <div class="schema-box-val">${state.callLogs.length} AI mentor call records</div>
      </div>
    `;
  }

  /* Plans view */
  function renderPlansView() {
    const isPro = state.user.plan === 'Pro';
    document.getElementById('active-plan-indicator').textContent = `Current Plan: ${isPro ? 'Pro AI Mentor (₹299/mo)' : 'Starter Free (₹0/mo)'}`;

    const freeBtn = document.querySelector('[data-select-plan="Free"]');
    const proBtn = document.querySelector('[data-select-plan="Pro"]');
    if (freeBtn) freeBtn.textContent = isPro ? 'Switch to Free Plan' : 'Active Plan: Starter Free';
    if (proBtn) proBtn.textContent = isPro ? 'Active Plan: Pro AI Mentor' : 'Upgrade to Pro (₹299/mo)';
  }

  /* 8. Onboarding wizard */
  let wizardStep = 1;
  let wizardSelectedStrategy = null;

  function openOnboardingWizard() {
    wizardStep = 1;
    wizardSelectedStrategy = null;
    document.getElementById('wiz-name').value = state.user.name;
    document.getElementById('wiz-email').value = state.user.email;
    const wizPhone = document.getElementById('wiz-phone');
    if (wizPhone) wizPhone.value = state.user.phone || '+91 98765 43210';
    const wizLang = document.getElementById('wiz-call-language');
    const wizLangOtherWrap = document.getElementById('wiz-call-language-other-wrap');
    const wizLangOther = document.getElementById('wiz-call-language-other');
    if (wizLang) wizLang.value = state.user.callLanguage || 'English';
    if (wizLangOtherWrap) wizLangOtherWrap.style.display = (state.user.callLanguage === 'Other') ? 'flex' : 'none';
    if (wizLangOther) wizLangOther.value = state.user.callLanguageCustom || '';
    document.getElementById('wiz-track').value = state.goal.track;
    document.getElementById('wiz-skill').value = state.goal.skillLevel;
    document.getElementById('wiz-hours').value = Number(state.goal.dailyHours).toFixed(1);
    document.getElementById('wiz-months').value = String(state.goal.deadlineMonths);
    document.getElementById('wiz-partner-name').value = state.partner.name;
    document.getElementById('wiz-partner-relation').value = state.partner.relation;
    const wizPartnerPhone = document.getElementById('wiz-partner-phone');
    if (wizPartnerPhone) wizPartnerPhone.value = state.partner.phone || '+91 98111 22334';
    document.getElementById('wiz-partner-contact').value = state.partner.contact;
    const wizOptIn = document.getElementById('wiz-parent-optin');
    const wizParentWrap = document.getElementById('wiz-parent-fields-wrap');
    if (wizOptIn) wizOptIn.checked = Boolean(state.partner.parentCallOptIn);
    if (wizParentWrap) wizParentWrap.style.display = state.partner.parentCallOptIn ? 'block' : 'none';

    document.querySelectorAll('#wiz-niche-grid .niche-card').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-niche') === state.user.niche);
    });

    updateWizardUI();
    document.getElementById('onboarding-modal')?.classList.add('active');
  }

  function closeOnboardingWizard() {
    document.getElementById('onboarding-modal')?.classList.remove('active');
  }

  function renderWizardFeasibilityStep() {
    const track = document.getElementById('wiz-track').value;
    const skill = document.getElementById('wiz-skill').value;
    const hours = parseFloat(document.getElementById('wiz-hours').value);
    const months = parseInt(document.getElementById('wiz-months').value, 10);

    const res = evaluateFeasibility(track, skill, hours, months);
    if (!wizardSelectedStrategy) {
      wizardSelectedStrategy = res.strategies.find(s => s.recommended) || res.strategies[0];
    }

    const box = document.getElementById('wiz-feas-box');
    box.innerHTML = `
      <div class="feas-verdict-top">
        <div>
          <span class="badge-inline ${res.tone === 'danger' ? 'rose' : res.tone === 'warn' ? 'amber' : 'emerald'}">Feasibility Score: ${res.score}%</span>
          <h4 class="feas-verdict-title" style="margin-top:6px;">${escapeHtml(res.verdict)}</h4>
        </div>
        <div class="mini-metric">
          <span class="mini-label">Required vs Capacity</span>
          <strong class="mini-val">${res.requiredHours}h / ${res.capacityHours}h</strong>
        </div>
      </div>
      <p class="feas-analysis-copy">${escapeHtml(res.analysis)}</p>
      <div class="feas-plan-cards" id="wiz-strategy-list"></div>
    `;

    const list = box.querySelector('#wiz-strategy-list');
    res.strategies.forEach(strat => {
      const isSelected = wizardSelectedStrategy && wizardSelectedStrategy.id === strat.id;
      const el = document.createElement('div');
      el.className = `feas-plan-card ${isSelected ? 'recommended' : ''}`;
      el.style.cursor = 'pointer';
      el.innerHTML = `
        <div class="feas-plan-info">
          <strong>${escapeHtml(strat.title)}</strong>
          <p>${escapeHtml(strat.desc)}</p>
        </div>
        <span class="badge-inline ${isSelected ? 'emerald' : 'blue'}">${isSelected ? 'Selected' : 'Choose'}</span>
      `;
      el.addEventListener('click', () => {
        wizardSelectedStrategy = strat;
        renderWizardFeasibilityStep();
      });
      list.appendChild(el);
    });
  }

  function updateWizardUI() {
    document.querySelectorAll('#wizard-steps-bar .wiz-step').forEach(el => {
      const s = parseInt(el.getAttribute('data-step'), 10);
      el.classList.toggle('active', s === wizardStep);
      el.classList.toggle('done', s < wizardStep);
    });

    document.querySelectorAll('.wizard-panel').forEach(panel => {
      const p = parseInt(panel.getAttribute('data-panel'), 10);
      panel.classList.toggle('active', p === wizardStep);
    });

    document.getElementById('btn-wiz-prev').style.visibility = wizardStep > 1 ? 'visible' : 'hidden';
    document.getElementById('btn-wiz-next').style.display = wizardStep < 4 ? 'inline-block' : 'none';
    document.getElementById('btn-wiz-finish').style.display = wizardStep === 4 ? 'inline-block' : 'none';

    if (wizardStep === 3) {
      wizardSelectedStrategy = null;
      renderWizardFeasibilityStep();
    }
  }

  /* ========================================================================
     9. EVENT BINDINGS & INITIALIZATION
     ======================================================================== */
  function bindEvents() {
    // Date display
    const dateEl = document.getElementById('canvas-date-string');
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric'
      });
    }

    // Sidebar / Top Navbar Navigation
    document.querySelectorAll('.nav-item[data-view]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.getAttribute('data-view')));
    });

    // Quick view-jump buttons (Home Hero, Home Module Cards, Brand Link)
    document.querySelectorAll('[data-view-jump]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(el.getAttribute('data-view-jump'));
      });
    });

    // Interactive Workspace Mega-Dropdown Toggle + Outside Click Close
    const wsDrop = document.getElementById('workspace-dropdown');
    const wsBtn = document.getElementById('btn-workspace-dropdown');
    wsBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = wsDrop?.classList.toggle('open');
      wsBtn.setAttribute('aria-expanded', String(Boolean(open)));
    });
    document.addEventListener('click', (e) => {
      if (wsDrop?.classList.contains('open') && !wsDrop.contains(e.target)) {
        wsDrop.classList.remove('open');
        wsBtn?.setAttribute('aria-expanded', 'false');
      }
    });

    // Interactive Contact Support Form
    document.getElementById('contact-support-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const topic = document.getElementById('contact-topic')?.value || 'Support';
      const msg = document.getElementById('contact-message')?.value.trim();
      if (!msg) return;
      const log = document.getElementById('contact-sent-log');
      if (log) {
        const item = document.createElement('div');
        item.className = 'log-item';
        item.innerHTML = `<span class="log-item-text"><strong>${escapeHtml(topic)}:</strong> ${escapeHtml(msg)}</span><span class="log-item-time">Sent · ${nowStamp()}</span>`;
        log.prepend(item);
      }
      document.getElementById('contact-message').value = '';
      showToast('Message Received', `Our mentor team received your ${topic} inquiry.`, 'success');
    });

    // Interactive FAQ Accordion
    document.querySelectorAll('#faq-accordion .faq-q').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (!item) return;
        const isOpen = item.classList.toggle('open');
        const plus = btn.querySelector('.faq-plus');
        if (plus) plus.textContent = isOpen ? '−' : '+';
      });
    });

    // Mobile Sidebar Drawer
    document.getElementById('btn-mobile-menu')?.addEventListener('click', () => {
      document.getElementById('app-sidebar')?.classList.toggle('open');
      document.getElementById('sidebar-backdrop')?.classList.toggle('open');
    });
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileSidebar);

    // Header Focus Timer
    document.getElementById('btn-timer-toggle')?.addEventListener('click', () => {
      if (timerInterval) stopFocusTimer();
      else startFocusTimer();
    });
    document.getElementById('btn-timer-reset')?.addEventListener('click', () => {
      stopFocusTimer();
      timerSeconds = 25 * 60;
      updateTimerDisplay();
    });

    // Quick Call Settings Header Button
    document.getElementById('btn-quick-ai-call')?.addEventListener('click', () => {
      switchView('view-voice');
    });

    // Admin Broadcast Notifications Bell & Live Cross-Tab Sync
    const notifDrop = document.getElementById('notif-dropdown');
    const notifBtn = document.getElementById('btn-notif-bell');
    notifBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = notifDrop?.classList.toggle('open');
      notifBtn.setAttribute('aria-expanded', String(Boolean(open)));
      if (open) {
        // Auto-clear unread bell count as soon as user views notifications
        markAllBroadcastsRead();
      } else {
        showAllNotifs = false;
        renderBroadcasts();
      }
    });
    document.addEventListener('click', (e) => {
      if (notifDrop?.classList.contains('open') && !notifDrop.contains(e.target)) {
        notifDrop.classList.remove('open');
        notifBtn?.setAttribute('aria-expanded', 'false');
        showAllNotifs = false;
        renderBroadcasts();
      }
    });
    document.getElementById('btn-notif-mark-read')?.addEventListener('click', () => {
      markAllBroadcastsRead();
      showToast('All Caught Up', 'Marked all notifications as read.', 'info');
    });
    document.getElementById('btn-notif-more')?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (getMatchingBroadcasts().length <= 6) return;
      showAllNotifs = !showAllNotifs;
      renderBroadcasts();
    });
    window.addEventListener('storage', (e) => {
      if (e.key === BROADCAST_STORAGE_KEY) {
        renderBroadcasts();
        const latest = getMatchingBroadcasts()[0];
        if (latest) {
          showToast('New Announcement from Admin', latest.message, 'info');
        }
      }
    });

    // Today's Banner Shortcut Chips
    document.getElementById('btn-banner-sim-future')?.addEventListener('click', () => switchView('view-future'));
    document.getElementById('btn-banner-adapt-light')?.addEventListener('click', () => {
      setAdaptiveMode('recovery', 'User clicked "Feeling Overwhelmed" — reduced load to 1 core task.');
      showToast('Workload Lightened', 'Switched to Recovery Mode (1 focused task today).', 'success');
    });

    // Mood Selector
    document.querySelectorAll('.mood-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mood = btn.getAttribute('data-mood');
        addBehaviorLog(`Daily mood updated to "${state.mood}".`, state.mood === 'Overwhelmed' ? 'warn' : 'info');
        saveState();
        renderAll();
        if (state.mood === 'Overwhelmed') {
          showToast('Behavior Engine Alert', 'High stress detected. Consider clicking "Lighten Load" to protect your streak.', 'warn');
        }
      });
    });

    // Filter Tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.activeFilter = tab.getAttribute('data-filter');
        renderTodayView();
      });
    });

    // Auto-Generate Daily Tasks
    document.getElementById('btn-generate-daily-tasks')?.addEventListener('click', () => {
      generateDailyTasksForMode(state.adaptiveMode);
      saveState();
      renderAll();
      showToast('Daily Plan Refreshed', `Generated ${state.tasks.length} AI tasks for ${state.goal.track} (${state.adaptiveMode} mode).`, 'success');
    });

    // Inline Quick Add Task Form
    document.getElementById('quick-add-task-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('task-title-input');
      const durationInput = document.getElementById('task-duration-input');
      const tag = document.getElementById('task-tag-input').value;
      const difficulty = document.getElementById('task-diff-input').value;

      const title = titleInput.value.trim();
      if (!title) return;
      const rawDur = durationInput.value.trim() || '30m';
      const mins = parseInt(rawDur, 10) || 30;

      state.tasks.push({
        id: `task-${Date.now()}`,
        title,
        duration: rawDur.endsWith('m') || rawDur.endsWith('h') ? rawDur : `${mins}m`,
        minutes: mins,
        tag,
        difficulty,
        status: 'pending',
        skipReason: ''
      });

      titleInput.value = '';
      durationInput.value = '';
      saveState();
      renderAll();
      showToast('Task Added', `"${title}" added to Today's Focus.`, 'info');
    });

    // Skip Reason Modal
    document.getElementById('btn-close-skip-modal')?.addEventListener('click', () => {
      document.getElementById('skip-reason-modal')?.classList.remove('active');
    });
    document.querySelectorAll('.skip-reason-btn').forEach(btn => {
      btn.addEventListener('click', () => confirmSkipTask(btn.getAttribute('data-reason')));
    });

    // Roadmap controls
    document.querySelectorAll('.mode-pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        setAdaptiveMode(mode, `Manually switched Adaptive Engine to ${mode.toUpperCase()} mode.`);
        showToast('Adaptive Mode Updated', `Roadmap & daily tasks adjusted to ${mode} pace.`, 'success');
      });
    });

    document.getElementById('btn-change-roadmap')?.addEventListener('click', openOnboardingWizard);
    document.getElementById('btn-regenerate-roadmap')?.addEventListener('click', () => {
      generateDailyTasksForMode(state.adaptiveMode);
      addAdaptationLog(`Regenerated curriculum milestones & daily sprint for ${state.goal.track}.`);
      saveState();
      renderAll();
      showToast('Roadmap Regenerated', 'Synced fresh milestones and daily study tasks.', 'success');
    });

    // Feasibility inputs
    ['feas-track', 'feas-skill', 'feas-hours', 'feas-months'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', renderFeasibilityView);
      document.getElementById(id)?.addEventListener('change', renderFeasibilityView);
    });
    document.getElementById('btn-open-wizard-from-feas')?.addEventListener('click', openOnboardingWizard);

    // Behaviour simulator
    document.querySelectorAll('.sim-day-btn').forEach(btn => {
      btn.addEventListener('click', () => simulateMissedDays(parseInt(btn.getAttribute('data-missed'), 10)));
    });
    document.getElementById('btn-reset-inactivity')?.addEventListener('click', () => simulateMissedDays(0));

    // AI Call Settings Controls (Language, Autocomplete, Phone Number, Parent Opt-In / Opt-Out)
    attachLanguageAutocomplete('voice-call-language-other', 'voice-lang-suggestions');
    attachLanguageAutocomplete('wiz-call-language-other', 'wiz-lang-suggestions');

    document.getElementById('voice-call-language')?.addEventListener('change', (e) => {
      const wrap = document.getElementById('voice-call-language-other-wrap');
      const isOther = e.target.value === 'Other';
      if (wrap) wrap.style.display = isOther ? 'flex' : 'none';
      if (isOther) setTimeout(() => document.getElementById('voice-call-language-other')?.focus(), 40);
    });

    document.getElementById('wiz-call-language')?.addEventListener('change', (e) => {
      const wrap = document.getElementById('wiz-call-language-other-wrap');
      const isOther = e.target.value === 'Other';
      if (wrap) wrap.style.display = isOther ? 'flex' : 'none';
      if (isOther) setTimeout(() => document.getElementById('wiz-call-language-other')?.focus(), 40);
    });

    document.getElementById('voice-parent-optin')?.addEventListener('change', (e) => {
      syncParentOptInUI(e.target.checked);
    });

    document.getElementById('wiz-parent-optin')?.addEventListener('change', (e) => {
      const wrap = document.getElementById('wiz-parent-fields-wrap');
      if (wrap) wrap.style.display = e.target.checked ? 'block' : 'none';
    });

    document.getElementById('btn-optout-parent-call')?.addEventListener('click', () => {
      state.partner.parentCallOptIn = false;
      saveState();
      renderVoiceSettings();
      showToast('Opted Out of Parent Calls', 'Comrade will no longer call your parent or relative. You can opt back in anytime.', 'info');
    });

    document.getElementById('voice-call-settings-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const optIn = document.getElementById('voice-parent-optin').checked;
      const parentPhoneVal = document.getElementById('voice-parent-phone').value.trim();
      if (optIn && !parentPhoneVal) {
        showToast('Parent Phone Required', 'Please enter your parent or relative\'s phone number when opting in.', 'warn');
        document.getElementById('voice-parent-phone')?.focus();
        return;
      }

      state.user.phone = document.getElementById('voice-student-phone').value.trim() || '+91 98765 43210';
      state.user.callLanguage = document.getElementById('voice-call-language')?.value || 'English';
      state.user.callLanguageCustom = document.getElementById('voice-call-language-other')?.value.trim() || '';
      state.partner.parentCallOptIn = optIn;
      if (optIn) {
        state.partner.name = document.getElementById('voice-parent-name').value.trim() || 'Parent / Relative';
        state.partner.relation = document.getElementById('voice-parent-relation').value;
        state.partner.phone = parentPhoneVal;
        const contactVal = document.getElementById('voice-parent-contact')?.value.trim();
        if (contactVal !== undefined) state.partner.contact = contactVal;
        state.partner.channels.whatsapp = Boolean(document.getElementById('voice-ch-whatsapp')?.checked);
        state.partner.channels.email = Boolean(document.getElementById('voice-ch-email')?.checked);
        state.partner.channels.weekly = Boolean(document.getElementById('voice-ch-weekly')?.checked);
      }
      saveState();
      renderVoiceSettings();
      const activeLang = getActiveCallLanguage();
      showToast(
        'Call Preferences Saved',
        optIn
          ? `Automatic calls in ${activeLang} to ${state.user.phone}. Parent opt-in active (${state.partner.phone}).`
          : `Automatic calls in ${activeLang} to ${state.user.phone}. Parent calls opted out.`,
        'success'
      );
    });

    // Future self simulator
    ['sim-daily-hours', 'sim-consistency', 'sim-horizon'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', renderFutureSelfView);
    });
    document.getElementById('btn-sync-my-stats')?.addEventListener('click', () => {
      document.getElementById('sim-daily-hours').value = state.goal.dailyHours;
      document.getElementById('sim-consistency').value = Math.max(20, getDisciplineScore());
      document.getElementById('sim-horizon').value = Math.max(3, Math.min(12, state.goal.deadlineMonths));
      renderFutureSelfView();
      showToast('Synced Current Stats', `Loaded ${state.goal.dailyHours}h/day at ${getDisciplineScore()}% discipline.`, 'info');
    });
    document.getElementById('btn-share-future')?.addEventListener('click', () => {
      const summary = `Comrade Future Self Simulation (${state.goal.track}): ${document.getElementById('future-headline').textContent} | ETA: ${document.getElementById('future-eta-months').textContent} | Readiness: ${document.getElementById('future-interview-score').textContent} | Est. Salary: ${document.getElementById('future-salary-range').textContent}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).catch(() => {});
      }
      showToast('Outcome Card Copied!', summary, 'success');
    });
    document.getElementById('btn-future-go-today')?.addEventListener('click', () => switchView('view-today'));

    // Progress JSON export
    document.getElementById('btn-export-report')?.addEventListener('click', () => {
      const payload = {
        exported_at: new Date().toISOString(),
        users_table: state.user,
        goal_config: state.goal,
        phone_escalation_config: {
          student_phone: state.user.phone || '+91 98765 43210',
          preferred_call_language: getActiveCallLanguage(),
          trigger_missed_days: 2,
          auto_reschedule: true,
          parent_call_opt_in: Boolean(state.partner.parentCallOptIn),
          parent_name: state.partner.name,
          parent_relation: state.partner.relation,
          parent_phone: state.partner.phone || '+91 98111 22334'
        },
        progress_table: { ...state.stats, discipline_score: getDisciplineScore() },
        tasks_table: state.tasks,
        call_log_table: state.callLogs
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `comrade-progress-${state.user.name.toLowerCase()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Report Exported', 'Downloaded progress report as JSON.', 'success');
    });

    // Pricing plan switcher
    document.querySelectorAll('[data-select-plan]').forEach(btn => {
      btn.addEventListener('click', () => {
        const plan = btn.getAttribute('data-select-plan');
        state.user.plan = plan;
        saveState();
        renderSidebar();
        renderPlansView();
        showToast('Plan Updated', `Workspace switched to ${plan === 'Pro' ? 'Pro AI Mentor (₹299/mo)' : 'Starter Free (₹0/mo)'}.`, 'success');
      });
    });

    // Onboarding wizard triggers
    document.getElementById('sidebar-goal-box')?.addEventListener('click', openOnboardingWizard);
    document.getElementById('btn-open-onboarding')?.addEventListener('click', openOnboardingWizard);
    document.getElementById('btn-user-signout')?.addEventListener('click', () => {
      if (window.ComradeAuth) window.ComradeAuth.signOut('login.html');
      else window.location.href = 'login.html';
    });
    document.getElementById('btn-close-onboarding')?.addEventListener('click', closeOnboardingWizard);

    document.getElementById('onboarding-modal')?.addEventListener('click', (e) => {
      if (e.target.id === 'onboarding-modal') closeOnboardingWizard();
    });

    document.querySelectorAll('#wiz-niche-grid .niche-card').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#wiz-niche-grid .niche-card').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const niche = btn.getAttribute('data-niche');
        const trackMap = {
          'Web Dev Learner': 'Full-Stack Development',
          'DSA Learner': 'DSA & Problem Solving',
          'Placement Prep Student': 'Placement Preparation',
          'AI / ML Student': 'Machine Learning'
        };
        if (trackMap[niche]) {
          document.getElementById('wiz-track').value = trackMap[niche];
        }
      });
    });

    document.getElementById('btn-wiz-prev')?.addEventListener('click', () => {
      if (wizardStep > 1) {
        wizardStep--;
        updateWizardUI();
      }
    });

    document.getElementById('btn-wiz-next')?.addEventListener('click', () => {
      if (wizardStep < 4) {
        wizardStep++;
        updateWizardUI();
      }
    });

    document.getElementById('onboarding-wizard-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('wiz-name').value.trim() || 'Student';
      const activeNiche = document.querySelector('#wiz-niche-grid .niche-card.active')?.getAttribute('data-niche') || 'Coding Student';

      state.user.name = name;
      state.user.initials = getInitials(name);
      state.user.email = document.getElementById('wiz-email').value.trim() || 'student@comrade.ai';
      const wizPhoneVal = document.getElementById('wiz-phone')?.value.trim();
      if (wizPhoneVal) state.user.phone = wizPhoneVal;
      const wizLangVal = document.getElementById('wiz-call-language')?.value;
      if (wizLangVal) state.user.callLanguage = wizLangVal;
      const wizLangCustom = document.getElementById('wiz-call-language-other')?.value.trim();
      if (wizLangVal === 'Other' && wizLangCustom) state.user.callLanguageCustom = wizLangCustom;
      state.user.niche = activeNiche;

      state.goal.track = document.getElementById('wiz-track').value;
      state.goal.skillLevel = document.getElementById('wiz-skill').value;

      if (wizardSelectedStrategy && wizardSelectedStrategy.apply) {
        state.goal.dailyHours = wizardSelectedStrategy.apply.dailyHours;
        state.goal.deadlineMonths = wizardSelectedStrategy.apply.deadlineMonths;
        state.goal.strategy = wizardSelectedStrategy.apply.strategy;
        state.adaptiveMode = wizardSelectedStrategy.apply.adaptiveMode;
      } else {
        state.goal.dailyHours = parseFloat(document.getElementById('wiz-hours').value) || 2.0;
        state.goal.deadlineMonths = parseInt(document.getElementById('wiz-months').value, 10) || 3;
      }

      state.partner.name = document.getElementById('wiz-partner-name').value.trim() || 'Rahul Kapoor';
      state.partner.relation = document.getElementById('wiz-partner-relation').value;
      const wizPartnerPhoneVal = document.getElementById('wiz-partner-phone')?.value.trim();
      if (wizPartnerPhoneVal) state.partner.phone = wizPartnerPhoneVal;
      state.partner.contact = document.getElementById('wiz-partner-contact').value.trim() || 'partner@example.com';
      const wizOptInEl = document.getElementById('wiz-parent-optin');
      if (wizOptInEl) state.partner.parentCallOptIn = wizOptInEl.checked;

      generateDailyTasksForMode(state.adaptiveMode);
      addAdaptationLog(`Onboarding completed: Generated ${state.goal.deadlineMonths}-mo ${state.goal.track} roadmap (${state.goal.strategy}).`);
      saveState();
      syncFeasibilityInputsFromState();
      renderAll();
      closeOnboardingWizard();
      switchView('view-today');
      showToast('AI Mentor Ready!', `Roadmap & daily tasks built for ${state.goal.track}.`, 'success');
    });
  }

  /* ========================================================================
     10. DAY / NIGHT MODE TOGGLE (User & Admin Pages Only)
     ======================================================================== */
  function initThemePicker() {
    if (window.ComradeAuth && window.ComradeAuth.initDayNightToggle) {
      window.ComradeAuth.initDayNightToggle();
      return;
    }
    const btn = document.getElementById('btn-mode-toggle');
    const apply = (mode) => {
      const isNight = mode === 'night';
      document.documentElement.style.setProperty('--bg', isNight ? '#0a1511' : '#f6ede4');
      document.documentElement.setAttribute('data-tone', isNight ? 'dark' : 'light');
      const ic = document.getElementById('mode-toggle-icon');
      const lb = document.getElementById('mode-toggle-label');
      if (ic) ic.textContent = isNight ? '☀' : '☾';
      if (lb) lb.textContent = isNight ? 'Day' : 'Night';
      try { localStorage.setItem('comrade_mode', mode); } catch (_) {}
    };
    apply(localStorage.getItem('comrade_mode') === 'night' ? 'night' : 'day');
    btn?.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-tone') === 'dark';
      apply(isDark ? 'day' : 'night');
    });
  }

  /* ========================================================================
     10B. ADD ANY COURSE — AI ANALYZER & DYNAMIC ROADMAP GENERATOR
     ======================================================================== */
  const BUILTIN_TRACK_KEYS = Object.keys(TRACK_CATALOG);

  const DOMAIN_BLUEPRINTS = [
    {
      match: /cyber|hack|security|pentest|soc/i,
      baseHours: 230,
      roleTitle: 'Cybersecurity Analyst',
      salaryBands: ['₹5 – ₹8 LPA', '₹8 – ₹13 LPA', '₹12 – ₹20 LPA', '₹18 – ₹28 LPA'],
      stages: [
        { name: 'Month 1: Networking, Linux & Security Foundations', topics: ['TCP/IP, DNS & HTTP Internals', 'Linux CLI & Bash Scripting', 'Cryptography & Auth Basics', 'Lab Setup (Kali, Wireshark & Nmap)'] },
        { name: 'Month 2: Web Vulnerabilities & Ethical Hacking', topics: ['OWASP Top 10 Exploits', 'Burp Suite Traffic Interception', 'SQL Injection & XSS Deep Dive', 'Privilege Escalation & Enumeration'] },
        { name: 'Month 3: Defense, SIEM & CTF Portfolio', topics: ['SOC Monitoring & Log Analysis', 'Incident Response Playbooks', 'TryHackMe / HackTheBox Walkthroughs', 'Security Audit Report & Mock Interviews'] }
      ]
    },
    {
      match: /flutter|android|ios|mobile|react native|kotlin|swift/i,
      baseHours: 220,
      roleTitle: 'Mobile App Developer',
      salaryBands: ['₹4.5 – ₹7 LPA', '₹7 – ₹12 LPA', '₹11 – ₹18 LPA', '₹16 – ₹25 LPA'],
      stages: [
        { name: 'Month 1: Language Core & UI Layouts', topics: ['Dart / Mobile Language Fundamentals', 'Responsive Widgets & Navigation', 'Forms, Animations & Themes', 'Local Storage & State Basics'] },
        { name: 'Month 2: State Management & Backend APIs', topics: ['Provider / Riverpod / Bloc Architecture', 'REST APIs & Async Data Streams', 'Firebase Auth & Cloud Firestore', 'Offline Caching & Error Handling'] },
        { name: 'Month 3: Native Features & Store Release', topics: ['Push Notifications & Permissions', 'Performance Profiling & Testing', 'Full End-to-End Capstone App', 'Play Store / App Store Publishing'] }
      ]
    },
    {
      match: /aws|cloud|devops|docker|kubernetes|k8s|azure|gcp/i,
      baseHours: 235,
      roleTitle: 'Cloud & DevOps Engineer',
      salaryBands: ['₹5 – ₹8 LPA', '₹8 – ₹14 LPA', '₹13 – ₹22 LPA', '₹18 – ₹30 LPA'],
      stages: [
        { name: 'Month 1: Linux, Networking & Core Cloud', topics: ['Linux Administration & Shell Scripts', 'IAM, VPC, EC2 & S3 Architecture', 'Cloud Security & Cost Controls', 'Git Workflows & Automated Testing'] },
        { name: 'Month 2: Containers & CI/CD Pipelines', topics: ['Dockerfiles & Multi-Container Compose', 'GitHub Actions CI/CD Automation', 'Infrastructure as Code (Terraform)', 'Managed Databases & Load Balancers'] },
        { name: 'Month 3: Kubernetes & Production Observability', topics: ['Kubernetes Pods, Services & Ingress', 'Prometheus & Grafana Monitoring', 'Zero-Downtime Blue/Green Deployments', 'Cloud Architecture Capstone & Mock Prep'] }
      ]
    },
    {
      match: /ui|ux|figma|design|product design/i,
      baseHours: 175,
      roleTitle: 'UI/UX Product Designer',
      salaryBands: ['₹4 – ₹7 LPA', '₹7 – ₹12 LPA', '₹11 – ₹18 LPA', '₹15 – ₹24 LPA'],
      stages: [
        { name: 'Month 1: Visual Hierarchy & Figma Mastery', topics: ['Typography, Grid & Color Systems', 'Figma Auto-Layout & Components', 'User Research & Empathy Mapping', 'Wireframing Core User Flows'] },
        { name: 'Month 2: Design Systems & Prototyping', topics: ['Reusable Design Tokens & Variants', 'Interactive Micro-Prototyping', 'Accessibility (WCAG) & Mobile Patterns', 'Usability Testing & Iteration'] },
        { name: 'Month 3: Case Studies & Portfolio Launch', topics: ['End-to-End SaaS Redesign Case Study', 'Mobile App UX Case Study', 'Portfolio Website & Storytelling', 'Design Critique & Whiteboarding Drills'] }
      ]
    },
    {
      match: /data analy|power\s?bi|tableau|excel|sql|analytics/i,
      baseHours: 190,
      roleTitle: 'Data Analyst',
      salaryBands: ['₹4 – ₹7 LPA', '₹7 – ₹11 LPA', '₹10 – ₹16 LPA', '₹14 – ₹22 LPA'],
      stages: [
        { name: 'Month 1: Excel, Statistics & SQL Foundations', topics: ['Advanced Spreadsheets & Pivot Modeling', 'Descriptive Stats & A/B Hypothesis', 'SQL Filtering, Aggregations & Joins', 'Window Functions & CTE Queries'] },
        { name: 'Month 2: Python Analysis & BI Dashboards', topics: ['Pandas Data Cleaning & Transformation', 'Exploratory Analysis with Matplotlib', 'Power BI / Tableau Interactive Dashboards', 'KPI Storytelling & Executive Metrics'] },
        { name: 'Month 3: Business Projects & Interview Prep', topics: ['E-Commerce Revenue Funnel Project', 'Customer Churn Cohort Analysis', 'Live SQL Timed Query Drills', 'Case Study & Portfolio Presentation'] }
      ]
    },
    {
      match: /java|spring|backend|go|golang|rust|node/i,
      baseHours: 230,
      roleTitle: 'Backend Systems Engineer',
      salaryBands: ['₹5 – ₹8 LPA', '₹8 – ₹14 LPA', '₹12 – ₹20 LPA', '₹18 – ₹28 LPA'],
      stages: [
        { name: 'Month 1: Language Mastery & Clean Architecture', topics: ['OOP, Collections & Concurrency', 'Error Handling & Dependency Injection', 'Unit Testing & Build Tooling', 'HTTP Protocol & REST Principles'] },
        { name: 'Month 2: APIs, Databases & Auth', topics: ['Building Production REST Endpoints', 'Relational Schema Design & Indexing', 'JWT / OAuth2 & Role Security', 'Caching with Redis & Pagination'] },
        { name: 'Month 3: Scalability & Deployment', topics: ['Async Queues & Background Workers', 'Dockerizing Backend Services', 'System Design Basics & Rate Limiting', 'End-to-End Scalable API Capstone'] }
      ]
    },
    {
      match: /gate|upsc|cat|gre|jee|neet|exam/i,
      baseHours: 260,
      roleTitle: 'Top-Percentile Exam Ranker',
      salaryBands: ['Top 15% Rank', 'Top 5% Rank', 'Top 1% Rank', 'AIR Target Ready'],
      stages: [
        { name: 'Month 1: Syllabus Core & Concept Notes', topics: ['High-Weightage Syllabus Foundations', 'Formula & Concept Cheat-Sheets', 'Daily Topic-Wise Practice Sets', 'Previous 5-Year Question Mapping'] },
        { name: 'Month 2: Problem Speed & Accuracy Drills', topics: ['Medium-to-Hard Topic Problem Banks', 'Error Log & Mistake Pattern Analysis', 'Sectional Timed Mini-Tests', 'Spaced Active-Recall Revision Cycles'] },
        { name: 'Month 3: Full-Length Mocks & Rank Polish', topics: ['Weekly Full-Length Timed Mock Exams', 'Post-Mock Deep Weakness Patching', 'High-Yield Rapid Revision Sprints', 'Final Exam Temperament & Strategy'] }
      ]
    }
  ];

  function parseSyllabusTopics(rawText) {
    if (!rawText || !rawText.trim()) return [];
    const chunks = rawText
      .split(/\r?\n|,|;|\u2022/)
      .map(s => s.replace(/^\s*([-*•]|\d+[.)]|week\s*\d+:?|module\s*\d+:?|unit\s*\d+:?)\s*/i, '').trim())
      .filter(s => s.length >= 3 && s.length <= 90);
    // Deduplicate while preserving order
    return [...new Set(chunks)].slice(0, 24);
  }

  function buildSampleTasksFromStages(courseName, stages) {
    const flat = stages.flatMap(s => s.topics);
    const t0 = flat[0] || `${courseName} core foundations`;
    const t1 = flat[1] || `${courseName} guided exercise`;
    const t2 = flat[2] || `${courseName} concept revision`;
    const t3 = flat[3] || `${courseName} mini project`;
    return {
      recovery: [
        { title: `Light revision: ${t0} (key takeaways)`, duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
      ],
      balanced: [
        { title: `Study & take structured notes: ${t0}`, duration: '45m', minutes: 45, tag: 'Concept', difficulty: 'Medium' },
        { title: `Hands-on practice: ${t1}`, duration: '55m', minutes: 55, tag: 'Practice', difficulty: 'Medium' },
        { title: `Active recall review: ${t2}`, duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
      ],
      accelerated: [
        { title: `Deep build drill: ${t3}`, duration: '75m', minutes: 75, tag: 'Project', difficulty: 'Hard' },
        { title: `Timed challenge on ${t1}`, duration: '50m', minutes: 50, tag: 'Practice', difficulty: 'Hard' },
        { title: `Master core concepts: ${t0}`, duration: '40m', minutes: 40, tag: 'Concept', difficulty: 'Medium' },
        { title: `Rapid summary flashcards: ${t2}`, duration: '25m', minutes: 25, tag: 'Revision', difficulty: 'Easy' }
      ]
    };
  }

  function synthesizeCustomCourse({ title, skillLevel, dailyHours, deadlineMonths, rawSyllabus }) {
    const cleanTitle = title.trim();
    const slug = 'cust_' + cleanTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 18) + '_' + Date.now().toString(36).slice(-3);
    const parsedTopics = parseSyllabusTopics(rawSyllabus);
    const blueprint = DOMAIN_BLUEPRINTS.find(b => b.match.test(cleanTitle));

    let stages = [];
    let baseHours = 195;
    let roleTitle = `${cleanTitle} Practitioner`;
    let salaryBands = ['₹4 – ₹7 LPA', '₹7 – ₹11 LPA', '₹10 – ₹16 LPA', '₹14 – ₹22 LPA'];

    if (blueprint) {
      baseHours = blueprint.baseHours;
      roleTitle = blueprint.roleTitle;
      salaryBands = blueprint.salaryBands;
    }

    if (parsedTopics.length >= 3) {
      // Distribute user-supplied syllabus topics cleanly across stages matching deadline
      const stageCount = Math.max(2, Math.min(4, deadlineMonths));
      const perStage = Math.ceil(parsedTopics.length / stageCount);
      const phaseNames = ['Foundations & Core Setup', 'Applied Practice & Building', 'Advanced Systems & Projects', 'Capstone & Mastery'];
      for (let i = 0; i < stageCount; i++) {
        const slice = parsedTopics.slice(i * perStage, (i + 1) * perStage);
        if (slice.length > 0) {
          stages.push({
            id: `${slug}-m${i + 1}`,
            name: `Month ${i + 1}: ${phaseNames[i] || 'Deep Practice'}`,
            topics: slice
          });
        }
      }
      baseHours = Math.max(90, Math.min(340, parsedTopics.length * 16));
    } else if (blueprint) {
      stages = blueprint.stages.map((st, idx) => ({
        id: `${slug}-m${idx + 1}`,
        name: st.name,
        topics: [...st.topics]
      }));
    } else {
      // Universal AI curriculum builder for ANY subject
      stages = [
        {
          id: `${slug}-m1`,
          name: `Month 1: ${cleanTitle} Foundations`,
          topics: [
            `Core Mental Models & Terminology of ${cleanTitle}`,
            `Essential Tools, Setup & Daily Workflow`,
            `Guided Beginner Exercises & Fundamentals`,
            `Foundational Concept Summary & Self-Quiz`
          ]
        },
        {
          id: `${slug}-m2`,
          name: `Month 2: Applied Practice & Real Problems`,
          topics: [
            `Intermediate Techniques & Pattern Mastery`,
            `Hands-On Mini Project #1 in ${cleanTitle}`,
            `Common Pitfalls, Debugging & Best Practices`,
            `Structured Speed & Accuracy Practice Drills`
          ]
        },
        {
          id: `${slug}-m3`,
          name: `Month 3: Capstone Project & Assessment`,
          topics: [
            `End-to-End Portfolio Capstone in ${cleanTitle}`,
            `Optimization, Review & Peer Feedback`,
            `Real-World Scenarios & Case Studies`,
            `Final Readiness Assessment & Showcase`
          ]
        }
      ];
      baseHours = 180;
    }

    return {
      isCustom: true,
      title: cleanTitle,
      baseHours,
      roleTitle,
      salaryBands,
      stages,
      sampleTasks: buildSampleTasksFromStages(cleanTitle, stages),
      sourceNote: parsedTopics.length >= 3
        ? `Analyzed ${parsedTopics.length} custom syllabus topics`
        : blueprint
        ? `Matched domain curriculum blueprint`
        : `Synthesized 3-stage mastery curriculum`
    };
  }

  function hydrateCustomCourses() {
    if (!state.customCourses || typeof state.customCourses !== 'object') {
      state.customCourses = {};
    }
    Object.entries(state.customCourses).forEach(([name, def]) => {
      TRACK_CATALOG[name] = def;
    });
    syncCourseDropdowns();
  }

  function syncCourseDropdowns() {
    const allTracks = Object.keys(TRACK_CATALOG);
    ['feas-track', 'wiz-track'].forEach(selId => {
      const sel = document.getElementById(selId);
      if (!sel) return;
      const prev = sel.value || state.goal.track;
      sel.innerHTML = allTracks.map(name => {
        const hrs = TRACK_CATALOG[name].baseHours || 200;
        const customTag = TRACK_CATALOG[name].isCustom ? ' ★' : '';
        return `<option value="${escapeHtml(name)}">${escapeHtml(name)}${customTag} (~${hrs} h)</option>`;
      }).join('');
      if (allTracks.includes(prev)) sel.value = prev;
      else if (allTracks.includes(state.goal.track)) sel.value = state.goal.track;
    });
  }

  function renderCoursesSwitcher() {
    const wrap = document.getElementById('courses-switcher-strip');
    if (!wrap) return;
    wrap.innerHTML = '';
    Object.keys(TRACK_CATALOG).forEach(name => {
      const def = TRACK_CATALOG[name];
      const isActive = state.goal.track === name;
      const pill = document.createElement('div');
      pill.className = `course-pill ${isActive ? 'active' : ''}`;
      pill.innerHTML = `
        <span class="course-pill-name">${escapeHtml(name)}</span>
        ${def.isCustom ? `<span class="course-pill-badge">AI Custom</span><button type="button" class="course-pill-del" title="Remove custom course">&times;</button>` : ''}
      `;

      pill.addEventListener('click', (e) => {
        if (e.target.classList.contains('course-pill-del')) return;
        if (state.goal.track === name) return;
        state.goal.track = name;
        generateDailyTasksForMode(state.adaptiveMode);
        addAdaptationLog(`Switched active course to "${name}" and updated daily tasks.`);
        saveState();
        syncCourseDropdowns();
        syncFeasibilityInputsFromState();
        renderAll();
        showToast('Course Switched', `Now studying ${name}. Daily tasks refreshed!`, 'success');
      });

      const delBtn = pill.querySelector('.course-pill-del');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          delete state.customCourses[name];
          delete TRACK_CATALOG[name];
          if (state.goal.track === name) {
            state.goal.track = BUILTIN_TRACK_KEYS[0];
            generateDailyTasksForMode(state.adaptiveMode);
          }
          saveState();
          syncCourseDropdowns();
          syncFeasibilityInputsFromState();
          renderAll();
          showToast('Course Removed', `Removed "${name}" from your courses.`, 'info');
        });
      }

      wrap.appendChild(pill);
    });
  }

  function initAddCourseModal() {
    const modal = document.getElementById('add-course-modal');
    const form = document.getElementById('add-course-form');
    const panel = document.getElementById('ac-analysis-panel');
    const stepsEl = document.getElementById('ac-steps-progress');
    const resultEl = document.getElementById('ac-result-box');
    const fileInput = document.getElementById('ac-file-input');
    const fileStatus = document.getElementById('ac-file-status');
    const syllabusArea = document.getElementById('ac-syllabus');

    let draftCourse = null;
    let draftFeas = null;
    let draftChosenStrategy = null;

    function openAddCourse() {
      if (panel) panel.style.display = 'none';
      if (resultEl) resultEl.style.display = 'none';
      if (fileStatus) fileStatus.textContent = '';
      draftCourse = null;
      modal?.classList.add('active');
      setTimeout(() => document.getElementById('ac-title')?.focus(), 80);
    }

    function closeAddCourse() {
      modal?.classList.remove('active');
    }

    document.getElementById('btn-open-add-course')?.addEventListener('click', openAddCourse);
    document.getElementById('btn-add-course-inline')?.addEventListener('click', openAddCourse);
    document.getElementById('btn-home-add-course')?.addEventListener('click', openAddCourse);
    document.getElementById('btn-close-add-course')?.addEventListener('click', closeAddCourse);
    modal?.addEventListener('click', (e) => { if (e.target === modal) closeAddCourse(); });

    // Example course chips
    document.querySelectorAll('.ac-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.getElementById('ac-title').value = chip.getAttribute('data-ac-example') || '';
        document.getElementById('ac-title').focus();
      });
    });

    // Real browser file upload parser (.txt, .md, .csv, .json)
    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        if (syllabusArea) syllabusArea.value = text.slice(0, 4000);
        const count = parseSyllabusTopics(text).length;
        if (fileStatus) fileStatus.textContent = `Loaded "${file.name}" (${count} topics detected).`;
      };
      reader.readAsText(file);
    });

    function renderDraftPreview() {
      if (!draftCourse || !draftFeas || !resultEl) return;
      const toneBadge = draftFeas.tone === 'danger' ? 'rose' : draftFeas.tone === 'warn' ? 'amber' : 'emerald';

      resultEl.innerHTML = `
        <div class="feas-verdict-top" style="margin-bottom:0;">
          <div>
            <span class="badge-inline ${toneBadge}">Feasibility ${draftFeas.score}% · ${escapeHtml(draftCourse.sourceNote)}</span>
            <h4 class="feas-verdict-title" style="font-size:24px;margin-top:6px;">${escapeHtml(draftFeas.verdict)}</h4>
          </div>
          <div class="mini-metric" style="border:none;padding:0;text-align:right;">
            <span class="mini-label">Effort vs Capacity</span>
            <strong class="mini-val">${draftFeas.requiredHours}h / ${draftFeas.capacityHours}h</strong>
          </div>
        </div>
        <p class="feas-analysis-copy" style="margin-bottom:0;">${escapeHtml(draftFeas.analysis)}</p>
        <div class="feas-plan-cards" id="ac-strat-list"></div>
        <div class="ac-preview-stages">
          <div class="mini-label">Generated Roadmap Preview (${draftCourse.stages.length} Milestones)</div>
          ${draftCourse.stages.map(st => `
            <div class="ac-preview-stage">
              <strong>${escapeHtml(st.name)}</strong>
              <span>${st.topics.map(t => escapeHtml(t)).join(' · ')}</span>
            </div>
          `).join('')}
        </div>
        <div class="ac-result-footer">
          <button type="button" class="btn-secondary-sm" id="btn-ac-cancel">Cancel</button>
          <button type="button" class="btn-lime-sm" id="btn-ac-activate">Save Course &amp; Activate Roadmap →</button>
        </div>
      `;

      const stratList = resultEl.querySelector('#ac-strat-list');
      draftFeas.strategies.forEach(st => {
        const active = draftChosenStrategy && draftChosenStrategy.id === st.id;
        const card = document.createElement('div');
        card.className = `feas-plan-card ${active ? 'recommended' : ''}`;
        card.style.cursor = 'pointer';
        card.innerHTML = `
          <div class="feas-plan-info">
            <strong>${escapeHtml(st.title)}</strong>
            <p>${escapeHtml(st.desc)}</p>
          </div>
          <span class="badge-inline ${active ? 'emerald' : 'blue'}">${active ? 'Selected' : 'Choose'}</span>
        `;
        card.addEventListener('click', () => {
          draftChosenStrategy = st;
          renderDraftPreview();
        });
        stratList.appendChild(card);
      });

      resultEl.querySelector('#btn-ac-cancel')?.addEventListener('click', closeAddCourse);
      resultEl.querySelector('#btn-ac-activate')?.addEventListener('click', () => {
        const courseName = draftCourse.title;
        state.customCourses[courseName] = draftCourse;
        TRACK_CATALOG[courseName] = draftCourse;

        state.goal.track = courseName;
        state.goal.skillLevel = document.getElementById('ac-skill').value;
        if (draftChosenStrategy && draftChosenStrategy.apply) {
          state.goal.dailyHours = draftChosenStrategy.apply.dailyHours;
          state.goal.deadlineMonths = draftChosenStrategy.apply.deadlineMonths;
          state.goal.strategy = draftChosenStrategy.apply.strategy;
          state.adaptiveMode = draftChosenStrategy.apply.adaptiveMode;
        }

        generateDailyTasksForMode(state.adaptiveMode);
        addAdaptationLog(`AI Analyzer created custom course "${courseName}" (${draftCourse.stages.length} stages, ${state.goal.strategy}).`);
        saveState();
        syncCourseDropdowns();
        syncFeasibilityInputsFromState();
        renderAll();
        closeAddCourse();
        switchView('view-roadmap');
        showToast('AI Roadmap Ready!', `"${courseName}" analyzed, added to your courses, and daily tasks generated.`, 'success');
      });
    }

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('ac-title').value.trim();
      if (!title) return;
      const skillLevel = document.getElementById('ac-skill').value;
      const dailyHours = parseFloat(document.getElementById('ac-hours').value) || 2.0;
      const deadlineMonths = parseInt(document.getElementById('ac-months').value, 10) || 3;
      const rawSyllabus = syllabusArea ? syllabusArea.value : '';

      // Synthesize course & temporarily mount to run shared Feasibility Engine
      draftCourse = synthesizeCustomCourse({ title, skillLevel, dailyHours, deadlineMonths, rawSyllabus });
      const prevTemp = TRACK_CATALOG[draftCourse.title];
      TRACK_CATALOG[draftCourse.title] = draftCourse;
      draftFeas = evaluateFeasibility(draftCourse.title, skillLevel, dailyHours, deadlineMonths);
      if (!prevTemp) delete TRACK_CATALOG[draftCourse.title];
      draftChosenStrategy = draftFeas.strategies.find(s => s.recommended) || draftFeas.strategies[0];

      // Show realistic staged AI analysis pipeline
      if (panel) panel.style.display = 'block';
      if (resultEl) resultEl.style.display = 'none';

      const stepTexts = [
        `1. Analyzing "${title}" scope & ${draftCourse.sourceNote.toLowerCase()}…`,
        `2. Running Goal Feasibility Engine (${skillLevel} · ${dailyHours}h/day · ${deadlineMonths} mo)…`,
        `3. Structuring ${draftCourse.stages.length}-month milestones & adaptive difficulty tiers…`,
        `4. Preparing Today's tasks & Future Self career projection…`
      ];

      stepsEl.innerHTML = stepTexts.map((txt, i) => `<div class="ac-step-line" id="ac-st-${i}">○ ${escapeHtml(txt)}</div>`).join('');

      stepTexts.forEach((txt, i) => {
        setTimeout(() => {
          const line = document.getElementById(`ac-st-${i}`);
          if (line) {
            line.classList.add('done');
            line.textContent = `✓ ${txt.replace('…', '')}`;
          }
          if (i === stepTexts.length - 1) {
            if (resultEl) {
              resultEl.style.display = 'flex';
              renderDraftPreview();
            }
          }
        }, 220 * (i + 1));
      });
    });
  }

  /* ========================================================================
     11. BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateCustomCourses();
    initThemePicker();
    initAddCourseModal();
    syncFeasibilityInputsFromState();
    bindEvents();
    updateTimerDisplay();
    renderAll();
    switchView(state.activeView || 'view-home');
  });
})();
