const TOPIC_INFO = {
  may_tinh_xh_tri_thuc: { label: 'Máy tính và xã hội tri thức', icon: '💻' },
  mang_internet: { label: 'Mạng máy tính và Internet', icon: '🌐' },
  co_so_du_lieu: { label: 'Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', icon: '🗂️' },
  dao_duc_so: { label: 'Đạo đức, pháp luật và văn hoá trong môi trường số', icon: '⚖️' },
  thiet_ke_web: { label: 'Ứng dụng tin học', icon: '🧩' },
  python_gqvd: { label: 'Giải quyết vấn đề với sự trợ giúp của máy tính', icon: '🧠' },
  huong_nghiep: { label: 'Hướng nghiệp với tin học', icon: '🚀' }
};

const EXAM_HISTORY_KEY = 'tri_thuc_so_exam_history_v2';
const EXAM_LEADERBOARD_KEY = 'tri_thuc_so_exam_leaderboard_v2';
const EXAM_PLAYER_KEY = 'tri_thuc_so_exam_player_v2';
const MCQ_MAP = Object.values(QUESTION_BANK).flat().reduce((acc, q) => { acc[q.id] = q; return acc; }, {});
const TF_MAP = TRUE_FALSE_BANK.reduce((acc, q) => { acc[q.id] = q; return acc; }, {});

const groupFilter = document.getElementById('groupFilter');
const searchInput = document.getElementById('searchInput');
const examCatalogGrid = document.getElementById('examCatalogGrid');
const catalogSummary = document.getElementById('catalogSummary');
const heroExamCount = document.getElementById('heroExamCount');
const heroQuestionPool = document.getElementById('heroQuestionPool');

const examSection = document.getElementById('examSection');
const activeExamTitle = document.getElementById('activeExamTitle');
const activeExamMeta = document.getElementById('activeExamMeta');
const timerEl = document.getElementById('timer');
const navGrid = document.getElementById('navGrid');
const flagBtn = document.getElementById('flagBtn');
const quitBtn = document.getElementById('quitBtn');
const submitBtn = document.getElementById('submitBtn');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const progressPercent = document.getElementById('progressPercent');
const answeredCountEl = document.getElementById('answeredCount');
const flaggedCountEl = document.getElementById('flaggedCount');

const questionMeta = document.getElementById('questionMeta');
const questionLevel = document.getElementById('questionLevel');
const questionNumber = document.getElementById('questionNumber');
const questionText = document.getElementById('questionText');
const optionsBox = document.getElementById('optionsBox');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const resultSection = document.getElementById('resultSection');
const scoreText = document.getElementById('scoreText');
const tenScaleText = document.getElementById('tenScaleText');
const percentText = document.getElementById('percentText');
const rankText = document.getElementById('rankText');
const weakText = document.getElementById('weakText');
const recommendText = document.getElementById('recommendText');
const reviewBox = document.getElementById('reviewBox');
const retryBtn = document.getElementById('retryBtn');
const backCatalogBtn = document.getElementById('backCatalogBtn');

const historyBody = document.getElementById('historyBody');
const leaderboardBody = document.getElementById('leaderboardBody');
const playerNameInput = document.getElementById('playerNameInput');
const saveNameBtn = document.getElementById('saveNameBtn');

let currentExam = null;
let currentSet = [];
let currentIndex = 0;
let answers = {};
let flagged = new Set();
let timer = null;
let remainingSeconds = 0;
let submitted = false;

