/**
 * Comrade — Shared Auth, Session Guard & Theme Helper
 * Used across login.html, admin-login.html, index.html, and admin.html
 */

(function () {
  'use strict';

  const SESSION_KEY = 'comrade_session';
  const USERS_DB_KEY = 'comrade_users_db';
  const APP_STATE_KEY = 'comrade_os_v2_state';
  const THEME_KEY = 'comrade_theme_v2';
  const DEFAULT_BG = '#f6ede4';

  const DEFAULT_USERS = [
    {
      id: 'usr_adi_01',
      name: 'Aditya Sharma',
      email: 'aditya@student.dev',
      password: 'student123',
      niche: 'Web Dev Learner',
      track: 'Full-Stack Development',
      plan: 'Pro',
      streak: 4,
      discipline: 88,
      missedDays: 0,
      partner: 'Rahul Kapoor (Mentor)'
    },
    {
      id: 'usr_priya_02',
      name: 'Priya Nair',
      email: 'priya@student.dev',
      password: 'student123',
      niche: 'DSA Learner',
      track: 'DSA & Problem Solving',
      plan: 'Pro',
      streak: 0,
      discipline: 54,
      missedDays: 3,
      partner: 'Meera Nair (Parent)'
    },
    {
      id: 'usr_rohan_03',
      name: 'Rohan Verma',
      email: 'rohan@student.dev',
      password: 'student123',
      niche: 'Placement Prep Student',
      track: 'Placement Preparation',
      plan: 'Free',
      streak: 0,
      discipline: 38,
      missedDays: 5,
      partner: 'Karan Mehta (Friend)'
    },
    {
      id: 'usr_ananya_04',
      name: 'Ananya Gupta',
      email: 'ananya@student.dev',
      password: 'student123',
      niche: 'AI / ML Student',
      track: 'Machine Learning',
      plan: 'Pro',
      streak: 11,
      discipline: 94,
      missedDays: 0,
      partner: 'Dr. S. Iyer (Mentor)'
    },
    {
      id: 'usr_kabir_05',
      name: 'Kabir Joshi',
      email: 'kabir@student.dev',
      password: 'student123',
      niche: 'Web Dev Learner',
      track: 'Full-Stack Development',
      plan: 'Free',
      streak: 0,
      discipline: 62,
      missedDays: 2,
      partner: 'Vikram Joshi (Parent)'
    }
  ];

  const ADMIN_CREDENTIALS = {
    email: 'admin@comrade.ai',
    password: 'admin123',
    accessCode: 'COMRADE-ADMIN',
    name: 'System Administrator'
  };

  function getUsers() {
    try {
      const raw = localStorage.getItem(USERS_DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(DEFAULT_USERS));
    return JSON.parse(JSON.stringify(DEFAULT_USERS));
  }

  function saveUsers(users) {
    try {
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
    } catch (_) {}
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(session) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch (_) {}
  }

  function clearSession() {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function getInitials(name) {
    const parts = (name || 'U').trim().split(/\s+/);
    return parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  }

  function syncUserIntoWorkspace(userObj) {
    try {
      const raw = localStorage.getItem(APP_STATE_KEY);
      const st = raw ? JSON.parse(raw) : {};
      st.user = {
        ...(st.user || {}),
        user_id: userObj.id || 'usr_01',
        name: (userObj.name || 'Student').split(' ')[0],
        initials: getInitials(userObj.name),
        email: userObj.email,
        niche: userObj.niche || 'Coding Student',
        plan: userObj.plan || 'Pro'
      };
      if (userObj.track) {
        st.goal = { ...(st.goal || {}), track: userObj.track };
      }
      st.activeView = 'view-home';
      localStorage.setItem(APP_STATE_KEY, JSON.stringify(st));
    } catch (_) {}
  }

  function loginUser(email, password) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const users = getUsers();
    const found = users.find(u => u.email.toLowerCase() === cleanEmail);
    if (!found) {
      return { ok: false, error: 'No student account found with that email.' };
    }
    if (found.password !== password) {
      return { ok: false, error: 'Incorrect password. Try student123 for demo accounts.' };
    }
    setSession({
      role: 'user',
      id: found.id,
      name: found.name,
      email: found.email,
      signedInAt: new Date().toISOString()
    });
    syncUserIntoWorkspace(found);
    return { ok: true, user: found };
  }

  function registerUser({ name, email, password, track }) {
    const cleanName = (name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    if (!cleanName || !cleanEmail || !password || password.length < 4) {
      return { ok: false, error: 'Please fill all fields (password min. 4 characters).' };
    }
    if (cleanEmail === ADMIN_CREDENTIALS.email) {
      return { ok: false, error: 'That email is reserved for administrator access.' };
    }
    const users = getUsers();
    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }
    const nicheMap = {
      'Full-Stack Development': 'Web Dev Learner',
      'DSA & Problem Solving': 'DSA Learner',
      'Machine Learning': 'AI / ML Student',
      'Placement Preparation': 'Placement Prep Student'
    };
    const newUser = {
      id: 'usr_' + Date.now().toString(36),
      name: cleanName,
      email: cleanEmail,
      password,
      niche: nicheMap[track] || 'Coding Student',
      track: track || 'Full-Stack Development',
      plan: 'Pro',
      streak: 1,
      discipline: 100,
      missedDays: 0,
      partner: 'Not assigned yet'
    };
    users.unshift(newUser);
    saveUsers(users);
    setSession({
      role: 'user',
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      signedInAt: new Date().toISOString()
    });
    syncUserIntoWorkspace(newUser);
    return { ok: true, user: newUser };
  }

  function loginAdmin(email, password, accessCode) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanCode = (accessCode || '').trim().toUpperCase();
    if (cleanEmail !== ADMIN_CREDENTIALS.email) {
      return { ok: false, error: 'Unrecognized administrator email.' };
    }
    if (password !== ADMIN_CREDENTIALS.password) {
      return { ok: false, error: 'Invalid administrator password.' };
    }
    if (cleanCode && cleanCode !== ADMIN_CREDENTIALS.accessCode) {
      return { ok: false, error: 'Invalid admin access key.' };
    }
    setSession({
      role: 'admin',
      name: ADMIN_CREDENTIALS.name,
      email: ADMIN_CREDENTIALS.email,
      signedInAt: new Date().toISOString()
    });
    return { ok: true };
  }

  function requireRole(expectedRole, redirectUrl) {
    const sess = getSession();
    if (!sess || sess.role !== expectedRole) {
      window.location.replace(redirectUrl);
      return null;
    }
    return sess;
  }

  function signOut(redirectUrl) {
    clearSession();
    window.location.href = redirectUrl || 'login.html';
  }

  /* ---- Shared Day / Night Mode Helper (User & Admin Pages Only) ---- */
  const MODE_KEY = 'comrade_mode';
  const DAY_BG = '#f6ede4';
  const NIGHT_BG = '#0a1511';

  function applyDayNightMode(mode, persist = true) {
    const isNight = mode === 'night';
    document.documentElement.style.setProperty('--bg', isNight ? NIGHT_BG : DAY_BG);
    document.documentElement.setAttribute('data-tone', isNight ? 'dark' : 'light');

    const iconEl = document.getElementById('mode-toggle-icon');
    const labelEl = document.getElementById('mode-toggle-label');
    if (iconEl) iconEl.textContent = isNight ? '☀' : '☾';
    if (labelEl) labelEl.textContent = isNight ? 'Day' : 'Night';

    if (persist) {
      try { localStorage.setItem(MODE_KEY, isNight ? 'night' : 'day'); } catch (_) {}
    }
  }

  function initDayNightToggle() {
    let saved = 'day';
    try {
      if (localStorage.getItem(MODE_KEY) === 'night') saved = 'night';
    } catch (_) {}
    applyDayNightMode(saved, false);

    document.getElementById('btn-mode-toggle')?.addEventListener('click', () => {
      const currentDark = document.documentElement.getAttribute('data-tone') === 'dark';
      applyDayNightMode(currentDark ? 'day' : 'night', true);
    });
  }

  window.ComradeAuth = {
    getUsers,
    saveUsers,
    getSession,
    setSession,
    clearSession,
    loginUser,
    registerUser,
    loginAdmin,
    requireRole,
    signOut,
    applyDayNightMode,
    initDayNightToggle,
    initThemePopover: initDayNightToggle,
    ADMIN_CREDENTIALS
  };
})();
