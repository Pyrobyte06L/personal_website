# AI Evidence — TSIS #01 (Miroslav Sklyar, 24B031107)

**Vibe-coding platform / AI tool:** Claude (claude.ai, agent workspace with file, shell and browser-testing tools). **Model:** Claude Opus 5.5. An independent sub-agent of the same model performed the code review (exchange 8).
**Period:** 2026-12-05, 18:22 – 23:00 (Asia/Almaty). No paid subscription was bought for this task.

Prompts are quoted **exactly** as sent (original language: Russian; an English gloss follows each). Responses are quoted **in full** as the AI wrote them in the chat (screenshots and files that were attached are referenced in square brackets). When a response also delivered files, the files are kept unchanged in the repository (`docs/…`, source code), because they are part of the response.

## AI-use record

| # | Date / time | Type | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|
| 1 | 12-05 18:22 | Planning | Analyse the brief and CV; recommend a stack (FastAPI + React?) | Task breakdown, deliverables, InfinityFree constraints, stack advice | Deadline is the next day; FastAPI impossible on InfinityFree | Backend reduced to PHP; plan for the day | Brief (PDF), InfinityFree forum sources |
| 2 | 12-05 19:25 | Planning / requirements | Answers about myself; tools installed | `01-requirements.md`, `02-content-privacy-ethics.md`, `coursework.md` | Major name in CV differed from transcript | Official name "Computer Systems and Software" used | Transcript, working curriculum, my review |
| 3 | 12-05 19:48 | Design | Desktop design too plain; wanted maths/ML and my Fibonacci tattoo | Golden-ratio concept, hi-fi mockup, animation plan | Spiral crossed the name in the mockup | Fixed in implementation (text inside the arc) | Mockup screenshot, my approval |
| 4 | 12-05 19:53 | Implementation | Exact initial prompt (requirements, design, constraints) | Full project Iteration 1 (`01-initial-prompt.md`, `01-first-output.md`) | 3 defects found by the AI's own browser tests; libraries replaced (D-05) | Fixed before hand-over; D-05 documented | 16 automated AC checks; my local run |
| 5 | 12-05 20:40 | Testing / debugging | kk/fr show English; marker off the curve | Kazakh + French translations, marker fix (`02-defect-fix-translations.md`) | Follow-up: axis label cut, tile word too long | Two more fixes | Key-set script, browser checks, my screenshots |
| 6 | 12-05 21:03 | Implementation | Continue: backend | `contact.php`, schema, config template (`03-backend-contact-api.md`) | — | — | 13 API checks (`tests/api-test-log.md`) |
| 7 | 12-05 21:23 | Debugging (deployment) | Live site is a blank page | Diagnosis steps, then archive upload (`04-deploy-defect-blank-page.md`) | **AI's first hypothesis (CSP) was wrong** | Root cause found from the console + File Manager | Live site, console, DevTools |
| 8 | 12-05 22:40 | Review / refactoring | Independent agentic code review | 15 findings (`05-agentic-review-*.md`) | 1 false positive, 1 wrong fix suggestion | 9 accepted, 4 corrected, 1 partial, 1 rejected | Each finding reproduced; regression tests; PageSpeed 100 × 4 |

---

## Exchange 1 — Planning

**Prompt (exact):**

> Я загрузил тебе в контекст задания по предмету Software Engineering, нам нужно сделать сайт про себя и ещё я загрузил свой CV, чтобы ты понимал +- чем я занимаюсь и что делаю
> Проанализируй пока документ и скажи что нужно именно и как делать, а то там вроде ещё скрины нужно какие-то собирать, документ ещё писать какой-то
> Потом тоже дай инструкции по стеку, что и как использовать, на чём писать лучше всего, бэк и фронт, я думаю может для бэка взять FastAPI, а для фронта React, либо скажи другие хорошие и популярные языки и фреймворки для этого, может быть Go не знаю, в общем сайт должен в конечном итоге получиться прям качественный и хорошим, работа объёмная

*Gloss:* I uploaded the assignment and my CV; explain exactly what is required (screenshots, a document?), and advise on a stack — maybe FastAPI + React, or Go; the site must be high quality.

**Response (complete):**