function normalizeText(text = '') {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function renderCatalog() {
  const keyword = normalizeText(searchInput.value.trim());
  const group = groupFilter.value;
  const filtered = EXAM_BANK.filter(exam => {
    const matchedGroup = group === 'all' || exam.group === group;
    const haystack = normalizeText(`${exam.title} ${exam.source} ${exam.description}`);
    return matchedGroup && (!keyword || haystack.includes(keyword));
  });

  catalogSummary.textContent = `${filtered.length} đề • Mỗi đề gồm 24 câu trắc nghiệm + 6 câu đúng/sai`;

  examCatalogGrid.innerHTML = filtered.map(exam => `
    <article class="card exam-catalog-card mock-card">
      <div class="exam-card-top">
        <span class="pill">${exam.group === 'provincial' ? 'Đề tỉnh' : 'Đề chuẩn mới'}</span>
        <span class="level">50 phút</span>
      </div>
      <h3>${exam.title}</h3>
      <p>${exam.description}</p>
      <div class="exam-meta-grid">
        <span><strong>Nguồn:</strong> ${exam.source}</span>
        <span><strong>Cấu trúc:</strong> 24 + 6</span>
        <span><strong>Phần I:</strong> ${exam.mcqCount} câu</span>
        <span><strong>Phần II:</strong> ${exam.tfCount} câu</span>
      </div>
      <button class="btn full" data-exam-id="${exam.id}">Vào thi ngay</button>
    </article>
  `).join('');

  examCatalogGrid.querySelectorAll('button[data-exam-id]').forEach(btn => {
    btn.addEventListener('click', () => startExam(btn.dataset.examId));
  });
}

function getPlayerName() {
  return localStorage.getItem(EXAM_PLAYER_KEY) || 'Học sinh Tri Thức Số';
}

function savePlayerName() {
  const value = playerNameInput.value.trim() || 'Học sinh Tri Thức Số';
  localStorage.setItem(EXAM_PLAYER_KEY, value);
  renderLeaderboard();
}

function buildExamSet(exam) {
  const mcqItems = exam.mcqQuestions.map(id => ({ ...MCQ_MAP[id], type: 'mcq' })).filter(Boolean);
  const tfItems = exam.tfQuestions.map(id => ({ ...TF_MAP[id], type: 'tf' })).filter(Boolean);
  return [...mcqItems, ...tfItems];
}

function startExam(examId) {
  const exam = EXAM_BANK.find(item => item.id === examId);
  if (!exam) return;

  currentExam = exam;
  currentSet = buildExamSet(exam);
  currentIndex = 0;
  answers = {};
  flagged = new Set();
  submitted = false;
  resultSection.classList.add('hidden');

  activeExamTitle.textContent = exam.title;
  activeExamMeta.textContent = `Phần I: 24 câu trắc nghiệm • Phần II: 6 câu đúng/sai • ${exam.duration} phút`;
  examSection.classList.remove('hidden');
  examSection.scrollIntoView({ behavior: 'smooth' });

  startTimer(exam.duration * 60);
  renderQuestion();
  renderNav();
  updateProgress();
}

function startTimer(seconds) {
  if (timer) clearInterval(timer);
  remainingSeconds = seconds;
  renderTimer();
  timer = setInterval(() => {
    remainingSeconds--;
    renderTimer();
    if (remainingSeconds <= 0) {
      clearInterval(timer);
      handleSubmit();
    }
  }, 1000);
}

function renderTimer() {
  const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const secs = String(remainingSeconds % 60).padStart(2, '0');
  timerEl.textContent = `${mins}:${secs}`;
}

function renderNav() {
  navGrid.innerHTML = currentSet.map((q, idx) => {
    const answered = isQuestionAnswered(q);
    const isCurrent = idx === currentIndex;
    const isFlagged = flagged.has(q.id);
    return `
      <button class="nav-pill ${answered ? 'answered' : ''} ${isCurrent ? 'current' : ''} ${isFlagged ? 'flagged' : ''}" data-index="${idx}">
        <span>${idx + 1}</span>
        <small>${q.type === 'mcq' ? 'TN' : 'Đ/S'}</small>
      </button>
    `;
  }).join('');

  navGrid.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      currentIndex = Number(btn.dataset.index);
      renderQuestion();
      renderNav();
      updateProgress();
    });
  });
}

function isQuestionAnswered(q) {
  if (q.type === 'mcq') return Boolean(answers[q.id]);
  const value = answers[q.id] || {};
  return ['a', 'b', 'c', 'd'].every(k => typeof value[k] === 'boolean');
}

