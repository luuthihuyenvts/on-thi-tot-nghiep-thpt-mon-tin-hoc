const TOPIC_INFO = {
  may_tinh_xh_tri_thuc: { label: "Máy tính và xã hội tri thức", icon: "💻", desc: "Thông tin, dữ liệu, biểu diễn dữ liệu và vai trò của máy tính trong xã hội tri thức." },
  mang_internet: { label: "Mạng máy tính và Internet", icon: "🌐", desc: "Internet hôm nay và ngày mai, kết nối mạng, giao thức và thiết kế mạng máy tính." },
  dao_duc_so: { label: "Đạo đức, pháp luật và văn hoá trong môi trường số", icon: "🔒", desc: "Pháp lí số, bản quyền, ứng xử văn hoá và an toàn trong môi trường số." },
  python_gqvd: { label: "Giải quyết vấn đề với sự trợ giúp của máy tính", icon: "🐍", desc: "Thuật toán, lập trình cơ bản, rẽ nhánh, lặp, hàm và tư duy giải quyết vấn đề." },
  co_so_du_lieu: { label: "Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin", icon: "🗂️", desc: "Lưu trữ, tìm kiếm, trao đổi thông tin và các nội dung CSDL thường gặp trong đề thi." },
  huong_nghiep: { label: "Hướng nghiệp với tin học", icon: "🚀", desc: "Nhóm nghề, năng lực cần có và cơ hội học tập – việc làm trong lĩnh vực Tin học." },
  thiet_ke_web: { label: "Ứng dụng tin học", icon: "🌍", desc: "Thẻ HTML, CSS, biểu mẫu, liên kết và giao diện trang web." }
};

const modeSelect = document.getElementById('modeSelect');
const topicSelect = document.getElementById('topicSelect');
const countSelect = document.getElementById('countSelect');
const timeSelect = document.getElementById('timeSelect');
const startBtn = document.getElementById('startBtn');
const topicCards = document.getElementById('topicCards');
const setupSummary = document.getElementById('setupSummary');
const examSection = document.getElementById('examSection');
const navGrid = document.getElementById('navGrid');
const timerEl = document.getElementById('timer');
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
const flagBtn = document.getElementById('flagBtn');
const submitBtn = document.getElementById('submitBtn');
const resultSection = document.getElementById('resultSection');
const scoreText = document.getElementById('scoreText');
const percentText = document.getElementById('percentText');
const rankText = document.getElementById('rankText');
const weakText = document.getElementById('weakText');
const reviewBox = document.getElementById('reviewBox');
const historyBody = document.getElementById('historyBody');
const retryBtn = document.getElementById('retryBtn');
const heroTopicCount = document.getElementById('heroTopicCount');
const heroQuestionCount = document.getElementById('heroQuestionCount');

let currentSet = [];
let currentIndex = 0;
let answers = {};
let flagged = new Set();
let timer = null;
let remaining = 0;
let submitted = false;
let currentMode = 'topic';
let currentTopic = '';

function shuffle(arr){
  return [...arr].sort(() => Math.random() - 0.5);
}

function getQuestionCount(){
  return Object.values(QUESTION_BANK).reduce((sum, arr) => sum + arr.filter(q => q.answer).length, 0);
}

function fillTopicSelect(){
  topicSelect.innerHTML = Object.entries(TOPIC_INFO).map(([key, item]) => (
    `<option value="${key}">${item.label}</option>`
  )).join('');
}