> ## ⚠️ Сначала главное: срок сдачи — завтра
>
> В документе стоит **DEADLINE: 6 декабря 2026, 23:59:59**. Сейчас 5 декабря, 18:22, то есть у тебя около 30 часов. Пересдачи не будет: работы в неправильном формате или неполные отклоняются. Поэтому ниже всё расписано так, чтобы успеть, без лишнего.
>
> ## Что от тебя хотят
>
> Сайт сам по себе — только половина. В документе прямо сказано: **сайт без инженерных доказательств считается незаконченным**. Оценивают весь процесс: требования → дизайн → код → тесты → ревью → запуск, и каждый шаг должен ссылаться на предыдущий.
>
> ### Что сдаёшь (4 файла)
> Письмо на **kibo.kz.contact.01@gmail.com**, тема **`Software Engineering - TSIS #01 - Sklyar Miroslav`**. На z.aldamuratov@kbtu.kz не отправляй, даже в копию.
>
> | Файл | Что внутри |
> |---|---|
> | `01_Report.pdf` | требования, бэклог, этика, дизайн-решения, диаграммы, трассировка, тесты, доказательства запуска, рефлексия |
> | `02_Source` | ссылка на GitHub: код, README, AGENTS.md, исходники диаграмм, лицензии |
> | `03_AI_Evidence.pdf` | точные промпты и **полные** ответы минимум для 6 обменов с AI плюс твоя оценка |
> | `04_Demo.txt` | HTTPS-ссылка, хеш финального коммита, известные ограничения (без паролей!) |
>
> ### 8 задач, которые проверяют
> 1. **Требования и Agile.** Аудитория, цели, рамки, риски, исключения. **≥8 FR, ≥6 NFR** (отзывчивая вёрстка, usability, a11y, приватность, безопасность, производительность, сопровождаемость). **≥6 user stories** с Given/When/Then. ID вида `FR-01`, `NFR-01`, `US-01`, `AC-01`. Бэклог с приоритетами, **минимум 2 итерации**, что поменялось после каждого чекпоинта.
> 2. **Контент и этика.** Инвентаризация контента на 3 языках (откуда каждое фото, иконка, сертификат и кто владелец). Каждая личная деталь помечена как public, private или omitted. Короткая оценка рисков: овершеринг, копирайт, ложные утверждения, предвзятость сгенерированного текста, безопасность аккаунтов.
> 3. **Дизайн и UML.** Карта сайта, low-fi wireframes (десктоп и мобилка), **1 use-case или sequence диаграмма + 1 component или class диаграмма в PlantUML или Mermaid** (исходник, не картинка). Описание архитектуры, механизма смены языка, хранения данных. **≥2 дизайн-решения с trade-offs**. Лицензия каждой переиспользованной библиотеки.
> 4. **Vibe-coded реализация.** **Сохрани точный первый промпт и первый рабочий результат**, это обязательно. Семантический HTML, контент отдельно от вёрстки. Репозиторий с осмысленными коммитами, README.md, AGENTS.md. Вычистить мусор, плейсхолдеры, выдуманные факты.
> 5. **Три языка.** Казахский, русский, английский: весь контент, меню, кнопки, **сообщения валидации, мета-теги**. Язык переключается с любой страницы, и пользователь остаётся на том же месте. Правильный `lang`, UTF-8, проверка казахских букв (ә, ғ, қ, ң, ө, ұ, ү, һ, і) **на задеплоенном сайте**.
> 6. **Тестирование.** Таблица трассировки AC → тест → результат. **≥12 тестов** (навигация, смена языков, адаптивность, ссылки, формы, a11y, браузеры, ошибки, проверки на проде). Автоматические проверки плюс **ручное тестирование хотя бы с одним человеком**. Ревью безопасности: HTTPS, валидация, секреты, graceful failure, бэкап.
> 7. **AI-workflow и агентное ревью.** ≥6 обменов: планирование, реализация, тестирование, отладка, рефакторинг, ревью. Указать инструмент и модель. Попросить агента сделать ревью кода и задокументировать **≥3 принятых, 1 исправленный и 1 отклонённый совет** с причинами.
> 8. **Деплой.** InfinityFree, бесплатный поддомен, HTTPS. Git tag на релиз. Рефлексия на **400–600 слов**.
>
> ### Скриншоты, которые нужно собрать
> Собирай по ходу работы, потом будет некогда:
> - каждая страница на 3 языках, десктоп и мобилка (DevTools → device mode);
> - адресная строка с замком HTTPS на прод-домене;
> - панель InfinityFree: аккаунт, поддомен, SSL, File Manager с загруженными файлами;
> - отчёты Lighthouse и W3C validator;
> - результат каждого теста (особенно ошибки валидации формы на 3 языках);
> - найденный дефект **до** исправления и **после**;
> - история коммитов и тег на GitHub;
> - ручной тест с другим человеком (фото или скрин, где он проходит сценарий).
>
> ### Содержание сайта (обязательно)
> Главная с приветствием и переключателем языка; образование (KBTU, Computing and Software, твоя школа); пройденные предметы с описаниями; хобби, достижения, внеучебное; проекты; планы на будущее; контакты и короткое privacy statement.
>
> Из твоего CV на сайт хорошо ложатся: победа на Bastau Hackathon и стажировка, проекты (KBTU Study Hub, Bank Marketing, SignText, Research University System), coursework, языки. **Телефон из CV на сайт не ставь**: документ прямо запрещает телефон, адрес, оценки и документы. Для контактов хватит email (лучше вузовского), GitHub и LinkedIn.
>
> ## Стек: FastAPI и Go на хостинге не запустятся
>
> Хостинг обязателен: InfinityFree, покупать ничего нельзя. Это обычный PHP-хостинг. Python там не работает, единственный поддерживаемый серверный язык — PHP, а клиентские языки вроде JavaScript работают нормально. С Node.js то же самое: на бесплатном тарифе его нет. Сейчас там PHP 8.4 на всех бесплатных серверах плюс MySQL.
>
> Поэтому FastAPI, Go и Django отпадают. Хостить бэкенд где-то ещё (Render и т.п.) формально нарушает условие и добавляет CORS, «засыпание» сервера и лишние риски за сутки до дедлайна.
>
> ### Что я рекомендую
>
> **Фронтенд: React + Vite + TypeScript + Tailwind CSS + Framer Motion.** Твой выбор React хороший:
> - `npm run build` даёт папку `dist/` из статических файлов, её просто заливаешь в `htdocs` на InfinityFree;
> - AI-ассистенты генерируют React лучше всего, при дедлайне это важно;
> - Framer Motion даёт анимации, документ их поощряет;
> - i18n: `react-i18next` с тремя JSON-файлами `locales/kk.json`, `ru.json`, `en.json`. Это и есть «контент отдельно от вёрстки».
>
> Язык держи **в URL**: `/kk/projects`, `/ru/projects`, `/en/projects`. При смене языка меняется только префикс, человек остаётся на той же странице (требование задачи 5). При каждой смене обновляй `document.documentElement.lang`, `<title>` и `<meta description>`.
>
> **Бэкенд: один маленький PHP-эндпоинт** `api/contact.php` + таблица MySQL для формы обратной связи. Почему так:
> - форма даёт материал для тестов (валидация, сообщения об ошибках на 3 языках, обработка ошибок) и для раздела безопасности;
> - письма с хостинга не отправляй: PHP mail на InfinityFree сильно ограничен, большая часть сообщений отклоняется. Сохраняй сообщения в MySQL. Это проще и надёжнее;
> - в PHP: prepared statements (PDO), серверная валидация, honeypot-поле от ботов, простой rate limit по IP, пароль от БД в `config.php` вне git (в `.gitignore`).
>
> **Авторизацию не делай.** Она опциональная, а косметический логин без реальной защиты получает 0 баллов. Это время лучше потратить на тесты и отчёт. В отчёте запиши как осознанное исключение из scope.
>
> > Альтернатива: **Astro** собирает отдельную статическую HTML-страницу под каждый язык с правильным `lang` и мета-тегами без JS. Это технически чище для мультиязычного сайта. Но за 30 часов React надёжнее, а сравнение «React SPA vs Astro» можно взять в отчёт как одно из двух дизайн-решений с trade-offs.
>
> ### Подводные камни InfinityFree
> - **SPA-роутинг.** Без `.htaccess` прямой заход на `/ru/projects` даст 404. Нужен rewrite на `index.html` (кроме `/api/`).
> - **SSL** включается в панели и выпускается не мгновенно, иногда это занимает часы. **Создай аккаунт и поддомен сегодня же**, параллельно с остальной работой.
> - У них стоит антибот-проверка через JS-cookie. Из браузера `fetch` на свой же домен работает, но Postman или curl по API получат заглушку. Это нормально, впиши в «известные ограничения».
> - `.htaccess`: редирект HTTP → HTTPS и `AddDefaultCharset UTF-8`.
>
> ### Структура репозитория
> ```
> /
> ├── README.md, AGENTS.md, LICENSE
> ├── docs/
> │   ├── requirements.md      (FR, NFR, US, AC, backlog)
> │   ├── ethics-privacy.md    (инвентаризация, риски)
> │   ├── design.md            (архитектура, решения, trade-offs)
> │   ├── diagrams/*.puml      (use-case/sequence + component)
> │   ├── wireframes/
> │   ├── testing.md           (трассировка, 12+ тестов, дефекты)
> │   ├── ai-log.md            (промпты и ответы)
> │   └── screenshots/
> ├── src/ (React), public/
> ├── api/contact.php, api/schema.sql
> └── .htaccess
> ```
> Всю документацию пиши в Markdown прямо в репо, а в конце склей её в `01_Report.pdf` и `03_AI_Evidence.pdf`.
>
> ## План на ~30 часов
>
> | Когда | Что |
> |---|---|
> | **Сегодня вечер** | Аккаунт и поддомен InfinityFree, запросить SSL. GitHub-репо. Написать requirements.md (FR, NFR, US, AC, backlog) и ethics-privacy.md. Диаграммы и wireframes. AGENTS.md. |
> | **Сегодня ночь / завтра утро** | Первый промпт в AI с требованиями и дизайном (**сохранить дословно**). Итерация 1: каркас, роутинг, i18n, все страницы. Итерация 2: контент на 3 языках, анимации, форма + PHP. |
> | **Завтра день** | Деплой. 12+ тестов на проде, Lighthouse, валидатор. Ручной тест с другом. Агентное ревью → правки. Проверить казахский перевод с носителем (можно с тем же человеком). |
> | **Завтра вечер** | Скриншоты, git tag `v1.0`, рефлексия, сборка PDF, 04_Demo.txt, письмо **до 23:59**. |
>
> Если какие-то из 5 чекпоинтов с преподавателем ты пропустил, всё равно опиши в бэклоге, что менялось между итерациями. Это требование задачи 1.
>
> **Кстати, этот разговор уже можно засчитать как первый AI-обмен (планирование).** Сохрани его целиком. Инструмент — Claude, модель — Claude Opus 5.5.
>
> Если хочешь, следующим шагом я прямо сейчас напишу черновик `requirements.md` (8+ FR, 6+ NFR, 6+ user stories с Given/When/Then, бэклог) и `AGENTS.md` по твоему CV. Потом сделаем первый промпт для генерации сайта. Перевод на казахский и все факты о себе обязательно проверь сам: ты отвечаешь за каждую строку.

