document.addEventListener('DOMContentLoaded', () => {
  const fmtCurrency = (n) =>
    '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // 1. Position Size & Risk Calculator
  const posForm = document.getElementById('posCalcForm');
  if (posForm) {
    const balEl = document.getElementById('psBalance');
    const riskEl = document.getElementById('psRiskPct');
    const entryEl = document.getElementById('psEntry');
    const stopEl = document.getElementById('psStop');

    const saved = JSON.parse(localStorage.getItem('tmt_preset') || 'null');
    if (saved) {
      if (saved.balance) balEl.value = saved.balance;
      if (saved.risk) riskEl.value = saved.risk;
    }

    const calcPosition = () => {
      const bal = parseFloat(balEl.value) || 0;
      const riskPct = parseFloat(riskEl.value) || 0;
      const entry = parseFloat(entryEl.value) || 0;
      const stop = parseFloat(stopEl.value) || 0;

      const dollarRisk = bal * (riskPct / 100);
      const stopDist = Math.abs(entry - stop);
      const units = stopDist > 0 ? dollarRisk / stopDist : 0;
      const posValue = units * entry;
      const allocation = bal > 0 ? (posValue / bal) * 100 : 0;
      const stopPct = entry > 0 ? (stopDist / entry) * 100 : 0;

      document.getElementById('resUnits').textContent = `${units.toFixed(2)} units`;
      document.getElementById('resDollarRisk').textContent = fmtCurrency(dollarRisk);
      document.getElementById('resStopDist').textContent = `${fmtCurrency(stopDist)} (${stopPct.toFixed(2)}%)`;
      document.getElementById('resPosValue').textContent = fmtCurrency(posValue);
      document.getElementById('resAllocation').textContent = `${allocation.toFixed(1)}%`;
    };

    posForm.addEventListener('input', calcPosition);
    calcPosition();

    document.getElementById('savePresetBtn')?.addEventListener('click', () => {
      localStorage.setItem(
        'tmt_preset',
        JSON.stringify({
          balance: balEl.value,
          risk: riskEl.value
        })
      );
      const status = document.getElementById('presetStatus');
      if (status) {
        status.textContent = 'Saved!';
        setTimeout(() => (status.textContent = ''), 2000);
      }
    });

    document.getElementById('copyUnitsBtn')?.addEventListener('click', (e) => {
      const text = document.getElementById('resUnits').textContent.replace(' units', '');
      navigator.clipboard.writeText(text);
      e.target.textContent = 'Copied!';
      setTimeout(() => (e.target.textContent = 'Copy Size'), 1500);
    });
  }

  // 2. Risk-to-Reward & Expectancy Calculator
  const rrForm = document.getElementById('rrCalcForm');
  if (rrForm) {
    const calcRR = () => {
      const entry = parseFloat(document.getElementById('rrEntry').value) || 0;
      const stop = parseFloat(document.getElementById('rrStop').value) || 0;
      const target = parseFloat(document.getElementById('rrTarget').value) || 0;
      const winRate = (parseFloat(document.getElementById('rrWinRate').value) || 0) / 100;

      const risk = Math.abs(entry - stop);
      const reward = Math.abs(target - entry);
      const ratio = risk > 0 ? reward / risk : 0;
      const breakeven = ratio > 0 ? (1 / (1 + ratio)) * 100 : 0;
      const expectancy = winRate * ratio - (1 - winRate) * 1;

      document.getElementById('resRRRatio').textContent = `1 : ${ratio.toFixed(2)}`;
      document.getElementById('resBreakeven').textContent = `${breakeven.toFixed(1)}%`;
      document.getElementById('resExpectancy').textContent = `${expectancy >= 0 ? '+' : ''}${expectancy.toFixed(2)} R / trade`;
      document.getElementById('resRiskUnit').textContent = fmtCurrency(risk);
      document.getElementById('resRewardUnit').textContent = fmtCurrency(reward);

      // Live Visual Stop-Loss vs. Entry vs. Take-Profit Price Bar
      const lossZone = document.getElementById('rrLossZone');
      if (lossZone) {
        const totalSpan = risk + reward;
        const lossPct = totalSpan > 0 ? Math.min(Math.max((risk / totalSpan) * 100, 12), 88) : 50;
        const gainPct = 100 - lossPct;
        const isShort = stop > entry && target < entry;

        lossZone.style.width = `${lossPct}%`;
        document.getElementById('rrGainZone').style.width = `${gainPct}%`;
        document.getElementById('rrEntryPin').style.left = `${lossPct}%`;
        document.getElementById('rrGainPctLabel').textContent = `+${ratio.toFixed(2)}R`;

        const dirBadge = document.getElementById('rrDirectionBadge');
        dirBadge.textContent = isShort ? 'SHORT SETUP' : 'LONG SETUP';
        dirBadge.className = `rr-dir-pill ${isShort ? 'short' : 'long'}`;

        document.getElementById('rrTotalSpanText').textContent = `Total Span: ${fmtCurrency(totalSpan)}`;
        document.getElementById('visStopPrice').textContent = fmtCurrency(stop);
        document.getElementById('visEntryPrice').textContent = fmtCurrency(entry);
        document.getElementById('visTargetPrice').textContent = fmtCurrency(target);
      }
    };

    rrForm.addEventListener('input', calcRR);
    calcRR();
  }

  // 3. Drawdown & Recovery Calculator
  const ddForm = document.getElementById('ddCalcForm');
  if (ddForm) {
    const calcDD = () => {
      const start = parseFloat(document.getElementById('ddStart').value) || 0;
      const lossPct = Math.min(parseFloat(document.getElementById('ddLossPct').value) || 0, 99.9);

      const dollarLoss = start * (lossPct / 100);
      const remaining = start - dollarLoss;
      const recoveryPct = lossPct < 100 ? (lossPct / (100 - lossPct)) * 100 : 0;

      document.getElementById('resRecoveryPct').textContent = `+${recoveryPct.toFixed(2)}%`;
      document.getElementById('resRemaining').textContent = fmtCurrency(remaining);
      document.getElementById('resDollarLoss').textContent = fmtCurrency(dollarLoss);
    };

    ddForm.addEventListener('input', calcDD);
    calcDD();
  }

  // 4. Forex Pip Value & Lot Size Calculator
  const pipForm = document.getElementById('pipCalcForm');
  if (pipForm) {
    const typeEl = document.getElementById('pipPairType');
    const lotEl = document.getElementById('pipLotSize');
    const rateEl = document.getElementById('pipRate');
    const pipsEl = document.getElementById('pipCount');

    const calcPip = () => {
      const type = typeEl.value;
      const lots = parseFloat(lotEl.value) || 0;
      const rate = parseFloat(rateEl.value) || 1;
      const pips = parseFloat(pipsEl.value) || 0;

      const unitMultiplier = type === 'gold' ? 100 : 100000;
      const totalUnits = lots * unitMultiplier;

      let pipPerStdLot = 10;
      if (type === 'usd_base') {
        pipPerStdLot = 10 / rate;
      } else if (type === 'jpy_quote') {
        pipPerStdLot = 1000 / rate;
      } else if (type === 'gold') {
        pipPerStdLot = 1;
      }

      const pipVal = pipPerStdLot * lots;
      const totalVal = pipVal * pips;

      document.getElementById('resPipVal').textContent = fmtCurrency(pipVal);
      document.getElementById('resPipUnits').textContent = totalUnits.toLocaleString('en-US');
      document.getElementById('resPipTotal').textContent = fmtCurrency(totalVal);
      document.getElementById('resStdLot').textContent = `${fmtCurrency(pipPerStdLot)} / pip`;
      document.getElementById('resMicroLot').textContent = `${fmtCurrency(pipPerStdLot * 0.01)} / pip`;
    };

    typeEl.addEventListener('change', () => {
      if (typeEl.value === 'jpy_quote') rateEl.value = '150.00';
      else if (typeEl.value === 'usd_base') rateEl.value = '1.3500';
      else if (typeEl.value === 'gold') rateEl.value = '2650.00';
      else rateEl.value = '1.0850';
      calcPip();
    });

    pipForm.addEventListener('input', calcPip);
    calcPip();
  }

  // 5. Trading Compound Growth Calculator
  const compForm = document.getElementById('compCalcForm');
  if (compForm) {
    const calcCompound = () => {
      const start = parseFloat(document.getElementById('cgStart').value) || 0;
      const rate = (parseFloat(document.getElementById('cgRate').value) || 0) / 100;
      const periods = Math.min(Math.max(parseInt(document.getElementById('cgPeriods').value) || 1, 1), 120);
      const deposit = parseFloat(document.getElementById('cgContribution').value) || 0;

      let balance = start;
      let totalPrincipal = start;
      let lastGain = 0;
      let rowsHtml = '';
      const points = [{ period: 0, equity: start, principal: start }];

      for (let i = 1; i <= periods; i++) {
        const beginBal = balance;
        const gain = beginBal * rate;
        balance = beginBal + gain + deposit;
        totalPrincipal += deposit;
        lastGain = gain;
        points.push({ period: i, equity: balance, principal: totalPrincipal });

        rowsHtml += `<tr>
          <td>${i}</td>
          <td>${fmtCurrency(beginBal)}</td>
          <td>${fmtCurrency(gain)}</td>
          <td>${fmtCurrency(deposit)}</td>
          <td><strong>${fmtCurrency(balance)}</strong></td>
        </tr>`;
      }

      const netProfit = balance - totalPrincipal;
      const totalPct = totalPrincipal > 0 ? (netProfit / totalPrincipal) * 100 : 0;

      document.getElementById('resCgEnd').textContent = fmtCurrency(balance);
      document.getElementById('resCgProfit').textContent = fmtCurrency(netProfit);
      document.getElementById('resCgTotalPct').textContent = `${totalPct >= 0 ? '+' : ''}${totalPct.toFixed(2)}%`;
      document.getElementById('resCgPrincipal').textContent = fmtCurrency(totalPrincipal);
      document.getElementById('resCgLastGain').textContent = fmtCurrency(lastGain);
      document.getElementById('cgTableBody').innerHTML = rowsHtml;

      // Interactive Equity Growth Canvas Chart
      const cgCanvas = document.getElementById('compoundGrowthCanvas');
      if (cgCanvas) {
        const ctx = cgCanvas.getContext('2d');
        const w = cgCanvas.width;
        const h = cgCanvas.height;
        const padL = 68;
        const padR = 24;
        const padT = 24;
        const padB = 34;
        const maxVal = Math.max(...points.map((pt) => pt.equity), 1) * 1.06;
        const minVal = Math.min(start * 0.95, 0);

        const getX = (idx) => padL + (idx / periods) * (w - padL - padR);
        const getY = (val) => h - padB - ((val - minVal) / (maxVal - minVal || 1)) * (h - padT - padB);

        ctx.clearRect(0, 0, w, h);

        ctx.font = '12px ui-monospace, SF Mono, monospace';
        ctx.fillStyle = '#9a9aa2';
        ctx.strokeStyle = 'rgba(255,255,255,0.07)';
        for (let g = 0; g <= 4; g++) {
          const val = minVal + ((maxVal - minVal) * g) / 4;
          const y = getY(val);
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(w - padR, y);
          ctx.stroke();
          ctx.fillText('$' + Math.round(val).toLocaleString('en-US'), 8, y + 4);
        }

        // Principal line (Dashed Blue)
        ctx.beginPath();
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        points.forEach((pt, idx) => {
          const x = getX(idx);
          const y = getY(pt.principal);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Equity area fill + glowing emerald curve
        const areaGrad = ctx.createLinearGradient(0, padT, 0, h - padB);
        areaGrad.addColorStop(0, 'rgba(48, 209, 88, 0.28)');
        areaGrad.addColorStop(1, 'rgba(48, 209, 88, 0.0)');

        ctx.beginPath();
        points.forEach((pt, idx) => {
          const x = getX(idx);
          const y = getY(pt.equity);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.lineTo(getX(periods), h - padB);
        ctx.lineTo(getX(0), h - padB);
        ctx.closePath();
        ctx.fillStyle = areaGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.strokeStyle = '#30d158';
        ctx.lineWidth = 3;
        points.forEach((pt, idx) => {
          const x = getX(idx);
          const y = getY(pt.equity);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Interactive Hover Tooltip
        const tooltip = document.getElementById('cgChartTooltip');
        cgCanvas.onmousemove = (e) => {
          const rect = cgCanvas.getBoundingClientRect();
          const scaleX = w / rect.width;
          const mouseX = (e.clientX - rect.left) * scaleX;
          const ratio = Math.min(Math.max((mouseX - padL) / (w - padL - padR), 0), 1);
          const idx = Math.round(ratio * periods);
          const pt = points[idx];
          if (!pt || !tooltip) return;

          tooltip.style.display = 'block';
          tooltip.style.left = `${Math.min(e.offsetX + 14, rect.width - 190)}px`;
          tooltip.style.top = `${Math.max(e.offsetY - 58, 8)}px`;
          tooltip.innerHTML = `<strong>Period ${pt.period}</strong><br/>Equity: <span style="color:#30d158;">${fmtCurrency(pt.equity)}</span><br/>Principal: <span style="color:#3b82f6;">${fmtCurrency(pt.principal)}</span>`;
        };
        cgCanvas.onmouseleave = () => {
          if (tooltip) tooltip.style.display = 'none';
        };
      }
    };

    compForm.addEventListener('input', calcCompound);
    calcCompound();
  }

  // 6. Floor Pivot Point Calculator
  const pivotForm = document.getElementById('pivotCalcForm');
  if (pivotForm) {
    const calcPivot = () => {
      const h = parseFloat(document.getElementById('pvHigh').value) || 0;
      const l = parseFloat(document.getElementById('pvLow').value) || 0;
      const c = parseFloat(document.getElementById('pvClose').value) || 0;

      const p = (h + l + c) / 3;
      const r1 = 2 * p - l;
      const s1 = 2 * p - h;
      const r2 = p + (h - l);
      const s2 = p - (h - l);

      document.getElementById('resPivotP').textContent = fmtCurrency(p);
      document.getElementById('resPivotR1').textContent = fmtCurrency(r1);
      document.getElementById('resPivotS1').textContent = fmtCurrency(s1);
      document.getElementById('resPivotR2').textContent = fmtCurrency(r2);
      document.getElementById('resPivotS2').textContent = fmtCurrency(s2);
    };

    pivotForm.addEventListener('input', calcPivot);
    calcPivot();
  }

  // 7. Homepage Scroll Reveal Animations
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // 8. Live Global Market Sessions Clock (UTC)
  const utcDisplay = document.getElementById('utcClockDisplay');
  const sessionPills = document.querySelectorAll('.session-pill');
  if (utcDisplay && sessionPills.length) {
    const updateMarketClock = () => {
      const now = new Date();
      const h = now.getUTCHours();
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      const day = now.getUTCDay();
      const isWeekend = day === 6 || (day === 5 && h >= 22) || (day === 0 && h < 22);

      utcDisplay.textContent = `${String(h).padStart(2, '0')}:${m}:${s} UTC`;

      sessionPills.forEach((pill) => {
        const openH = parseInt(pill.dataset.open, 10);
        const closeH = parseInt(pill.dataset.close, 10);
        const isOpen =
          !isWeekend &&
          (openH < closeH ? h >= openH && h < closeH : h >= openH || h < closeH);

        pill.classList.toggle('is-open', isOpen);
        const statusEl = pill.querySelector('.s-status');
        if (statusEl) statusEl.textContent = isOpen ? 'OPEN' : 'CLOSED';
      });
    };
    updateMarketClock();
    setInterval(updateMarketClock, 1000);
  }

  // 9. Hero Live Animated Equity Stream Canvas
  const heroCanvas = document.getElementById('heroEquityCanvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let phase = 0;

    const drawHeroWave = () => {
      const w = heroCanvas.width;
      const h = heroCanvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let y = 30; y < h; y += 44) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const offsets = [
        { amp: 14, freq: 0.022, speed: 0.7, alpha: 0.16, drift: 0.22 },
        { amp: 18, freq: 0.018, speed: 1.1, alpha: 0.22, drift: 0.36 },
        { amp: 11, freq: 0.027, speed: 0.9, alpha: 0.14, drift: 0.12 }
      ];

      offsets.forEach((cfg) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(59, 130, 246, ${cfg.alpha})`;
        ctx.lineWidth = 1.5;
        for (let x = 0; x <= w; x += 6) {
          const y =
            h * 0.78 -
            x * cfg.drift -
            Math.sin(x * cfg.freq + phase * cfg.speed) * cfg.amp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      grad.addColorStop(0, '#3b82f6');
      grad.addColorStop(1, '#10b981');

      ctx.beginPath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3;
      let lastX = 0;
      let lastY = 0;

      for (let x = 0; x <= w; x += 4) {
        const y =
          h * 0.8 -
          x * 0.31 -
          Math.sin(x * 0.02 + phase) * 14 -
          Math.cos(x * 0.045 - phase * 0.6) * 6;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        lastX = x;
        lastY = y;
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(lastX - 4, lastY, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#30d158';
      ctx.fill();

      phase += 0.035;
      requestAnimationFrame(drawHeroWave);
    };

    drawHeroWave();
  }

  // 10. Interactive Monte Carlo Equity Curve Simulator
  const mcCanvas = document.getElementById('monteCarloCanvas');
  if (mcCanvas) {
    const ctx = mcCanvas.getContext('2d');
    const winSlider = document.getElementById('mcWinRate');
    const rrSlider = document.getElementById('mcRR');
    const riskSlider = document.getElementById('mcRisk');
    const rerunBtn = document.getElementById('rerunMonteCarloBtn');

    const runMonteCarlo = () => {
      const winRate = parseFloat(winSlider.value) / 100;
      const rr = parseFloat(rrSlider.value);
      const riskPct = parseFloat(riskSlider.value) / 100;

      document.getElementById('mcWinRateVal').textContent = `${Math.round(winRate * 100)}%`;
      document.getElementById('mcRRVal').textContent = `1 : ${rr.toFixed(1)}`;
      document.getElementById('mcRiskVal').textContent = `${(riskPct * 100).toFixed(1)}%`;

      const expectancy = winRate * rr - (1 - winRate) * 1;
      const breakeven = (1 / (1 + rr)) * 100;
      const expEl = document.getElementById('mcExpectancy');
      expEl.textContent = `${expectancy >= 0 ? '+' : ''}${expectancy.toFixed(2)} R`;
      expEl.style.color = expectancy >= 0 ? '#30d158' : '#ef4444';
      document.getElementById('mcBreakeven').textContent = `${breakeven.toFixed(1)}%`;

      const numPaths = 28;
      const numTrades = 50;
      const startEq = 10000;
      const paths = [];
      let minVal = startEq * 0.85;
      let maxVal = startEq * 1.25;

      for (let p = 0; p < numPaths; p++) {
        let eq = startEq;
        const series = [eq];
        for (let t = 0; t < numTrades; t++) {
          const isWin = Math.random() < winRate;
          eq += isWin ? eq * riskPct * rr : -eq * riskPct;
          series.push(eq);
          if (eq < minVal) minVal = eq;
          if (eq > maxVal) maxVal = eq;
        }
        paths.push(series);
      }

      const w = mcCanvas.width;
      const h = mcCanvas.height;
      const pad = 26;
      ctx.clearRect(0, 0, w, h);

      const mapY = (val) =>
        h - pad - ((val - minVal) / (maxVal - minVal || 1)) * (h - pad * 2);
      const baseY = mapY(startEq);

      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(pad, baseY);
      ctx.lineTo(w - pad, baseY);
      ctx.stroke();
      ctx.setLineDash([]);

      paths.forEach((series) => {
        const endedHigher = series[series.length - 1] >= startEq;
        ctx.beginPath();
        ctx.strokeStyle = endedHigher
          ? 'rgba(48, 209, 88, 0.28)'
          : 'rgba(239, 68, 68, 0.28)';
        ctx.lineWidth = 1.4;

        series.forEach((val, idx) => {
          const x = pad + (idx / numTrades) * (w - pad * 2);
          const y = mapY(val);
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      });

      const medianSeries = [];
      for (let t = 0; t <= numTrades; t++) {
        const vals = paths.map((p) => p[t]).sort((a, b) => a - b);
        medianSeries.push(vals[Math.floor(numPaths / 2)]);
      }

      ctx.beginPath();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.8;
      medianSeries.forEach((val, idx) => {
        const x = pad + (idx / numTrades) * (w - pad * 2);
        const y = mapY(val);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      const finals = paths.map((p) => p[numTrades]).sort((a, b) => a - b);
      document.getElementById('mcMedianEnd').textContent = fmtCurrency(
        finals[Math.floor(numPaths / 2)]
      );
      document.getElementById('mcWorstEnd').textContent = fmtCurrency(finals[0]);
    };

    [winSlider, rrSlider, riskSlider].forEach((el) =>
      el?.addEventListener('input', runMonteCarlo)
    );
    rerunBtn?.addEventListener('click', runMonteCarlo);
    runMonteCarlo();
  }

  // 11. Prop Firm Challenge Simulator
  const propForm = document.getElementById('propFirmForm');
  if (propForm) {
    const calcProp = () => {
      const bal = parseFloat(document.getElementById('pfBalance').value) || 0;
      const targetPct = parseFloat(document.getElementById('pfTarget').value) || 0;
      const maxDdPct = parseFloat(document.getElementById('pfMaxDD').value) || 1;
      const riskPct = parseFloat(document.getElementById('pfRisk').value) || 0.5;
      const winRate = (parseFloat(document.getElementById('pfWinRate').value) || 0) / 100;
      const rr = parseFloat(document.getElementById('pfRR').value) || 1;

      const targetUsd = bal * (targetPct / 100);
      const maxDdUsd = bal * (maxDdPct / 100);
      const lossesToBreach = Math.floor(maxDdPct / riskPct);
      const expectancyR = winRate * rr - (1 - winRate);
      const targetR = targetPct / riskPct;
      const tradesToPass = expectancyR > 0 ? Math.ceil(targetR / expectancyR) : Infinity;

      let passProb = 0;
      if (expectancyR > 0 && winRate > 0 && winRate < 1) {
        const edgeRatio = (1 - winRate) / (winRate * rr);
        const num = 1 - Math.pow(edgeRatio, lossesToBreach);
        const den = 1 - Math.pow(edgeRatio, lossesToBreach + Math.ceil(targetR / rr));
        passProb = Math.min(99.5, Math.max(1.0, (num / (den || 1)) * 100));
      }

      document.getElementById('resPfPassRate').textContent = `${passProb.toFixed(1)}%`;
      document.getElementById('resPfTargetUsd').textContent = fmtCurrency(targetUsd);
      document.getElementById('resPfMaxDdUsd').textContent = fmtCurrency(maxDdUsd);
      document.getElementById('resPfLossesBreach').textContent = `${lossesToBreach} Trades`;
      document.getElementById('resPfTradesPass').textContent = Number.isFinite(tradesToPass)
        ? `~${tradesToPass} Trades`
        : 'Negative Edge';
    };
    propForm.addEventListener('input', calcProp);
    calcProp();
  }

  // 12. Kelly Criterion Calculator
  const kellyForm = document.getElementById('kellyCalcForm');
  if (kellyForm) {
    const calcKelly = () => {
      const bal = parseFloat(document.getElementById('kcBalance').value) || 0;
      const w = (parseFloat(document.getElementById('kcWinRate').value) || 0) / 100;
      const r = parseFloat(document.getElementById('kcRR').value) || 1;

      const kelly = w - (1 - w) / r;
      const kellyPct = Math.max(0, kelly * 100);
      const halfPct = kellyPct / 2;
      const quarterPct = kellyPct / 4;
      const edge = w * r - (1 - w);

      document.getElementById('resKcFull').textContent = `${kellyPct.toFixed(2)}%`;
      document.getElementById('resKcHalf').textContent = `${halfPct.toFixed(2)}% (${fmtCurrency(bal * (halfPct / 100))})`;
      document.getElementById('resKcQuarter').textContent = `${quarterPct.toFixed(2)}% (${fmtCurrency(bal * (quarterPct / 100))})`;
      document.getElementById('resKcEdge').textContent = `${edge >= 0 ? '+' : ''}${edge.toFixed(2)} R`;

      const statusEl = document.getElementById('resKcStatus');
      statusEl.textContent = kelly > 0 ? 'Positive Edge' : 'No Mathematical Edge';
      statusEl.style.color = kelly > 0 ? '#30d158' : '#ef4444';
    };
    kellyForm.addEventListener('input', calcKelly);
    calcKelly();
  }

  // 13. Fibonacci Calculator
  const fibForm = document.getElementById('fibCalcForm');
  if (fibForm) {
    const calcFib = () => {
      const trend = document.getElementById('fibTrend').value;
      const h = parseFloat(document.getElementById('fibHigh').value) || 0;
      const l = parseFloat(document.getElementById('fibLow').value) || 0;
      const diff = h - l;

      const level = (ratio) => (trend === 'up' ? h - diff * ratio : l + diff * ratio);
      const ext1618 = trend === 'up' ? l + diff * 1.618 : h - diff * 1.618;

      document.getElementById('resFib382').textContent = fmtCurrency(level(0.382));
      document.getElementById('resFib500').textContent = fmtCurrency(level(0.5));
      document.getElementById('resFib618').textContent = fmtCurrency(level(0.618));
      document.getElementById('resFib786').textContent = fmtCurrency(level(0.786));
      document.getElementById('resFib1618').textContent = fmtCurrency(ext1618);
    };
    fibForm.addEventListener('input', calcFib);
    fibForm.addEventListener('change', calcFib);
    calcFib();
  }

  // 14. Liquidation Price Calculator
  const liqForm = document.getElementById('liqCalcForm');
  if (liqForm) {
    const calcLiq = () => {
      const side = document.getElementById('liqSide').value;
      const entry = parseFloat(document.getElementById('liqEntry').value) || 0;
      const lev = Math.max(1, parseFloat(document.getElementById('liqLeverage').value) || 1);
      const margin = parseFloat(document.getElementById('liqMargin').value) || 0;

      const notional = margin * lev;
      const units = entry > 0 ? notional / entry : 0;
      const maintBuffer = 0.005;
      const liqPrice =
        side === 'long'
          ? entry * (1 - 1 / lev + maintBuffer)
          : entry * (1 + 1 / lev - maintBuffer);
      const distPct = entry > 0 ? (Math.abs(entry - liqPrice) / entry) * 100 : 0;

      document.getElementById('resLiqPrice').textContent = fmtCurrency(Math.max(0, liqPrice));
      document.getElementById('resLiqNotional').textContent = fmtCurrency(notional);
      document.getElementById('resLiqDist').textContent = `${distPct.toFixed(2)}%`;
      document.getElementById('resLiqUnits').textContent = units.toFixed(4);
      document.getElementById('resLiqMaxLoss').textContent = fmtCurrency(margin);
    };
    liqForm.addEventListener('input', calcLiq);
    liqForm.addEventListener('change', calcLiq);
    calcLiq();
  }

  // 15. Shareable & Chart-Auto-Filled Trade Setup URLs
  const activeCalcForm = document.querySelector('.calc-inputs');
  if (activeCalcForm) {
    const params = new URLSearchParams(window.location.search);
    if ([...params.keys()].length > 0) {
      // Hydrate selects first so default rate presets don't overwrite explicit URL params
      params.forEach((val, key) => {
        const field = activeCalcForm.querySelector(`select[name="${key}"], select#${key}, select[id$="${key.charAt(0).toUpperCase() + key.slice(1)}"]`);
        if (field) field.value = val;
      });
      params.forEach((val, key) => {
        const field = activeCalcForm.querySelector(`input[name="${key}"], input#${key}, input[id$="${key.charAt(0).toUpperCase() + key.slice(1)}"]`);
        if (field) field.value = val;
      });

      const assetLabel = params.get('asset');
      if (assetLabel) {
        const headerBadge = document.querySelector('.tool-header .badge');
        if (headerBadge) headerBadge.textContent += ` • LOADED: ${assetLabel}`;
      }

      activeCalcForm.dispatchEvent(new Event('input'));
    }

    document.querySelectorAll('.share-setup-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const url = new URL(window.location.origin + window.location.pathname);
        activeCalcForm.querySelectorAll('input, select').forEach((el) => {
          const paramKey = el.name || el.id;
          if (paramKey && el.value !== '') url.searchParams.set(paramKey, el.value);
        });
        navigator.clipboard.writeText(url.toString());
        const fb = activeCalcForm.querySelector('.share-feedback');
        if (fb) {
          fb.textContent = 'Setup link copied!';
          setTimeout(() => (fb.textContent = ''), 2500);
        }
      });
    });
  }

  

  // 16. Embeddable Iframe Snippet Copy Handler
  const copyEmbedBtn = document.getElementById('copyEmbedCodeBtn');
  const embedTextarea = document.getElementById('embedCodeTextarea');
  if (copyEmbedBtn && embedTextarea) {
    copyEmbedBtn.addEventListener('click', () => {
      embedTextarea.select();
      navigator.clipboard.writeText(embedTextarea.value);
      const status = document.getElementById('embedCopyStatus');
      if (status) {
        status.textContent = '✓ Embed snippet copied to clipboard!';
        setTimeout(() => (status.textContent = ''), 2500);
      }
    });
  }
});