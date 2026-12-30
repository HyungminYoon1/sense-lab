# Decision log

## D21 — Optional detailed results, six-kind completion and harder tasks / 2026-10-19

- Context: owner questioned unexplained PACKET JOURNEY navigation, three-kind gallery count despite six tests, numbered memory cues and temporal-test purpose. They explicitly approved optional per-result saves, automatic minimal six-kind completion, preservation of existing records, improved explanation/difficulty and publication after verification.
- Options: persist all six detailed histories automatically; keep three-kind counts with a label; separate optional detail from minimal completion. Chosen: separation. This supersedes the automatic-save/three-kind and memory-only-new-test restrictions of D14/D15/D17/D18, not the static hosting/privacy boundaries.
- Data decision: read legacy v1 history without migration/rewrite; explicit new saves use separate strict v2, 20 per kind / 131072 characters. Legacy deletion remains explicit. Completion stores six kind-to-date entries only, no scores; import actual legacy achievements once and retain an empty marker after explicit reset. Detail deletion and completion reset are independent. No server, account, network or ranking is added.
- Difficulty decision: color starts at level 8 in hard mode; reaction focus mode adds an optional textual wait cue and 1.6–6.5s variable delay while preserving early/held/spam rejection; hearing shuffles nine frequencies and offers two repetitions (18 trials) without raising gain or frequency; pitch hard starts at 15 cents; memory has unnumbered 5x5/4–11 forward and 6x6/6–13 reverse sequences, 650/450ms viewing plus 350ms gaps; temporal hard starts at 3 frames, minimum 1, both dots clear together. Practice modes remain available. Modes lock during a run; saved records carry conditions rather than implying comparable difficulty.
- Rationale: visitors can understand the target skill and choose challenge without compulsory detailed storage or excessive sensory intensity. Offset-order cues no longer answer onset-order questions. Results are game observations, not diagnoses or calibrated sensory thresholds.
- Affected: architecture, README, challenges/app/pitch/temporal, record-model/store, completion/history-view/progress, HTML/CSS, tests and browser verifier; WEB LAB metadata/count text/real preview updated separately.
- Review: failing contract tests precede fixes; synthetic storage, actual browser input with muted audio, CI and public deployment are distinguished in the dated verification report. Actual auditory perception, physical display timing, assistive technology and atomic simultaneous writes are not certified. Old open tabs can still use old code until reloaded; the current app resynchronizes its minimal summary on reopening.

## D20 — Reject absent timing samples without changing stimulus / 2026-10-13

- Context: systematic edge-test expansion is explicitly authorized for this owned app; parent handles release. New executable tests reproduced 2 Node boundary failures.
- Options: trust return without observing effects / ignore absent samples; redesign storage or scientific model; validate the existing boundary and retain original contracts.
- Decision: E01 sparse calibration samples returned a plausible interval/rate; E02 sparse onset gaps returned 16 ms. Both now reject with null. This is pure model boundary coverage: current UI pushes dense arrays, so no ordinary-UI exploit is claimed.
- Rationale: failure reporting and input rejection must match the actual bounded state. No new schema, retention, achievement rule, backend, physics, stimulus or architecture is introduced.
- Affected files: dist/src/temporal-model.js; test/edge-20261013.test.js; tools/browser-edge-20261013.mjs; docs/edge-cases-20261013.md; docs/verification.md; .gitignore (local evidence only).
- Review: [matrix and exact commands](edge-cases-20261013.md). Current UI generates dense frame arrays; this is defensive pure-boundary validation, not an observed user clinical/timing result. Storage readback is synchronous best effort, not atomic multi-tab isolation. Fixtures and local Chrome are distinguished from device/live evidence. Remote CI/live remain NOT_RUN; parent integrates/releases.

## D19 — 재시작 결과와 측정값 읽기 / 2026-10-13

