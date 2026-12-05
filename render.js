(function () {
  var C = window.QRATA;
  if (!C) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function $(id) { return document.getElementById(id); }
  function mailto(subject) {
    return 'mailto:' + C.ctas.advisor.email + '?subject=' + encodeURIComponent(subject || C.ctas.advisor.subject);
  }
  function href(id) {
    var c = C.ctas[id];
    if (!c) return '#';
    if (id === 'advisor') return mailto(c.subject);
    return c.href;
  }
  function bar(p25, p75, med, ax) {
    return {
      l: (100 * p25 / ax).toFixed(1) + '%',
      w: (100 * (p75 - p25) / ax).toFixed(1) + '%',
      m: (100 * med / ax).toFixed(1) + '%'
    };
  }
  function fmtL(n) { return (Math.round(n * 10) / 10) + ''; }
  function wordRe(k) {
    return new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)', 'i');
  }
  function matchRow(title, map) {
    var fams = C.intel.families || [];
    for (var i = 0; i < fams.length; i++) {
      for (var j = 0; j < fams[i].keywords.length; j++) {
        if (wordRe(fams[i].keywords[j]).test(title)) return fams[i].row;
      }
    }
    return null;
  }
  function heroCopy() {
    var key = C.heroVariant;
    var m = /[?&]hero=([A-Za-z0-9_-]+)/.exec(location.search);
    if (m && C.heroVariants[m[1]]) key = m[1];
    return C.heroVariants[key] || C.heroVariants.B || C.heroVariants.A;
  }


  function renderFan() {
    var el = $('hero-fan');
    var V = C.teamView;
    if (!el || !V) return;
    var rows = (V.rows || []).slice(0, 3).map(function (r) {
      return '<div class="fan-row"><b>' + esc(r.role) + '</b><span>' + esc(r.how) + '</span></div>';
    }).join('');
    el.innerHTML = '<div class="fan-card"><div class="ftop"><b>' + esc(V.title) + '</b><span>' + esc(V.badge) + '</span></div>' + rows + '</div>';
  }

  function renderHeader() {
    var hc = heroCopy();
    var h1 = document.querySelector('.hero h1');
    var sub = document.querySelector('.hero .sub');
    if (h1) h1.innerHTML = hc.headlineHtml || esc(hc.headline);
    if (sub) sub.innerHTML = esc(hc.sub).replace(/\. /g, '.<br class="br-m"> ');
    document.title = 'Qrata. ' + hc.headline;
    document.body.classList.toggle('no-signup', C.showSignup === false);
    [['hdr-intel', 'intel'], ['hdr-start', 'start'], ['way-advisor', 'advisor'], ['close-advisor', 'advisor']].forEach(function (pair) {
      var a = $(pair[0]);
      if (!a) return;
      a.setAttribute('href', href(pair[1]));
      if (a.getAttribute('data-keep-label') === 'true') return;
      a.textContent = C.ctas[pair[1]].label;
    });
    var oc = $('close-cta');
    if (oc && C.close && C.close.cta) {
      var cc = C.ctas[C.close.cta] || C.ctas.intel;
      oc.textContent = cc.label;
      oc.setAttribute('href', href(C.close.cta));
    }
    var ct = $('close-title');
    if (ct) ct.textContent = C.close.title;
  }

  function locOptions() {
    return C.intel.locations.map(function (l) {
      return '<option value="' + esc(l.id) + '">' + esc(l.name) + '</option>';
    }).join('');
  }

  function payTeaser(title, region) {
    var T = C.intel.thanks;
    var map = C.payMaps[C.intel.payMap];
    if (region !== 'india' || !map) {
      return '<p style="margin-top:14px"><b>' + esc(T.usLead) + '</b></p><p class="pnote">' + esc(T.usSub) + '</p>';
    }
    var rowName = matchRow(title, map);
    var ax = map.axisMax || 100;
    var hit = (map.rows || []).filter(function (r) { return r.name === rowName; })[0];
    var lead = '<p class="pnote" style="margin-top:14px">' + esc(T.indiaLead) + '</p>';
    if (hit) {
      var b = bar(hit.p25, hit.p75, hit.median, ax);
      return lead + '<div class="paybox">' +
        '<div class="pvh"><b>' + esc(map.title) + '</b><span>As of ' + esc(map.asOf) + '</span></div>' +
        '<div class="cap">' + esc(hit.name) + '</div>' +
        '<div class="big">₹' + esc(fmtL(hit.median)) + 'L</div>' +
        '<div class="cap">Median CTC. Middle half ₹' + esc(fmtL(hit.p25)) + ' to ' + esc(fmtL(hit.p75)) + 'L, on ' + hit.n + ' offers.</div>' +
        '<div class="rng"><i style="left:' + b.l + ';width:' + b.w + '"></i><b style="left:' + b.m + '"></b></div>' +
        '<div class="pnote">' + esc(T.rangeNote) + (hit.n < 20 ? ' ' + esc(T.smallNote) : '') + ' Offers placed since ' + esc(map.since || '') + '.</div>' +
      '</div>';
    }
    var all = (map.rows || []).map(function (r) {
      var b2 = bar(r.p25, r.p75, r.median, ax);
      return '<div class="mr"><div>' + esc(r.name) + '<small>' + r.n + ' offers</small></div>' +
        '<div class="tr"><i style="left:' + b2.l + ';width:' + b2.w + '"></i><b style="left:' + b2.m + '"></b></div>' +
        '<div>₹' + esc(fmtL(r.median)) + 'L</div></div>';
    }).join('');
    return lead + '<div class="paybox"><div class="pvh"><b>' + esc(map.title) + '</b><span>As of ' + esc(map.asOf) + '</span></div>' +
      all + '<div class="pnote">' + esc(T.noMatch) + '</div></div>';
  }

  function bindForm(form, thanks, errEl, buildPayload, doneHtml) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = buildPayload(form);
      if (payload.error) { errEl.textContent = payload.error; return; }
      errEl.textContent = '';
      function show() {
        thanks.innerHTML = doneHtml(payload);
        thanks.classList.add('on');
        form.hidden = true;
        var prom = form.parentElement && form.parentElement.querySelector('.promise');
        if (prom && form.id === 'iform') prom.hidden = true;
        var again = thanks.querySelector('.again');
        if (again) again.addEventListener('click', function () {
          form.reset();
          form.hidden = false;
          thanks.classList.remove('on');
          thanks.innerHTML = '';
          var prom = form.parentElement && form.parentElement.querySelector('.promise');
          if (prom) prom.hidden = false;
        });
      }
      if (C.intel.endpoint) {
        fetch(C.intel.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload.data)
        }).then(function (r) {
          if (!r.ok) throw new Error('bad');
          show();
        }).catch(function () {
          errEl.textContent = 'We could not send that. Please email ' + C.ctas.advisor.email + '.';
        });
      } else {
        show();
      }
    });
  }

  function renderPlanner() {
    var I = C.intel;
    var form = $('iform');
    var promise = $('ipromise');
    if (promise) promise.textContent = I.promise;
    if (!form) return;
    form.innerHTML =
      '<label class="f"><span>' + esc(I.briefLabel) + '</span>' +
        '<textarea name="brief" rows="1" placeholder="' + esc(I.briefPlaceholder) + '"></textarea></label>' +
      '<label class="f"><span>' + esc(I.locationLabel) + '</span>' +
        '<select name="location">' + locOptions() + '</select></label>' +
      '<label class="f"><span>' + esc(I.emailLabel) + '</span>' +
        '<input name="email" type="email" placeholder="' + esc(I.emailPlaceholder) + '"></label>' +
      '<button class="btn lg" type="submit">' + esc(I.button) + '</button>';

    bindForm(form, $('ithanks'), $('ierr'), function (f) {
      var brief = String(f.brief.value || '').trim();
      var email = String(f.email.value || '').trim();
      var loc = I.locations.filter(function (l) { return l.id === f.location.value; })[0] || I.locations[0];
      if (!brief) return { error: 'Please describe the team or roles you want to build.' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please add a valid work email.' };
      return { data: {
        source: I.source, mode: 'plan', brief: brief, location: loc.name,
        region: loc.region, email: email, submittedAt: new Date().toISOString()
      }, brief: brief, loc: loc };
    }, function (p) {
      var T = I.thanks;
      var title = p.brief.split(/\n/)[0].slice(0, 72);
      return '<div><h3>' + esc(T.title) + '</h3><p>' + esc(T.line) + '</p>' +
        '<div class="pnote" style="margin-top:10px">' + esc(title) + ' · ' + esc(p.loc.name) + '</div>' +
        '<button type="button" class="again">' + esc(T.again) + '</button></div>' +
        '<div>' + payTeaser(title, p.loc.region) + '</div>';
    });
  }

  function renderTeamView() {
    var root = $('team-stage');
    var V = C.teamView;
    if (!root || !V) return;
    var cols = (V.columns || []).map(function (c, i) {
      return '<th' + (i === 0 ? ' style="padding-left:20px"' : '') + '>' + esc(c) + '</th>';
    }).join('') + '<th>Health</th>';
    var rows = (V.rows || []).map(function (r) {
      var hl = r.health
        ? '<span class="hl"><i></i>' + esc(r.health) + '</span>'
        : '<span class="hl empty"></span>';
      return '<tr><td>' + esc(r.role) + '</td><td>' + esc(r.where) + '</td>' +
        '<td class="how">' + esc(r.how) + '</td><td class="st"><span class="pill">' + esc(r.status) + '</span></td>' +
        '<td>' + hl + '</td></tr>';
    }).join('');
    var cards = (V.rows || []).map(function (r) {
      var hl = r.health
        ? '<span class="hl"><i></i>' + esc(r.health) + '</span>'
        : '';
      var meta = [r.where, r.how].filter(Boolean).map(esc).join(' · ');
      var pill = r.status ? '<span class="pill">' + esc(r.status) + '</span>' : '';
      return '<div class="card"><div class="top"><b>' + esc(r.role) + '</b>' + hl + '</div>' +
        '<div class="meta">' + meta + (pill ? ' ' + pill : '') + '</div></div>';
    }).join('');
    root.innerHTML = '<div class="win"><div class="wtop"><b>' + esc(V.title) + '</b><span>' + esc(V.badge) + '</span></div>' +
      '<table class="roster"><thead><tr>' + cols + '</tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="cards">' + cards + '</div>' +
      '<div class="wcap">' + esc(V.caption) + '</div></div>';
  }

  function renderWays() {
    var root = $('use');
    if (!root) return;
    root.innerHTML = (C.useCases || []).map(function (u) {
      return '<div class="way">' +
        '<h3>' + esc(u.name) + '</h3>' +
        '<div class="line">' + esc(u.line) + '</div>' +
        (u.pay ? '<div class="pay">' + esc(u.pay) + '</div>' : '') +
      '</div>';
    }).join('');
  }

  function renderSteps() {
    var t = $('how-title');
    var list = $('steps');
    if (t) t.textContent = C.steps.title;
    if (list) {
      list.innerHTML = (C.steps.items || []).map(function (s) {
        return '<div><div class="n">' + esc(s.n) + '</div><h4>' + esc(s.title) + '</h4></div>';
      }).join('');
    }
    var tools = $('tools-line');
    if (tools) tools.textContent = C.toolsLine || '';
  }

  function renderProof() {
    var t = $('nums-title');
    var asof = $('nums-asof');
    var list = $('nums');
    var headline = Object.keys(C.stats).map(function (k) { return C.stats[k]; }).filter(function (s) { return s.headline; });
    var dates = [];
    headline.forEach(function (s) { if (s.asOf && dates.indexOf(s.asOf) < 0) dates.push(s.asOf); });
    if (t) t.textContent = C.numbersTitle;
    if (asof) asof.textContent = dates.length ? 'As of ' + dates.join('; ') : '';
    if (list) {
      list.innerHTML = headline.map(function (s) {
        return '<div><b>' + esc(s.value) + '</b><span>' + esc(s.label) + '</span></div>';
      }).join('');
    }
    var names = $('names-row');
    if (names) {
      names.innerHTML = (C.names.items || []).map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('');
    }
    var qs = $('quotes');
    if (qs) {
      qs.innerHTML = (C.quotes || []).map(function (q, i) {
        return '<div' + (i === 0 ? ' class="first"' : '') + '><blockquote>“' + esc(q.text) + '”</blockquote>' +
          '<cite><b>' + esc(q.name) + '</b>, ' + esc(q.role) + '</cite></div>';
      }).join('');
    }
  }

  function renderStuck() {
    var root = $('stuck');
    var S = C.intel.stuck;
    if (!root || !S) return;
    root.innerHTML =
      '<div><h2>' + esc(S.title) + '</h2><p class="promise">' + esc(S.promise) + '</p></div>' +
      '<div><form class="sgrid" id="sform" novalidate>' +
        '<label class="f"><span>' + esc(S.jdLabel) + '</span>' +
          '<textarea name="jd" rows="1" placeholder="' + esc(S.jdPlaceholder) + '"></textarea></label>' +
        '<label class="f"><span>' + esc(C.intel.locationLabel) + '</span>' +
          '<select name="location">' + locOptions() + '</select></label>' +
        '<label class="f"><span>' + esc(C.intel.emailLabel) + '</span>' +
          '<input name="email" type="email" placeholder="' + esc(C.intel.emailPlaceholder) + '"></label>' +
        '<button class="btn" type="submit">' + esc(S.button) + '</button>' +
      '</form><div class="ierr" id="serr" role="alert"></div>' +
      '<div class="thanks-mini" id="sthanks"></div></div>';

    bindForm($('sform'), $('sthanks'), $('serr'), function (f) {
      var jd = String(f.jd.value || '').trim();
      var email = String(f.email.value || '').trim();
      var loc = C.intel.locations.filter(function (l) { return l.id === f.location.value; })[0] || C.intel.locations[0];
      if (!jd) return { error: 'Please paste the role or job description.' };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: 'Please add a valid work email.' };
      return { data: {
        source: C.intel.source, mode: 'stuck', jd: jd, location: loc.name,
        region: loc.region, email: email, submittedAt: new Date().toISOString()
      }, jd: jd, loc: loc };
    }, function (p) {
      var title = p.jd.split(/\n/)[0].slice(0, 72);
      return '<p><b>' + esc(S.thanksTitle) + '</b> ' + esc(S.thanksLine) + '</p>' +
        '<div class="pnote" style="margin-top:8px">' + esc(title) + ' · ' + esc(p.loc.name) + '</div>' +
        payTeaser(title, p.loc.region) +
        '<button type="button" class="again">' + esc(C.intel.thanks.again) + '</button>';
    });
  }

  function renderFooter() {
    var fl = $('footer-links');
    if (!fl) return;
    var more = (C.footer.links || []).map(function (l) {
      return '<a href="' + esc(l.href) + '">' + esc(l.label) + '</a>';
    }).join('');
    fl.innerHTML = more + '<span>' + esc(C.footer.places) + ' · © ' + esc(C.footer.year) + '</span>';
  }

  /* Optional coming card, if enabled later. */
  if (C.platform && C.platform.cards && C.platform.cards.some(function (c) { return c.enabled !== false && c.visual === 'coming'; })) {
    var how = $('how');
    if (how) {
      var el = document.createElement('p');
      el.className = 'tools';
      el.style.marginTop = '48px';
      el.textContent = C.platform.cards.filter(function (c) { return c.enabled !== false; })[0].title;
      how.appendChild(el);
    }
  }

  renderFan();
  renderHeader();
  renderPlanner();
  renderTeamView();
  renderWays();
  renderSteps();
  renderProof();
  renderStuck();
  renderFooter();
})();
