
const qs = (s, e=document) => e.querySelector(s);
const qsa = (s, e=document) => [...e.querySelectorAll(s)];

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = qs('.menu-toggle');
  const navLinks = qs('.nav-links');
  if(menuToggle && navLinks){
    menuToggle.addEventListener('click', ()=>navLinks.classList.toggle('show'));
  }

  qsa('[data-track]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const key = btn.dataset.track;
      const stats = JSON.parse(localStorage.getItem('thtin_stats') || '{}');
      stats[key] = (stats[key] || 0) + 1;
      localStorage.setItem('thtin_stats', JSON.stringify(stats));
      renderStats();
    });
  });

  const subjectFilter = qs('#subjectFilter');
  const subjectSearch = qs('#subjectSearch');
  const subjectCards = qsa('.subject-card');
  const applyFilter = () => {
    const keyword = (subjectSearch?.value || '').toLowerCase().trim();
    const filter = subjectFilter?.value || 'all';
    subjectCards.forEach(card=>{
      const text = card.innerText.toLowerCase();
      const tag = card.dataset.group;
      const okKeyword = !keyword || text.includes(keyword);
      const okTag = filter === 'all' || tag === filter;
      card.style.display = okKeyword && okTag ? '' : 'none';
    });
  };
  subjectFilter?.addEventListener('change', applyFilter);
  subjectSearch?.addEventListener('input', applyFilter);

  initQuickQuiz();
  initExam();
  initChatbot();
  initUploadBox();
  renderStats();
  renderBankCount();
});

function initQuickQuiz(){
  const form = document.getElementById('quickQuizForm');
  const result = document.getElementById('quickQuizResult');
  if(!form || !result) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const answers = { q1: 'B', q2: 'C', q3: 'A' };
    let score = 0;
    let html = '<h4>Kết quả luyện nhanh</h4><ol>';
    Object.entries(answers).forEach(([q, correct], i)=>{
      const val = form.querySelector(`input[name="${q}"]:checked`)?.value;
      const ok = val === correct;
      if(ok) score++;
      html += `<li>Câu ${i+1}: ${ok ? 'Đúng' : `Sai (đáp án đúng: ${correct})`}</li>`;
    });
    html += `</ol><b>Điểm: ${score}/${Object.keys(answers).length}</b>`;
    result.innerHTML = html;
  });
}

function initExam(){
  const btn = document.getElementById('mockExamBtn');
  const box = document.getElementById('mockExamResult');
  if(!btn || !box) return;
  btn.addEventListener('click', ()=>{
    box.innerHTML = 'Đề thi mẫu đã sẵn sàng. Em vào <b>Thi thử</b> để làm bài 24 câu trắc nghiệm + 6 câu đúng/sai có đồng hồ đếm giờ.';
  });
}

function normalizeText(str=''){
  return str.toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/đ/g,'d').replace(/[^a-z0-9\s]/g,' ')
    .replace(/\s+/g,' ').trim();
}

function getSubjectByPrompt(prompt){
  const p = normalizeText(prompt);
  const map = [
    { ids:['chu de a','chu de 1','may tinh','xa hoi tri thuc','ai'], key:'may_tinh_xh_tri_thuc', label:'Chủ đề A - Máy tính và xã hội tri thức' },
    { ids:['chu de b','mang','internet','router','modem'], key:'mang_internet', label:'Chủ đề B - Mạng máy tính và Internet' },
    { ids:['chu de c','luu tru','tim kiem','trao doi thong tin','gmail','drive'], key:'co_so_du_lieu', label:'Chủ đề C - Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin' },
    { ids:['chu de d','dao duc','phap luat','van hoa so','lua dao'], key:'dao_duc_so', label:'Chủ đề D - Đạo đức, pháp luật và văn hoá số' },
    { ids:['chu de e','ung dung tin hoc','do hoa','inkscape','mobirise'], key:'thiet_ke_web', label:'Chủ đề E - Ứng dụng tin học' },
    { ids:['chu de f','giai quyet van de','python','html','css','sql','csdl'], key:'python_gqvd', label:'Chủ đề F - Giải quyết vấn đề với sự trợ giúp của máy tính' },
    { ids:['chu de g','huong nghiep'], key:'huong_nghiep', label:'Chủ đề G - Hướng nghiệp với tin học' },
  ];
  return map.find(item=>item.ids.some(k=>p.includes(k)));
}

