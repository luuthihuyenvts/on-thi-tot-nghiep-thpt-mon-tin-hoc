
const ADMIN_TOPIC_INFO = {
  may_tinh_xh_tri_thuc: "Máy tính và xã hội tri thức",
  mang_internet: "Mạng máy tính và Internet",
  dao_duc_so: "Đạo đức, pháp luật và văn hoá số",
  python_gqvd: "Giải quyết vấn đề với Python",
  co_so_du_lieu: "Cơ sở dữ liệu",
  huong_nghiep: "Hướng nghiệp với Tin học",
  thiet_ke_web: "Thiết kế web / HTML / CSS"
};
const ADMIN_KEYS = {
  posts: 'tts_admin_posts',
  questions: 'tts_admin_questions',
  exams: 'tts_admin_exams',
  students: 'tts_admin_students'
};
const defaultContentRows = [
  {topic:'Máy tính và xã hội tri thức', content:'Thông tin, dữ liệu, thiết bị số, nhị phân, logic', status:'Đã có', note:'Có video + luyện theo chủ đề'},
  {topic:'Mạng máy tính và Internet', content:'Thiết bị mạng, Internet, bảo mật cơ bản', status:'Đã có', note:'Có video + ngân hàng câu hỏi'},
  {topic:'Đạo đức, pháp luật và văn hoá số', content:'Ứng xử số, bản quyền, quyền riêng tư', status:'Đã có', note:'Nên thêm tình huống vận dụng'},
  {topic:'Giải quyết vấn đề với Python', content:'Biến, if, for, while, list, hàm', status:'Đã có', note:'Có thể tăng thêm câu vận dụng'},
  {topic:'Cơ sở dữ liệu', content:'Bảng, trường, bản ghi, khóa chính, truy vấn', status:'Đã có', note:'Có thể thêm đề dạng bảng'},
  {topic:'Hướng nghiệp với Tin học', content:'Nhóm nghề CNTT, kĩ năng và định hướng', status:'Đã có', note:'Có thể thêm tư liệu thực tế'},
  {topic:'Thiết kế web / HTML / CSS', content:'Thẻ cơ bản, liên kết, bảng, form, CSS', status:'Đã có', note:'Đang mạnh ở phần luyện tập'}
];
function loadData(key, fallback=[]){ try{return JSON.parse(localStorage.getItem(key)||JSON.stringify(fallback));}catch(e){return fallback;} }
function saveData(key, value){ localStorage.setItem(key, JSON.stringify(value)); }
function fillTopicOptions(ids){
  ids.forEach(id=>{
    const sel = document.getElementById(id);
    if(!sel) return;
    sel.innerHTML = Object.entries(ADMIN_TOPIC_INFO).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
  });
}
function initTabs(){
  const buttons = [...document.querySelectorAll('.admin-menu button')];
  const panes = [...document.querySelectorAll('.tab-pane')];
  buttons.forEach(btn=>{
    btn.addEventListener('click', ()=>{
      buttons.forEach(b=>b.classList.remove('active'));
      panes.forEach(p=>p.classList.add('hidden'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.remove('hidden');
    });
  });
}
function renderContentTable(){
  const tb = document.getElementById('contentTable');
  tb.innerHTML = defaultContentRows.map(r=>`<tr><td>${r.topic}</td><td>${r.content}</td><td>${r.status}</td><td>${r.note}</td></tr>`).join('');
}
function renderPosts(){
  const data = loadData(ADMIN_KEYS.posts, []);
  const tb = document.getElementById('postsTable');
  tb.innerHTML = data.length ? data.map(x=>`<tr><td>${x.type}</td><td>${x.title}</td><td>${ADMIN_TOPIC_INFO[x.topic]||x.topic}</td><td>${x.link?`<a href="${x.link}" target="_blank">Mở liên kết</a>`:'—'}</td></tr>`).join('') : '<tr><td colspan="4">Chưa có nội dung nào.</td></tr>';
  document.getElementById('metricLessons').textContent = 12 + data.filter(x=>x.type==='Bài học').length;
  document.getElementById('metricVideos').textContent = 21 + data.filter(x=>x.type!=='Bài học').length;
}
function renderQuestions(){
  const data = loadData(ADMIN_KEYS.questions, []);
  const tb = document.getElementById('questionsTable');
  tb.innerHTML = data.length ? data.map(x=>`<tr><td>${ADMIN_TOPIC_INFO[x.topic]||x.topic}</td><td>${x.q}</td><td>${x.answer}</td><td>${x.level}</td></tr>`).join('') : '<tr><td colspan="4">Chưa có câu hỏi nào.</td></tr>';
  const builtIn = typeof QUESTION_BANK !== 'undefined' ? Object.values(QUESTION_BANK).reduce((s,a)=>s+a.length,0) : 0;
  document.getElementById('metricQuestions').textContent = builtIn + data.length;
}
function renderExams(){
  const data = loadData(ADMIN_KEYS.exams, []);
  const tb = document.getElementById('examsTable');
  tb.innerHTML = data.length ? data.map(x=>`<tr><td>${x.title}</td><td>${x.mode}</td><td>${x.count}</td><td>${x.time} phút</td><td>${x.audience}</td></tr>`).join('') : '<tr><td colspan="5">Chưa có đề thi nào.</td></tr>';
}
function renderStudents(){
  const data = loadData(ADMIN_KEYS.students, []);
  const tb = document.getElementById('studentsTable');
  tb.innerHTML = data.length ? data.map(x=>`<tr><td>${x.name}</td><td>${x.className}</td><td>${x.lessons}</td><td>${x.attempts}</td><td>${x.score}%</td><td>${x.weak}</td></tr>`).join('') : '<tr><td colspan="6">Chưa có dữ liệu học sinh.</td></tr>';
  document.getElementById('metricStudents').textContent = data.length;
}
document.addEventListener('DOMContentLoaded', ()=>{
  fillTopicOptions(['postTopic','questionTopic','examTopic','studentWeak']);
  initTabs();
  renderContentTable(); renderPosts(); renderQuestions(); renderExams(); renderStudents();

  const postFile = document.getElementById('postFile');
  const postFileInfo = document.getElementById('postFileInfo');
  postFile?.addEventListener('change', ()=>{
    postFileInfo.textContent = postFile.files.length ? `Đã chọn: ${postFile.files[0].name}` : 'Chưa chọn tệp.';
  });

  document.getElementById('postForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const data = loadData(ADMIN_KEYS.posts, []);
    data.unshift({
      type: document.getElementById('postType').value,
      topic: document.getElementById('postTopic').value,
      title: document.getElementById('postTitle').value.trim(),
      desc: document.getElementById('postDesc').value.trim(),
      link: document.getElementById('postLink').value.trim(),
      fileName: postFile?.files?.[0]?.name || ''
    });
    saveData(ADMIN_KEYS.posts, data);
    e.target.reset(); postFileInfo.textContent = 'Chưa chọn tệp.'; renderPosts();
  });
  document.getElementById('resetPostForm')?.addEventListener('click', ()=>{ document.getElementById('postForm').reset(); postFileInfo.textContent = 'Chưa chọn tệp.'; });

  document.getElementById('questionForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const data = loadData(ADMIN_KEYS.questions, []);
    data.unshift({
      topic: document.getElementById('questionTopic').value,
      level: document.getElementById('questionLevel').value,
      q: document.getElementById('questionTextInput').value.trim(),
      options:[document.getElementById('optA').value.trim(),document.getElementById('optB').value.trim(),document.getElementById('optC').value.trim(),document.getElementById('optD').value.trim()],
      answer: document.getElementById('questionAnswer').value,
      explanation: document.getElementById('questionExplain').value.trim()
    });
    saveData(ADMIN_KEYS.questions, data);
    e.target.reset(); renderQuestions();
  });
  document.getElementById('resetQuestionForm')?.addEventListener('click', ()=>document.getElementById('questionForm').reset());

  document.getElementById('examFormAdmin')?.addEventListener('submit', e=>{
    e.preventDefault();
    const data = loadData(ADMIN_KEYS.exams, []);
    data.unshift({
      title: document.getElementById('examTitle').value.trim(),
      mode: document.getElementById('examMode').value,
      topic: document.getElementById('examTopic').value,
      count: document.getElementById('examCount').value,
      time: document.getElementById('examTime').value,
      audience: document.getElementById('examAudience').value.trim(),
      desc: document.getElementById('examDesc').value.trim()
    });
    saveData(ADMIN_KEYS.exams, data);
    e.target.reset(); renderExams();
  });
  document.getElementById('resetExamForm')?.addEventListener('click', ()=>document.getElementById('examFormAdmin').reset());

  document.getElementById('studentForm')?.addEventListener('submit', e=>{
    e.preventDefault();
    const data = loadData(ADMIN_KEYS.students, []);
    data.unshift({
      name: document.getElementById('studentName').value.trim(),
      className: document.getElementById('studentClass').value.trim(),
      lessons: document.getElementById('studentLessons').value,
      attempts: document.getElementById('studentAttempts').value,
      score: document.getElementById('studentScore').value,
      weak: document.getElementById('studentWeak').selectedOptions[0].textContent
    });
    saveData(ADMIN_KEYS.students, data);
    e.target.reset(); renderStudents();
  });
  document.getElementById('loadLocalQuizData')?.addEventListener('click', ()=>{
    const hist = JSON.parse(localStorage.getItem('tri_thuc_so_history') || '[]');
    const data = loadData(ADMIN_KEYS.students, []);
    hist.slice(0,3).forEach((row, idx)=>{
      data.unshift({
        name:`Học sinh mẫu ${idx+1}`,
        className:'12A1',
        lessons:7+idx,
        attempts:idx+1,
        score:parseInt(String(row.percent).replace('%','')) || 0,
        weak:row.weak || '—'
      });
    });
    saveData(ADMIN_KEYS.students, data);
    renderStudents();
  });
});