- Context: 자동 구현 승인 범위에서 초기화·취소와 결과 해석을 점검했습니다. 청취 9라운드 종료 후 재시작하면 정답 수는 0인데 세션 요약은 이전 결과였습니다.
- Options: 지난 세션 결과로 계속 표시; 새 테스트의 미완료 상태로 초기화.
- Decision: 청취 재시작 때 session-hearing도 다른 테스트처럼 미완료로 초기화합니다. 기존 DOM/시계 더블에서 실제 9라운드 이벤트를 완료한 뒤 회귀 실패를 먼저 확인했습니다. 반응 중앙값·MAD·범위의 계산 예와 같은 기기/입력 방식 비교, 시간차의 프레임/ms 해석을 UI에 추가합니다.
- Rationale: 현재 실행과 완료 결과가 일치하고, 유효한 큰 지연이나 서로 다른 프레임 간격을 숨기지 않습니다.
- Affected: dist/src/app.js, dist/index.html, test/ui.test.js, tools/browser-audit-20261013.js, docs/verification.md.
- Review: 시드·저장 형식·임상 해석·소리 크기·빛 자극·2초 재시작 간격은 변경하지 않습니다. 오디오 자동 검증은 음소거 또는 무음 더블입니다. 실제 청취/광출력/사람의 반응 능력 증거가 아닙니다.
- Provenance: 200/205/210/215/2900의 중앙값 210/MAD 5는 challenges.js 및 기존 회귀 사례로 확인. 프레임 간격 설명은 [MDN requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)의 화면 갱신 주기와 일치하며 ms 예는 단순 간격 계산입니다.

## D18 — Temporal-order alternative to periodic flicker (2026-10-12)

- Context: owner requests a CFF-like experiment and explicitly permits a similar task; approves publication after validation.
- Options: a high-rate full-field strobe with hardware/clinical limits; remove the request; finite randomized temporal-order trials.
- Decision: twelve trials with two neutral 34px dots, each shown once for ten frames. Differences 12–1 frames, two-hit/one-miss adaptive staircase, random side/wait, deliberate consent/start, minimum 2s between trial starts (not reset by cancel/new-test). Thirty-frame estimate before each trial; reject unstable calibration and onset/display gaps. No red, periodic flicker, full-screen mode, automatic next trial or clinical/age/CFF inference. Stop/Escape/navigation/hidden/blur/page exit cancel without scoring.
- Rationale: retain an engaging temporal-vision task while avoiding high-rate flashing and falsely calibrated Hz claims. Actual optical timing and universal safety are not verified by browser timestamps. Guidance: W3C WCAG 2.3.1 and Epilepsy Foundation photosensitivity.
- State/retention: seeded active trials and observed results remain in memory only. No private history/schema migration, shared-progress mutation, account, DB, ranking or network is added; D14/D15 remain unchanged.
- Affected: temporal-model.js, temporal-ui.js, app.js, index.html, styles.css, temporal.test.js, README, architecture, verification, and the gallery's actual preview/description.
- Review: no-start-before-consent, early/duplicate answers, full session, cancel/restart cooldown, delayed frame rejection, keyboard, 320/390/1440px, storage preservation. Functional/model/browser evidence does not constitute human psychophysics, clinical or formal WCAG certification.

## D17 — Replace pattern studio with relative-pitch discrimination (2026-10-09)

- Context: owner approved sensory-test consistency and a separate high-quality drawing workshop. The particle studio is creative rather than a sensory test.
- Options: delete it completely, keep an unrelated toy in this app, or move pattern creation to draw-desk and add a testable two-tone task here.
- Decision: replace the fourth tab with twelve randomized A/B higher/lower questions. Base frequencies near 220–880 Hz, logarithmic cents differences, two-correct/two-level harder and one-miss/one-level easier, bounded 200–3 cents. Answers only after completed deliberate playback; reveal actual frequencies/cents after one answer. Replay the same pair, cancel on stop/tab/hidden/page exit. Finite sine voices with gain <=0.02 and envelope, no microphone/autoplay.
- State/retention: pitch rounds/results are memory-only. Keep the existing color/reaction/memory history schema and shared total 3 unchanged; no migration, storage or ranking writes for pitch. D17 supersedes earlier pattern-studio UI statements, not D14/D15's private/shared storage contracts.
- Rationale: consistent sensory game, honest relative-pitch result without absolute-pitch, health, age or population-ranking inference; preserve existing user history and other app summaries.
- Affected: index.html, app.js, experiments.js, pitch-model.js, pitch-audio.js, pitch-ui.js, focused tests, architecture and README; migrated creation is independently implemented in draw-desk.
- Review: actual browser early-answer/duplicate-answer/replay/cancel flows, all existing regressions, responsive captures and new gallery preview; test-double gain does not establish physical sound pressure or calibrated hearing ability.

## D14 — Bounded personal test history (2026-10-09, LOCAL ONLY)