**My evaluation:** Useful and correct on the essentials: it found the deadline, the four required files and the InfinityFree restriction that made my FastAPI idea impossible; the hosting facts were backed by InfinityFree forum sources. Not everything held: it expected SSL to take hours (free subdomains already had a certificate) and recommended Tailwind/i18next, which were later replaced (D-05). I also had to correct my own idea of replacing English with French in the next exchange.

---

## Exchange 2 — Requirements (planning)

**Prompt (exact):**

> (base) pyrobyte@MiWiFi-RD13-srv:~/Desktop/3rdYear/PersonalWebsite$ node -v
> v22.23.1
> (base) pyrobyte@MiWiFi-RD13-srv:~/Desktop/3rdYear/PersonalWebsite$ npm -v
> 10.9.8
>
> На счёт вопросов
>
> 1. Да пойдёт
> 2. Напиши что городская была, призовое место к сожалению не смог взять...
> 3. Это олимпиада по программированию да, по типу ICPC, грамот не выдавали, призовые места тоже не брали к сожалению, но участие было, ой и походу было в 2026 году, сначала весной, до лета, а потом осенью, да да, получется так
> 4. У меня есть об официальной окончании курсов, DELF пока не сдавал
> 5. Да, выпуск 2024 пойдёт хорошо
> 6. И давай, отличная идея
>
> Про друга, я не смогу, ну нереально так сделать, а из семьи никто не может протестить сайт

*Gloss:* Node/npm versions; clarifications of facts (city-level olympiad, no prize; KBTU OPEN 2026 spring and autumn, participation only; Alliance Française course certificates, no DELF; class of 2024; protected e-mail is fine); my friend cannot test the site.

**Response (complete):**

