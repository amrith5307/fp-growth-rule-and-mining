/* =============================
   FP-Growth – script.js
   ============================= */

/* ── Navigation ── */

/**
 * Switches to a different page section.
 * @param {string} id  - The ID of the page div to show
 * @param {HTMLElement} btn - The nav button that was clicked
 */
function go(id, btn) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Deactivate all nav buttons
  document.querySelectorAll('.nbtn').forEach(b => b.classList.remove('active'));
  // Show the selected page
  document.getElementById(id).classList.add('active');
  // Highlight the clicked button
  if (btn) btn.classList.add('active');
  // Scroll to top smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Downloads the entire page as an HTML file.
 */
function dl() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([document.documentElement.outerHTML], { type: 'text/html' }));
  a.download = 'fp_growth_amrithram_s.html';
  a.click();
}

/** Opens the Help modal */
function openHelp() {
  document.getElementById('help-modal').classList.add('open');
}

/** Closes the Help modal */
function closeHelp() {
  document.getElementById('help-modal').classList.remove('open');
}

// Close modal when clicking outside it
document.getElementById('help-modal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeHelp();
});


/* ── Static FP-Tree (Learn section) ── */

/**
 * Draws the hardcoded example FP-Tree as an inline SVG
 * into the #static-tree element on the Learn page.
 */
function drawStaticTree() {
  document.getElementById('static-tree').innerHTML = `
  <svg viewBox="0 0 680 290" style="max-height:290px;width:100%" xmlns="http://www.w3.org/2000/svg">
    <!-- Edges -->
    <line x1="340" y1="44"  x2="200" y2="112" stroke="#30363d" stroke-width="1.5"/>
    <line x1="340" y1="44"  x2="540" y2="112" stroke="#30363d" stroke-width="1.5"/>
    <line x1="200" y1="136" x2="140" y2="196" stroke="#30363d" stroke-width="1.5"/>
    <line x1="200" y1="136" x2="270" y2="196" stroke="#30363d" stroke-width="1.5"/>
    <line x1="140" y1="220" x2="140" y2="260" stroke="#30363d" stroke-width="1.5"/>
    <line x1="270" y1="220" x2="270" y2="260" stroke="#30363d" stroke-width="1.5"/>
    <line x1="540" y1="136" x2="540" y2="196" stroke="#30363d" stroke-width="1.5"/>

    <!-- root -->
    <circle cx="340" cy="30" r="22" fill="#1c2333" stroke="#7d8590" stroke-width="1.5"/>
    <text x="340" y="34" text-anchor="middle" fill="#7d8590" font-size="10" font-family="Poppins,sans-serif" font-weight="600">root</text>

    <!-- Milk:4 -->
    <circle cx="200" cy="124" r="22" fill="rgba(88,166,255,0.12)" stroke="#58a6ff" stroke-width="2"/>
    <text x="200" y="120" text-anchor="middle" fill="#58a6ff" font-size="9" font-family="Poppins" font-weight="700">Milk</text>
    <text x="200" y="132" text-anchor="middle" fill="#e6edf3" font-size="9" font-family="Space Mono,monospace">:4</text>

    <!-- Bread:3 -->
    <circle cx="140" cy="208" r="22" fill="rgba(188,140,255,0.12)" stroke="#bc8cff" stroke-width="2"/>
    <text x="140" y="204" text-anchor="middle" fill="#bc8cff" font-size="9" font-family="Poppins" font-weight="700">Bread</text>
    <text x="140" y="216" text-anchor="middle" fill="#e6edf3" font-size="9" font-family="Space Mono,monospace">:3</text>

    <!-- Butter:1 -->
    <circle cx="270" cy="208" r="22" fill="rgba(227,179,65,0.12)" stroke="#e3b341" stroke-width="2"/>
    <text x="270" y="204" text-anchor="middle" fill="#e3b341" font-size="9" font-family="Poppins" font-weight="700">Butter</text>
    <text x="270" y="216" text-anchor="middle" fill="#e6edf3" font-size="9" font-family="Space Mono,monospace">:1</text>

    <!-- Butter:2 under Bread -->
    <circle cx="140" cy="264" r="18" fill="rgba(227,179,65,0.1)" stroke="#e3b341" stroke-width="1.5"/>
    <text x="140" y="260" text-anchor="middle" fill="#e3b341" font-size="8" font-family="Poppins" font-weight="700">Butter</text>
    <text x="140" y="271" text-anchor="middle" fill="#e6edf3" font-size="8" font-family="Space Mono,monospace">:2</text>

    <!-- Eggs under Butter(Milk) -->
    <circle cx="270" cy="264" r="18" fill="rgba(63,185,80,0.1)" stroke="#3fb950" stroke-width="1.5"/>
    <text x="270" y="260" text-anchor="middle" fill="#3fb950" font-size="8" font-family="Poppins" font-weight="700">Eggs</text>
    <text x="270" y="271" text-anchor="middle" fill="#e6edf3" font-size="8" font-family="Space Mono,monospace">:1</text>

    <!-- Bread standalone -->
    <circle cx="540" cy="124" r="22" fill="rgba(188,140,255,0.12)" stroke="#bc8cff" stroke-width="2"/>
    <text x="540" y="120" text-anchor="middle" fill="#bc8cff" font-size="9" font-family="Poppins" font-weight="700">Bread</text>
    <text x="540" y="132" text-anchor="middle" fill="#e6edf3" font-size="9" font-family="Space Mono,monospace">:1</text>

    <!-- Eggs under Bread standalone -->
    <circle cx="540" cy="208" r="18" fill="rgba(63,185,80,0.1)" stroke="#3fb950" stroke-width="1.5"/>
    <text x="540" y="204" text-anchor="middle" fill="#3fb950" font-size="8" font-family="Poppins" font-weight="700">Eggs</text>
    <text x="540" y="215" text-anchor="middle" fill="#e6edf3" font-size="8" font-family="Space Mono,monospace">:1</text>

    <!-- Legend -->
    <text x="20" y="285" fill="#7d8590" font-size="9" font-family="Poppins">node label : count</text>
  </svg>`;
}