function searchQuestions(prompt){
  if(typeof QUESTION_BANK === 'undefined') return [];
  const p = normalizeText(prompt);
  const tokens = p.split(' ').filter(w=>w.length > 1);
  const items = [];
  Object.entries(QUESTION_BANK).forEach(([topic, arr])=>{
    (arr || []).forEach(item=>{
      const hay = normalizeText([item.q, ...(item.options || []), item.explanation || '', item.topic || '', topic].join(' '));
      let score = 0;
      tokens.forEach(t=>{ if(hay.includes(t)) score += (t.length > 3 ? 2 : 1); });
      if(p && hay.includes(p)) score += 6;
      if(score > 0) items.push({...item, _score: score, _topic: topic});
    });
  });
  return items.sort((a,b)=>b._score-a._score).slice(0, 5);
}

function subjectSummary(subjectKey){
  if(typeof SUBJECTS_DATA === 'undefined') return '';
  const found = SUBJECTS_DATA.find(s => s.quiz_topic === subjectKey);
  if(!found) return '';
  const goals = (found.goals || []).slice(0,3).map(x=>`- ${x}`).join('\n');
  const summary = (found.summary || []).slice(0,3).map(x=>`- ${x}`).join('\n');
  return `${found.badge} – ${found.title}\nMục tiêu chính:\n${goals}\nKiến thức trọng tâm:\n${summary}`;
}

function randomQuestionsByTopic(subjectKey, count=3){
  const bank = (typeof QUESTION_BANK !== 'undefined' && QUESTION_BANK[subjectKey]) ? [...QUESTION_BANK[subjectKey]] : [];
  for(let i = bank.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [bank[i], bank[j]] = [bank[j], bank[i]];
  }
  return bank.slice(0, count);
}

function buildBotReply(prompt){
  const raw = (prompt || '').trim();
  const p = normalizeText(raw);
  if(!p) return 'Em hãy nhập câu hỏi cụ thể, ví dụ: “Ôn nhanh chủ đề C”, “Giải thích khóa chính”, hoặc “Cho em 3 câu hỏi về HTML”.';

  if(['xin chao','chao','hello','hi'].includes(p)){
    return 'Chào em. Mình có thể tóm tắt kiến thức, tìm câu hỏi gần đúng trong ngân hàng, giải thích đáp án và gợi ý ôn theo từng chủ đề A đến G.';
  }

  const subject = getSubjectByPrompt(raw);
  if(p.includes('on nhanh') || p.includes('tom tat') || p.includes('he thong') || p.includes('chu de')){
    if(subject){
      return subjectSummary(subject.key) || `Mình đã nhận ra ${subject.label}. Em hãy hỏi tiếp theo kiểu: “Cho em 3 câu hỏi của chủ đề này” hoặc “Giải thích một câu về ${subject.label}”.`;
    }
  }

  if((p.includes('3 cau hoi') || p.includes('ba cau hoi') || p.includes('luyen nhanh') || p.includes('cho em cau hoi')) && subject){
    const picks = randomQuestionsByTopic(subject.key, 3);
    if(picks.length){
      return `${subject.label} – 3 câu luyện nhanh:\n\n${picks.map((q, i)=>`${i+1}. ${q.q}\nĐáp án: ${q.answer || 'Chưa có'}${q.explanation ? `\nGiải thích: ${q.explanation}` : ''}`).join('\n\n')}`;
    }
  }

  const hits = searchQuestions(raw);
  if(hits.length){
    const best = hits[0];
    let text = `Mình tìm thấy câu gần nhất trong ngân hàng:\n\n${best.q}`;
    if(best.options?.length){
      text += `\n${best.options.map((op, i)=>`${String.fromCharCode(65+i)}. ${op}`).join('\n')}`;
    }
    if(best.answer) text += `\n\nĐáp án gợi ý: ${best.answer}`;
    if(best.explanation) text += `\nGiải thích: ${best.explanation}`;
    if(hits[1]) text += `\n\nGợi ý thêm: em có thể hỏi tiếp về “${hits[1].q.slice(0, 70)}...”`;
    return text;
  }

  const generalRules = [
    { keys:['html','css','javascript'], text:'Gợi nhớ nhanh: HTML tạo cấu trúc, CSS định dạng giao diện, JavaScript tạo tương tác. Khi học web nên học theo thứ tự HTML → CSS → thao tác biểu mẫu → liên kết → bảng → bố cục.' },
    { keys:['sql','csdl','co so du lieu','khoa chinh','primary key'], text:'CSDL là tập hợp dữ liệu có tổ chức. Các ý rất hay gặp trong đề: bảng, bản ghi, trường, khóa chính, khóa ngoài, truy vấn, cập nhật, toàn vẹn và bảo mật dữ liệu.' },
    { keys:['python','for','while','ham'], text:'Khi ôn lập trình, em nên nắm chắc: kiểu dữ liệu, biến, nhập xuất, rẽ nhánh if, vòng lặp for/while, danh sách, hàm, kiểm thử và gỡ lỗi.' },
    { keys:['mang','internet','router','modem','switch'], text:'Mạng máy tính cho phép thiết bị trao đổi dữ liệu. Router định tuyến giữa các mạng, modem chuyển đổi tín hiệu để kết nối Internet, switch chuyển dữ liệu tới đúng cổng đích.' },
    { keys:['ai','tri tue nhan tao'], text:'AI là lĩnh vực giúp máy tính thực hiện một số nhiệm vụ thông minh như nhận diện, dự đoán và xử lí ngôn ngữ. Khi học cần nhớ cả ứng dụng lẫn rủi ro và nguyên tắc sử dụng có trách nhiệm.' },
  ];
  const rule = generalRules.find(r => r.keys.some(k => p.includes(k)));
  if(rule) return rule.text;

  return 'Mình chưa tìm được câu khớp hoàn toàn. Em thử hỏi rõ hơn theo mẫu: “Ôn nhanh chủ đề F”, “Cho em 3 câu hỏi về HTML”, “Giải thích khóa chính”, hoặc “Tìm câu về Google Drive”.';
}