function renderQuestion() {
  const q = currentSet[currentIndex];
  if (!q) return;
  const topic = TOPIC_INFO[q.topic] || { label: q.topic, icon: '•' };
  const sectionLabel = q.type === 'mcq' ? 'Phần I • Trắc nghiệm' : 'Phần II • Đúng / Sai';

  questionMeta.textContent = `${topic.icon} ${topic.label}`;
  questionLevel.textContent = `${sectionLabel}`;
  questionNumber.textContent = `Câu ${currentIndex + 1}`;
  questionText.textContent = q.q || q.stem;

  if (q.type === 'mcq') {
    optionsBox.innerHTML = q.options.map((option, idx) => {
      const label = ['A', 'B', 'C', 'D'][idx];
      const checked = answers[q.id] === label;
      return `
        <label class="option-card modern-option ${checked ? 'selected' : ''}">
          <input type="radio" name="mcqOption" value="${label}" ${checked ? 'checked' : ''} ${submitted ? 'disabled' : ''}>
          <span class="option-key">${label}</span>
          <span class="option-text">${option}</span>
        </label>
      `;
    }).join('');

    optionsBox.querySelectorAll('input[name="mcqOption"]').forEach(input => {
      input.addEventListener('change', () => {
        answers[q.id] = input.value;
        renderQuestion();
        renderNav();
        updateProgress();
      });
    });
  } else {
    const value = answers[q.id] || {};
    optionsBox.innerHTML = `
      <div class="tf-intro">Chọn Đúng hoặc Sai cho từng ý a, b, c, d.</div>
      <div class="tf-box">
        ${q.statements.map(st => `
          <div class="tf-row">
            <div class="tf-statement"><strong>${st.key})</strong> ${st.text}</div>
            <div class="tf-actions">
              <label class="tf-choice ${value[st.key] === true ? 'selected' : ''}">
                <input type="radio" name="${q.id}_${st.key}" value="true" ${value[st.key] === true ? 'checked' : ''} ${submitted ? 'disabled' : ''}>
                <span>Đúng</span>
              </label>
              <label class="tf-choice ${value[st.key] === false ? 'selected' : ''}">
                <input type="radio" name="${q.id}_${st.key}" value="false" ${value[st.key] === false ? 'checked' : ''} ${submitted ? 'disabled' : ''}>
                <span>Sai</span>
              </label>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    q.statements.forEach(st => {
      optionsBox.querySelectorAll(`input[name="${q.id}_${st.key}"]`).forEach(input => {
        input.addEventListener('change', () => {
          const currentValue = answers[q.id] || {};
          currentValue[st.key] = input.value === 'true';
          answers[q.id] = currentValue;
          renderQuestion();
          renderNav();
          updateProgress();
        });
      });
    });
  }

  flagBtn.textContent = flagged.has(q.id) ? 'Bỏ đánh dấu' : 'Đánh dấu câu';
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentSet.length - 1;
}

function updateProgress() {
  const answeredCount = currentSet.filter(isQuestionAnswered).length;
  const percent = Math.round((answeredCount / currentSet.length) * 100);
  progressFill.style.width = `${percent}%`;
  progressLabel.textContent = `Câu ${currentIndex + 1} / ${currentSet.length}`;
  progressPercent.textContent = `${percent}%`;
  answeredCountEl.textContent = answeredCount;
  flaggedCountEl.textContent = flagged.size;
}

function getRank(percent) {
  if (percent >= 90) return 'Xuất sắc';
  if (percent >= 75) return 'Giỏi';
  if (percent >= 60) return 'Khá';
  if (percent >= 40) return 'Đạt';
  return 'Cần cố gắng';
}

function getRecommendation(weakTopicLabel, percent) {
  if (percent >= 85) return 'Tiếp tục luyện đề tổng hợp để tăng tốc độ và độ chính xác.';
  if (weakTopicLabel === '---') return 'Nên làm thêm 1 đề tổng hợp để duy trì nhịp ôn.';
  return `Ôn lại trọng tâm: ${weakTopicLabel}. Sau đó làm lại 1 đề 24 + 6.`;
}

