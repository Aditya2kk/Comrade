/* Login & signup page interactions */

(function () {
  'use strict';

  function initCursorAndParallax() {
    const glow = document.getElementById('cursor-glow');
    const arc1 = document.querySelector('.bg-arc-1');
    const arc2 = document.querySelector('.bg-arc-2');

    window.addEventListener('mousemove', (e) => {
      if (glow) {
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      if (arc1) arc1.style.transform = `translate3d(${-nx * 28}px, ${-ny * 22}px, 0)`;
      if (arc2) arc2.style.transform = `translate3d(${nx * 24}px, ${ny * 20}px, 0)`;
    }, { passive: true });
  }

  function initPasswordToggles() {
    document.querySelectorAll('[data-toggle-pass]').forEach(btn => {
      btn.addEventListener('click', () => {
        const input = document.getElementById(btn.getAttribute('data-toggle-pass'));
        if (!input) return;
        const isPass = input.type === 'password';
        input.type = isPass ? 'text' : 'password';
        btn.textContent = isPass ? 'Hide' : 'Show';
      });
    });
  }

  function showSuccessAndRedirect(title, subtitle, targetUrl) {
    const overlay = document.getElementById('success-overlay');
    const tEl = document.getElementById('success-title');
    const sEl = document.getElementById('success-sub');
    if (tEl) tEl.textContent = title;
    if (sEl) sEl.textContent = subtitle;
    if (overlay) {
      overlay.classList.add('active');
      setTimeout(() => { window.location.href = targetUrl; }, 680);
    } else {
      window.location.href = targetUrl;
    }
  }

  function showErr(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('visible');
    void el.offsetWidth; // retrigger shake animation
    el.classList.add('visible');
  }

  function clearErr(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = '';
    el.classList.remove('visible');
  }

  /* ---- 60 FPS Interactive Neural Constellation Canvas inside Sliding Curtain ---- */
  function initNeuralCurtainCanvas() {
    const canvas = document.getElementById('curtain-neural-canvas');
    const curtain = document.getElementById('portal-curtain');
    if (!canvas || !curtain) return { pulse: () => {} };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { pulse: () => {} };

    let w = 0, h = 0;
    const pointer = { x: -999, y: -999, active: false };
    const ripples = [];
    const NODE_COUNT = 34;
    const nodes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = curtain.clientWidth || 480;
      h = curtain.clientHeight || 545;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        r: 1.6 + Math.random() * 2.1,
        lime: i % 3 === 0
      });
    }

    curtain.addEventListener('mousemove', (e) => {
      const rect = curtain.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    curtain.addEventListener('mouseleave', () => {
      pointer.active = false;
    });

    function triggerPulse() {
      ripples.push({ x: w / 2, y: h / 2, r: 16, alpha: 0.9 });
      nodes.forEach(n => {
        const dx = n.x - w / 2;
        const dy = n.y - h / 2;
        const d = Math.hypot(dx, dy) || 1;
        n.vx += (dx / d) * 1.4;
        n.vy += (dy / d) * 1.4;
      });
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);

      // Expanding ripple rings on Student <-> Admin slide
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 5.5;
        rp.alpha *= 0.95;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(214, 248, 41, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
        if (rp.alpha < 0.03) ripples.splice(i, 1);
      }

      // Move & dampen nodes
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.vx *= 0.992;
        n.vy *= 0.992;
        if (Math.abs(n.vx) < 0.14) n.vx += (Math.random() - 0.5) * 0.16;
        if (Math.abs(n.vy) < 0.14) n.vy += (Math.random() - 0.5) * 0.16;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        n.x = Math.max(0, Math.min(w, n.x));
        n.y = Math.max(0, Math.min(h, n.y));
      }

      // Draw luminous connecting filaments
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 118) {
            const alpha = (1 - dist / 118) * 0.34;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = (a.lime || b.lime)
              ? `rgba(214, 248, 41, ${alpha.toFixed(3)})`
              : `rgba(40, 180, 99, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Interactive cursor filament magnet
        if (pointer.active) {
          const a = nodes[i];
          const pdist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pdist < 145) {
            const alpha = (1 - pdist / 145) * 0.65;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(214, 248, 41, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      }

      // Draw glowing nodes
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.lime ? 'rgba(214, 248, 41, 0.9)' : 'rgba(40, 180, 99, 0.85)';
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
    return { pulse: triggerPulse };
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCursorAndParallax();
    initPasswordToggles();

    const neural = initNeuralCurtainCanvas();
    const stage = document.getElementById('portal-stage');
    const isDualMode = stage && !stage.classList.contains('single-mode');

    // Sliding Curtain Logic between Student Portal <-> Admin Portal
    if (isDualMode) {
      const kicker = document.getElementById('curtain-kicker');
      const title = document.getElementById('curtain-title');
      const desc = document.getElementById('curtain-desc');
      const sat1 = document.getElementById('sat-label-1');
      const sat2 = document.getElementById('sat-label-2');
      const sat3 = document.getElementById('sat-label-3');
      const switchBtn = document.getElementById('btn-curtain-switch');

      function setPortal(role, firePulse) {
        const isAdmin = role === 'admin';
        stage.classList.toggle('is-admin', isAdmin);
        if (firePulse) neural.pulse();

        if (isAdmin) {
          if (kicker) kicker.textContent = 'Restricted Access';
          if (title) title.innerHTML = 'Administrator <span>Portal</span>';
          if (desc) desc.textContent = 'Authorized personnel only. Sign in with your administrator credentials and access key.';
          if (switchBtn) switchBtn.textContent = '← Student Login';
        } else {
          if (kicker) kicker.textContent = 'Student Workspace · AI Mentor';
          if (title) title.innerHTML = 'Gateway To <span>Your</span> Discipline';
          if (desc) desc.textContent = 'Track daily tasks, check goal feasibility, adapt your roadmap dynamically, and stay consistent.';
          if (sat1) sat1.textContent = 'AI Roadmap';
          if (sat2) sat2.textContent = 'Voice Mentor';
          if (sat3) sat3.textContent = 'Streak Guard';
          if (switchBtn) switchBtn.textContent = 'Go to Admin Login →';
        }
      }

      switchBtn?.addEventListener('click', () => {
        setPortal(stage.classList.contains('is-admin') ? 'student' : 'admin', true);
      });

      const params = new URLSearchParams(window.location.search);
      if (params.get('role') === 'admin' || stage.getAttribute('data-initial-role') === 'admin') {
        setPortal('admin', false);
      }
    }

    // Student Sign-in / Sign-up Sub-Tabs
    const signinForm = document.getElementById('user-signin-form');
    const signupForm = document.getElementById('user-signup-form');
    document.querySelectorAll('[data-student-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        clearErr('student-error');
        document.querySelectorAll('[data-student-tab]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const mode = tab.getAttribute('data-student-tab');
        signinForm?.classList.toggle('hidden-form', mode !== 'signin');
        signupForm?.classList.toggle('hidden-form', mode !== 'signup');
      });
    });

    // Demo Fill Buttons
    document.getElementById('btn-fill-demo-user')?.addEventListener('click', () => {
      clearErr('student-error');
      const e = document.getElementById('signin-email');
      const p = document.getElementById('signin-password');
      if (e) e.value = 'aditya@student.dev';
      if (p) p.value = 'student123';
    });

    document.getElementById('btn-fill-demo-admin')?.addEventListener('click', () => {
      clearErr('admin-error');
      const e = document.getElementById('admin-email');
      const p = document.getElementById('admin-password');
      const k = document.getElementById('admin-code');
      if (e) e.value = 'admin@comrade.ai';
      if (p) p.value = 'admin123';
      if (k) k.value = 'COMRADE-ADMIN';
    });

    // Student Sign-in Submit
    signinForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErr('student-error');
      const res = window.ComradeAuth.loginUser(
        document.getElementById('signin-email').value,
        document.getElementById('signin-password').value
      );
      if (!res.ok) return showErr('student-error', res.error);
      showSuccessAndRedirect('Welcome Back!', `Opening ${res.user.name}'s workspace…`, 'dashboard.html');
    });

    // Student Sign-up Submit
    signupForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErr('student-error');
      const res = window.ComradeAuth.registerUser({
        name: document.getElementById('signup-name').value,
        email: document.getElementById('signup-email').value,
        track: document.getElementById('signup-track').value,
        password: document.getElementById('signup-password').value
      });
      if (!res.ok) return showErr('student-error', res.error);
      showSuccessAndRedirect('Account Created!', 'Building your AI study workspace…', 'dashboard.html');
    });

    // Admin Sign-in Submit
    document.getElementById('admin-signin-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErr('admin-error');
      const res = window.ComradeAuth.loginAdmin(
        document.getElementById('admin-email').value,
        document.getElementById('admin-password').value,
        document.getElementById('admin-code').value
      );
      if (!res.ok) return showErr('admin-error', res.error);
      showSuccessAndRedirect('Admin Verified', 'Opening Comrade Admin Console…', 'admin.html');
    });
  });
})();