> Node стоит, всё отлично. Уточнения записал: KBTU OPEN — 2026, весенний и осенний этапы; Alliance Française — курсы до B1 с сертификатами об окончании.
>
> **Про тестирование с другим человеком.** Предлагаю вариант, который почти ничего не стоит: **обменяться с одногруппником**. У всех на курсе то же самое задание и тот же пункт про ручной тест. Ты 5 минут тестируешь его сайт, он твой, удалённо, просто по ссылке с телефона. Обоим польза. Если совсем никак, в отчёте честно напишем, что ручной тест с другим человеком не проводился, и укажем это в ограничениях. Потеряешь немного баллов, но защищать выдуманный тест на демонстрации гораздо хуже.
>
> Теперь **этап 1**. Пишу требования и документ по контенту и этике.
>
> *[files delivered: `docs/01-requirements.md`, `docs/02-content-privacy-ethics.md` — kept in the repository]*
>
> Этап 1 готов: два файла `01-requirements.md` и `02-content-privacy-ethics.md`. Документацию я пишу на английском, потому что задание на английском. Если преподаватель принимает на русском, скажи, переведу.
>
> **Что внутри, коротко:**
> - **Требования:** аудитория (преподаватель, рекрутеры, приёмные комиссии во Франции), цели, scope и исключения (без логина и фото), ограничения хостинга, 8 рисков. **14 FR и 10 NFR**, **9 user stories с 13 критериями** Given/When/Then, бэклог на 2 итерации.
> - **Раздел «Iteration 0»:** туда записаны реальные изменения, которые мы сделали сегодня (английский вернули, FastAPI заменили на PHP, SSL). Это ровно то, что преподаватель хочет видеть: план поменялся после анализа.
> - **Контент и этика:** таблица всего контента с источниками и лицензиями, классификация каждой личной детали (public/private/omitted), риски (овершеринг, копирайт, ложные утверждения, предвзятость AI-текста, безопасность аккаунтов), способ связи.
>
> **Структура сайта:** Главная, Образование, Проекты (вместе со стажировкой), Активности (достижения, клуб, хобби), Планы, Контакты, плюс Privacy и 404.
>
> ### Чтобы закрыть этап, нужно 2 ответа
>
> 1. **Пройденные предметы.** В CV есть Algorithms and Data Structures, Database Management Systems, Operating Systems, OOP, Machine Learning. Software Engineering ты проходишь сейчас, так что его пометим «в процессе». Какие из этих реально **уже сданы**? И допиши другие сданные, которые хочешь показать (например Web Development, Programming Principles, Discrete Math, Calculus и т.п.).
> 2. **Чекпоинты с преподавателем** (их было 5: требования, дизайн, прототип, качество, запуск). Ты на какие-то ходил и что-то показывал? Если нет, ничего страшного, напишем честно, что работа шла без промежуточных чекпоинтов. Выдумывать фидбек не будем.
>
> И пробеги глазами оба файла, особенно таблицу в §2 второго файла: всё ли тебя устраивает с тем, что публикуем, а что скрываем. Когда ответишь, переходим к **этапу 2: дизайн** (карта сайта, wireframes, UML).

**My evaluation:** The requirements met every count in the brief (14 FR, 10 NFR, 9 stories, 13 ACs) and only used facts I had given. The AI refused my suggestion to just claim a friend had tested the site, which was correct and protected me at the demonstration. In the following exchange I supplied my transcript; the AI found that my CV used a wrong programme name and switched to the official one — a fact I had not noticed myself.

---

## Exchange 3 — Design change

**Prompt (exact):**

> Блин, знаешь, дизайн для телефона мне особо пофиг, а вот для desktop, он выглядит простоват и я хочу что-то больше именно связанное с математикой и ml инжеренирей, у меня даже татуировка есть с кругом фибонначи, ну петля такая. Я хочу тоже чтоб у нас были классные анимации на сайте, уникальный дизайн какой-нибудь

*Gloss:* The desktop design looks too plain; I want something connected to mathematics and ML — I have a Fibonacci-spiral tattoo — with good animations and a unique design.

**Response (complete):**

> Классная идея. Спираль Фибоначчи с твоей татуировки — готовый уникальный символ сайта, и он прямо про математику. Сейчас сделаю hi-fi концепт главной страницы для десктопа, чтобы ты увидел идею, а не читал описание.
>
> *[file delivered: `docs/mockups/home-desktop-concept.png` and its HTML source]*
>
> Вот концепт главной для десктопа, файл `home-desktop-concept.png`. Это статичная картинка. Красными пометками отмечено, где будут анимации.
>
> **Идея: «золотое сечение встречает машинное обучение».**
> - **Весь первый экран — золотой прямоугольник (1 : φ),** разбитый на квадраты Фибоначчи 89, 55, 34, 21, 13, 8… Через них идёт золотая спираль, как на твоей татуировке.
> - **Квадраты служат навигацией.** В самом большом твоё имя и интро. Следующие квадраты — плитки разделов: Projects → Education → Activities → Plans → Contact, каждая следующая меньше в φ раз. Сама раскладка сайта построена по золотому сечению.
> - **Стиль:** тёмно-синий фон, золотой акцент (φ → «golden»), заголовки с засечками, как в научной статье, формулы и номера разделов моноширинным шрифтом (`§2`, `φ ≈ 1.618`), на фоне сетка координат и граф нейросети.
>
> **Анимации:**
> - при загрузке квадраты появляются по очереди 1, 1, 2, 3, 5…, потом спираль рисует себя линией, как будто её чертят;
> - при наведении на плитку её кусок спирали светится, а плитка приподнимается;
> - узлы нейросети на фоне реагируют на курсор, по рёбрам бегут импульсы («forward pass»);
> - **Проекты:** у каждой карточки мини-график loss, который падает при прокрутке;
> - **Образование:** таймлайн нарисован как график функции f(t), семестры отмечены точками;
> - **Активности:** навыки показаны точками в 2D «пространстве эмбеддингов», сгруппированными в кластеры (ML, Web, Systems, Languages).
>
> Всё это отключается, если у человека в системе включено «уменьшить движение». Это пункт доступности из наших требований, преподаватель такое ценит.
>
> Одно замечание к картинке: на концепте спираль перечёркивает твоё имя. На настоящем сайте в зоне текста она будет приглушённой, чтобы текст читался.
>
> Мобилку делаем проще: спираль на фоне, плитки друг под другом. Дизайн-документ я уже обновил, а то, что простой wireframe поменяли на этот концепт по твоему фидбэку, пойдёт в отчёт как реальная итерация дизайна.
>
> Как тебе? Если нравится, пиши «го», и я дам текст первого промпта для генерации кода. Если хочешь поменять цвета (например, вместо золотого бирюзовый или фиолетовый) или что-то ещё, говори сейчас.