- Context: owner explicitly authorizes personal per-round history, trends, clear-one/all privacy controls and bounded local persistence. This supersedes D02's ban on persistent results and the corresponding memory-only statements in D08/D11/D12/D13; active seeds, raw input and audio still remain ephemeral.
- Options: memory-only results; unlimited records or remote profiles; a strict finite device-local versioned payload.
- Decision: `sense-lab-history-v1`, version 1, 20 terminal runs per color/reaction/memory test, 65,536-character maximum. Persist actual completion timestamps, random record IDs and minimal rounds. Color records all 12 correctness/level/delta observations after Result; memory all eight correctness/length observations plus 850/1,500 ms pace; reaction terminal five-valid or 15-attempt outcomes with settled integer times in 100–3,000 ms. Interrupted tests do not persist; terminal exhausted reaction tests do, visibly incomplete. Hearing and pattern data stay ephemeral.
- Rationale: per-round review is meaningful without storing random answers, sequences, raw events, seeds, names or inferred health. No time expiry; adding the 21st record evicts the oldest inserted record for that test. Individual/all delete is explicit; new-test resets preserve history. Compare color paths as observations only, reaction medians only between five-valid runs, memory hit counts only at the same viewing pace; show recent five values and previous difference, not population rank or diagnosis.
- Mechanics: pure validation/summaries in history.js, injected storage in history-store.js, DOM/clock/UUID orchestration in history-view.js and app.js. Validate exact fields/version/date/UUID/round bounds, replay the deterministic color staircase for consistency, reject duplicate IDs and unsupported versions. Corrupt records require explicit deletion; no silent migration/repair/overwrite. Catch getter, quota, readback and deletion failures; keep active play usable. Fresh reads precede writes; storage events update other tabs. Two keys and simultaneous tabs are not transactional.
- Affected files: dist/src/history.js, history-store.js, history-view.js, app.js, index.html, styles.css, test/history.test.js, ui.test.js, architecture.md, README.md, docs/verification.md.
- Review: main owns real browser/mobile/keyboard QA and screenshots. Validate persistence on same-origin reload, record deletion and blocked storage. No local storage is private from same-origin scripts; notify visitors, especially on shared devices. No public ranking/backend/account access is authorized for this service.

## D15 — Minimal gallery completion summary (2026-10-09, LOCAL ONLY)

- Context: approved cross-app contract permits the gallery to read a minimal local completion badge; other service repositories are outside this worker's edit scope.
- Options: expose private round payloads; count views/runs; report independently completed test kinds from confirmed durable history.
- Decision: `web-lab-progress-v1` strict `{version:1,apps:{repoId:{completed,total,updatedAt}}}`; exact allowlist of data-mirage, echo-vault, light-route, logic-foundry, neon-tactics, orbit-courier, packet-journey, parcel-panic, pixel-kitchen, pocket-city, route-race, sense-lab, swarm-garden, think-forge, traffic-lab. Max 15 entries, 8,192 serialized characters, integer `0 <= completed <= total <= 1000`. The helper mutates only sense-lab with total 3. Count one retained complete color, five-valid reaction and full memory test per kind, independent of score or repeats. Use the latest actual retained achievement time. No write on initial view, hint, example, partial run or exhausted-only reaction. No seed/action/name/file payload in this key.
- Rationale: badges represent completed tests rather than ability, visits, repeated runs or invented dates. Same-origin Pages apps can share localStorage, but the gallery contract reads aggregate only; this is not a browser access-control barrier.
- Mechanics: read-modify-write, validate every shared entry, retain other allowlisted entries unchanged, readback verification. Recompute after confirmed private save and individual delete. If no achievements remain, remove own entry; full delete removes own entry independently even if private deletion fails. Never clear the entire browser store. If the aggregate becomes empty, remove its key. Corrupt/unsupported shared state fails closed and is not repaired by destroying other entries. Private write and aggregate write can fail independently; surface that distinction.
- Affected files: dist/src/progress.js, history-view.js, test/history.test.js, ui.test.js, architecture.md, README.md, docs/verification.md.
- Review: main must compare helper allowlist/contract across services and verify gallery badge pickup at the same origin. Localhost port origins are separate; no badge appears across different ports. No web-lab changes or backend provisioning here.

## D16 — Concise public wording (2026-10-09, LOCAL ONLY)