function evaluateQuestion(q) {
  if (q.type === 'mcq') {
    const chosen = answers[q.id] || null;
    return {
      total: 1,
      correct: chosen === q.answer ? 1 : 0,
      wrongTopicIncrement: chosen === q.answer ? 0 : 1,
      detail: { chosen, correct: q.answer }
    };
  }

  const chosen = answers[q.id] || {};
  let correct = 0;
  q.statements.forEach(st => {
    if (chosen[st.key] === st.answer) correct++;
  });

  return {
    total: q.statements.length,
    correct,
    wrongTopicIncrement: q.statements.length - correct,
    detail: { chosen }
  };
}

function handleSubmit() {
  if (submitted || !currentExam) return;
  submitted = true;
  if (timer) clearInterval(timer);

  let totalCorrect = 0;
  let totalItems = 0;
  const topicWrong = {};

  currentSet.forEach(q => {
    const result = evaluateQuestion(q);
    totalCorrect += result.correct;
    totalItems += result.total;
    if (result.wrongTopicIncrement > 0) {
      topicWrong[q.topic] = (topicWrong[q.topic] || 0) + result.wrongTopicIncrement;
    }
  });

  const percent = Math.round((totalCorrect / totalItems) * 100);
  const tenScale = ((totalCorrect / totalItems) * 10).toFixed(1);
  const weakTopicKey = Object.keys(topicWrong).sort((a, b) => topicWrong[b] - topicWrong[a])[0] || '---';
  const weakTopicLabel = weakTopicKey === '---' ? '---' : (TOPIC_INFO[weakTopicKey]?.label || weakTopicKey);
  const rank = getRank(percent);
  const recommendation = getRecommendation(weakTopicLabel, percent);

  scoreText.textContent = `${totalCorrect}/${totalItems}`;
  tenScaleText.textContent = tenScale;
  percentText.textContent = `${percent}%`;
  rankText.textContent = rank;
  weakText.textContent = weakTopicLabel;
  recommendText.textContent = recommendation;
  resultSection.classList.remove('hidden');

  reviewBox.innerHTML = currentSet.map((q, idx) => {
    if (q.type === 'mcq') {
      const chosen = answers[q.id] || 'Chưa chọn';
      const isCorrect = chosen === q.answer;
      return `
        <div class="review-item ${isCorrect ? 'ok' : 'bad'}">
          <div class="review-title-row">
            <h4>Câu ${idx + 1}. ${q.q}</h4>
            <span class="review-badge ${isCorrect ? 'ok' : 'bad'}">${isCorrect ? 'Đúng' : 'Sai'}</span>
          </div>
          <p><span class="tagline">${TOPIC_INFO[q.topic]?.label || q.topic}</span> <span class="tagline">Phần I</span></p>
          <p><strong>Bạn chọn:</strong> ${chosen}</p>
          <p><strong>Đáp án đúng:</strong> ${q.answer}</p>
          <p><strong>Giải thích:</strong> ${q.explanation}</p>
        </div>
      `;
    }

    const chosen = answers[q.id] || {};
    const rowHtml = q.statements.map(st => {
      const userValue = typeof chosen[st.key] === 'boolean' ? (chosen[st.key] ? 'Đúng' : 'Sai') : 'Chưa chọn';
      const rightValue = st.answer ? 'Đúng' : 'Sai';
      const ok = chosen[st.key] === st.answer;
      return `<li class="tf-review-line ${ok ? 'ok' : 'bad'}"><strong>${st.key})</strong> ${st.text}<br><span>Bạn chọn: ${userValue} • Đáp án: ${rightValue}</span></li>`;
    }).join('');
    const correctCount = q.statements.filter(st => chosen[st.key] === st.answer).length;
    return `
      <div class="review-item ${correctCount === 4 ? 'ok' : 'bad'}">
        <div class="review-title-row">
          <h4>Câu ${idx + 1}. ${q.stem}</h4>
          <span class="review-badge ${correctCount === 4 ? 'ok' : 'bad'}">${correctCount}/4 ý đúng</span>
        </div>
        <p><span class="tagline">${TOPIC_INFO[q.topic]?.label || q.topic}</span> <span class="tagline">Phần II</span></p>
        <ul class="tf-review-list">${rowHtml}</ul>
        <p><strong>Giải thích:</strong> ${q.explanation}</p>
      </div>
    `;
  }).join('');

  saveHistory({
    time: new Date().toLocaleString('vi-VN'),
    exam: currentExam.title,
    score: `${tenScale}`,
    percent: `${percent}%`,
    rank,
    weak: weakTopicLabel
  });

  saveLeaderboard({
    name: getPlayerName(),
    exam: currentExam.title,
    score: Number(tenScale),
    percent,
    time: new Date().toLocaleString('vi-VN')
  });

  renderQuestion();
  renderNav();
  updateProgress();
  resultSection.scrollIntoView({ behavior: 'smooth' });
}

