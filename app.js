/* =========================================================
   app.js — Inisialisasi aplikasi & event handling
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ===== TAB NAVIGATION ===== */
  const tabButtons = document.querySelectorAll(".tab-btn");
  const panels     = document.querySelectorAll(".tab-panel");
  const navToggle  = document.getElementById("navToggle");
  const tabNav     = document.querySelector(".tab-nav");

  function switchTab(tabKey) {
    tabButtons.forEach(btn => btn.classList.toggle("is-active", btn.dataset.tab === tabKey));
    panels.forEach(panel => panel.classList.toggle("is-active", panel.dataset.panel === tabKey));
    tabNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  tabButtons.forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  document.querySelectorAll("[data-goto]").forEach(el =>
    el.addEventListener("click", () => switchTab(el.dataset.goto))
  );

  navToggle.addEventListener("click", () => {
    const isOpen = tabNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  /* ===== FILTER BUTTONS (grup vs r16) ===== */
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderMatchGrid();
    });
  });

  /* ===== MODAL ===== */
  const modalOverlay = document.getElementById("modalOverlay");

  document.getElementById("modalClose").addEventListener("click", closePredictModal);
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) closePredictModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("is-visible")) closePredictModal();
  });

  /* ===== FORM: TEBAK SKOR ===== */
  document.getElementById("predictForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name   = document.getElementById("predictPlayerName").value.trim();
    const scoreA = parseInt(document.getElementById("scoreA").value, 10);
    const scoreB = parseInt(document.getElementById("scoreB").value, 10);

    if (!name) { showToast("Isi nama kamu dulu ya.", "error"); return; }
    if (isNaN(scoreA) || isNaN(scoreB) || scoreA < 0 || scoreB < 0) {
      showToast("Skor tidak valid.", "error"); return;
    }

    Store.addPrediction({
      matchId: currentModalMatchId,
      name,
      scoreA,
      scoreB,
      submittedAt: new Date().toISOString(),
    });

    showToast(`✅ Tebakan ${name} (${scoreA}–${scoreB}) tersimpan!`, "success");
    renderModalPredictionList(currentModalMatchId);
    renderMatchGrid();
    renderLeaderboard();
    document.getElementById("predictForm").reset();
    document.getElementById("scoreA").value = 0;
    document.getElementById("scoreB").value = 0;
  });

  /* ===== VOTING ===== */
  function handleVote(pick) {
    const name = document.getElementById("predictPlayerName").value.trim();
    if (!name) {
      showToast("Isi nama kamu dulu sebelum voting.", "error");
      document.getElementById("predictPlayerName").focus();
      return;
    }
    const allMatches = [...ALL_GROUP_MATCHES, ...MATCHES_R16];
    const match = allMatches.find(m => m.id === currentModalMatchId);
    const teamA = getEffectiveTeamName(currentModalMatchId, "teamA");
    const teamB = getEffectiveTeamName(currentModalMatchId, "teamB");
    Store.addVote({
      matchId: currentModalMatchId,
      voterName: name,
      pick,
      votedAt: new Date().toISOString(),
    });
    const label = pick === "A" ? teamA : pick === "B" ? teamB : "Seri";
    showToast(`✅ Vote untuk ${label} tersimpan!`, "success");
    renderModalVotes(currentModalMatchId, teamA, teamB);
    renderMatchGrid();
    renderLeaderboard();
    document.querySelectorAll(".vote-btn").forEach(b => b.classList.remove("vote-selected"));
    document.getElementById(`voteBtn${pick === "DRAW" ? "Draw" : pick}`).classList.add("vote-selected");
  }

  document.getElementById("voteBtnA").addEventListener("click", () => handleVote("A"));
  document.getElementById("voteBtnDraw").addEventListener("click", () => handleVote("DRAW"));
  document.getElementById("voteBtnB").addEventListener("click", () => handleVote("B"));

  /* ===== BRACKET ===== */
  document.getElementById("saveBracketBtn").addEventListener("click", () => {
    const name = document.getElementById("bracketName").value.trim();
    if (!name) { showToast("Isi nama kamu untuk menyimpan bracket.", "error"); return; }
    if (Object.keys(bracketPicks).length === 0) {
      showToast("Pilih minimal satu tim dulu di bracket.", "error"); return;
    }
    Store.saveBracket(name, bracketPicks);
    showToast(`✅ Bracket atas nama "${name}" berhasil disimpan!`, "success");
  });

  document.getElementById("resetBracketBtn").addEventListener("click", () => {
    bracketPicks = {};
    renderBracket();
    showToast("Bracket direset.");
  });

  document.getElementById("bracketName").addEventListener("change", (e) => {
    const name = e.target.value.trim();
    if (!name) return;
    const saved = Store.getBracket(name);
    if (saved) {
      bracketPicks = { ...saved };
      renderBracket();
      showToast(`Bracket "${name}" dimuat kembali!`, "success");
    }
  });

  /* ===== TEBAK JUARA DUNIA ===== */
  document.getElementById("championForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name    = document.getElementById("champPlayerName").value.trim();
    const country = document.getElementById("champCountry").value.trim();
    if (!name || !country) { showToast("Lengkapi nama dan negara dulu ya.", "error"); return; }
    if (!COUNTRY_FLAGS[country]) {
      const ok = confirm(`"${country}" tidak ada dalam daftar resmi. Yakin mau simpan?`);
      if (!ok) return;
    }
    Store.addChampionGuess(name, country);
    showToast(`✅ Tebakan "${country}" dari ${name} tersimpan!`, "success");
    document.getElementById("championForm").reset();
    renderChampionBoard();
    renderLeaderboard();
    renderMatchGrid();
  });

  /* ===== ADMIN: JUARA RESMI ===== */
  document.getElementById("officialChampForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const country = document.getElementById("officialChampInput").value.trim();
    if (!country) { showToast("Isi nama negara juara resmi.", "error"); return; }
    Store.setOfficialChampion(country);
    showToast(`✅ Juara resmi "${country}" tersimpan! Poin dihitung ulang.`, "success");
    renderAll();
  });

  /* ===== AUTO-REFRESH SETIAP 30 DETIK ===== */
  setInterval(() => {
    renderMatchGrid();
    renderLeaderboard();
  }, 30000);

  /* ===== INIT ===== */
  renderCountryDatalist();
  renderAll();
});