function initChatbot(){
  const input = document.getElementById('chatInput');
  const btn = document.getElementById('sendChat');
  const box = document.getElementById('chatWindow');
  const status = document.getElementById('aiStatus');
  if(!input || !btn || !box) return;

  function append(text, who='bot'){
    const div = document.createElement('div');
    div.className = `msg ${who}`;
    div.innerHTML = String(text).replace(/\n/g, '<br>');
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  function ask(){
    const text = input.value.trim();
    if(!text) return;
    append(text, 'user');
    const reply = buildBotReply(text);
    append(reply, 'bot');
    if(status) status.textContent = 'AI đang hoạt động với ngân hàng câu hỏi nội bộ và dữ liệu chủ đề của website.';
    input.value = '';
  }

  append('Xin chào. Mình là trợ lý học tập của Tri Thức Số. Em có thể hỏi lý thuyết, xin giải thích đáp án, hoặc nhờ tạo câu hỏi luyện theo chủ đề.');
  btn.addEventListener('click', ask);
  input.addEventListener('keydown', e=>{ if(e.key === 'Enter') ask(); });
  qsa('.ask-chip').forEach(chip => chip.addEventListener('click', ()=>{ input.value = chip.dataset.prompt || chip.textContent; ask(); }));
}

function initUploadBox(){
  const input = document.getElementById('wordUpload');
  const output = document.getElementById('uploadResult');
  if(!input || !output) return;
  input.addEventListener('change', ()=>{
    if(!input.files.length){
      output.textContent = 'Chưa có tệp nào được chọn.';
      return;
    }
    const f = input.files[0];
    output.innerHTML = `<b>Đã chọn tệp:</b> ${f.name} (${Math.round(f.size/1024)} KB).<br><span class="small">Bản website tĩnh này hiển thị tên tệp để mô phỏng chức năng tải nội dung Word lên. Nếu muốn lưu thật lên máy chủ hoặc Google Drive, cần gắn thêm backend/Apps Script.</span>`;
  });
}

function renderStats(){
  // chỗ giữ sẵn cho phần thống kê khi cần mở rộng
}

function renderBankCount(){
  if (typeof QUESTION_BANK !== 'undefined') {
    const total = Object.values(QUESTION_BANK).reduce((s, arr) => s + arr.length, 0);
    const box = document.getElementById('bankQuestionCount');
    if (box) box.textContent = total;
  }
}
