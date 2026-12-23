(() => {
  const STORAGE_KEY = "lspd_portal_state_v2";

  const CRITERIA = [
    { key: "discipline", label: "الانضباط والالتزام" },
    { key: "fieldwork", label: "التعامل الميداني والاحترافية" },
    { key: "response", label: "سرعة الاستجابة والبلاغات" },
    { key: "teamwork", label: "العمل الجماعي والتواصل" },
    { key: "reports", label: "جودة التقارير والأدلة" }
  ];

  // الاسم + رقم الديسكورد (نص وليس رقم: الأرقام الطويلة تفقد دقتها في JavaScript)
  const ROSTER = [
    ["Saad Hazza", "507189446832029726"],
    ["JEHAD ASIRI", "619122036182089728"],
    ["Faisal Ajhny", "743516535527833731"],
    ["Carlos Rivera", "1327923936469585971"],
    ["SULTAN ALANSARI", "727261209082068993"],
    ["Jehad Basem", "897052587956768808"],
    ["Nawaf Nasser", "1269607155678576672"],
    ["Ahmed Mansy", "1217573796437954684"],
    ["Fahad AlOtaibi", "279190187915870219"],
    ["Fhdy Fahad", "526202892496142347"],
    ["Nawaf Alzahrani", "879220216729600030"],
    ["Saad Mohammed", "612206982060965898"],
    ["Saud Alrshede", "1238423807275040798"],
    ["Hank Hoover", "450822208789676045"],
    ["Muteb Mansour", "1151811933398388777"],
    ["Abdullah Naif", "537507194141409290"],
    ["Rakan AlSalem", "1155593286988341248"],
    ["Dhiab Khalfan", "662204496142794773"],
    ["Abdullah Mubarak", "698504509520871474"],
    ["Nawaf Alharbi", "870453200413667329"],
    ["Suhail Mubark", "284322792126808064"],
    ["Mohammed Alharbi", "648607301359632454"],
    ["Ethan Winters", "972256003754188830"],
    ["Osama Alqahtani", "763474106678509638"],
    ["Mohammed Alzahrani", "479864153243254784"],
    ["Hasan Alsharif", "227024652847939584"],
    ["Musab Shamshoun", "596967374142570498"],
    ["Alwaleed Khalid", "326075573585707009"],
    ["Tamim ali", "833507211568873473"],
    ["Mithaq Al-Otaibi", "1051620405632315452"],
    ["Ziyad AlAhmari", "298976133377032192"],
    ["dhaydan altamimi", "576934691488137228"],
    ["Thabit BnJabal", "604809427601719302"]
  ];
  const OFFICER_NAMES = ROSTER.map((r) => r[0]);
  const DEFAULT_PASSWORD = "123";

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
      discordId: ROSTER[index][1],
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
    { id: "hier-6", role: "Echo Management", name: "Faisal Ajhny", tier: "management" },
    { id: "hier-7", role: "Echo Management", name: "Carlos Rivera", tier: "management" },
    { id: "hier-8", role: "Echo Management", name: "Jehad Basem", tier: "management" },
    { id: "hier-9", role: "Echo Management", name: "Ahmed Mansy", tier: "management" }
  ];

  const SESSION_KEY = "lspd_portal_session_v1";
  const LAST_VIEW_KEY = "lspd_portal_last_view_v1";

  const STAFF_ACCOUNTS = [
    { id: "acc-1", username: "1.gl", password: "123456", role: "admin", note: "حساب الإدارة" },
    { id: "acc-2", username: "d9li", password: "123456", role: "member", note: "حساب عضو" }
  ];

  // حساب لكل عسكري: اليوزر = رقم الديسكورد، والباسورد الافتراضي 123
  const MEMBER_ACCOUNTS = ROSTER.map(([name, discordId], index) => ({
    id: `acc-m-${index + 1}`,
    username: discordId,
    password: DEFAULT_PASSWORD,
    role: "member",
    note: name,
    officerId: `officer-${index + 1}`
  }));

  const DEFAULT_ACCOUNTS = [...STAFF_ACCOUNTS, ...MEMBER_ACCOUNTS];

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

  // أسماء المرسلين والمستلمين الافتراضية في قسم التقارير (قابلة للتعديل من الإدارة)
  const DEFAULT_REPORT_PEOPLE = {
    senders: ["Saad Hazza", "JEHAD ASIRI"],
    recipients: {
      "Watch Commander": ["MAKHDUR SHICHI"],
      "Deputy Police Chief": ["JAX lee"],
      "Chief Office": ["Abdullah Turki"]
    }
  };

  // واجهة الحالات والإنجازات في الصفحة الرئيسية (قابلة للتعديل من الإدارة فقط)
  const DEFAULT_ECHO_SHOWCASE = {
    title: "الحالات والإنجازات — سكواد إيكو",
    subtitle: "سجل الحالات الناجحة والعمليات والإنجازات الميدانية التي شارك فيها سكواد إيكو",
    successfulCasesCount: 12,
    customStats: [
      { id: "cstat-1", label: "عمليات ميدانية", value: "24" }
    ],
    items: [
      {
        id: "ach-1",
        category: "حالة ناجحة",
        title: "مشاركة ميدانية ناجحة",
        details: "تنفيذ المهمة بنجاح وتنسيق عالٍ بين أفراد سكواد إيكو.",
        date: "2026-12-15"
      }
    ]
  };

  function normalizeRank(rank) {
    return String(rank || "Officer I").split("|")[0].trim() || "Officer I";
  }

  // كتابات قديمة للأسماء (تُصحَّح تلقائياً في البيانات المحفوظة)
  const OLD_NAME_FIXES = {
    "Faisal Aljhny": "Faisal Ajhny",
    "Saud Alirshede": "Saud Alrshede",
    "Thabit Bnjabal": "Thabit BnJabal"
  };

  // يضيف رقم الديسكورد وحسابات العساكر للبيانات المحفوظة مسبقاً (مرة واحدة فقط)
  function migrateState(parsed) {
    parsed.officers.forEach((o) => {
      if (OLD_NAME_FIXES[o.name]) o.name = OLD_NAME_FIXES[o.name];
    });
    (parsed.hierarchy || []).forEach((h) => {
      if (OLD_NAME_FIXES[h.name]) h.name = OLD_NAME_FIXES[h.name];
    });
    ROSTER.forEach(([, discordId], index) => {
      const officer = parsed.officers.find((o) => o.id === `officer-${index + 1}`);
      if (officer && !officer.discordId) officer.discordId = discordId;
    });
    parsed.accounts.forEach((a) => {
      a.username = String(a.username);
    });
    // قسم عساكر الأسبوع والشهر (ساعات أسبوعية + تعديل شهري + الإعلانات المنشورة)
    if (!parsed.weeklyHours || typeof parsed.weeklyHours !== "object") parsed.weeklyHours = {};
    if (!parsed.monthlyHoursAdj || typeof parsed.monthlyHoursAdj !== "object") parsed.monthlyHoursAdj = {};
    if (!parsed.hoursAwards || typeof parsed.hoursAwards !== "object") parsed.hoursAwards = {};
    if (!Array.isArray(parsed.hoursAwards.history)) parsed.hoursAwards.history = [];
    if (!("week" in parsed.hoursAwards)) parsed.hoursAwards.week = null;
    if (!("month" in parsed.hoursAwards)) parsed.hoursAwards.month = null;
    // التحضير التلقائي + التقارير
    if (!parsed.attendanceLive || typeof parsed.attendanceLive !== "object") {
      parsed.attendanceLive = { open: false, sessionId: null, shift: "" };
    }
    if (!Array.isArray(parsed.reports)) parsed.reports = [];
    if (!parsed.reportPeople || typeof parsed.reportPeople !== "object") {
      parsed.reportPeople = structuredClone(DEFAULT_REPORT_PEOPLE);
    }
    if (!Array.isArray(parsed.reportPeople.senders)) parsed.reportPeople.senders = [];
    if (!parsed.reportPeople.recipients || typeof parsed.reportPeople.recipients !== "object") {
      parsed.reportPeople.recipients = {};
    }
    Object.keys(DEFAULT_REPORT_PEOPLE.recipients).forEach((role) => {
      if (!Array.isArray(parsed.reportPeople.recipients[role])) parsed.reportPeople.recipients[role] = [];
    });
    if (!parsed.echoShowcase || typeof parsed.echoShowcase !== "object") {
      parsed.echoShowcase = structuredClone(DEFAULT_ECHO_SHOWCASE);
    }
    if (!Array.isArray(parsed.echoShowcase.items)) parsed.echoShowcase.items = [];
    if (!Array.isArray(parsed.echoShowcase.customStats)) parsed.echoShowcase.customStats = [];
    if (typeof parsed.echoShowcase.successfulCasesCount !== "number") {
      parsed.echoShowcase.successfulCasesCount = Number(parsed.echoShowcase.successfulCasesCount || 0);
    }
    if (!parsed.memberAccountsSeeded) {
      MEMBER_ACCOUNTS.forEach((acc) => {
        const existing = parsed.accounts.find((a) => a.username === acc.username);
        if (existing) {
          if (!existing.officerId) existing.officerId = acc.officerId;
        } else {
          parsed.accounts.push({ ...acc });
        }
      });
      parsed.memberAccountsSeeded = true;
    }
    return parsed;
  }

  function createDefaultState() {
    return {
      memberAccountsSeeded: true,
      officers: structuredClone(DEFAULT_OFFICERS),
      evaluations: structuredClone(DEFAULT_EVALUATIONS),
      officerOfMonth: structuredClone(DEFAULT_OFFICER_OF_MONTH),
      attendanceSessions: [],
      officerRecords: [],
      hierarchy: structuredClone(DEFAULT_HIERARCHY),
      promotionReqs: {},
      ranks: structuredClone(DEFAULT_RANKS),
      accounts: structuredClone(DEFAULT_ACCOUNTS),
      weeklyHours: {},
      monthlyHoursAdj: {},
      hoursAwards: { week: null, month: null, history: [] },
      attendanceLive: { open: false, sessionId: null, shift: "" },
      reports: [],
      reportPeople: structuredClone(DEFAULT_REPORT_PEOPLE),
      echoShowcase: structuredClone(DEFAULT_ECHO_SHOWCASE)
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
        parsed.memberAccountsSeeded = true;
      }
      return migrateState(parsed);
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  let currentUser = null;

  function loadSessionUser() {
    // الجلسة محفوظة: لا يُطلب تسجيل الدخول مجدداً عند تحديث الصفحة، فقط عند الضغط على خروج.
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const saved = JSON.parse(raw);
      const found = (state.accounts || []).find(
        (acc) => acc.username.toLowerCase() === String(saved?.username || "").toLowerCase()
      );
      return found ? sessionFromAccount(found) : null;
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

  function sessionFromAccount(acc) {
    return { id: acc.id, username: acc.username, role: acc.role, officerId: acc.officerId || null };
  }

  // العسكري المرتبط بحساب المستخدم الحالي (إن وجد)
  function getMyOfficer() {
    if (!currentUser || !currentUser.officerId) return null;
    return state.officers.find((o) => o.id === currentUser.officerId) || null;
  }

  // الصفحات العامة للزوار والصفحات المتاحة للأعضاء (بدون التقييم أو التحضير أو الترقية أو ملفات العساكر)
  const PUBLIC_VIEWS = new Set(["welcome", "hierarchy", "topofficers", "login"]);
  const MEMBER_VIEWS = new Set(["welcome", "profile", "checkin", "hierarchy", "topofficers", "login"]);
  let pendingAfterLoginView = null;
  let profileOfficerId = null;
  let profileTab = "overview";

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

  const BACKUP_HISTORY_KEY = "lspd_portal_auto_backups_v1";
  const MAX_AUTO_BACKUPS = 12;
  const AUTO_BACKUP_INTERVAL_MS = 5 * 60 * 1000;

  function loadAutoBackups() {
    try {
      const raw = localStorage.getItem(BACKUP_HISTORY_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveAutoBackups(list) {
    let trimmed = list.slice(0, MAX_AUTO_BACKUPS);
    while (trimmed.length > 0) {
      try {
        localStorage.setItem(BACKUP_HISTORY_KEY, JSON.stringify(trimmed));
        return;
      } catch {
        trimmed = trimmed.slice(0, trimmed.length - 1);
      }
    }
  }

  function createBackupSnapshot(reason = "حفظ تلقائي", force = false) {
    try {
      const list = loadAutoBackups();
      const nowTs = Date.now();
      if (!force && list.length > 0 && nowTs - Number(list[0].ts || 0) < AUTO_BACKUP_INTERVAL_MS) {
        return false;
      }
      const snap = {
        id: `bak-${nowTs}`,
        ts: nowTs,
        createdAt: formatNow(),
        reason,
        counts: {
          officers: (state.officers || []).length,
          sessions: (state.attendanceSessions || []).length,
          evals: (state.evaluations || []).length,
          reports: (state.reports || []).length
        },
        data: structuredClone(state)
      };
      list.unshift(snap);
      saveAutoBackups(list);
      return true;
    } catch {
      return false;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      createBackupSnapshot("حفظ تلقائي", false);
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

  // Echo Splash Gate & Login Section
  const echoGateEl = document.getElementById("echoIntroGate");
  const echoEnterBtn = document.getElementById("echoEnterBtn");
  const loginFormEl = document.getElementById("loginForm");
  const loginErrorEl = document.getElementById("loginErrorMsg");
  const appShellEl = document.getElementById("appShell");

  function applyRoleUI() {
    const admin = isAdmin();
    const loggedIn = Boolean(currentUser);
    document.body.classList.toggle("role-admin", admin);
    document.body.classList.toggle("role-member", !admin);
    document.body.classList.toggle("is-guest", !loggedIn);
    document.body.classList.toggle("is-logged-in", loggedIn);

    const me = getMyOfficer();
    document.body.classList.toggle("has-profile", Boolean(me));
    document.getElementById("currentUserNameLabel").textContent = currentUser
      ? me && !admin
        ? me.name
        : currentUser.username
      : "—";
    const roleBadge = document.getElementById("currentUserRoleBadge");
    roleBadge.textContent = admin ? "إدارة" : "عضو";
    roleBadge.classList.toggle("is-admin", admin);
    document.getElementById("portalModeHint").textContent = admin
      ? "صلاحية الإدارة الكاملة (تعديل وإدارة الحسابات)"
      : loggedIn
        ? "وضع العرض للأعضاء"
        : "وضع التصفح العام";
  }

  function unlockPortal(targetView = "welcome") {
    echoGateEl.classList.add("is-hidden");
    appShellEl.classList.remove("is-locked");
    applyRoleUI();
    navigateTo(targetView);
  }

  function enterPortalFromEcho() {
    // دخول مباشر للموقع بدون فرض تسجيل دخول؛ التسجيل مطلوب فقط للبيانات الخاصة مثل الملف الشخصي أو الإدارة
    unlockPortal("welcome");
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
    saveSessionUser(sessionFromAccount(matched));
    profileTab = "overview";
    applyRoleUI();

    let nextView = "welcome";
    if (matched.role === "admin") {
      nextView = pendingAfterLoginView && matched.officerId ? pendingAfterLoginView : "welcome";
    } else if (pendingAfterLoginView === "checkin") {
      nextView = "checkin";
    } else if (pendingAfterLoginView === "profile" || matched.officerId) {
      nextView = "profile";
    }
    pendingAfterLoginView = null;
    unlockPortal(nextView);
    renderAll();
    const greetName = matched.role === "admin" ? matched.username : matched.note || matched.username;
    showToast(`أهلاً بك ${greetName} (${matched.role === "admin" ? "إدارة" : "عضو"})`);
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
    if (!currentUser) {
      if (view === "profile" || view === "checkin") {
        pendingAfterLoginView = view;
        view = "login";
      } else if (!PUBLIC_VIEWS.has(view)) {
        view = "welcome";
      }
      officerId = null;
    } else if (!isAdmin()) {
      if (view === "login") {
        view = getMyOfficer() ? "profile" : "welcome";
      } else if (!MEMBER_VIEWS.has(view)) {
        view = "welcome";
      }
      officerId = null;
    } else if (view === "login") {
      view = "welcome";
    }

    if (view !== "login") {
      pendingAfterLoginView = null;
    }

    if (view === "profile") {
      profileOfficerId = isAdmin()
        ? officerId || (getMyOfficer() && getMyOfficer().id) || activeOfficerId
        : (currentUser?.officerId || null);
    }
    currentView = view;
    try {
      if (currentUser && view !== "login" && view !== "officer") localStorage.setItem(LAST_VIEW_KEY, view);
    } catch { /* ignore */ }
    document.querySelectorAll(".rail-btn[data-jump-view]").forEach((l) => {
      const btnView = l.getAttribute("data-jump-view");
      const isProfileRedirect = view === "login" && pendingAfterLoginView && btnView === pendingAfterLoginView;
      l.classList.toggle("active", btnView === view || isProfileRedirect);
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
    } else if (view === "login") {
      document.getElementById("view-login").classList.add("active");
      if (loginErrorEl) loginErrorEl.style.display = "none";
      const subEl = document.getElementById("loginSectionSub");
      if (subEl) {
        subEl.textContent =
          pendingAfterLoginView
            ? "سجّل دخولك الآن لعرض ملفك الشخصي وبياناتك الخاصة"
            : "سجّل دخولك للوصول إلى ملفك الشخصي وبياناتك الخاصة، أو للدخول كإدارة";
      }
      setTimeout(() => document.getElementById("loginUsernameInput")?.focus(), 40);
    } else if (view === "profile") {
      document.getElementById("view-profile").classList.add("active");
      renderProfileView();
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
    } else if (view === "topofficers") {
      document.getElementById("view-topofficers").classList.add("active");
      renderTopOfficersView();
    } else if (view === "checkin") {
      document.getElementById("view-checkin").classList.add("active");
      renderCheckinView();
    } else if (view === "reports") {
      document.getElementById("view-reports").classList.add("active");
      renderReportsView();
    } else if (view === "achievements") {
      if (!isAdmin()) {
        openAdminSwitchModal();
        return;
      }
      document.getElementById("view-achievements").classList.add("active");
      renderAchievementsAdminView();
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
    if (!isAdmin()) return; // الأعضاء لا يرون قائمة الزملاء إطلاقاً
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
    document.getElementById("nav-topofficers")?.classList.toggle("active", currentView === "topofficers");
    document.getElementById("nav-reports")?.classList.toggle("active", currentView === "reports");
    document.getElementById("nav-achievements")?.classList.toggle("active", currentView === "achievements");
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
      renderEchoShowcase();
      return;
    }

    filtered.forEach((officer) => {
      const avg = getOfficerAverage(officer.id);
      const adminMode = isAdmin();
      const card = document.createElement(adminMode ? "button" : "div");
      if (adminMode) card.type = "button";
      card.className = `preview-officer-card${adminMode ? "" : " is-readonly"}`;
      const metaLine = adminMode
        ? `${escapeHtml(officer.badge)} • ${avg !== null ? `تقييم ${avg.toFixed(1)}/5` : escapeHtml(officer.status)}`
        : `${escapeHtml(officer.badge)} • ${escapeHtml(officer.rank)} • ${escapeHtml(officer.status)}`;
      card.innerHTML = `
        <div class="preview-avatar">${escapeHtml(getInitials(officer.name))}</div>
        <div class="preview-info">
          <div class="preview-name">${escapeHtml(officer.name)}</div>
          <div class="preview-meta">${metaLine}</div>
        </div>
      `;
      if (adminMode) {
        card.addEventListener("click", () => navigateTo("officer", officer.id));
      }
      grid.appendChild(card);
    });
    renderEchoShowcase();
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
        <button type="button" class="btn btn-outline btn-xs admin-only" id="openOotmProfileBtn">عرض ملفه ←</button>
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
      if (isAdmin()) {
        card.addEventListener("click", () => navigateTo("officer", item.officer.id));
      } else {
        card.style.cursor = "default";
      }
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
          <button type="button" class="link-btn admin-only">فتح المكان ←</button>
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

  let editingAttSessionId = null;
  let editingAttSessionSearch = "";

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
        if (!session.records) session.records = {};
        if (!session.reasons) session.reasons = {};
        const records = session.records;
        const reasons = session.reasons;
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

        const isEditing = isAdmin() && editingAttSessionId === session.id;
        let editorHtml = "";
        if (isEditing) {
          const sq = editingAttSessionSearch.trim().toLowerCase();
          const filteredOfficers = sq
            ? state.officers.filter((o) => o.name.toLowerCase().includes(sq) || o.badge.toLowerCase().includes(sq))
            : state.officers;
          const rowsHtml = filteredOfficers
            .map((o) => {
              const st = records[o.id] || "";
              const rsn = reasons[o.id] || "";
              return `
                <div class="att-edit-row" data-edit-officer="${escapeHtml(o.id)}">
                  <div class="att-edit-officer">
                    <span class="nav-slot-badge">${escapeHtml(o.badge)}</span>
                    <span class="att-check-name" dir="ltr">${escapeHtml(o.name)}</span>
                  </div>
                  <div class="att-toggle-group">
                    <button type="button" class="att-toggle-btn present${st === "present" ? " active" : ""}" data-sess-set="present">حاضر</button>
                    <button type="button" class="att-toggle-btn absent${st === "absent" ? " active" : ""}" data-sess-set="absent">لم يحضر</button>
                    <button type="button" class="att-toggle-btn excused${st === "excused" ? " active" : ""}" data-sess-set="excused">عذر</button>
                  </div>
                  ${
                    st === "excused"
                      ? `<input type="text" class="att-excuse-input att-edit-reason" placeholder="سبب العذر..." value="${escapeHtml(rsn)}" />`
                      : ""
                  }
                </div>`;
            })
            .join("");

          editorHtml = `
            <div class="att-session-editor">
              <div class="att-session-editor-head">
                <input type="search" class="att-search-input att-edit-search" placeholder="ابحث عن عسكري داخل الجلسة..." value="${escapeHtml(editingAttSessionSearch)}" />
                <button type="button" class="btn btn-outline btn-xs" data-close-edit-session>إغلاق التعديل</button>
              </div>
              <div class="att-session-editor-list">${rowsHtml || `<div class="empty-state">لا يوجد اسم مطابق</div>`}</div>
            </div>`;
        }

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
          ${editorHtml}
          <div class="eval-item-foot">
            <span>إجمالي المسجلين: ${presentCount + absentCount + excusedCount}</span>
            <div class="att-session-foot-btns admin-only">
              <button type="button" class="btn btn-outline btn-xs" data-edit-session="${escapeHtml(session.id)}">${isEditing ? "إغلاق التعديل" : "تعديل الحضور"}</button>
              <button type="button" class="delete-eval-btn" data-delete-session="${escapeHtml(session.id)}">حذف</button>
            </div>
          </div>
        `;

        card.querySelector("[data-edit-session]")?.addEventListener("click", () => {
          editingAttSessionId = isEditing ? null : session.id;
          editingAttSessionSearch = "";
          renderAttendanceSessions();
        });

        if (isEditing) {
          card.querySelector("[data-close-edit-session]")?.addEventListener("click", () => {
            editingAttSessionId = null;
            editingAttSessionSearch = "";
            renderAttendanceSessions();
          });
          const searchEl = card.querySelector(".att-edit-search");
          if (searchEl) {
            searchEl.addEventListener("input", (e) => {
              editingAttSessionSearch = e.target.value;
              const pos = e.target.selectionStart;
              renderAttendanceSessions();
              const nextInp = document.querySelector(".att-edit-search");
              if (nextInp) {
                nextInp.focus();
                nextInp.setSelectionRange(pos, pos);
              }
            });
          }
          card.querySelectorAll(".att-edit-row").forEach((row) => {
            const oid = row.getAttribute("data-edit-officer");
            row.querySelectorAll("[data-sess-set]").forEach((btn) => {
              btn.addEventListener("click", () => {
                const targetStatus = btn.getAttribute("data-sess-set");
                if (session.records[oid] === targetStatus) {
                  delete session.records[oid];
                  delete session.reasons[oid];
                } else {
                  session.records[oid] = targetStatus;
                  if (targetStatus !== "excused") delete session.reasons[oid];
                }
                saveState();
                renderAll();
                showToast("تم تحديث الحضور وتعديل الإحصائيات تلقائياً.");
              });
            });
            const rsnEl = row.querySelector(".att-edit-reason");
            if (rsnEl) {
              rsnEl.addEventListener("input", (e) => {
                session.reasons[oid] = e.target.value;
                saveState();
              });
            }
          });
        }

        card.querySelector("[data-delete-session]").addEventListener("click", () => {
          if (editingAttSessionId === session.id) editingAttSessionId = null;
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
    renderAttendanceLivePanel();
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
            matchedOfficer && isAdmin()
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
    const allAccounts = state.accounts || [];
    const aq = (document.getElementById("accountsSearchInput").value || "").trim().toLowerCase();
    const officerOf = (acc) => state.officers.find((o) => o.id === acc.officerId);
    const accounts = aq
      ? allAccounts.filter(
          (a) =>
            a.username.toLowerCase().includes(aq) ||
            String(a.note || "").toLowerCase().includes(aq) ||
            (officerOf(a) && officerOf(a).name.toLowerCase().includes(aq))
        )
      : allAccounts;
    document.getElementById("accountsCountTag").textContent = `${allAccounts.length} حساب`;

    const linkSel = document.getElementById("newAccOfficer");
    if (linkSel && linkSel.options.length !== state.officers.length + 2) {
      linkSel.innerHTML =
        `<option value="">إنشاء ملف جديد تلقائياً (حسب اسم الشخصية)</option>` +
        `<option value="__none">بدون ربط</option>` +
        state.officers.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.name)}</option>`).join("");
    }
    const rankSel = document.getElementById("newAccRank");
    if (rankSel) {
      const prev = rankSel.value;
      const rl = getRanksList();
      rankSel.innerHTML = rl.map((r) => `<option value="${escapeHtml(r)}">${escapeHtml(r)}</option>`).join("");
      rankSel.value = rl.includes(prev) ? prev : (rl.includes("Officer I") ? "Officer I" : rl[0]);
    }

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
            ${officerOf(acc) ? `<span class="eval-meta" style="display:inline;margin-inline-start:8px;" dir="ltr">(${escapeHtml(officerOf(acc).name)})</span>` : acc.note ? `<span class="eval-meta" style="display:inline;margin-inline-start:8px;">(${escapeHtml(acc.note)})</span>` : ""}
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
          <select class="promo-select" data-acc-officer dir="ltr" aria-label="ربط بملف عسكري">
            <option value="">بدون ربط</option>
            ${state.officers.map((o) => `<option value="${escapeHtml(o.id)}"${acc.officerId === o.id ? " selected" : ""}>${escapeHtml(o.name)}</option>`).join("")}
          </select>
          <div class="quick-att-btns">
            <button type="button" class="btn btn-outline btn-xs" data-acc-reset title="إرجاع كلمة المرور إلى 123">تصفير 123</button>
            <button type="button" class="btn btn-outline btn-xs" data-acc-save>حفظ</button>
            <button type="button" class="delete-eval-btn" data-acc-delete ${isSelf ? "disabled title='لا يمكنك حذف حسابك الحالي'" : ""}>حذف</button>
          </div>
        </div>
      `;

      const passInput = card.querySelector("[data-acc-pass]");
      const roleSelect = card.querySelector("[data-acc-role]");
      const officerSelect = card.querySelector("[data-acc-officer]");

      card.querySelector("[data-acc-reset]").addEventListener("click", () => {
        acc.password = DEFAULT_PASSWORD;
        saveState();
        renderAdminView();
        showToast(`تم تصفير كلمة مرور ${acc.username} إلى ${DEFAULT_PASSWORD}.`);
      });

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
        acc.officerId = officerSelect.value || null;
        if (isSelf) {
          saveSessionUser(sessionFromAccount(acc));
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
    renderAdminBackupPanel();
  }

  function renderAdminBackupPanel() {
    const listEl = document.getElementById("adminBackupHistoryList");
    const countEl = document.getElementById("backupHistoryCountTag");
    if (!listEl || !countEl) return;
    const backups = loadAutoBackups();
    countEl.textContent = `${backups.length} نسخة`;
    if (backups.length === 0) {
      listEl.innerHTML = `<div class="empty-state">لا توجد نقاط استعادة محفوظة بعد — اضغط "إنشاء نقطة استعادة الآن" أو ستُحفظ تلقائياً عند أول تعديل.</div>`;
      return;
    }
    listEl.innerHTML = "";
    backups.forEach((snap) => {
      const c = snap.counts || {};
      const item = document.createElement("div");
      item.className = "eval-item";
      item.innerHTML = `
        <div class="eval-item-head">
          <div>
            <span class="eval-target" dir="rtl">${escapeHtml(snap.reason || "نسخة احتياطية")}</span>
            <div class="eval-meta" dir="ltr">${escapeHtml(snap.createdAt || "")}</div>
          </div>
          <div class="att-stat-pills">
            <span class="att-pill att-pill-yes">عساكر: ${Number(c.officers || 0)}</span>
            <span class="att-pill att-pill-hours">تحضير: ${Number(c.sessions || 0)}</span>
            <span class="att-pill att-pill-excused">تقارير: ${Number(c.reports || 0)}</span>
          </div>
        </div>
        <div class="eval-item-foot">
          <span>تقييمات: ${Number(c.evals || 0)}</span>
          <div class="att-session-foot-btns">
            <button type="button" class="btn btn-primary btn-xs" data-bak-restore="${escapeHtml(snap.id)}">استعادة</button>
            <button type="button" class="btn btn-outline btn-xs" data-bak-dl="${escapeHtml(snap.id)}">تنزيل</button>
            <button type="button" class="delete-eval-btn" data-bak-del="${escapeHtml(snap.id)}">حذف</button>
          </div>
        </div>
      `;
      item.querySelector("[data-bak-restore]").addEventListener("click", () => {
        if (!window.confirm(`استعادة النسخة المحفوظة بتاريخ (${snap.createdAt})؟ سيتم حفظ نسخة أمان تلقائية للوضع الحالي قبل الاستعادة.`)) return;
        createBackupSnapshot("قبل الاستعادة", true);
        state = migrateState(structuredClone(snap.data));
        saveState();
        renderAll();
        showToast("تمت استعادة النسخة الاحتياطية بنجاح.");
      });
      item.querySelector("[data-bak-dl]").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(snap.data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `lspd-echo-snapshot-${String(snap.createdAt || "backup").replace(/[: ]/g, "-")}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      });
      item.querySelector("[data-bak-del]").addEventListener("click", () => {
        const next = loadAutoBackups().filter((b) => b.id !== snap.id);
        saveAutoBackups(next);
        renderAdminBackupPanel();
        showToast("تم حذف نقطة الاستعادة.");
      });
      listEl.appendChild(item);
    });
  }

  // ==========================================================
  // صفحة البروفايل الشخصي (يرى العضو بياناته فقط)
  // ==========================================================
  const PROFILE_TABS = [
    { key: "overview", label: "نظرة عامة", icon: "fa-compass" },
    { key: "attendance", label: "الحضور", icon: "fa-clipboard-check" },
    { key: "account", label: "حسابي", icon: "fa-user-gear" }
  ];

  const ATT_LABELS = {
    present: { text: "حضر", cls: "att-pill-yes" },
    absent: { text: "لم يحضر", cls: "att-pill-no" },
    excused: { text: "بعذر", cls: "att-pill-excused" }
  };

  function isDefaultNotes(officer) {
    const n = String(officer.notes || "").trim();
    return !n || (n.startsWith("سجل وملاحظات العسكري") && n.endsWith("يمكنك تعديل هذه المساحة وحفظها."));
  }

  function profileRing(avg) {
    const C = 2 * Math.PI * 42;
    const pct = avg === null ? 0 : Math.max(0, Math.min(1, avg / 5));
    return `
      <div class="pf-ring" role="img" aria-label="متوسط التقييم">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle class="pf-ring-bg" cx="50" cy="50" r="42"></circle>
          <circle class="pf-ring-fg" cx="50" cy="50" r="42" stroke-dasharray="${(pct * C).toFixed(1)} ${C.toFixed(1)}"></circle>
        </svg>
        <div class="pf-ring-text"><strong>${avg === null ? "—" : avg.toFixed(1)}</strong><span>من 5</span></div>
      </div>`;
  }

  function profileCriteriaBars(evals) {
    if (evals.length === 0) return `<div class="empty-state">لا توجد تقييمات بعد.</div>`;
    return CRITERIA.map((crit) => {
      const critAvg = evals.reduce((acc, ev) => acc + Number(ev.scores?.[crit.key] || 0), 0) / evals.length;
      const pct = Math.min(100, Math.max(0, (critAvg / 5) * 100));
      return `
        <div class="breakdown-item">
          <div class="breakdown-top"><span>${escapeHtml(crit.label)}</span><strong>${critAvg.toFixed(1)} / 5</strong></div>
          <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct}%"></div></div>
        </div>`;
    }).join("");
  }

  function profileEvalCard(ev) {
    const avg = calcEvalAvg(ev.scores);
    const hours = Number(ev.hours || 0);
    return `
      <article class="pf-item">
        <header class="pf-item-head">
          <div>
            <strong>${escapeHtml(ev.tag)}</strong>
            <span class="pf-item-meta">المُقيِّم: ${escapeHtml(ev.evaluator)} • ${escapeHtml(ev.createdAt)}</span>
          </div>
          <div class="eval-badges">
            ${hours > 0 ? `<span class="att-pill att-pill-hours"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> +${escapeHtml(formatHours(hours))} س</span>` : ""}
            <span class="eval-score-pill"><i class="fa-solid fa-star" aria-hidden="true"></i> ${avg.toFixed(1)}</span>
          </div>
        </header>
        <p class="pf-item-text">${escapeHtml(ev.comment)}</p>
        <div class="pf-score-chips">
          ${CRITERIA.map((c) => `<span class="pf-chip">${escapeHtml(c.label)} <b>${Number(ev.scores?.[c.key] || 0)}</b></span>`).join("")}
        </div>
      </article>`;
  }

  function profileTabOverview(ctx) {
    const { officer, evals, req, nextRank } = ctx;
    const ranks = getRanksList();
    const curIdx = ranks.indexOf(officer.rank);
    const ladder = ranks
      .map((r, i) => {
        const cls = i < curIdx ? "done" : i === curIdx ? "current" : nextRank === r ? "next" : "";
        return `<li class="pf-rank ${cls}" dir="ltr"><span class="pf-rank-dot"></span><span>${escapeHtml(r)}</span></li>`;
      })
      .join("");

    const needed = parseFloat(String(req.requiredHours || "").replace(",", "."));
    const hasNeeded = Number.isFinite(needed) && needed > 0;
    const hoursPct = hasNeeded ? Math.min(100, Math.round((ctx.hours / needed) * 100)) : 0;
    const rows = [
      ["الترقية إلى", req.targetRank ? `<span dir="ltr">${escapeHtml(req.targetRank)}</span>` : ""],
      ["الساعات المطلوبة", escapeHtml(req.requiredHours)],
      ["الونقات", escapeHtml(req.exam)],
      ["المهام / التقارير", escapeHtml(req.tasks)],
      ["ملاحظات", escapeHtml(req.notes)]
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div class="pf-kv"><span>${k}</span><strong>${v}</strong></div>`)
      .join("");

    return `
      <div class="pf-grid">
        <section class="pf-card pf-span-2">
          <h3 class="pf-card-title"><i class="fa-solid fa-stairs" aria-hidden="true"></i> مسيرتك في الرتب</h3>
          <ol class="pf-ladder">${ladder}</ol>
        </section>

        <section class="pf-card pf-span-2">
          <h3 class="pf-card-title"><i class="fa-solid fa-chart-line" aria-hidden="true"></i> متطلبات ترقيتك</h3>
          ${
            nextRank
              ? `<div class="pf-promo-state ${req.status === "ready" ? "is-ready" : ""}">
                   <i class="fa-solid ${req.status === "ready" ? "fa-circle-check" : "fa-hourglass-half"}" aria-hidden="true"></i>
                   ${req.status === "ready" ? "جاهز للترقية" : "قيد الإكمال"}
                 </div>
                 ${
                   hasNeeded
                     ? `<div class="breakdown-item">
                          <div class="breakdown-top"><span>ساعاتك مقابل المطلوب</span><strong>${formatHours(ctx.hours)} / ${formatHours(needed)}</strong></div>
                          <div class="breakdown-track"><div class="breakdown-fill" style="width:${hoursPct}%"></div></div>
                        </div>`
                     : ""
                 }
                 ${rows || `<div class="empty-state">لم تحدد الإدارة متطلبات بعد.</div>`}`
              : `<div class="empty-state">أنت في أعلى رتبة متاحة.</div>`
          }
        </section>

        ${
          isDefaultNotes(officer)
            ? ""
            : `<section class="pf-card pf-span-2">
                 <h3 class="pf-card-title"><i class="fa-solid fa-note-sticky" aria-hidden="true"></i> سجلك وملاحظات الإدارة</h3>
                 <p class="pf-notes">${escapeHtml(officer.notes)}</p>
               </section>`
        }
      </div>`;
  }

  function profileTabEvals(ctx) {
    const { evals } = ctx;
    return `
      <div class="pf-grid">
        <section class="pf-card">
          <h3 class="pf-card-title"><i class="fa-solid fa-chart-simple" aria-hidden="true"></i> متوسطاتك حسب المعيار</h3>
          <div class="criteria-breakdown">${profileCriteriaBars(evals)}</div>
        </section>
        <section class="pf-card pf-span-2">
          <h3 class="pf-card-title"><i class="fa-solid fa-star" aria-hidden="true"></i> سجل تقييماتك (${evals.length})</h3>
          <div class="pf-list">
            ${
              evals.length === 0
                ? `<div class="empty-state">لا توجد تقييمات مسجلة لك حتى الآن.</div>`
                : evals.slice().reverse().map(profileEvalCard).join("")
            }
          </div>
        </section>
      </div>`;
  }

  function profileTabAttendance(ctx) {
    const { officer, att } = ctx;
    const total = att.present + att.absent + att.excused;
    const a = total ? (att.present / total) * 100 : 0;
    const b = total ? a + (att.absent / total) * 100 : 0;
    const donut = total
      ? `conic-gradient(var(--success) 0 ${a}%, var(--danger) ${a}% ${b}%, var(--warning) ${b}% 100%)`
      : "conic-gradient(rgba(var(--ov-rgb), .12) 0 100%)";
    const mine = state.attendanceSessions
      .filter((s) => s.records && s.records[officer.id])
      .slice()
      .reverse();

    return `
      <div class="pf-grid">
        <section class="pf-card">
          <h3 class="pf-card-title"><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> ملخص حضورك</h3>
          <div class="pf-donut-wrap">
            <div class="pf-donut" style="background:${donut}">
              <div class="pf-donut-hole"><strong>${att.rate === null ? "—" : att.rate + "%"}</strong><span>نسبة الحضور</span></div>
            </div>
            <div class="pf-legend">
              <span><i class="pf-dot ok"></i> حضر <b>${att.present}</b></span>
              <span><i class="pf-dot bad"></i> لم يحضر <b>${att.absent}</b></span>
              <span><i class="pf-dot warn"></i> بعذر <b>${att.excused}</b></span>
              <span><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ساعاتك <b>${formatHours(ctx.hours)}</b></span>
            </div>
          </div>
        </section>
        <section class="pf-card pf-span-2">
          <h3 class="pf-card-title"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i> جلساتك (${mine.length})</h3>
          <div class="pf-list">
            ${
              mine.length === 0
                ? `<div class="empty-state">لا توجد جلسات تحضير مسجلة لك بعد.</div>`
                : mine
                    .map((sess) => {
                      const st = ATT_LABELS[sess.records[officer.id]] || ATT_LABELS.absent;
                      const reason = sess.records[officer.id] === "excused" ? sess.reasons?.[officer.id] : "";
                      return `
                        <article class="pf-item pf-item-row">
                          <div>
                            <strong>${escapeHtml(sess.shift)}</strong>
                            <span class="pf-item-meta">${escapeHtml(sess.date)} • المسؤول: ${escapeHtml(sess.recorder)}</span>
                            ${reason ? `<span class="pf-item-meta">العذر: ${escapeHtml(reason)}</span>` : ""}
                          </div>
                          <span class="att-pill ${st.cls}">${st.text}</span>
                        </article>`;
                    })
                    .join("")
            }
          </div>
        </section>
      </div>`;
  }

  function profileTabRecords(ctx) {
    const { records } = ctx;
    return `
      <section class="pf-card">
        <h3 class="pf-card-title"><i class="fa-solid fa-award" aria-hidden="true"></i> الأوسمة والتنبيهات (${records.length})</h3>
        <div class="pf-list">
          ${
            records.length === 0
              ? `<div class="empty-state">لا توجد أوسمة أو تنبيهات مسجلة لك.</div>`
              : records
                  .slice()
                  .reverse()
                  .map((rec) => {
                    const good = rec.type === "commendation";
                    return `
                      <article class="pf-item pf-record ${good ? "good" : "warn"}">
                        <header class="pf-item-head">
                          <strong><i class="fa-solid ${good ? "fa-award" : "fa-triangle-exclamation"}" aria-hidden="true"></i> ${good ? "وسام / تكريم" : "تنبيه إداري"}</strong>
                          <span class="pf-item-meta">${escapeHtml(rec.createdAt)}</span>
                        </header>
                        <p class="pf-item-text">${escapeHtml(rec.note)}</p>
                      </article>`;
                  })
                  .join("")
          }
        </div>
      </section>`;
  }

  function profileTabAccount(ctx) {
    const { officer, isSelf } = ctx;
    return `
      <div class="pf-grid">
        <section class="pf-card">
          <h3 class="pf-card-title"><i class="fa-solid fa-id-badge" aria-hidden="true"></i> بيانات الحساب</h3>
          <div class="pf-kv"><span>الاسم</span><strong dir="ltr">${escapeHtml(officer.name)}</strong></div>
          <div class="pf-kv"><span>اسم المستخدم (رقم الديسكورد)</span><strong dir="ltr">${escapeHtml(officer.discordId || "—")}</strong></div>
          <div class="pf-kv"><span>الرقم الوظيفي</span><strong dir="ltr">${escapeHtml(officer.badge)}</strong></div>
          <div class="pf-kv"><span>الصلاحية</span><strong>${isSelf && isAdmin() ? "إدارة" : "عضو"}</strong></div>
        </section>
        ${
          isSelf
            ? `<section class="pf-card">
                 <h3 class="pf-card-title"><i class="fa-solid fa-key" aria-hidden="true"></i> تغيير كلمة المرور</h3>
                 <form id="changePassForm" class="styled-form" autocomplete="off">
                   <div class="form-group">
                     <label for="cpOld">كلمة المرور الحالية</label>
                     <input type="password" id="cpOld" dir="ltr" autocomplete="current-password" required />
                   </div>
                   <div class="form-group">
                     <label for="cpNew">كلمة المرور الجديدة</label>
                     <input type="password" id="cpNew" dir="ltr" autocomplete="new-password" minlength="4" required />
                   </div>
                   <div class="form-group">
                     <label for="cpNew2">تأكيد كلمة المرور الجديدة</label>
                     <input type="password" id="cpNew2" dir="ltr" autocomplete="new-password" minlength="4" required />
                   </div>
                   <div id="cpError" class="login-error" style="display:none;"></div>
                   <button type="submit" class="btn btn-primary btn-full">حفظ كلمة المرور</button>
                 </form>
               </section>`
            : ""
        }
      </div>`;
  }

  function renderProfileView() {
    const root = document.getElementById("profileRoot");
    if (!root) return;
    const officer = state.officers.find((o) => o.id === profileOfficerId);

    if (!officer) {
      root.innerHTML = `
        <section class="pf-card pf-empty">
          <i class="fa-solid fa-user-slash" aria-hidden="true"></i>
          <h3>حسابك غير مربوط بملف عسكري</h3>
          <p>تواصل مع الإدارة لربط حسابك بملفك الشخصي.</p>
        </section>`;
      return;
    }

    const isSelf = Boolean(currentUser && currentUser.officerId === officer.id);
    const evals = getOfficerEvaluations(officer.id);
    const avg = getOfficerAverage(officer.id);
    const att = getOfficerAttendanceStats(officer.id);
    const hours = getOfficerTotalHours(officer.id);
    const records = state.officerRecords.filter((r) => r.officerId === officer.id);
    const commends = records.filter((r) => r.type === "commendation").length;
    const warns = records.filter((r) => r.type === "warning").length;
    const req = getOfficerPromoReq(officer);
    const nextRank = getNextRank(officer.rank);
    const promoReady = isOfficerPromotionReady(officer.id) && Boolean(nextRank);
    const hier = (state.hierarchy || []).find(
      (h) => h.name.trim().toLowerCase() === officer.name.trim().toLowerCase()
    );
    const isOotm = state.officerOfMonth && state.officerOfMonth.officerId === officer.id;
    const statusCls =
      officer.status === "خارج الخدمة" || officer.status === "إجازة"
        ? "off-duty"
        : officer.status === "مهمة ميدانية"
          ? "field-duty"
          : "";

    const ctx = { officer, evals, avg, att, hours, records, req, nextRank, isSelf };
    const tabBodies = {
      overview: profileTabOverview,
      attendance: profileTabAttendance,
      account: profileTabAccount
    };
    if (!tabBodies[profileTab]) profileTab = "overview";

    const stats = [
      { icon: "fa-stopwatch", label: "إجمالي الساعات", value: formatHours(hours) },
      { icon: "fa-clipboard-check", label: "نسبة الحضور", value: att.rate === null ? "—" : `${att.rate}%` },
      { icon: "fa-calendar-check", label: "مرات الحضور", value: String(att.present) }
    ]
      .map(
        (t) => `
        <div class="pf-stat">
          <i class="fa-solid ${t.icon}" aria-hidden="true"></i>
          <strong>${escapeHtml(t.value)}</strong>
          <span>${t.label}</span>
        </div>`
      )
      .join("");

    root.innerHTML = `
      ${
        !isSelf && isAdmin()
          ? `<div class="pf-preview-banner">
               <span><i class="fa-solid fa-eye" aria-hidden="true"></i> معاينة: هذا ما يراه ${escapeHtml(officer.name)} في بروفايله</span>
               <button type="button" class="btn btn-outline btn-xs" data-profile-back>رجوع لملف الإدارة ←</button>
             </div>`
          : ""
      }
      <header class="pf-hero">
        <div class="pf-hero-glow" aria-hidden="true"></div>
        <div class="pf-avatar ${statusCls}"><span>${escapeHtml(getInitials(officer.name))}</span></div>
        <div class="pf-identity">
          <span class="pf-kicker">LOS SANTOS POLICE DEPARTMENT</span>
          <h2 class="pf-name" dir="ltr">${escapeHtml(officer.name)}</h2>
          <div class="pf-chips">
            <span class="meta-chip" dir="ltr">${escapeHtml(officer.rank)}</span>
            <span class="status-chip ${statusCls}">${escapeHtml(officer.status)}</span>
            <span class="badge-pill">${escapeHtml(officer.badge)}</span>
            ${officer.unit ? `<span class="meta-chip">${escapeHtml(officer.unit)}</span>` : ""}
            ${hier ? `<span class="meta-chip pf-chip-gold" dir="ltr"><i class="fa-solid fa-medal" aria-hidden="true"></i> ${escapeHtml(hier.role)}</span>` : ""}
            ${isOotm ? `<span class="meta-chip pf-chip-gold"><i class="fa-solid fa-trophy" aria-hidden="true"></i> عسكري الشهر</span>` : ""}
            ${promoReady ? `<span class="promo-ready-pill"><i class="fa-solid fa-arrow-up" aria-hidden="true"></i> مؤهل للترقية</span>` : ""}
          </div>
          ${
            officer.discordId
              ? `<button type="button" class="pf-discord" data-copy-id="${escapeHtml(officer.discordId)}" title="نسخ">
                   <i class="fa-brands fa-discord" aria-hidden="true"></i>
                   <span dir="ltr">${escapeHtml(officer.discordId)}</span>
                   <i class="fa-regular fa-copy" aria-hidden="true"></i>
                 </button>`
              : ""
          }
        </div>
      </header>

      <div class="pf-stats">${stats}</div>

      <nav class="pf-tabs" role="tablist" aria-label="أقسام البروفايل">
        ${PROFILE_TABS.filter((t) => t.key !== "account" || isSelf || isAdmin())
          .map(
            (t) => `
          <button type="button" role="tab" class="pf-tab${t.key === profileTab ? " active" : ""}" aria-selected="${t.key === profileTab}" data-profile-tab="${t.key}">
            <i class="fa-solid ${t.icon}" aria-hidden="true"></i><span>${t.label}</span>
          </button>`
          )
          .join("")}
        <button type="button" class="pf-tab pf-tab-print" data-profile-print title="طباعة أو حفظ PDF">
          <i class="fa-solid fa-print" aria-hidden="true"></i><span>طباعة</span>
        </button>
      </nav>

      <div class="pf-body" role="tabpanel">${tabBodies[profileTab](ctx)}</div>
    `;
  }

  (function bindProfileEvents() {
    const root = document.getElementById("profileRoot");
    if (!root) return;

    root.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-profile-tab]");
      if (tabBtn) {
        profileTab = tabBtn.getAttribute("data-profile-tab");
        renderProfileView();
        return;
      }
      if (e.target.closest("[data-profile-print]")) {
        window.print();
        return;
      }
      if (e.target.closest("[data-profile-back]")) {
        navigateTo("officer", profileOfficerId);
        return;
      }
      const copyBtn = e.target.closest("[data-copy-id]");
      if (copyBtn) {
        copyTextWithFallback(copyBtn.getAttribute("data-copy-id")).then(() => showToast("تم نسخ الرقم."));
      }
    });

    root.addEventListener("submit", (e) => {
      if (e.target.id !== "changePassForm") return;
      e.preventDefault();
      const errEl = document.getElementById("cpError");
      const fail = (msg) => {
        errEl.textContent = msg;
        errEl.style.display = "block";
      };
      const acc = currentUser && state.accounts.find((a) => a.id === currentUser.id);
      if (!acc || !currentUser.officerId) return;
      const oldP = document.getElementById("cpOld").value;
      const newP = document.getElementById("cpNew").value;
      const newP2 = document.getElementById("cpNew2").value;
      if (acc.password !== oldP) return fail("كلمة المرور الحالية غير صحيحة.");
      if (newP.length < 4) return fail("كلمة المرور الجديدة قصيرة (4 أحرف على الأقل).");
      if (newP !== newP2) return fail("تأكيد كلمة المرور غير مطابق.");
      if (newP === oldP) return fail("اختر كلمة مرور مختلفة عن الحالية.");
      acc.password = newP;
      saveState();
      showToast("تم تغيير كلمة المرور بنجاح.");
      renderProfileView();
    });
  })();

  // ==========================================================
  // عساكر الأسبوع والشهر (Top Officers by Hours)
  // الإدارة تعبّي ساعات كل عسكري لكل أسبوع، والموقع يحسب الترتيب
  // للأسبوع وللشهر، ثم الإدارة تقرر تنشر عسكري الأسبوع أو الشهر.
  // ==========================================================
  const WEEK_START_DAY = 0; // 0 = الأحد (غيّرها لـ 6 لو الأسبوع يبدأ السبت)
  const AR_MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];

  function toIsoDate(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function parseIsoDate(key) {
    const [y, m, d] = String(key).split("-").map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }
  function getWeekStartKey(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const diff = (d.getDay() - WEEK_START_DAY + 7) % 7;
    d.setDate(d.getDate() - diff);
    return toIsoDate(d);
  }
  function shiftWeek(key, delta) {
    const d = parseIsoDate(key);
    d.setDate(d.getDate() + delta * 7);
    return toIsoDate(d);
  }
  function shiftMonth(key, delta) {
    const [y, m] = key.split("-").map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  }
  function weekLabel(key) {
    const s = parseIsoDate(key);
    const e = parseIsoDate(key);
    e.setDate(e.getDate() + 6);
    const f = (d) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
    return `${f(s)} – ${f(e)}/${e.getFullYear()}`;
  }
  function monthLabel(key) {
    const [y, m] = key.split("-").map(Number);
    return `${AR_MONTHS[m - 1]} ${y}`;
  }
  function getWeekHours(weekKey, officerId) {
    return Number(state.weeklyHours?.[weekKey]?.[officerId] || 0);
  }
  // الشهر = مجموع الأسابيع اللي يبدأ تاريخها داخل هذا الشهر + أي تعديل شهري مباشر
  function getMonthWeekKeys(monthKey) {
    return Object.keys(state.weeklyHours || {}).filter((k) => k.startsWith(monthKey + "-"));
  }
  function getMonthWeeksSum(monthKey, officerId) {
    return getMonthWeekKeys(monthKey).reduce((acc, wk) => acc + getWeekHours(wk, officerId), 0);
  }
  function getMonthHours(monthKey, officerId) {
    const sum = getMonthWeeksSum(monthKey, officerId);
    const adj = Number(state.monthlyHoursAdj?.[monthKey]?.[officerId] || 0);
    return Math.max(0, Math.round((sum + adj) * 2) / 2);
  }
  function buildHoursRanking(kind, key) {
    return state.officers
      .map((o) => ({
        officerId: o.id,
        hours: kind === "week" ? getWeekHours(key, o.id) : getMonthHours(key, o.id)
      }))
      .sort((a, b) => {
        if (b.hours !== a.hours) return b.hours - a.hours;
        const na = state.officers.find((o) => o.id === a.officerId)?.name || "";
        const nb = state.officers.find((o) => o.id === b.officerId)?.name || "";
        return na.localeCompare(nb);
      });
  }

  let toWeekKey = getWeekStartKey(new Date());
  let toMonthKey = toWeekKey.slice(0, 7);
  let toSearch = "";
  let toBoardTab = "week";

  function medalIcon(pos) {
    if (pos === 1) return `<i class="fa-solid fa-trophy medal-gold" aria-hidden="true"></i>`;
    if (pos === 2) return `<i class="fa-solid fa-medal medal-silver" aria-hidden="true"></i>`;
    if (pos === 3) return `<i class="fa-solid fa-medal medal-bronze" aria-hidden="true"></i>`;
    return "";
  }

  function officerById(id) {
    return state.officers.find((o) => o.id === id) || null;
  }

  function publishHoursAward(kind) {
    if (!isAdmin()) return;
    const key = kind === "week" ? toWeekKey : toMonthKey;
    const ranking = buildHoursRanking(kind, key);
    if (!ranking.some((r) => r.hours > 0)) {
      showToast("لا توجد ساعات مسجلة لهذه الفترة بعد.");
      return;
    }
    const select = document.getElementById(kind === "week" ? "toWeekWinnerSelect" : "toMonthWinnerSelect");
    const winnerId = select?.value || ranking[0].officerId;
    const award = {
      kind,
      key,
      label: kind === "week" ? weekLabel(key) : monthLabel(key),
      winnerId,
      ranking: ranking.map((r) => ({ officerId: r.officerId, hours: r.hours })),
      publishedAt: formatNow()
    };
    state.hoursAwards[kind] = award;
    state.hoursAwards.history = (state.hoursAwards.history || []).filter(
      (h) => !(h.kind === kind && h.key === key)
    );
    state.hoursAwards.history.unshift({ kind, key, label: award.label, winnerId, hours: ranking.find((r) => r.officerId === winnerId)?.hours || 0, publishedAt: award.publishedAt });
    state.hoursAwards.history = state.hoursAwards.history.slice(0, 30);
    saveState();
    renderTopOfficersView();
    const w = officerById(winnerId);
    showToast(kind === "week" ? `تم نشر عسكري الأسبوع: ${w ? w.name : ""}` : `تم نشر عسكري الشهر: ${w ? w.name : ""}`);
  }

  function unpublishHoursAward(kind) {
    if (!isAdmin()) return;
    state.hoursAwards[kind] = null;
    saveState();
    renderTopOfficersView();
    showToast(kind === "week" ? "تم إلغاء نشر عسكري الأسبوع." : "تم إلغاء نشر عسكري الشهر.");
  }

  function copyHoursAwardDiscord(kind) {
    const award = state.hoursAwards?.[kind];
    if (!award) {
      showToast("انشر الإعلان أولاً ثم انسخه.");
      return;
    }
    const w = officerById(award.winnerId);
    const title = kind === "week" ? "عسكري الأسبوع" : "عسكري الشهر";
    const lines = [
      `**🏆 ${title} — LSPD ECHO**`,
      `📅 الفترة: ${award.label}`,
      "",
      `🥇 **${w ? w.name : "—"}** ${w ? `(${w.badge})` : ""} — \`${formatHours(award.ranking.find((r) => r.officerId === award.winnerId)?.hours || 0)} ساعة\``,
      "",
      "📊 **الترتيب حسب الساعات:**"
    ];
    award.ranking.forEach((r, i) => {
      const o = officerById(r.officerId);
      if (!o) return;
      lines.push(`${i + 1}. ${o.name} — \`${formatHours(r.hours)} س\``);
    });
    lines.push("", "*اعداد ABU D7IM*");
    copyTextWithFallback(lines.join("\n")).then(() => showToast("تم نسخ الإعلان بصيغة ديسكورد!"));
  }

  function renderToRankingList(ranking, opts = {}) {
    const { highlightId = null, winnerId = null, compact = false } = opts;
    const maxHours = Math.max(1, ...ranking.map((r) => r.hours));
    return ranking
      .map((r, idx) => {
        const o = officerById(r.officerId);
        if (!o) return "";
        const pos = idx + 1;
        const pct = Math.round((r.hours / maxHours) * 100);
        const classes = ["to-row"];
        if (pos <= 3 && r.hours > 0) classes.push(`to-top-${pos}`);
        if (highlightId && o.id === highlightId) classes.push("is-me");
        if (winnerId && o.id === winnerId) classes.push("is-winner");
        if (compact) classes.push("is-compact");
        return `
          <div class="${classes.join(" ")}">
            <span class="to-pos">${r.hours > 0 && pos <= 3 ? medalIcon(pos) : ""}<b>${pos}</b></span>
            <div class="to-name-wrap">
              <span class="to-name" dir="ltr">${escapeHtml(o.name)}</span>
              <span class="to-meta">${escapeHtml(o.badge)}${highlightId && o.id === highlightId ? ` • <em class="to-me-tag">أنت</em>` : ""}${winnerId && o.id === winnerId ? ` • <em class="to-win-tag"><i class="fa-solid fa-crown" aria-hidden="true"></i> الفائز</em>` : ""}</span>
            </div>
            <div class="to-bar"><span style="width:${pct}%"></span></div>
            <span class="to-hours">${escapeHtml(formatHours(r.hours))} ساعة</span>
          </div>`;
      })
      .join("");
  }

  function renderToAdminPanel() {
    const root = document.getElementById("toAdminRoot");
    if (!root) return;
    if (!isAdmin()) {
      root.innerHTML = "";
      return;
    }

    const weekRanking = buildHoursRanking("week", toWeekKey);
    const monthRanking = buildHoursRanking("month", toMonthKey);
    const monthWeeks = getMonthWeekKeys(toMonthKey).sort();
    const pubWeek = state.hoursAwards.week;
    const pubMonth = state.hoursAwards.month;
    const weekTotal = weekRanking.reduce((a, r) => a + r.hours, 0);
    const monthTotal = monthRanking.reduce((a, r) => a + r.hours, 0);

    const q = toSearch.trim().toLowerCase();
    const activeMonthForRow = toMonthKey;
    const rows = state.officers
      .filter((o) => !q || o.name.toLowerCase().includes(q) || String(o.badge).toLowerCase().includes(q))
      .map((o) => {
        const wh = getWeekHours(toWeekKey, o.id);
        const mh = getMonthHours(activeMonthForRow, o.id);
        return `
          <tr>
            <td>${escapeHtml(o.badge)}</td>
            <td class="table-name-cell">${escapeHtml(o.name)}</td>
            <td>
              <div class="to-hours-input">
                <button type="button" class="hours-quick-btn" data-to-step="-1" data-oid="${escapeHtml(o.id)}">−</button>
                <input type="number" min="0" step="0.5" class="promo-field promo-field-sm" data-to-hours="${escapeHtml(o.id)}" value="${wh ? wh : ""}" placeholder="0" />
                <button type="button" class="hours-quick-btn" data-to-step="1" data-oid="${escapeHtml(o.id)}">+1</button>
              </div>
            </td>
            <td>
              <div class="to-hours-input">
                <input type="number" min="0" step="0.5" class="promo-field promo-field-sm" data-to-mhours="${escapeHtml(o.id)}" value="${mh ? mh : ""}" placeholder="0" title="يُحسب تلقائياً من الأسابيع، أو عدّله مباشرة" />
              </div>
            </td>
          </tr>`;
      })
      .join("");

    const winnerOptions = (ranking, selectedId) =>
      ranking
        .map((r, i) => {
          const o = officerById(r.officerId);
          if (!o) return "";
          return `<option value="${escapeHtml(o.id)}"${o.id === selectedId ? " selected" : ""}>${i + 1}. ${escapeHtml(o.name)} — ${escapeHtml(formatHours(r.hours))} س</option>`;
        })
        .join("");

    const weekDefaultWinner = pubWeek && pubWeek.key === toWeekKey ? pubWeek.winnerId : weekRanking[0]?.officerId;
    const monthDefaultWinner = pubMonth && pubMonth.key === toMonthKey ? pubMonth.winnerId : monthRanking[0]?.officerId;

    const pubStatus = (award, kind, key) => {
      if (!award) return `<span class="to-status is-off">غير منشور للأعضاء</span>`;
      const w = officerById(award.winnerId);
      const same = award.key === key;
      return `<span class="to-status ${same ? "is-on" : "is-other"}"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i> المنشور: ${escapeHtml(w ? w.name : "—")} (${escapeHtml(award.label)})</span>`;
    };

    const history = (state.hoursAwards.history || []).slice(0, 8);

    root.innerHTML = `
      <div class="to-admin-grid">
        <div class="panel-card">
          <div class="panel-header">
            <h3><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> تعبئة ساعات العساكر</h3>
            <span class="panel-tag" id="toWeekTotalTag">المجموع: ${escapeHtml(formatHours(weekTotal))} ساعة</span>
          </div>
          <div class="to-period-nav">
            <button type="button" class="btn btn-outline btn-xs" id="toWeekPrev" title="الأسبوع السابق"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
            <div class="to-period-label">
              <span>الأسبوع</span>
              <strong dir="ltr">${escapeHtml(weekLabel(toWeekKey))}</strong>
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="toWeekNext" title="الأسبوع التالي"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
            <button type="button" class="btn btn-outline btn-xs" id="toWeekToday">هذا الأسبوع</button>
          </div>
          <div class="att-toolbar" style="margin-bottom:10px;">
            <input type="search" id="toSearchInput" class="att-search-input" placeholder="ابحث عن عسكري..." value="${escapeHtml(toSearch)}" />
            <div class="att-bulk-btns">
              <button type="button" class="btn btn-outline btn-xs" id="toClearWeekBtn">تصفير الأسبوع</button>
              <button type="button" class="btn btn-outline btn-xs" id="toClearMonthBtn">تصفير الشهر</button>
            </div>
          </div>
          <div class="table-responsive to-entry-table">
            <table class="data-table">
              <thead>
                <tr>
                  <th>الرقم</th>
                  <th>اسم العسكري</th>
                  <th>ساعات الأسبوع</th>
                  <th>ساعات الشهر (${escapeHtml(monthLabel(toMonthKey))})</th>
                </tr>
              </thead>
              <tbody>${rows || `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);">لا يوجد اسم مطابق</td></tr>`}</tbody>
            </table>
          </div>
          <p class="to-hint"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> عبِّ ساعات الأسبوع وستُجمع تلقائياً لساعات الشهر (أو عدّل ساعات الشهر مباشرة)، ثم قرر اعتماد الأسبوع أو الشهر.</p>
        </div>

        <div class="to-side">
          <div class="panel-card to-calc-card">
            <div class="panel-header">
              <h3><i class="fa-solid fa-calendar-week" aria-hidden="true"></i> ترتيب الأسبوع (محسوب تلقائياً)</h3>
              <span class="panel-tag" dir="ltr">${escapeHtml(weekLabel(toWeekKey))}</span>
            </div>
            <div class="to-list to-list-scroll" id="toWeekCalcList">${renderToRankingList(weekRanking, { compact: true })}</div>
            <div class="to-publish">
              <label for="toWeekWinnerSelect">عسكري الأسبوع</label>
              <select id="toWeekWinnerSelect" class="compact-select">${winnerOptions(weekRanking, weekDefaultWinner)}</select>
              <div class="to-publish-actions">
                <button type="button" class="btn btn-primary btn-sm" id="toPublishWeekBtn"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i> اعتماد ونشر عسكري الأسبوع</button>
                <button type="button" class="btn btn-outline btn-sm" id="toCopyWeekBtn"><i class="fa-brands fa-discord" aria-hidden="true"></i> نسخ لديسكورد</button>
                ${pubWeek ? `<button type="button" class="btn btn-outline btn-sm" id="toUnpublishWeekBtn">إلغاء النشر</button>` : ""}
              </div>
              ${pubStatus(pubWeek, "week", toWeekKey)}
            </div>
          </div>

          <div class="panel-card to-calc-card">
            <div class="panel-header">
              <h3><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> ترتيب الشهر (محسوب تلقائياً)</h3>
              <div class="to-period-nav to-period-nav-sm">
                <button type="button" class="btn btn-outline btn-xs" id="toMonthPrev" title="الشهر السابق"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
                <strong>${escapeHtml(monthLabel(toMonthKey))}</strong>
                <button type="button" class="btn btn-outline btn-xs" id="toMonthNext" title="الشهر التالي"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
              </div>
            </div>
            <div class="to-month-meta">
              <span class="att-pill att-pill-hours" id="toMonthTotalTag"><i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ${escapeHtml(formatHours(monthTotal))} ساعة</span>
              <span class="att-pill att-pill-best">${monthWeeks.length} أسابيع مسجلة</span>
            </div>
            <div class="to-list to-list-scroll" id="toMonthCalcList">${renderToRankingList(monthRanking, { compact: true })}</div>
            <div class="to-publish">
              <label for="toMonthWinnerSelect">عسكري الشهر</label>
              <select id="toMonthWinnerSelect" class="compact-select">${winnerOptions(monthRanking, monthDefaultWinner)}</select>
              <div class="to-publish-actions">
                <button type="button" class="btn btn-primary btn-sm" id="toPublishMonthBtn"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i> اعتماد ونشر عسكري الشهر</button>
                <button type="button" class="btn btn-outline btn-sm" id="toCopyMonthBtn"><i class="fa-brands fa-discord" aria-hidden="true"></i> نسخ لديسكورد</button>
                ${pubMonth ? `<button type="button" class="btn btn-outline btn-sm" id="toUnpublishMonthBtn">إلغاء النشر</button>` : ""}
              </div>
              ${pubStatus(pubMonth, "month", toMonthKey)}
            </div>
          </div>

          ${
            history.length
              ? `<div class="panel-card">
                  <div class="panel-header"><h3><i class="fa-solid fa-clock-rotate-left" aria-hidden="true"></i> سجل الإعلانات</h3></div>
                  <div class="to-history">
                    ${history
                      .map((h) => {
                        const w = officerById(h.winnerId);
                        return `<div class="to-history-item"><span class="eval-tag-pill">${h.kind === "week" ? "أسبوع" : "شهر"}</span><span class="to-name" dir="ltr">${escapeHtml(w ? w.name : "—")}</span><span class="to-meta">${escapeHtml(h.label)} • ${escapeHtml(formatHours(h.hours))} س</span></div>`;
                      })
                      .join("")}
                  </div>
                </div>`
              : ""
          }
        </div>
      </div>
      <div class="to-preview-label"><i class="fa-solid fa-eye" aria-hidden="true"></i> معاينة: هذا ما يراه الأعضاء</div>
    `;

    // ---- Events ----
    const refreshCalc = (skipMonthInputOid = null) => {
      const wr = buildHoursRanking("week", toWeekKey);
      const mr = buildHoursRanking("month", toMonthKey);
      const wt = wr.reduce((a, r) => a + r.hours, 0);
      const mt = mr.reduce((a, r) => a + r.hours, 0);
      document.getElementById("toWeekCalcList").innerHTML = renderToRankingList(wr, { compact: true });
      document.getElementById("toMonthCalcList").innerHTML = renderToRankingList(mr, { compact: true });
      const wtEl = document.getElementById("toWeekTotalTag");
      if (wtEl) wtEl.textContent = `المجموع: ${formatHours(wt)} ساعة`;
      const mtEl = document.getElementById("toMonthTotalTag");
      if (mtEl) mtEl.innerHTML = `<i class="fa-solid fa-stopwatch" aria-hidden="true"></i> ${escapeHtml(formatHours(mt))} ساعة`;
      const ws = document.getElementById("toWeekWinnerSelect");
      const ms = document.getElementById("toMonthWinnerSelect");
      ws.innerHTML = winnerOptions(wr, wr[0]?.officerId);
      ms.innerHTML = winnerOptions(mr, mr[0]?.officerId);
      root.querySelectorAll("[data-to-mhours]").forEach((el) => {
        const oid = el.getAttribute("data-to-mhours");
        if (oid === skipMonthInputOid) return;
        const mh = getMonthHours(toMonthKey, oid);
        el.value = mh ? String(mh) : "";
      });
    };

    const setHours = (oid, val) => {
      if (!state.weeklyHours[toWeekKey]) state.weeklyHours[toWeekKey] = {};
      const num = Math.max(0, Math.round(Number(val || 0) * 2) / 2);
      if (num > 0) state.weeklyHours[toWeekKey][oid] = num;
      else delete state.weeklyHours[toWeekKey][oid];
      if (Object.keys(state.weeklyHours[toWeekKey]).length === 0) delete state.weeklyHours[toWeekKey];
      saveState();
    };

    const setMonthTotalDirect = (oid, val) => {
      if (!state.monthlyHoursAdj) state.monthlyHoursAdj = {};
      if (!state.monthlyHoursAdj[toMonthKey]) state.monthlyHoursAdj[toMonthKey] = {};
      const target = Math.max(0, Math.round(Number(val || 0) * 2) / 2);
      const weeksSum = getMonthWeeksSum(toMonthKey, oid);
      const adj = Math.round((target - weeksSum) * 2) / 2;
      if (adj !== 0) state.monthlyHoursAdj[toMonthKey][oid] = adj;
      else delete state.monthlyHoursAdj[toMonthKey][oid];
      if (Object.keys(state.monthlyHoursAdj[toMonthKey]).length === 0) delete state.monthlyHoursAdj[toMonthKey];
      saveState();
    };

    root.querySelectorAll("[data-to-hours]").forEach((inp) => {
      inp.addEventListener("input", () => {
        setHours(inp.getAttribute("data-to-hours"), inp.value);
        refreshCalc();
      });
    });
    root.querySelectorAll("[data-to-mhours]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const oid = inp.getAttribute("data-to-mhours");
        setMonthTotalDirect(oid, inp.value);
        refreshCalc(oid);
      });
    });
    root.querySelectorAll("[data-to-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const oid = btn.getAttribute("data-oid");
        const step = Number(btn.getAttribute("data-to-step"));
        const next = Math.max(0, getWeekHours(toWeekKey, oid) + step);
        setHours(oid, next);
        const inp = root.querySelector(`[data-to-hours="${CSS.escape(oid)}"]`);
        if (inp) inp.value = next ? String(next) : "";
        refreshCalc();
      });
    });

    const searchEl = document.getElementById("toSearchInput");
    searchEl.addEventListener("input", (e) => {
      toSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderTopOfficersView();
      const again = document.getElementById("toSearchInput");
      again.focus();
      try { again.setSelectionRange(pos, pos); } catch { /* ignore */ }
    });

    const goWeek = (key) => {
      toWeekKey = key;
      toMonthKey = key.slice(0, 7);
      renderTopOfficersView();
    };
    document.getElementById("toWeekPrev").addEventListener("click", () => goWeek(shiftWeek(toWeekKey, -1)));
    document.getElementById("toWeekNext").addEventListener("click", () => goWeek(shiftWeek(toWeekKey, 1)));
    document.getElementById("toWeekToday").addEventListener("click", () => goWeek(getWeekStartKey(new Date())));
    document.getElementById("toMonthPrev").addEventListener("click", () => {
      toMonthKey = shiftMonth(toMonthKey, -1);
      renderTopOfficersView();
    });
    document.getElementById("toMonthNext").addEventListener("click", () => {
      toMonthKey = shiftMonth(toMonthKey, 1);
      renderTopOfficersView();
    });
    document.getElementById("toClearWeekBtn").addEventListener("click", () => {
      if (!window.confirm("تصفير كل ساعات هذا الأسبوع؟")) return;
      delete state.weeklyHours[toWeekKey];
      saveState();
      renderTopOfficersView();
      showToast("تم تصفير ساعات الأسبوع.");
    });
    document.getElementById("toClearMonthBtn").addEventListener("click", () => {
      if (!window.confirm("تصفير كل ساعات هذا الشهر؟")) return;
      getMonthWeekKeys(toMonthKey).forEach((wk) => delete state.weeklyHours[wk]);
      if (state.monthlyHoursAdj) delete state.monthlyHoursAdj[toMonthKey];
      saveState();
      renderTopOfficersView();
      showToast("تم تصفير ساعات الشهر.");
    });
    document.getElementById("toPublishWeekBtn").addEventListener("click", () => publishHoursAward("week"));
    document.getElementById("toPublishMonthBtn").addEventListener("click", () => publishHoursAward("month"));
    document.getElementById("toCopyWeekBtn").addEventListener("click", () => copyHoursAwardDiscord("week"));
    document.getElementById("toCopyMonthBtn").addEventListener("click", () => copyHoursAwardDiscord("month"));
    document.getElementById("toUnpublishWeekBtn")?.addEventListener("click", () => unpublishHoursAward("week"));
    document.getElementById("toUnpublishMonthBtn")?.addEventListener("click", () => unpublishHoursAward("month"));
  }

  // واجهة الأعضاء: عسكري الأسبوع والشهر + الترتيب من 1 إلى 33 (المنشور فقط)
  function normalizeAwardRanking(award) {
    if (!award) return [];
    const ranking = (award.ranking || []).filter((r) => officerById(r.officerId));
    state.officers.forEach((o) => {
      if (!ranking.some((r) => r.officerId === o.id)) ranking.push({ officerId: o.id, hours: 0 });
    });
    return ranking;
  }

  function renderWinnerShowcaseCard(kind, award) {
    const isWeek = kind === "week";
    const titleWord = isWeek ? "عسكري الأسبوع" : "عسكري الشهر";
    const iconCls = isWeek ? "fa-calendar-week" : "fa-calendar-days";
    if (!award) {
      return `
        <div class="to-hero to-hero-pending">
          <div class="to-hero-trophy is-pending"><i class="fa-solid ${iconCls}" aria-hidden="true"></i></div>
          <div class="to-hero-info">
            <span class="to-hero-kicker">${titleWord}</span>
            <strong class="to-hero-pending-text">بانتظار إعلان الإدارة</strong>
            <span class="to-hero-meta">لم يتم نشر ${titleWord} حتى الآن</span>
          </div>
        </div>`;
    }
    const ranking = normalizeAwardRanking(award);
    const winner = officerById(award.winnerId);
    const winnerHours = ranking.find((r) => r.officerId === award.winnerId)?.hours || 0;
    return `
      <div class="to-hero${toBoardTab === kind ? " is-active-hero" : ""}" data-to-pick-tab="${kind}" role="button" tabindex="0">
        <div class="to-hero-trophy"><i class="fa-solid fa-trophy" aria-hidden="true"></i></div>
        <div class="to-hero-info">
          <span class="to-hero-kicker">${titleWord} • <bdi dir="ltr">${escapeHtml(award.label)}</bdi></span>
          <strong class="to-hero-name" dir="ltr">${escapeHtml(winner ? winner.name : "—")}</strong>
          <span class="to-hero-meta">${escapeHtml(winner ? `${winner.badge} • ${winner.rank}` : "")}</span>
        </div>
        <div class="to-hero-hours">
          <b>${escapeHtml(formatHours(winnerHours))}</b>
          <span>ساعة</span>
        </div>
      </div>`;
  }

  let toBoardTabTouched = false;

  function renderToBoard() {
    const root = document.getElementById("toBoardRoot");
    if (!root) return;
    const weekAward = state.hoursAwards?.week || null;
    const monthAward = state.hoursAwards?.month || null;

    // إذا الإدارة نشرت الشهر فقط (أو الأسبوع فقط) ولم يضغط العضو على تبويب، نفتح المنشور تلقائياً
    if (!toBoardTabTouched) {
      if (!weekAward && monthAward) toBoardTab = "month";
      else if (weekAward && !monthAward) toBoardTab = "week";
    }

    const award = toBoardTab === "week" ? weekAward : monthAward;
    const me = getMyOfficer();
    const titleWord = toBoardTab === "week" ? "عسكري الأسبوع" : "عسكري الشهر";

    const heroesHtml = `
      <div class="to-heroes-grid">
        ${renderWinnerShowcaseCard("week", weekAward)}
        ${renderWinnerShowcaseCard("month", monthAward)}
      </div>`;

    const tabs = `
      <div class="to-tabs" role="tablist">
        <button type="button" class="to-tab${toBoardTab === "week" ? " on" : ""}" data-to-tab="week"><i class="fa-solid fa-calendar-week" aria-hidden="true"></i> ترتيب الأسبوع (1 – ${state.officers.length})</button>
        <button type="button" class="to-tab${toBoardTab === "month" ? " on" : ""}" data-to-tab="month"><i class="fa-solid fa-calendar-days" aria-hidden="true"></i> ترتيب الشهر (1 – ${state.officers.length})</button>
      </div>`;

    if (!award) {
      root.innerHTML = `${heroesHtml}${tabs}<div class="empty-state to-empty"><i class="fa-solid fa-hourglass-half" aria-hidden="true"></i><div>لم تُعلن الإدارة ${titleWord} بعد.</div></div>`;
    } else {
      const ranking = normalizeAwardRanking(award);
      const myIdx = me ? ranking.findIndex((r) => r.officerId === me.id) : -1;

      root.innerHTML = `
        ${heroesHtml}
        <div class="to-board-bar">
          ${tabs}
          ${
            myIdx > -1
              ? `<div class="to-my-rank"><i class="fa-solid fa-user-shield" aria-hidden="true"></i> ترتيبك: <b>#${myIdx + 1}</b> من ${ranking.length} • ${escapeHtml(formatHours(ranking[myIdx].hours))} ساعة</div>`
              : ""
          }
        </div>
        <div class="panel-card">
          <div class="panel-header">
            <h3><i class="fa-solid fa-ranking-star" aria-hidden="true"></i> ترتيب ${titleWord} حسب الساعات (1 – ${ranking.length})</h3>
            <span class="panel-tag">نُشر: ${escapeHtml(award.publishedAt)}</span>
          </div>
          <div class="to-list">${renderToRankingList(ranking, { highlightId: me?.id || null, winnerId: award.winnerId })}</div>
        </div>`;
    }

    root.querySelectorAll("[data-to-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toBoardTabTouched = true;
        toBoardTab = btn.getAttribute("data-to-tab");
        renderToBoard();
      });
    });
    root.querySelectorAll("[data-to-pick-tab]").forEach((card) => {
      card.addEventListener("click", () => {
        toBoardTabTouched = true;
        toBoardTab = card.getAttribute("data-to-pick-tab");
        renderToBoard();
      });
    });
  }

  function renderTopOfficersView() {
    renderToAdminPanel();
    renderToBoard();
  }

  // ==========================================================
  // التحضير التلقائي — الإدارة تفتح وتقفل، والعضو يُسجَّل حضوره تلقائياً
  // وعند الإقفال يُسجَّل الغياب تلقائياً لمن لم يحضر
  // ==========================================================
  function getLiveSession() {
    const live = state.attendanceLive;
    if (!live || !live.open) return null;
    return state.attendanceSessions.find((s) => s.id === live.sessionId) || null;
  }

  function checkInSelf() {
    const sess = getLiveSession();
    const me = getMyOfficer();
    if (!sess || !me) return false;
    if (!sess.records) sess.records = {};
    if (sess.records[me.id]) return false;
    sess.records[me.id] = "present";
    if (!sess.times) sess.times = {};
    sess.times[me.id] = formatNow();
    saveState();
    renderAll();
    showToast("تم تسجيل حضورك بنجاح.");
    return true;
  }

  function openLiveAttendance(shift) {
    if (!isAdmin() || getLiveSession()) return;
    const id = `att-${Date.now()}`;
    state.attendanceSessions.push({
      id,
      date: toIsoDate(new Date()),
      shift: shift || "تحضير مباشر",
      recorder: currentUser ? currentUser.username : "الإدارة",
      records: {},
      reasons: {},
      times: {},
      auto: true,
      openedAt: formatNow()
    });
    state.attendanceLive = { open: true, sessionId: id, shift: shift || "" };
    saveState();
    renderAll();
    showToast("تم فتح التحضير — يمكن للأعضاء الآن تسجيل حضورهم من قسم تحضيري.");
  }

  function closeLiveAttendance() {
    if (!isAdmin()) return;
    const sess = getLiveSession();
    if (!sess) return;
    let absent = 0;
    state.officers.forEach((o) => {
      if (!sess.records[o.id]) {
        sess.records[o.id] = "absent";
        absent += 1;
      }
    });
    sess.closedAt = formatNow();
    state.attendanceLive = { open: false, sessionId: null, shift: "" };
    saveState();
    renderAll();
    showToast(`تم إقفال التحضير — تسجيل ${absent} غياب تلقائياً.`);
  }

  function renderAttendanceLivePanel() {
    const root = document.getElementById("attLiveRoot");
    if (!root) return;
    if (!isAdmin()) {
      root.innerHTML = "";
      return;
    }
    const sess = getLiveSession();
    const total = state.officers.length;
    const shifts = ["نوبة صباحية", "نوبة مسائية", "نوبة ليلية", "تجمع / تدريب", "دورية عامة"];

    if (!sess) {
      const last = state.attendanceSessions.filter((s) => s.auto && s.closedAt).slice(-1)[0];
      root.innerHTML = `
        <div class="panel-card lv-card">
          <div class="panel-header">
            <h3><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> التحضير المباشر للأعضاء</h3>
            <span class="lv-state is-closed"><i class="fa-solid fa-lock" aria-hidden="true"></i> مُقفل</span>
          </div>
          <p class="lv-hint">عند الفتح يظهر لكل عضو قسم <b>تحضيري</b> مع زر لتسجيل حضوره، وعند الإقفال يُسجَّل غياب من لم يحضر.</p>
          <div class="lv-actions">
            <select id="attLiveShift" class="compact-select">${shifts.map((s) => `<option value="${s}">${s}</option>`).join("")}</select>
            <button type="button" class="btn btn-primary" id="attLiveOpenBtn"><i class="fa-solid fa-lock-open" aria-hidden="true"></i> فتح التحضير</button>
          </div>
          ${last ? `<div class="lv-last">آخر تحضير تلقائي: <b>${escapeHtml(last.shift)}</b> • ${escapeHtml(last.date)} • أُقفل ${escapeHtml(last.closedAt)}</div>` : ""}
        </div>`;
      document.getElementById("attLiveOpenBtn").addEventListener("click", () => {
        openLiveAttendance(document.getElementById("attLiveShift").value);
      });
      return;
    }

    const presentList = state.officers.filter((o) => sess.records[o.id] === "present");
    const pending = state.officers.filter((o) => !sess.records[o.id]);
    const pct = total ? Math.round((presentList.length / total) * 100) : 0;
    root.innerHTML = `
      <div class="panel-card lv-card is-open">
        <div class="panel-header">
          <h3><i class="fa-solid fa-fingerprint" aria-hidden="true"></i> التحضير التلقائي — ${escapeHtml(sess.shift)}</h3>
          <span class="lv-state is-open"><i class="fa-solid fa-lock-open" aria-hidden="true"></i> مفتوح</span>
        </div>
        <div class="lv-progress">
          <div class="lv-progress-top"><span>فُتح: ${escapeHtml(sess.openedAt || sess.date)}</span><strong>${presentList.length} / ${total} (${pct}%)</strong></div>
          <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="lv-cols">
          <div>
            <div class="lv-col-title is-in">سجّلوا حضورهم (${presentList.length})</div>
            <div class="lv-chips">${presentList.map((o) => `<span class="lv-chip is-in" dir="ltr">${escapeHtml(o.name)} <em>${escapeHtml(String((sess.times || {})[o.id] || "").slice(-5))}</em></span>`).join("") || `<span class="lv-empty">لا أحد بعد</span>`}</div>
          </div>
          <div>
            <div class="lv-col-title">لم يسجّلوا بعد (${pending.length})</div>
            <div class="lv-chips">${pending.map((o) => `<span class="lv-chip" dir="ltr">${escapeHtml(o.name)}</span>`).join("") || `<span class="lv-empty">كل العساكر سجّلوا</span>`}</div>
          </div>
        </div>
        <div class="lv-actions">
          <button type="button" class="btn btn-outline" id="attLiveRefreshBtn"><i class="fa-solid fa-rotate-right" aria-hidden="true"></i> تحديث</button>
          <button type="button" class="btn btn-primary" id="attLiveCloseBtn"><i class="fa-solid fa-lock" aria-hidden="true"></i> إقفال التحضير وتسجيل الغياب تلقائياً</button>
        </div>
      </div>`;
    document.getElementById("attLiveCloseBtn").addEventListener("click", () => {
      if (!window.confirm(`إقفال التحضير؟ سيُسجَّل الغياب تلقائياً لـ ${pending.length} عسكري.`)) return;
      closeLiveAttendance();
    });
    document.getElementById("attLiveRefreshBtn").addEventListener("click", () => {
      state = loadState();
      renderAttendanceLivePanel();
    });
  }

  // واجهة العضو: تحضيري (تظهر فقط بعد تسجيل الدخول)
  function renderCheckinView() {
    const root = document.getElementById("checkinRoot");
    if (!root) return;
    const me = getMyOfficer();
    if (!currentUser || !me) {
      root.innerHTML = `
        <section class="pf-card pf-empty">
          <i class="fa-solid fa-user-slash" aria-hidden="true"></i>
          <h3>حسابك غير مربوط بملف عسكري</h3>
          <p>تواصل مع الإدارة لربط حسابك بملفك الشخصي.</p>
        </section>`;
      return;
    }
    const sess = getLiveSession();
    const rec = sess ? sess.records[me.id] : null;
    const att = getOfficerAttendanceStats(me.id);
    const mine = state.attendanceSessions
      .filter((s) => s.records && s.records[me.id])
      .slice()
      .reverse()
      .slice(0, 20);

    let statusHtml;
    if (sess && rec === "present") {
      statusHtml = `
        <div class="ck-status is-ok">
          <div class="ck-icon"><i class="fa-solid fa-circle-check" aria-hidden="true"></i></div>
          <div class="ck-body"><strong>تم تسجيل حضورك</strong>
          <span>${escapeHtml(sess.shift)} • الوقت: <bdi dir="ltr">${escapeHtml(String((sess.times || {})[me.id] || ""))}</bdi></span></div>
        </div>`;
    } else if (sess) {
      statusHtml = `
        <div class="ck-status is-open">
          <div class="ck-icon"><i class="fa-solid fa-fingerprint" aria-hidden="true"></i></div>
          <div class="ck-body">
            <strong>التحضير مفتوح الآن</strong>
            <span>${escapeHtml(sess.shift)} • اضغط على زر التحضير لتسجيل حضورك.</span>
          </div>
          <button type="button" class="btn btn-primary ck-btn" id="ckCheckinNowBtn">
            <i class="fa-solid fa-check" aria-hidden="true"></i> تحضير
          </button>
        </div>`;
    } else {
      statusHtml = `
        <div class="ck-status is-closed">
          <div class="ck-icon"><i class="fa-solid fa-lock" aria-hidden="true"></i></div>
          <div class="ck-body"><strong>التحضير مُقفل حالياً</strong>
          <span>سيفتحه المسؤول عند بداية النوبة، ويمكنك الضغط على زر التحضير لتسجيل حضورك.</span></div>
        </div>`;
    }

    root.innerHTML = `
      ${statusHtml}
      <div class="pf-stats">
        <div class="pf-stat"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i><strong>${att.present}</strong><span>مرات الحضور</span></div>
        <div class="pf-stat"><i class="fa-solid fa-calendar-xmark" aria-hidden="true"></i><strong>${att.absent}</strong><span>مرات الغياب</span></div>
        <div class="pf-stat"><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i><strong>${att.rate === null ? "—" : att.rate + "%"}</strong><span>نسبة الحضور</span></div>
      </div>
      <section class="pf-card">
        <h3 class="pf-card-title"><i class="fa-solid fa-list-check" aria-hidden="true"></i> سجل تحضيرك (${mine.length})</h3>
        <div class="pf-list">
          ${
            mine.length === 0
              ? `<div class="empty-state">لا توجد جلسات تحضير مسجلة لك بعد.</div>`
              : mine
                  .map((s) => {
                    const st = ATT_LABELS[s.records[me.id]] || ATT_LABELS.absent;
                    const t = s.times && s.times[me.id] ? ` • ${escapeHtml(String(s.times[me.id]))}` : "";
                    return `<article class="pf-item pf-item-row"><div><strong>${escapeHtml(s.shift)}</strong><span class="pf-item-meta">${escapeHtml(s.date)}${t}</span></div><span class="att-pill ${st.cls}">${st.text}</span></article>`;
                  })
                  .join("")
          }
        </div>
      </section>`;
    document.getElementById("ckCheckinNowBtn")?.addEventListener("click", checkInSelf);
  }

  // ==========================================================
  // التقارير (للإدارة فقط): مرسل / مستلم / تفاصيل الحالة / مشاركون + تقييم اختياري / طباعة PDF
  // ==========================================================
  const REPORT_ROLES = ["Watch Commander", "Deputy Police Chief", "Chief Office"];
  let reportDraft = null;

  function nowLocalInput() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function newReportDraft() {
    const ppl = state.reportPeople;
    const role = REPORT_ROLES[0];
    return {
      id: null,
      title: "",
      dateTime: nowLocalInput(),
      location: "",
      sender: ppl.senders[0] || "",
      recipientRole: role,
      recipientName: (ppl.recipients[role] || [])[0] || "",
      details: "",
      participants: []
    };
  }

  function nextReportCode() {
    const max = (state.reports || []).reduce((m, r) => {
      const n = parseInt(String(r.code || "").replace(/\D/g, ""), 10);
      return Number.isFinite(n) && n > m ? n : m;
    }, 0);
    return `RPT-${String(max + 1).padStart(3, "0")}`;
  }

  function reportStars(n) {
    const v = Number(n) || 0;
    return v ? "★".repeat(v) + "☆".repeat(5 - v) : "—";
  }

  const PRESET_SIGNATURES = {
    "saad hazza": "𝓢𝓪𝓪𝓭 𝓗𝓪𝔃𝔃𝓪",
    "jehad asiri": "𝓙𝓮𝓱𝓪𝓭 𝓐𝓼𝓲𝓻𝓲",
    "jehad asir": "𝓙𝓮𝓱𝓪𝓭 𝓐𝓼𝓲𝓻𝓲",
    "carlos rivera": "𝓒𝓪𝓻𝓵𝓸𝓼 𝓡𝓲𝓿𝓮𝓻𝓪",
    "jehad basem": "𝓙𝓮𝓱𝓪𝓭 𝓑𝓪𝓼𝓮𝓶",
    "faisal ajhny": "𝓕𝓪𝓲𝓼𝓪𝓵 𝓐𝓳𝓱𝓷𝔂"
  };

  function toOrnateSignature(name) {
    const clean = String(name || "").trim();
    if (!clean) return "";
    const preset = PRESET_SIGNATURES[clean.toLowerCase()];
    if (preset) return preset;
    // تحويل أي اسم آخر إلى حروف مزخرفة تلقائياً
    return clean
      .replace(/\b([A-Za-z])([A-Za-z]*)/g, (_, first, rest) => first.toUpperCase() + rest.toLowerCase())
      .replace(/[A-Za-z]/g, (ch) => {
        const code = ch.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d4d0 + (code - 65));
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d4ea + (code - 97));
        return ch;
      });
  }

  function buildSenderSignatureHtml(senderName) {
    const sigText = toOrnateSignature(senderName);
    if (!sigText) return `<div class="rp-sign-area"></div>`;
    return `
      <div class="rp-sign-area">
        <span class="rp-sign-ink" dir="ltr">${escapeHtml(sigText)}</span>
        <svg class="rp-sign-swash" viewBox="0 0 180 14" aria-hidden="true">
          <path d="M6 10 Q 65 2, 174 8" fill="none" stroke="#1b2a4a" stroke-width="1.6" stroke-linecap="round" />
        </svg>
      </div>`;
  }

  function buildReportSheetHtml(r, code) {
    const parts = r.participants || [];
    const hasEval = parts.some((p) => p.rating || String(p.note || "").trim());
    const dt = String(r.dateTime || "").replace("T", " ");
    const rows = parts
      .map((p, i) => {
        const o = p.officerId ? state.officers.find((x) => x.id === p.officerId) : null;
        return `<tr>
          <td>${i + 1}</td>
          <td dir="ltr" style="text-align:right">${escapeHtml(p.name)}</td>
          <td dir="ltr" style="text-align:right">${escapeHtml(o ? `${o.badge} • ${o.rank}` : "—")}</td>
          ${hasEval ? `<td class="rp-stars">${escapeHtml(reportStars(p.rating))}</td><td>${escapeHtml(p.note || "")}</td>` : ""}
        </tr>`;
      })
      .join("");
    return `
      <div class="rp-sheet">
        <header class="rp-sheet-head">
          <img src="assets/lspd-logo.png?v=2" alt="" class="rp-sheet-logo" />
          <div class="rp-sheet-title">
            <div class="rp-sheet-dept" dir="ltr">LOS SANTOS POLICE DEPARTMENT</div>
            <div class="rp-sheet-squad" dir="ltr">ECHO SQUAD</div>
            <h1>تقرير الحالة</h1>
          </div>
          <div class="rp-sheet-code"><b dir="ltr">${escapeHtml(code)}</b><span dir="ltr">${escapeHtml(dt)}</span></div>
        </header>

        <table class="rp-sheet-meta">
          <tr><th>المرسِل</th><td dir="ltr" style="text-align:right">${escapeHtml(r.sender || "—")}</td>
              <th>المرسَل إليه</th><td dir="ltr" style="text-align:right">${escapeHtml(r.recipientRole)} — ${escapeHtml(r.recipientName || "—")}</td></tr>
          <tr><th>عنوان الحالة</th><td>${escapeHtml(r.title)}</td>
              <th>مكان الحدث</th><td>${escapeHtml(r.location || "—")}</td></tr>
        </table>

        <h2 class="rp-sheet-h2">تفاصيل الحالة</h2>
        <div class="rp-sheet-details">${escapeHtml(r.details)}</div>

        <h2 class="rp-sheet-h2">المشاركون في الحالة (${parts.length})</h2>
        ${
          parts.length
            ? `<table class="rp-sheet-table"><thead><tr><th>#</th><th>الاسم</th><th>الرقم والرتبة</th>${hasEval ? `<th>التقييم</th><th>ملاحظات التقييم</th>` : ""}</tr></thead><tbody>${rows}</tbody></table>`
            : `<p class="rp-sheet-none">لا يوجد مشاركون مسجلون.</p>`
        }

        <div class="rp-sheet-sign">
          <div class="rp-sign-col">
            ${buildSenderSignatureHtml(r.sender)}
            <div class="rp-sign-label"><span>توقيع المرسِل</span></div>
          </div>
          <div class="rp-sign-col">
            <div class="rp-sign-area"></div>
            <div class="rp-sign-label"><span>توقيع المستلِم</span></div>
          </div>
        </div>
        <footer class="rp-sheet-foot">اعداد ABU D7IM • LSPD ECHO</footer>
      </div>`;
  }

  function printReportSheet(r, code) {
    const sheet = document.getElementById("reportPrintSheet");
    if (!sheet) return;
    sheet.innerHTML = buildReportSheetHtml(r, code);
    document.body.classList.add("printing-report");
    const cleanup = () => {
      document.body.classList.remove("printing-report");
      sheet.innerHTML = "";
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    setTimeout(() => window.print(), 150);
  }

  function renderReportsView() {
    const root = document.getElementById("reportsRoot");
    if (!root) return;
    if (!isAdmin()) {
      root.innerHTML = "";
      return;
    }
    if (!reportDraft) reportDraft = newReportDraft();
    const d = reportDraft;
    const ppl = state.reportPeople;
    const names = ppl.recipients[d.recipientRole] || [];
    const optionsOf = (list, sel) => {
      const arr = !sel || list.includes(sel) ? list : [sel, ...list];
      return arr.map((n) => `<option value="${escapeHtml(n)}"${n === sel ? " selected" : ""}>${escapeHtml(n)}</option>`).join("");
    };
    const chips = (list, prefix) =>
      list.length
        ? list.map((n, i) => `<span class="rp-chip" dir="ltr">${escapeHtml(n)}<button type="button" data-rp-rm="${prefix}:${i}" title="حذف" aria-label="حذف">×</button></span>`).join("")
        : `<span class="lv-empty">لا توجد أسماء</span>`;
    const adder = (key, ph) => `
      <div class="rp-add">
        <input type="text" data-rp-input="${key}" placeholder="${ph}" dir="ltr" />
        <button type="button" class="btn btn-outline btn-xs" data-rp-add="${key}">+ إضافة</button>
      </div>`;

    const peopleHtml = `
      <div class="panel-card">
        <div class="panel-header"><h3><i class="fa-solid fa-address-book" aria-hidden="true"></i> إدارة أسماء المرسلين والمستلمين</h3></div>
        <div class="rp-people-grid">
          <div class="rp-people-box">
            <h4>المرسِلون</h4>
            <div class="rp-chips">${chips(ppl.senders, "sender")}</div>
            ${adder("sender", "اسم مرسِل جديد...")}
          </div>
          ${REPORT_ROLES.map(
            (role) => `
            <div class="rp-people-box">
              <h4 dir="ltr">${role}</h4>
              <div class="rp-chips">${chips(ppl.recipients[role] || [], "recipient:" + role)}</div>
              ${adder("recipient:" + role, "اسم جديد...")}
            </div>`
          ).join("")}
        </div>
      </div>`;

    const partsHtml = d.participants.length
      ? d.participants
          .map((p, i) => {
            const o = p.officerId ? officerById(p.officerId) : null;
            return `
            <div class="rp-part">
              <div class="rp-part-name"><strong dir="ltr">${escapeHtml(p.name)}</strong><span class="to-meta">${o ? escapeHtml(`${o.badge} • ${o.rank}`) : "اسم يدوي"}</span></div>
              <select data-rp-rating="${i}" aria-label="تقييم (اختياري)">
                <option value="">بدون تقييم</option>
                ${[5, 4, 3, 2, 1].map((n) => `<option value="${n}"${String(p.rating) === String(n) ? " selected" : ""}>${"★".repeat(n)} (${n}/5)</option>`).join("")}
              </select>
              <input type="text" data-rp-note="${i}" value="${escapeHtml(p.note || "")}" placeholder="ملاحظة التقييم (اختياري)" />
              <button type="button" class="delete-eval-btn" data-rp-pdel="${i}">حذف</button>
            </div>`;
          })
          .join("")
      : `<div class="empty-state">لم تُضف أسماء مشاركين بعد.</div>`;

    const formHtml = `
      <div class="panel-card">
        <div class="panel-header">
          <h3><i class="fa-solid fa-file-pen" aria-hidden="true"></i> ${d.id ? "تعديل التقرير" : "تقرير جديد"}</h3>
          ${d.id ? `<span class="panel-tag">تعديل تقرير محفوظ</span>` : ""}
        </div>
        <div class="styled-form">
          <div class="form-row-2">
            <div class="form-group"><label>عنوان الحالة</label>
              <input type="text" data-rp-field="title" value="${escapeHtml(d.title)}" placeholder="مثال: مطاردة مركبة مسروقة" /></div>
            <div class="form-group"><label>التاريخ والوقت</label>
              <input type="datetime-local" data-rp-field="dateTime" value="${escapeHtml(d.dateTime)}" /></div>
          </div>
          <div class="form-row-3">
            <div class="form-group"><label>المرسِل</label>
              <select data-rp-field="sender" dir="ltr">${optionsOf(ppl.senders, d.sender)}</select></div>
            <div class="form-group"><label>المستلِم (المنصب)</label>
              <select data-rp-field="recipientRole" dir="ltr">${REPORT_ROLES.map((r) => `<option value="${r}"${r === d.recipientRole ? " selected" : ""}>${r}</option>`).join("")}</select></div>
            <div class="form-group"><label>اسم المستلِم</label>
              <select data-rp-field="recipientName" dir="ltr">${optionsOf(names, d.recipientName)}</select></div>
          </div>
          <div class="form-group"><label>مكان الحدث (اختياري)</label>
            <input type="text" data-rp-field="location" value="${escapeHtml(d.location)}" placeholder="مثال: منطقة المركز" /></div>
          <div class="form-group"><label>تفاصيل الحالة</label>
            <textarea rows="6" data-rp-field="details" placeholder="اكتب تفاصيل الحالة بالكامل...">${escapeHtml(d.details)}</textarea></div>

          <div class="rp-parts-block">
            <div class="rp-parts-head">
              <h4>المشاركون في الحالة (${d.participants.length})</h4>
              <span class="to-meta">التقييم اختياري — لا يلزم تعبئته</span>
            </div>
            <div class="rp-add">
              <input type="text" id="rpPartInput" list="rpOfficerList" dir="ltr" placeholder="اختر عسكري أو اكتب اسماً..." />
              <datalist id="rpOfficerList">${state.officers.map((o) => `<option value="${escapeHtml(o.name)}"></option>`).join("")}</datalist>
              <button type="button" class="btn btn-outline btn-xs" id="rpPartAddBtn">+ إضافة مشارك</button>
            </div>
            <div class="rp-parts">${partsHtml}</div>
          </div>

          <div class="rp-actions">
            <button type="button" class="btn btn-primary" id="rpSaveBtn"><i class="fa-solid fa-floppy-disk" aria-hidden="true"></i> حفظ التقرير</button>
            <button type="button" class="btn btn-outline" id="rpPrintBtn"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i> طباعة / حفظ PDF</button>
            <button type="button" class="btn btn-outline" id="rpResetBtn">${d.id ? "إلغاء التعديل" : "مسح النموذج"}</button>
          </div>
        </div>
      </div>`;

    const saved = (state.reports || []).slice().reverse();
    const listHtml = `
      <div class="panel-card">
        <div class="panel-header"><h3><i class="fa-solid fa-folder-open" aria-hidden="true"></i> التقارير المحفوظة (${saved.length})</h3></div>
        <div class="rp-list">
          ${
            saved.length === 0
              ? `<div class="empty-state">لا توجد تقارير محفوظة بعد.</div>`
              : saved
                  .map(
                    (r) => `
            <article class="rp-item">
              <div class="rp-item-main">
                <div class="rp-item-top"><span class="tk-code" dir="ltr">${escapeHtml(r.code)}</span><strong>${escapeHtml(r.title)}</strong></div>
                <div class="to-meta"><bdi dir="ltr">${escapeHtml(r.sender || "—")}</bdi> ← <bdi dir="ltr">${escapeHtml(r.recipientRole)} • ${escapeHtml(r.recipientName || "—")}</bdi> • ${escapeHtml(String(r.dateTime || "").replace("T", " "))} • المشاركون: ${(r.participants || []).length}</div>
              </div>
              <div class="rp-item-actions">
                <button type="button" class="btn btn-outline btn-xs" data-rp-print="${escapeHtml(r.id)}"><i class="fa-solid fa-file-pdf" aria-hidden="true"></i> PDF</button>
                <button type="button" class="btn btn-outline btn-xs" data-rp-edit="${escapeHtml(r.id)}">تعديل</button>
                <button type="button" class="delete-eval-btn" data-rp-delete="${escapeHtml(r.id)}">حذف</button>
              </div>
            </article>`
                  )
                  .join("")
          }
        </div>
      </div>`;

    root.innerHTML = `<div class="rp-layout">${formHtml}${peopleHtml}</div>${listHtml}`;

    // ---- أحداث الحقول (تحديث المسودة بدون إعادة رسم) ----
    root.querySelectorAll("[data-rp-field]").forEach((el) => {
      const f = el.getAttribute("data-rp-field");
      const evt = el.tagName === "SELECT" || el.type === "datetime-local" ? "change" : "input";
      el.addEventListener(evt, () => {
        d[f] = el.value;
        if (f === "recipientRole") {
          d.recipientName = (ppl.recipients[d.recipientRole] || [])[0] || "";
          renderReportsView();
        }
      });
    });
    root.querySelectorAll("[data-rp-rating]").forEach((el) => {
      el.addEventListener("change", () => {
        d.participants[Number(el.getAttribute("data-rp-rating"))].rating = el.value;
      });
    });
    root.querySelectorAll("[data-rp-note]").forEach((el) => {
      el.addEventListener("input", () => {
        d.participants[Number(el.getAttribute("data-rp-note"))].note = el.value;
      });
    });
    root.querySelectorAll("[data-rp-pdel]").forEach((el) => {
      el.addEventListener("click", () => {
        d.participants.splice(Number(el.getAttribute("data-rp-pdel")), 1);
        renderReportsView();
      });
    });

    const addParticipant = () => {
      const inp = document.getElementById("rpPartInput");
      const name = inp.value.trim();
      if (!name) return;
      const off = state.officers.find((o) => o.name.toLowerCase() === name.toLowerCase());
      const finalName = off ? off.name : name;
      if (d.participants.some((p) => p.name.toLowerCase() === finalName.toLowerCase())) {
        showToast("هذا المشارك مضاف بالفعل.");
        return;
      }
      d.participants.push({ name: finalName, officerId: off ? off.id : null, rating: "", note: "" });
      renderReportsView();
      document.getElementById("rpPartInput")?.focus();
    };
    document.getElementById("rpPartAddBtn").addEventListener("click", addParticipant);
    document.getElementById("rpPartInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        addParticipant();
      }
    });

    // ---- إدارة الأسماء ----
    root.querySelectorAll("[data-rp-add]").forEach((btn) => {
      const key = btn.getAttribute("data-rp-add");
      const input = [...root.querySelectorAll("[data-rp-input]")].find((x) => x.getAttribute("data-rp-input") === key);
      const run = () => {
        const name = input.value.trim();
        if (!name) return;
        const list = key === "sender" ? ppl.senders : ppl.recipients[key.split(":")[1]];
        if (list.some((n) => n.toLowerCase() === name.toLowerCase())) {
          showToast("الاسم موجود بالفعل.");
          return;
        }
        list.push(name);
        saveState();
        renderReportsView();
      };
      btn.addEventListener("click", run);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          run();
        }
      });
    });
    root.querySelectorAll("[data-rp-rm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [kind, a, b] = btn.getAttribute("data-rp-rm").split(":");
        if (kind === "sender") {
          ppl.senders.splice(Number(a), 1);
        } else {
          ppl.recipients[a].splice(Number(b), 1);
        }
        saveState();
        renderReportsView();
      });
    });

    // ---- حفظ / طباعة / مسح ----
    const validate = () => {
      if (!d.title.trim() || !d.details.trim()) {
        showToast("أدخل عنوان الحالة وتفاصيلها أولاً.");
        return false;
      }
      return true;
    };
    document.getElementById("rpSaveBtn").addEventListener("click", () => {
      if (!validate()) return;
      if (!Array.isArray(state.reports)) state.reports = [];
      if (d.id) {
        const idx = state.reports.findIndex((r) => r.id === d.id);
        if (idx > -1) state.reports[idx] = structuredClone({ ...state.reports[idx], ...d });
      } else {
        state.reports.push(structuredClone({ ...d, id: `rpt-${Date.now()}`, code: nextReportCode(), createdAt: formatNow() }));
      }
      saveState();
      reportDraft = null;
      renderReportsView();
      showToast("تم حفظ التقرير.");
    });
    document.getElementById("rpPrintBtn").addEventListener("click", () => {
      if (!validate()) return;
      printReportSheet(d, d.code || (d.id ? (state.reports.find((r) => r.id === d.id) || {}).code : "") || "مسودة");
    });
    document.getElementById("rpResetBtn").addEventListener("click", () => {
      reportDraft = null;
      renderReportsView();
    });

    root.querySelectorAll("[data-rp-print]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = state.reports.find((x) => x.id === btn.getAttribute("data-rp-print"));
        if (r) printReportSheet(r, r.code);
      });
    });
    root.querySelectorAll("[data-rp-edit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = state.reports.find((x) => x.id === btn.getAttribute("data-rp-edit"));
        if (!r) return;
        reportDraft = structuredClone(r);
        renderReportsView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    root.querySelectorAll("[data-rp-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const r = state.reports.find((x) => x.id === btn.getAttribute("data-rp-delete"));
        if (!r || !window.confirm(`حذف التقرير ${r.code} نهائياً؟`)) return;
        state.reports = state.reports.filter((x) => x.id !== r.id);
        if (reportDraft && reportDraft.id === r.id) reportDraft = null;
        saveState();
        renderReportsView();
        showToast("تم حذف التقرير.");
      });
    });
  }

  // ==========================================================
  // الحالات والإنجازات لسكواد إيكو (الصفحة الرئيسية + قسم تعديل للإدارة فقط)
  // ==========================================================
  let achEditingId = null;

  function ensureEchoShowcase() {
    if (!state.echoShowcase || typeof state.echoShowcase !== "object") {
      state.echoShowcase = structuredClone(DEFAULT_ECHO_SHOWCASE);
    }
    if (!Array.isArray(state.echoShowcase.items)) state.echoShowcase.items = [];
    if (!Array.isArray(state.echoShowcase.customStats)) state.echoShowcase.customStats = [];
    return state.echoShowcase;
  }

  function renderEchoShowcase() {
    const root = document.getElementById("echoShowcaseSection");
    if (!root) return;
    const sc = ensureEchoShowcase();
    const customStatsHtml = sc.customStats
      .map(
        (st) => `
        <div class="echo-sc-stat">
          <span>${escapeHtml(st.label)}</span>
          <strong>${escapeHtml(st.value)}</strong>
        </div>`
      )
      .join("");

    const itemsHtml =
      sc.items.length === 0
        ? `<div class="empty-state" style="grid-column:1/-1;">لا توجد حالات أو إنجازات مضافة حالياً.</div>`
        : sc.items
            .slice()
            .reverse()
            .map(
              (item) => `
              <article class="echo-sc-card">
                <div class="echo-sc-card-top">
                  <span class="echo-sc-cat">${escapeHtml(item.category || "إنجاز")}</span>
                  ${item.date ? `<span class="echo-sc-date" dir="ltr">${escapeHtml(item.date)}</span>` : ""}
                </div>
                <h4>${escapeHtml(item.title)}</h4>
                ${item.details ? `<p>${escapeHtml(item.details)}</p>` : ""}
              </article>`
            )
            .join("");

    root.innerHTML = `
      <div class="echo-siren-banner">
        <img src="assets/echo-siren.jpg" alt="ECHO SQUAD" class="echo-siren-img" />
        <div class="echo-siren-lights" aria-hidden="true">
          <span class="siren-bar-red"></span>
          <span class="siren-bar-blue"></span>
        </div>
        <div class="echo-siren-overlay">
          <div class="echo-siren-badge"><i class="fa-solid fa-siren-on fa-shield-halved" aria-hidden="true"></i> ECHO SQUAD • LSPD</div>
          <h3>${escapeHtml(sc.title || DEFAULT_ECHO_SHOWCASE.title)}</h3>
          <p>${escapeHtml(sc.subtitle || DEFAULT_ECHO_SHOWCASE.subtitle)}</p>
          <button type="button" class="btn btn-primary btn-xs admin-only" id="echoShowcaseEditJumpBtn">
            <i class="fa-solid fa-pen-to-square" aria-hidden="true"></i> تعديل الحالات والإنجازات
          </button>
        </div>
      </div>

      <div class="echo-sc-stats">
        <div class="echo-sc-stat is-success">
          <span><i class="fa-solid fa-circle-check" aria-hidden="true"></i> الحالات الناجحة</span>
          <strong>${Number(sc.successfulCasesCount || 0)}</strong>
        </div>
        <div class="echo-sc-stat">
          <span><i class="fa-solid fa-trophy" aria-hidden="true"></i> إجمالي الإنجازات المسجلة</span>
          <strong>${sc.items.length}</strong>
        </div>
        ${customStatsHtml}
      </div>

      <div class="echo-sc-grid">${itemsHtml}</div>
    `;

    document.getElementById("echoShowcaseEditJumpBtn")?.addEventListener("click", () => {
      navigateTo("achievements");
    });
  }

  function renderAchievementsAdminView() {
    const root = document.getElementById("achievementsAdminRoot");
    if (!root || !isAdmin()) return;
    const sc = ensureEchoShowcase();
    const editingItem = achEditingId ? sc.items.find((x) => x.id === achEditingId) : null;

    const customStatsList = sc.customStats
      .map(
        (st) => `
        <div class="ach-admin-chip">
          <span><b>${escapeHtml(st.label)}:</b> ${escapeHtml(st.value)}</span>
          <button type="button" class="delete-eval-btn" data-del-cstat="${escapeHtml(st.id)}">حذف</button>
        </div>`
      )
      .join("");

    const itemsList =
      sc.items.length === 0
        ? `<div class="empty-state">لا توجد حالات أو إنجازات مسجلة بعد.</div>`
        : sc.items
            .slice()
            .reverse()
            .map(
              (item) => `
              <div class="eval-item">
                <div class="eval-item-head">
                  <div>
                    <span class="eval-target" dir="rtl">${escapeHtml(item.title)}</span>
                    <div class="eval-meta">${escapeHtml(item.category || "إنجاز")} ${item.date ? `• ${escapeHtml(item.date)}` : ""}</div>
                  </div>
                  <span class="echo-sc-cat">${escapeHtml(item.category || "إنجاز")}</span>
                </div>
                ${item.details ? `<p class="eval-comment">${escapeHtml(item.details)}</p>` : ""}
                <div class="eval-item-foot">
                  <span>يظهر في الصفحة الرئيسية</span>
                  <div class="att-session-foot-btns">
                    <button type="button" class="btn btn-outline btn-xs" data-edit-ach="${escapeHtml(item.id)}">تعديل</button>
                    <button type="button" class="delete-eval-btn" data-del-ach="${escapeHtml(item.id)}">حذف</button>
                  </div>
                </div>
              </div>`
            )
            .join("");

    root.innerHTML = `
      <div class="content-grid">
        <div class="panel-card">
          <div class="panel-header">
            <h3><i class="fa-solid fa-sliders" aria-hidden="true"></i> إعدادات قسم الرئيسية والحالات الناجحة</h3>
          </div>
          <form id="achSettingsForm" class="styled-form">
            <div class="form-group">
              <label for="achTitleInput">عنوان القسم</label>
              <input type="text" id="achTitleInput" value="${escapeHtml(sc.title || "")}" required />
            </div>
            <div class="form-group">
              <label for="achSubtitleInput">وصف القسم</label>
              <input type="text" id="achSubtitleInput" value="${escapeHtml(sc.subtitle || "")}" />
            </div>
            <div class="form-group">
              <label for="achSuccessCountInput">عدد الحالات الناجحة</label>
              <input type="number" id="achSuccessCountInput" min="0" value="${Number(sc.successfulCasesCount || 0)}" />
            </div>
            <button type="submit" class="btn btn-primary btn-full">حفظ الإعدادات</button>
          </form>

          <hr style="border:0;border-top:1px solid var(--border-subtle);margin:18px 0;" />
          <div class="panel-header" style="margin-bottom:10px;">
            <h3><i class="fa-solid fa-plus" aria-hidden="true"></i> إضافة إحصائيات / بنود من عندك</h3>
          </div>
          <form id="achCustomStatForm" class="styled-form">
            <div class="form-row-2">
              <div class="form-group">
                <label for="achStatLabelInput">اسم البند</label>
                <input type="text" id="achStatLabelInput" placeholder="مثال: مداهمات ناجحة" required />
              </div>
              <div class="form-group">
                <label for="achStatValueInput">القيمة / العدد</label>
                <input type="text" id="achStatValueInput" placeholder="مثال: 18" required />
              </div>
            </div>
            <button type="submit" class="btn btn-outline btn-full">+ إضافة البند للرئيسية</button>
          </form>
          <div class="ach-admin-chips">${customStatsList || `<span class="eval-meta">لا توجد بنود إضافية بعد.</span>`}</div>
        </div>

        <div class="panel-card">
          <div class="panel-header">
            <h3><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> ${editingItem ? "تعديل حالة / إنجاز" : "إضافة حالة ناجحة أو إنجاز جديد"}</h3>
            <span class="panel-tag">${sc.items.length} عنصر</span>
          </div>
          <form id="achItemForm" class="styled-form">
            <div class="form-row-2">
              <div class="form-group">
                <label for="achItemCatInput">التصنيف (اختر أو اكتب من عندك)</label>
                <input type="text" id="achItemCatInput" list="achCategoryPresets" value="${escapeHtml(editingItem ? editingItem.category : "حالة ناجحة")}" placeholder="حالة ناجحة / إنجاز..." required />
                <datalist id="achCategoryPresets">
                  <option value="حالة ناجحة"></option>
                  <option value="إنجاز"></option>
                  <option value="مهمة خاصة"></option>
                  <option value="تقدير قيادي"></option>
                </datalist>
              </div>
              <div class="form-group">
                <label for="achItemDateInput">التاريخ</label>
                <input type="date" id="achItemDateInput" value="${escapeHtml(editingItem ? editingItem.date || "" : toIsoDate(new Date()))}" />
              </div>
            </div>
            <div class="form-group">
              <label for="achItemTitleInput">العنوان</label>
              <input type="text" id="achItemTitleInput" value="${escapeHtml(editingItem ? editingItem.title : "")}" placeholder="مثال: إحباط عملية سطو بنجاح" required />
            </div>
            <div class="form-group">
              <label for="achItemDetailsInput">التفاصيل</label>
              <textarea id="achItemDetailsInput" rows="3" placeholder="اكتب تفاصيل الحالة أو الإنجاز...">${escapeHtml(editingItem ? editingItem.details || "" : "")}</textarea>
            </div>
            <div class="rp-actions">
              <button type="submit" class="btn btn-primary">${editingItem ? "حفظ التعديل" : "+ إضافة للرئيسية"}</button>
              ${editingItem ? `<button type="button" class="btn btn-outline" id="achCancelEditBtn">إلغاء التعديل</button>` : ""}
            </div>
          </form>

          <hr style="border:0;border-top:1px solid var(--border-subtle);margin:18px 0;" />
          <div class="evaluations-list">${itemsList}</div>
        </div>
      </div>
    `;

    document.getElementById("achSettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      sc.title = document.getElementById("achTitleInput").value.trim() || DEFAULT_ECHO_SHOWCASE.title;
      sc.subtitle = document.getElementById("achSubtitleInput").value.trim();
      sc.successfulCasesCount = Math.max(0, Number(document.getElementById("achSuccessCountInput").value || 0));
      saveState();
      renderEchoShowcase();
      showToast("تم حفظ إعدادات قسم الإنجازات.");
    });

    document.getElementById("achCustomStatForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const label = document.getElementById("achStatLabelInput").value.trim();
      const value = document.getElementById("achStatValueInput").value.trim();
      if (!label || !value) return;
      sc.customStats.push({ id: `cstat-${Date.now()}`, label, value });
      saveState();
      renderAll();
      showToast("تمت إضافة البند للرئيسية.");
    });

    root.querySelectorAll("[data-del-cstat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-cstat");
        sc.customStats = sc.customStats.filter((x) => x.id !== id);
        saveState();
        renderAll();
        showToast("تم حذف البند.");
      });
    });

    document.getElementById("achItemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const category = document.getElementById("achItemCatInput").value.trim() || "إنجاز";
      const date = document.getElementById("achItemDateInput").value;
      const title = document.getElementById("achItemTitleInput").value.trim();
      const details = document.getElementById("achItemDetailsInput").value.trim();
      if (!title) return;
      if (editingItem) {
        editingItem.category = category;
        editingItem.date = date;
        editingItem.title = title;
        editingItem.details = details;
        achEditingId = null;
        showToast("تم تحديث الحالة / الإنجاز.");
      } else {
        sc.items.push({ id: `ach-${Date.now()}`, category, date, title, details });
        showToast("تمت إضافة الحالة / الإنجاز للرئيسية.");
      }
      saveState();
      renderAll();
    });

    document.getElementById("achCancelEditBtn")?.addEventListener("click", () => {
      achEditingId = null;
      renderAchievementsAdminView();
    });

    root.querySelectorAll("[data-edit-ach]").forEach((btn) => {
      btn.addEventListener("click", () => {
        achEditingId = btn.getAttribute("data-edit-ach");
        renderAchievementsAdminView();
      });
    });

    root.querySelectorAll("[data-del-ach]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-del-ach");
        if (achEditingId === id) achEditingId = null;
        sc.items = sc.items.filter((x) => x.id !== id);
        saveState();
        renderAll();
        showToast("تم حذف العنصر.");
      });
    });
  }

  function renderAll() {
    if (!isAdmin()) {
      renderWelcomeView();
      if (currentView === "profile" && currentUser) renderProfileView();
      else if (currentView === "checkin" && currentUser) renderCheckinView();
      else if (currentView === "hierarchy") renderHierarchyView();
      else if (currentView === "topofficers") renderTopOfficersView();
      return;
    }
    renderSidebar();
    renderWelcomeView();
    if (currentView === "profile") {
      renderProfileView();
    } else if (currentView === "officer") {
      renderOfficerView();
    } else if (currentView === "evaluations") {
      renderEvaluationsView();
    } else if (currentView === "attendance") {
      renderAttendanceView();
    } else if (currentView === "hierarchy") {
      renderHierarchyView();
    } else if (currentView === "promotions") {
      renderPromotionsView();
    } else if (currentView === "topofficers") {
      renderTopOfficersView();
    } else if (currentView === "checkin") {
      renderCheckinView();
    } else if (currentView === "reports") {
      renderReportsView();
    } else if (currentView === "achievements" && isAdmin()) {
      renderAchievementsAdminView();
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
  document.getElementById("nav-topofficers")?.addEventListener("click", () => navigateTo("topofficers"));
  document.getElementById("nav-reports")?.addEventListener("click", () => navigateTo("reports"));
  document.getElementById("nav-achievements")?.addEventListener("click", () => navigateTo("achievements"));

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
    if (!window.confirm("هل أنت متأكد من إعادة ضبط البيانات؟ سيتم حفظ نسخة احتياطية تلقائية قبل الإعادة.")) return;
    createBackupSnapshot("قبل إعادة ضبط البيانات", true);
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
    if (!isAdmin()) {
      navigateTo("topofficers");
      return;
    }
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
  function downloadJsonBackup() {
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
  }

  document.getElementById("exportBackupBtn").addEventListener("click", downloadJsonBackup);
  document.getElementById("adminExportBackupBtn")?.addEventListener("click", downloadJsonBackup);
  document.getElementById("createSnapshotBtn")?.addEventListener("click", () => {
    createBackupSnapshot("نسخة يدوية من الإدارة", true);
    renderAdminBackupPanel();
    showToast("تم إنشاء نقطة استعادة بنجاح.");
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
          accounts: Array.isArray(parsed.accounts) && parsed.accounts.length > 0 ? parsed.accounts : structuredClone(DEFAULT_ACCOUNTS),
          weeklyHours: parsed.weeklyHours,
          monthlyHoursAdj: parsed.monthlyHoursAdj,
          hoursAwards: parsed.hoursAwards,
          attendanceLive: parsed.attendanceLive,
          reports: parsed.reports,
          reportPeople: parsed.reportPeople,
          echoShowcase: parsed.echoShowcase
        };
        state.officers.forEach((o) => {
          o.rank = normalizeRank(o.rank);
        });
        state.memberAccountsSeeded = parsed.memberAccountsSeeded === true;
        migrateState(state);
        // حساب الإدارة الحالي يبقى صالحاً حتى لو لم يكن في النسخة المستعادة
        if (currentUser && !state.accounts.some((a) => a.id === currentUser.id)) {
          const stillThere = STAFF_ACCOUNTS.find((a) => a.id === currentUser.id);
          if (stillThere) state.accounts.push({ ...stillThere });
        }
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
  document.getElementById("previewProfileBtn").addEventListener("click", () => {
    if (isAdmin()) navigateTo("profile", activeOfficerId);
  });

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
    saveSessionUser(sessionFromAccount(matched));
    closeAdminSwitchModal();
    applyRoleUI();
    navigateTo("admin");
    renderAll();
    showToast(`تم دخول قسم الإدارة (${matched.username})`);
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    saveSessionUser(null);
    try { localStorage.removeItem(LAST_VIEW_KEY); } catch { /* ignore */ }
    pendingAfterLoginView = null;
    const pfRoot = document.getElementById("profileRoot");
    if (pfRoot) pfRoot.innerHTML = "";
    applyRoleUI();
    navigateTo("welcome");
    showToast("تم تسجيل الخروج.");
  });

  document.getElementById("accountsSearchInput").addEventListener("input", () => renderAdminView());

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

    const charName = document.getElementById("newAccCharName").value.trim();
    const rankVal = document.getElementById("newAccRank").value || "Officer I";
    let linkVal = document.getElementById("newAccOfficer").value;
    let officerId = null;
    if (linkVal === "__none") {
      officerId = null;
    } else if (linkVal) {
      officerId = linkVal;
    } else if (charName) {
      // إنشاء ملف عسكري جديد تلقائياً: يظهر مباشرة في الترقية والتحضير وكل الأقسام
      const maxSlot = state.officers.reduce((m, o) => Math.max(m, Number(o.slot) || 0), 0);
      const slot = maxSlot + 1;
      let badgeNum = 100 + slot;
      while (state.officers.some((o) => o.badge === `#${badgeNum}`)) badgeNum += 1;
      const newOfficer = {
        id: `officer-${Date.now()}`,
        slot,
        name: charName,
        discordId: /^\d{15,}$/.test(username) ? username : "",
        badge: `#${badgeNum}`,
        rank: rankVal,
        status: "في الخدمة",
        unit: "الدوريات الأمنية",
        extraHours: 0,
        notes: `سجل وملاحظات العسكري ${charName} — يمكنك تعديل هذه المساحة وحفظها.`
      };
      state.officers.push(newOfficer);
      officerId = newOfficer.id;
    }
    if (officerId && linkVal) {
      const linked = state.officers.find((o) => o.id === officerId);
      if (linked && rankVal && document.getElementById("newAccRankApply")?.checked) linked.rank = rankVal;
    }

    state.accounts.push({
      id: `acc-${Date.now()}`,
      username,
      password,
      role,
      note: note || charName,
      officerId
    });
    document.getElementById("newAccUsername").value = "";
    document.getElementById("newAccPassword").value = "";
    document.getElementById("newAccNote").value = "";
    document.getElementById("newAccCharName").value = "";
    saveState();
    renderAll();
    renderAdminView();
    showToast(`تم إنشاء حساب ${username}${charName ? ` وملف ${charName}` : ""} بنجاح.`);
  });

  document.getElementById("newAccAddRankBtn")?.addEventListener("click", () => {
    if (!isAdmin()) return;
    const inp = document.getElementById("newAccNewRank");
    const name = inp.value.trim();
    if (!name) return;
    const ranks = getRanksList();
    if (ranks.includes(name)) {
      showToast("هذه الرتبة موجودة بالفعل.");
      return;
    }
    ranks.push(name);
    inp.value = "";
    saveState();
    renderAdminView();
    document.getElementById("newAccRank").value = name;
    showToast(`تمت إضافة الرتبة ${name}.`);
  });

  document.getElementById("newAccRenameRankBtn")?.addEventListener("click", () => {
    if (!isAdmin()) return;
    const sel = document.getElementById("newAccRank");
    const oldName = sel.value;
    const inp = document.getElementById("newAccNewRank");
    const newName = inp.value.trim();
    if (!newName || !oldName || newName === oldName) return;
    const ranks = getRanksList();
    if (ranks.includes(newName)) {
      showToast("هذه الرتبة موجودة بالفعل.");
      return;
    }
    ranks[ranks.indexOf(oldName)] = newName;
    state.officers.forEach((o) => { if (o.rank === oldName) o.rank = newName; });
    Object.values(state.promotionReqs || {}).forEach((req) => {
      if (req.targetRank === oldName) req.targetRank = newName;
    });
    inp.value = "";
    saveState();
    renderAll();
    renderAdminView();
    document.getElementById("newAccRank").value = newName;
    showToast(`تم تعديل الرتبة إلى ${newName}.`);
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
      { label: "متطلبات الترقية", sub: "خانات متطلبات كل عسكري", action: () => navigateTo("promotions") },
      { label: "عساكر الأسبوع والشهر", sub: "ساعات الأسبوع والشهر والترتيب", action: () => navigateTo("topofficers") },
      { label: "التقارير", sub: "تقارير الحالات وطباعة PDF", action: () => navigateTo("reports") }
    ];
    if (isAdmin()) {
      sections.push({ label: "الإدارة — الحسابات والصلاحيات", sub: "قسم الإدارة", action: () => navigateTo("admin") });
    } else {
      sections.length = 0;
      sections.push({ label: "Welcome — الصفحة الرئيسية", sub: "قسم الدخولية والأفراد", action: () => navigateTo("welcome") });
      sections.push({ label: "ملفي الشخصي", sub: currentUser ? "بياناتي وحضوري" : "يتطلب تسجيل الدخول", action: () => navigateTo("profile") });
      sections.push({ label: "السلم الإداري", sub: "القيادة والتسلسل", action: () => navigateTo("hierarchy") });
      sections.push({ label: "عساكر الأسبوع والشهر", sub: "الترتيب من 1 إلى 33", action: () => navigateTo("topofficers") });
      if (currentUser && getMyOfficer()) {
        sections.push({ label: "تحضيري", sub: "تسجيل حضوري التلقائي", action: () => navigateTo("checkin") });
      }
      if (!currentUser) {
        sections.push({ label: "تسجيل الدخول", sub: "الدخول للملف الشخصي أو الإدارة", action: () => navigateTo("login") });
      }
    }

    const items = [];
    sections.forEach((s) => {
      if (!q || s.label.toLowerCase().includes(q) || s.sub.toLowerCase().includes(q)) {
        items.push({ title: s.label, sub: s.sub, onPick: s.action });
      }
    });

    (isAdmin() ? state.officers : []).forEach((o) => {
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
  // إذا كان هناك مستخدم محفوظ: ندخل مباشرة بدون شاشة الدخول ونرجع لآخر صفحة
  if (currentUser) {
    let lastView = "welcome";
    try { lastView = localStorage.getItem(LAST_VIEW_KEY) || ""; } catch { /* ignore */ }
    if (!lastView) lastView = getMyOfficer() && !isAdmin() ? "profile" : "welcome";
    unlockPortal(lastView);
    renderAll();
  }
})();
