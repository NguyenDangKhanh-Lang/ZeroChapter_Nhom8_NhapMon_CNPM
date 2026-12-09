(() => {
  const KEY = "zerochapter_bdtt6_v1";

  if (!document.querySelector("#bdtt6-fonts")) {
    const link = document.createElement("link");
    link.id = "bdtt6-fonts";
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Quicksand:wght@600;700&display=swap";
    document.head.appendChild(link);
  }

  const esc = (v) =>
    String(v ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const slug = (s) =>
    String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  function normalizeTitle(title) {
    const clean = String(title || "").replace(/\s+/g, " ").trim();
    if (!clean) return "";
    if (/^tr[ỏo]$/i.test(clean)) return "";
    return clean;
  }

  function getDomStories() {
    const els = [
      ...document.querySelectorAll(
        "[data-story-id], [data-story], [data-book-id], [data-novel-id], .story-card, .book-card, .novel-card, article"
      )
    ].filter((el) => !el.closest("#bdtt6-module"));

    const map = new Map();
    for (const el of els) {
      const h = el.querySelector(
        "[data-story-title], .story-title, .book-title, .novel-title, h1, h2, h3, h4, a"
      );
      const raw = el.getAttribute("data-story-title") || h?.textContent || "";
      const title = normalizeTitle(raw);
      if (!title) continue;

      const id =
        el.getAttribute("data-story-id") ||
        el.getAttribute("data-story") ||
        el.getAttribute("data-book-id") ||
        el.getAttribute("data-novel-id") ||
        el.id ||
        slug(title);
      if (id && !map.has(id)) map.set(id, { id, title });
    }
    return [...map.values()];
  }

  function loadState() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "{}");
      const stories = (Array.isArray(d.stories) ? d.stories : [])
        .map((s) => ({ id: s?.id, title: normalizeTitle(s?.title) }))
        .filter((s) => s.id && s.title);
      return {
        stories,
        scores: d.scores && typeof d.scores === "object" ? d.scores : {},
        comments: Array.isArray(d.comments) ? d.comments : []
      };
    } catch {
      return { stories: [], scores: {}, comments: [] };
    }
  }

  function saveState(st) {
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
    } catch {}
  }

  function calcStats(arr) {
    const list = Array.isArray(arr)
      ? arr.map((n) => Number(n)).filter((n) => Number.isFinite(n) && n >= 1 && n <= 5)
      : [];
    const count = list.length;
    const oneStarCount = list.filter((n) => n === 1).length;
    const fiveStarCount = list.filter((n) => n === 5).length;

    if (!count) {
      return {
        avg: 0,
        count: 0,
        oneStarCount: 0,
        fiveStarCount: 0,
        lastStar: 0,
        roundedStar: 0
      };
    }

    const sum = list.reduce((a, b) => a + b, 0);
    const avg = Number((sum / count).toFixed(1));
    return {
      avg,
      count,
      oneStarCount,
      fiveStarCount,
      lastStar: list[list.length - 1],
      roundedStar: Math.round(sum / count)
    };
  }

  function init() {
    if (document.querySelector("#bdtt6-module")) return;
    let state = loadState();

    const inputStyle =
      "padding:8px 10px;border-radius:10px;border:1.5px solid #a8d5c7;background:#ffffff;color:#1f3a44;caret-color:#145348;font-family:'Be Vietnam Pro',sans-serif;font-size:13px;";

    const box = document.createElement("section");
    box.id = "bdtt6-module";
    box.style.cssText =
      "max-width:960px;margin:24px auto;padding:20px;border-radius:18px;border:1.5px solid #bfe3d7;background:#eef8f5;color:#1f3a44;font-family:'Be Vietnam Pro',sans-serif;box-shadow:0 8px 24px rgba(30,77,107,0.06);";

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <h2 style="margin:0;font-size:21px;color:#145348;font-family:'Quicksand',sans-serif;">BDTT-6: Đánh giá BXH &amp; Bình luận</h2>
        <button id="bdtt6-clear" type="button" style="padding:6px 13px;border-radius:999px;border:1px solid #b4d8f2;background:#e6f3fc;color:#1d4e6b;font-size:12px;font-weight:600;cursor:pointer;">Xóa dữ liệu</button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;">
        <div style="background:#f6fbff;border:1.5px solid #c8e1f5;border-radius:15px;padding:15px;">
          <h3 style="margin:0 0 10px;font-size:16.5px;color:#1e4d6b;font-family:'Quicksand',sans-serif;">Bảng xếp hạng &amp; Đánh giá sao</h3>
          <div style="display:flex;gap:7px;margin-bottom:12px;">
            <input id="bdtt6-add-input" type="text" placeholder="Nhập tên truyện..." style="flex:1;min-width:0;${inputStyle}" />
            <button id="bdtt6-add-btn" type="button" style="padding:8px 12px;border:none;border-radius:10px;background:#52b788;color:#fff;font-weight:700;font-family:'Quicksand',sans-serif;font-size:12.5px;cursor:pointer;">+ Thêm</button>
          </div>
          <div id="bdtt6-bxh"></div>
        </div>
        <div style="background:#f6fbff;border:1.5px solid #c8e1f5;border-radius:15px;padding:15px;">
          <h3 style="margin:0 0 10px;font-size:16.5px;color:#1e4d6b;font-family:'Quicksand',sans-serif;">Bình luận truyện</h3>
          <form id="bdtt6-form" style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
            <select id="bdtt6-sel" style="${inputStyle}"></select>
            <input id="bdtt6-author" type="text" placeholder="Tên hiển thị" style="${inputStyle}" />
            <textarea id="bdtt6-text" rows="2" placeholder="Nhập bình luận..." style="${inputStyle}resize:vertical;"></textarea>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <button type="submit" style="padding:8px 16px;border:none;border-radius:999px;background:#4ea8de;color:#fff;font-weight:700;font-family:'Quicksand',sans-serif;cursor:pointer;">Gửi</button>
              <span id="bdtt6-msg" style="font-size:12.5px;color:#16795f;font-weight:600;"></span>
            </div>
          </form>
          <div id="bdtt6-comments"></div>
        </div>
      </div>
    `;

    (document.querySelector("main") || document.body).appendChild(box);

    const authorEl = box.querySelector("#bdtt6-author");
    const profileName = document.querySelector("#profile-name")?.value?.trim();
    if (authorEl && !authorEl.value && profileName) authorEl.value = profileName;

    const getStories = () => {
      const m = new Map();
      for (const s of getDomStories()) m.set(s.id, s);
      for (const s of state.stories) if (s?.id && s?.title && !m.has(s.id)) m.set(s.id, s);
      return [...m.values()].map((s) => {
        const rawScores = Array.isArray(state.scores[s.id]) ? state.scores[s.id] : [];
        return {
          ...s,
          scores: rawScores,
          stats: calcStats(rawScores)
        };
      });
    };

    const render = (pickId = "") => {
      const list = getStories().sort((a, b) => {
        const diff = b.stats.avg - a.stats.avg;
        if (diff !== 0) return diff;
        return b.stats.count - a.stats.count;
      });

      const sel = box.querySelector("#bdtt6-sel");
      const prev = pickId || sel.value;

      if (!list.length) {
        sel.disabled = true;
        sel.innerHTML = `<option value="">Nhập tên truyện bên trái để bắt đầu</option>`;
        box.querySelector("#bdtt6-bxh").innerHTML = `<p style="margin:0;font-size:13px;color:#52737a;">Chưa có truyện nào. Hãy nhập tên truyện vào ô phía trên và bấm <strong>+ Thêm</strong>.</p>`;
        box.querySelector("#bdtt6-comments").innerHTML = `<p style="margin:0;font-size:13px;color:#52737a;">Chưa có bình luận.</p>`;
        return;
      }

      sel.disabled = false;
      sel.innerHTML = list.map((s) => `<option value="${esc(s.id)}">${esc(s.title)}</option>`).join("");
      sel.value = list.some((s) => s.id === prev) ? prev : list[0].id;

      box.querySelector("#bdtt6-bxh").innerHTML = list
        .map((s, i) => {
          const { avg, count, oneStarCount, fiveStarCount, lastStar, roundedStar } = s.stats;
          const starBtns = [1, 2, 3, 4, 5]
            .map((n) => {
              const isActive = count > 0 && n <= roundedStar;
              const style = isActive
                ? "padding:3px 8px;margin-right:4px;border-radius:999px;border:1px solid #4ea8de;background:#d9f0ff;color:#144d6b;font-size:12px;font-weight:700;cursor:pointer;"
                : "padding:3px 8px;margin-right:4px;border-radius:999px;border:1px solid #9fd6c2;background:#e8f7f0;color:#155e4d;font-size:12px;font-weight:600;cursor:pointer;";
              return `<button type="button" data-id="${esc(s.id)}" data-star="${n}" style="${style}">${n}★</button>`;
            })
            .join("");

          const lastInfo = count > 0 ? ` · Gần nhất: ${lastStar}★` : "";

          return `
            <div style="padding:8px 0;border-bottom:1px solid #d7ebe3;">
              <div>
                <strong style="font-family:'Quicksand',sans-serif;">#${i + 1} ${esc(s.title)}</strong>
                — <span style="color:#1e4d6b;font-weight:700;">${avg}★</span>
                <span style="color:#52737a;font-size:12.5px;">(${count} lượt${lastInfo})</span>
              </div>
              <div style="margin-top:4px;font-size:12px;color:#145348;font-weight:600;">
                1★: ${oneStarCount} lượt · 5★: ${fiveStarCount} lượt
              </div>
              <div style="margin-top:5px;">${starBtns}</div>
            </div>
          `;
        })
        .join("");

      const items = state.comments.filter((c) => c.storyId === sel.value);
      box.querySelector("#bdtt6-comments").innerHTML = items.length
        ? items
            .map(
              (c) => `
            <div style="padding:8px 10px;margin-bottom:7px;border-radius:10px;background:#fff;border:1px solid #d7ebe3;">
              <div style="font-size:12.5px;color:#145348;"><strong style="font-family:'Quicksand',sans-serif;">${esc(c.author)}</strong> · <span style="color:#52737a;">${esc(c.time)}</span></div>
              <div style="margin-top:3px;font-size:13.5px;color:#1f3a44;">${esc(c.text)}</div>
            </div>`
            )
            .join("")
        : `<p style="margin:0;font-size:13px;color:#52737a;">Chưa có bình luận cho truyện này.</p>`;
    };

    const setMsg = (m) => {
      const el = box.querySelector("#bdtt6-msg");
      if (el) el.textContent = m;
    };

    const handleAddStory = () => {
      const inp = box.querySelector("#bdtt6-add-input");
      const title = normalizeTitle(inp.value);
      if (!title) return setMsg("Hãy nhập tên truyện trước nhé.");
      const id = slug(title) || `s-${Date.now()}`;
      if (!getStories().some((s) => s.id === id)) {
        state.stories.push({ id, title });
        saveState(state);
      }
      inp.value = "";
      render(id);
      setMsg(`Đã thêm "${title}"`);
    };

    box.querySelector("#bdtt6-add-btn").addEventListener("click", handleAddStory);
    box.querySelector("#bdtt6-add-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleAddStory();
      }
    });

    box.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-id][data-star]");
      if (btn) {
        const id = btn.dataset.id;
        const star = Number(btn.dataset.star);
        if (!id || star < 1 || star > 5) return;

        const current = Array.isArray(state.scores[id]) ? state.scores[id] : [];
        const nextScores = [...current, star];
        state.scores[id] = nextScores;
        saveState(state);

        const { avg, count, oneStarCount, fiveStarCount } = calcStats(nextScores);
        render(box.querySelector("#bdtt6-sel").value);
        setMsg(`+${star}★ (TB ${avg}★ · ${count} lượt · 1★:${oneStarCount} · 5★:${fiveStarCount})`);
      } else if (e.target.id === "bdtt6-clear") {
        state = { stories: [], scores: {}, comments: [] };
        saveState(state);
        render("");
        setMsg("Đã xóa dữ liệu.");
      }
    });

    box.querySelector("#bdtt6-sel").addEventListener("change", () => render());

    box.querySelector("#bdtt6-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const sel = box.querySelector("#bdtt6-sel");
      const txtEl = box.querySelector("#bdtt6-text");
      const text = txtEl.value.trim();
      if (sel.disabled || !sel.value) return setMsg("Hãy thêm truyện trước.");
      if (!text) return setMsg("Nhập nội dung bình luận.");
      state.comments.unshift({
        storyId: sel.value,
        author: authorEl.value.trim() || profileName || "Độc giả Zero",
        text,
        time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })
      });
      saveState(state);
      txtEl.value = "";
      render(sel.value);
      setMsg("Đã gửi!");
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