// Draw static tree immediately on page load
drawStaticTree();


/* ── Simulation ── */

// Global state for step-by-step walkthrough
let steps = [];
let si = 0;  // current step index

/**
 * Reads and parses the transaction textarea.
 * Each line becomes one transaction (array of item strings).
 * @returns {string[][]} Array of transactions
 */
function parseTxns() {
  return document.getElementById('txn').value
    .trim()
    .split('\n')
    .filter(l => l.trim())
    .map(l => l.split(',').map(i => i.trim()).filter(Boolean));
}

/**
 * Main simulation function.
 * Reads inputs, computes frequent items, builds FP-Tree,
 * generates walkthrough steps, draws the tree, and mines rules.
 */
function runSim() {
  const txns = parseTxns();
  const n = txns.length;
  const ms = parseFloat(document.getElementById('msup').value);   // min support ratio
  const mc = parseFloat(document.getElementById('mconf').value);  // min confidence ratio
  const minC = Math.ceil(ms * n);                                  // min support count

  // --- Step 1: Count item frequencies ---
  const counts = {};
  txns.forEach(t => t.forEach(item => counts[item] = (counts[item] || 0) + 1));

  // Keep only frequent items, sorted by count descending
  const freqItems = Object.entries(counts)
    .filter(([, c]) => c >= minC)
    .sort((a, b) => b[1] - a[1]);

  const freqSet = new Set(freqItems.map(([i]) => i));

  // Assign ordering index for each frequent item
  const order = {};
  freqItems.forEach(([i,], x) => order[i] = x);

  // --- Step 2: Filter & sort each transaction ---
  const sorted = txns
    .map(t => t.filter(i => freqSet.has(i)).sort((a, b) => order[a] - order[b]))
    .filter(t => t.length);

  // --- Render frequent item frequency table ---
  let fh = '<div class="tbl-wrap"><table><tr><th>Item</th><th>Count</th><th>Support</th></tr>';
  freqItems.forEach(([i, c]) => {
    fh += `<tr><td>${i}</td><td>${c}</td><td>${(c / n * 100).toFixed(0)}%</td></tr>`;
  });
  fh += '</table></div>';
  if (!freqItems.length) fh = '<div class="empty">No frequent items. Try lowering min support.</div>';
  document.getElementById('freq-out').innerHTML = fh;

  // --- Build step-by-step explanations ---
  steps = [
    {
      t: 'Step 1 – Scan DB & Count Frequencies',
      b: `Total transactions: ${n}\nMin support threshold: ${ms} × ${n} = ${minC} transactions\n\nFrequent items found:\n` +
         (freqItems.map(([i, c]) => `  • ${i.padEnd(10)} count=${c}  (${(c / n * 100).toFixed(0)}%)`).join('\n') || '  None – try lowering min support')
    },
    {
      t: 'Step 2 – Filter & Sort Transactions',
      b: `Remove infrequent items, sort remaining by global frequency (high→low).\n\n` +
         (sorted.map((t, i) => `  T${i + 1}: ${t.join(' → ')}`).join('\n') || '  No valid transactions after filtering.')
    },
    {
      t: 'Step 3 – Build FP-Tree',
      b: `Inserting sorted transactions into the FP-Tree.\nTransactions sharing prefixes → share nodes (compression).\n\nHeader Table:\n` +
         freqItems.map(([i, c]) => `  ${i.padEnd(10)} total count = ${c}`).join('\n')
    },
    {
      t: 'Step 4 – Find Conditional Pattern Bases',
      b: `Process items from least frequent to most frequent.\nFor each item, collect all prefix paths in the FP-Tree.\n\nThese paths (with their counts) = Conditional Pattern Base.\nOnly keep items in the base with count ≥ ${minC}.`
    },
    {
      t: 'Step 5 – Mine Recursively',
      b: `For each conditional pattern base:\n  → Build a smaller conditional FP-Tree\n  → If single path: generate all subsets as frequent itemsets\n  → Else: recursively run FP-Growth on it\n\nEach itemset generated includes the current item as suffix.\nRepeat until no more patterns can be found.`
    },
    {
      t: 'Step 6 – Generate Association Rules',
      b: `For each frequent itemset with 2+ items:\n  → Try all non-empty subsets as antecedent (X)\n  → Rule: X → (itemset − X)\n  → Confidence = support(itemset) / support(X)\n  → Keep if confidence ≥ ${mc}\n  → Lift = confidence / support(Y)\n\n  Lift > 1 → genuine positive association ✓\n  Lift < 1 → buying X actually reduces chance of Y`
    }
  ];

  si = 0;
  renderStep();

  // --- Build FP-Tree and draw it ---
  const tree = buildTree(sorted);
  drawSimTree(tree, freqItems);

  // --- Mine frequent itemsets and generate rules ---
  const itemsets = mineItemsets(sorted, freqItems, minC, n);
  const rules = makeRules(itemsets, sorted, n, mc);
  renderRules(rules);
}