**My evaluation:** This exchange turned a generic portfolio into a design that is personal and clearly mine, which also protects against "similar websites" between students. The mockup was generated from real geometry (the tiling and arcs are computed), not drawn by hand. The AI pointed out its own flaw (the spiral crossing my name), and it was fixed in the implementation.

---

## Exchange 4 — Implementation (initial prompt and first output)

**Prompt (exact):** see `docs/ai/01-initial-prompt.md` (unchanged, sent by me at 19:53).

**Response (complete chat text; the code itself is the delivered archive `personal_website_iter1.zip`, i.e. the first commits of the repository):**

> Первая версия готова и проверена. Архив `personal_website_iter1.zip`: весь проект плюс вся документация. На картинке главная на русском, как она выглядит в браузере.
>
> **Что сделано в итерации 1:**
> - Все 8 страниц, 4 языка в URL (`/kk/…`, `/ru/…`, `/en/…`, `/fr/…`); при переключении остаёшься на той же странице.
> - Главная по золотому сечению: квадраты появляются по очереди 1, 1, 2, 3, 5…, потом рисуется спираль, плитки ведут на разделы, на фоне нейросеть реагирует на курсор.
> - Образование: график f(t) и портфолио предметов с вкладками. Проекты: мини-графики loss. Активности: навыки как «эмбеддинги». Планы: шарик скатывается по кривой градиентного спуска. Тёмная и светлая тема, мобильное меню.
> - Тексты на русском и английском. Казахский и французский пока заполнены английскими заглушками, переведём в итерации 2.
>
> **Как я проверял.** Собрал сайт у себя и прогнал в браузере: 16 автоматических проверок критериев приёмки (AC-01…AC-13) прошли, ошибок в консоли нет, горизонтальной прокрутки на 360–1440 px нет. По ходу нашёл и исправил 3 бага: спираль рисовалась наполовину, мобильное меню не закрывало страницу, сдвинутые подписи годов. Всё это записано в `docs/ai/01-first-output.md`, для отчёта это готовый раздел «debugging».
>
> **Одно отличие от промпта.** Вместо React Router, i18next, Tailwind и Motion я написал свой маленький роутер, переводчик и чистый CSS. Причины: у сайта всего 8 простых страниц, итоговый JS весит около 94 KB, и каждую строку ты сможешь объяснить на защите. Это оформлено как дизайн-решение D-05 с плюсами и минусами.
>
> ---
>
> ## Что сделать тебе
>
> **1. Распаковать и запустить:**
> ```bash
> cd ~/Desktop/3rdYear/PersonalWebsite/personal_website
> unzip -o ~/Downloads/personal_website_iter1.zip -d .
> npm install
> npm run dev
> ```
> Открой **http://localhost:5173**. Сайт сам перекинет на `/ru/` или `/en/` в зависимости от языка браузера.
>
> 📸 **Скриншоты:** терминал с `npm run dev` и сайт в браузере, обязательно с адресом `localhost`. Это доказательство, что проект запускается у тебя.
>
> **2. Остановить сервер (`Ctrl+C`) и закоммитить по частям** (осмысленные коммиты оцениваются):
> ```bash
> git add docs/01-requirements.md docs/02-content-privacy-ethics.md docs/content
> git commit -m "docs: add requirements baseline and privacy/ethics review (T1, T2)"
>
> git add docs/03-design.md docs/diagrams docs/wireframes docs/mockups
> git commit -m "docs: add design, Mermaid diagrams, wireframes and hi-fi concept (T3)"
>
> git add package.json package-lock.json vite.config.ts tsconfig.json index.html public src/vite-env.d.ts src/main.tsx src/fonts.ts
> git commit -m "chore: scaffold Vite + React + TypeScript project with .htaccess"
>
> git add src/router src/i18n src/lib src/locales src/App.tsx
> git commit -m "feat: language-prefixed routing and i18n with EN/RU texts"
>
> git add src/components src/pages src/data src/styles
> git commit -m "feat: golden-ratio home, content pages and animations (iteration 1)"
>
> git add README.md AGENTS.md docs/ai docs/screenshots
> git commit -m "docs: add README, AGENTS.md, AI log and iteration 1 screenshots"
>
> git push
> ```
>
> Если `git push` спросит пароль, нужен Personal Access Token, обычный пароль от GitHub не подойдёт. Скажи, если застрянешь.
>
> 📸 Потом пришли вывод `git log --oneline`.
>
> **3. Один вопрос.** Сейчас у всех 4 проектов кнопка ведёт на твой профиль GitHub: настоящие ссылки на репозитории я не знаю, а выдумывать не стал. Скинь ссылки на репо Study Hub, Bank Marketing, SignText и Research University System. Если какой-то приватный, оставим ссылку на профиль.
>
> Как посмотришь сайт, напиши своё мнение в 2–3 предложениях: что нравится, что поменять. Это пойдёт в раздел «оценка студента» в AI Evidence, и с этим же начнём итерацию 2: форма на PHP, казахский и французский.