- Context: owner authorizes removing marketing, repeated/defensive and AI-sounding filler across apps.
- Options: remove all explanation; retain existing slogans; keep concrete objectives, rules, units, controls, score interpretation and necessary safety/privacy/provenance.
- Decision: replace question/slogan headings with task names, label scores directly, shorten feedback and export messages, use distinct New test and Delete record labels. Keep one brief medical/measurement-limit explanation in references, local retention/sharing/deletion disclosure, low device volume/no escalation/discomfort stop guidance, explicit audio controls and brief AI provenance.
- Rationale: controls and honest interpretation remain discoverable without promotional or repeated disclaimers. Randomization, legal play, early-input rejection and audio generation/cancellation are unchanged.
- Affected files: dist/index.html, src/app.js, src/experiments.js, styles.css, README.md.
- Review: existing model/privacy/audio tests remain in place. Main owns browser readability, native keyboard access and 320/390 px layout QA.

## D11 — Adaptive randomized color difficulty (2026-10-09, LOCAL ONLY)

- Context: owner authorized a local difficulty/originality upgrade; D08's fixed color progression makes repeated attempts predictable.
- Options: fixed increasingly tiny deltas; clinically calibrated color-space thresholds; bounded response-dependent game stages.
- Decision: supersede the fixed-color part of D08 with 12 trials starting at level 4, two consecutive hits advancing two levels and one miss dropping one level. Clamp to 12 levels, ΔL 14–0.35%, 4×4/5×5/6×6 grids. Randomize hue, saturation, base lightness, target position and target polarity. Inject seeded random functions into pure models; generate fresh seeds in UI memory only.
- Rationale: rewards consistent correct responses, allows recovery from errors and reaches harder stages within a finite session. Two-level jumps are a game rule, not a psychophysical threshold estimator. Report actual answered deltas; do not infer ΔE, diagnostic status or comparable ability from different adaptive paths. Very small deltas may quantize on consumer displays.
- Affected files: dist/src/challenges.js, app.js, index.html, styles.css, test/challenges.test.js, ui.test.js, architecture.md, README.md.
- Review: main agent owns browser/preview QA, including hard-grid touch target layout and focus. No persistent seed, remote write, external asset or changed hosting boundary.

## D12 — Provisional reaction responses and finite sessions (2026-10-09)

- Context: D09 needs stronger handling of held input, mixed input methods and signal-time spam while preserving honest local results.
- Options: accept the first signal-time event immediately; server-side anti-cheat; a bounded local state machine and response quarantine.
- Decision: extend D09 with held pointer/key tracking, pre-signal event timestamp rejection, repeat/multi-pointer/outside-input exclusion, a 100–3,000 ms game acceptance window and 250 ms provisional phase. Any extra activation in that phase invalidates the attempt. At most five valid records and 15 total attempts; cancellations consume a started attempt. Show median, median absolute deviation and range without deleting valid outliers. Require a distinct retry control. UI owns events/clock/cancellation; pure models own transitions and calculations.
- Rationale: stops common input bursts from becoming records and prevents an unbounded retry session. 100 ms is an explicit game policy, not a physiological assertion. Keyboard/pointer and assistive button activation are supported; script tampering remains possible. Results include device/display and event-loop timing limitations.
- Affected files: dist/src/challenges.js, app.js, index.html, styles.css, test/challenges.test.js, ui.test.js, README.md.
- Review: physical devices, native synthesized click differences and screen-reader interaction require browser/device QA. Audio safety, app network policy and memory-only storage remain as documented; no backend or security anti-bot guarantee.

## D13 — Spatial order memory challenge (2026-10-09)

- Context: owner allowed a distinct perception/memory game within the existing static model/UI architecture.
- Options: another color variant; rapid animation; numbered spatial sequence recall with deliberate start/stop.
- Decision: add a fifth panel, eight rounds of 3–7 unique positions on a 4×4 grid. Shuffle in the pure model, show one position at a time with a 350 ms gap, provide 850/1,500 ms viewing options, then allow untimed ordered answers. Stop on user action, panel switch, blur, visibility/page exit and cancel without scoring; resumed rounds get a fresh sequence. Reveal order after a hit/miss and require explicit next-round action.
- Rationale: exercises order retention rather than color discrimination or reaction time. Native buttons, visible numbers, shape/contrast highlighting, status announcements and deliberate focus support multiple input paths. No microphone, audio, remote assets, retention or diagnostic result is added.
- Affected files: dist/src/challenges.js, app.js, index.html, styles.css, test/challenges.test.js, ui.test.js, architecture.md, README.md.
- Review: announce positions for accessibility, but screen-reader queue speed and reduced-motion rendering still need real-browser QA. Different viewing modes are game settings, not interchangeable standardized scores. Main owns browser QA; this worker performs Node/static/test-double checks only.