/** Renders the current step in the walkthrough box */
function renderStep() {
  if (!steps.length) return;
  const s = steps[si];
  document.getElementById('walk-title').style.display = 'block';
  document.getElementById('walk-title').textContent = s.t;
  document.getElementById('walk-body').textContent = s.b;
  document.getElementById('prog').textContent = `${si + 1} / ${steps.length}`;
}

/** Go to previous step */
function prevS() {
  if (si > 0) { si--; renderStep(); }
}

/** Go to next step */
function nextS() {
  if (si < steps.length - 1) { si++; renderStep(); }
}


/* ── FP-Tree Building ── */

/**
 * Builds a simple FP-Tree object from sorted transactions.
 * @param {string[][]} sorted - Filtered and sorted transactions
 * @returns {Object} Root node of the tree
 */
function buildTree(sorted) {
  const root = { item: 'root', count: 0, children: {} };
  sorted.forEach(t => {
    let n = root;
    t.forEach(item => {
      if (!n.children[item]) n.children[item] = { item, count: 0, children: {} };
      n.children[item].count++;
      n = n.children[item];
    });
  });
  return root;
}

/**
 * Counts the number of leaf nodes under a given tree node.
 * Used to proportionally distribute horizontal space when drawing.
 * @param {Object} n - Tree node
 * @returns {number} Leaf count
 */
function countLeaves(n) {
  const ch = Object.values(n.children);
  return ch.length ? ch.reduce((s, c) => s + countLeaves(c), 0) : 1;
}

/**
 * Draws the dynamically-built FP-Tree as an SVG into #tree-out.
 * @param {Object} tree - Root node of the FP-Tree
 * @param {Array} freqItems - Frequent items with their counts
 */
function drawSimTree(tree, freqItems) {
  const cols = ['#58a6ff', '#bc8cff', '#e3b341', '#3fb950', '#f78166', '#79c0ff'];
  const cm = {};
  freqItems.forEach(([i,], x) => cm[i] = cols[x % cols.length]);

  const W = 700;
  const nodes = [], edges = [];

  /**
   * Recursively lays out nodes by distributing horizontal space.
   */
  function lay(n, d, mn, mx) {
    const x = (mn + mx) / 2;
    const y = 40 + d * 80;
    nodes.push({ item: n.item, count: n.count, x, y, col: cm[n.item] || '#7d8590' });
    const ch = Object.values(n.children);
    if (!ch.length) return { x, y };
    const tot = ch.reduce((s, c) => s + countLeaves(c), 0);
    let cur = mn;
    ch.forEach(c => {
      const sh = (countLeaves(c) / tot) * (mx - mn);
      const cn = lay(c, d + 1, cur, cur + sh);
      edges.push({ x1: x, y1: y, x2: cn.x, y2: cn.y });
      cur += sh;
    });
    return { x, y };
  }

  lay(tree, 0, 40, W - 40);

  const maxY = Math.max(...nodes.map(n => n.y)) + 60;
  let svg = `<svg viewBox="0 0 ${W} ${maxY}" style="width:100%;max-height:380px" xmlns="http://www.w3.org/2000/svg">`;

  // Draw edges first (so they appear behind nodes)
  edges.forEach(e => {
    svg += `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="#30363d" stroke-width="1.5"/>`;
  });

  // Draw nodes
  nodes.forEach(n => {
    svg += `<circle cx="${n.x}" cy="${n.y}" r="22" fill="${n.col}18" stroke="${n.col}" stroke-width="2"/>`;
    svg += `<text x="${n.x}" y="${n.y - 5}" text-anchor="middle" fill="${n.col}" font-size="9" font-family="Poppins,sans-serif" font-weight="700">${n.item}</text>`;
    if (n.item !== 'root') {
      svg += `<text x="${n.x}" y="${n.y + 8}" text-anchor="middle" fill="#e6edf3" font-size="9" font-family="Space Mono,monospace">:${n.count}</text>`;
    }
  });

  svg += '</svg>';
  document.getElementById('tree-out').innerHTML = svg;
}