function saveHistory(item) {
  const data = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || '[]');
  data.unshift(item);
  localStorage.setItem(EXAM_HISTORY_KEY, JSON.stringify(data.slice(0, 20)));
  renderHistory();
}

function saveLeaderboard(item) {
  const data = JSON.parse(localStorage.getItem(EXAM_LEADERBOARD_KEY) || '[]');
  data.push(item);
  data.sort((a, b) => b.score - a.score || b.percent - a.percent);
  localStorage.setItem(EXAM_LEADERBOARD_KEY, JSON.stringify(data.slice(0, 20)));
  renderLeaderboard();
}

function renderHistory() {
  const data = JSON.parse(localStorage.getItem(EXAM_HISTORY_KEY) || '[]');
  historyBody.innerHTML = data.length ? data.map(row => `
    <tr>
      <td>${row.time}</td>
      <td>${row.exam}</td>
      <td>${row.score}</td>
      <td>${row.percent}</td>
      <td>${row.rank}</td>
      <td>${row.weak}</td>
    </tr>
  `).join('') : '<tr><td colspan="6">Chưa có lịch sử thi thử.</td></tr>';
}

function renderLeaderboard() {
  const data = JSON.parse(localStorage.getItem(EXAM_LEADERBOARD_KEY) || '[]');
  leaderboardBody.innerHTML = data.length ? data.map((row, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td>${row.name}</td>
      <td>${row.exam}</td>
      <td>${row.score.toFixed(1)}</td>
      <td>${row.percent}%</td>
      <td>${row.time}</td>
    </tr>
  `).join('') : '<tr><td colspan="6">Chưa có dữ liệu bảng xếp hạng.</td></tr>';
}

function exitExam() {
  if (timer) clearInterval(timer);
  examSection.classList.add('hidden');
  resultSection.classList.add('hidden');
  currentExam = null;
  currentSet = [];
}

function init() {
  heroExamCount.textContent = EXAM_BANK.length;
  heroQuestionPool.textContent = `${Object.values(QUESTION_BANK).flat().length + TRUE_FALSE_BANK.length * 4} ý`;
  playerNameInput.value = getPlayerName();
  renderCatalog();
  renderHistory();
  renderLeaderboard();
}

groupFilter.addEventListener('change', renderCatalog);
searchInput.addEventListener('input', renderCatalog);
saveNameBtn.addEventListener('click', savePlayerName);
prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    renderNav();
    updateProgress();
  }
});
nextBtn.addEventListener('click', () => {
  if (currentIndex < currentSet.length - 1) {
    currentIndex++;
    renderQuestion();
    renderNav();
    updateProgress();
  }
});
flagBtn.addEventListener('click', () => {
  const q = currentSet[currentIndex];
  if (!q) return;
  if (flagged.has(q.id)) flagged.delete(q.id);
  else flagged.add(q.id);
  renderQuestion();
  renderNav();
  updateProgress();
});
submitBtn.addEventListener('click', handleSubmit);
retryBtn.addEventListener('click', () => currentExam && startExam(currentExam.id));
backCatalogBtn.addEventListener('click', () => {
  exitExam();
  document.getElementById('examCatalog').scrollIntoView({ behavior: 'smooth' });
});
quitBtn.addEventListener('click', () => {
  exitExam();
  document.getElementById('examCatalog').scrollIntoView({ behavior: 'smooth' });
});

init();