## D08 — Sensory arcade and interpretation of scores (2026-10-08 redesign)

- Context: owner approved a full redesign with color discrimination, reaction and high-frequency experiences, including failure for pre-signal clicking.
- Options: arbitrary age/percentile labels; calibrated clinical testing with extra hardware/services; transparent local challenge results.
- Decision: 12 HSL-lightness color rounds; five valid reaction trials summarized by median; nine 10–18 kHz A/B sine/silence pairs. Report observed responses only, not hearing age, diagnosis, color vision status, human percentile or normative ranking.
- Rationale: consumer hardware/environment are uncalibrated; guessing can affect A/B results. Keep the experience interesting without invented personal assessments.
- Affected: dist/index.html, styles.css, src/challenges.js, hearing.js, app.js, test/challenges.test.js, README.md.
- Review: verify with real output hardware separately. References: ASHA adult screening and WHO safe listening; UI safety instructions remain brief. No personal input or persistent score data.

## D09 — Timing and early-input lifecycle

- Context: repeated clicks/held keys must not fabricate reaction records, and hidden tabs must not skew timing.
- Options: score every input; accept only a waiting-to-signal-to-response state transition.
- Decision: randomized 1.6–4.3 s waiting; pre-signal pointer/keyboard input fails the trial; waiting key repeat also fails. Failure/result requires an explicit separate retry control. Stop timers on navigation/blur/hidden/page exit; cancelled/failed trials do not count among five valid observations. Use monotonic browser time at the rendered signal frame.
- Rationale: avoids click-spam restarting itself and excludes interrupted observations. This is input handling, not secure anti-bot protection; client code is inspectable.
- Affected: src/app.js, challenges.js and tests.
- Review: browser tests are automated timing, not evidence of a human reaction score. Physical display/input delays are not calibrated.

## D10 — Short, cancellable audio

- Context: high-frequency sound should be explicit, finite and non-overlapping.
- Options: continuous sweep with rising volume; bounded sine bursts with silent comparison and user stop.
- Decision: each A/B interval lasts 1.1 s, with a 0.6 s gap; a single sine burst has 35 ms attack and a finite release; peak app gain <=0.02. Reject frequencies at/above Nyquist, stop immediately on user cancellation/tab changes/hidden/page exit. No microphone, autoplay or gain escalation for missed tones. Existing waveform and particle experiments remain as bonuses.
- Rationale: bounded listening and honest equipment limitations, with no added architecture or data collection.
- Affected: src/hearing.js, experiments.js, app.js, index.html.
- Review: app gain is not sound pressure level; low device volume and no volume escalation remain necessary. Hearing results are local response records only.

## D06 — Audio and exported visuals

- Context: interactive audio and downloadable patterns should be deliberate and local.
- Options: autoplay or microphone input; explicit low-gain synthesis; remotely uploaded exports.
- Decision: explicit button-only synthesis, ramped gain, bounded frequency/volume, stop on tab change/visibility/page exit; no microphone. PNG exports use an in-memory blob and a local browser download.
- Rationale: avoid unexpected sound or data collection. This is an illustrative waveform/particle model, not a calibrated instrument.
- Affected: dist/src/experiments.js, model.js, index.html.
- Review: hardware listening volume is outside app control. Export results are user-owned local files; no remote copies or retention.

## D07 — Public commit identity

- Context: the existing global Git email is not a GitHub noreply address.
- Options: reuse it; change global settings; use repository-local GitHub noreply identity.
- Decision: configure only these repositories with the verified account's GitHub noreply identity.
- Rationale: public commits should not expose a private email, and unrelated repositories must keep their settings.
- Affected: local .git/config (not tracked), public commit metadata.
- Review: owner may change the repo-local identity later; never print the pre-existing email.

2026-10-08. Authorized automated implementation session: two independent repositories, push and GitHub Pages deployment.

## D01 — Static architecture and hosting