/* ── Frequent Itemset Mining ── */

/**
 * Mines frequent 1-, 2-, and 3-itemsets from the transactions.
 * Returns an object mapping itemset-key → count.
 * @param {string[][]} sorted - Filtered transactions
 * @param {Array} freqItems  - Frequent items list
 * @param {number} minC      - Minimum count threshold
 * @param {number} n         - Total number of transactions
 * @returns {Object} Map of itemset keys to counts
 */
function mineItemsets(sorted, freqItems, minC, n) {
  const res = {};

  // 1-itemsets
  freqItems.forEach(([i, c]) => res[i] = c);

  // 2-itemsets
  for (let i = 0; i < freqItems.length; i++) {
    for (let j = i + 1; j < freqItems.length; j++) {
      const [a] = freqItems[i], [b] = freqItems[j];
      const c = sorted.filter(t => t.includes(a) && t.includes(b)).length;
      if (c >= minC) res[[a, b].sort().join('|')] = c;
    }
  }

  // 3-itemsets
  for (let i = 0; i < freqItems.length; i++) {
    for (let j = i + 1; j < freqItems.length; j++) {
      for (let k = j + 1; k < freqItems.length; k++) {
        const [a] = freqItems[i], [b] = freqItems[j], [c2] = freqItems[k];
        const c = sorted.filter(t => t.includes(a) && t.includes(b) && t.includes(c2)).length;
        if (c >= minC) res[[a, b, c2].sort().join('|')] = c;
      }
    }
  }

  return res;
}


/* ── Association Rule Generation ── */

/**
 * Generates association rules from frequent itemsets.
 * @param {Object} itemsets - Frequent itemsets map
 * @param {string[][]} txns - All transactions
 * @param {number} n        - Total transaction count
 * @param {number} mc       - Minimum confidence threshold
 * @returns {Array} Sorted array of rule objects {ant, con, sup, conf, lift}
 */
function makeRules(itemsets, txns, n, mc) {
  const rules = [];
  Object.keys(itemsets)
    .filter(k => k.includes('|'))
    .forEach(key => {
      const items = key.split('|');
      items.forEach((item, i) => {
        const ant = items.filter((_, j) => j !== i);
        const antKey = ant.sort().join('|');
        const supAll = itemsets[key] / n;
        const antCnt = itemsets[antKey] || txns.filter(t => ant.every(a => t.includes(a))).length;
        const conf = supAll / (antCnt / n);
        if (conf >= mc) {
          const supCon = itemsets[item] / n;
          rules.push({ ant: ant.join(', '), con: item, sup: supAll, conf, lift: conf / supCon });
        }
      });
    });
  return rules.sort((a, b) => b.conf - a.conf);
}

/**
 * Renders the generated association rules into #rules-out.
 * @param {Array} rules - Array of rule objects
 */
function renderRules(rules) {
  if (!rules.length) {
    document.getElementById('rules-out').innerHTML =
      '<div class="empty">No rules found. Try lowering min_confidence or min_support.</div>';
    return;
  }
  let h = `<div style="font-size:0.72rem;color:var(--muted);margin-bottom:0.7rem;font-family:'Space Mono',monospace">${rules.length} rule(s) generated</div>`;
  rules.forEach(r => {
    const lc = r.lift > 1 ? 'var(--green)' : 'var(--yellow)';
    h += `<div class="rule">
      <div class="rule-txt">{${r.ant}} → {${r.con}}</div>
      <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
        <span class="mbadge ms">sup ${(r.sup * 100).toFixed(1)}%</span>
        <span class="mbadge mc">conf ${(r.conf * 100).toFixed(1)}%</span>
        <span class="mbadge ml" style="color:${lc}">lift ${r.lift.toFixed(2)}</span>
      </div>
    </div>`;
  });
  document.getElementById('rules-out').innerHTML = h;
}