**My evaluation:** The first output ran on my machine at the first `npm install` (Vite 7.3.8) and looked like the mockup. The AI deviated from my prompt (no React Router / i18next / Tailwind) but said so openly and documented why; I agreed because the code is small enough for me to explain. It also refused to invent repository URLs. Weaknesses I found myself in the next exchange: Kazakh/French were only placeholders (planned) and one plot marker was misplaced (a real bug).

---

## Exchange 5 — Testing and debugging after the first local run

**Prompt (exact):**

> Так, моменты важные, во-первых у сайт нет казахского языка и французского
> На последнем скрине будто бы кружок съехал тупо на слове next
> Пушить я пока ничего не буду, нужно решить эти проблемы

*Gloss:* Important: the site has no Kazakh and French; on the last screenshot the circle at "next" is shifted. I won't push until this is fixed.

**Response (complete):**

> Обе проблемы вижу, разбираю:
>
> 1. **Казахский и французский.** Так было запланировано в первом промпте: в итерации 1 файлы `kk.json` и `fr.json` заполнены английскими заглушками, перевод стоял на итерацию 2. Сейчас делаю полный перевод.
> 2. **Кружки на графике «Планы»** стояли по захардкоженным координатам, а не на самой кривой. Это настоящий баг, исправлю: точки будут вычисляться прямо по линии.
>
> *[files delivered: translated `kk.json`, `fr.json`, fixed `DescentPlot.tsx`, archive `personal_website_iter2.zip`]*
>
> Обе проблемы исправил, новый архив `personal_website_iter2.zip`. На превью `/kk/` и `/fr/plans`.
>
> **1. Казахский и французский.** Это не сломалось: в итерации 1 так и задумывалось, `kk.json` и `fr.json` были английскими заглушками, а перевод стоял в плане на итерацию 2. Сейчас переведено всё: тексты, меню, кнопки, ошибки формы, заголовки вкладок, 404. Официальные английские названия курсов (Programming Principles I и т.п.) оставил на всех языках как в транскрипте, общеобразовательные предметы перевёл. Проверил: во всех 4 файлах одинаковый набор ключей, по-английски остались только имена собственные.
>
> ⚠️ Казахский делал я, а у тебя по нему A2. Пробеги глазами главную на `/kk/`, и если друг-казах сможет хотя бы 5 минут посмотреть одну страницу, это сильно закроет требование «review translations yourself».
>
> **2. Кружок на графике.** Тут был настоящий баг: точки стояли по захардкоженным координатам, а кривая проходила на 13 px выше. Теперь позиции вычисляются по самой кривой (`getPointAtLength`), так что точки всегда лежат на линии при любом размере экрана.
>
> Всё прогнал заново: 16/16 проверок критериев приёмки пройдены, на казахском и французском ошибок нет, горизонтальной прокрутки нет.
>
> **Для отчёта это золото.** Ты сам нашёл дефекты, я исправил, всё задокументировано в `docs/ai/02-defect-fix-translations.md` с твоим сообщением дословно. Это закрывает в AI Evidence обмены типа «testing» и «debugging». Твои скриншоты из этого сообщения я сохранил как доказательства: локальный запуск и дефекты.
>
> ---
>
> ## Что сделать: коммиты в два шага
>
> Чтобы в истории git была видна реальная итерация (версия 1 → нашли баги → исправили), сначала закоммить то, что уже лежит у тебя (итерация 1), а потом наложи исправления. **Пушить можно в самом конце**, это не горит.
>
> **Шаг 1. Закоммитить итерацию 1** (файлы уже у тебя в папке):
> ```bash
> cd ~/Desktop/3rdYear/PersonalWebsite/personal_website
> git add docs/01-requirements.md docs/02-content-privacy-ethics.md docs/content
> git commit -m "docs: add requirements baseline and privacy/ethics review (T1, T2)"
> git add docs/03-design.md docs/diagrams docs/wireframes docs/mockups
> git commit -m "docs: add design, Mermaid diagrams, wireframes and hi-fi concept (T3)"
> git add package.json package-lock.json vite.config.ts tsconfig.json index.html public src/vite-env.d.ts src/main.tsx src/fonts.ts
> git commit -m "chore: scaffold Vite + React + TypeScript project with .htaccess"
> git add src/router src/i18n src/lib src/locales src/App.tsx
> git commit -m "feat: language-prefixed routing and i18n with EN/RU texts"
> git add src/components src/pages src/data src/styles
> git commit -m "feat: golden-ratio home, content pages and animations (iteration 1)"
> git add README.md AGENTS.md docs/ai docs/screenshots
> git commit -m "docs: add README, AGENTS.md, AI log and iteration 1 screenshots"
> ```
>
> **Шаг 2. Наложить исправления и закоммитить их отдельно:**
> ```bash
> unzip -o ~/Downloads/personal_website_iter2.zip -d .
> git add src/locales/kk.json src/locales/fr.json
> git commit -m "feat(i18n): add complete Kazakh and French translations"
> git add src/components/DescentPlot.tsx
> git commit -m "fix(plans): compute step markers from the curve so they lie on it"
> git add docs
> git commit -m "docs: record defect report, fixes and iteration 2 screenshots"
> git log --oneline
> ```
>
> Потом запусти `npm run dev` и проверь `/kk/` и `/fr/plans` у себя. 📸 Пришли скрин `git log --oneline` и одну страницу на казахском.
>
> И ещё жду ссылки на репозитории 4 проектов. Дальше по плану PHP-форма с базой данных и деплой на InfinityFree.

**My evaluation:** The fix for the marker was the right kind of fix (compute positions from the curve instead of moving numbers), and the commits show Iteration 1 → defects → fixes. I checked the Kazakh page myself; the translation reads naturally to me but I am only A2, so a native review remains a limitation. Afterwards I found one more defect (axis label clipped in ru/fr) that the AI had not caught; it was fixed in a small patch.

