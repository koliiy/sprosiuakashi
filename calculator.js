/* Shared Home & Online Calculator, 3-Step Diagnostic Quiz, Case Tabs, Article Filter & Scroll Spy */
(function () {
  var ROMANS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII'];

  var HOME_ARCHETYPES = {
    1: { title: "Код 1 · Архетип Первопроходца и Созидателя", desc: "Мощная сила намерения, способность материализовать идеи и открывать новые пути. Ключевой урок Души: преодолеть сомнения в своей уникальности и научиться действовать из авторской позиции." },
    2: { title: "Код 2 · Архетип Интуиции и Глубинной Эмпатии", desc: "Тонкое считывание людей, дипломатия и чувствование скрытых смыслов. Ключевой урок Души: научиться доверять внутреннему голосу и не растворяться в чужих эмоциях." },
    3: { title: "Код 3 · Архетип Изобилия и Земного Творчества", desc: "Энергия процветания, красоты, созидания и материализации. Ключевой урок Души: разрешить себе принимать деньги и удовольствие от жизни без чувства вины и гиперконтроля." },
    4: { title: "Код 4 · Архетип Мастера и Надёжной Опоры", desc: "Способность превращать хаос в прочную систему, руководить и создавать фундамент. Ключевой урок Души: ослабить жёсткий контроль и перестать тащить всё в одиночку." },
    5: { title: "Код 5 · Архетип Хранителя Знаний и Учителя", desc: "Стремление к глубоким духовным и системным знаниям, способность понятно передавать суть. Ключевой урок Души: преодолеть синдром самозванца и вдохновлять личным примером." },
    6: { title: "Код 6 · Архетип Гармонии и Выбора Сердца", desc: "Раскрытие потенциала через любовь, красоту и честный выбор своего пути. Ключевой урок Души: научиться выбирать сердцем, не завися от чужого одобрения." },
    7: { title: "Код 7 · Архетип Движения и Целеустремлённости", desc: "Высокая динамика, лидерский импульс и способность вести за собой к большим целям. Ключевой урок Души: двигаться к результатам в потоке, а не через борьбу и выгорание." },
    8: { title: "Код 8 · Архетип Кармического Баланса и Причин", desc: "Врождённое понимание причинно-следственных связей судьбы и законов больших денег. Ключевой урок Души: выйти из деления мира на «правильно и неправильно» и отпустить обиды." },
    9: { title: "Код 9 · Архетип Мудреца и Глубинного Света", desc: "Древняя чуткая Душа с глубокой экспертизой и даром исцеляющего присутствия. Ключевой урок Души: не закрываться в одиночестве и смело делиться своей ценностью с миром." },
    10: { title: "Код 10 · Архетип Потока и Доверия Судьбе", desc: "Способность оказываться в нужное время в нужном месте и ловить ветер перемен. Ключевой урок Души: отпустить тревожную суету и научиться слышать подсказки Поля." },
    11: { title: "Код 11 · Архетип Высокого Потенциала и Силы", desc: "Колоссальный энергетический ресурс, харизма и способность трансформировать реальность. Ключевой урок Души: направлять свою мощь на созидание, не подавляя себя и близких." },
    12: { title: "Код 12 · Архетип Нового Видения и Милосердия", desc: "Нестандартный взгляд на мир, тонкое целительство и бережная помощь людям. Ключевой урок Души: выйти из сценария спасательства и жертвенности, научившись ставить себя на первое место." },
    13: { title: "Код 13 · Архетип Трансформации и Обновления", desc: "Способность смело отпускать отжившее, проводить через кризисы и начинать новые циклы. Ключевой урок Души: не держаться за старые формы из страха перемен." },
    14: { title: "Код 14 · Архетип Душевного Баланса и Исцеления", desc: "Тонкий контакт с чувствами, искусством и гармонизацией пространства. Ключевой урок Души: избегать эмоциональных качелей и сохранять внутреннюю золотую середину." },
    15: { title: "Код 15 · Архетип Проявленности и Магнетизма", desc: "Яркая харизма, видение скрытых мотивов людей и притяжение больших финансовых потоков. Ключевой урок Души: принять свою теневую часть и освободиться от созависимых связей." },
    16: { title: "Код 16 · Архетип Духовного Пробуждения", desc: "Способность разрушать ложные иллюзии и выстраивать жизнь на честном духовном фундаменте. Ключевой урок Души: видеть в кризисах точку кратного роста, а не потерю." },
    17: { title: "Код 17 · Архетип Звезды и Вдохновения", desc: "Яркий творческий канал, чувствительность к красоте и дар вдохновлять тысячи людей. Ключевой урок Души: выйти из тени, признать свою уникальность и позволить себе быть видимым." },
    18: { title: "Код 18 · Архетип Глубинного Подсознания и Интуиции", desc: "Сильнейшая связь с тонким планом, снами и быстрой материализацией мыслей. Ключевой урок Души: очистить подсознание от фоновых страхов и тревожных фантазий." },
    19: { title: "Код 19 · Архетип Солнца, Щедрости и Масштаба", desc: "Открытое сердце, лидерское тепло, способность создавать большие проекты и изобилие. Ключевой урок Души: светить без выгорания и чувства вины за свой успех." },
    20: { title: "Код 20 · Архетип Родовой Силы и Пробуждения", desc: "Глубокая связь с родовой системой, яснознание и способность исцелять семейные сценарии. Ключевой урок Души: освободиться от родовых переплетений и жить своей судьбой." },
    21: { title: "Код 21 · Архетип Миротворца и Свободы Границ", desc: "Масштабное мышление, лёгкость в международных проектах и свобода от внутренних рамок. Ключевой урок Души: убрать ограничивающие убеждения и позволить себе глобальный масштаб." },
    22: { title: "Код 22 · Архетип Высшей Свободы и Доверия", desc: "Способность легко начинать с нуля, нестандартно мыслить и жить из внутренней радости. Ключевой урок Души: соединить внутреннюю свободу со взрослой опорой и ответственностью." }
  };

  function calcArcanaCode(d, m, y) {
    var str = '' + d + m + y;
    var sum = 0;
    for (var i = 0; i < str.length; i++) {
      sum += parseInt(str[i], 10);
    }
    while (sum > 22) {
      var temp = 0;
      var s = '' + sum;
      for (var j = 0; j < s.length; j++) {
        temp += parseInt(s[j], 10);
      }
      sum = temp;
    }
    return sum < 1 ? 1 : sum;
  }

  function bindDobCalculator(opts) {
    var form = document.getElementById(opts.formId);
    if (!form) return;
    var dayIn = document.getElementById(opts.dayId);
    var monthIn = document.getElementById(opts.monthId);
    var yearIn = document.getElementById(opts.yearId);
    var errBox = document.getElementById(opts.errId);
    var resBox = document.getElementById(opts.resId);
    var maxYear = new Date().getFullYear();
    if (yearIn) yearIn.max = String(maxYear);

    [dayIn, monthIn, yearIn].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener('input', function () {
        inp.removeAttribute('aria-invalid');
        if (errBox) errBox.classList.remove('visible');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var rawD = dayIn ? dayIn.value.trim() : '';
      var rawM = monthIn ? monthIn.value.trim() : '';
      var rawY = yearIn ? yearIn.value.trim() : '';
      var d = /^\d+$/.test(rawD) ? parseInt(rawD, 10) : NaN;
      var m = /^\d+$/.test(rawM) ? parseInt(rawM, 10) : NaN;
      var y = /^\d+$/.test(rawY) ? parseInt(rawY, 10) : NaN;

      var dayBad = isNaN(d) || d < 1 || d > 31;
      var monthBad = isNaN(m) || m < 1 || m > 12;
      var yearBad = isNaN(y) || y < 1920 || y > maxYear;
      var dt = (!dayBad && !monthBad && !yearBad) ? new Date(y, m - 1, d) : null;
      var isRealDate = !!(dt && dt.getFullYear() === y && dt.getMonth() === (m - 1) && dt.getDate() === d);
      var calendarInvalid = !dayBad && !monthBad && !yearBad && !isRealDate;

      if (dayBad || monthBad || yearBad || !isRealDate) {
        opts.onError();
        if (dayIn) dayIn.setAttribute('aria-invalid', (dayBad || calendarInvalid) ? 'true' : 'false');
        if (monthIn) monthIn.setAttribute('aria-invalid', (monthBad || calendarInvalid) ? 'true' : 'false');
        if (yearIn) yearIn.setAttribute('aria-invalid', yearBad ? 'true' : 'false');
        if (errBox) {
          errBox.textContent = calendarInvalid
            ? 'Такой даты не существует в календаре (проверьте число и месяц, например 30 или 31 февраля).'
            : 'Пожалуйста, укажите корректную дату рождения: день (1–31), месяц (1–12) и год (1920–' + maxYear + ').';
          errBox.classList.add('visible');
        }
        if (resBox) resBox.classList.remove('visible');
        var firstInvalid = (dayBad || calendarInvalid) ? dayIn : (monthBad ? monthIn : yearIn);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      [dayIn, monthIn, yearIn].forEach(function (inp) {
        if (inp) inp.removeAttribute('aria-invalid');
      });
      if (errBox) errBox.classList.remove('visible');

      var sum = calcArcanaCode(d, m, y);
      var item = HOME_ARCHETYPES[sum] || HOME_ARCHETYPES[1];
      var dateFormatted = (d < 10 ? '0' + d : d) + '.' + (m < 10 ? '0' + m : m) + '.' + y;
      var roman = ROMANS[sum] || sum;

      opts.onResult({
        sum: sum,
        roman: roman,
        item: item,
        dateFormatted: dateFormatted
      });

      if (resBox) resBox.classList.add('visible');
      if (typeof window.akashiTrackGoal === 'function') {
        window.akashiTrackGoal('calc_dob', { arcana: sum });
      }
    });
  }

  function focusHeading(container) {
    if (!container) return;
    var heading = container.querySelector('h2, h3');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function copyQuestionsText(btn, text, emptyFallback) {
    if (!btn || !text) return;
    var span = btn.querySelector('span');
    var labelTarget = span || btn;
    var orig = labelTarget.getAttribute('data-orig') || labelTarget.textContent;
    if (!labelTarget.getAttribute('data-orig')) labelTarget.setAttribute('data-orig', orig);
    if (btn._copyTimer) clearTimeout(btn._copyTimer);

    function done() {
      labelTarget.textContent = '✓ Вопросы скопированы в буфер';
      if (typeof window.akashiAnnounce === 'function') window.akashiAnnounce('Список вопросов скопирован в буфер');
      btn._copyTimer = setTimeout(function () {
        labelTarget.textContent = orig;
      }, 3000);
    }
    function fail() {
      labelTarget.textContent = emptyFallback || 'Выделите и скопируйте список вопросов выше';
      if (typeof window.akashiAnnounce === 'function') window.akashiAnnounce('Выделите и скопируйте список вопросов вручную');
      btn._copyTimer = setTimeout(function () {
        labelTarget.textContent = orig;
      }, 3500);
    }
    if (typeof window.akashiCopyText === 'function') {
      window.akashiCopyText(text, done, fail);
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fail);
    } else {
      fail();
    }
  }

  // ─── 1. HOME PAGE WIDGETS (index.html) ───
  if (document.getElementById('home-calc-form') || document.getElementById('tagline-reveal') || document.getElementById('articles-grid')) {
    // 1a. Home FAQ Accordion (.faq-trigger)
    var faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        faqItems.forEach(function (other) {
          other.classList.remove('open');
          var btn = other.querySelector('.faq-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // 1b. Scroll-Scrubbed Tagline Word Opacity Reveal (rAF-throttled)
    var taglineEl = document.getElementById('tagline-reveal');
    if (taglineEl) {
      var words = taglineEl.textContent.trim().split(/\s+/);
      taglineEl.innerHTML = words.map(function (w) {
        return '<span class="tagline-word">' + w + '</span>';
      }).join(' ');
      var wordSpans = taglineEl.querySelectorAll('.tagline-word');
      var taglineTicking = false;

      function updateTaglineReveal() {
        taglineTicking = false;
        var rect = taglineEl.getBoundingClientRect();
        var winH = window.innerHeight || document.documentElement.clientHeight;
        var start = winH * 0.85;
        var end = winH * 0.25;
        var progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
        var activeCount = Math.round(progress * wordSpans.length);
        wordSpans.forEach(function (span, idx) {
          span.classList.toggle('active', idx < activeCount);
        });
      }
      window.addEventListener('scroll', function () {
        if (taglineTicking) return;
        taglineTicking = true;
        window.requestAnimationFrame(updateTaglineReveal);
      }, { passive: true });
      updateTaglineReveal();
    }

    // 1c. Home DOB Calculator
    var currentSoulCodeTitle = '';
    var currentSoulDate = '';

    bindDobCalculator({
      formId: 'home-calc-form',
      dayId: 'home-dob-day',
      monthId: 'home-dob-month',
      yearId: 'home-dob-year',
      errId: 'home-calc-error',
      resId: 'home-calc-result',
      onError: function () {
        currentSoulCodeTitle = '';
        currentSoulDate = '';
      },
      onResult: function (res) {
        currentSoulCodeTitle = res.item.title;
        currentSoulDate = res.dateFormatted;
        var romanEl = document.getElementById('home-calc-roman');
        var symbolEl = document.getElementById('home-calc-symbol');
        var badgeEl = document.getElementById('home-calc-badge');
        var titleEl = document.getElementById('home-calc-title');
        var descEl = document.getElementById('home-calc-desc');
        var ctaEl = document.getElementById('home-calc-cta');
        if (romanEl) romanEl.textContent = res.roman;
        if (symbolEl) symbolEl.textContent = '✦ Старший Аркан ' + res.roman + ' · Вибрация Души';
        if (badgeEl) badgeEl.textContent = 'Дата рождения: ' + res.dateFormatted + ' · Код воплощения: ' + res.sum;
        if (titleEl) titleEl.textContent = res.item.title;
        if (descEl) descEl.textContent = res.item.desc + ' Дата рождения показывает стартовый вектор вашей Души, а конкретные кармические узлы и пути их решения мы разбираем индивидуально в Поле Акаши.';
        if (ctaEl) {
          var tgMsg = 'Здравствуйте, Елена! Рассчитал(а) на сайте свой базовый код Души (' + res.item.title + ', дата рождения ' + res.dateFormatted + '). Хочу записаться на бесплатную диагностику.';
          ctaEl.href = 'https://t.me/sprosiuakashi?text=' + encodeURIComponent(tgMsg);
        }
      }
    });

    // 1d. Home 3-Step Interactive Diagnostic Quiz
    var homeQuizData = {
      money: {
        sphere: 'Деньги и реализация',
        badge: '✦ Диагностика сферы: Финансы и масштаб',
        title: 'Вероятный источник: кармический обет нестяжательства или родовой потолок дохода',
        desc: 'В Хрониках Акаши финансовый потолок чаще всего связан либо со старым обетом Души («большие деньги опасны»), либо с бессознательной лояльностью сценарию лишений в родовой системе.',
        rootQuestion: 'Какой кармический обет или родовой запрет блокирует мой финансовый рост?'
      },
      love: {
        sphere: 'Отношения и семья',
        badge: '✦ Диагностика сферы: Отношения и союз',
        title: 'Вероятный источник: незавершённый кармический контракт или женский сценарий Рода',
        desc: 'Повторяющиеся типажи партнёров и страх близости указывают на незавершённый урок Души из прошлых воплощений или перенятую программу отношений мамы и бабушки.',
        rootQuestion: 'Какой кармический контракт связывает меня с этим сценарием в отношениях?'
      },
      purpose: {
        sphere: 'Предназначение и путь Души',
        badge: '✦ Диагностика сферы: Предназначение и дары',
        title: 'Вероятный источник: блокировка авторского канала Души и страх проявленности',
        desc: 'Ощущение «я живу не свою жизнь» возникает, когда вы переросли старую социальную роль, а память Души зовёт к реализации врождённых талантов и передаче опыта.',
        rootQuestion: 'В чём заключаются главные врождённые дары и задачи моей Души на это воплощение?'
      },
      ancestry: {
        sphere: 'Родовые сценарии и энергия',
        badge: '✦ Диагностика сферы: Энергия и Род',
        title: 'Вероятный источник: системное переплетение и нарушение иерархии в Роду',
        desc: 'Хронический упадок сил и ощущение чужого груза на плечах показывают, что вы бессознательно несёте тяжёлую судьбу или ответственность за кого-то из старших в родовой системе.',
        rootQuestion: 'Чью судьбу или незавершённую боль в родовой системе я сейчас бессознательно замещаю?'
      }
    };

    function buildHomeQuizQuestions(sphereKey, step2Val, step3Val) {
      var info = homeQuizData[sphereKey] || homeQuizData.money;
      var list = [info.rootQuestion];
      var isCycle = step2Val.indexOf('День сурка') !== -1;
      var isWall = step2Val.indexOf('Невидимая стена') !== -1;
      var isBurden = step2Val.indexOf('Чужой груз') !== -1;
      var isFear = step2Val.indexOf('Страх шага') !== -1;

      if (sphereKey === 'purpose' || sphereKey === 'money') {
        if (isFear) {
          list.push('Что блокирует возможность сменить работу?');
          list.push('Что вызывает выгорание и как из него выйти?');
        } else if (isBurden) {
          list.push('Что вызывает выгорание и как из него выйти?');
          list.push('Что блокирует возможность сменить работу?');
        } else if (isWall) {
          list.push('Что блокирует возможность сменить работу и пробить стеклянный потолок?');
          list.push('Что вызывает выгорание и как из него выйти?');
        } else {
          list.push('Что вызывает выгорание и как из него выйти?');
          list.push('Что блокирует возможность сменить работу?');
        }
      } else if (sphereKey === 'love') {
        if (isCycle) {
          list.push('Для какого урока пришли эти отношения и как завершить болезненный цикл?');
        } else if (isWall) {
          list.push('Какой внутренний барьер мешает перейти к тёплому, близкому и взаимному союзу?');
        } else if (isBurden) {
          list.push('Что вызывает эмоциональное выгорание в паре и какую программу Рода я повторяю?');
        } else if (isFear) {
          list.push('Какой страх близости или прошлый опыт блокирует возможность создать счастливую семью?');
        }
        list.push('Что мне важно исцелить, чтобы притянуть гармоничный и зрелый союз?');
      } else {
        list.push('Что вызывает выгорание и как из него выйти?');
        if (isFear) {
          list.push('Что блокирует возможность сменить работу и выйти из родового сценария в свою жизнь?');
        } else {
          list.push('Как снять с плеч чужую ответственность и занять своё законное место в Роду?');
        }
      }

      if (step3Val.indexOf('Около года') !== -1) {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас?');
      } else if (step3Val.indexOf('От 2 до 5 лет') !== -1) {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас, и сдвинуть затяжной потолок?');
      } else if (step3Val.indexOf('Почти всю') !== -1) {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас, и закрыть этот многолетний сценарий?');
      } else {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас, и раскрыть свой истинный потенциал?');
      }

      return list.map(function (q, i) {
        return (i + 1) + '. ' + q;
      });
    }

    var homeQuizState = { step1: 'money', step2: '', step3: '' };
    var qStepLabel = document.getElementById('home-quiz-step-label');
    var qBarFill = document.getElementById('home-quiz-bar-fill');
    var qSteps = [
      document.getElementById('home-q-step-1'),
      document.getElementById('home-q-step-2'),
      document.getElementById('home-q-step-3'),
      document.getElementById('home-q-result')
    ];

    function setHomeQuizStep(idx, moveFocus) {
      qSteps.forEach(function (el, i) {
        if (el) el.classList.toggle('active', i === idx);
      });
      if (idx < 3) {
        if (qStepLabel) qStepLabel.textContent = 'Экспресс-диагностика запроса · Шаг ' + (idx + 1) + ' из 3';
        if (qBarFill) qBarFill.style.width = ((idx + 1) * 33.33) + '%';
      } else {
        if (qStepLabel) qStepLabel.textContent = 'Результат экспресс-диагностики вашего запроса';
        if (qBarFill) qBarFill.style.width = '100%';
      }
      if (moveFocus && qSteps[idx]) focusHeading(qSteps[idx]);
    }

    document.querySelectorAll('[data-home-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var step = parseInt(btn.getAttribute('data-home-step'), 10);
        var val = btn.getAttribute('data-home-val');
        if (step === 1) {
          homeQuizState.step1 = val;
          setHomeQuizStep(1, true);
        } else if (step === 2) {
          homeQuizState.step2 = val;
          setHomeQuizStep(2, true);
        } else if (step === 3) {
          homeQuizState.step3 = val;
          var info = homeQuizData[homeQuizState.step1] || homeQuizData.money;
          var rBadge = document.getElementById('home-res-badge');
          var rTitle = document.getElementById('home-res-title');
          var rDesc = document.getElementById('home-res-desc');
          var rQuest = document.getElementById('home-res-questions');
          var rBtn = document.getElementById('home-res-tg-btn');
          var dynamicQuestions = buildHomeQuizQuestions(homeQuizState.step1, homeQuizState.step2, homeQuizState.step3);

          if (rBadge) rBadge.textContent = info.badge;
          if (rTitle) rTitle.textContent = info.title;
          if (rDesc) rDesc.textContent = info.desc + ' Ваш ключевой маркер («' + homeQuizState.step2 + '») и длительность сценария («' + homeQuizState.step3 + '») показывают, что решение лежит глубже уровня обычной логики.';
          if (rQuest) {
            rQuest.innerHTML = dynamicQuestions.map(function (line) {
              return '<div>' + line + '</div>';
            }).join('');
          }
          if (rBtn) {
            var codePart = currentSoulCodeTitle ? ' Мой код Души: ' + currentSoulCodeTitle + ' (' + currentSoulDate + ').' : '';
            var msg = 'Здравствуйте, Елена! Прошёл(ла) диагностику на сайте.' + codePart + ' Сфера: ' + info.sphere + '. Ощущение: «' + homeQuizState.step2 + '». Длительность: «' + homeQuizState.step3 + '».\nМои вопросы к Полю:\n' + dynamicQuestions.join('\n') + '\nХочу записаться на бесплатную 15–20-минутную диагностику.';
            rBtn.href = 'https://t.me/sprosiuakashi?text=' + encodeURIComponent(msg);
          }
          setHomeQuizStep(3, true);
          if (typeof window.akashiTrackGoal === 'function') {
            window.akashiTrackGoal('quiz_complete');
          }
        }
      });
    });

    document.querySelectorAll('[data-home-back]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetIdx = parseInt(btn.getAttribute('data-home-back'), 10);
        setHomeQuizStep(isNaN(targetIdx) ? 0 : targetIdx, true);
      });
    });

    var qCopyBtn = document.getElementById('home-quiz-copy-btn');
    if (qCopyBtn) {
      qCopyBtn.addEventListener('click', function () {
        var rQuest = document.getElementById('home-res-questions');
        var textToCopy = rQuest ? Array.prototype.map.call(rQuest.children, function (el) { return el.textContent; }).join('\n') : '';
        copyQuestionsText(qCopyBtn, textToCopy);
      });
    }

    var qResetBtn = document.getElementById('home-quiz-reset-btn');
    if (qResetBtn) {
      qResetBtn.addEventListener('click', function () {
        homeQuizState.step1 = 'money';
        homeQuizState.step2 = '';
        homeQuizState.step3 = '';
        setHomeQuizStep(0, true);
      });
    }

    // 1e. Case Study Interactive 4-Sphere Tabs (roving tabindex + Arrow/Home/End)
    var caseTabBtns = Array.prototype.slice.call(document.querySelectorAll('.case-tab-btn'));
    var casePanels = document.querySelectorAll('.case-panel');
    function activateCaseTab(btn, moveFocus) {
      var targetId = btn.getAttribute('data-case-target');
      caseTabBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
        b.setAttribute('tabindex', active ? '0' : '-1');
      });
      casePanels.forEach(function (panel) {
        panel.classList.toggle('active', panel.id === targetId);
      });
      if (moveFocus) btn.focus();
    }
    caseTabBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        activateCaseTab(btn, false);
      });
      btn.addEventListener('keydown', function (e) {
        var nextIdx = null;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % caseTabBtns.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + caseTabBtns.length) % caseTabBtns.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = caseTabBtns.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          activateCaseTab(caseTabBtns[nextIdx], true);
        }
      });
    });

    // 1f. Reviews Toggle & Knowledge Base Category Filter
    var reviewsToggleBtn = document.getElementById('toggle-more-reviews');
    var extraReviewCards = document.querySelectorAll('[data-review-extra="true"]');
    if (reviewsToggleBtn && extraReviewCards.length) {
      var reviewsExpanded = false;
      reviewsToggleBtn.addEventListener('click', function () {
        reviewsExpanded = !reviewsExpanded;
        extraReviewCards.forEach(function (card) {
          card.classList.toggle('is-collapsed-more', !reviewsExpanded);
          if (reviewsExpanded) card.classList.add('visible');
        });
        reviewsToggleBtn.setAttribute('aria-expanded', reviewsExpanded ? 'true' : 'false');
        var span = reviewsToggleBtn.querySelector('span');
        if (span) {
          span.textContent = reviewsExpanded
            ? 'Свернуть дополнительные отзывы ↑'
            : 'Показать ещё 3 скриншота отзывов ↓';
        }
      });
    }

    var artFilterBtns = document.querySelectorAll('.art-filter-btn');
    var artCards = document.querySelectorAll('#articles-grid .art-card');
    var artMoreWrap = document.getElementById('articles-more-wrap');
    var artMoreBtn = document.getElementById('toggle-more-articles');
    var articlesExpanded = false;
    var currentArtFilter = 'all';

    function applyArticlesState() {
      artCards.forEach(function (card, idx) {
        var cat = card.getAttribute('data-cat');
        var match = currentArtFilter === 'all' || cat === currentArtFilter;
        card.classList.toggle('is-hidden', !match);
        if (currentArtFilter === 'all') {
          card.classList.toggle('is-collapsed-more', !articlesExpanded && idx >= 6);
        } else {
          card.classList.remove('is-collapsed-more');
        }
        if (match) card.classList.add('visible');
      });
      if (artMoreWrap) artMoreWrap.classList.toggle('is-hidden', currentArtFilter !== 'all');
      if (artMoreBtn) {
        artMoreBtn.setAttribute('aria-expanded', articlesExpanded ? 'true' : 'false');
        var span = artMoreBtn.querySelector('span');
        if (span) {
          span.textContent = articlesExpanded
            ? 'Свернуть список до 6 основных статей ↑'
            : 'Показать все 21 статью базы знаний (+15) ↓';
        }
      }
    }

    artFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentArtFilter = btn.getAttribute('data-art-filter') || 'all';
        artFilterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        applyArticlesState();
      });
    });
    if (artMoreBtn) {
      artMoreBtn.addEventListener('click', function () {
        articlesExpanded = !articlesExpanded;
        applyArticlesState();
      });
    }

    // 1g. Scroll-Spy Active Navigation State
    var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    var spySections = [];
    navLinks.forEach(function (link) {
      var id = link.getAttribute('href').slice(1);
      var sec = document.getElementById(id);
      if (sec) spySections.push({ id: id, el: sec, link: link });
    });

    if (CSS.supports('scroll-target-group: auto')) {
      function syncAriaCurrent() {
        var currentLink = document.querySelector('.nav-links a:target-current');
        navLinks.forEach(function (l) {
          if (l === currentLink) l.setAttribute('aria-current', 'location');
          else l.removeAttribute('aria-current');
        });
      }
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent, { passive: true });
    } else if (spySections.length) {
      var spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          spySections.forEach(function (item) {
            var isActive = item.id === id;
            item.link.classList.toggle('active', isActive);
            if (isActive) item.link.setAttribute('aria-current', 'location');
            else item.link.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });
      spySections.forEach(function (item) { spyObserver.observe(item.el); });

      var heroEl = document.getElementById('top');
      if (heroEl) {
        var heroObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && entry.intersectionRatio > 0.45) {
              navLinks.forEach(function (l) {
                l.classList.remove('active');
                l.removeAttribute('aria-current');
              });
            }
          });
        }, { threshold: 0.45 });
        heroObserver.observe(heroEl);
      }
    }

    // 1h. Scroll Reveal (.reveal -> .visible)
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
      reveals.forEach(function (el) { observer.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('visible'); });
    }
  }

  // ─── 2. DEDICATED CALCULATOR PAGE WIDGETS (hroniki-akashi-raschet-online.html) ───
  if (document.getElementById('dob-calc-form') || document.getElementById('diagnostic-quiz')) {
    var calculatedArcana = '';
    var onlineQuizState = { key: 'money', sphere: '', symptomKey: 'cycle', symptom: '', duration: '' };

    var sphereRootQuestions = {
      money: 'Какой кармический обет или родовой запрет удерживает мой финансовый потолок?',
      love: 'Какой кармический контракт стоит за повторяющимся сценарием в отношениях?',
      purpose: 'Каковы главные врождённые дары и миссия моей Души на текущее воплощение?',
      ancestry: 'Чью судьбу в родовой системе я бессознательно замещаю?'
    };

    function buildOnlineQuizQuestions(state) {
      var root = sphereRootQuestions[state.key] || sphereRootQuestions.money;
      var list = [root];

      if (state.key === 'purpose' || state.key === 'money') {
        if (state.symptomKey === 'fear') {
          list.push('Что блокирует возможность сменить работу?');
          list.push('Что вызывает выгорание и как из него выйти?');
        } else if (state.symptomKey === 'burden') {
          list.push('Что вызывает выгорание и как из него выйти?');
          list.push('Что блокирует возможность сменить работу?');
        } else if (state.symptomKey === 'wall') {
          list.push('Что блокирует возможность сменить работу и пробить стеклянный потолок?');
          list.push('Что вызывает выгорание и как из него выйти?');
        } else {
          list.push('Что вызывает выгорание и как из него выйти?');
          list.push('Что блокирует возможность сменить работу?');
        }
      } else if (state.key === 'love') {
        if (state.symptomKey === 'cycle') {
          list.push('Для какого урока приходят эти отношения и как завершить повторяющийся цикл?');
        } else if (state.symptomKey === 'wall') {
          list.push('Какой внутренний барьер мешает перейти к тёплому и взаимному союзу?');
        } else if (state.symptomKey === 'burden') {
          list.push('Что вызывает эмоциональное выгорание в паре и какую программу Рода я повторяю?');
        } else {
          list.push('Какой страх близости или прошлый опыт блокирует создание счастливой семьи?');
        }
        list.push('Как завершить старый урок и открыть пространство для гармоничного союза?');
      } else {
        list.push('Что вызывает выгорание и как из него выйти?');
        if (state.symptomKey === 'fear') {
          list.push('Что блокирует возможность сменить работу и выйти из родового сценария в свою жизнь?');
        } else {
          list.push('Как вернуть чужой груз и восстановить поток собственной жизненной силы?');
        }
      }

      if (state.duration.indexOf('До 1 года') !== -1) {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас?');
      } else if (state.duration.indexOf('От 2 до 5 лет') !== -1) {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас, и сдвинуть затяжной потолок?');
      } else if (state.duration.indexOf('Почти всю') !== -1) {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас, и закрыть этот многолетний сценарий?');
      } else {
        list.push('Как выйти из того состояния, в котором нахожусь сейчас, и раскрыть свой истинный потенциал?');
      }

      return list.map(function (q, i) {
        return (i + 1) + '. ' + q;
      }).join('<br>');
    }

    window.selectQuiz = function (step, keyOrVal, label) {
      var pLabel = document.getElementById('quiz-progress-label');
      var pFill = document.getElementById('quiz-bar-fill');
      var step1 = document.getElementById('quiz-step-1');
      var step2 = document.getElementById('quiz-step-2');
      var step3 = document.getElementById('quiz-step-3');
      var stepRes = document.getElementById('quiz-step-result');

      if (step === 1) {
        onlineQuizState.key = keyOrVal;
        onlineQuizState.sphere = label;
        if (step1) step1.classList.remove('active');
        if (step2) step2.classList.add('active');
        if (pLabel) pLabel.textContent = 'Шаг 2 из 3 · Ключевой маркер';
        if (pFill) pFill.style.width = '66.66%';
        focusHeading(step2);
      } else if (step === 2) {
        onlineQuizState.symptomKey = keyOrVal;
        onlineQuizState.symptom = label;
        if (step2) step2.classList.remove('active');
        if (step3) step3.classList.add('active');
        if (pLabel) pLabel.textContent = 'Шаг 3 из 3 · Глубина сценария';
        if (pFill) pFill.style.width = '100%';
        focusHeading(step3);
      } else if (step === 3) {
        onlineQuizState.duration = keyOrVal;
        if (step3) step3.classList.remove('active');
        if (stepRes) stepRes.classList.add('active');
        if (pLabel) pLabel.textContent = 'Диагностический профиль сформирован';

        var resTitle = document.getElementById('res-title');
        var resSummary = document.getElementById('res-summary');
        var resBtnTg = document.getElementById('res-btn-tg');
        if (resTitle) resTitle.textContent = 'Фокус для работы: ' + onlineQuizState.sphere;
        var qHtml = buildOnlineQuizQuestions(onlineQuizState);
        var qPlain = qHtml.replace(/<br>/g, '\n');
        if (resSummary) {
          resSummary.innerHTML =
            '<div><strong>Сфера и симптом:</strong> ' + onlineQuizState.sphere + ' · ' + onlineQuizState.symptom + ' (' + onlineQuizState.duration + ')</div>' +
            '<div class="mt-24" id="online-quiz-q-list">' + qHtml + '</div>';
        }
        var codeInfo = calculatedArcana ? ' Мой рассчитанный код Души: ' + calculatedArcana + '.' : '';
        var msg = 'Здравствуйте, Елена! Прошёл(ла) экспресс-тест на сайте.' + codeInfo + ' Мой запрос: ' + onlineQuizState.sphere + ' (' + onlineQuizState.symptom + ', ' + onlineQuizState.duration + ').\nМои вопросы к Полю:\n' + qPlain + '\nХочу записаться на бесплатную диагностику.';
        if (resBtnTg) resBtnTg.href = 'https://t.me/sprosiuakashi?text=' + encodeURIComponent(msg);
        focusHeading(stepRes);
      }
    };

    window.goBackQuiz = function (targetStep) {
      var pLabel = document.getElementById('quiz-progress-label');
      var pFill = document.getElementById('quiz-bar-fill');
      var step1 = document.getElementById('quiz-step-1');
      var step2 = document.getElementById('quiz-step-2');
      var step3 = document.getElementById('quiz-step-3');
      var stepRes = document.getElementById('quiz-step-result');
      if (step1) step1.classList.toggle('active', targetStep === 1);
      if (step2) step2.classList.toggle('active', targetStep === 2);
      if (step3) step3.classList.remove('active');
      if (stepRes) stepRes.classList.remove('active');
      if (targetStep === 1) {
        if (pLabel) pLabel.textContent = 'Шаг 1 из 3 · Фокус сферы';
        if (pFill) pFill.style.width = '33.33%';
        focusHeading(step1);
      } else if (targetStep === 2) {
        if (pLabel) pLabel.textContent = 'Шаг 2 из 3 · Ключевой маркер';
        if (pFill) pFill.style.width = '66.66%';
        focusHeading(step2);
      }
    };

    window.copyOnlineQuizQuestions = function () {
      var qEl = document.getElementById('online-quiz-q-list');
      var btn = document.getElementById('online-quiz-copy-btn');
      if (!qEl || !btn) return;
      var text = qEl.innerText || qEl.textContent || '';
      copyQuestionsText(btn, text);
    };

    window.resetQuiz = function () {
      onlineQuizState = { key: 'money', sphere: '', symptomKey: 'cycle', symptom: '', duration: '' };
      var step1 = document.getElementById('quiz-step-1');
      var step2 = document.getElementById('quiz-step-2');
      var step3 = document.getElementById('quiz-step-3');
      var stepRes = document.getElementById('quiz-step-result');
      if (stepRes) stepRes.classList.remove('active');
      if (step3) step3.classList.remove('active');
      if (step2) step2.classList.remove('active');
      if (step1) step1.classList.add('active');
      var pLabel = document.getElementById('quiz-progress-label');
      var pFill = document.getElementById('quiz-bar-fill');
      if (pLabel) pLabel.textContent = 'Шаг 1 из 3 · Фокус сферы';
      if (pFill) pFill.style.width = '33.33%';
      focusHeading(step1);
    };

    bindDobCalculator({
      formId: 'dob-calc-form',
      dayId: 'dob-day',
      monthId: 'dob-month',
      yearId: 'dob-year',
      errId: 'dob-error',
      resId: 'dob-result',
      onError: function () {
        calculatedArcana = null;
      },
      onResult: function (res) {
        calculatedArcana = res.item.title + ' (' + res.dateFormatted + ')';
        var romanEl = document.getElementById('dob-roman');
        var symbolEl = document.getElementById('dob-symbol');
        var badgeEl = document.getElementById('dob-badge');
        var titleEl = document.getElementById('dob-title');
        var descEl = document.getElementById('dob-desc');
        var ctaEl = document.getElementById('dob-cta');
        if (romanEl) romanEl.textContent = res.roman;
        if (symbolEl) symbolEl.textContent = '✦ Старший Аркан ' + res.roman + ' · Вибрация Души';
        if (badgeEl) badgeEl.textContent = 'Дата рождения: ' + res.dateFormatted + ' · Код воплощения: ' + res.sum;
        if (titleEl) titleEl.textContent = res.item.title;
        if (descEl) descEl.textContent = res.item.desc + ' Дата рождения указывает на стартовую задачу воплощения, а конкретные кармические узлы и пути их решения считываются индивидуально в живом диалоге с проводником.';
        if (ctaEl) {
          var tgText = 'Здравствуйте, Елена! Мой расчёт по дате рождения (' + res.dateFormatted + ') показал: ' + res.item.title + '. Хочу разобрать задачи души и кармические уроки на бесплатной диагностике.';
          ctaEl.href = 'https://t.me/sprosiuakashi?text=' + encodeURIComponent(tgText);
        }
      }
    });
  }
})();
