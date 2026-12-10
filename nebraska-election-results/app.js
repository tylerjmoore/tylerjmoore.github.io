(function () {
  "use strict";

  const RAW_CSV = `name,avg_pct_gop_presidential,avg_pct_gop_senate,percent_ricketts,gop_shift_senate
Sarpy,54.971061180200216,57.851310645323586,44.90127436659447,-12.950036278729115
Dodge,64.73500104463214,65.49275842205567,54.213048855905996,-11.279709566149677
Colfax,71.067326384466,71.51599646022534,60.33229491173417,-11.183701548491172
Box Butte,75.97826280445618,73.62008141347947,62.60094681147312,-11.019134602006346
Douglas,43.995867715950524,47.09750137424798,36.56325801097919,-10.534243363268793
Dawson,71.44965543842315,71.29575955917848,60.9936268829664,-10.302132676212075
Dawes,71.26417626371666,70.49510990698063,60.323101777059776,-10.172008129920854
Wayne,72.35941882469295,72.86889163622675,62.84251731406203,-10.02637432216472
Perkins,84.87303004734055,83.40877908416489,73.66609294320138,-9.742686140963514
Dakota,59.75754737924473,59.66702273694597,49.929591631462486,-9.73743110548348
Nemaha,69.57495157350475,70.13556568972244,60.42044218919899,-9.715123500523454
Johnson,67.33568863781115,66.7416852495521,57.14285714285714,-9.598828106694967
Otoe,67.15811180007067,67.43446964182031,58.106856084002466,-9.327613557817848
Scotts Bluff,71.33904245828899,69.8403421153397,60.53285359376338,-9.307488521576317
Cass,66.29624189995137,66.30297852266573,57.16456978806046,-9.138408734605264
Washington,69.20739173606223,70.4734718523674,61.67992561215001,-8.793546240217388
Burt,69.11433548644476,69.8165980510481,61.343133979285,-8.473464071763104
Lancaster,45.516337254010644,46.49866517500449,38.0779632489317,-8.420701926072788
Hall,66.49876440763612,65.46808372229785,57.267457907811206,-8.200625814486642
Saline,62.384310769612306,60.10856772879158,52.010605391073796,-8.097962337717782
Platte,77.27194285657927,77.06640872401304,69.02552204176334,-8.040886682249706
Saunders,71.04674837364549,70.4967461324732,62.589194699286445,-7.907551433186761
Jefferson,70.20917678373345,69.72796111738013,61.86685962373372,-7.861101493646416
Kimball,81.75800241750088,79.90536093039145,72.20496894409938,-7.700391986292075
Buffalo,70.19909572435282,69.67305003830765,62.03511323498857,-7.637936803319079
York,74.24775613759037,73.95289173874475,66.39481000926783,-7.558081729476925
Pawnee,75.5618364942257,72.30668794894368,64.80836236933798,-7.498325579605691
Madison,75.56783994638543,74.9522775740234,67.66960679251504,-7.282670781508358
Gage,66.35396475316766,64.64965408566646,57.383917141859655,-7.2657369438068
Merrick,79.46186071921574,78.53204235683211,71.40017040613462,-7.131871950697487
Richardson,73.9558914549652,71.48473490220718,64.44296197464978,-7.041772927557403
Garden,83.41200627537837,81.72231127766098,74.69204927211646,-7.030262005544515
Chase,87.35031277523431,85.68962108694461,78.65972674040339,-7.0298943465412265
Adams,69.15760244654226,67.43380285865884,60.44951966648541,-6.984283192173429
Thurston,50.84794341052085,53.20176725743704,46.21848739495798,-6.983279862479058
Keith,80.82324572089941,78.61317561175461,71.8184514980718,-6.794724113682818
Cuming,78.20603335414641,79.86293510992331,73.09782608695652,-6.765109022966797
Fillmore,74.63834862114523,73.56360062333489,66.86291000841042,-6.7006906149244685
Dundy,87.81293257591697,85.01711949650401,78.33089311859443,-6.686226377909577
Stanton,80.48008751668449,78.92029767369868,72.25150602409639,-6.668791649602298
Cheyenne,79.5801783961006,77.17635105664961,70.54834905660378,-6.628002000045825
Hitchcock,86.03211357488243,82.14646748751551,75.53688141923436,-6.609586068281146
Sheridan,84.78451917284818,80.88874230609576,74.3142144638404,-6.574527842255364
Lincoln,76.07944362645583,73.27538881897274,66.78728760226558,-6.4881012167071646
Kearney,77.68003546035492,76.97933372392477,70.56798623063683,-6.411347493287934
Cedar,82.33322454255038,81.47557616696425,75.2492968550243,-6.2262793119399475
Hamilton,77.41838879704208,76.65440480845686,70.43938348286174,-6.215021325595117
Morrill,82.51781854289318,78.63997318768907,72.48023715415019,-6.159736033538877
Seward,70.51702582139994,70.09842790475768,64.03240802231373,-6.066019882443953
Gosper,79.68022807080202,81.03668539073662,74.972191323693,-6.064494067043626
Butler,78.26450379330684,76.1133329354611,70.1534170153417,-5.9599159201194
Red Willow,82.85458971588697,79.82448255934919,73.92529950669486,-5.899183052654337
Furnas,83.22625560953854,80.81000595017096,74.92462311557789,-5.885382834593074
Nance,78.5048387414685,75.2028931100837,69.35123042505593,-5.851662685027776
Valley,81.06074612667098,78.93388795042114,73.08546059933407,-5.848427351087068
Thayer,77.67623379811043,76.83077258192114,71.05850826261724,-5.7722643193039005
Phelps,82.72220164388892,80.49341068179857,74.73767051416579,-5.75574016763278
Brown,86.8892521791822,83.78983019777243,78.11764705882352,-5.67218313894891
Nuckolls,80.00258135581859,78.49143629981982,72.9020979020979,-5.589338397721917
Knox,79.09540754547417,77.77143228183289,72.32551872810564,-5.445913553727252
Sioux,86.43822240726422,84.40221006332077,79,-5.402210063320766
Boone,81.1938092955145,78.94162512958603,73.5688185140073,-5.372806615578725
Greeley,80.57226614255558,78.0476809465492,72.77227722772277,-5.275403718826439
Clay,79.8179806288806,76.82231427005509,71.56348373557188,-5.258830534483209
Wheeler,85.13186732078876,82.75025988166479,77.49360613810742,-5.256653743557365
Polk,79.68630580262294,78.1042861214029,72.86384976525821,-5.240436356144684
Loup,82.70139387558795,82.19261142482266,76.99115044247787,-5.201460982344784
Dixon,75.67414370738959,74.62307569522781,69.69563299514778,-4.927442700080036
Thomas,88.12394102095016,84.00781034429897,79.62382445141067,-4.383985892888305
Custer,84.362528942975,82.16592389998966,77.79783393501805,-4.368089964971617
Rock,87.89094252692621,86.34951692984801,82.0979020979021,-4.251614831945915
Pierce,85.94543076563419,83.62006352414627,79.57405614714425,-4.046007377002027
Harlan,82.86665979575942,80.03500563461593,76.03129445234708,-4.0037111822688445
Webster,80.16962658693053,77.64538649414861,73.73887240356083,-3.906514090587777
Frontier,84.8077133499567,82.06160751849332,78.3229259589652,-3.7386815595281178
Hooker,85.5388765380926,82.29920870938224,78.57142857142857,-3.7277801379536726
Deuel,83.19583953939868,80.74299785801742,77.02182284980744,-3.7211750082099826
Boyd,86.5517369038677,83.86969932715142,80.15783540022548,-3.7118639269259432
Sherman,76.76867982272465,72.86784555701024,69.26010678871091,-3.6077387682993276
Garfield,86.09760789388478,84.41469663601606,80.8252427184466,-3.5894539175694575
Arthur,91.29719287800002,86.72865877778908,83.6283185840708,-3.1003401937182815
Franklin,82.61607455790529,80.59773135588291,77.57774140752865,-3.019989948354265
Antelope,85.72536086296842,82.16901332294663,79.37956204379562,-2.7894512791510095
Logan,90.42620061552668,87.89210187367475,85.62691131498471,-2.265190558690037
Cherry,86.14015569994042,80.85555868542049,78.6181520850368,-2.237406600383693
Howard,78.68758846719146,75.36863467512293,73.16538882803944,-2.203245847083494
Grant,93.26750179481061,90.95832205166293,88.7719298245614,-2.1863922271015355
Holt,85.75297487142174,79.34605925220882,77.22301474084641,-2.1230445113624086
Hayes,93.17984386108337,90.01406691377039,88.7434554973822,-1.270611416388192
Banner,88.70486608693386,85.0015113568207,83.7579617834395,-1.2435495733812019
McPherson,91.54024182785834,88.55342869946436,87.82608695652175,-0.7273417429426132
Keya Paha,90.06214153550461,86.62227324130133,86.41686182669788,-0.20541141460344647
Blaine,87.0035867075753,81.21322392519131,81.35593220338984,0.14270827819852627`;

  function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/);
    const rows = [];
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split(",");
      if (parts.length !== 5) continue;
      const name = parts[0].trim();
      const avg_pct_gop_presidential = Number(parts[1]);
      const avg_pct_gop_senate = Number(parts[2]);
      const percent_ricketts = Number(parts[3]);
      const gop_shift_senate = Number(parts[4]);
      const gop_gap_presidential = percent_ricketts - avg_pct_gop_presidential;
      rows.push({
        name,
        avg_pct_gop_presidential,
        avg_pct_gop_senate,
        percent_ricketts,
        gop_shift_senate,
        gop_gap_presidential,
      });
    }
    return rows;
  }

  const allCounties = parseCsv(RAW_CSV);

  // Precompute rank by gop_shift_senate ascending (1 = largest negative shift)
  const shiftRanked = [...allCounties].sort((a, b) => a.gop_shift_senate - b.gop_shift_senate);
  const rankByName = new Map();
  shiftRanked.forEach((row, idx) => {
    rankByName.set(row.name, idx + 1);
  });

  const maxAbsShift = Math.max(...allCounties.map((c) => Math.abs(c.gop_shift_senate)));

  const state = {
    query: "",
    filter: "all",
    sortKey: "gop_shift_senate",
    sortDir: "asc",
    selectedCounty: null,
  };

  const els = {
    searchInput: document.getElementById("county-search"),
    clearBtn: document.getElementById("clear-search"),
    filterChips: Array.from(document.querySelectorAll(".filter-chip")),
    sortButtons: Array.from(document.querySelectorAll(".sort-btn")),
    tableBody: document.getElementById("table-body"),
    tableStatus: document.getElementById("table-status"),
    emptyState: document.getElementById("empty-state"),
    emptyQuery: document.getElementById("empty-query"),
    resetFilters: document.getElementById("reset-filters"),
    spotlight: document.getElementById("spotlight"),
    statCount: document.getElementById("stat-count"),
    statCountNote: document.getElementById("stat-count-note"),
    statMean: document.getElementById("stat-mean"),
    statMin: document.getElementById("stat-min"),
    statMinCounty: document.getElementById("stat-min-county"),
    statMax: document.getElementById("stat-max"),
    statMaxCounty: document.getElementById("stat-max-county"),
  };

  function formatPct(val) {
    return val.toFixed(2) + "%";
  }

  function formatPts(val) {
    const sign = val > 0 ? "+" : "";
    return sign + val.toFixed(2) + " pts";
  }

  function matchesFilter(row, filter) {
    if (filter === "deep-neg") return row.gop_shift_senate <= -10;
    if (filter === "mid-neg") return row.gop_shift_senate > -10 && row.gop_shift_senate <= -5;
    if (filter === "mild") return row.gop_shift_senate > -5;
    return true;
  }

  function getFilteredAndSorted() {
    const q = state.query.trim().toLowerCase();
    const filtered = allCounties.filter((row) => {
      if (q && !row.name.toLowerCase().includes(q)) return false;
      return matchesFilter(row, state.filter);
    });

    filtered.sort((a, b) => {
      const av = a[state.sortKey];
      const bv = b[state.sortKey];
      let cmp = 0;
      if (typeof av === "string") {
        cmp = av.localeCompare(bv);
      } else {
        cmp = av - bv;
      }
      return state.sortDir === "asc" ? cmp : -cmp;
    });

    return filtered;
  }

  function renderSummary(rows) {
    els.statCount.textContent = rows.length + " / " + allCounties.length;
    if (rows.length === allCounties.length) {
      els.statCountNote.textContent = "All Nebraska counties";
    } else if (rows.length === 1) {
      els.statCountNote.textContent = rows[0].name + " County";
    } else {
      els.statCountNote.textContent = "Filtered view";
    }

    if (rows.length === 0) {
      els.statMean.textContent = "—";
      els.statMin.textContent = "—";
      els.statMinCounty.textContent = "No matching counties";
      els.statMax.textContent = "—";
      els.statMaxCounty.textContent = "No matching counties";
      return;
    }

    const sumShift = rows.reduce((acc, r) => acc + r.gop_shift_senate, 0);
    const meanShift = sumShift / rows.length;
    els.statMean.textContent = formatPts(meanShift);
    els.statMean.className = "stat-value " + (meanShift >= 0 ? "is-pos" : "is-neg");

    let minRow = rows[0];
    let maxRow = rows[0];
    for (const r of rows) {
      if (r.gop_shift_senate < minRow.gop_shift_senate) minRow = r;
      if (r.gop_shift_senate > maxRow.gop_shift_senate) maxRow = r;
    }

    els.statMin.textContent = formatPts(minRow.gop_shift_senate);
    els.statMin.className = "stat-value " + (minRow.gop_shift_senate >= 0 ? "is-pos" : "is-neg");
    els.statMinCounty.textContent = minRow.name + " County";

    els.statMax.textContent = formatPts(maxRow.gop_shift_senate);
    els.statMax.className = "stat-value " + (maxRow.gop_shift_senate >= 0 ? "is-pos" : "is-neg");
    els.statMaxCounty.textContent = maxRow.name + " County";
  }

  function buildBarRow(label, value, modifier) {
    const row = document.createElement("div");
    row.className = "bar-row";

    const lbl = document.createElement("span");
    lbl.className = "bar-label";
    lbl.textContent = label;

    const track = document.createElement("div");
    track.className = "bar-track";

    const fill = document.createElement("div");
    fill.className = "bar-fill bar-fill--" + modifier;
    fill.style.width = Math.max(0, Math.min(100, value)).toFixed(2) + "%";
    track.appendChild(fill);

    const valEl = document.createElement("span");
    valEl.className = "bar-val";
    valEl.textContent = formatPct(value);

    row.appendChild(lbl);
    row.appendChild(track);
    row.appendChild(valEl);
    return row;
  }

  function buildGapBox(label, value) {
    const box = document.createElement("div");
    box.className = "gap-box";

    const lbl = document.createElement("span");
    lbl.className = "gap-box-label";
    lbl.textContent = label;

    const val = document.createElement("strong");
    val.className = "gap-box-val " + (value >= 0 ? "is-pos" : "is-neg");
    val.textContent = formatPts(value);

    box.appendChild(lbl);
    box.appendChild(val);
    return box;
  }

  function renderSpotlight(rows) {
    let target = null;
    let isAutoSingleMatch = false;

    if (state.selectedCounty) {
      target = allCounties.find((c) => c.name === state.selectedCounty) || null;
    } else if (rows.length === 1) {
      target = rows[0];
      isAutoSingleMatch = true;
    }

    if (!target) {
      els.spotlight.hidden = true;
      els.spotlight.replaceChildren();
      return;
    }

    const rank = rankByName.get(target.name);
    const header = document.createElement("div");
    header.className = "spotlight-header";

    const titleWrap = document.createElement("div");
    titleWrap.className = "spotlight-title-wrap";
    const h2 = document.createElement("h2");
    h2.textContent = target.name + " County";
    const rankP = document.createElement("p");
    rankP.className = "spotlight-rank";
    rankP.textContent =
      "Rank #" + rank + " of " + allCounties.length + " by largest negative Senate shift";
    titleWrap.appendChild(h2);
    titleWrap.appendChild(rankP);
    header.appendChild(titleWrap);

    if (!isAutoSingleMatch) {
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "spotlight-close";
      closeBtn.textContent = "Close";
      closeBtn.addEventListener("click", () => {
        state.selectedCounty = null;
        render();
      });
      header.appendChild(closeBtn);
    }

    const grid = document.createElement("div");
    grid.className = "spotlight-grid";

    const bars = document.createElement("div");
    bars.className = "bar-list";
    bars.appendChild(buildBarRow("Pete Ricketts", target.percent_ricketts, "ricketts"));
    bars.appendChild(buildBarRow("Avg. GOP Senate", target.avg_pct_gop_senate, "senate"));
    bars.appendChild(buildBarRow("Avg. GOP Pres.", target.avg_pct_gop_presidential, "pres"));

    const gaps = document.createElement("div");
    gaps.className = "gap-cards";
    gaps.appendChild(buildGapBox("Senate Shift (gop_shift_senate)", target.gop_shift_senate));
    gaps.appendChild(buildGapBox("Gap vs. Avg. GOP Pres.", target.gop_gap_presidential));

    grid.appendChild(bars);
    grid.appendChild(gaps);

    els.spotlight.replaceChildren(header, grid);
    els.spotlight.hidden = false;
  }

  function renderSortHeaders() {
    for (const btn of els.sortButtons) {
      const th = btn.closest("th");
      if (!th) continue;
      if (btn.dataset.sort === state.sortKey) {
        th.setAttribute("aria-sort", state.sortDir === "asc" ? "ascending" : "descending");
      } else {
        th.setAttribute("aria-sort", "none");
      }
    }
  }

  function renderTable(rows) {
    const fragment = document.createDocumentFragment();

    for (const row of rows) {
      const tr = document.createElement("tr");
      if (state.selectedCounty === row.name) {
        tr.classList.add("is-selected");
      }
      tr.tabIndex = 0;
      tr.setAttribute("aria-label", row.name + " County row");

      const handleSelect = () => {
        state.selectedCounty = state.selectedCounty === row.name ? null : row.name;
        render();
      };

      tr.addEventListener("click", handleSelect);
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleSelect();
        }
      });

      const tdCounty = document.createElement("td");
      tdCounty.className = "county-cell sticky-col";
      tdCounty.textContent = row.name;

      const tdRicketts = document.createElement("td");
      tdRicketts.className = "num-col";
      tdRicketts.textContent = formatPct(row.percent_ricketts);
      tdRicketts.title = row.percent_ricketts + "%";

      const tdSenate = document.createElement("td");
      tdSenate.className = "num-col";
      tdSenate.textContent = formatPct(row.avg_pct_gop_senate);
      tdSenate.title = row.avg_pct_gop_senate + "%";

      const tdPres = document.createElement("td");
      tdPres.className = "num-col";
      tdPres.textContent = formatPct(row.avg_pct_gop_presidential);
      tdPres.title = row.avg_pct_gop_presidential + "%";

      const tdShift = document.createElement("td");
      tdShift.className = "num-col";
      tdShift.title = row.gop_shift_senate + " pts";

      const shiftWrap = document.createElement("div");
      shiftWrap.className = "shift-cell-wrap";

      const meter = document.createElement("div");
      meter.className = "shift-meter" + (row.gop_shift_senate >= 0 ? " is-positive" : "");
      const meterFill = document.createElement("div");
      meterFill.className =
        "shift-meter-fill " + (row.gop_shift_senate >= 0 ? "is-pos" : "is-neg");
      const widthPct = Math.max(3, (Math.abs(row.gop_shift_senate) / maxAbsShift) * 100);
      meterFill.style.width = widthPct.toFixed(1) + "%";
      meter.appendChild(meterFill);

      const shiftPill = document.createElement("span");
      shiftPill.className = "shift-pill " + (row.gop_shift_senate >= 0 ? "is-pos" : "is-neg");
      shiftPill.textContent = formatPts(row.gop_shift_senate);

      shiftWrap.appendChild(meter);
      shiftWrap.appendChild(shiftPill);
      tdShift.appendChild(shiftWrap);

      const tdPresGap = document.createElement("td");
      tdPresGap.className = "num-col " + (row.gop_gap_presidential >= 0 ? "is-pos" : "is-neg");
      tdPresGap.textContent = formatPts(row.gop_gap_presidential);
      tdPresGap.title = row.gop_gap_presidential + " pts";

      tr.appendChild(tdCounty);
      tr.appendChild(tdRicketts);
      tr.appendChild(tdSenate);
      tr.appendChild(tdPres);
      tr.appendChild(tdShift);
      tr.appendChild(tdPresGap);
      fragment.appendChild(tr);
    }

    els.tableBody.replaceChildren(fragment);

    if (rows.length === 0) {
      els.emptyState.hidden = false;
      els.emptyQuery.textContent = state.query.trim() || "active filter";
      els.tableStatus.textContent = "Showing 0 of " + allCounties.length + " counties.";
    } else {
      els.emptyState.hidden = true;
      els.tableStatus.textContent =
        "Showing " +
        rows.length +
        " of " +
        allCounties.length +
        " counties. Click any column header to sort, or click a row for county details.";
    }
  }

  function render() {
    const rows = getFilteredAndSorted();
    els.clearBtn.hidden = state.query.length === 0;
    renderSortHeaders();
    renderSummary(rows);
    renderSpotlight(rows);
    renderTable(rows);
  }

  // Event listeners
  els.searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    state.selectedCounty = null;
    render();
  });

  els.clearBtn.addEventListener("click", () => {
    state.query = "";
    state.selectedCounty = null;
    els.searchInput.value = "";
    els.searchInput.focus();
    render();
  });

  els.resetFilters.addEventListener("click", () => {
    state.query = "";
    state.filter = "all";
    state.selectedCounty = null;
    els.searchInput.value = "";
    for (const chip of els.filterChips) {
      chip.classList.toggle("is-active", chip.dataset.filter === "all");
    }
    render();
  });

  for (const chip of els.filterChips) {
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter || "all";
      for (const c of els.filterChips) {
        c.classList.toggle("is-active", c === chip);
      }
      render();
    });
  }

  for (const btn of els.sortButtons) {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (!key) return;
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = key === "name" || key === "gop_shift_senate" ? "asc" : "desc";
      }
      render();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      document.activeElement !== els.searchInput &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey
    ) {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === "Escape" && document.activeElement === els.searchInput && state.query) {
      state.query = "";
      els.searchInput.value = "";
      render();
    }
  });

  render();
})();
