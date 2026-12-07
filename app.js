(() => {
  const STORAGE_KEY = "lspd_portal_state_v2";

  const CRITERIA = [
    { key: "discipline", label: "الانضباط والالتزام" },
    { key: "fieldwork", label: "التعامل الميداني والاحترافية" },
    { key: "response", label: "سرعة الاستجابة والبلاغات" },
    { key: "teamwork", label: "العمل الجماعي والتواصل" },
    { key: "reports", label: "جودة التقارير والأدلة" }
  ];

  const OFFICER_NAMES = [
    "Saad Hazza",
    "JEHAD ASIRI",
    "Faisal Aljhny",
    "Carlos Rivera",
    "SULTAN ALANSARI",
    "Jehad Basem",
    "Nawaf Nasser",
    "Ahmed Mansy",
    "Fahad AlOtaibi",
    "Fhdy Fahad",
    "Nawaf Alzahrani",
    "Saad Mohammed",
    "Saud Alirshede",
    "Hank Hoover",
    "Muteb Mansour",
    "Abdullah Naif",
    "Rakan AlSalem",
    "Dhiab Khalfan",
    "Abdullah Mubarak",
    "Nawaf Alharbi",
    "Suhail Mubark",
    "Mohammed Alharbi",
    "Ethan Winters",
    "Osama Alqahtani",
    "Mohammed Alzahrani",
    "Hasan Alsharif",
    "Musab Shamshoun",
    "Alwaleed Khalid",
    "Tamim ali",
    "Mithaq Al-Otaibi",
    "Ziyad AlAhmari",
    "dhaydan altamimi",
    "Thabit Bnjabal"
  ];

  const DEFAULT_OFFICERS = OFFICER_NAMES.map((name, index) => {
    const slot = index + 1;
    const badgeNum = 100 + slot;
    let defaultRank = "Officer I";
    if (slot === 1) defaultRank = "Sergeant";
    else if (slot === 2) defaultRank = "Senior Officer";
    else if (slot <= 5) defaultRank = "Officer III";
    else if (slot <= 10) defaultRank = "Officer II";

    return {
      id: `officer-${slot}`,
      slot,
      name,
      badge: `#${badgeNum}`,
      rank: defaultRank,
      status: "في الخدمة",
      unit: "الدوريات الأمنية",
      extraHours: 0,
      notes: `سجل وملاحظات العسكري ${name} — يمكنك تعديل هذه المساحة وحفظها.`
    };
  });

  const DEFAULT_EVALUATIONS = [
    {
      id: "eval-seed-1",
      officerId: "officer-1",
      evaluator: "القيادة العليا",
      tag: "أداء متميز",
      hours: 8,
      scores: { discipline: 5, fieldwork: 5, response: 4, teamwork: 5, reports: 5 },
      comment: "انضباط عالٍ ومتابعة ممتازة للبلاغات الميدانية.",
      createdAt: "2026-12-06 21:30"
    },
    {
      id: "eval-seed-2",
      officerId: "officer-2",
      evaluator: "مشرف النوبة",
      tag: "أداء متميز",
      hours: 6,
      scores: { discipline: 5, fieldwork: 4, response: 5, teamwork: 5, reports: 4 },
      comment: "سرعة استجابة مميزة وتنسيق رائع مع الدوريات.",
      createdAt: "2026-12-06 22:15"
    }
  ];

  const DEFAULT_OFFICER_OF_MONTH = {
    officerId: "officer-1",
    period: "ديسمبر 2026",
    reason: "أعلى مستوى انضباط والتزام في المهام الميدانية."
  };

  const DEFAULT_HIERARCHY = [
    { id: "hier-1", role: "Police Chief", name: "Abdullah Turki", tier: "command" },
    { id: "hier-2", role: "Deputy Police Chief", name: "JAX lee", tier: "command" },
    { id: "hier-3", role: "Watch Commander", name: "MAKHDUR SHICHI", tier: "command" },
    { id: "hier-4", role: "Echo Leader", name: "Saad Hazza", tier: "leader" },
    { id: "hier-5", role: "Echo co-Leader", name: "JEHAD ASIRI", tier: "leader" },
    { id: "hier-6", role: "Echo Management", name: "Faisal Aljhny", tier: "management" },
    { id: "hier-7", role: "Echo Management", name: "Carlos Rivera", tier: "management" },
    { id: "hier-8", role: "Echo Management", name: "Jehad Basem", tier: "management" },
    { id: "hier-9", role: "Echo Management", name: "Ahmed Mansy", tier: "management" }
  ];

  const SESSION_KEY = "lspd_portal_session_v1";

  const DEFAULT_ACCOUNTS = [
    { id: "acc-1", username: "1.gl", password: "123456", role: "admin", note: "حساب الإدارة" },
    { id: "acc-2", username: "d9li", password: "123456", role: "member", note: "حساب عضو" }
  ];

  const DEFAULT_RANKS = [
    "Cadet",
    "Solo Cadet",
    "Officer I",
    "Officer II",
    "Officer III",
    "Senior Officer",
    "Sergeant",
    "Lieutenant",
    "Captain",
    "Commander"
  ];

  function normalizeRank(rank) {
    return String(rank || "Officer I").split("|")[0].trim() || "Officer I";
  }

  function createDefaultState() {
    return {
      officers: structuredClone(DEFAULT_OFFICERS),
      evaluations: structuredClone(DEFAULT_EVALUATIONS),
      officerOfMonth: structuredClone(DEFAULT_OFFICER_OF_MONTH),
      attendanceSessions: [],
      officerRecords: [],
      hierarchy: structuredClone(DEFAULT_HIERARCHY),
      promotionReqs: {},
      ranks: structuredClone(DEFAULT_RANKS),
      accounts: structuredClone(DEFAULT_ACCOUNTS)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.officers) || !Array.isArray(parsed.evaluations)) {
        return createDefaultState();
      }
      parsed.officers.forEach((o) => {
        o.rank = normalizeRank(o.rank);
      });
      if (!parsed.officerOfMonth) {
        parsed.officerOfMonth = structuredClone(DEFAULT_OFFICER_OF_MONTH);
      }
      if (!Array.isArray(parsed.attendanceSessions)) {
        parsed.attendanceSessions = [];
      }
      if (!Array.isArray(parsed.officerRecords)) {
        parsed.officerRecords = [];
      }
      if (!Array.isArray(parsed.hierarchy) || parsed.hierarchy.length === 0) {
        parsed.hierarchy = structuredClone(DEFAULT_HIERARCHY);
      }
      if (!parsed.promotionReqs || typeof parsed.promotionReqs !== "object") {
        parsed.promotionReqs = {};
      }
      if (!Array.isArray(parsed.ranks) || parsed.ranks.length === 0) {
        parsed.ranks = structuredClone(DEFAULT_RANKS);
      } else if (!parsed.ranks.includes("Solo Cadet")) {
        const cadetIdx = parsed.ranks.indexOf("Cadet");
        if (cadetIdx !== -1) parsed.ranks.splice(cadetIdx + 1, 0, "Solo Cadet");
        else parsed.ranks.unshift("Solo Cadet");
      }
      if (!Array.isArray(parsed.accounts) || parsed.accounts.length === 0) {
        parsed.accounts = structuredClone(DEFAULT_ACCOUNTS);
      }
      return parsed;
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  let currentUser = null;

  function loadSessionUser() {
    // Always require a fresh login when the site is opened.
    try { localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
    return null;
    // eslint-disable-next-line no-unreachable
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      const found = (state.accounts || []).find(
        (acc) => acc.username.toLowerCase() === String(saved?.username || "").toLowerCase()
      );
      return found ? { id: found.id, username: found.username, role: found.role } : null;
    } catch {
      return null;
    }
  }

  function saveSessionUser(user) {
    currentUser = user;
    try {
      if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      else localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  function isAdmin() {
    return Boolean(currentUser && currentUser.role === "admin");
  }

  currentUser = loadSessionUser();
  let currentView = "welcome";
  let activeOfficerId = state.officers[0]?.id || "officer-1";
  let sidebarSearchQuery = "";
  let welcomeStatusFilter = "all";
  let attChecklistQuery = "";
  let attSummaryQuery = "";
  let attDraftRecords = {};
  let attDraftReasons = {};
  let draftRatings = {
    discipline: 5,
    fieldwork: 5,
    response: 5,
    teamwork: 5,
    reports: 5
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text ?? "");
    return div.innerHTML;
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "OF";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function calcEvalAvg(scores) {
    const vals = CRITERIA.map((c) => Number(scores?.[c.key] || 0));
    const sum = vals.reduce((acc, v) => acc + v, 0);
    return sum / CRITERIA.length;
  }

  function getOfficerEvaluations(officerId) {
    return state.evaluations.filter((ev) => ev.officerId === officerId);
  }

  function getOfficerAverage(officerId) {
    const list = getOfficerEvaluations(officerId);
    if (list.length === 0) return null;
    const total = list.reduce((acc, ev) => acc + calcEvalAvg(ev.scores), 0);
    return total / list.length;
  }

  function getOfficerAttendanceStats(officerId) {
    let present = 0;
    let absent = 0;
    let excused = 0;
    const excusedReasons = [];
    state.attendanceSessions.forEach((session) => {
      const status = session.records?.[officerId];
      if (status === "present") present += 1;
      else if (status === "absent") absent += 1;
      else if (status === "excused") {
        excused += 1;
        const reason = session.reasons?.[officerId];
        if (reason) excusedReasons.push(reason);
      }
    });
    const total = present + absent + excused;
    const countedTotal = present + absent;
    const rate = countedTotal > 0 ? Math.round((present / countedTotal) * 100) : null;
    return { present, absent, excused, excusedReasons, total, rate };
  }

  function formatHours(val) {
    const num = Number(val || 0);
    return Number.isInteger(num) ? String(num) : num.toFixed(1);
  }

  function getOfficerTotalHours(officerId) {
    const officer = state.officers.find((o) => o.id === officerId);
    const extra = Number(officer?.extraHours || 0);
    const evalHours = getOfficerEvaluations(officerId).reduce(
      (acc, ev) => acc + Number(ev.hours || 0),
      0
    );
    return Math.max(0, extra + evalHours);
  }

  function getOfficerBestScore(officerId) {
    const evals = getOfficerEvaluations(officerId);
    const avg = getOfficerAverage(officerId);
    const hours = getOfficerTotalHours(officerId);
    const evalPoints = (avg !== null ? avg : 0) * 10;
    const totalScore = Number((evalPoints + hours).toFixed(1));
    return {
      totalScore,
      avg,
      hours,
      evalCount: evals.length
    };
  }

  function getTopBestOfficer() {
    let best = null;
    state.officers.forEach((o) => {
      const stats = getOfficerBestScore(o.id);
      if (stats.evalCount === 0 && stats.hours === 0) return;
      if (
        !best ||
        stats.totalScore > best.stats.totalScore ||
        (stats.totalScore === best.stats.totalScore && stats.hours > best.stats.hours) ||
        (stats.totalScore === best.stats.totalScore &&
          stats.hours === best.stats.hours &&
          (stats.avg || 0) > (best.stats.avg || 0))
      ) {
        best = { officer: o, stats };
      }
    });
    return best;
  }

  function getRanksList() {
    if (!Array.isArray(state.ranks) || state.ranks.length === 0) {
      state.ranks = structuredClone(DEFAULT_RANKS);
    }
    return state.ranks;
  }

  function getNextRank(currentRank) {
    const ranks = getRanksList();
    const idx = ranks.indexOf(normalizeRank(currentRank));
    if (idx === -1 || idx >= ranks.length - 1) return null;
    return ranks[idx + 1];
  }

  function isOfficerPromotionReady(officerId) {
    const best = getOfficerBestScore(officerId);
    const att = getOfficerAttendanceStats(officerId);
    return best.avg !== null && best.avg >= 4.5 && (best.hours >= 8 || att.present >= 2);
  }

  function startLiveTacticalClock() {
    const el = document.getElementById("liveTacticalClock");
    if (!el) return;
    const tick = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const ss = String(now.getSeconds()).padStart(2, "0");
      el.textContent = `${hh}:${mm}:${ss}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  function showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast";
    if (String(message).startsWith("🎉 ")) {
      toast.innerHTML = '<i class="fa-solid fa-champagne-glasses" aria-hidden="true"></i> ';
      toast.appendChild(document.createTextNode(String(message).slice(3)));
    } else {
      toast.textContent = message;
    }
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  function formatNow() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    return `${y}-${m}-${d} ${hh}:${mm}`;
  }

  // Echo Splash Gate & Login Gate
  const echoGateEl = document.getElementById("echoIntroGate");
  const echoEnterBtn = document.getElementById("echoEnterBtn");
  const loginGateEl = document.getElementById("loginGate");
  const loginFormEl = document.getElementById("loginForm");
  const loginErrorEl = document.getElementById("loginErrorMsg");
  const appShellEl = document.getElementById("appShell");

  function applyRoleUI() {
    const admin = isAdmin();
    document.body.classList.toggle("role-admin", admin);
    document.body.classList.toggle("role-member", !admin);

    document.getElementById("currentUserNameLabel").textContent = currentUser ? currentUser.username : "—";
    const roleBadge = document.getElementById("currentUserRoleBadge");
    roleBadge.textContent = admin ? "إدارة" : "عضو";
    roleBadge.classList.toggle("is-admin", admin);
    document.getElementById("portalModeHint").textContent = admin
      ? "صلاحية الإدارة الكاملة (تعديل وإدارة الحسابات)"
      : "وضع الأعضاء (عرض البيانات فقط بدون تعديل)";
  }

  function unlockPortal(targetView = "welcome") {
    echoGateEl.classList.add("is-hidden");
    loginGateEl.classList.add("is-hidden");
    appShellEl.classList.remove("is-locked");
    applyRoleUI();
    navigateTo(targetView);
  }

  function enterPortalFromEcho() {
    echoGateEl.classList.add("is-hidden");
    if (currentUser) {
      unlockPortal("welcome");
    } else {
      loginGateEl.classList.remove("is-hidden");
      setTimeout(() => document.getElementById("loginUsernameInput").focus(), 40);
    }
  }

  echoEnterBtn.addEventListener("click", enterPortalFromEcho);

  function authenticateUser(username, password) {
    const cleanUser = String(username || "").trim().toLowerCase();
    const cleanPass = String(password || "");
    return (state.accounts || []).find(
      (acc) => acc.username.toLowerCase() === cleanUser && acc.password === cleanPass
    );
  }

  loginFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsernameInput").value;
    const password = document.getElementById("loginPasswordInput").value;
    const matched = authenticateUser(username, password);

    if (!matched) {
      loginErrorEl.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة.";
      loginErrorEl.style.display = "block";
      return;
    }

    loginErrorEl.style.display = "none";
    document.getElementById("loginPasswordInput").value = "";
    saveSessionUser({ id: matched.id, username: matched.username, role: matched.role });
    unlockPortal("welcome");
    showToast(`أهلاً بك ${matched.username} (${matched.role === "admin" ? "إدارة" : "عضو"})`);
  });

  // Mobile sidebar helpers
  const sidebarEl = document.getElementById("sidebar");
  const backdropEl = document.getElementById("sidebarBackdrop");
  const menuToggleBtn = document.getElementById("menuToggleBtn");

  function closeMobileMenu() {
    sidebarEl.classList.remove("open");
    backdropEl.classList.remove("open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
  }

  function toggleMobileMenu() {
    const isOpen = sidebarEl.classList.toggle("open");
    backdropEl.classList.toggle("open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  menuToggleBtn.addEventListener("click", toggleMobileMenu);
  backdropEl.addEventListener("click", closeMobileMenu);

  // Navigation
  function navigateTo(view, officerId = null) {
    currentView = view;
    document.querySelectorAll(".rail-btn[data-jump-view]").forEach((l) => {
      l.classList.toggle("active", l.getAttribute("data-jump-view") === view);
    });
    if (officerId) {
      activeOfficerId = officerId;
    }

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.remove("active");
    });

    if (view === "welcome") {
      document.getElementById("view-welcome").classList.add("active");
      renderWelcomeView();
    } else if (view === "officer") {
      document.getElementById("view-officer").classList.add("active");
      renderOfficerView();
    } else if (view === "evaluations") {
      document.getElementById("view-evaluations").classList.add("active");
      renderEvaluationsView();
    } else if (view === "attendance") {
      document.getElementById("view-attendance").classList.add("active");
      renderAttendanceView();
    } else if (view === "hierarchy") {
      document.getElementById("view-hierarchy").classList.add("active");
      renderHierarchyView();
    } else if (view === "promotions") {
      document.getElementById("view-promotions").classList.add("active");
      renderPromotionsView();
    } else if (view === "admin") {
      if (!isAdmin()) {
        openAdminSwitchModal();
        return;
      }
      document.getElementById("view-admin").classList.add("active");
      renderAdminView();
    }

    renderSidebar();
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Render Sidebar
  function renderSidebar() {
    const officersNavList = document.getElementById("officersNavList");
    officersNavList.innerHTML = "";
    document.getElementById("sidebarOfficersCount").textContent = String(state.officers.length);

    const query = sidebarSearchQuery.trim().toLowerCase();
    const filteredOfficers = query
      ? state.officers.filter(
          (o) =>
            o.name.toLowerCase().includes(query) ||
            o.badge.toLowerCase().includes(query)
        )
      : state.officers;

    if (filteredOfficers.length === 0) {
      officersNavList.innerHTML = `<div class="empty-state" style="padding:12px;font-size:0.8rem;">لا يوجد اسم مطابق</div>`;
    } else {
      filteredOfficers.forEach((officer) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isActive = currentView === "officer" && activeOfficerId === officer.id;
        btn.className = `nav-item${isActive ? " active" : ""}`;
        btn.innerHTML = `
          <span class="nav-avatar-mini">${escapeHtml(getInitials(officer.name))}</span>
          <span class="nav-text nav-text-ltr">${escapeHtml(officer.name)}</span>
          <span class="nav-slot-badge">${escapeHtml(officer.badge)}</span>
        `;
        btn.addEventListener("click", () => navigateTo("officer", officer.id));
        officersNavList.appendChild(btn);
      });
    }

    const readyCount = state.officers.filter((o) => getOfficerPromoReq(o).status === "ready").length;
    document.getElementById("nav-welcome").classList.toggle("active", currentView === "welcome");
    document.getElementById("nav-evaluations").classList.toggle("active", currentView === "evaluations");
    document.getElementById("nav-attendance").classList.toggle("active", currentView === "attendance");
    document.getElementById("nav-hierarchy").classList.toggle("active", currentView === "hierarchy");
    document.getElementById("nav-promotions").classList.toggle("active", currentView === "promotions");
    document.getElementById("totalEvalCountBadge").textContent = String(state.evaluations.length);
    document.getElementById("totalAttendanceBadge").textContent = String(state.attendanceSessions.length);
    document.getElementById("hierarchyCountBadge").textContent = String((state.hierarchy || []).length);
    document.getElementById("promoReadyCountBadge").textContent = String(readyCount);
  }

  // Render Welcome Roster Preview & Command Stats
  function renderWelcomeView() {
    const onDutyCount = state.officers.filter(
      (o) => o.status === "في الخدمة" || o.status === "مهمة ميدانية"
    ).length;
    document.getElementById("statOnDutyCount").textContent = `${onDutyCount} / ${state.officers.length}`;
    document.getElementById("statTotalEvalsCount").textContent = String(state.evaluations.length);
    document.getElementById("statTotalSessionsCount").textContent = String(state.attendanceSessions.length);

    const ootm = state.officerOfMonth || DEFAULT_OFFICER_OF_MONTH;
    const ootmOfficer = state.officers.find((o) => o.id === ootm.officerId);
    document.getElementById("statOotmName").textContent = ootmOfficer ? ootmOfficer.name : "—";

    const filtered = state.officers.filter((o) => {
      if (welcomeStatusFilter === "all") return true;
      if (welcomeStatusFilter === "خارج الخدمة") {
        return o.status === "خارج الخدمة" || o.status === "إجازة";
      }
      return o.status === welcomeStatusFilter;
    });

    const grid = document.getElementById("welcomeRosterGrid");
    document.getElementById("welcomeRosterCount").textContent = `${filtered.length} عسكري`;
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">لا يوجد عساكر بهذه الحالة حالياً.</div>`;
      return;
    }

    filtered.forEach((officer) => {
      const avg = getOfficerAverage(officer.id);
      const card = document.createElement("button");
      card.type = "button";
      card.className = "preview-officer-card";
      card.innerHTML = `
        <div class="preview-avatar">${escapeHtml(getInitials(officer.name))}</div>
        <div class="preview-info">
          <div class="preview-name">${escapeHtml(officer.name)}</div>
          <div class="preview-meta">${escapeHtml(officer.badge)} • ${avg !== null ? `تقييم ${avg.toFixed(1)}/5` : escapeHtml(officer.status)}</div>
        </div>
      `;
      card.addEventListener("click", () => navigateTo("officer", officer.id));
      grid.appendChild(card);
    });
  }

  function renderOfficerRecords(officerId) {
    const records = state.officerRecords.filter((r) => r.officerId === officerId);
    const commends = records.filter((r) => r.type === "commendation").length;
    const warns = records.filter((r) => r.type === "warning").length;

    document.getElementById("officerCommendCount").textContent = `أوسمة: ${commends}`;
    document.getElementById("officerWarnCount").textContent = `تنبيهات: ${warns}`;

    const listEl = document.getElementById("officerRecordsList");
    if (records.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لا توجد أوسمة أو تنبيهات مسجلة لهذا العسكري بعد.</div>`;
      return;
    }

    listEl.innerHTML = "";
    records
      .slice()
      .reverse()
      .forEach((rec) => {
        const isCommend = rec.type === "commendation";
        const item = document.createElement("div");
        item.className = "eval-item";
        item.innerHTML = `
          <div class="eval-item-head">
            <span class="eval-tag-pill ${isCommend ? "record-badge-commend" : "record-badge-warn"}">
              ${isCommend ? '<i class="fa-solid fa-award" aria-hidden="true"></i> وسام / تكريم' : '<i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> تنبيه إداري'}
            </span>
            <span class="eval-meta">${escapeHtml(rec.createdAt)}</span>
          </div>
          <p class="eval-comment">${escapeHtml(rec.note)}</p>
          <div class="eval-item-foot">
            <span>مسجل في ملف العسكري</span>
            <button type="button" class="delete-eval-btn admin-only" data-delete-rec="${escapeHtml(rec.id)}">حذف</button>
          </div>
        `;
        item.querySelector("[data-delete-rec]").addEventListener("click", () => {
          state.officerRecords = state.officerRecords.filter((r) => r.id !== rec.id);
          saveState();
          renderOfficerRecords(officerId);
          showToast("تم حذف السجل.");
        });
        listEl.appendChild(item);
      });
  }

  // Render Individual Officer View
  function renderOfficerView() {
    const officer = state.officers.find((o) => o.id === activeOfficerId) || state.officers[0];
    if (!officer) return;

    activeOfficerId = officer.id;
    const evals = getOfficerEvaluations(officer.id);
    const avg = getOfficerAverage(officer.id);

    document.getElementById("officerAvatar").textContent = getInitials(officer.name);
    document.getElementById("officerNameHeading").textContent = officer.name;
    document.getElementById("officerBadgePill").textContent = officer.badge;
    document.getElementById("officerRankDisplay").textContent = officer.rank;
    document.getElementById("officerSlotDisplay").textContent = `مكان #${officer.slot}`;

    const statusEl = document.getElementById("officerStatusDisplay");
    statusEl.textContent = officer.status;
    statusEl.className = "status-chip";
    if (officer.status === "خارج الخدمة" || officer.status === "إجازة") {
      statusEl.classList.add("off-duty");
    } else if (officer.status === "مهمة ميدانية") {
      statusEl.classList.add("field-duty");
    }

    document.getElementById("officerAvgScore").textContent = avg !== null ? `${avg.toFixed(1)} / 5` : "—";
    document.getElementById("officerEvalCountText").textContent =
      evals.length > 0 ? `بناءً على ${evals.length} تقييم` : "لا توجد تقييمات بعد";

    const att = getOfficerAttendanceStats(officer.id);
    const totalHours = getOfficerTotalHours(officer.id);
    document.getElementById("officerAttMini").textContent = `حضر: ${att.present} • لم يحضر: ${att.absent} • بعذر: ${att.excused}`;
    document.getElementById("officerHoursMini").innerHTML = `<i class="fa-solid fa-stopwatch" aria-hidden="true"></i> الساعات: ${formatHours(totalHours)} ساعة`;

    const nextRank = getNextRank(officer.rank);
    const promoReady = isOfficerPromotionReady(officer.id) && Boolean(nextRank);
    document.getElementById("officerPromoBadge").style.display = promoReady ? "inline-flex" : "none";
    const promoteBtn = document.getElementById("promoteOfficerBtn");
    promoteBtn.style.display = nextRank ? "inline-flex" : "none";
    promoteBtn.title = nextRank ? `ترقية إلى: ${nextRank}` : "";

    // Populate form fields
    document.getElementById("editOfficerName").value = officer.name;
    document.getElementById("editOfficerBadge").value = officer.badge;

    const rankSelect = document.getElementById("editOfficerRank");
    const ranks = getRanksList();
    const rankOptionsList = ranks.includes(officer.rank) ? ranks : [...ranks, officer.rank];
    rankSelect.innerHTML = rankOptionsList
      .map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`)
      .join("");
    rankSelect.value = officer.rank;

    document.getElementById("editOfficerStatus").value = officer.status;
    document.getElementById("editOfficerUnit").value = officer.unit || "";
    document.getElementById("editOfficerExtraHours").value = String(Number(officer.extraHours || 0));
    document.getElementById("editOfficerNotes").value = officer.notes || "";

    const readOnlyMode = !isAdmin();
    document
      .querySelectorAll("#officerProfileForm input, #officerProfileForm select, #officerProfileForm textarea")
      .forEach((el) => {
        el.disabled = readOnlyMode;
      });
    document.getElementById("profileSaveIndicator").textContent = readOnlyMode ? "للعرض فقط" : "محفوظ تلقائياً";

    // Criteria breakdown
    const breakdownEl = document.getElementById("officerCriteriaBreakdown");
    if (evals.length === 0) {
      breakdownEl.innerHTML = "";
    } else {
      breakdownEl.innerHTML = CRITERIA.map((crit) => {
        const critAvg = evals.reduce((acc, ev) => acc + Number(ev.scores?.[crit.key] || 0), 0) / evals.length;
        const pct = Math.min(100, Math.max(0, (critAvg / 5) * 100));
        return `
          <div class="breakdown-item">
            <div class="breakdown-top">
              <span>${escapeHtml(crit.label)}</span>
              <strong>${critAvg.toFixed(1)} / 5</strong>
            </div>
            <div class="breakdown-track">
              <div class="breakdown-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join("");
    }

    // Evaluations list for this officer
    const listEl = document.getElementById("officerEvaluationsList");
    if (evals.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لا توجد تقييمات مسجلة لهذا العسكري حتى الآن.</div>`;
    } else {
      listEl.innerHTML = "";
      evals
        .slice()
        .reverse()
        .forEach((ev) => {
          listEl.appendChild(createEvaluationCard(ev, false));
        });
    }

    renderOfficerRecords(officer.id);
  }

  function createEvaluationCard(ev, showOfficerName = true) {
    const officer = state.officers.find((o) => o.id === ev.officerId);
    const avg = calcEvalAvg(ev.scores);
    const card = document.createElement("div");
    card.className = "eval-item";

    const headerTitle = showOfficerName
      ? `<span class="eval-target">${escapeHtml(officer ? officer.name : "غير معروف")}</span> <span class="nav-slot-badge">${escapeHtml(officer ? officer.badge : "")}</span>`
      : `<span class="eval-target" dir="rtl">تقييم بواسطة: ${escapeHtml(ev.evaluator)}</span>`;

    const subMeta = showOfficerName
      ? `المُقيِّم: ${escapeHtml(ev.evaluator)} • ${escapeHtml(ev.createdAt)}`
      : `${escapeHtml(ev.createdAt)}`;

    const hoursVal = Number(ev.hours || 0);

    card.innerHTML = `
      <div class="eval-item-head">
        <div>
          ${headerTitle}
          <div class="eval-meta">${subMeta}</div>
        </div>
        <div class="eval-badges">
          ${hoursVal > 0 ? `<span class="att-pill att-pill-hours"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> +${escapeHtml(formatHours(hoursVal))} س</span>` : ""}
          <span class="eval-tag-pill">${escapeHtml(ev.tag)}</span>
          <span class="eval-score-pill"><i class="fa-solid fa-star" aria-hidden="true"></i> ${avg.toFixed(1)}</span>
        </div>
      </div>
      <p class="eval-comment">${escapeHtml(ev.comment)}</p>
      <div class="eval-item-foot">
        <span>انضباط ${ev.scores.discipline} • ميداني ${ev.scores.fieldwork} • استجابة ${ev.scores.response}</span>
        <button type="button" class="delete-eval-btn admin-only" data-delete-eval="${escapeHtml(ev.id)}">حذف</button>
      </div>
    `;

    card.querySelector("[data-delete-eval]").addEventListener("click", () => {
      state.evaluations = state.evaluations.filter((item) => item.id !== ev.id);
      saveState();
      renderAll();
      showToast("تم حذف التقييم.");
    });

    return card;
  }

  // Render Criteria Star Inputs
  function renderCriteriaInputs() {
    const container = document.getElementById("criteriaInputsContainer");
    container.innerHTML = "";

    CRITERIA.forEach((crit) => {
      const row = document.createElement("div");
      row.className = "criteria-row";

      const label = document.createElement("span");
      label.className = "criteria-label";
      label.textContent = crit.label;

      const starGroup = document.createElement("div");
      starGroup.className = "star-group";
      starGroup.setAttribute("role", "group");
      starGroup.setAttribute("aria-label", crit.label);

      for (let val = 1; val <= 5; val++) {
        const starBtn = document.createElement("button");
        starBtn.type = "button";
        starBtn.className = `star-btn${draftRatings[crit.key] >= val ? " active" : ""}`;
        starBtn.innerHTML = '<i class="fa-solid fa-star" aria-hidden="true"></i>';
        starBtn.title = `${val} من 5`;
        starBtn.addEventListener("click", () => {
          draftRatings[crit.key] = val;
          renderCriteriaInputs();
          updateLiveRatingPreview();
        });
        starGroup.appendChild(starBtn);
      }

      row.appendChild(label);
      row.appendChild(starGroup);
      container.appendChild(row);
    });

    updateLiveRatingPreview();
  }

  function updateLiveRatingPreview() {
    const avg = calcEvalAvg(draftRatings);
    document.getElementById("liveRatingAverage").textContent = `${avg.toFixed(1)} / 5`;
  }

  // Render Officer of the Month (عسكري الشهر / أفضل عسكري)
  function renderOfficerOfMonth() {
    const ootm = state.officerOfMonth || DEFAULT_OFFICER_OF_MONTH;
    const officer = state.officers.find((o) => o.id === ootm.officerId) || state.officers[0];
    const bestStats = officer ? getOfficerBestScore(officer.id) : null;

    const showcase = document.getElementById("officerOfMonthShowcase");
    const periodLabel = document.getElementById("officerOfMonthLabel");
    periodLabel.textContent = ootm.period || "عسكري الشهر";

    if (!officer) {
      showcase.innerHTML = `<div class="empty-state">لم يتم تحديد عسكري الشهر بعد.</div>`;
    } else {
      const avgText = bestStats.avg !== null ? `تقييم ${bestStats.avg.toFixed(1)}/5` : "بدون تقييم";
      const hoursText = `${formatHours(bestStats.hours)} ساعة`;
      showcase.innerHTML = `
        <div class="ootm-identity">
          <div class="ootm-trophy" aria-hidden="true"><i class="fa-solid fa-award" aria-hidden="true"></i></div>
          <div>
            <div class="ootm-name">${escapeHtml(officer.name)}</div>
            <div class="ootm-meta">${escapeHtml(officer.badge)} • ${escapeHtml(officer.rank)} • ${avgText} • ${hoursText} (${bestStats.totalScore} نقطة)</div>
            ${ootm.reason ? `<p class="ootm-reason">${escapeHtml(ootm.reason)}</p>` : ""}
          </div>
        </div>
        <button type="button" class="btn btn-outline btn-xs" id="openOotmProfileBtn">عرض ملفه ←</button>
      `;

      document.getElementById("openOotmProfileBtn").addEventListener("click", () => {
        navigateTo("officer", officer.id);
      });
    }

    const topLeader = getTopBestOfficer();
    const hintEl = document.getElementById("ootmTopLeaderHint");
    if (topLeader) {
      const avgPart = topLeader.stats.avg !== null ? `تقييم ${topLeader.stats.avg.toFixed(1)}/5` : "تقييم 0";
      hintEl.textContent = `المتصدر حالياً لأفضل عسكري: ${topLeader.officer.name} — ${avgPart} + ${formatHours(topLeader.stats.hours)} ساعة = ${topLeader.stats.totalScore} نقطة`;
    } else {
      hintEl.textContent = "المعادلة: (متوسط التقييم × 10) + إجمالي الساعات";
    }

    const ootmSelect = document.getElementById("ootmSelect");
    ootmSelect.innerHTML = state.officers
      .map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)} (${escapeHtml(o.badge)})</option>`)
      .join("");
    if (officer) {
      ootmSelect.value = officer.id;
    }

    document.getElementById("ootmPeriodInput").value = ootm.period || "";
    document.getElementById("ootmReasonInput").value = ootm.reason || "";
  }

  function renderSelectedOfficerAttendance() {
    const selectedId = document.getElementById("evalOfficerSelect").value;
    const stats = getOfficerAttendanceStats(selectedId);
    const hours = getOfficerTotalHours(selectedId);
    document.getElementById("evalSelectedPresentCount").textContent = `حضر: ${stats.present}`;
    document.getElementById("evalSelectedAbsentCount").textContent = `لم يحضر: ${stats.absent}`;
    document.getElementById("evalSelectedExcusedCount").textContent = `بعذر: ${stats.excused}`;
    document.getElementById("evalSelectedHoursCount").innerHTML = `<i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ${formatHours(hours)} ساعة`;
  }

  function renderAttendanceSummaryRows(tbodyId, options = {}) {
    const { includeRankAndActions = false, includeHoursAndBest = false, searchQuery = "" } = options;
    const tbody = document.getElementById(tbodyId);
    if (!tbody) return;

    const q = searchQuery.trim().toLowerCase();
    let list = q
      ? state.officers.filter((o) => o.name.toLowerCase().includes(q) || o.badge.toLowerCase().includes(q))
      : state.officers.slice();

    if (includeHoursAndBest) {
      list.sort((a, b) => getOfficerBestScore(b.id).totalScore - getOfficerBestScore(a.id).totalScore);
    }

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);">لا يوجد اسم مطابق</td></tr>`;
      return;
    }

    tbody.innerHTML = "";
    list.forEach((officer) => {
      const att = getOfficerAttendanceStats(officer.id);
      const best = getOfficerBestScore(officer.id);
      const tr = document.createElement("tr");
      const rateText = att.rate !== null ? `${att.rate}%` : "—";
      const lastReason = att.excusedReasons.length > 0 ? att.excusedReasons[att.excusedReasons.length - 1] : "";

      tr.innerHTML = `
        <td>${escapeHtml(officer.badge)}</td>
        <td class="table-name-cell">${escapeHtml(officer.name)}</td>
        ${includeRankAndActions ? `<td dir="ltr">${escapeHtml(officer.rank)}</td>` : ""}
        ${includeHoursAndBest ? `<td><span class="att-pill att-pill-hours"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ${escapeHtml(formatHours(best.hours))} س</span></td>` : ""}
        <td><span class="att-pill att-pill-yes">حضر ${att.present}</span></td>
        <td><span class="att-pill att-pill-no">لم يحضر ${att.absent}</span></td>
        <td>
          <span class="att-pill att-pill-excused">بعذر ${att.excused}</span>
          ${isAdmin() && includeRankAndActions && lastReason ? `<span class="att-excuse-note">آخر عذر: ${escapeHtml(lastReason)}</span>` : ""}
        </td>
        <td>${rateText}</td>
        ${includeHoursAndBest ? `<td><span class="att-pill att-pill-best"><i class="fa-solid fa-trophy" aria-hidden="true"></i> ${best.totalScore}</span></td>` : ""}
        ${
          includeRankAndActions
            ? `<td class="admin-only">
                 <div class="quick-att-btns">
                   <button type="button" class="att-toggle-btn present" data-quick-att="present">+ حضر</button>
                   <button type="button" class="att-toggle-btn absent" data-quick-att="absent">+ لم يحضر</button>
                   <button type="button" class="att-toggle-btn excused" data-quick-att="excused">+ عذر</button>
                 </div>
               </td>`
            : ""
        }
      `;

      if (includeRankAndActions) {
        tr.querySelector('[data-quick-att="present"]').addEventListener("click", () => {
          quickRecordAttendance(officer.id, "present");
        });
        tr.querySelector('[data-quick-att="absent"]').addEventListener("click", () => {
          quickRecordAttendance(officer.id, "absent");
        });
        tr.querySelector('[data-quick-att="excused"]').addEventListener("click", () => {
          const reason = window.prompt(`اكتب عذر ${officer.name}:`, "") ?? "";
          if (reason === null) return;
          quickRecordAttendance(officer.id, "excused", reason.trim());
        });
      }

      tbody.appendChild(tr);
    });
  }

  function renderEvalPodium() {
    const podiumEl = document.getElementById("evalPodiumGrid");
    if (!podiumEl) return;

    const top3 = state.officers
      .map((o) => ({ officer: o, best: getOfficerBestScore(o.id) }))
      .filter((x) => x.best.evalCount > 0 || x.best.hours > 0)
      .sort((a, b) => b.best.totalScore - a.best.totalScore || b.best.hours - a.best.hours)
      .slice(0, 3);

    if (top3.length === 0) {
      podiumEl.innerHTML = "";
      return;
    }

    const medals = ['<i class="fa-solid fa-medal medal-gold" aria-hidden="true"></i> المركز الأول', '<i class="fa-solid fa-medal medal-silver" aria-hidden="true"></i> المركز الثاني', '<i class="fa-solid fa-medal medal-bronze" aria-hidden="true"></i> المركز الثالث'];
    podiumEl.innerHTML = "";
    top3.forEach((item, idx) => {
      const promoReady = isOfficerPromotionReady(item.officer.id) && Boolean(getNextRank(item.officer.rank));
      const card = document.createElement("div");
      card.className = `podium-card rank-${idx + 1}`;
      card.innerHTML = `
        <div class="podium-top">
          <span class="podium-medal">${medals[idx]}</span>
          <span class="podium-points"><i class="fa-solid fa-trophy" aria-hidden="true"></i> ${item.best.totalScore} نقطة</span>
        </div>
        <div class="podium-name">${escapeHtml(item.officer.name)}</div>
        <div class="podium-sub">
          ${escapeHtml(item.officer.badge)} • تقييم ${item.best.avg !== null ? item.best.avg.toFixed(1) : "—"}/5 • ${formatHours(item.best.hours)} ساعة
        </div>
        ${promoReady ? `<div><span class="promo-ready-pill"><i class="fa-solid fa-arrow-up" aria-hidden="true"></i> مؤهل للترقية</span></div>` : ""}
      `;
      card.addEventListener("click", () => navigateTo("officer", item.officer.id));
      podiumEl.appendChild(card);
    });
  }

  // Render Evaluations Section
  function renderEvaluationsView() {
    renderEvalPodium();
    const summaryGrid = document.getElementById("evalSummaryGrid");
    summaryGrid.innerHTML = "";

    state.officers.forEach((officer) => {
      const evals = getOfficerEvaluations(officer.id);
      const best = getOfficerBestScore(officer.id);
      const att = getOfficerAttendanceStats(officer.id);
      const card = document.createElement("div");
      card.className = "summary-officer-card";
      card.innerHTML = `
        <div class="summary-top">
          <div>
            <div class="summary-name">${escapeHtml(officer.name)}</div>
            <div class="preview-meta">${escapeHtml(officer.badge)} • ${escapeHtml(officer.rank.split("|")[0].trim())}</div>
          </div>
          <div class="summary-score">${best.avg !== null ? best.avg.toFixed(1) : "—"}</div>
        </div>
        <div class="att-stat-pills">
          <span class="att-pill att-pill-hours"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ${escapeHtml(formatHours(best.hours))} س</span>
          <span class="att-pill att-pill-best"><i class="fa-solid fa-trophy" aria-hidden="true"></i> ${best.totalScore}</span>
          <span class="att-pill att-pill-yes">حضر: ${att.present}</span>
          <span class="att-pill att-pill-no">غاب: ${att.absent}</span>
          <span class="att-pill att-pill-excused">عذر: ${att.excused}</span>
        </div>
        <div class="summary-bottom">
          <span>عدد التقييمات: ${evals.length}</span>
          <button type="button" class="link-btn">فتح المكان ←</button>
        </div>
      `;
      card.querySelector(".link-btn").addEventListener("click", () => navigateTo("officer", officer.id));
      summaryGrid.appendChild(card);
    });

    // Populate selects
    const officerSelect = document.getElementById("evalOfficerSelect");
    const prevSelected = officerSelect.value;
    officerSelect.innerHTML = state.officers
      .map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)} (${escapeHtml(o.badge)})</option>`)
      .join("");
    if (state.officers.some((o) => o.id === prevSelected)) {
      officerSelect.value = prevSelected;
    }

    const filterSelect = document.getElementById("filterEvaluationsSelect");
    const prevFilter = filterSelect.value || "all";
    filterSelect.innerHTML =
      `<option value="all">كل العساكر</option>` +
      state.officers
        .map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)} (${escapeHtml(o.badge)})</option>`)
        .join("");
    filterSelect.value = prevFilter === "all" || state.officers.some((o) => o.id === prevFilter) ? prevFilter : "all";

    renderSelectedOfficerAttendance();
    renderAllEvaluationsList();
    renderOfficerOfMonth();
    renderAttendanceSummaryRows("evalAttendanceTableBody", { includeHoursAndBest: true });
  }

  // Attendance Section Rendering & Helpers
  function updateAttDraftCounter() {
    let present = 0;
    let absent = 0;
    let excused = 0;
    Object.values(attDraftRecords).forEach((val) => {
      if (val === "present") present += 1;
      else if (val === "absent") absent += 1;
      else if (val === "excused") excused += 1;
    });
    document.getElementById("attDraftCounter").textContent = `${present} حاضر • ${absent} لم يحضر • ${excused} عذر`;
  }

  function renderAttendanceChecklist() {
    const container = document.getElementById("attChecklistContainer");
    const q = attChecklistQuery.trim().toLowerCase();
    const list = q
      ? state.officers.filter((o) => o.name.toLowerCase().includes(q) || o.badge.toLowerCase().includes(q))
      : state.officers;

    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">لا يوجد اسم مطابق</div>`;
      updateAttDraftCounter();
      return;
    }

    container.innerHTML = "";
    list.forEach((officer) => {
      const currentStatus = attDraftRecords[officer.id] || "";
      const currentReason = attDraftReasons[officer.id] || "";
      const row = document.createElement("div");
      row.className = "att-check-row";
      row.innerHTML = `
        <div class="att-check-main">
          <div class="att-check-officer">
            <span class="nav-slot-badge">${escapeHtml(officer.badge)}</span>
            <span class="att-check-name">${escapeHtml(officer.name)}</span>
          </div>
          <div class="att-toggle-group">
            <button type="button" class="att-toggle-btn present${currentStatus === "present" ? " active" : ""}">حاضر</button>
            <button type="button" class="att-toggle-btn absent${currentStatus === "absent" ? " active" : ""}">لم يحضر</button>
            <button type="button" class="att-toggle-btn excused${currentStatus === "excused" ? " active" : ""}">عذر</button>
          </div>
        </div>
        ${
          currentStatus === "excused"
            ? `<div class="att-excuse-input-wrap">
                 <input type="text" class="att-excuse-input" placeholder="اكتب عذر الشخص..." value="${escapeHtml(currentReason)}" />
               </div>`
            : ""
        }
      `;

      const presentBtn = row.querySelector(".att-toggle-btn.present");
      const absentBtn = row.querySelector(".att-toggle-btn.absent");
      const excusedBtn = row.querySelector(".att-toggle-btn.excused");

      presentBtn.addEventListener("click", () => {
        if (attDraftRecords[officer.id] === "present") {
          delete attDraftRecords[officer.id];
        } else {
          attDraftRecords[officer.id] = "present";
          delete attDraftReasons[officer.id];
        }
        renderAttendanceChecklist();
      });

      absentBtn.addEventListener("click", () => {
        if (attDraftRecords[officer.id] === "absent") {
          delete attDraftRecords[officer.id];
        } else {
          attDraftRecords[officer.id] = "absent";
          delete attDraftReasons[officer.id];
        }
        renderAttendanceChecklist();
      });

      excusedBtn.addEventListener("click", () => {
        if (attDraftRecords[officer.id] === "excused") {
          delete attDraftRecords[officer.id];
          delete attDraftReasons[officer.id];
        } else {
          attDraftRecords[officer.id] = "excused";
        }
        renderAttendanceChecklist();
        if (attDraftRecords[officer.id] === "excused") {
          const inp = container.querySelector(`.att-excuse-input`);
          // Focus newly revealed input inside this officer's row
          const rows = [...container.querySelectorAll(".att-check-row")];
          const myIndex = list.indexOf(officer);
          const myInput = rows[myIndex]?.querySelector(".att-excuse-input");
          if (myInput) myInput.focus();
        }
      });

      const excuseInput = row.querySelector(".att-excuse-input");
      if (excuseInput) {
        excuseInput.addEventListener("input", (e) => {
          attDraftReasons[officer.id] = e.target.value;
        });
      }

      container.appendChild(row);
    });

    updateAttDraftCounter();
  }

  function renderAttendanceSessions() {
    const listEl = document.getElementById("attSessionsList");
    document.getElementById("attSessionsCountTag").textContent = `${state.attendanceSessions.length} جلسة`;

    if (state.attendanceSessions.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لم يتم تسجيل أي جلسة تحضير بعد.</div>`;
      return;
    }

    listEl.innerHTML = "";
    state.attendanceSessions
      .slice()
      .reverse()
      .forEach((session) => {
        const records = session.records || {};
        const reasons = session.reasons || {};
        const values = Object.values(records);
        const presentCount = values.filter((v) => v === "present").length;
        const absentCount = values.filter((v) => v === "absent").length;
        const excusedCount = values.filter((v) => v === "excused").length;

        const excuseEntries = Object.entries(records)
          .filter(([, status]) => status === "excused")
          .map(([oid]) => {
            const off = state.officers.find((o) => o.id === oid);
            const reasonTxt = reasons[oid] || "بدون سبب مكتوب";
            return `${off ? off.name : oid}: ${reasonTxt}`;
          });

        const card = document.createElement("div");
        card.className = "eval-item";
        card.innerHTML = `
          <div class="eval-item-head">
            <div>
              <span class="eval-target" dir="rtl">${escapeHtml(session.shift)}</span>
              <div class="eval-meta">${escapeHtml(session.date)} • المسؤول: ${escapeHtml(session.recorder)}</div>
            </div>
            <div class="att-stat-pills">
              <span class="att-pill att-pill-yes">حضر: ${presentCount}</span>
              <span class="att-pill att-pill-no">لم يحضر: ${absentCount}</span>
              ${excusedCount > 0 ? `<span class="att-pill att-pill-excused">بعذر: ${excusedCount}</span>` : ""}
            </div>
          </div>
          ${isAdmin() && excuseEntries.length > 0 ? `<p class="eval-comment excuse-admin-only" style="color:#fcd34d;">الأعذار: ${escapeHtml(excuseEntries.join(" | "))}</p>` : ""}
          <div class="eval-item-foot">
            <span>إجمالي المسجلين: ${presentCount + absentCount + excusedCount}</span>
            <button type="button" class="delete-eval-btn admin-only" data-delete-session="${escapeHtml(session.id)}">حذف</button>
          </div>
        `;

        card.querySelector("[data-delete-session]").addEventListener("click", () => {
          state.attendanceSessions = state.attendanceSessions.filter((s) => s.id !== session.id);
          saveState();
          renderAll();
          showToast("تم حذف سجل التحضير.");
        });

        listEl.appendChild(card);
      });
  }

  function quickRecordAttendance(officerId, status, reasonText = "") {
    const today = new Date().toISOString().slice(0, 10);
    const officer = state.officers.find((o) => o.id === officerId);
    const sessionObj = {
      id: `att-${Date.now()}`,
      date: today,
      shift: `تسجيل سريع (${officer ? officer.name : ""})`,
      recorder: "تعديل مباشر",
      records: { [officerId]: status }
    };
    if (status === "excused" && reasonText) {
      sessionObj.reasons = { [officerId]: reasonText };
    }
    state.attendanceSessions.push(sessionObj);
    saveState();
    renderAll();
    const label =
      status === "present"
        ? `تم تسجيل حضور لـ ${officer ? officer.name : "العسكري"}`
        : status === "excused"
          ? `تم تسجيل عذر لـ ${officer ? officer.name : "العسكري"}`
          : `تم تسجيل عدم حضور لـ ${officer ? officer.name : "العسكري"}`;
    showToast(label);
  }

  function renderAttendanceView() {
    const dateInput = document.getElementById("attDateInput");
    if (!dateInput.value) {
      dateInput.value = new Date().toISOString().slice(0, 10);
    }
    renderAttendanceChecklist();
    renderAttendanceSessions();
    renderAttendanceSummaryRows("attendanceSummaryTableBody", {
      includeRankAndActions: true,
      searchQuery: attSummaryQuery
    });
  }

  function renderAllEvaluationsList() {
    const filterValue = document.getElementById("filterEvaluationsSelect").value || "all";
    const listEl = document.getElementById("allEvaluationsList");
    const filtered =
      filterValue === "all"
        ? state.evaluations
        : state.evaluations.filter((ev) => ev.officerId === filterValue);

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لا توجد تقييمات مطابقة للعرض حالياً.</div>`;
      return;
    }

    listEl.innerHTML = "";
    filtered
      .slice()
      .reverse()
      .forEach((ev) => {
        listEl.appendChild(createEvaluationCard(ev, true));
      });
  }

  function renderHierarchyView() {
    const listEl = document.getElementById("hierarchyStackList");
    const items = state.hierarchy || [];
    if (items.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لا توجد مناصب في السلم الإداري حالياً.</div>`;
      return;
    }

    listEl.innerHTML = "";
    items.forEach((entry, index) => {
      const matchedOfficer = state.officers.find(
        (o) => o.name.trim().toLowerCase() === entry.name.trim().toLowerCase()
      );

      const tierClass =
        entry.tier === "command"
          ? "tier-command"
          : entry.tier === "leader"
            ? "tier-leader"
            : "";

      const card = document.createElement("div");
      card.className = `hierarchy-card ${tierClass}`;
      card.innerHTML = `
        <div class="hierarchy-card-main">
          <div class="hierarchy-order">${String(index + 1).padStart(2, "0")}</div>
          <div class="hierarchy-info">
            <div class="hierarchy-role">${escapeHtml(entry.role)}</div>
            <div class="hierarchy-name">${escapeHtml(entry.name)}</div>
          </div>
        </div>
        <div class="hierarchy-actions">
          ${
            matchedOfficer
              ? `<button type="button" class="btn btn-outline btn-xs" data-open-hier-officer="${escapeHtml(matchedOfficer.id)}">فتح الملف</button>`
              : ""
          }
          <button type="button" class="mini-move-btn admin-only" data-move-up="${escapeHtml(entry.id)}" title="نقل للأعلى" ${index === 0 ? "disabled" : ""}>▲</button>
          <button type="button" class="mini-move-btn admin-only" data-move-down="${escapeHtml(entry.id)}" title="نقل للأسفل" ${index === items.length - 1 ? "disabled" : ""}>▼</button>
          <button type="button" class="delete-eval-btn admin-only" data-delete-hier="${escapeHtml(entry.id)}">حذف</button>
        </div>
      `;

      const openBtn = card.querySelector("[data-open-hier-officer]");
      if (openBtn) {
        openBtn.addEventListener("click", () => navigateTo("officer", matchedOfficer.id));
      }

      card.querySelector("[data-move-up]").addEventListener("click", () => {
        if (index === 0) return;
        const arr = state.hierarchy;
        [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
        saveState();
        renderHierarchyView();
      });

      card.querySelector("[data-move-down]").addEventListener("click", () => {
        if (index >= state.hierarchy.length - 1) return;
        const arr = state.hierarchy;
        [arr[index], arr[index + 1]] = [arr[index + 1], arr[index]];
        saveState();
        renderHierarchyView();
      });

      card.querySelector("[data-delete-hier]").addEventListener("click", () => {
        state.hierarchy = state.hierarchy.filter((item) => item.id !== entry.id);
        saveState();
        renderAll();
        showToast("تم حذف المنصب من السلم الإداري.");
      });

      listEl.appendChild(card);
    });
  }

  // Promotion Requirements Rendering (متطلبات الترقية)
  function getOfficerPromoReq(officer) {
    const existing = state.promotionReqs?.[officer.id];
    const defaultNext = getNextRank(officer.rank) || officer.rank;
    if (existing) return existing;
    return {
      targetRank: defaultNext,
      requiredHours: "",
      exam: "",
      tasks: "",
      notes: "",
      status: "pending"
    };
  }

  function updateOfficerPromoField(officer, field, value) {
    if (!state.promotionReqs) state.promotionReqs = {};
    const current = getOfficerPromoReq(officer);
    state.promotionReqs[officer.id] = {
      ...current,
      [field]: value
    };
    saveState();
    const readyCount = state.officers.filter((o) => getOfficerPromoReq(o).status === "ready").length;
    document.getElementById("promoReadyCountBadge").textContent = String(readyCount);
  }

  function renderPromotionsView() {
    const tbody = document.getElementById("promotionReqsTableBody");
    if (!tbody) return;

    const searchQ = (document.getElementById("promoSearchInput").value || "").trim().toLowerCase();
    const filterStatus = document.getElementById("promoFilterSelect").value || "all";

    const list = state.officers.filter((o) => {
      const req = getOfficerPromoReq(o);
      const matchesSearch =
        !searchQ ||
        o.name.toLowerCase().includes(searchQ) ||
        o.badge.toLowerCase().includes(searchQ) ||
        o.rank.toLowerCase().includes(searchQ);
      const matchesStatus = filterStatus === "all" || req.status === filterStatus;
      return matchesSearch && matchesStatus;
    });

    if (list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:var(--text-muted);">لا توجد نتائج مطابقة</td></tr>`;
      return;
    }

    const ranks = getRanksList();
    tbody.innerHTML = "";
    list.forEach((officer) => {
      const req = getOfficerPromoReq(officer);
      const tr = document.createElement("tr");

      const currentRankList = ranks.includes(officer.rank) ? ranks : [...ranks, officer.rank];
      const currentRankOptions = currentRankList
        .map((r) => `<option value="${escapeHtml(r)}"${officer.rank === r ? " selected" : ""}>${escapeHtml(r)}</option>`)
        .join("");

      const targetRankList = ranks.includes(req.targetRank) ? ranks : [...ranks, req.targetRank];
      const rankOptions = targetRankList
        .map((r) => `<option value="${escapeHtml(r)}"${req.targetRank === r ? " selected" : ""}>${escapeHtml(r)}</option>`)
        .join("");

      tr.innerHTML = `
        <td>${escapeHtml(officer.badge)}</td>
        <td class="table-name-cell">
          <button type="button" class="link-btn" data-promo-open="${escapeHtml(officer.id)}">${escapeHtml(officer.name)}</button>
        </td>
        <td>
          <select class="promo-select" dir="ltr" data-officer-rank="${escapeHtml(officer.id)}">${currentRankOptions}</select>
        </td>
        <td>
          <select class="promo-select" dir="ltr" data-promo-field="targetRank">${rankOptions}</select>
        </td>
        <td>
          <input type="text" class="promo-field promo-field-sm" data-promo-field="requiredHours" placeholder="مثال: 10 ساعات" value="${escapeHtml(req.requiredHours)}" />
        </td>
        <td>
          <input type="text" class="promo-field" data-promo-field="exam" placeholder="اكتب الونقات..." value="${escapeHtml(req.exam)}" />
        </td>
        <td>
          <input type="text" class="promo-field" data-promo-field="tasks" placeholder="مثال: 5 تقارير" value="${escapeHtml(req.tasks)}" />
        </td>
        <td>
          <input type="text" class="promo-field" data-promo-field="notes" placeholder="ملاحظة..." value="${escapeHtml(req.notes)}" />
        </td>
        <td>
          <div class="promo-row-actions">
            <select class="promo-select promo-status-select${req.status === "ready" ? " is-ready" : ""}" data-promo-field="status">
              <option value="pending"${req.status === "pending" ? " selected" : ""}>قيد الإكمال</option>
              <option value="ready"${req.status === "ready" ? " selected" : ""}>جاهز للترقية</option>
            </select>
            <button type="button" class="btn btn-primary btn-xs admin-only" data-promo-apply="${escapeHtml(officer.id)}">ترقية</button>
          </div>
        </td>
      `;

      if (!isAdmin()) {
        tr.querySelectorAll("input, select").forEach((el) => {
          el.disabled = true;
        });
      }

      tr.querySelector("[data-promo-open]").addEventListener("click", () => {
        navigateTo("officer", officer.id);
      });

      tr.querySelector("[data-officer-rank]").addEventListener("change", (e) => {
        officer.rank = e.target.value;
        saveState();
        renderSidebar();
        renderWelcomeView();
        showToast(`تم تعديل رتبة ${officer.name} إلى ${officer.rank}`);
      });

      tr.querySelectorAll("[data-promo-field]").forEach((inputEl) => {
        const fieldName = inputEl.getAttribute("data-promo-field");
        const eventName = inputEl.tagName === "SELECT" ? "change" : "input";
        inputEl.addEventListener(eventName, () => {
          updateOfficerPromoField(officer, fieldName, inputEl.value);
          if (fieldName === "status") {
            inputEl.classList.toggle("is-ready", inputEl.value === "ready");
          }
        });
      });

      tr.querySelector("[data-promo-apply]").addEventListener("click", () => {
        const latestReq = getOfficerPromoReq(officer);
        const newRank = latestReq.targetRank || getNextRank(officer.rank);
        if (!newRank || newRank === officer.rank) {
          showToast("اختر رتبة جديدة للترقية أولاً.");
          return;
        }
        const prevRank = officer.rank;
        officer.rank = newRank;
        state.officerRecords.push({
          id: `rec-${Date.now()}`,
          officerId: officer.id,
          type: "commendation",
          note: `ترقية من (${prevRank}) إلى (${newRank}).`,
          createdAt: formatNow()
        });
        const nextAfter = getNextRank(newRank) || newRank;
        state.promotionReqs[officer.id] = {
          ...latestReq,
          targetRank: nextAfter,
          status: "pending"
        };
        saveState();
        renderAll();
        showToast(`🎉 تمت ترقية ${officer.name} إلى ${newRank}!`);
      });

      tbody.appendChild(tr);
    });

    renderRanksEditor();
  }

  function renderRanksEditor() {
    const container = document.getElementById("ranksEditorList");
    if (!container) return;
    const ranks = getRanksList();
    container.innerHTML = "";

    ranks.forEach((rankName, index) => {
      const item = document.createElement("div");
      item.className = "rank-editor-item";
      item.innerHTML = `
        <span class="nav-slot-badge">${index + 1}</span>
        <input type="text" class="rank-editor-input" dir="ltr" value="${escapeHtml(rankName)}" aria-label="تعديل اسم الرتبة" />
        <button type="button" class="btn btn-outline btn-xs" data-save-rank="${index}">حفظ</button>
        <button type="button" class="mini-move-btn" data-rank-up="${index}" ${index === 0 ? "disabled" : ""} title="أعلى">▲</button>
        <button type="button" class="mini-move-btn" data-rank-down="${index}" ${index === ranks.length - 1 ? "disabled" : ""} title="أسفل">▼</button>
        <button type="button" class="delete-eval-btn" data-delete-rank="${index}">حذف</button>
      `;

      const inputEl = item.querySelector(".rank-editor-input");
      item.querySelector("[data-save-rank]").addEventListener("click", () => {
        const newName = inputEl.value.trim();
        if (!newName) return;
        const oldName = state.ranks[index];
        state.ranks[index] = newName;
        // Update any officer or promotion target holding the old rank name
        state.officers.forEach((o) => {
          if (o.rank === oldName) o.rank = newName;
        });
        Object.values(state.promotionReqs || {}).forEach((req) => {
          if (req.targetRank === oldName) req.targetRank = newName;
        });
        saveState();
        renderAll();
        showToast(`تم تعديل الرتبة إلى ${newName}`);
      });

      item.querySelector("[data-rank-up]").addEventListener("click", () => {
        if (index === 0) return;
        [state.ranks[index - 1], state.ranks[index]] = [state.ranks[index], state.ranks[index - 1]];
        saveState();
        renderAll();
      });

      item.querySelector("[data-rank-down]").addEventListener("click", () => {
        if (index >= state.ranks.length - 1) return;
        [state.ranks[index], state.ranks[index + 1]] = [state.ranks[index + 1], state.ranks[index]];
        saveState();
        renderAll();
      });

      item.querySelector("[data-delete-rank]").addEventListener("click", () => {
        if (state.ranks.length <= 1) {
          showToast("يجب بقاء رتبة واحدة على الأقل.");
          return;
        }
        state.ranks.splice(index, 1);
        saveState();
        renderAll();
        showToast("تم حذف الرتبة.");
      });

      container.appendChild(item);
    });
  }

  // Admin Portal & Accounts Management
  function renderAdminView() {
    if (!isAdmin()) return;
    const listEl = document.getElementById("adminAccountsList");
    const accounts = state.accounts || [];
    document.getElementById("accountsCountTag").textContent = `${accounts.length} حساب`;

    if (accounts.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لا توجد حسابات مسجلة.</div>`;
      return;
    }

    listEl.innerHTML = "";
    accounts.forEach((acc) => {
      const card = document.createElement("div");
      card.className = "account-card";
      const isSelf = currentUser && currentUser.username.toLowerCase() === acc.username.toLowerCase();
      card.innerHTML = `
        <div class="account-card-head">
          <div>
            <strong dir="ltr" style="color:#fff;">${escapeHtml(acc.username)}</strong>
            ${acc.note ? `<span class="eval-meta" style="display:inline;margin-inline-start:8px;">(${escapeHtml(acc.note)})</span>` : ""}
          </div>
          <span class="topbar-role-badge${acc.role === "admin" ? " is-admin" : ""}">
            ${acc.role === "admin" ? "إدارة" : "عضو"}
          </span>
        </div>
        <div class="account-edit-row">
          <input type="text" class="promo-field" dir="ltr" data-acc-pass value="${escapeHtml(acc.password)}" placeholder="كلمة المرور" />
          <select class="promo-select" data-acc-role>
            <option value="member"${acc.role === "member" ? " selected" : ""}>عضو (عرض فقط)</option>
            <option value="admin"${acc.role === "admin" ? " selected" : ""}>إدارة (تحكم كامل)</option>
          </select>
          <div class="quick-att-btns">
            <button type="button" class="btn btn-outline btn-xs" data-acc-save>حفظ</button>
            <button type="button" class="delete-eval-btn" data-acc-delete ${isSelf ? "disabled title='لا يمكنك حذف حسابك الحالي'" : ""}>حذف</button>
          </div>
        </div>
      `;

      const passInput = card.querySelector("[data-acc-pass]");
      const roleSelect = card.querySelector("[data-acc-role]");

      card.querySelector("[data-acc-save]").addEventListener("click", () => {
        const newPass = passInput.value;
        const newRole = roleSelect.value;
        if (!newPass) {
          showToast("كلمة المرور لا يمكن أن تكون فارغة.");
          return;
        }
        const adminCount = state.accounts.filter((a) => a.role === "admin").length;
        if (acc.role === "admin" && newRole !== "admin" && adminCount <= 1) {
          showToast("يجب بقاء حساب إدارة واحد على الأقل.");
          roleSelect.value = "admin";
          return;
        }
        acc.password = newPass;
        acc.role = newRole;
        if (isSelf) {
          saveSessionUser({ id: acc.id, username: acc.username, role: acc.role });
          applyRoleUI();
        }
        saveState();
        renderAdminView();
        showToast(`تم تحديث حساب ${acc.username} بنجاح.`);
      });

      card.querySelector("[data-acc-delete]").addEventListener("click", () => {
        if (isSelf) return;
        const adminCount = state.accounts.filter((a) => a.role === "admin").length;
        if (acc.role === "admin" && adminCount <= 1) {
          showToast("يجب بقاء حساب إدارة واحد على الأقل.");
          return;
        }
        state.accounts = state.accounts.filter((a) => a.id !== acc.id);
        saveState();
        renderAdminView();
        showToast(`تم حذف الحساب ${acc.username}.`);
      });

      listEl.appendChild(card);
    });
  }

  function renderAll() {
    renderSidebar();
    renderWelcomeView();
    if (currentView === "officer") {
      renderOfficerView();
    } else if (currentView === "evaluations") {
      renderEvaluationsView();
    } else if (currentView === "attendance") {
      renderAttendanceView();
    } else if (currentView === "hierarchy") {
      renderHierarchyView();
    } else if (currentView === "promotions") {
      renderPromotionsView();
    } else if (currentView === "admin" && isAdmin()) {
      renderAdminView();
    }
  }

  // Event Listeners
  document.getElementById("officerSearchInput").addEventListener("input", (e) => {
    sidebarSearchQuery = e.target.value;
    renderSidebar();
  });

  document.getElementById("nav-welcome").addEventListener("click", () => navigateTo("welcome"));
  document.getElementById("nav-evaluations").addEventListener("click", () => navigateTo("evaluations"));
  document.getElementById("nav-attendance").addEventListener("click", () => navigateTo("attendance"));
  document.getElementById("nav-hierarchy").addEventListener("click", () => navigateTo("hierarchy"));
  document.getElementById("nav-promotions").addEventListener("click", () => navigateTo("promotions"));

  document.querySelectorAll("[data-jump-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      navigateTo(btn.getAttribute("data-jump-view"));
    });
  });

  document.getElementById("jumpFirstOfficerBtn").addEventListener("click", () => {
    navigateTo("officer", state.officers[0]?.id || "officer-1");
  });

  function jumpToEvaluateActiveOfficer() {
    navigateTo("evaluations");
    const select = document.getElementById("evalOfficerSelect");
    select.value = activeOfficerId;
    renderSelectedOfficerAttendance();
    document.getElementById("evalEvaluatorName").focus();
  }

  document.getElementById("evaluateThisOfficerBtn").addEventListener("click", jumpToEvaluateActiveOfficer);
  document.getElementById("quickAddEvalBtn").addEventListener("click", jumpToEvaluateActiveOfficer);

  // Save Officer Profile Form
  document.getElementById("officerProfileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const officer = state.officers.find((o) => o.id === activeOfficerId);
    if (!officer) return;

    const updatedName = document.getElementById("editOfficerName").value.trim();
    if (!updatedName) return;

    officer.name = updatedName;
    officer.badge = document.getElementById("editOfficerBadge").value.trim() || `#${100 + officer.slot}`;
    officer.rank = document.getElementById("editOfficerRank").value;
    officer.status = document.getElementById("editOfficerStatus").value;
    officer.unit = document.getElementById("editOfficerUnit").value.trim();
    officer.extraHours = Math.max(0, Number(document.getElementById("editOfficerExtraHours").value || 0));
    officer.notes = document.getElementById("editOfficerNotes").value;

    saveState();
    renderAll();
    showToast(`تم حفظ ملف ${officer.name} بنجاح`);
  });

  // Quick Add Hours inside Evaluation Form
  document.querySelectorAll("[data-add-hours]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const addVal = Number(btn.getAttribute("data-add-hours") || 0);
      const input = document.getElementById("evalHoursInput");
      const current = Number(input.value || 0);
      input.value = String(Math.max(0, current + addVal));
    });
  });

  // Submit New Evaluation
  document.getElementById("evaluationForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const officerId = document.getElementById("evalOfficerSelect").value;
    const evaluator = document.getElementById("evalEvaluatorName").value.trim();
    const tag = document.getElementById("evalTagSelect").value;
    const hours = Math.max(0, Number(document.getElementById("evalHoursInput").value || 0));
    const comment = document.getElementById("evalCommentInput").value.trim();

    if (!officerId || !evaluator || !comment) return;

    const newEval = {
      id: `eval-${Date.now()}`,
      officerId,
      evaluator,
      tag,
      hours,
      scores: { ...draftRatings },
      comment,
      createdAt: formatNow()
    };

    state.evaluations.push(newEval);
    saveState();

    document.getElementById("evalCommentInput").value = "";
    document.getElementById("evalHoursInput").value = "0";
    draftRatings = { discipline: 5, fieldwork: 5, response: 5, teamwork: 5, reports: 5 };
    renderCriteriaInputs();
    renderAll();

    const target = state.officers.find((o) => o.id === officerId);
    showToast(
      hours > 0
        ? `تم اعتماد تقييم ${target ? target.name : "العسكري"} وإضافة ${formatHours(hours)} ساعة بنجاح`
        : `تم اعتماد تقييم ${target ? target.name : "العسكري"} بنجاح`
    );
  });

  // Save Officer of the Month Form
  document.getElementById("officerOfMonthForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const officerId = document.getElementById("ootmSelect").value;
    const period = document.getElementById("ootmPeriodInput").value.trim() || "الشهر الحالي";
    const reason = document.getElementById("ootmReasonInput").value.trim();

    state.officerOfMonth = { officerId, period, reason };
    saveState();
    renderOfficerOfMonth();
    renderWelcomeView();

    const selected = state.officers.find((o) => o.id === officerId);
    showToast(`تم اعتماد ${selected ? selected.name : "العسكري"} كعسكري الشهر`);
  });

  // Auto-pick Best Officer (Evaluation + Hours combined)
  document.getElementById("ootmAutoBtn").addEventListener("click", () => {
    if (!isAdmin()) return;
    const best = getTopBestOfficer();
    if (!best) {
      showToast("لا توجد تقييمات أو ساعات مسجلة للاختيار التلقائي بعد.");
      return;
    }

    const avgText = best.stats.avg !== null ? `تقييم ${best.stats.avg.toFixed(1)}/5` : "بدون تقييم";
    const hoursText = `${formatHours(best.stats.hours)} ساعة`;

    state.officerOfMonth = {
      officerId: best.officer.id,
      period: document.getElementById("ootmPeriodInput").value.trim() || "الشهر الحالي",
      reason: `أفضل عسكري (${avgText} + ${hoursText} = ${best.stats.totalScore} نقطة).`
    };
    saveState();
    renderOfficerOfMonth();
    renderWelcomeView();
    showToast(`تم اختيار ${best.officer.name} تلقائياً كأفضل عسكري`);
  });

  document.getElementById("evalOfficerSelect").addEventListener("change", renderSelectedOfficerAttendance);
  document.getElementById("filterEvaluationsSelect").addEventListener("change", renderAllEvaluationsList);

  // Attendance Event Listeners
  document.getElementById("attRosterSearch").addEventListener("input", (e) => {
    attChecklistQuery = e.target.value;
    renderAttendanceChecklist();
  });

  document.getElementById("attSummarySearchInput").addEventListener("input", (e) => {
    attSummaryQuery = e.target.value;
    renderAttendanceSummaryRows("attendanceSummaryTableBody", {
      includeRankAndActions: true,
      searchQuery: attSummaryQuery
    });
  });

  document.getElementById("attMarkAllPresentBtn").addEventListener("click", () => {
    state.officers.forEach((o) => {
      attDraftRecords[o.id] = "present";
    });
    renderAttendanceChecklist();
  });

  document.getElementById("attMarkAllAbsentBtn").addEventListener("click", () => {
    state.officers.forEach((o) => {
      attDraftRecords[o.id] = "absent";
    });
    renderAttendanceChecklist();
  });

  document.getElementById("attClearDraftBtn").addEventListener("click", () => {
    attDraftRecords = {};
    attDraftReasons = {};
    renderAttendanceChecklist();
  });

  document.getElementById("attendanceSessionForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const date = document.getElementById("attDateInput").value || new Date().toISOString().slice(0, 10);
    const shift = document.getElementById("attShiftSelect").value;
    const recorder = document.getElementById("attRecorderInput").value.trim();

    if (Object.keys(attDraftRecords).length === 0) {
      showToast("حدد حالة الحضور أو الغياب أو العذر لعسكري واحد على الأقل.");
      return;
    }

    if (!recorder) return;

    const cleanReasons = {};
    Object.entries(attDraftRecords).forEach(([oid, st]) => {
      if (st === "excused" && attDraftReasons[oid]?.trim()) {
        cleanReasons[oid] = attDraftReasons[oid].trim();
      }
    });

    state.attendanceSessions.push({
      id: `att-${Date.now()}`,
      date,
      shift,
      recorder,
      records: { ...attDraftRecords },
      reasons: cleanReasons
    });

    attDraftRecords = {};
    attDraftReasons = {};
    saveState();
    renderAll();
    showToast("تم اعتماد وحفظ جلسة التحضير بنجاح");
  });

  document.getElementById("resetDataBtn").addEventListener("click", () => {
    if (!isAdmin()) return;
    state = createDefaultState();
    attDraftRecords = {};
    attDraftReasons = {};
    saveState();
    renderAll();
    showToast("تمت إعادة ضبط البيانات الافتراضية.");
  });

  // Welcome Status Filter Pills & OOTM shortcut
  document.querySelectorAll("#welcomeStatusFilters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      welcomeStatusFilter = pill.getAttribute("data-status-filter") || "all";
      document.querySelectorAll("#welcomeStatusFilters .filter-pill").forEach((p) => {
        p.classList.toggle("active", p === pill);
      });
      renderWelcomeView();
    });
  });

  document.getElementById("statOotmCardBtn").addEventListener("click", () => {
    const targetId = state.officerOfMonth?.officerId || state.officers[0]?.id;
    if (targetId) navigateTo("officer", targetId);
  });

  // Officer Commendation / Warning Form
  document.getElementById("officerRecordForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const type = document.getElementById("recordTypeSelect").value;
    const note = document.getElementById("recordNoteInput").value.trim();
    if (!note) return;

    state.officerRecords.push({
      id: `rec-${Date.now()}`,
      officerId: activeOfficerId,
      type,
      note,
      createdAt: formatNow()
    });
    document.getElementById("recordNoteInput").value = "";
    saveState();
    renderOfficerRecords(activeOfficerId);
    showToast("تمت إضافة السجل لملف العسكري.");
  });

  // Copy Formatted Discord Report
  function copyTextWithFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    return Promise.resolve();
  }

  document.getElementById("copyDiscordReportBtn").addEventListener("click", () => {
    const ootm = state.officerOfMonth || DEFAULT_OFFICER_OF_MONTH;
    const ootmOfficer = state.officers.find((o) => o.id === ootm.officerId);

    const ranked = state.officers
      .map((o) => ({ officer: o, best: getOfficerBestScore(o.id) }))
      .filter((item) => item.best.evalCount > 0 || item.best.hours > 0)
      .sort((a, b) => b.best.totalScore - a.best.totalScore || b.best.hours - a.best.hours)
      .slice(0, 5);

    const lines = [
      "**🛡️ تقرير شرطة لوس سانتوس — LSPD ECHO**",
      `📅 التاريخ: ${formatNow()}`,
      ""
    ];

    if (ootmOfficer) {
      lines.push(`🏆 **عسكري الشهر (${ootm.period || "الحالي"}):** ${ootmOfficer.name} (${ootmOfficer.badge})`);
      if (ootm.reason) lines.push(`> ${ootm.reason}`);
      lines.push("");
    }

    lines.push("⭐ **أفضل العساكر (التقييم + الساعات):**");
    if (ranked.length === 0) {
      lines.push("- لا توجد تقييمات أو ساعات مسجلة بعد.");
    } else {
      ranked.forEach((item, idx) => {
        const att = getOfficerAttendanceStats(item.officer.id);
        const avgStr = item.best.avg !== null ? `${item.best.avg.toFixed(1)}/5` : "—";
        lines.push(`${idx + 1}. **${item.officer.name}** (${item.officer.badge}) — التقييم: \`${avgStr}\` | الساعات: \`${formatHours(item.best.hours)} س\` | النقاط: \`${item.best.totalScore}\` | حضر: \`${att.present}\` | لم يحضر: \`${att.absent}\``);
      });
    }

    lines.push("");
    lines.push("📋 **إحصائيات الحضور السريعة:**");
    const activeAtt = state.officers
      .map((o) => ({ officer: o, att: getOfficerAttendanceStats(o.id) }))
      .filter((x) => x.att.total > 0);
    if (activeAtt.length === 0) {
      lines.push("- لم يتم تسجيل جلسات حضور بعد.");
    } else {
      activeAtt.forEach((x) => {
        lines.push(`- ${x.officer.name}: حضر ${x.att.present} | لم يحضر ${x.att.absent}`);
      });
    }

    lines.push("");
    lines.push("*اعداد ABU D7IM*");

    copyTextWithFallback(lines.join("\n")).then(() => {
      showToast("تم نسخ التقرير بصيغة ديسكورد جاهز للصق!");
    });
  });

  // Export & Import JSON Backup
  document.getElementById("exportBackupBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lspd-echo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("تم تنزيل النسخة الاحتياطية بنجاح.");
  });

  document.getElementById("importBackupInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed.officers) || !Array.isArray(parsed.evaluations)) {
          showToast("ملف النسخة الاحتياطية غير صالح.");
          return;
        }
        state = {
          officers: parsed.officers,
          evaluations: parsed.evaluations,
          officerOfMonth: parsed.officerOfMonth || structuredClone(DEFAULT_OFFICER_OF_MONTH),
          attendanceSessions: Array.isArray(parsed.attendanceSessions) ? parsed.attendanceSessions : [],
          officerRecords: Array.isArray(parsed.officerRecords) ? parsed.officerRecords : [],
          hierarchy: Array.isArray(parsed.hierarchy) && parsed.hierarchy.length > 0 ? parsed.hierarchy : structuredClone(DEFAULT_HIERARCHY),
          promotionReqs: parsed.promotionReqs && typeof parsed.promotionReqs === "object" ? parsed.promotionReqs : {},
          ranks: Array.isArray(parsed.ranks) && parsed.ranks.length > 0 ? parsed.ranks : structuredClone(DEFAULT_RANKS),
          accounts: Array.isArray(parsed.accounts) && parsed.accounts.length > 0 ? parsed.accounts : structuredClone(DEFAULT_ACCOUNTS)
        };
        state.officers.forEach((o) => {
          o.rank = normalizeRank(o.rank);
        });
        saveState();
        renderAll();
        showToast("تمت استعادة النسخة الاحتياطية بنجاح!");
      } catch {
        showToast("تعذر قراءة ملف النسخة الاحتياطية.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  // Hierarchy Add & Reset
  document.getElementById("hierarchyAddForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const role = document.getElementById("hierarchyRoleInput").value.trim();
    const name = document.getElementById("hierarchyNameInput").value.trim();
    const tier = document.getElementById("hierarchyTierSelect").value;
    if (!role || !name) return;

    state.hierarchy.push({
      id: `hier-${Date.now()}`,
      role,
      name,
      tier
    });
    document.getElementById("hierarchyRoleInput").value = "";
    document.getElementById("hierarchyNameInput").value = "";
    saveState();
    renderAll();
    showToast(`تمت إضافة ${name} إلى السلم الإداري.`);
  });

  document.getElementById("resetHierarchyBtn").addEventListener("click", () => {
    if (!isAdmin()) return;
    state.hierarchy = structuredClone(DEFAULT_HIERARCHY);
    saveState();
    renderAll();
    showToast("تمت استعادة السلم الإداري الافتراضي.");
  });

  // Officer Print & One-Click Promotion
  document.getElementById("printOfficerBtn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("promoteOfficerBtn").addEventListener("click", () => {
    if (!isAdmin()) return;
    const officer = state.officers.find((o) => o.id === activeOfficerId);
    if (!officer) return;
    const nextRank = getNextRank(officer.rank);
    if (!nextRank) return;

    const prevRank = officer.rank;
    officer.rank = nextRank;
    state.officerRecords.push({
      id: `rec-${Date.now()}`,
      officerId: officer.id,
      type: "commendation",
      note: `ترقية مستحقة من (${prevRank}) إلى (${nextRank}).`,
      createdAt: formatNow()
    });
    saveState();
    renderAll();
    showToast(`🎉 تمت ترقية ${officer.name} إلى ${nextRank}!`);
  });

  // Promotion Requirements Toolbar & Ranks Editor Listeners
  document.getElementById("promoSearchInput").addEventListener("input", renderPromotionsView);
  document.getElementById("promoFilterSelect").addEventListener("change", renderPromotionsView);
  document.getElementById("saveAllPromotionsBtn").addEventListener("click", () => {
    saveState();
    renderAll();
    showToast("تم حفظ جميع خانات متطلبات الترقية بنجاح.");
  });

  document.getElementById("addNewRankForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const input = document.getElementById("newRankNameInput");
    const rankName = input.value.trim();
    if (!rankName) return;
    if (getRanksList().includes(rankName)) {
      showToast("هذه الرتبة موجودة بالفعل.");
      return;
    }
    state.ranks.push(rankName);
    input.value = "";
    saveState();
    renderAll();
    showToast(`تمت إضافة رتبة ${rankName}`);
  });

  document.getElementById("resetRanksBtn").addEventListener("click", () => {
    if (!isAdmin()) return;
    state.ranks = structuredClone(DEFAULT_RANKS);
    saveState();
    renderAll();
    showToast("تمت استعادة الرتب الافتراضية.");
  });

  // Topbar Admin Menu & Logout & Account Creation
  const adminSwitchModalEl = document.getElementById("adminSwitchModal");
  const adminSwitchErrorEl = document.getElementById("adminSwitchError");

  function openAdminSwitchModal() {
    adminSwitchErrorEl.style.display = "none";
    document.getElementById("adminSwitchUsername").value = "";
    document.getElementById("adminSwitchPassword").value = "";
    adminSwitchModalEl.style.display = "flex";
    setTimeout(() => document.getElementById("adminSwitchUsername").focus(), 30);
  }

  function closeAdminSwitchModal() {
    adminSwitchModalEl.style.display = "none";
  }

  document.getElementById("topAdminMenuBtn").addEventListener("click", () => {
    if (isAdmin()) {
      navigateTo("admin");
    } else {
      openAdminSwitchModal();
    }
  });

  document.getElementById("adminSwitchCloseBtn").addEventListener("click", closeAdminSwitchModal);
  document.getElementById("adminSwitchBackdrop").addEventListener("click", closeAdminSwitchModal);

  document.getElementById("adminSwitchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminSwitchUsername").value;
    const p = document.getElementById("adminSwitchPassword").value;
    const matched = authenticateUser(u, p);
    if (!matched || matched.role !== "admin") {
      adminSwitchErrorEl.textContent = "بيانات الدخول ليست لحساب إدارة أو كلمة المرور غير صحيحة.";
      adminSwitchErrorEl.style.display = "block";
      return;
    }
    saveSessionUser({ id: matched.id, username: matched.username, role: matched.role });
    closeAdminSwitchModal();
    applyRoleUI();
    navigateTo("admin");
    renderAll();
    showToast(`تم دخول قسم الإدارة (${matched.username})`);
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    saveSessionUser(null);
    appShellEl.classList.add("is-locked");
    loginErrorEl.style.display = "none";
    document.getElementById("loginUsernameInput").value = "";
    document.getElementById("loginPasswordInput").value = "";
    loginGateEl.classList.remove("is-hidden");
    setTimeout(() => document.getElementById("loginUsernameInput").focus(), 30);
  });

  document.getElementById("createAccountForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdmin()) return;
    const username = document.getElementById("newAccUsername").value.trim();
    const password = document.getElementById("newAccPassword").value;
    const role = document.getElementById("newAccRole").value;
    const note = document.getElementById("newAccNote").value.trim();
    if (!username || !password) return;

    const exists = (state.accounts || []).some((a) => a.username.toLowerCase() === username.toLowerCase());
    if (exists) {
      showToast("اسم المستخدم هذا موجود بالفعل.");
      return;
    }

    state.accounts.push({
      id: `acc-${Date.now()}`,
      username,
      password,
      role,
      note
    });
    document.getElementById("newAccUsername").value = "";
    document.getElementById("newAccPassword").value = "";
    document.getElementById("newAccNote").value = "";
    saveState();
    renderAdminView();
    showToast(`تم إنشاء حساب ${username} بنجاح.`);
  });

  // Ctrl+K Quick Search Modal
  const cmdModalEl = document.getElementById("quickSearchModal");
  const cmdInputEl = document.getElementById("cmdSearchInput");
  const cmdResultsEl = document.getElementById("cmdResultsList");

  function openQuickSearch() {
    cmdModalEl.style.display = "flex";
    cmdInputEl.value = "";
    renderCommandResults("");
    setTimeout(() => cmdInputEl.focus(), 20);
  }

  function closeQuickSearch() {
    cmdModalEl.style.display = "none";
  }

  function renderCommandResults(query) {
    const q = query.trim().toLowerCase();
    const sections = [
      { label: "Welcome — الصفحة الرئيسية", sub: "قسم الدخولية", action: () => navigateTo("welcome") },
      { label: "تقييم العساكر + عداد الساعات", sub: "قسم التقييم", action: () => navigateTo("evaluations") },
      { label: "تحضير العساكر", sub: "الحضور والغياب", action: () => navigateTo("attendance") },
      { label: "السلم الإداري", sub: "القيادة والتسلسل", action: () => navigateTo("hierarchy") },
      { label: "متطلبات الترقية", sub: "خانات متطلبات كل عسكري", action: () => navigateTo("promotions") }
    ];
    if (isAdmin()) {
      sections.push({ label: "الإدارة — الحسابات والصلاحيات", sub: "قسم الإدارة", action: () => navigateTo("admin") });
    }

    const items = [];
    sections.forEach((s) => {
      if (!q || s.label.toLowerCase().includes(q) || s.sub.toLowerCase().includes(q)) {
        items.push({ title: s.label, sub: s.sub, onPick: s.action });
      }
    });

    state.officers.forEach((o) => {
      if (!q || o.name.toLowerCase().includes(q) || o.badge.toLowerCase().includes(q) || o.rank.toLowerCase().includes(q)) {
        items.push({
          title: `${o.name} (${o.badge})`,
          sub: `${o.rank} • ${o.status}`,
          onPick: () => navigateTo("officer", o.id)
        });
      }
    });

    cmdResultsEl.innerHTML = "";
    if (items.length === 0) {
      cmdResultsEl.innerHTML = `<div class="empty-state">لا توجد نتائج مطابقة</div>`;
      return;
    }

    items.slice(0, 14).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cmd-result-item";
      btn.innerHTML = `
        <span>${escapeHtml(item.title)}</span>
        <span class="cmd-result-sub">${escapeHtml(item.sub)}</span>
      `;
      btn.addEventListener("click", () => {
        item.onPick();
        closeQuickSearch();
      });
      cmdResultsEl.appendChild(btn);
    });
  }

  document.getElementById("openQuickSearchBtn").addEventListener("click", openQuickSearch);
  document.getElementById("cmdCloseBtn").addEventListener("click", closeQuickSearch);
  document.getElementById("cmdBackdrop").addEventListener("click", closeQuickSearch);
  cmdInputEl.addEventListener("input", (e) => renderCommandResults(e.target.value));

  document.addEventListener("keydown", (e) => {
    if (appShellEl.classList.contains("is-locked")) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModalEl.style.display === "flex") closeQuickSearch();
      else openQuickSearch();
    } else if (e.key === "Escape") {
      if (cmdModalEl.style.display === "flex") closeQuickSearch();
      if (adminSwitchModalEl.style.display === "flex") closeAdminSwitchModal();
    }
  });

  // Init
  applyRoleUI();
  startLiveTacticalClock();
  renderCriteriaInputs();
  renderAll();
})();
