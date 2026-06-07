/* ============================================
   朱洋样 — 个人作品集  交互脚本
   1) 终端打字机
   2) 滚动入场 + 熟练度条动画
   3) 顶部导航滚动高亮
   ============================================ */

(function () {
  "use strict";

  /* ---------- 1. 终端打字机 ---------- */
  const terminalLines = [
    { type: "cmd",  text: "whoami" },
    { type: "out",  text: "▶ 朱洋样 / Zhu Yangyang" },
    { type: "out",  text: "  26 · 本科 · 2024 入职 · 意向 AI 方向 · 成都 / 深圳" },
    { type: "blank" },
    { type: "cmd",  text: "cat about.md" },
    { type: "out",  text: "▶ 在 AI 时代把课堂变成产品的人 ｜ INTJ" },
    { type: "out",  text: "  UE5 & AI 技术讲师 → AI 工具 / 智能体开发" },
    { type: "out",  text: "  复合型：AI 技术 + 电商种草 + 短视频内容创作 🔴" },
    { type: "blank" },
    { type: "cmd",  text: "echo \"1 person + AI = 1 team\"" },
    { type: "out",  text: "▶ 1 person + AI = 1 team" },
    { type: "out",  text: "  ✨ " },
    { type: "blank" },
    { type: "cmd",  text: "ls ./skills" },
    { type: "out",  text: "▶ Stable Diffusion · ComfyUI · Vue3 · Python · LLM · Coze · Mermaid" },
    { type: "blank" },
    { type: "cmd",  text: "cat ./now.md" },
    { type: "out",  text: "▶ 正在看 <span class=\"accent\">AI 工具开发 / 智能体搭建 / 内容运营</span> 方向的机会" },
    { type: "out",  text: "  期望：5K — 10K / 月 · 意向城市：<span class=\"green\">成都 / 深圳</span>" },
    { type: "blank" },
    { type: "cmd",  text: "echo \"say hi ↓\"" },
    { type: "out",  text: "▶ 邮箱 <span class=\"rose\">1156441617@qq.com</span>  /  电话 <span class=\"rose\">150-1328-6268</span>" },
  ];

  function typeLine(line, onDone) {
    const el = document.createElement("span");
    el.className = "line";
    terminalBody.appendChild(el);

    if (line.type === "blank") {
      el.innerHTML = "&nbsp;";
      scrollTerminalToBottom();
      setTimeout(onDone, 90);
      return;
    }

    if (line.type === "cmd") {
      const prompt = document.createElement("span");
      prompt.className = "prompt";
      prompt.textContent = "$";
      el.appendChild(prompt);

      const cmd = document.createElement("span");
      cmd.className = "cmd";
      el.appendChild(cmd);

      const cursor = document.createElement("span");
      cursor.className = "cursor";
      el.appendChild(cursor);

      let i = 0;
      const speed = 35;
      const tick = () => {
        if (i < line.text.length) {
          cmd.textContent += line.text.charAt(i++);
          scrollTerminalToBottom();
          setTimeout(tick, speed);
        } else {
          setTimeout(onDone, 220);
        }
      };
      tick();
      return;
    }

    // out
    el.innerHTML = line.text;
    scrollTerminalToBottom();
    setTimeout(onDone, 110);
  }

  function scrollTerminalToBottom() {
    if (terminalBody) terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function runTerminal() {
    let idx = 0;
    const next = () => {
      if (idx >= terminalLines.length) {
        const cursor = document.createElement("span");
        cursor.className = "cursor";
        terminalBody.appendChild(cursor);
        scrollTerminalToBottom();
        return;
      }
      typeLine(terminalLines[idx++], next);
    };
    next();
  }

  const terminalBody = document.getElementById("terminalBody");
  if (terminalBody) {
    setTimeout(runTerminal, 400);
  }

  /* ---------- 2. 滚动入场 + 熟练度条 ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.getAttribute("data-delay") || "0", 10);
            setTimeout(() => {
              el.classList.add("is-in");
            }, delay);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- 3. 顶部导航滚动高亮 ---------- */
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => navIo.observe(s));
  }
})();
