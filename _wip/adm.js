      if (a === 'ad_at') return out_({ ok: 1, rows: atAll_(), emps: emps_().filter(e => e.a).map(e => ({ n: e.n, d: e.d })) });
      if (a === 'ad_at_save') {
        const lock = LockService.getScriptLock(); lock.waitLock(20000);
        try {
          const M = {}, nw = now_(); atAll_().forEach(r => { M[r.m + '|' + r.n] = r; });
          (q.rows || []).slice(0, 6000).forEach(x => {
            const m = String(x.m || ''), n = String(x.n || '').replace(/\s+/g, ' ').trim().slice(0, 80); if (!/^\d{4}-\d{2}$/.test(m) || !n) return;
            const k = m + '|' + n; if (x.del) { delete M[k]; return; }
            const v = []; for (let i = 0; i < 8; i++) v.push(Math.max(0, Math.min(31, Math.round(+((x.v || [])[i]) || 0))));
            M[k] = { m, n, v, w: Math.max(0, Math.min(31, Math.round(+x.w || 0))), t: nw };
          });
          const L = Object.values(M).sort((p, r) => p.m < r.m ? -1 : p.m > r.m ? 1 : p.n.localeCompare(r.n));
          writeRows_(sh_(AN, AH), L.map(r => ["'" + r.m, r.n].concat(r.v, [r.w, r.t])), 12);
          return out_({ ok: 1, rows: atAll_() });
        } finally { lock.releaseLock(); }
      }