---

## Exchange 6 — Backend implementation

**Prompt (exact):**

> Теперь всё чётко
> Давай дальше

*Gloss:* Now everything is fine. Let's continue.

**Response (complete):**

> Переходим к бэкенду. Обработчик формы готов и проверен, он в патче `patch_backend.zip`.
>
> **Что внутри и почему так:**
> - `public/api/contact.php` принимает форму. Он проверяет данные **повторно на сервере**: проверке в браузере доверять нельзя, её легко обойти. Ещё в нём:
>   - скрытое поле-ловушка для ботов;
>   - лимит: не больше 3 сообщений за 10 минут с одного IP, причём хранится не сам IP, а его хеш;
>   - защита от SQL-инъекций (prepared statements);
>   - отказ запросам с чужих сайтов.
>
>   Ошибки сервер отдаёт кодами (`email_invalid`), а переводит их уже сайт. Поэтому сообщения об ошибках есть на всех 4 языках.
> - `server/schema.sql` — таблица для сообщений.
> - `server/config.example.php` — шаблон настроек. Настоящий файл с паролем будет **только на сервере**.
>
> **Я проверил у себя 13 сценариев:** пустые поля, неверный email, бот, 4-е сообщение подряд, попытка SQL-инъекции, слишком большой запрос, сообщение на казахском целиком через браузер и т.д. Все прошли, результаты в `docs/tests/api-test-log.md`. Это сразу готовая часть раздела тестирования.
>
> ---
>
> ## Что сделать
>
> **1. Применить патч и закоммитить:**
> ```bash
> cd ~/Desktop/3rdYear/PersonalWebsite/personal_website
> unzip -o ~/Downloads/patch_backend.zip -d .
> echo "config.php" >> .gitignore
> php -l public/api/contact.php 2>/dev/null || true
> git add .gitignore public/api server
> git commit -m "feat(api): add contact endpoint with validation, honeypot and rate limit"
> git add README.md AGENTS.md docs
> git commit -m "docs: document contact API, deployment steps and API test log"
> ```
> Строка с `echo` добавляет `config.php` в `.gitignore`, чтобы файл с паролем никогда случайно не попал в git.
>
> **2. Создать базу данных:**
> 1. InfinityFree → аккаунт `if0_43620703` → **MySQL Databases**.
> 2. Имя: `portfolio` → **Create Database**.
> 3. Рядом с созданной базой нажми **phpMyAdmin**, откроется новая вкладка.
> 4. Слева выбери свою базу (`if0_43620703_portfolio`) → сверху вкладка **SQL**.
> 5. Открой у себя файл `server/schema.sql`, скопируй весь текст, вставь его в поле и нажми **Go** (или «Вперёд»).
> 6. Слева должна появиться таблица `messages`.
>
> 📸 **Скриншоты:**
> - страница MySQL Databases с созданной базой (**пароль не показывай**);
> - phpMyAdmin, где видна таблица `messages` (вкладка Structure).
>
> Hostname, имя базы и username запиши себе, они понадобятся на следующем шаге. Пароль мне **не присылай**: ты сам впишешь его в `config.php` прямо на сервере.
>
> Как только база будет готова, переходим к деплою: собираем сайт и заливаем его на `24b031107.freedev.app`.

**My evaluation:** The endpoint worked on the live host on the first try (message stored with language, hashed IP and UTC time). The security reasoning was explained well enough that I can defend it. The later review still found two weaknesses in this file (arrays cast to "Array", `display_errors` not disabled), which shows that the AI's own tests did not cover everything.

---

## Exchange 7 — Debugging the blank live page

**Prompt 7a (exact):**

> На счёт congig.php видимо во время скрина он ещё не прогрузился, но щас он весит 257 Б, поэтому норм
> А вот сайт... не работает

**Response 7a (complete):**

> Не страшно, сейчас найдём причину. Белая страница, и адрес не поменялся на `/ru/`: значит, JavaScript сайта вообще не запустился.
>
> **Моя главная гипотеза.** У InfinityFree есть защита от ботов: при первом заходе хостинг подсовывает свою страницу-проверку с JavaScript, который ставит cookie и перезагружает страницу. А в нашем `.htaccess` стоит строгая политика безопасности (Content-Security-Policy), которая запрещает встроенные скрипты. Похоже, она заблокировала скрипт проверки хостинга, и браузер застрял на пустой странице. Проверим за 2 минуты.
>
> ### 1. Посмотреть, что пришло от сервера
> - Нажми **Ctrl+U** (исходный код страницы). 📸 Пришли скрин.
> - Потом **F12** → вкладка **Console** → **Ctrl+Shift+R** (перезагрузка без кеша). 📸 Пришли скрин красных ошибок.
>
> Если в исходном коде видно `aes.js` и что-то вроде `slowAES.decrypt`, а в консоли ошибка про **Content Security Policy**, гипотеза подтвердилась.
>
> ### 2. Быстрый эксперимент (можно сразу)
> 1. File Manager → `htdocs/.htaccess` → **Edit**.
> 2. Найди строку, которая начинается с `Header always set Content-Security-Policy`, и поставь **`#`** в её начало, чтобы она стала комментарием.
> 3. Сохрани и открой сайт заново через **Ctrl+Shift+R**.
>
> Если сайт заработал, причина точно в этом. Тогда я сделаю правильное исправление: перенесу политику безопасности из `.htaccess` прямо в `index.html`. Так она будет защищать наш сайт и не будет мешать проверке хостинга. Пропадать защите насовсем не дадим.
>
> Для отчёта это отличный кейс: на локальной машине всё работало, а на реальном хостинге проявилось ограничение среды. Ровно поэтому задание требует тестировать задеплоенный сайт. Сделай скрины «до» (белая страница я уже сохранил) и «после».