function renderTopicCards(){
  topicCards.innerHTML = Object.entries(TOPIC_INFO).map(([key, item]) => {
    const count = (QUESTION_BANK[key] || []).filter(q => q.answer).length;
    return `
      <article class="topic-choice-card ${topicSelect.value === key ? 'active' : ''}" data-topic="${key}">
        <div class="topic-icon">${item.icon}</div>
        <div>
          <h3>${item.label}</h3>
          <p>${item.desc}</p>
          <div class="topic-meta-row">
            <span>${count} câu hiện có</span>
            <span>${modeSelect.value === 'mixed' ? 'Có trong đề tổng hợp' : 'Sẵn sàng luyện'}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  document.querySelectorAll('.topic-choice-card').forEach(card => {
    card.addEventListener('click', () => {
      topicSelect.value = card.dataset.topic;
      modeSelect.value = 'topic';
      topicSelect.disabled = false;
      renderTopicCards();
      renderSetupSummary();
    });
  });
}

function renderSetupSummary(){
  const topicKey = topicSelect.value;
  const modeText = modeSelect.value === 'mixed' ? 'Đề tổng hợp 7 chủ đề' : TOPIC_INFO[topicKey].label;
  setupSummary.innerHTML = `
    <span><strong>Chế độ:</strong> ${modeText}</span>
    <span><strong>Số câu:</strong> ${countSelect.value}</span>
    <span><strong>Thời gian:</strong> ${timeSelect.value} phút</span>
  `;
}

function buildSet(){
  currentMode = modeSelect.value;
  currentTopic = topicSelect.value;
  const count = Number(countSelect.value);
  let pool = [];
  if(currentMode === 'topic'){
    pool = (QUESTION_BANK[currentTopic] || []).filter(q => q.answer);
  } else {
    pool = Object.values(QUESTION_BANK).flat().filter(q => q.answer);
  }
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

function startExam(){
  currentSet = buildSet();
  if(!currentSet.length){
    alert('Chưa có câu hỏi cho lựa chọn này.');
    return;
  }
  answers = {};
  flagged = new Set();
  currentIndex = 0;
  submitted = false;
  resultSection.classList.add('hidden');
  reviewBox.innerHTML = '';
  examSection.classList.remove('hidden');
  remaining = Number(timeSelect.value) * 60;
  startTimer();
  renderQuestion();
  renderNav();
  updateProgress();
  examSection.scrollIntoView({behavior:'smooth'});
}

function startTimer(){
  if(timer) clearInterval(timer);
  paintTimer();
  timer = setInterval(() => {
    remaining--;
    paintTimer();
    if(remaining <= 0){
      clearInterval(timer);
      handleSubmit();
    }
  }, 1000);
}

function paintTimer(){
  const m = String(Math.floor(remaining / 60)).padStart(2,'0');
  const s = String(remaining % 60).padStart(2,'0');
  timerEl.textContent = `${m}:${s}`;
}

function renderNav(){
  navGrid.innerHTML = currentSet.map((q, idx) => {
    const classes = ['nav-btn'];
    if(idx === currentIndex) classes.push('current');
    if(answers[q.id]) classes.push('answered');
    if(flagged.has(q.id)) classes.push('flagged');
    return `<button class="${classes.join(' ')}" data-idx="${idx}">${idx + 1}</button>`;
  }).join('');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentIndex = Number(btn.dataset.idx);
      renderQuestion();
      renderNav();
      updateProgress();
    });
  });
}

function renderQuestion(){
  const q = currentSet[currentIndex];
  questionMeta.textContent = TOPIC_INFO[q.topic].label;
  questionLevel.textContent = q.level;
  questionNumber.textContent = `Câu ${currentIndex + 1}`;
  questionText.textContent = q.q;

  optionsBox.innerHTML = q.options.map((opt, idx) => {
    const letter = ['A','B','C','D'][idx];
    const classes = ['option-card'];
    if(answers[q.id] === letter) classes.push('selected');
    if(submitted && letter === q.answer) classes.push('correct');
    if(submitted && answers[q.id] === letter && answers[q.id] !== q.answer) classes.push('wrong');
    return `
      <button type="button" class="${classes.join(' ')}" data-letter="${letter}">
        <span class="option-letter">${letter}</span>
        <span class="option-text">${opt}</span>
      </button>
    `;
  }).join('');

  document.querySelectorAll('.option-card').forEach(el => {
    el.addEventListener('click', () => {
      if(submitted) return;
      answers[q.id] = el.dataset.letter;
      renderQuestion();
      renderNav();
      updateProgress();
    });
  });

  flagBtn.textContent = flagged.has(q.id) ? 'Bỏ đánh dấu câu' : 'Đánh dấu câu';
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentSet.length - 1;
}

function updateProgress(){
  const answeredCount = currentSet.filter(q => answers[q.id]).length;
  const percent = Math.round((answeredCount / currentSet.length) * 100);
  progressFill.style.width = `${percent}%`;
  progressLabel.textContent = `Câu ${currentIndex + 1} / ${currentSet.length}`;
  progressPercent.textContent = `${percent}%`;
  answeredCountEl.textContent = answeredCount;
  flaggedCountEl.textContent = flagged.size;
}

function getRank(percent){
  if(percent >= 90) return 'Xuất sắc';
  if(percent >= 75) return 'Giỏi';
  if(percent >= 60) return 'Khá';
  if(percent >= 40) return 'Trung bình';
  return 'Cần cố gắng';
}

function handleSubmit(){
  if(submitted) return;
  submitted = true;
  if(timer) clearInterval(timer);

  let score = 0;
  const topicWrong = {};

  currentSet.forEach(q => {
    if(answers[q.id] === q.answer) score++;
    else topicWrong[q.topic] = (topicWrong[q.topic] || 0) + 1;
  });

  const percent = Math.round((score / currentSet.length) * 100);
  const weakTopicKey = Object.keys(topicWrong).sort((a, b) => topicWrong[b] - topicWrong[a])[0] || '---';
  const weakTopicLabel = weakTopicKey === '---' ? '---' : TOPIC_INFO[weakTopicKey].label;
  const rank = getRank(percent);

  scoreText.textContent = `${score}/${currentSet.length}`;
  percentText.textContent = `${percent}%`;
  rankText.textContent = rank;
  weakText.textContent = weakTopicLabel;
  resultSection.classList.remove('hidden');

  reviewBox.innerHTML = currentSet.map((q, idx) => {
    const chosen = answers[q.id] || 'Chưa chọn';
    const isCorrect = chosen === q.answer;
    return `
      <div class="review-item ${isCorrect ? 'ok' : 'bad'}">
        <div class="review-title-row">
          <h4>Câu ${idx + 1}. ${q.q}</h4>
          <span class="review-badge ${isCorrect ? 'ok' : 'bad'}">${isCorrect ? 'Đúng' : 'Sai'}</span>
        </div>
        <p><span class="tagline">${TOPIC_INFO[q.topic].label}</span> <span class="tagline">${q.level}</span></p>
        <p><strong>Bạn chọn:</strong> ${chosen}</p>
        <p><strong>Đáp án đúng:</strong> ${q.answer}</p>
        <p><strong>Giải thích:</strong> ${q.explanation}</p>
      </div>
    `;
  }).join('');

  saveHistory({
    time: new Date().toLocaleString('vi-VN'),
    mode: currentMode === 'topic' ? TOPIC_INFO[currentTopic].label : 'Đề tổng hợp',
    score: `${score}/${currentSet.length}`,
    percent: `${percent}%`,
    rank,
    weak: weakTopicLabel
  });

  renderQuestion();
  renderNav();
  updateProgress();
  resultSection.scrollIntoView({behavior:'smooth'});
}

function saveHistory(item){
  const key = 'tri_thuc_so_history';
  const data = JSON.parse(localStorage.getItem(key) || '[]');
  data.unshift(item);
  localStorage.setItem(key, JSON.stringify(data.slice(0, 10)));
  renderHistory();
}

function renderHistory(){
  const key = 'tri_thuc_so_history';
  const data = JSON.parse(localStorage.getItem(key) || '[]');
  historyBody.innerHTML = data.length ? data.map(row => `
    <tr>
      <td>${row.time}</td>
      <td>${row.mode}</td>
      <td>${row.score}</td>
      <td>${row.percent}</td>
      <td>${row.rank || '---'}</td>
      <td>${row.weak}</td>
    </tr>
  `).join('') : '<tr><td colspan="6">Chưa có lịch sử làm bài.</td></tr>';
}

modeSelect.addEventListener('change', () => {
  topicSelect.disabled = modeSelect.value === 'mixed';
  renderTopicCards();
  renderSetupSummary();
});

topicSelect.addEventListener('change', () => {
  renderTopicCards();
  renderSetupSummary();
});
countSelect.addEventListener('change', renderSetupSummary);
timeSelect.addEventListener('change', renderSetupSummary);
startBtn.addEventListener('click', startExam);
prevBtn.addEventListener('click', () => {
  if(currentIndex > 0){
    currentIndex--;
    renderQuestion();
    renderNav();
    updateProgress();
  }
});
nextBtn.addEventListener('click', () => {
  if(currentIndex < currentSet.length - 1){
    currentIndex++;
    renderQuestion();
    renderNav();
    updateProgress();
  }
});
flagBtn.addEventListener('click', () => {
  const q = currentSet[currentIndex];
  if(flagged.has(q.id)) flagged.delete(q.id);
  else flagged.add(q.id);
  renderQuestion();
  renderNav();
  updateProgress();
});
submitBtn.addEventListener('click', handleSubmit);
retryBtn.addEventListener('click', startExam);

function init(){
  fillTopicSelect();
  heroTopicCount.textContent = Object.keys(TOPIC_INFO).length;
  heroQuestionCount.textContent = getQuestionCount();
  renderTopicCards();
  renderSetupSummary();
  renderHistory();
}

init();