- Context: separate experiments should run on GitHub Pages without maintaining a paid service.
- Options: native static modules; framework export; external backend.
- Decision: HTML/CSS/ES modules with browser APIs, no runtime dependencies or backend. Deploy only dist through GitHub Actions to the requested provider.
- Rationale: matches Pages and the small interactive scope; avoids API keys, costs, account setup and dependency supply-chain exposure.
- Affected: dist, package.json, tools, architecture.md, .github/workflows/pages.yml.
- Review: revisit only when genuine server-side requirements appear; do not imply that Pages supports a backend.

## D02 — Public access and data lifecycle

- Context: a public coursework demonstration is requested, while personal disclosure is undesirable.
- Options: private access with extra hosting; public content with personal profile; public neutral-topic experiment.
- Decision: public neutral-topic repositories and sites, no biography, private email, forms, login, analytics, remote data writes, persistent browser storage or secret files. Keep all settings in page memory.
- Rationale: visitors can try the experiments without giving personal information; reload provides a clean state.
- Affected: index.html, app.js, .gitignore, README.md.
- Review: GitHub can keep hosting logs independently; do not claim that the host records no visitor data. No license grant is added without owner choice.

## D03 — Publication and automation access

- Context: source and deployed site must remain separately verifiable.
- Options: branch publishing; Actions deploying repository root; test-gated Actions deploying dist only.
- Decision: separate main branches; test-gated Pages Actions; exact commit pins; contents-read verification and scoped pages-write/id-token-write deployment. Preserve the pre-existing personal Pages repository.
- Rationale: excludes development files from the site and separates local checks, remote CI and live deployment.
- Affected: .github/workflows/pages.yml, docs/verification.md.
- Review: update action pins deliberately; inspect origin before every push. Local and live UI checks are manual agent/browser evidence, not a persistent cross-browser CI guarantee.

## D04 — Accessibility, motion and device support

- Context: visual experiences should remain operable without a mouse and on smaller screens.
- Options: canvas-only controls; semantic controls with labeled visualizations.
- Decision: semantic native inputs and buttons, keyboard focus, touch support, responsive layouts and reduced-motion handling. No automatic audio. Main interface is Korean with short English exhibit labels.
- Rationale: experiments remain understandable and actionable without relying only on color or animation.
- Affected: index.html, styles.css, src.
- Review: browser QA covers selected desktop/mobile sizes, not a formal WCAG certification or every device.

## D05 — Optional browser agent tools

- Context: the website-building workflow calls for structured access to primary interactions where supported.
- Options: no structured access; new hidden capabilities; progressive-enhancement WebMCP tools sharing existing UI actions.
- Decision: feature-detect document.modelContext and register only visible, local configuration/navigation/step operations. Validate input before changing state, handle unsupported browsers, unregister on page exit. Never enable audio or export files through a tool.
- Rationale: no hidden network or persistence capability; ordinary browsers work without WebMCP.
- Affected: src/app.js.
- Review: distinguish runtime validation in a supported context from unsupported/unverified states.

## 2026-12-31 · 여러 탭에서 갤러리 완료 기록 보존

두 테스트 결과가 동시에 저장될 때 결과 ID만 확인하면 서로의 추가를 덮어쓸 수 있다. `dist/src/history-view.js`에서 상세 기록 추가와 삭제에 기존 상세 기록 키의 Web Lock을 쓴다. 상세 기록과 체험 완료 표시는 별도로 유지한다. 결과 두 개의 재접속, 삭제 취소, 상세 기록을 지운 뒤 완료 표시 유지를 확인한다.

여러 앱이 같은 갤러리 요약을 동시에 고치면 다른 앱의 완료 수가 누락될 수 있다. 앱별 요약 키를 따로 두는 방법은 기존 갤러리와 호환되지 않는다. `dist/src/progress.js`와 `dist/src/history-view.js`에서 지원 브라우저의 공통 Web Lock으로 요약 갱신 순서를 맞춘다. 잠금 이름은 기존 요약 키 `web-lab-progress-v1`을 사용한다. 추가 데이터나 서버 요청은 없으며, 앱별 원본과 요약의 저장 성공 여부는 구분한다.

잠금을 지원하지 않는 환경에서는 동시 변경이 충돌할 수 있다. 두 앱의 동시 완료와 한 앱의 초기화 뒤 다른 완료 수가 유지되는지 확인한다.