**Prompt 7b (exact):** *(with screenshots of the page source and the console)*

> Я ещё сделал тот шаг с комментом, не помогло

**Response 7b (complete):**

> Спасибо за скрины, по ним теперь всё понятно. Моя первая гипотеза оказалась **неверной**, и это видно по консоли.
>
> **Что на самом деле происходит:**
> - `index.html` приходит правильный (видно по исходному коду).
> - Но на запрос `/assets/index-DIm73ec8.js` и `/assets/index-Crkl9iCs.css` сервер отвечает **HTML-страницей вместо JS и CSS** (`MIME type "text/html"`). Браузер отказывается выполнять HTML как скрипт, поэтому страница белая.
> - Сервер отдаёт HTML на запрос файла, когда **этого файла на сервере нет**: тогда срабатывает наше правило в `.htaccess` «неизвестный путь → index.html». Значит, **содержимое папки `assets/` не загрузилось**. Скорее всего, при перетаскивании папки File Manager создал саму папку, но файлы внутрь не положил.
> - Ошибка про Content-Security-Policy с пометкой «sandbox eval code» — это, скорее всего, скрипт браузерного расширения, на сайт она не влияет. К CSP вернёмся потом, комментарий можно пока оставить.
>
> ## Проверка за 10 секунд
> Открой в браузере **https://24b031107.freedev.app/assets/index-DIm73ec8.js**. Если вместо кода JavaScript видишь HTML или пустую страницу, файла на сервере нет. И загляни в File Manager → `htdocs/assets/`: там должно быть около 40 файлов (`.js`, `.css`, `.woff2`).
>
> ## Исправление: загрузить архивом
> Это надёжнее перетаскивания и заодно гарантирует, что скрытые `.htaccess` тоже попадут:
>
> ```bash
> cd ~/Desktop/3rdYear/PersonalWebsite/personal_website
> npm run build
> cd dist && zip -r ../site-release.zip . && cd ..
> unzip -l site-release.zip | grep -E "htaccess|assets/index"
> ```
> Последняя команда должна показать `.htaccess`, `api/.htaccess` и файлы `assets/index-....js` и `.css`.
>
> Потом в File Manager:
> 1. Зайди в `htdocs`.
> 2. Слева **Upload & Unzip** → выбери `site-release.zip` → загрузи в `htdocs` и согласись на перезапись, если спросит.
> 3. Открой `htdocs/assets/`: файлы должны быть на месте.
>
> `config.php` при этом не пострадает: в архиве его нет, поэтому он останется как есть. Но всё же проверь, что после распаковки он всё ещё весит 257 B.
>
> Потом **Ctrl+Shift+R** на сайте. 📸 Пришли скрин `htdocs/assets` и результат. Этот случай я запишу в отчёт как дефект деплоя: симптом, неверная первая гипотеза, настоящая причина по консоли, исправление. Преподаватель хочет видеть именно такой разбор.

**Prompt 7c (exact):**

> У меня в файле assets лежат только .woff и .woff2 файлы, вообще нет ни .js, ни .css
>
> А что за site-release.zip? У меня нет такого файла

**Response 7c (complete):**

> Подтвердилось: `.js` и `.css` не загрузились, отсюда и белая страница. Шрифты (`.woff`) дошли, а главные файлы сайта нет. Скорее всего, загрузка прервалась на середине.
>
> `site-release.zip` у тебя и не должно быть, пока ты не выполнишь команды: **этот архив создаёт команда `zip`** из моего прошлого сообщения. Она упаковывает всё содержимое `dist/` в один файл, и его потом удобно загрузить на хостинг одним действием.
>
> Выполни по очереди в терминале VSCodium:
> ```bash
> cd ~/Desktop/3rdYear/PersonalWebsite/personal_website
> npm run build
> cd dist && zip -r ../site-release.zip . && cd ..
> unzip -l site-release.zip | grep -E "htaccess|assets/index"
> ```
> После этого файл `site-release.zip` появится в папке проекта, рядом с `package.json`. Последняя команда должна показать примерно такое:
> ```
> .htaccess
> api/.htaccess
> assets/index-....css
> assets/index-....js
> ```
> Если пишет `zip: command not found`, сначала поставь его: `sudo dnf install zip`.
>
> Затем в File Manager:
> 1. Открой `htdocs`.
> 2. Слева **Upload & Unzip** → выбери `site-release.zip` из папки проекта → распаковать в `htdocs`, перезапись разрешить.
> 3. Проверь `htdocs/assets/`: теперь там должны быть `index-....js` и `index-....css`.
> 4. **Ctrl+Shift+R** на сайте.
>
> И чтобы архив случайно не попал в git, добавь его в исключения:
> ```bash
> echo "site-release.zip" >> .gitignore
> ```

**My evaluation:** The most instructive exchange. The AI's first hypothesis was wrong, and I disproved it with the experiment it proposed. It then read the console correctly and asked me to check the server, where I found the real cause. Lesson: an AI explanation is a hypothesis until evidence confirms it. The new release procedure (archive + verified file list) is now in `AGENTS.md`.

---

## Exchange 8 — Agentic code review and refactoring

**Prompt (exact):** `docs/ai/05-agentic-review-prompt.md`
**Response (complete):** `docs/ai/05-agentic-review-response.md`
**Decisions, verification and fixes:** `docs/05-agentic-review.md`

**My evaluation:** The independent reviewer found real problems that our own tests had missed (light-theme contrast 2.9:1, a crash on `/en/constructor`, `robots.txt` served as HTML). It also produced a false positive (missing `.gitignore`, because it read an incomplete copy) and one fix suggestion that would have introduced an accessibility error (marking translated course titles as English). Verifying each finding before applying it was essential. After the fixes PageSpeed reached 100 in all four categories on mobile and desktop.
