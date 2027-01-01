/* =========================================================================
   회생톡톡 · 개인회생·채무 현실 계산기 — app.js
   - 개인정보·전화번호 입력 없음, 모든 계산은 브라우저 안에서만 수행
   - 체크리스트 체크 상태만 localStorage(hoesaengtoktok-checklist-v1)에 저장
   ========================================================================= */
(function () {
  'use strict';

  /* =====================================================================
     회생톡톡 유튜브 쇼츠 목록  ★ 영상이 올라오면 이 배열 하나만 수정 ★
     ---------------------------------------------------------------------
     사용법: 아래 배열에 영상 정보를 한 줄씩 추가하면 6번 섹션의
             '첫 쇼츠 준비 중' 카드가 즉시 유튜브 썸네일 카드 + 임베드 모달로 바뀝니다.
       id      : 유튜브 영상 ID (주소 watch?v= 뒤 11자리, 예: 'dQw4w9WgXcQ')
       ep      : 회차 표기 (예: 'EP.01')
       title   : 영상 제목
       summary : 카드에 보이는 한 줄 설명
       tag     : 주제 태그 (예: '변제기간')
     예)
       var YOUTUBE_VIDEOS = [
         { id: 'xxxxxxxxxxx', ep: 'EP.01', title: '36개월 vs 60개월, 뭐가 갈라?', summary: '청산가치 보장 원칙을 40초로 정리', tag: '변제기간' }
       ];
     ※ id 가 비어 있거나 11자리 형식이 아니면 그 항목은 자동으로 건너뜁니다.
     ※ 배포: 이 파일을 수정해 GitHub(rapernh-collab/hoesaengtoktok)에 git push 하면
        GitHub Pages https://rapernh-collab.github.io/hoesaengtoktok/ 에 1~2분 안에 자동 반영됩니다.
     ===================================================================== */
  var YOUTUBE_VIDEOS = [
    { id: 'MBIDoMdEeJA', ep: 'EP.19', title: '개인회생 중 상속·복권·퇴직금 생기면 다 뺏길까?', summary: '절차 중 취득한 상속·복권 당첨금·퇴직금도 개인회생재단에 속합니다. 시점별 차이(제580조·제619조·제615조 제2항), 상속 3개월 승인·포기(민법 제1019조), 은닉 시 폐지·면책 취소를 정리합니다.', tag: '상속·복권·퇴직금' },
    { id: 'h8eNg57Ze88', ep: 'EP.18', title: '개인회생 면책 끝나도 안 지워지는 빚 8가지 (비면책채권)', summary: '면책되어도 책임이 남는 8가지 청구권 — 목록 누락, 재단채권인 세금, 벌금·과태료, 고의 불법행위, 중대한 과실 생명·신체 침해, 임금·퇴직금, 임치금·신원보증금, 양육비·부양료 (제625조 제2항).', tag: '비면책채권' },
    { id: 'S1EzZYlBHs8', ep: 'EP.17', title: '개인회생 변제금 밀리면 바로 폐지될까? 3개월분·즉시항고·특별면책 핵심 정리', summary: '변제금 연체에 "몇 회" 기준은 없습니다. 3개월분 지체 시 회생위원 보고, 법원의 종합 판단, 즉시항고 14일, 변제계획 변경·특별면책 3요건을 정리합니다.', tag: '변제금 연체' },
    { id: 'GpOilu_CW2k', ep: 'EP.16', title: '개인회생 3년 끝낼 줄 알았는데 5년 되는 진짜 이유 (청산가치 보장)', summary: '변제기간은 원칙 3년이지만 청산가치 보장 원칙 때문에 5년까지 늘어날 수 있습니다. 청산가치에 잡히는 재산과 계산 예시를 정리합니다.', tag: '변제기간' },
    { id: 'cu4MvmWdOy8', ep: 'EP.15', title: '2027년 생계비계좌 250만 원, 잘못 쓰면 압류 그대로? 분리송금·관리계좌 핵심 정리', summary: '2027년 1월 1일부터 생계비계좌 250만 원을 넘는 금액은 관리계좌로 나뉘어 들어갑니다. 분리송금·관리계좌 지정, 미지정 시 전액 반환, 압류 보호 한계를 정리합니다.', tag: '2027 생계비' },
    { id: 'WaBrel5eEHg', ep: 'EP.14', title: '2027년 배우자 부양가족·자녀 교육비·의료비 인정 기준 총정리', summary: '2027년 서울회생법원 생계비 기준 — 배우자 부양가족 인정 2요건, 자녀 교육비(추가 월 22만 원·특수교육 50만 원), 의료비 기본 포함액 초과분, 성년 자녀(만 21세 미만) 기준을 정리합니다.', tag: '2027 생계비' },
    { id: 'jaStkJA-ey8', ep: 'EP.13', title: '2027년 추가 주거비, 지역별로 얼마까지 인정될까? 서울·과밀억제권역·광역시·그 밖 한도 총정리', summary: '2027년 1월 1일부터 서울회생법원에 적용되는 추가 주거비 한도 — 서울 1인 701,391원~4인 1,798,438원, 과밀억제권역·광역시·그 밖의 지역 한도를 정리합니다.', tag: '추가 주거비' },
    { id: 'UO3i-Yuu0zo', ep: 'EP.12', title: '개인회생 중 신용카드·취업·해외여행, 진짜 다 막힐까?', summary: '신용카드는 정지·해지되지만 체크카드는 사용할 수 있고, 취업·재직 제한은 없으며 해외여행 출국금지 사유도 아닙니다. 되는 것과 막히는 것을 정리합니다.', tag: '회생 중 일상' },
    { id: 'yJIEhLzSCn0', ep: 'EP.11', title: '개인회생 셀프(나홀로) 신청 비용, 법원 실비는 얼마일까?', summary: '셀프 신청 법원 실비 — 인지대 3만 원(전자 2.7만 원), 송달료 (10회 + 채권자 수 × 8회) × 5,640원, 외부 회생위원 예납금 15만 원까지 정리합니다.', tag: '셀프 신청 비용' },
    { id: 'nYgfkXidCtc', ep: 'EP.10', title: '개인회생 vs 워크아웃, 내 상황엔 뭐가 맞을까?', summary: '워크아웃은 신용회복위원회가 금융권 채무를 조정하고, 개인회생은 법원에서 사채까지 정리합니다. 주체·대상·기간·감면 차이를 40초로 비교합니다.', tag: '워크아웃 비교' },
    { id: '7ZWxM_VEpjE', ep: 'EP.09', title: '개인회생 보정권고 나오면 기각일까? 자주 나오는 요청 3가지', summary: '보정권고는 기각이 아니라 서류를 보완해 달라는 요청입니다. 계좌 거래내역 소명·재산 자료·소득 재산정 세 가지와 기한 내 제출이 핵심입니다.', tag: '보정권고' },
    { id: 'zsM4zT7iSWs', ep: 'EP.08', title: '급여통장, 왜 빚 없는 다른 은행으로 옮기라고 할까?', summary: '같은 은행 대출이 연체되면 급여가 상계로 빠져나갈 수 있어요. 급여통장을 빚 없는 은행으로 옮겨야 하는 이유와 준비 체크리스트를 정리합니다.', tag: '급여통장' },
    { id: 'cpYLHnqzqpU', ep: 'EP.07', title: '개인회생 접수 전 절대 하면 안 되는 3가지', summary: '편파변제·직전 신규 대출·재산 처분이나 가족 명의 이전은 기각과 면책불허가 사유가 될 수 있습니다.', tag: '접수 전 주의' },
    { id: 'kPfjqvxn1IA', ep: 'EP.06', title: '금지명령 나오면 독촉 전화 진짜 멈출까? 예외 3가지', summary: '금지명령은 채권자목록에 적은 빚의 독촉과 새 압류를 멈춥니다. 조세·담보권·목록 누락 예외 3가지를 짚어 드립니다.', tag: '금지명령' },
    { id: '552dNEi_Zfc', ep: 'EP.05', title: '추심 위임 문자 받으면 바로 압류될까? 실제 걸리는 기간', summary: '수임 통지 → 지급명령(2주 이의기간) → 압류까지, 실제로는 최소 2~4개월이 걸립니다. 대응 순서를 정리합니다.', tag: '채권추심' },
    { id: 'FQJYkZnSPdc', ep: 'EP.04', title: '2027년 개인회생 기본 생계비, 1~4인 가구 얼마나 오를까?', summary: '2027년 기준 중위소득이 6.7% 올라 기본 생계비(60%)가 1인 1,641,625원·4인 4,157,931원이 됩니다. 가용소득 변화를 확인하세요.', tag: '2027 생계비' },
    { id: 'IKDVs1FuCIE', ep: 'EP.01', title: '개인회생 36개월 vs 60개월, 뭐가 가를까?', summary: '청산가치 보장 원칙이 변제기간을 3년으로 할지 5년으로 할지 가르는 이유를 40초로 정리합니다.', tag: '변제기간' },
    { id: 'if7h61CL8p0', ep: 'EP.02', title: '개인회생 전 퇴직금·IRP, 해지하면 왜 위험할까?', summary: '퇴직연금은 법으로 압류가 금지된 재산입니다. 해지·출금 전에 꼭 확인할 점을 짚어 드립니다.', tag: '압류금지' },
    { id: 'gBYJ3Ce2ygo', ep: 'EP.03', title: '개인회생 변제율 20~30% 착시 1분 정리', summary: '똑같이 갚아도 빚이 크면 변제율이 낮게 보이는 이유, 분모(총 채무) 착시를 정리합니다.', tag: '통계 읽기' }
  ];

  /* 영상 업로드 전에 자리를 잡아 두는 예정 카드 3개 */
  var PLANNED_SHORTS = [
    {
      ep: 'EP.01',
      title: '36개월 vs 60개월, 뭐가 갈라?',
      summary: '청산가치 보장 원칙이 변제기간을 3년으로 할지 5년으로 할지 가르는 이유를 40초로 정리합니다.',
      tag: '변제기간'
    },
    {
      ep: 'EP.02',
      title: '퇴직금·IRP, 해지하면 안 되는 이유',
      summary: '퇴직연금은 법으로 압류가 금지된 재산입니다. 해지·출금 전에 꼭 확인할 점을 짚어 드립니다.',
      tag: '압류금지'
    },
    {
      ep: 'EP.03',
      title: '변제율 20~30% 착시 총정리',
      summary: '똑같이 갚아도 빚이 크면 변제율이 낮게 보이는 이유, 분모(총 채무) 착시를 정리합니다.',
      tag: '통계 읽기'
    }
  ];

  /* =====================================================================
     0. 공통 유틸
     ===================================================================== */
  var nf = new Intl.NumberFormat('ko-KR');

  function won(n) {
    if (!isFinite(n)) return '—';
    return nf.format(Math.round(n)) + '원';
  }

  /** 큰 금액을 '2억 1,500만 원'처럼 짧게 표기 (라벨용) */
  function wonKo(n) {
    n = Math.round(n);
    if (n === 0) return '0원';
    var eok = Math.floor(n / 1e8);
    var man = Math.round((n % 1e8) / 1e4);
    if (man >= 10000) return wonKo((eok + 1) * 1e8);
    if (eok && man) return nf.format(eok) + '억 ' + nf.format(man) + '만 원';
    if (eok) return nf.format(eok) + '억 원';
    if (man) return nf.format(man) + '만 원';
    return nf.format(n) + '원';
  }

  function formatRate(rate) {
    if (!isFinite(rate)) return '—';
    if (rate >= 99.95) return '100%';
    if (rate > 0 && rate < 0.05) return '<0.1%';
    return rate.toFixed(1) + '%';
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function countDigits(s) {
    var m = String(s).match(/\d/g);
    return m ? m.length : 0;
  }

  /** 콤마 자동 포맷(입력 커서 위치 유지). 반환값은 숫자 */
  function formatMoneyInput(el) {
    var raw = el.value;
    var caret = typeof el.selectionStart === 'number' ? el.selectionStart : raw.length;
    var digitsBefore = countDigits(raw.slice(0, caret));
    var digits = raw.replace(/[^\d]/g, '').replace(/^0+(?=\d)/, '');
    if (digits.length > 12) digits = digits.slice(0, 12);
    el.value = digits ? nf.format(Number(digits)) : '';
    if (document.activeElement === el) {
      var pos = 0;
      if (digitsBefore > 0) {
        if (digitsBefore > digits.length) {
          pos = el.value.length;
        } else {
          var seen = 0;
          for (var i = 0; i < el.value.length; i++) {
            var ch = el.value.charCodeAt(i);
            if (ch >= 48 && ch <= 57) seen++;
            if (seen === digitsBefore) { pos = i + 1; break; }
          }
        }
      }
      try { el.setSelectionRange(pos, pos); } catch (e) { /* noop */ }
    }
    return digits ? Number(digits) : 0;
  }

  function setMoneyInput(el, value) {
    if (el) el.value = value ? nf.format(Math.round(value)) : '0';
  }

  /* =====================================================================
     1. 기준 데이터
     ---------------------------------------------------------------------
     기준 중위소득(월, 원) — [1인, 2인, 3인, 4인, 5인, 6인]
       2026년: 보건복지부고시 제2025-135호 (2025-08-01, 2026-01-01 시행)
         https://www.mohw.go.kr/board.es?act=view&bid=0026&list_no=1487112&mid=a10409020000
       2027년: 보건복지부고시 제2026-157호 (2026-07-29, 2027-01-01 시행)
         https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000283464&chrClsCd=010201
       기본 생계비(개인회생 최저생계비) = 기준 중위소득 × 60%, 원 단위 반올림
         (대한법률구조공단 개인회생파산종합지원센터 2026년 표와 동일)
       근거: 개인회생사건 처리지침(재민 2004-4) 제7조 제2항
     ===================================================================== */
  var MEDIAN_INCOME = {
    2026: [2564238, 4199292, 5359036, 6494738, 7556719, 8555952],
    2027: [2736042, 4480645, 5718091, 6929885, 8063019, 9129201]
  };

  var LIVING_COST = {
    2026: MEDIAN_INCOME[2026].map(function (v) { return Math.round(v * 0.6); }),
    2027: MEDIAN_INCOME[2027].map(function (v) { return Math.round(v * 0.6); })
  };
  /* 계산 결과 (참고):
     2026 → [1538543, 2519575, 3215422, 3896843, 4534031, 5133571]
     2027 → [1641625, 2688387, 3430855, 4157931, 4837811, 5477521] */

  var YEAR_META = {
    2026: {
      short: '2026년 신청분',
      hint: '2026년 기준 · 보건복지부고시 제2025-135호(2025-08-01, 2026-01-01 시행) · 1인 기본 생계비 1,538,543원'
    },
    2027: {
      short: '2027년 1월 1일 이후 신청분',
      hint: '2027년 기준 · 보건복지부고시 제2026-157호(2026-07-29, 2027-01-01 시행) · 1인 기본 생계비 1,641,625원'
    }
  };

  /* =====================================================================
     2. 라이프니츠 현재가치 (연 5% 월 복리할인)
     ---------------------------------------------------------------------
     현재가치 = 월 변제금 × Σ(k=1..n) 1 / (1 + 0.05/12)^k
       n=36 → 33.3657 / n=48 → 43.4230(직무편람 표 43.4229) / n=60 → 52.9907
       서울회생법원 회생위원 직무편람 제5판 수치와 일치(단리 아님)
       인가일 무렵 3개월분 적립을 더하는 실무 관행(+3)은 반영하지 않음
     ===================================================================== */
  var LEIBNIZ_ANNUAL_RATE = 0.05;
  var factorCache = {};

  function discountFactor(months) {
    if (factorCache[months] === undefined) {
      var r = LEIBNIZ_ANNUAL_RATE / 12;
      var s = 0;
      for (var k = 1; k <= months; k++) s += 1 / Math.pow(1 + r, k);
      factorCache[months] = s;
    }
    return factorCache[months];
  }

  function factorTable(months) {
    return (Math.round(discountFactor(months) * 10000) / 10000).toFixed(4);
  }

  /** 월 변제금을 개월 수만큼 납부할 때 명목 합계·현재가치 (채무액 상한 적용) */
  function paymentSchedule(monthly, months, debtCap) {
    var r = LEIBNIZ_ANNUAL_RATE / 12;
    var remaining = debtCap > 0 ? debtCap : Infinity;
    var total = 0;
    var pv = 0;
    var paidMonths = 0;
    if (monthly <= 0) return { total: 0, pv: 0, paidMonths: 0, full: false };
    for (var k = 1; k <= months; k++) {
      var pay = Math.min(monthly, remaining);
      if (pay <= 0) break;
      total += pay;
      pv += pay / Math.pow(1 + r, k);
      remaining -= pay;
      paidMonths = k;
      if (remaining <= 0) break;
    }
    return {
      total: Math.round(total),
      pv: Math.round(pv),
      paidMonths: paidMonths,
      full: remaining <= 0
    };
  }

  /** 채권자 이의 시 최저변제액 (채무자회생법 제614조 제2항 제3호, 현재가치 기준, 상한 3,000만 원) */
  function minimumPayment(debt) {
    if (debt <= 0) return 0;
    var raw = debt < 50000000 ? debt * 0.05 : debt * 0.03 + 1000000;
    return Math.min(30000000, Math.ceil(raw));
  }

  /* =====================================================================
     3. 상태
     ===================================================================== */
  var state = {
    year: 2026,
    income: 3000000,
    household: 1,
    debt: 150000000,
    extraLiving: 0,
    liquidation: 0,
    assets: {
      cash: { amount: 0, include: true },
      deposit: { amount: 0, relief: 0, include: true },
      pension: { amount: 0, include: true },
      car: { value: 0, loan: 0, include: true },
      other: { amount: 0, include: true }
    }
  };

  var lastResult = null;

  function assetReflected(key) {
    var a = state.assets;
    switch (key) {
      case 'cash': return a.cash.include ? a.cash.amount : 0;
      case 'deposit': return a.deposit.include ? Math.max(0, a.deposit.amount - a.deposit.relief) : 0;
      case 'pension': return a.pension.include ? a.pension.amount : 0;
      case 'car': return a.car.include ? Math.max(0, a.car.value - a.car.loan) : 0;
      case 'other': return a.other.include ? a.other.amount : 0;
    }
    return 0;
  }

  function assetTotal() {
    return assetReflected('cash') + assetReflected('deposit') + assetReflected('pension') + assetReflected('car') + assetReflected('other');
  }

  /* =====================================================================
     4. 계산
     ===================================================================== */
  function computeResult() {
    var year = state.year;
    var idx = Math.min(5, Math.max(0, state.household - 1));
    var living = LIVING_COST[year][idx];
    var median = MEDIAN_INCOME[year][idx];
    var extra = state.extraLiving;
    var totalLiving = living + extra;
    var income = state.income;
    var disposable = Math.max(0, income - totalLiving);
    var debt = state.debt;
    var L = state.liquidation;

    var s36 = paymentSchedule(disposable, 36, debt);
    var s60 = paymentSchedule(disposable, 60, debt);
    var f36 = discountFactor(36);
    var f60 = discountFactor(60);
    var need36 = L > 0 ? Math.ceil(L / f36) : 0;
    var need60 = L > 0 ? Math.ceil(L / f60) : 0;
    var minPay = minimumPayment(debt);

    var verdict;
    if (debt <= 0) verdict = 'empty';
    else if (disposable <= 0) verdict = 'no-income';
    else if (s36.pv >= L) verdict = 'ok36';
    else if (s60.pv >= L) verdict = 'extend60';
    else verdict = 'short60';

    return {
      year: year,
      household: idx + 1,
      median: median,
      living: living,
      extra: extra,
      totalLiving: totalLiving,
      income: income,
      disposable: disposable,
      debt: debt,
      liquidation: L,
      s36: s36,
      s60: s60,
      f36: f36,
      f60: f60,
      need36: need36,
      need60: need60,
      minPay: minPay,
      verdict: verdict
    };
  }

  /* =====================================================================
     5. 렌더링 — 1번 계산기
     ===================================================================== */
  function statusHtml(prefix, sched, res) {
    if (res.debt <= 0) {
      return '<span class="status-pill status-pill--na">판정 보류</span><span class="status-detail">무담보 채무액을 입력해 주세요</span>';
    }
    if (res.disposable <= 0) {
      return '<span class="status-pill status-pill--na">판정 보류</span><span class="status-detail">가용소득이 0원입니다</span>';
    }
    if (sched.pv >= res.liquidation) {
      return '<span class="status-pill status-pill--ok">✓ 청산가치 충족</span><span class="status-detail">현재가치 ' + won(sched.pv) + ' ≥ 청산가치 ' + won(res.liquidation) + '</span>';
    }
    return '<span class="status-pill status-pill--bad">✗ 청산가치 부족</span><span class="status-detail">' + won(res.liquidation - sched.pv) + ' 부족 (청산가치 ' + won(res.liquidation) + ')</span>';
  }

  function renderPlan(prefix, sched, res, months) {
    var r = res;
    var rate = r.debt > 0 ? (1 - sched.total / r.debt) * 100 : NaN;
    setText(prefix + '-monthly', won(r.disposable));
    setText(prefix + '-total', won(sched.total));
    setText(prefix + '-rate', r.debt > 0 && sched.total > 0 ? formatRate(Math.max(0, rate)) : '—');
    setText(prefix + '-pv', won(sched.pv));

    var st = document.getElementById(prefix + '-status');
    if (st) st.innerHTML = statusHtml(prefix, sched, r);

    var why;
    if (r.debt <= 0) {
      why = '무담보 총 채무액을 입력하면 변제금과 탕감률을 계산합니다.';
    } else if (r.disposable <= 0) {
      why = '월 실수령 ' + won(r.income) + '이 총 생계비 ' + won(r.totalLiving) + '보다 적어 가용소득이 0원입니다.';
    } else if (sched.full) {
      why = '가용소득 ' + won(r.disposable) + ' × 약 ' + sched.paidMonths + '개월 = ' + won(sched.total) + '으로 채무 ' + won(r.debt) + '을 전액 변제합니다(탕감률 0%).';
    } else {
      why = '월 실수령 ' + won(r.income) + ' − 총 생계비 ' + won(r.totalLiving) + ' = 가용소득 ' + won(r.disposable) + ' × ' + months + '개월 = ' + won(sched.total) + ' (채무의 ' + formatRate((sched.total / r.debt) * 100) + ').';
    }
    setText(prefix + '-why', '왜 이 금액: ' + why);
  }

  function renderCalc(res) {
    /* 지표 타일 */
    setText('out-living', won(res.living));
    setText('out-living-sub', res.year + '년 ' + res.household + '인 가구 · 중위소득 ' + won(res.median) + '의 60%');
    setText('out-disposable', won(res.disposable));
    setText('out-disposable-sub', '월 실수령 ' + won(res.income) + ' − 총 생계비 ' + won(res.totalLiving));
    setText('out-total-living', won(res.totalLiving));
    var over100 = res.totalLiving > res.median;
    setText('out-total-living-sub', over100
      ? '최저생계비 + 추가 생계비. 기준 중위소득 100%(' + won(res.median) + ')를 넘습니다 — 추가 생계비는 항목별 한도·소명에 따라 달라집니다.'
      : '최저생계비 + 추가 생계비');

    /* 36 / 60 비교 카드 */
    renderPlan('p36', res.s36, res, 36);
    renderPlan('p60', res.s60, res, 60);

    /* 판정 카드 */
    var verdictEl = document.getElementById('verdict');
    verdictEl.classList.remove('verdict--good', 'verdict--warn', 'verdict--bad', 'verdict--muted');
    var tone = 'muted';
    var badge = '입력 대기';
    var sub = '';
    var main = '—';
    var why = '';
    var extra = '';

    if (res.verdict === 'empty') {
      tone = 'muted';
      badge = '입력 대기';
      sub = '무담보 채무액을 입력해 주세요';
      main = '계산 준비 완료';
      why = '월 소득·부양가족 수·무담보 총 채무액을 입력하면 36개월·60개월 변제금과 청산가치 충족 여부를 자동 판정합니다.';
    } else if (res.verdict === 'no-income') {
      tone = 'bad';
      badge = '가용소득 없음';
      sub = '소득 ≤ 생계비';
      main = '월 가용소득 0원 — 소득이 생계비보다 적습니다';
      why = '월 실수령 ' + won(res.income) + '이 총 생계비 ' + won(res.totalLiving) + '보다 적어 변제에 넣을 가용소득이 없습니다. 이 경우 개인회생보다 개인파산을 검토합니다.';
      extra = '소득이 늘거나 생계비가 줄어 가용소득이 양수가 되어야 변제계획을 세울 수 있습니다.';
    } else if (res.verdict === 'ok36') {
      tone = 'good';
      badge = '36개월(3년) 변제 가능';
      sub = '청산가치 보장 충족';
      main = '월 ' + won(res.disposable) + ' × 36개월 · 총 ' + won(res.s36.total);
      var rate36 = res.s36.total > 0 ? formatRate(Math.max(0, (1 - res.s36.total / res.debt) * 100)) : '—';
      why = '36개월 변제금의 현재가치 ' + won(res.s36.pv) + '이 청산가치 ' + won(res.liquidation) + ' 이상이라 청산가치 보장 요건을 충족합니다. 예상 탕감률 ' + rate36 + '.';
      extra = res.liquidation > 0
        ? '청산가치만 채우는 36개월 최소 월액은 ' + won(res.need36) + ' — 현재 가용소득 ' + won(res.disposable) + '으로 충족합니다.'
        : '청산가치가 0원이면 청산가치 보장 조건은 자동으로 충족됩니다.';
    } else if (res.verdict === 'extend60') {
      tone = 'warn';
      badge = '60개월(5년) 연장 필요';
      sub = '36개월 현재가치 < 청산가치 ≤ 60개월 현재가치';
      main = '60개월 연장 시 월 ' + won(res.disposable) + ' × 60개월 · 총 ' + won(res.s60.total);
      why = '36개월 현재가치 ' + won(res.s36.pv) + '이 청산가치 ' + won(res.liquidation) + '에 못 미치지만, 60개월로 늘리면 현재가치 ' + won(res.s60.pv) + '으로 충족합니다.';
      extra = '36개월로 압축하려면 월 ' + won(res.need36) + '(+' + won(res.need36 - res.disposable) + ') 필요 · 청산가치만 맞추는 60개월 최소액은 월 ' + won(res.need60);
    } else {
      tone = 'bad';
      badge = '60개월로도 청산가치 미달';
      sub = '청산가치 > 60개월 현재가치';
      main = '60개월 기준 월 ' + won(res.need60) + ' 필요 (+' + won(res.need60 - res.disposable) + ')';
      why = '60개월 현재가치 ' + won(res.s60.pv) + '도 청산가치 ' + won(res.liquidation) + '에 못 미칩니다. 청산가치를 낮추는 소명(재산 제외·공제 등)이나 소득 증가가 필요합니다.';
      extra = '36개월 압축 시 월 ' + won(res.need36) + '(+' + won(res.need36 - res.disposable) + ') 필요';
    }

    verdictEl.classList.add('verdict--' + tone);
    setText('verdict-badge', badge);
    setText('verdict-sub', sub);
    setText('verdict-main', main);
    setText('verdict-why', why);
    setText('verdict-extra', extra);

    /* 36개월 압축 vs 60개월 연장 */
    if (res.debt <= 0) {
      setText('gap-need36', '—');
      setText('gap-sub36', '무담보 채무액을 입력해 주세요.');
      setText('gap-need60', '—');
      setText('gap-sub60', '무담보 채무액을 입력해 주세요.');
      setText('gap-note', '청산가치를 채우기 위해 36개월에 월액을 올릴지, 60개월로 늘릴지 비교합니다.');
    } else {
      if (res.liquidation <= 0) {
        setText('gap-need36', '추가 부담 없음');
        setText('gap-sub36', '청산가치 0원 — 36개월 계수 ' + factorTable(36) + ' 기준 최소 월액 0원.');
        setText('gap-need60', '추가 부담 없음');
        setText('gap-sub60', '청산가치 0원 — 60개월 계수 ' + factorTable(60) + ' 기준 최소 월액 0원.');
      } else {
        setText('gap-need36', '월 ' + won(res.need36));
        setText('gap-sub36', '청산가치 ' + won(res.liquidation) + ' ÷ 36개월 계수 ' + factorTable(36) + ' · ' +
          (res.need36 <= res.disposable ? '현재 가용소득 ' + won(res.disposable) + '으로 충족' : '현재 가용소득보다 ' + won(res.need36 - res.disposable) + ' 더 필요'));
        setText('gap-need60', '월 ' + won(res.need60));
        setText('gap-sub60', '청산가치 ' + won(res.liquidation) + ' ÷ 60개월 계수 ' + factorTable(60) + ' · ' +
          (res.need60 <= res.disposable ? '현재 가용소득 ' + won(res.disposable) + '으로 충족' : '현재 가용소득보다 ' + won(res.need60 - res.disposable) + ' 더 필요'));
      }
      setText('gap-note', '위 최소 월액은 청산가치 보장만 맞추는 금액입니다. 채권자·회생위원이 이의를 제기하면 가용소득 전액(월 가용소득)을 변제에 제공하는 것이 원칙입니다.');
    }

    /* 최저변제액 안내 */
    var minNote = document.getElementById('min-payment-note');
    if (minNote) {
      if (res.debt <= 0) {
        minNote.textContent = '';
      } else {
        var met = res.s36.pv >= res.minPay;
        minNote.textContent = '채권자·회생위원이 이의를 제기하면 인가일 현재가치 기준 총변제액이 최저변제액 ' + won(res.minPay) +
          ' 이상이어야 합니다(채무자회생법 제614조 제2항 제3호). 이 계획의 36개월 현재가치 ' + won(res.s36.pv) + ' → ' + (met ? '충족' : '미달') + '.';
      }
    }
  }

  /* =====================================================================
     6. 렌더링 — 2번 시뮬레이터 · 3번 차트 · 기준 표
     ===================================================================== */
  function snapshotOf(res) {
    if (!res || res.verdict === 'empty') {
      return { monthly: 0, period: '—', total: 0, main: '무담보 채무액을 입력해 주세요', sub: '청산가치 합계가 1번 계산기의 총 청산가치에 반영됩니다.' };
    }
    if (res.verdict === 'no-income') {
      return {
        monthly: 0, period: '변제 불가', total: 0,
        main: '월 변제금 0원 · 가용소득 없음',
        sub: '총 청산가치 ' + won(res.liquidation) + ' 반영 · 소득이 생계비 이하여서 변제계획을 세울 수 없습니다.'
      };
    }
    if (res.verdict === 'ok36') {
      return {
        monthly: res.disposable, period: '36개월', total: res.s36.total,
        main: '월 ' + won(res.disposable) + ' × 36개월 · 총 ' + won(res.s36.total),
        sub: '36개월 가능 · 청산가치 ' + won(res.liquidation) + ' 대비 현재가치 ' + won(res.s36.pv)
      };
    }
    if (res.verdict === 'extend60') {
      return {
        monthly: res.disposable, period: '60개월', total: res.s60.total,
        main: '월 ' + won(res.disposable) + ' × 60개월 · 총 ' + won(res.s60.total),
        sub: '60개월 연장 · 청산가치 ' + won(res.liquidation) + ' 대비 36개월 ' + won(res.s36.pv) + ' 부족 → 60개월 ' + won(res.s60.pv) + ' 충족'
      };
    }
    return {
      monthly: res.need60, period: '60개월(부족)', total: res.s60.total,
      main: '60개월 기준 월 ' + won(res.need60) + ' 필요 · 총 ' + won(res.need60 * 60),
      sub: '60개월로도 청산가치 ' + won(res.liquidation) + '에 ' + won(res.liquidation - res.s60.pv) + ' 부족'
    };
  }

  function showDelta(prev, next, label) {
    var el = document.getElementById('sim-delta');
    if (!el) return;
    if (!prev || !next) { el.hidden = true; return; }
    var dm = next.monthly - prev.monthly;
    var dt = next.total - prev.total;
    var parts = [];
    if (dm === 0) parts.push('월 변제금 변동 없음');
    else parts.push('월 ' + (dm > 0 ? '+' : '-') + won(Math.abs(dm)));
    if (prev.period !== next.period) parts.push('기간 ' + prev.period + ' → ' + next.period);
    if (dt !== 0) parts.push('총 변제금 ' + (dt > 0 ? '+' : '-') + won(Math.abs(dt)));
    if (dm === 0 && dt === 0 && prev.period === next.period) return; // 변동 없으면 직전 표시 유지
    el.textContent = label + ': ' + parts.join(' · ');
    el.hidden = false;
  }

  function renderSim(res) {
    ['cash', 'deposit', 'pension', 'car', 'other'].forEach(function (k) {
      setText('reflected-' + k, won(assetReflected(k)));
    });
    var total = assetTotal();
    setText('sim-total', won(total));

    var labels = { cash: '예금·현금', deposit: '보증금', pension: '퇴직금·IRP', car: '차량', other: '기타' };
    var parts = [];
    ['cash', 'deposit', 'pension', 'car', 'other'].forEach(function (k) {
      var v = assetReflected(k);
      if (v > 0) parts.push(labels[k] + ' ' + wonKo(v));
    });
    var sub = parts.length ? parts.join(' · ') : '포함된 항목이 없으면 청산가치 0원입니다.';
    if (res && Math.round(res.liquidation) !== Math.round(total)) {
      sub += ' · 1번 계산기에는 직접 입력한 ' + won(res.liquidation) + '이 적용 중입니다.';
    }
    setText('sim-total-sub', sub);

    var snap = snapshotOf(res);
    setText('sim-linked-main', snap.main);
    setText('sim-linked-sub', snap.sub);
  }

  function renderChart(res) {
    var chart = document.getElementById('chart');
    var monthly = (res.verdict === 'empty' || res.verdict === 'no-income') ? 0 : res.disposable;
    var total36 = monthly * 36;
    setText('chart-monthly', won(monthly));
    setText('chart-total', won(total36));

    if (!monthly || res.debt <= 0) {
      chart.innerHTML = '<div class="chart-empty">' +
        (res.debt <= 0 ? '무담보 총 채무액을 입력하면 빚 크기별 변제율 막대가 표시됩니다.'
          : '월 가용소득이 0원이라 변제율을 비교할 수 없습니다. 1번 계산기에 소득·생활비를 입력해 주세요.') + '</div>';
      chart.setAttribute('aria-label', '변제율 비교 차트를 표시할 수 없습니다');
      return;
    }

    var base = [50000000, 100000000, 200000000, 300000000];
    var items = base.map(function (d) { return { debt: d, mine: false }; });
    var mine = null;
    for (var i = 0; i < items.length; i++) { if (items[i].debt === state.debt) mine = items[i]; }
    if (mine) mine.mine = true; else items.push({ debt: state.debt, mine: true });
    items.sort(function (a, b) { return a.debt - b.debt; });

    var rows = [];
    var aria = [];
    items.forEach(function (it) {
      var pay = Math.min(total36, it.debt);
      var rate = (pay / it.debt) * 100;
      var width = Math.max(rate > 0 ? 1.5 : 0, Math.min(100, rate));
      var valueText = rate >= 99.95 ? '100% (전액 변제)' : formatRate(rate);
      rows.push(
        '<div class="bar-row' + (it.mine ? ' bar-row--mine' : '') + '">' +
          '<div class="bar-head">' +
            '<span class="bar-label">' + (it.mine ? '<span class="mine-tag">내 채무</span> ' : '') + wonKo(it.debt) + '</span>' +
            '<span class="bar-value">' + valueText + '</span>' +
          '</div>' +
          '<div class="bar-track"><div class="bar-fill" style="width:' + width.toFixed(1) + '%"></div></div>' +
          '<div class="bar-meta">총변제금 ' + won(pay) + ' / ' + won(it.debt) + '</div>' +
        '</div>'
      );
      aria.push(wonKo(it.debt) + '일 때 ' + valueText);
    });
    chart.innerHTML = rows.join('');
    chart.setAttribute('aria-label', '채무 규모별 변제율 막대그래프. 월 가용소득 ' + won(monthly) + ' × 36개월 기준. ' + aria.join(', '));
  }

  function renderLivingTable() {
    var tbody = document.getElementById('living-table-body');
    if (!tbody) return;
    var rows = [];
    for (var i = 0; i < 6; i++) {
      rows.push(
        '<tr><td>' + (i + 1) + '인</td>' +
        '<td>' + nf.format(MEDIAN_INCOME[2026][i]) + '</td>' +
        '<td class="is-highlight">' + nf.format(LIVING_COST[2026][i]) + '</td>' +
        '<td>' + nf.format(MEDIAN_INCOME[2027][i]) + '</td>' +
        '<td class="is-highlight">' + nf.format(LIVING_COST[2027][i]) + '</td></tr>'
      );
    }
    tbody.innerHTML = rows.join('');
  }

  function renderAll() {
    var res = computeResult();
    lastResult = res;
    renderCalc(res);
    renderSim(res);
    renderChart(res);
    return res;
  }

  /* =====================================================================
     7. 입력 이벤트
     ===================================================================== */
  function updateYearHint() {
    setText('year-hint', YEAR_META[state.year].hint);
  }

  function setupCalcInputs() {
    /* 기준 연도 */
    document.querySelectorAll('input[name="year"]').forEach(function (radio) {
      radio.checked = Number(radio.value) === state.year;
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        state.year = Number(radio.value);
        updateYearHint();
        renderAll();
      });
    });

    /* 부양가족 수 */
    document.querySelectorAll('input[name="household"]').forEach(function (radio) {
      radio.checked = Number(radio.value) === state.household;
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        state.household = Number(radio.value);
        renderAll();
      });
    });

    /* 금액 입력 4개 */
    var map = { 'in-income': 'income', 'in-extra': 'extraLiving', 'in-debt': 'debt', 'in-liquidation': 'liquidation' };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      setMoneyInput(el, state[map[id]]);
      el.addEventListener('input', function () {
        state[map[id]] = formatMoneyInput(el);
        renderAll();
      });
      el.addEventListener('blur', function () {
        el.value = nf.format(state[map[id]] || 0);
      });
    });

    /* 빠른 금액 버튼 */
    document.querySelectorAll('.chips[data-target]').forEach(function (chips) {
      var target = chips.dataset.target;
      var inputId = { income: 'in-income', debt: 'in-debt', extra: 'in-extra', liquidation: 'in-liquidation' }[target];
      var prop = { income: 'income', debt: 'debt', extra: 'extraLiving', liquidation: 'liquidation' }[target];
      chips.addEventListener('click', function (e) {
        var btn = e.target.closest('.chip');
        if (!btn) return;
        var value = Number(btn.dataset.value) || 0;
        state[prop] = value;
        setMoneyInput(document.getElementById(inputId), value);
        renderAll();
      });
    });

    /* form submit 방지 */
    var form = document.getElementById('calc-form');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); });

    updateYearHint();
  }

  function setupAssetInputs() {
    /* 토글 스위치 */
    document.querySelectorAll('.switch[data-asset]').forEach(function (btn) {
      var key = btn.dataset.asset;
      function paint() {
        var on = state.assets[key].include;
        btn.setAttribute('aria-checked', String(on));
        var item = btn.closest('[data-asset-item]');
        if (item) item.classList.toggle('is-excluded', !on);
      }
      paint();
      btn.addEventListener('click', function () {
        var before = snapshotOf(lastResult);
        state.assets[key].include = !state.assets[key].include;
        paint();
        state.liquidation = assetTotal();
        setMoneyInput(document.getElementById('in-liquidation'), state.liquidation);
        var res = renderAll();
        showDelta(before, snapshotOf(res), '토글 변경 전 대비');
      });
    });

    /* 금액 입력 */
    var editBaseline = null;
    document.querySelectorAll('input.money[data-asset]').forEach(function (el) {
      var asset = el.dataset.asset;
      var key = el.dataset.key;
      el.addEventListener('focus', function () {
        editBaseline = lastResult ? snapshotOf(lastResult) : null;
      });
      el.addEventListener('blur', function () {
        el.value = nf.format(state.assets[asset][key] || 0);
        editBaseline = null;
      });
      el.addEventListener('input', function () {
        var before = editBaseline || (lastResult ? snapshotOf(lastResult) : null);
        var value = formatMoneyInput(el);
        state.assets[asset][key] = value;
        state.liquidation = assetTotal();
        setMoneyInput(document.getElementById('in-liquidation'), state.liquidation);
        var res = renderAll();
        showDelta(before, snapshotOf(res), '입력 전 대비');
      });
    });
  }

  /* =====================================================================
     8. 체크리스트
     ===================================================================== */
  var CHECKLIST = [
    {
      id: 'basic', title: '기본 · 신분', items: [
        { id: 'b1', text: '신분증 사본 (주민등록증·운전면허증)' },
        { id: 'b2', text: '주민등록등본 (가족관계·부양가족 확인)' },
        { id: 'b3', text: '가족관계증명서 (상세)' },
        { id: 'b4', text: '혼인관계증명서 (해당자)' },
        { id: 'b5', text: '주민등록초본 (주소·전입 변동 이력)' },
        { id: 'b6', text: '현재 집 임대차계약서 사본 (보증금·월세 확인)' }
      ]
    },
    {
      id: 'income', title: '소득', items: [
        { id: 'i1', text: '재직증명서 (직장명·입사일·직위)' },
        { id: 'i2', text: '최근 급여명세서 (3~6개월분)' },
        { id: 'i3', text: '소득금액증명원 (국세청 발급)' },
        { id: 'i4', text: '원천징수영수증 (전·현 직장)' },
        { id: 'i5', text: '건강보험 자격득실확인서' },
        { id: 'i6', text: '급여 입금 통장 거래내역 (최근 6개월~1년)' },
        { id: 'i7', text: '연봉계약서·근로계약서 (최근 이직 시 이직 사유 메모)' }
      ]
    },
    {
      id: 'debt', title: '채무', items: [
        { id: 'd1', text: '채무 목록표 (채권자·원금·이자·연체 여부)' },
        { id: 'd2', text: '대출계약서·금융거래 내역 (은행·저축은행·카드사)' },
        { id: 'd3', text: '카드 이용내역·청구서·리볼빙 내역' },
        { id: 'd4', text: '추심 통지서·지급명령·독촉장 등 법원·추심 우편물' },
        { id: 'd5', text: '신용정보 조회서 (한국신용정보원 크레딧포유)' },
        { id: 'd6', text: '가족·지인 차용증과 이체 내역 (주소 포함)' }
      ]
    },
    {
      id: 'asset', title: '재산 · 소명', items: [
        { id: 'a1', text: '재산목록 (예금·보증금·차량·보험·주식·코인 등)' },
        { id: 'a2', text: '예금 잔액증명·통장 거래내역 (최근 6개월~1년)' },
        { id: 'a3', text: '퇴직금·IRP 가입확인서, 잔액증명서, 거래내역' },
        { id: 'a4', text: '차량등록원부·시세 자료·담보채무 잔액 내역' },
        { id: 'a5', text: '전·월세 보증금 임대차계약서·확정일자' },
        { id: 'a6', text: '최근 1년 대출·사용처 소명자료 (영수증·이체내역)' },
        { id: 'a7', text: '대여금·투자 손실 등 소명 서류 (이체내역·진정서·확인원 등)' },
        { id: 'a8', text: '진술서 (이직·소득 감소 사유, 재산 처분 경위 포함)' },
        { id: 'a9', text: '변제계획안·재산목록 초안 (월 변제금·기간·청산가치 확인)' }
      ]
    }
  ];

  var CHECK_STORAGE_KEY = 'hoesaengtoktok-checklist-v1';
  var checkedSet = {};

  function loadChecklist() {
    try {
      var raw = localStorage.getItem(CHECK_STORAGE_KEY);
      if (!raw) return;
      var arr = JSON.parse(raw);
      if (Array.isArray(arr)) {
        arr.forEach(function (id) { if (typeof id === 'string') checkedSet[id] = true; });
      }
    } catch (e) { /* 저장 불가 환경 무시 */ }
  }

  function saveChecklist() {
    try {
      localStorage.setItem(CHECK_STORAGE_KEY, JSON.stringify(Object.keys(checkedSet)));
    } catch (e) { /* 무시 */ }
  }

  function renderChecklist() {
    var wrap = document.getElementById('checklist-groups');
    if (!wrap) return;
    wrap.innerHTML = CHECKLIST.map(function (group) {
      var items = group.items.map(function (it) {
        var id = 'chk-' + it.id;
        return '<label class="check-item" for="' + id + '">' +
          '<input type="checkbox" id="' + id + '" data-check="' + it.id + '"' + (checkedSet[it.id] ? ' checked' : '') + '>' +
          '<span>' + it.text + '</span></label>';
      }).join('');
      return '<div class="check-group"><h3>' + group.title + ' <span class="group-count" data-group-count="' + group.id + '"></span></h3>' + items + '</div>';
    }).join('');
    updateChecklistProgress();
  }

  function updateChecklistProgress() {
    var total = 0;
    var done = 0;
    CHECKLIST.forEach(function (group) {
      var gd = 0;
      group.items.forEach(function (it) {
        total++;
        if (checkedSet[it.id]) { done++; gd++; }
      });
      var c = document.querySelector('[data-group-count="' + group.id + '"]');
      if (c) c.textContent = gd + ' / ' + group.items.length;
    });
    var p = total ? Math.round((done / total) * 100) : 0;
    var fill = document.getElementById('check-progress-fill');
    if (fill) fill.style.width = p + '%';
    var bar = document.getElementById('check-progress');
    if (bar) {
      bar.setAttribute('aria-valuenow', String(p));
      bar.setAttribute('aria-valuetext', total + '개 중 ' + done + '개 완료');
    }
    setText('check-progress-text', done + ' / ' + total + ' 완료 (' + p + '%)');
  }

  function setupChecklist() {
    loadChecklist();
    renderChecklist();

    var groups = document.getElementById('checklist-groups');
    if (groups) {
      groups.addEventListener('change', function (e) {
        var t = e.target;
        if (!t || !t.matches || !t.matches('input[type="checkbox"][data-check]')) return;
        if (t.checked) checkedSet[t.getAttribute('data-check')] = true;
        else delete checkedSet[t.getAttribute('data-check')];
        saveChecklist();
        updateChecklistProgress();
      });
    }

    var resetBtn = document.getElementById('check-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        var ok = window.confirm('체크한 내용을 모두 지울까요?');
        if (!ok) return;
        checkedSet = {};
        try { localStorage.removeItem(CHECK_STORAGE_KEY); } catch (e) { /* 무시 */ }
        renderChecklist();
      });
    }

    var printBtn = document.getElementById('check-print');
    if (printBtn) {
      printBtn.addEventListener('click', function () { window.print(); });
    }
  }

  /* =====================================================================
     9. 5번 목록 — 회생 꿀팁 · 2027년 참고사항 · 셀프 신청
     ---------------------------------------------------------------------
     모든 항목은 웹 검색으로 공식 자료·법령·판례를 확인한 사실만 기재.
     ※ 개별 사건의 법률 자문이 아니며, 특정 개인의 사연·사건 수치는 포함하지 않음.
     ===================================================================== */
  var CAT_LABEL = {
    y2027: '2027년 참고사항',
    tip: '실전 회생 꿀팁',
    self: '셀프 신청'
  };

  var TIPS = [
    /* ------------------------- 2027년 참고사항 ------------------------- */
    {
      id: 'y2027-living', cat: 'y2027', tone: 'ok', badge: '확정',
      title: '2027년 기본 생계비(중위소득 60%) 6.7% 인상 — 1인 1,641,625원',
      summary: '2027년 1월 1일 이후 신청분부터 기준 중위소득이 6.7% 올라 기본 생계비도 함께 오릅니다(2015년 제도 도입 이후 최대 인상률).',
      body: [
        '보건복지부는 2026년 7월 28일 제80차 중앙생활보장위원회에서 2027년 기준 중위소득을 6.7% 인상해 의결했고, 보건복지부고시 제2026-157호(2026-07-29)로 확정·공표했습니다. 2027년 1월 1일부터 적용됩니다.',
        '개인회생 기본 생계비는 「개인회생사건 처리지침」 제7조 제2항에 따라 신청 당시 기준 중위소득의 60%로 산정하는 것이 원칙입니다. 그래서 2027년 1월 1일 이후 신청하면 같은 소득·가구원 수라도 기본 생계비가 커져 가용소득(월 변제금)이 줄어듭니다.'
      ],
      bullets: [
        '2027년 60% 금액(월): 1인 1,641,625원 · 2인 2,688,387원 · 3인 3,430,855원 · 4인 4,157,931원 · 5인 4,837,811원 · 6인 5,477,521원',
        '2026년 대비 증가액: 1인 +103,082원 · 2인 +168,812원 · 3인 +215,433원 · 4인 +261,088원 · 5인 +303,780원 · 6인 +343,950원',
        '주의: 2026년에 이미 접수한 사건은 신청 당시 기준(2026년)이 출발점이라 2027년 인상만으로 생계비가 자동으로 바뀌지는 않습니다.'
      ],
      source: '보건복지부고시 제2026-157호(2026-07-29, 2027-01-01 시행) · 보건복지부 기준 중위소득 연도별 표 · 개인회생사건 처리지침 제7조 제2항',
      links: [
        { label: '보건복지부고시 제2026-157호 (국가법령정보센터)', url: 'https://www.law.go.kr/LSW/admRulInfoP.do?admRulSeq=2100000283464&chrClsCd=010201' },
        { label: '보건복지부 — 기준 중위소득 연도별 표', url: 'https://mohw.go.kr/menu.es?mid=a10708010900' }
      ]
    },
    {
      id: 'y2027-account', cat: 'y2027', tone: 'ok', badge: '확정 · 2027-01-01 시행',
      title: '생계비계좌 250만 원 초과분 ‘분리송금’ 제도 시행',
      summary: '2027년 1월 1일부터 생계비계좌에 한도(250만 원)를 넘는 돈이 들어오면 관리계좌로 나뉘어 들어갑니다. 관리계좌를 지정하지 않으면 전액 반환됩니다.',
      body: [
        '민사집행법 시행령 개정(대통령령 제36748호, 2026-10-13 공포)으로 2027년 1월 1일부터 생계비계좌 ‘분리송금’ 제도가 시행됩니다.',
        '생계비계좌가 개설된 금융기관에 본인 명의 요구불예금계좌 1개를 ‘관리계좌’로 지정해 두면, 잔액·1개월 입금액 한도(각 250만 원)에 이를 때까지는 생계비계좌에, 한도를 넘는 부분은 관리계좌에 자동으로 예치됩니다.',
        '관리계좌를 지정하지 않았거나 관리계좌에 넣을 수 없으면 한도 초과분만 막히는 것이 아니라, 입금을 위해 받은 돈 전액이 입금 지시자에게 반환됩니다. 기존 생계비계좌 이용자도 자동 적용되지 않으므로 2027년 1월 1일 이후 약관 갱신·관리계좌 지정 절차가 필요합니다.'
      ],
      bullets: [
        '주의: 관리계좌는 생계비계좌가 아니라 일반 요구불예금계좌이므로 생계비계좌와 같은 압류금지 보호를 받는다고 보기 어렵습니다.',
        '개인회생을 준비 중이라면 생계비계좌·관리계좌 모두 잔액과 거래내역을 재산목록에 빠짐없이 적어야 합니다.'
      ],
      source: '민사집행법 시행령 제8조 제6·7항(대통령령 제36748호, 2027-01-01 시행) · 법무부 보도자료(2026-10-06)',
      links: [
        { label: '민사집행법 시행령 개정문 (국가법령정보센터)', url: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=291173' }
      ]
    },
    {
      id: 'y2027-incheon', cat: 'y2027', tone: 'ok', badge: '확정 · 인천지법 관할',
      title: '인천지방법원 실무준칙 개정 — 주식·코인 투자 손실금 원칙적 청산가치 제외',
      summary: '2027년 1월 1일부터 인천지법 관할 개인회생에서는 주식·가상화폐 투자 손실금을 원칙적으로 청산가치에 넣지 않고, 청년·한부모·전세사기 피해자 등은 변제기간을 3년 미만으로 단축할 수 있습니다.',
      body: [
        '인천지방법원은 회생·파산 실무준칙을 개정해 2027년 1월 1일부터 시행합니다. 변제기간 단축과 투자 손실금에 관한 개정 규정은 2027년 1월 1일 기준 법원이 처리 중인 기존 개인회생 사건에도 적용됩니다.',
        '주식·가상화폐 투자 손실금은 원칙적으로 청산가치에 반영하지 않습니다(투자 실패를 가장해 재산을 은닉한 경우는 제외). 신청 당시 남아 있는 주식·코인 평가액은 재산으로 반영됩니다.',
        '변제기간을 3년 미만으로 단축할 수 있는 요건도 명시했습니다. 반대로 도박·무분별한 투자 등 불성실한 소비가 있으면 최대 5년까지 정할 수 있습니다.'
      ],
      bullets: [
        '3년 미만 단축 대상: 65세 이상 · 장애 정도가 심한 장애인 · 30세 미만 청년 · 미성년 자녀 2명 이상 양육 · 한부모가족의 부 또는 모 · 전세사기 피해자',
        '주의: 이 준칙은 인천지방법원 관할 사건에 적용됩니다. 서울회생법원은 이미 실무준칙 제408호(2022-07-01 시행)로 투자 손실금을 원칙적으로 청산가치에 넣지 않고 있고, 다른 법원은 기준이 다를 수 있으므로 관할 법원 기준을 확인하세요.'
      ],
      source: '인천지방법원 회생·파산 실무준칙 개정(2027-01-01 시행) · 경기일보 2026-12-27 보도 · 서울회생법원 실무준칙 제408호',
      links: [
        { label: '경기일보 — 인천지법 실무준칙 개정 보도 (2026-12-27)', url: 'https://www.kyeonggi.com/article/20261227580219' }
      ]
    },
    {
      id: 'y2027-seoul-extra', cat: 'y2027', tone: 'warn', badge: '확인 필요',
      title: '서울회생법원 2027년 추가 생계비(주거비·교육비·의료비) 한도는 연말 공지 확인',
      summary: '기본 생계비와 달리 추가 생계비 한도는 서울회생법원 생계비 검토 위원회가 해마다 연말에 새로 의결해 공지합니다. 2027년 한도는 신청 전에 법원 공지를 확인하세요.',
      body: [
        '기본 생계비(중위소득 60%)는 보건복지부 고시를 따라 오르지만, 추가 생계비(주거비·미성년 자녀 교육비·의료비)의 항목별 한도는 서울회생법원 생계비 검토 위원회가 해마다 의결해 1월 1일부터 적용합니다. 2026년분 의결사항은 2025-12-31에 공지됐습니다.',
        '2026년 기준(서울) 추가 주거비 한도 예시는 1인 월 589,208원, 4인 월 1,510,789원입니다. 미성년 자녀 교육비는 자녀 1인당 월 20만 원, 특수교육은 월 50만 원까지 추가 인정됩니다.',
        '2027년 한도는 이 글 작성 시점(2026-12-29) 기준 공지가 확인되지 않았습니다. 2027년 1월 1일 이후 신청한다면 서울회생법원 홈페이지 ‘새소식’에서 2027년도 생계비 검토 위원회 의결사항을 직접 확인하세요.'
      ],
      source: '서울회생법원 「2026년도 생계비 검토 위원회 의결사항 안내」(2025-12-31) · 서울회생법원 실무준칙 제405호 제3조',
      links: [
        { label: '서울회생법원 새소식 (생계비 검토 위원회 의결사항 공지)', url: 'https://slb.scourt.go.kr/' }
      ]
    },

    /* ------------------------- 실전 회생 꿀팁 ------------------------- */
    {
      id: 'tip-irp', cat: 'tip', tone: 'info', badge: '법령 · 판례',
      title: '퇴직금·IRP는 해지·출금 전에 꼭 확인하세요',
      summary: '퇴직연금(IRP 포함) 급여를 받을 권리는 법으로 양도·압류가 금지됩니다. 해지해 일반 계좌로 옮기면 그 돈은 압류 대상이 될 수 있습니다.',
      body: [
        '근로자퇴직급여 보장법 제7조 제1항은 퇴직연금제도의 급여를 받을 권리를 양도·압류하거나 담보로 제공할 수 없다고 정합니다.',
        '대법원은 2014. 1. 23. 선고 2013다71180 판결에서 퇴직연금채권은 전액 압류가 금지된다고 판시했습니다(민사집행법 제246조 제1항 제4호의 1/2 규정보다 퇴직급여법이 우선하는 특별법 관계). 고용노동부 상담 답변도 퇴직 후 IRP 계정으로 입금된 퇴직연금 급여와 운용수익은 전액 압류 금지이지만, IRP를 해지해 일반 예금계좌로 이전된 돈은 압류 대상이 된다고 안내합니다.',
        '개인회생 재산목록에는 있는 그대로 적되, 해지·출금 여부는 법원·회생위원 또는 법률 전문가와 먼저 확인하세요. 해지 시점에 따라 청산가치 반영 여부가 달라질 수 있습니다.'
      ],
      source: '근로자퇴직급여 보장법 제7조 · 대법원 2014. 1. 23. 선고 2013다71180 판결 · 고용노동부 인터넷상담 답변',
      links: [
        { label: '근로자퇴직급여 보장법 제7조 (국가법령정보센터)', url: 'https://www.law.go.kr/법령/근로자퇴직급여보장법' },
        { label: '대법원 2013다71180 판결 (국가법령정보센터)', url: 'https://www.law.go.kr/LSW/precInfoP.do?precSeq=172533' }
      ]
    },
    {
      id: 'tip-liquidation', cat: 'tip', tone: 'info', badge: '청산가치 보장',
      title: '36개월 vs 60개월을 가르는 ‘청산가치 보장 원칙’ 쉽게 이해하기',
      summary: '변제기간은 원칙 3년이지만, 변제금의 현재가치가 청산가치(파산 시 배당받을 금액)보다 적으면 인가되지 않습니다. 이 비교에서 36개월이냐 60개월이냐가 갈립니다.',
      body: [
        '채무자회생법 제614조 제1항 제4호는 변제계획 인가결정일을 기준으로 평가한 총변제액이 채무자가 파산할 때 배당받을 총액(청산가치)보다 적지 않아야 인가한다고 정합니다.',
        '제611조 제5항은 변제기간을 변제개시일부터 3년 이내로 하되, 특별한 사정이 있으면 5년을 넘지 않는 범위에서 정할 수 있다고 정합니다. 그래서 재산(청산가치)이 클수록 36개월 안에는 월 변제금을 올려야 하거나, 60개월로 늘려 현재가치를 채워야 합니다.',
        '현재가치는 연 5% 복리할인(라이프니츠식)으로 계산합니다. 예를 들어 월 100만 원을 36개월 내면 명목 합계는 3,600만 원이지만 현재가치는 약 3,337만 원(33.3657 × 100만 원)입니다.'
      ],
      source: '채무자회생법 제611조 제5항·제614조 제1항 제4호 · 서울회생법원 회생위원 직무편람 제5판 라이프니츠 계수',
      links: [
        { label: '채무자회생법 제614조 (국가법령정보센터)', url: 'https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1024710773' }
      ]
    },
    {
      id: 'tip-denominator', cat: 'tip', tone: 'info', badge: '통계 읽기',
      title: '“변제율 20~30%가 많다?” 분모(총 채무) 착시 주의',
      summary: '변제율 = 총 변제금 ÷ 총 채무액. 같은 금액을 갚아도 빚이 클수록 변제율은 작게 보입니다. 낮은 변제율이 더 많이 탕감받았다는 뜻은 아닙니다.',
      body: [
        '예를 들어 36개월 동안 총 2,000만 원을 갚는다면 빚이 5,000만 원일 때 변제율은 40%지만, 2억 원이면 10%, 3억 원이면 약 6.7%로 보입니다. 갚는 돈은 같은데 분모(빚)만 커져도 비율은 떨어집니다.',
        '서울회생법원 「2026년 상반기 개인회생사건 통계조사 결과보고서」(2026-11-19 공개, 개시결정 12,595건)를 보면 채무 총액 중위값은 약 8,996만 원, 변제율 중위값은 34%였습니다. 변제율 50% 미만 69.4%, 10% 미만 6.5%, 원금 전액 변제 6.1%였습니다.',
        '통계는 여러 사건의 분포일 뿐 개인의 기준이 아닙니다. 통계·사례를 볼 때는 변제율만 보지 말고 ‘총 변제금’과 ‘채무 총액’을 함께 보세요. 3번 변제율 착시 비교에서 내 상황을 직접 확인할 수 있습니다.'
      ],
      source: '서울회생법원 「2026년 상반기 개인회생사건 통계조사 결과보고서」(2026-11-19 공개)',
      links: [
        { label: '서울회생법원 — 2026년 상반기 개인도산 통계조사 결과보고서', url: 'https://slb.scourt.go.kr/dcboard/new/DcNewsViewAction.work?cbub_code=000221&gubun=41&seqnum=21399' }
      ]
    },
    {
      id: 'tip-before', cat: 'tip', tone: 'warn', badge: '주의',
      title: '접수 전 피해야 할 행동 — 편파 변제 · 신규 대출 · 재산 은닉·처분',
      summary: '신청 전에 특정 채권자에게만 몰아서 갚거나, 새로 대출·현금서비스를 쓰거나, 재산을 숨기거나 처분하면 인가·면책에 불리할 수 있습니다.',
      body: [
        '변제계획은 ‘공정하고 형평에 맞으며 수행가능’해야 인가됩니다(채무자회생법 제614조 제1항 제2호). 파산의 원인인 사실을 알면서 특정 채권자에게 특별한 이익을 줄 목적으로 한 편파변제는 면책불허가 사유(제651조 제2호, 제564조 제1항 제1호)에 해당할 수 있습니다. 다만 약정대로 정상 상환한 경우와는 구별됩니다(대법원 2008. 12. 29.자 2008마1656 결정 등).',
        '신청 직전에 늘어난 빚은 사용처를 소명해야 하고, 기타생계비 인정 심사에서 최근 6개월 동안 생긴 채무가 총채무의 50%를 넘으면 인정하지 않을 수 있는 등 불이익이 있습니다. 지급불능 상태에서의 추가 차입은 성실성 판단에도 불리할 수 있습니다.',
        '파산재단에 속하는 재산을 은닉·손괴하거나 채권자에게 불이익하게 처분하는 행위는 사기파산죄(제650조 제1항 제1호)에 해당할 수 있고 면책불허가 사유(제564조 제1항 제1호)입니다. 가족 명의 계좌로 돈을 옮기는 것도 재산 은닉으로 보이면 기각 사유(제595조 제7호)가 될 수 있습니다.'
      ],
      bullets: [
        '대신: 신청 전에는 통장·카드 사용을 평소대로 두어 기록이 남게 하고, 사용처 자료를 모아 두세요.',
        '공과금·담보채무 이자 등 정상 상환은 기록을 남기고, 특정 채권자에게 몰아서 갚는 것은 피하세요.'
      ],
      source: '채무자회생법 제564조·제595조·제614조·제650조·제651조 · 대법원 2008. 12. 29.자 2008마1656 결정',
      links: [
        { label: '채무자회생법 제564조(면책허가) (국가법령정보센터)', url: 'https://www.law.go.kr/lsLinkProc.do?joNo=056400&lsClsCd=L&lsNm=%EC%B1%84%EB%AC%B4%EC%9E%90+%ED%9A%8C%EC%83%9D+%EB%B0%8F+%ED%8C%8C%EC%82%B0%EC%97%90+%EA%B4%80%ED%95%9C+%EB%B2%95%EB%A5%A0&mode=11' }
      ]
    },
    {
      id: 'tip-proof', cat: 'tip', tone: 'info', badge: '소명 요령',
      title: '최근 채무·사용처 소명 자료는 날짜순·통장 단위로 묶어 두세요',
      summary: '보정권고에서 가장 자주 지적되는 것은 최근에 늘어난 빚의 사용처와 증빙의 불일치입니다. 이체내역·영수증·계약서를 날짜순으로 정리해 두면 대응이 빨라집니다.',
      body: [
        '부채증명서는 발행일이 신청일부터 2개월 이내인 것이어야 하고, 채권자명·원금·이자가 채권자목록과 일치해야 합니다. 채권자 이름은 약칭이 아닌 정식 명칭으로 적고, 개인 채권자도 주소를 적습니다.',
        '최근 1년(필요 시 그 이상)의 급여·카드·대출 입출금이 보이는 통장 거래내역을 준비하고, 큰 지출은 그날의 이체내역·영수증·계약서를 같은 순서로 묶어 표시하세요. 예: 병원비는 진단서·영수증, 이사비는 계약서·이체내역, 투자 손실은 거래소 거래내역과 입출금 흐름.',
        '채권자 누락은 면책되지 않을 수 있으므로 한국신용정보원 ‘크레딧포유’ 조회서와 부채증명서를 대조하세요. 공과금·통신비·보증·개인 채권처럼 통합 부채증명서에 안 나오는 채무도 따로 챙겨야 합니다.',
        '법원이 정한 보정 기한 안에 내지 않으면 기각될 수 있습니다(채무자회생법 제595조 제2호). 파일 이름을 “01_부채증명서_은행명”처럼 번호를 붙여 두면 제출·보정이 쉽습니다.'
      ],
      source: '채무자회생법 제595조 · 채무자회생규칙 제80조 · 개인회생사건 처리지침(관공서 서류 발급기한 2개월)',
      links: []
    },
    {
      id: 'tip-free', cat: 'tip', tone: 'ok', badge: '무료 상담',
      title: '계약 전에 무료 공공상담부터 활용해 보세요',
      summary: '개인회생은 대리인 없이 직접 신청할 수 있습니다(제589조·제590조). 계약을 고민하기 전에 공공기관의 무료 상담부터 받아 보세요.',
      body: [
        '대한법률구조공단(132): 개인회생·개인파산 법률상담을 무료로 받을 수 있습니다. 공단 상담 결과 개인회생·개인파산 이용이 적정하고 보건복지부 고시 기준 중위소득 125% 이내이면 변호사 대리, 인지대·송달료를 무료 지원하는 제도가 있습니다.',
        '서울금융복지상담센터(1644-0120, 서울시민 대상): 금융복지종합상담으로 채무조정 방안을 안내합니다. 중위소득 125% 이하 서울시민은 공적채무조정 법률지원(변호사 선임) 대상이 될 수 있습니다.',
        '신용회복위원회(1375): 채무조정(워크아웃)과 개인회생·파산 연계 상담을 합니다. 서울회생법원은 법률구조공단·서울금융복지상담센터·신용회복위원회 상담을 거쳐 연계된 사건을 신속 처리하는 지원 제도를 운영합니다.',
        '상담은 무료지만 실제 대리인 선임 보수는 사무소와의 계약으로 정해집니다(법정 기준 없음). 어떤 업무가 포함인지, 법원 실비는 별도인지 서면으로 확인하세요.'
      ],
      source: '대한법률구조공단 · 서울회생법원 유관기관 안내 · 서울금융복지상담센터',
      links: [
        { label: '대한법률구조공단 (전화 132)', url: 'https://www.klac.or.kr/' },
        { label: '서울금융복지상담센터 (전화 1644-0120)', url: 'https://sfwc.welfare.seoul.kr/' },
        { label: '서울회생법원 — 법률구조공단 등 유관기관 안내', url: 'https://slb.scourt.go.kr/rel/guide/support/index_g.jsp' }
      ]
    },

    /* ------------------------- 셀프 신청 ------------------------- */
    {
      id: 'self-flow', cat: 'self', tone: 'info', badge: '절차 한눈에',
      title: '나홀로(셀프) 개인회생 전체 절차 한눈에',
      summary: '서류 준비 → 전자소송 접수 → 금지·중지명령 → 보정권고 대응 → 개시결정 → 채권자집회 → 인가결정 → 변제 → 면책. 대리인 없이 직접 할 수 있습니다.',
      body: [
        '① 자격 확인: 급여소득자·영업소득자로서 무담보 채무 10억 원 이하, 담보부 채무 15억 원 이하(채무자회생법 제579조 제1호)이고 장래 계속·반복될 소득이 있어야 합니다.',
        '② 서류 준비: 개인회생절차개시신청서, 개인회생채권자목록, 재산목록, 수입 및 지출에 관한 목록, 진술서, 주민등록등본·가족관계증명서, 소득·재산 증명서류, 채권자별 부채증명서. 변제계획안은 신청서에 첨부하지 않아도 신청일부터 14일 이내에 제출할 수 있지만(제610조 제1항), 함께 내는 것이 바람직합니다.',
        '③ 접수: 주소지 관할 지방법원 본원(서울은 서울회생법원)에 전자소송포털(ecfs.scourt.go.kr)에서 전자접수하거나 민원실에 방문 접수합니다. 전자소송은 공동인증서·금융인증서가 필요하고, 인지대·송달료는 제출 화면에서 계산·납부합니다.',
        '④ 금지·중지명령 신청: 신청과 함께(또는 직후) 채무자회생법 제593조에 따라 신청해 압류·추심·경매를 개시결정 전까지 멈추게 할 수 있습니다. 인지는 각 2,000원(전자문서 1,800원)입니다.',
        '⑤ 보정권고 대응: 회생위원·법원의 보정권고에 정해진 기한 안에 보정서를 제출합니다. 기한을 넘기거나 서류가 빠지면 개시신청이 기각될 수 있습니다(제595조 제2호).',
        '⑥ 개시결정: 법원은 신청일부터 1개월 이내에 개시 여부를 결정해야 합니다(제596조 제1항). 보정 때문에 실제로는 더 걸릴 수 있습니다.',
        '⑦ 채권자집회 → ⑧ 인가결정: 법원이 변제계획안을 심사하고 채권자집회(서면결의로 갈음하는 경우 있음)를 거쳐 인가 여부를 결정합니다. ⑨ 변제 수행(개시결정 뒤 시작, 변제개시일은 법원이 정함) → ⑩ 면책: 변제계획에 따른 변제를 완료하면 신청 또는 법원 직권으로 면책 결정을 합니다(제624조 제1항).'
      ],
      source: '채무자회생법 제579조·제589조·제590조·제593조·제596조·제610조·제624조 · 대법원 전자민원센터 개인회생 절차안내',
      links: [
        { label: '대법원 전자민원센터 — 개인회생 신청서 작성 안내', url: 'https://www.scourt.go.kr/nm/min_2/min_2_2/min_2_2_2/index.html' }
      ]
    },
    {
      id: 'self-vs', cat: 'self', tone: 'info', badge: '비교',
      title: '셀프 신청 vs 대리인(변호사·법무사) — 무엇이 다를까',
      summary: '셀프는 수임료가 없고, 대리인은 보정 대응과 서류 작성을 맡깁니다. 채무·재산·소명이 복잡할수록 대리인 도움이 나을 수 있습니다.',
      body: [
        '법은 개인회생 신청에 대리인을 반드시 두라고 정하지 않습니다(제589조 서류, 제590조 비용 예납). 셀프든 대리인이든 법원에 내는 실비(인지대·송달료)는 같고, 차이는 대리인 보수(법정 기준 없음, 계약으로 정함)와 서류 작성·보정 대응을 누가 하느냐입니다.',
        '셀프가 맞을 수 있는 경우: 급여소득자로 소득·채무 구조가 단순하고, 채권자 수가 적고, 재산·최근 대출·투자 손실 등 소명할 사안이 적으며, 시간을 들여 직접 확인할 의지가 있을 때.',
        '대리인이 나을 수 있는 경우: 사업·영업소득이 있거나 재산·담보(별제권)가 복잡하고, 최근 대출·카드 사용처·투자 손실 소명이 많거나 채권자 수가 많을 때, 압류·경매가 임박했거나 보정권고에 대응할 시간이 부족할 때.',
        '어느 쪽이든 제출 서류는 사실대로 적어야 합니다. 견적서를 받을 때는 대리인 보수에 법원 실비(인지대·송달료·회생위원 예납금)가 포함인지, 어느 단계(개시·인가·면책)까지 포함인지 확인하세요.'
      ],
      source: '채무자회생법 제589조·제590조 (대리인 필수 규정 없음) · 대한법률구조공단 무료법률구조 안내',
      links: []
    },
    {
      id: 'self-cost', cat: 'self', tone: 'info', badge: '법원 실비',
      title: '법원 실비 — 인지대·송달료 계산 방법 (2026년 12월 확인)',
      summary: '인지대는 30,000원(전자소송 전자문서 제출 시 27,000원)으로 고정이고, 송달료는 (10회분 + 채권자 수 × 8회분) × 1회 단가(2026-07-01부터 5,640원)로 채권자 수에 따라 달라집니다.',
      body: [
        '인지대: 개인회생절차 개시신청서 30,000원(민사소송 등 인지법 제9조 제1항 제3호). 등록사용자가 전자소송에서 전자문서로 제출하면 10분의 9인 27,000원(인지법 제16조)입니다. 금지·중지명령 신청서는 서면 각 2,000원, 전자문서 각 1,800원(채무자회생규칙 제4조 제10호)입니다.',
        '송달료: 기본 10회분 + 채권자 수 × 8회분(송달료규칙 시행 업무처리요령 별표 1). 2026년 7월 1일부터 e-Post 적용 사건의 1회분 단가는 5,640원입니다. 채권자 수는 대출 건수가 아니라 채권자목록에 적히는 채권자 수입니다.',
        '아래는 개시신청 송달료 예시입니다(1회분 5,640원, 전자 인지대 27,000원 포함). 금지명령 전자 인지 1,800원을 더하면 합계가 1,800원 늘어납니다.'
      ],
      bullets: [
        '채권자 1명: 18회분 101,520원 → 인지대 포함 128,520원',
        '채권자 3명: 34회분 191,760원 → 218,760원',
        '채권자 5명: 50회분 282,000원 → 309,000원',
        '채권자 10명: 90회분 507,600원 → 534,600원',
        '채권자 20명: 170회분 958,800원 → 985,800원',
        '주의: 송달료는 예납금이라 남으면 환급됩니다. 외부 회생위원이 선임되면 보수 예납금이 따로 정해질 수 있습니다. 대법원 전자민원센터 안내에는 아직 옛 단가(5,200원) 예시가 남아 있으므로, 전자소송 납부 화면에 표시되는 금액이 최종 기준입니다.'
      ],
      source: '민사소송 등 인지법 제9조·제16조 · 채무자회생규칙 제4조 · 송달료규칙 업무처리요령 별표 1 · 대전고등법원 2026-09-28 공지(1회 5,640원)',
      links: [
        { label: '민사소송 등 인지법 (국가법령정보센터)', url: 'https://www.law.go.kr/법령/민사소송등인지법' },
        { label: '대법원 전자민원센터 — 개인회생 신청 비용 안내', url: 'https://www.scourt.go.kr/nm/min_2/min_2_2/min_2_2_2/index.html' }
      ]
    },
    {
      id: 'self-links', cat: 'self', tone: 'ok', badge: '공식 사이트',
      title: '전자소송·공식 양식 받는 곳 (바로가기)',
      summary: '신청은 전자소송포털(ecfs.scourt.go.kr)에서, 서식은 대법원 전자민원센터와 서울회생법원 민원서식 양식모음에서 내려받습니다.',
      body: [
        '아래 공식 페이지에서 신청서·첨부서류 양식과 작성 안내를 내려받을 수 있습니다. 양식은 반드시 법원 공식 사이트의 최신 버전을 사용하세요.'
      ],
      bullets: [
        '전자소송포털: 사건유형별 절차안내 → 개인파산/회생 → 개인회생, 공통안내 → 양식 및 작성안내 → 양식모음 경로에서 개인회생 양식을 확인합니다.',
        '대법원 전자민원센터: 개인회생 신청자격·첨부서류·작성방법 안내(민원안내 → 양식모음 → 개인회생).',
        '서울회생법원: 민원 → 민원서식 양식모음 → 개인회생. 새소식에서 생계비 검토 위원회 의결사항·통계도 확인합니다.',
        '무료 상담: 대한법률구조공단 132 · 서울금융복지상담센터 1644-0120 · 신용회복위원회 1375'
      ],
      source: '대한민국 법원 전자소송포털 · 대법원 전자민원센터 · 서울회생법원 · 대한법률구조공단 (링크 2026-12-29 확인)',
      links: [
        { label: '대한민국 법원 전자소송포털', url: 'https://ecfs.scourt.go.kr/' },
        { label: '대법원 전자민원센터 — 개인회생 신청서 작성 안내', url: 'https://www.scourt.go.kr/nm/min_2/min_2_2/min_2_2_2/index.html' },
        { label: '서울회생법원 — 민원서식 양식모음 (개인회생)', url: 'https://slb.scourt.go.kr/rel/information/min/MinListAction.work?gubun=25' },
        { label: '서울회생법원', url: 'https://slb.scourt.go.kr/' },
        { label: '대한법률구조공단 (상담 132)', url: 'https://www.klac.or.kr/' },
        { label: '서울금융복지상담센터 (상담 1644-0120)', url: 'https://sfwc.welfare.seoul.kr/' }
      ]
    },
    {
      id: 'self-pitfalls', cat: 'self', tone: 'warn', badge: '보정 주의',
      title: '셀프 신청 시 보정권고에서 자주 막히는 포인트 5가지',
      summary: '재산목록 누락, 부채증명서 불일치, 최근 빚 사용처 소명 부족, 채권자 누락, 기한 내 미제출 — 초보자가 가장 자주 보정받는 지점입니다.',
      body: [
        '① 재산목록 누락: 모든 금융기관 예금(생계비계좌·관리계좌 포함), 보험 해약환급금, 퇴직금·IRP, 차량, 주식·코인 잔고, 전·월세 보증금을 빠짐없이 적습니다. 기억만으로 적지 말고 조회서·잔액증명으로 확인하세요.',
        '② 부채증명서와 채권자목록 불일치: 발행일 2개월 이내 부채증명서를 채권자마다 첨부하고, 채권자명(정식 명칭)·원금·이자·주소를 목록과 똑같이 맞춥니다. 개인 채권자도 주소를 적어야 송달이 됩니다.',
        '③ 최근 1년 안에 생긴 빚·대출의 사용처 소명 부족: 이체내역·영수증·계약서로 돈이 어떻게 쓰였는지 보여 줍니다. 신청 직전에 늘어난 빚은 특히 집중 점검 대상입니다.',
        '④ 채권자 누락·다른 사람 명의 계좌: 한국신용정보원 크레딧포유 조회서와 추심 통지를 대조해 채권자를 빠뜨리지 않아야 합니다(악의로 누락한 채권은 면책되지 않을 수 있음). 가족 명의 계좌로 돈을 옮긴 흐름은 재산 은닉으로 보일 수 있습니다.',
        '⑤ 기한 내 미제출: 보정권고에 정한 기한 안에 내지 않으면 개시신청이 기각될 수 있습니다(제595조 제2호). 전자소송 알림(문자·이메일)을 놓치지 말고 정해진 기한을 달력에 적어 두세요.'
      ],
      source: '채무자회생법 제595조·제624조 · 채무자회생규칙 제80조 · 개인회생사건 처리지침',
      links: []
    }
  ];

  var activeFilter = 'all';

  function renderTips() {
    var list = document.getElementById('tip-list');
    if (!list) return;
    list.innerHTML = '';

    TIPS.forEach(function (tip) {
      var card = document.createElement('article');
      card.className = 'tip-card';
      card.dataset.cat = tip.cat;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tip-toggle accordion-toggle';
      btn.id = 'tip-btn-' + tip.id;
      btn.setAttribute('aria-expanded', 'false');
      btn.setAttribute('aria-controls', 'tip-body-' + tip.id);

      var inner = document.createElement('span');
      inner.className = 'tip-toggle-inner';

      var meta = document.createElement('span');
      meta.className = 'tip-meta';
      var cat = document.createElement('span');
      cat.className = 'tip-cat';
      cat.textContent = CAT_LABEL[tip.cat];
      var badge = document.createElement('span');
      badge.className = 'tip-badge tip-badge--' + (tip.tone || 'info');
      badge.textContent = tip.badge;
      meta.appendChild(cat);
      meta.appendChild(badge);

      var title = document.createElement('span');
      title.className = 'tip-title';
      title.textContent = tip.title;

      var summary = document.createElement('span');
      summary.className = 'tip-summary';
      summary.textContent = tip.summary;

      inner.appendChild(meta);
      inner.appendChild(title);
      inner.appendChild(summary);

      var chev = document.createElement('span');
      chev.className = 'chevron';
      chev.setAttribute('aria-hidden', 'true');

      btn.appendChild(inner);
      btn.appendChild(chev);
      card.appendChild(btn);

      var body = document.createElement('div');
      body.className = 'tip-body';
      body.id = 'tip-body-' + tip.id;
      body.setAttribute('role', 'region');
      body.setAttribute('aria-labelledby', btn.id);
      body.hidden = true;

      (tip.body || []).forEach(function (p) {
        var el = document.createElement('p');
        el.textContent = p;
        body.appendChild(el);
      });

      if (tip.bullets && tip.bullets.length) {
        var ul = document.createElement('ul');
        tip.bullets.forEach(function (b) {
          var li = document.createElement('li');
          li.textContent = b;
          ul.appendChild(li);
        });
        body.appendChild(ul);
      }

      if (tip.links && tip.links.length) {
        var links = document.createElement('div');
        links.className = 'tip-links';
        tip.links.forEach(function (l) {
          var a = document.createElement('a');
          a.href = l.url;
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.textContent = l.label;
          links.appendChild(a);
        });
        body.appendChild(links);
      }

      if (tip.source) {
        var src = document.createElement('p');
        src.className = 'tip-source';
        var st = document.createElement('strong');
        st.textContent = '근거 · 출처: ';
        src.appendChild(st);
        src.appendChild(document.createTextNode(tip.source));
        body.appendChild(src);
      }

      card.appendChild(body);
      list.appendChild(card);
    });

    updateTipFilter();
  }

  function updateTipFilter() {
    var counts = { all: TIPS.length, y2027: 0, tip: 0, self: 0 };
    TIPS.forEach(function (t) { counts[t.cat]++; });
    document.querySelectorAll('.filter-count').forEach(function (el) {
      var key = el.dataset.count;
      el.textContent = counts[key] !== undefined ? counts[key] : 0;
    });
    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      var active = btn.dataset.filter === activeFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    var list = document.getElementById('tip-list');
    if (!list) return;
    var cards = list.querySelectorAll('.tip-card');
    var visible = 0;
    cards.forEach(function (card) {
      var show = activeFilter === 'all' || card.dataset.cat === activeFilter;
      card.hidden = !show;
      if (show) visible++;
    });
    var empty = list.querySelector('.tip-empty');
    if (!visible) {
      if (!empty) {
        empty = document.createElement('div');
        empty.className = 'tip-empty';
        empty.textContent = '해당 카테고리의 항목이 없습니다.';
        list.appendChild(empty);
      }
    } else if (empty) {
      empty.remove();
    }
  }

  function setupTipFilter() {
    var wrap = document.querySelector('.tip-filter');
    if (!wrap) return;
    wrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeFilter = btn.dataset.filter || 'all';
      updateTipFilter();
    });
  }

  /* =====================================================================
     10. 아코디언 (5번 목록 카드 + 6번 FAQ 공통)
     ===================================================================== */
  function setupAccordion(root) {
    if (!root) return;
    root.addEventListener('click', function (e) {
      var btn = e.target.closest('.accordion-toggle');
      if (!btn || !root.contains(btn)) return;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.hidden = expanded;
      var card = btn.closest('.tip-card, .faq-item');
      if (card) card.classList.toggle('is-open', !expanded);
    });
  }

  /* =====================================================================
     11. 문의 폼 (정적 GitHub Pages: 직접 접수 없음 → 내용 정리 + 복사 안내)
     ===================================================================== */
  var YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@hoesaengtoktok';

  function setupInquiry() {
    var form = document.getElementById('inquiry-form');
    var errEl = document.getElementById('inquiry-error');
    var resultEl = document.getElementById('inquiry-result');
    if (!form || !errEl || !resultEl) return;

    function showError(msg) {
      errEl.textContent = msg;
      errEl.hidden = false;
    }
    function clearError() {
      errEl.textContent = '';
      errEl.hidden = true;
    }

    form.addEventListener('input', clearError);
    form.addEventListener('reset', function () {
      window.setTimeout(clearError, 0);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearError();

      var typeEl = document.getElementById('inquiry-type');
      var titleEl = document.getElementById('inquiry-title');
      var bodyEl = document.getElementById('inquiry-body');
      var emailEl = document.getElementById('inquiry-email');
      var phoneEl = document.getElementById('inquiry-phone');
      var consentEl = document.getElementById('inquiry-consent');
      var hpEl = document.getElementById('bot-field');

      var data = {
        type: typeEl.value,
        title: titleEl.value.trim(),
        message: bodyEl.value.trim(),
        email: emailEl.value.trim(),
        phone: phoneEl.value.trim(),
        consent: consentEl.checked
      };

      if (!data.type) { showError('문의 유형을 선택해 주세요.'); typeEl.focus(); return; }
      if (!data.title) { showError('제목을 입력해 주세요.'); titleEl.focus(); return; }
      if (!data.message) { showError('문의 내용을 입력해 주세요.'); bodyEl.focus(); return; }
      if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showError('이메일 주소 형식을 확인해 주세요.'); emailEl.focus(); return;
      }
      if (data.phone && !/^[0-9+\-\s()]{7,20}$/.test(data.phone)) {
        showError('전화번호 형식을 확인해 주세요. (숫자와 - 기호, 회신이 필요할 때만 입력)'); phoneEl.focus(); return;
      }
      if ((data.email || data.phone) && !data.consent) {
        showError('회신 이메일 또는 전화번호를 입력하셨다면 회신 목적 개인정보 이용 동의에 체크해 주세요.'); consentEl.focus(); return;
      }

      /* 스팸 봇(허니팟)에 값이 들어온 경우: 조용히 초기화하고 아무 것도 표시하지 않음 */
      if (hpEl && hpEl.value) { form.reset(); return; }

      showSummary(data);
    });

    function buildCopyText(data) {
      var lines = [
        '[회생톡톡 문의]',
        '문의 유형: ' + data.type,
        '제목: ' + data.title,
        '',
        data.message
      ];
      if (data.email) lines.push('', '회신 이메일: ' + data.email);
      if (data.phone) lines.push('회신 전화: ' + data.phone);
      return lines.join('\n');
    }

    function showSummary(data) {
      var reply = [];
      if (data.email) reply.push('이메일 ' + data.email);
      if (data.phone) reply.push('전화 ' + data.phone);

      resultEl.innerHTML = '';

      var badge = document.createElement('span');
      badge.className = 'result-badge';
      badge.textContent = '전송 전 확인';

      var h4 = document.createElement('h4');
      h4.textContent = '문의 내용을 정리했어요 (아직 전송되지 않음)';

      var dl = document.createElement('dl');
      dl.className = 'result-rows';

      function addRow(k, v) {
        var row = document.createElement('div');
        var dt = document.createElement('dt');
        dt.textContent = k;
        var dd = document.createElement('dd');
        dd.textContent = v;
        row.appendChild(dt);
        row.appendChild(dd);
        dl.appendChild(row);
      }
      addRow('문의 유형', data.type);
      addRow('제목', data.title);
      addRow('내용', data.message);
      addRow('회신 수단', reply.length ? reply.join(' / ') : '입력 안 함 (회신 없이 검토만)');

      var note = document.createElement('p');
      note.className = 'result-note';
      var strong = document.createElement('strong');
      strong.textContent = '안내: ';
      note.appendChild(strong);
      note.appendChild(document.createTextNode(
        '지금은 사이트에서 문의를 직접 접수하지 않습니다(이메일 안내 준비 중). [내용 복사]를 누른 뒤 회생톡톡 유튜브 채널(@hoesaengtoktok)의 댓글이나 커뮤니티 탭에 붙여넣어 주세요. 개별 법률 상담이나 변호사·법무사 알선은 진행하지 않습니다.'
      ));

      var actions = document.createElement('div');
      actions.className = 'form-actions';
      actions.style.marginTop = '12px';

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn--primary';
      copyBtn.textContent = '내용 복사';

      var ytLink = document.createElement('a');
      ytLink.className = 'btn';
      ytLink.href = YOUTUBE_CHANNEL_URL;
      ytLink.target = '_blank';
      ytLink.rel = 'noopener noreferrer';
      ytLink.textContent = '유튜브 채널 열기';

      var status = document.createElement('p');
      status.className = 'field-hint';
      status.setAttribute('role', 'status');
      status.hidden = true;

      function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        return ok;
      }

      copyBtn.addEventListener('click', function () {
        var text = buildCopyText(data);
        function done(ok) {
          status.hidden = false;
          status.textContent = ok
            ? '복사 완료! 유튜브 채널(@hoesaengtoktok) 댓글이나 커뮤니티 탭에 붙여넣어 주세요.'
            : '자동 복사가 안 되면 위 내용을 길게 눌러 직접 복사해 주세요.';
          copyBtn.textContent = ok ? '복사됨 ✓' : '다시 복사';
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
        } else {
          done(fallbackCopy(text));
        }
      });

      var again = document.createElement('button');
      again.type = 'button';
      again.className = 'btn';
      again.id = 'inquiry-again';
      again.textContent = '새 문의 작성';
      again.addEventListener('click', function () {
        form.reset();
        clearError();
        form.hidden = false;
        resultEl.hidden = true;
        resultEl.innerHTML = '';
        var t = document.getElementById('inquiry-type');
        if (t) t.focus();
      });

      actions.appendChild(copyBtn);
      actions.appendChild(ytLink);
      resultEl.appendChild(badge);
      resultEl.appendChild(h4);
      resultEl.appendChild(dl);
      resultEl.appendChild(note);
      resultEl.appendChild(actions);
      resultEl.appendChild(status);
      resultEl.appendChild(again);

      form.hidden = true;
      resultEl.hidden = false;
      resultEl.focus();
    }
  }

  /* =====================================================================
     11-2. 6번 회생톡톡 쇼츠 · 영상 가이드
     ===================================================================== */
  function isValidYouTubeId(id) {
    return typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id);
  }

  function plannedShortCard(item) {
    var card = document.createElement('article');
    card.className = 'video-card video-card--soon';

    var thumb = document.createElement('span');
    thumb.className = 'video-thumb';
    var flag = document.createElement('span');
    flag.className = 'video-flag video-flag--soon';
    flag.textContent = '첫 쇼츠 준비 중';
    var icon = document.createElement('span');
    icon.className = 'video-hero-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '▶';
    var ep = document.createElement('span');
    ep.className = 'video-ep';
    ep.textContent = item.ep;
    thumb.appendChild(flag);
    thumb.appendChild(icon);
    thumb.appendChild(ep);

    var body = document.createElement('span');
    body.className = 'video-body';
    var meta = document.createElement('span');
    meta.className = 'video-meta';
    var tag = document.createElement('span');
    tag.className = 'video-tag';
    tag.textContent = item.tag;
    var state = document.createElement('span');
    state.className = 'video-state';
    state.textContent = '예정';
    meta.appendChild(tag);
    meta.appendChild(state);
    var title = document.createElement('span');
    title.className = 'video-title';
    title.textContent = item.title;
    var summary = document.createElement('span');
    summary.className = 'video-summary';
    summary.textContent = item.summary;
    body.appendChild(meta);
    body.appendChild(title);
    body.appendChild(summary);

    card.appendChild(thumb);
    card.appendChild(body);
    return card;
  }

  function videoCard(item) {
    var card = document.createElement('button');
    card.type = 'button';
    card.className = 'video-card video-card--live';
    card.setAttribute('aria-label', (item.ep ? item.ep + ' ' : '') + (item.title || '회생톡톡 쇼츠') + ' 영상 재생');

    var thumb = document.createElement('span');
    thumb.className = 'video-thumb';
    var img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = '';
    img.src = 'https://i.ytimg.com/vi/' + item.id + '/hqdefault.jpg';
    img.addEventListener('error', function () { img.style.display = 'none'; });
    var flag = document.createElement('span');
    flag.className = 'video-flag';
    flag.textContent = '회생톡톡 쇼츠';
    var icon = document.createElement('span');
    icon.className = 'video-hero-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '▶';
    var ep = document.createElement('span');
    ep.className = 'video-ep';
    ep.textContent = item.ep || '쇼츠';
    thumb.appendChild(img);
    thumb.appendChild(flag);
    thumb.appendChild(icon);
    thumb.appendChild(ep);

    var body = document.createElement('span');
    body.className = 'video-body';
    var meta = document.createElement('span');
    meta.className = 'video-meta';
    if (item.tag) {
      var tag = document.createElement('span');
      tag.className = 'video-tag';
      tag.textContent = item.tag;
      meta.appendChild(tag);
    }
    var state = document.createElement('span');
    state.className = 'video-state';
    state.textContent = '바로 보기';
    meta.appendChild(state);
    var title = document.createElement('span');
    title.className = 'video-title';
    title.textContent = item.title || '회생톡톡 쇼츠';
    var summary = document.createElement('span');
    summary.className = 'video-summary';
    summary.textContent = item.summary || '';
    body.appendChild(meta);
    body.appendChild(title);
    if (item.summary) body.appendChild(summary);

    card.appendChild(thumb);
    card.appendChild(body);
    card.addEventListener('click', function () { openVideoModal(item); });
    return card;
  }

  function openVideoModal(item) {
    var url = 'https://www.youtube.com/watch?v=' + item.id;
    var dlg = document.getElementById('video-modal');
    if (!dlg || typeof dlg.showModal !== 'function') {
      window.open(url, '_blank', 'noopener');
      return;
    }
    var frame = document.getElementById('video-frame');
    if (frame) {
      frame.innerHTML = '';
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + item.id + '?autoplay=1&rel=0';
      iframe.title = (item.ep ? item.ep + ' ' : '') + (item.title || '회생톡톡 쇼츠');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('loading', 'lazy');
      frame.appendChild(iframe);
    }
    var modalTitle = document.getElementById('video-modal-title');
    if (modalTitle) modalTitle.textContent = (item.ep ? item.ep + ' · ' : '') + (item.title || '회생톡톡 쇼츠');
    var link = document.getElementById('video-modal-link');
    if (link) link.href = url;
    dlg.showModal();
  }

  function setupVideoModal() {
    var dlg = document.getElementById('video-modal');
    if (!dlg) return;
    var closeBtn = document.getElementById('video-modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () { dlg.close(); });
    }
    /* 모달이 닫히면 iframe을 제거해 재생을 멈춤 */
    dlg.addEventListener('close', function () {
      var frame = document.getElementById('video-frame');
      if (frame) frame.innerHTML = '';
    });
    /* 바깥(백드롭) 클릭 시 닫기 */
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
  }

  function renderShorts() {
    var grid = document.getElementById('shorts-grid');
    var statusEl = document.getElementById('shorts-status');
    if (!grid) return;
    grid.innerHTML = '';

    var videos = [];
    if (Array.isArray(YOUTUBE_VIDEOS)) {
      videos = YOUTUBE_VIDEOS.filter(function (v) { return v && isValidYouTubeId(String(v.id || '').trim()); });
    }

    if (!videos.length) {
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.innerHTML = '';
        var badge = document.createElement('span');
        badge.className = 'shorts-badge';
        badge.textContent = '첫 쇼츠 준비 중';
        var msg = document.createElement('span');
        msg.textContent = '곧 이곳에서 40초 핵심 해설 영상을 바로 볼 수 있어요.';
        statusEl.appendChild(badge);
        statusEl.appendChild(msg);
      }
      PLANNED_SHORTS.forEach(function (item) { grid.appendChild(plannedShortCard(item)); });
      return;
    }

    if (statusEl) { statusEl.hidden = true; statusEl.textContent = ''; }
    videos.forEach(function (v) {
      var item = {
        id: String(v.id).trim(),
        ep: v.ep || '',
        title: v.title || '',
        summary: v.summary || '',
        tag: v.tag || ''
      };
      grid.appendChild(videoCard(item));
    });
  }

  /* =====================================================================
     12. 초기화
     ===================================================================== */
  function init() {
    /* 기본 기준 연도: 현재 연도가 2027년이면 2027, 그 밖에는 2026 */
    var cy = new Date().getFullYear();
    state.year = cy >= 2027 ? 2027 : 2026;

    renderLivingTable();
    setText('factor-36', factorTable(36));
    setText('factor-48', factorTable(48));
    setText('factor-60', factorTable(60));

    setupCalcInputs();
    setupAssetInputs();
    setupChecklist();
    renderTips();
    setupTipFilter();
    setupAccordion(document.getElementById('tips'));
    renderShorts();
    setupVideoModal();
    setupAccordion(document.getElementById('contact'));
    setupInquiry();

    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
