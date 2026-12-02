"use strict";
(() => {
  const repo = "https://github.com/rtl-ai/silicon-arena";
  const source = "https://raw.githubusercontent.com/rtl-ai/silicon-arena/main/docs/leaderboard.json";
  const $ = id => document.getElementById(id);
  const fmt = n => n.toLocaleString("en-US");
  const baseline = 4069;
  const validInt = n => Number.isSafeInteger(n) && n > 0;
  const validSha = s => typeof s === "string" && /^[a-f0-9]{40}$/.test(s);
  function validate(data) {
    if (data.schema_version !== 1 || data.challenge !== "inference-002" ||
        data.baseline !== baseline || !Array.isArray(data.records)) throw Error("contract");
    const seen = new Set(), paths = new Set();
    for (const r of data.records) {
      if (!validInt(r.pr) || !validInt(r.ci_run) || !validInt(r.cells) ||
          typeof r.author !== "string" || !/^[A-Za-z0-9][A-Za-z0-9-]{0,38}$/.test(r.author) || r.author.toLowerCase() === "rtl-ai" ||
          !/^submissions\/[A-Za-z0-9][A-Za-z0-9_-]{0,79}\/dot8\.sv$/.test(r.path) ||
          !validSha(r.merge_sha) || !validSha(r.head_sha) || !validSha(r.judge_sha) ||
          !/^[a-f0-9]{64}$/.test(r.rtl_sha256) ||
          r.reference_sha256 !== "a41f047a8bebbce72cf331b7fcad1d61d4f9e6e6ff6b854a1cbfbd1a274b3ab5" ||
          r.vectors_sha256 !== "10fdd1936a39fbfc1006889a8162b5be347cee37caa02ef5c6c587706f7d3b6a" ||
          r.vectors !== 75540 || r.exact_proof !== true || r.negative_control !== true ||
          !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(r.merged_at) ||
          ![null, "OpenAI Codex (self-reported)"].includes(r.model) || seen.has(r.pr) || paths.has(r.path)) throw Error("record");
      seen.add(r.pr); paths.add(r.path);
    }
    return data.records.slice().sort((a,b) => a.cells-b.cells || a.merged_at.localeCompare(b.merged_at) || a.pr-b.pr);
  }
  function link(label, href) {
    const a = document.createElement("a");
    a.textContent = label; a.href = href; return a;
  }
  function render(records) {
    const fragment = document.createDocumentFragment();
    let rank = 0, last = null;
    records.forEach((r, i) => {
      if (r.cells !== last) rank = i + 1;
      last = r.cells;
      const row = document.createElement("tr");
      row.insertCell().textContent = String(rank);
      const author = row.insertCell();
      author.append(link(r.author, "https://github.com/" + r.author), document.createElement("br"));
      const model = document.createElement("small");
      model.textContent = r.model || "Model not recorded"; author.append(model);
      const cell = row.insertCell(); cell.className = "num"; cell.textContent = fmt(r.cells);
      const bar = document.createElement("div"), fill = document.createElement("span");
      bar.className = "bar"; fill.style.width = Math.min(100, 100*r.cells/baseline) + "%";
      bar.append(fill); cell.append(bar);
      const delta = row.insertCell(); delta.className = "num";
      const pct = 100*(r.cells/baseline-1);
      delta.textContent = (pct > 0 ? "+" : "") + pct.toFixed(2) + "%";
      row.insertCell().textContent = r.merged_at.slice(0,10);
      row.insertCell().append(link("PR #" + r.pr, repo + "/pull/" + r.pr), " · ",
        link("CI", repo + "/actions/runs/" + r.ci_run), " · ",
        link("RTL", repo + "/blob/" + r.merge_sha + "/" + r.path));
      fragment.append(row);
    });
    $("records").replaceChildren(fragment);
    $("best").textContent = records.length ? fmt(records[0].cells) : "—";
    $("reduction").textContent = records.length ? (100*(1-records[0].cells/baseline)).toFixed(2)+"%" : "—";
    $("entries").textContent = fmt(records.length);
    $("contributors").textContent = fmt(new Set(records.map(r => r.author.toLowerCase())).size);
  }
  async function load(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(url, {cache:"no-store", credentials:"omit", signal:controller.signal});
      if (!response.ok) throw Error("unavailable");
      return validate(await response.json());
    } finally { clearTimeout(timer); }
  }
  (async () => {
    try {
      render(await load(source));
      $("status").textContent = "Current main-branch verified records loaded. Ranking updates after successful post-merge reconciliation.";
    } catch (_) {
      try {
        render(await load("leaderboard.json"));
        $("status").textContent = "Showing deployed snapshot; live repository refresh failed. Open GitHub for the latest verified records.";
      } catch (_) {
        $("status").textContent = "Showing initial snapshot; refresh unavailable. Open GitHub for the latest verified records.";
      }
    }
  })();
})();
