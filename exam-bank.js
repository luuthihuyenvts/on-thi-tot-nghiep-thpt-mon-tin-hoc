const TRUE_FALSE_BANK = [
  {
    id: 'tf_01',
    topic: 'dao_duc_so',
    level: 'Thông hiểu',
    stem: 'Ứng xử có văn hoá trên môi trường số là việc sử dụng thiết bị số và ứng dụng trực tuyến một cách an toàn, trách nhiệm và tôn trọng người khác.',
    statements: [
      { key: 'a', text: 'Gửi email cho người khác bằng chữ in hoa toàn bộ là hành vi lịch sự.', answer: false },
      { key: 'b', text: 'Chia sẻ thông tin cá nhân của người khác mà không được phép là vi phạm quyền riêng tư.', answer: true },
      { key: 'c', text: 'Nên sử dụng ngôn ngữ lịch sự và tôn trọng khi giao tiếp trên môi trường số.', answer: true },
      { key: 'd', text: 'Không nên kiểm tra thông tin trước khi chia sẻ trên mạng xã hội.', answer: false }
    ],
    explanation: 'Các phát biểu này bám sát nhóm nội dung ứng xử văn hoá và an toàn trên mạng trong tài liệu đề thi thử.'
  },
  {
    id: 'tf_02',
    topic: 'dao_duc_so',
    level: 'Thông hiểu',
    stem: 'Để tôn trọng bản quyền, người dùng nên mua phần mềm bản quyền, xin phép tác giả khi sử dụng tác phẩm của họ và ghi rõ nguồn gốc khi chia sẻ thông tin.',
    statements: [
      { key: 'a', text: 'Không cần mua phần mềm bản quyền nếu có thể sử dụng miễn phí.', answer: false },
      { key: 'b', text: 'Nên ghi rõ nguồn gốc khi chia sẻ thông tin trên Internet.', answer: true },
      { key: 'c', text: 'Không cần xin phép tác giả khi sử dụng tác phẩm của họ cho mục đích học tập.', answer: false },
      { key: 'd', text: 'Tôn trọng bản quyền là trách nhiệm của mỗi người dùng Internet.', answer: true }
    ],
    explanation: 'Bản quyền là nội dung pháp lí quan trọng trong môi trường số.'
  },
  {
    id: 'tf_03',
    topic: 'may_tinh_xh_tri_thuc',
    level: 'Thông hiểu',
    stem: 'Trí tuệ nhân tạo tạo đột phá lớn nhưng cần được sử dụng đúng cách và quản lí chặt chẽ.',
    statements: [
      { key: 'a', text: 'AI sẽ thay thế hoàn toàn con người trong mọi lĩnh vực.', answer: false },
      { key: 'b', text: 'AI hoàn toàn không ảnh hưởng đến quyền riêng tư cá nhân.', answer: false },
      { key: 'c', text: 'AI có khả năng giả dạng con người trong một số tình huống như giọng nói hoặc hình ảnh tổng hợp.', answer: true },
      { key: 'd', text: 'Kết quả do AI đưa ra luôn đúng tuyệt đối nên không cần kiểm chứng.', answer: false }
    ],
    explanation: 'AI có nhiều ứng dụng nhưng vẫn tồn tại rủi ro về riêng tư, đạo đức và độ chính xác.'
  },
  {
    id: 'tf_04',
    topic: 'dao_duc_so',
    level: 'Thông hiểu',
    stem: 'Nghiện Internet là tình trạng sử dụng Internet quá mức, ảnh hưởng đến sức khỏe, công việc và các mối quan hệ.',
    statements: [
      { key: 'a', text: 'Nghiện Internet không phải là một vấn đề nghiêm trọng.', answer: false },
      { key: 'b', text: 'Nên dành thời gian cho các hoạt động khác ngoài việc sử dụng Internet.', answer: true },
      { key: 'c', text: 'Nên sử dụng Internet mọi lúc mọi nơi.', answer: false },
      { key: 'd', text: 'Không nên hạn chế thời gian sử dụng Internet.', answer: false }
    ],
    explanation: 'Cần biết tự quản lí thời gian sử dụng Internet để bảo vệ sức khỏe và học tập.'
  },
  {
    id: 'tf_05',
    topic: 'co_so_du_lieu',
    level: 'Vận dụng',
    stem: 'Xét tình huống về cơ sở dữ liệu của cửa hàng tạp hoá gồm ba bảng KHACHHANG, SANPHAM và HOADON.',
    statements: [
      { key: 'a', text: 'Trong Excel có thể dùng hàm MAX để tìm sản phẩm có giá bán cao nhất.', answer: true },
      { key: 'b', text: 'Không thể lọc khách hàng có tên là "Mai" trong Excel.', answer: false },
      { key: 'c', text: 'MaSP và MaKH chắc chắn là khóa chính của bảng HOADON.', answer: false },
      { key: 'd', text: 'Muốn liệt kê khách hàng mua sản phẩm mã BG cần nối bảng phù hợp thay vì chỉ đặt điều kiện trên SANPHAM mà không nối bảng đó.', answer: true }
    ],
    explanation: 'Dạng đúng/sai về CSDL cần phân tích khóa và cách nối bảng trong truy vấn.'
  },
  {
    id: 'tf_06',
    topic: 'mang_internet',
    level: 'Thông hiểu',
    stem: 'Cho các nhận định về thiết bị mạng và giao thức truyền dữ liệu.',
    statements: [
      { key: 'a', text: 'Access Point có thể cung cấp kết nối Internet cho nhiều máy tính cùng lúc.', answer: true },
      { key: 'b', text: 'Switch chỉ gửi dữ liệu đến đúng cổng của thiết bị đích trong mạng LAN.', answer: true },
      { key: 'c', text: 'Modem có chức năng chính là lưu trữ dữ liệu cho các thiết bị mạng.', answer: false },
      { key: 'd', text: 'TCP là giao thức có cơ chế kiểm tra lỗi và truyền lại dữ liệu khi cần.', answer: true }
    ],
    explanation: 'Đây là các nhận định trọng tâm hay gặp trong đề thi thử về mạng máy tính.'
  },
  {
    id: 'tf_07',
    topic: 'huong_nghiep',
    level: 'Thông hiểu',
    stem: 'Cho các nhận định về hướng nghiệp với Tin học.',
    statements: [
      { key: 'a', text: 'Ngành quản trị mạng đòi hỏi hiểu biết về thiết bị mạng, cấu hình và xử lí sự cố.', answer: true },
      { key: 'b', text: 'Thiết kế đồ hoạ chỉ cần biết vẽ tay, không cần dùng phần mềm máy tính.', answer: false },
      { key: 'c', text: 'Người làm CNTT cần học tập suốt đời vì công nghệ thay đổi nhanh.', answer: true },
      { key: 'd', text: 'Kĩ năng giao tiếp và làm việc nhóm không quan trọng đối với nghề Tin học.', answer: false }
    ],
    explanation: 'Người học Tin học cần kết hợp chuyên môn với kĩ năng mềm và thái độ học tập suốt đời.'
  },
  {
    id: 'tf_08',
    topic: 'may_tinh_xh_tri_thuc',
    level: 'Vận dụng',
    stem: 'Đánh giá các nhận định về ứng dụng của AI trong đời sống.',
    statements: [
      { key: 'a', text: 'Nhận diện khuôn mặt mở khóa điện thoại là một ứng dụng của AI.', answer: true },
      { key: 'b', text: 'Hệ chuyên gia chỉ xuất hiện trong lĩnh vực giải trí.', answer: false },
      { key: 'c', text: 'AI có thể hỗ trợ chẩn đoán bệnh dựa trên ảnh y khoa.', answer: true },
      { key: 'd', text: 'Việc dùng AI trong học tập luôn cho kết quả chính xác tuyệt đối nên không cần kiểm chứng.', answer: false }
    ],
    explanation: 'AI có nhiều ứng dụng thực tế nhưng kết quả cần được con người kiểm chứng.'
  },
  {
    id: 'tf_09',
    topic: 'mang_internet',
    level: 'Thông hiểu',
    stem: 'Cho các phát biểu về địa chỉ IP và chia sẻ tài nguyên mạng.',
    statements: [
      { key: 'a', text: 'Địa chỉ IP giúp xác định thiết bị trên mạng.', answer: true },
      { key: 'b', text: 'Máy in mạng có thể được nhiều máy tính trong LAN cùng sử dụng.', answer: true },
      { key: 'c', text: 'Router chỉ dùng để cấp điện cho thiết bị mạng.', answer: false },
      { key: 'd', text: 'IPv4 và IPv6 là hai phiên bản địa chỉ IP đang được sử dụng.', answer: true }
    ],
    explanation: 'IP định danh thiết bị, tài nguyên mạng có thể chia sẻ; router không phải thiết bị cấp điện.'
  },
  {
    id: 'tf_10',
    topic: 'co_so_du_lieu',
    level: 'Thông hiểu',
    stem: 'Xét các nhận định về bảng, bản ghi và trường dữ liệu.',
    statements: [
      { key: 'a', text: 'Mỗi hàng trong bảng thường biểu diễn một bản ghi.', answer: true },
      { key: 'b', text: 'Mỗi cột trong bảng biểu diễn một trường dữ liệu.', answer: true },
      { key: 'c', text: 'Khóa ngoại không liên quan đến việc liên kết giữa các bảng.', answer: false },
      { key: 'd', text: 'Thiết kế CSDL tốt giúp giảm trùng lặp và tăng tính nhất quán.', answer: true }
    ],
    explanation: 'Khóa ngoại thường dùng để liên kết bảng; cấu trúc bảng gồm trường và bản ghi.'
  },
  {
    id: 'tf_11',
    topic: 'dao_duc_so',
    level: 'Thông hiểu',
    stem: 'Cho các nhận định về pháp luật và an toàn số.',
    statements: [
      { key: 'a', text: 'Tự ý sử dụng tác phẩm số của người khác mà không xin phép có thể vi phạm bản quyền.', answer: true },
      { key: 'b', text: 'Mật khẩu mạnh nên kết hợp chữ hoa, chữ thường, số và kí tự đặc biệt.', answer: true },
      { key: 'c', text: 'Có thể công khai mọi thông tin cá nhân lên mạng vì mạng xã hội chỉ dành cho bạn bè.', answer: false },
      { key: 'd', text: 'Bắt nạt qua mạng là hành vi cần lên án và không nên tiếp tay lan truyền.', answer: true }
    ],
    explanation: 'An toàn số gắn với bảo mật, quyền riêng tư, bản quyền và ứng xử văn minh trên mạng.'
  },
  {
    id: 'tf_12',
    topic: 'thiet_ke_web',
    level: 'Vận dụng',
    stem: 'Đánh giá các phát biểu sau về trang web và biểu mẫu HTML.',
    statements: [
      { key: 'a', text: 'Thuộc tính action của thẻ <form> dùng để chỉ nơi nhận dữ liệu khi gửi biểu mẫu.', answer: true },
      { key: 'b', text: 'input type="password" giúp ẩn kí tự khi người dùng nhập.', answer: true },
      { key: 'c', text: 'Danh sách không thứ tự trong HTML thường dùng cặp thẻ <ol>...</ol>.', answer: false },
      { key: 'd', text: 'Có thể nhúng video bằng thẻ <video>.', answer: true }
    ],
    explanation: 'Danh sách không thứ tự dùng thẻ <ul>; action, password và video đều là các thành phần đúng.'
  },
  {
    id: 'tf_13',
    topic: 'python_gqvd',
    level: 'Thông hiểu',
    stem: 'Cho các nhận định về biến, điều kiện và thuật toán.',
    statements: [
      { key: 'a', text: 'Câu lệnh if dùng để rẽ nhánh theo điều kiện.', answer: true },
      { key: 'b', text: 'Thuật toán là dãy hữu hạn các bước để giải quyết một bài toán.', answer: true },
      { key: 'c', text: 'Trong Python, tên biến không được bắt đầu bằng chữ cái.', answer: false },
      { key: 'd', text: 'Có thể dùng list để lưu nhiều giá trị trong cùng một biến.', answer: true }
    ],
    explanation: 'Tên biến Python có thể bắt đầu bằng chữ cái hoặc dấu gạch dưới; các phát biểu còn lại đúng.'
  },
  {
    id: 'tf_14',
    topic: 'huong_nghiep',
    level: 'Vận dụng',
    stem: 'Cho các nhận định về nhóm nghề Tin học.',
    statements: [
      { key: 'a', text: 'Quản trị cơ sở dữ liệu cần chú ý đến sao lưu, bảo mật và tối ưu truy cập.', answer: true },
      { key: 'b', text: 'Chuyên gia bảo mật hệ thống không cần hiểu về các hình thức tấn công mạng.', answer: false },
      { key: 'c', text: 'Lập trình viên thường cần hiểu cấu trúc dữ liệu và giải thuật.', answer: true },
      { key: 'd', text: 'Tìm hiểu thông tin tuyển dụng từ các trang nghề nghiệp uy tín là một cách định hướng nghề nghiệp tốt.', answer: true }
    ],
    explanation: 'Các nghề trong Tin học đòi hỏi kiến thức nền phù hợp và cần chủ động cập nhật thông tin nghề nghiệp.'
  },
  {
    id: 'tf_15',
    topic: 'may_tinh_xh_tri_thuc',
    level: 'Thông hiểu',
    stem: 'Xét các phát biểu sau về máy tính và xã hội số.',
    statements: [
      { key: 'a', text: 'Máy tính hỗ trợ con người lưu trữ, xử lí và trao đổi thông tin nhanh hơn.', answer: true },
      { key: 'b', text: 'Xã hội số làm giảm hoàn toàn nguy cơ lộ lọt thông tin cá nhân.', answer: false },
      { key: 'c', text: 'Kĩ năng số ngày càng quan trọng trong học tập và lao động hiện đại.', answer: true },
      { key: 'd', text: 'Mọi quyết định của AI đều phải được chấp nhận mà không cần con người giám sát.', answer: false }
    ],
    explanation: 'Xã hội số mang lại nhiều lợi ích nhưng vẫn tồn tại rủi ro; con người cần giám sát khi dùng AI.'
  },
  {
    id: 'tf_16',
    topic: 'mang_internet',
    level: 'Thông hiểu',
    stem: 'Cho các phát biểu về an toàn khi sử dụng Internet.',
    statements: [
      { key: 'a', text: 'Nên xác minh đường link trước khi đăng nhập tài khoản để tránh lừa đảo.', answer: true },
      { key: 'b', text: 'Wi‑Fi công cộng luôn an toàn tuyệt đối khi giao dịch tài chính.', answer: false },
      { key: 'c', text: 'Cập nhật hệ điều hành và phần mềm giúp vá lỗ hổng bảo mật.', answer: true },
      { key: 'd', text: 'Chỉ cần cài phần mềm diệt virus là đủ, không cần cẩn trọng khi tải tệp lạ.', answer: false }
    ],
    explanation: 'An toàn Internet cần kết hợp thói quen sử dụng đúng, cập nhật phần mềm và cảnh giác với liên kết/tệp lạ.'
  },
  {
    id: 'tf_17',
    topic: 'co_so_du_lieu',
    level: 'Vận dụng',
    stem: 'Xét các phát biểu về khai thác cơ sở dữ liệu.',
    statements: [
      { key: 'a', text: 'Truy vấn giúp tìm kiếm, lọc và sắp xếp dữ liệu theo yêu cầu.', answer: true },
      { key: 'b', text: 'Biểu mẫu (form) thường hỗ trợ nhập và chỉnh sửa dữ liệu thuận tiện hơn.', answer: true },
      { key: 'c', text: 'Báo cáo (report) chỉ dùng để xóa dữ liệu hàng loạt.', answer: false },
      { key: 'd', text: 'Sao lưu dữ liệu định kì là việc cần thiết để giảm rủi ro mất mát dữ liệu.', answer: true }
    ],
    explanation: 'Query, form, report là các công cụ khai thác phổ biến của CSDL; sao lưu định kì rất quan trọng.'
  },
  {
    id: 'tf_18',
    topic: 'dao_duc_so',
    level: 'Vận dụng',
    stem: 'Xét các cách ứng xử khi học tập và làm việc với AI.',
    statements: [
      { key: 'a', text: 'Có thể dùng AI để gợi ý ý tưởng nhưng nên tự kiểm tra và chỉnh sửa nội dung trước khi nộp.', answer: true },
      { key: 'b', text: 'Sao chép nguyên văn mọi nội dung AI tạo ra và nhận là của mình là phù hợp đạo đức.', answer: false },
      { key: 'c', text: 'Khai thác AI có trách nhiệm giúp tiết kiệm thời gian và hỗ trợ học tập hiệu quả hơn.', answer: true },
      { key: 'd', text: 'Không cần quan tâm đến nguy cơ sai lệch thông tin khi dùng AI.', answer: false }
    ],
    explanation: 'AI là công cụ hỗ trợ, không thay thế trách nhiệm học tập và kiểm chứng thông tin của người dùng.'
  }
];

const EXAM_BANK = [
  {
    id: 'exam_01',
    title: 'Đề 01 - Chuẩn 24 + 6',
    group: 'bo2026',
    source: 'Mô phỏng cấu trúc mới',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Đề mở đầu theo đúng cấu trúc 24 câu trắc nghiệm và 6 câu đúng/sai.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_001','may_tinh_xh_tri_thuc_002','may_tinh_xh_tri_thuc_003','may_tinh_xh_tri_thuc_004','mang_internet_004','mang_internet_005','mang_internet_006','mang_internet_007','co_so_du_lieu_001','co_so_du_lieu_002','co_so_du_lieu_003','dao_duc_so_001','dao_duc_so_002','dao_duc_so_003','thiet_ke_web_001','thiet_ke_web_002','thiet_ke_web_003','thiet_ke_web_004','python_gqvd_001','python_gqvd_002','python_gqvd_003','huong_nghiep_001','huong_nghiep_002','huong_nghiep_003'],
    tfQuestions: ['tf_01','tf_02','tf_03','tf_04','tf_05','tf_06']
  },
  {
    id: 'exam_02',
    title: 'Đề 02 - Tăng dần độ khó',
    group: 'bo2026',
    source: 'Mô phỏng cấu trúc mới',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Đề tổng hợp nền tảng và vận dụng cơ bản.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_005','may_tinh_xh_tri_thuc_006','may_tinh_xh_tri_thuc_007','may_tinh_xh_tri_thuc_008','mang_internet_008','mang_internet_009','mang_internet_010','mang_internet_011','co_so_du_lieu_004','co_so_du_lieu_005','co_so_du_lieu_006','dao_duc_so_004','dao_duc_so_005','dao_duc_so_006','thiet_ke_web_005','thiet_ke_web_006','thiet_ke_web_007','thiet_ke_web_008','python_gqvd_004','python_gqvd_005','python_gqvd_006','huong_nghiep_004','huong_nghiep_005','huong_nghiep_006'],
    tfQuestions: ['tf_07','tf_08','tf_09','tf_10','tf_11','tf_12']
  },
  {
    id: 'exam_03',
    title: 'Đề 03 - AI, mạng, web',
    group: 'bo2026',
    source: 'Mô phỏng cấu trúc mới',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Tập trung các chủ đề thường xuất hiện trong đề thi thử.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_009','may_tinh_xh_tri_thuc_010','may_tinh_xh_tri_thuc_011','may_tinh_xh_tri_thuc_012','mang_internet_012','mang_internet_013','mang_internet_014','mang_internet_015','thiet_ke_web_009','thiet_ke_web_010','thiet_ke_web_011','thiet_ke_web_012','dao_duc_so_007','dao_duc_so_008','dao_duc_so_009','dao_duc_so_010','python_gqvd_007','python_gqvd_008','python_gqvd_009','co_so_du_lieu_007','huong_nghiep_007','huong_nghiep_008','huong_nghiep_009','co_so_du_lieu_008'],
    tfQuestions: ['tf_13','tf_14','tf_15','tf_16','tf_17','tf_18']
  },
  {
    id: 'exam_04',
    title: 'Đề 04 - CSDL và Python',
    group: 'bo2026',
    source: 'Mô phỏng cấu trúc mới',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Đề nhấn vào thuật toán, dữ liệu và cơ sở dữ liệu.',
    mcqQuestions: ['python_gqvd_010','python_gqvd_011','python_gqvd_012','python_gqvd_013','python_gqvd_014','mang_internet_016','mang_internet_017','may_tinh_xh_tri_thuc_013','may_tinh_xh_tri_thuc_014','co_so_du_lieu_009','co_so_du_lieu_010','co_so_du_lieu_011','co_so_du_lieu_012','co_so_du_lieu_013','dao_duc_so_011','dao_duc_so_012','thiet_ke_web_013','thiet_ke_web_014','thiet_ke_web_015','huong_nghiep_010','huong_nghiep_011','huong_nghiep_012','may_tinh_xh_tri_thuc_015','mang_internet_018'],
    tfQuestions: ['tf_03','tf_06','tf_10','tf_13','tf_17','tf_18']
  },
  {
    id: 'exam_05',
    title: 'Đề 05 - Mô phỏng đề tỉnh',
    group: 'provincial',
    source: 'Phỏng theo đề thử các tỉnh',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Dạng hỏi ngắn, rõ, thiên về nhận biết và thông hiểu.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_016','may_tinh_xh_tri_thuc_017','may_tinh_xh_tri_thuc_018','may_tinh_xh_tri_thuc_019','mang_internet_019','mang_internet_020','mang_internet_001','mang_internet_002','thiet_ke_web_016','thiet_ke_web_017','thiet_ke_web_018','thiet_ke_web_019','dao_duc_so_013','dao_duc_so_014','dao_duc_so_015','co_so_du_lieu_014','co_so_du_lieu_015','python_gqvd_015','python_gqvd_016','python_gqvd_017','huong_nghiep_013','huong_nghiep_014','huong_nghiep_015','huong_nghiep_016'],
    tfQuestions: ['tf_01','tf_04','tf_05','tf_07','tf_09','tf_11']
  },
  {
    id: 'exam_06',
    title: 'Đề 06 - Mô phỏng đề tỉnh 2',
    group: 'provincial',
    source: 'Phỏng theo đề thử các tỉnh',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Phân bố đều 7 chủ đề, có câu vận dụng vừa phải.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_020','may_tinh_xh_tri_thuc_001','may_tinh_xh_tri_thuc_006','may_tinh_xh_tri_thuc_011','mang_internet_003','mang_internet_004','mang_internet_009','mang_internet_014','thiet_ke_web_020','thiet_ke_web_001','thiet_ke_web_006','thiet_ke_web_011','dao_duc_so_016','dao_duc_so_017','dao_duc_so_018','co_so_du_lieu_016','co_so_du_lieu_017','python_gqvd_018','python_gqvd_019','python_gqvd_020','huong_nghiep_017','huong_nghiep_018','huong_nghiep_019','huong_nghiep_020'],
    tfQuestions: ['tf_02','tf_08','tf_10','tf_12','tf_14','tf_16']
  },
  {
    id: 'exam_07',
    title: 'Đề 07 - Ôn nhanh trước thi',
    group: 'bo2026',
    source: 'Mô phỏng cấu trúc mới',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Đề phù hợp luyện tốc độ và củng cố trước khi làm đề khó.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_002','may_tinh_xh_tri_thuc_008','may_tinh_xh_tri_thuc_012','may_tinh_xh_tri_thuc_018','mang_internet_005','mang_internet_010','mang_internet_015','mang_internet_020','co_so_du_lieu_002','co_so_du_lieu_006','co_so_du_lieu_010','dao_duc_so_002','dao_duc_so_006','dao_duc_so_010','thiet_ke_web_002','thiet_ke_web_008','thiet_ke_web_014','thiet_ke_web_020','python_gqvd_002','python_gqvd_008','python_gqvd_014','huong_nghiep_002','huong_nghiep_008','huong_nghiep_014'],
    tfQuestions: ['tf_06','tf_07','tf_11','tf_12','tf_15','tf_17']
  },
  {
    id: 'exam_08',
    title: 'Đề 08 - Tổng hợp 7 chủ đề',
    group: 'provincial',
    source: 'Phỏng theo đề thử các tỉnh',
    duration: 50,
    totalQuestions: 30,
    mcqCount: 24,
    tfCount: 6,
    description: 'Đề tổng hợp, cân bằng nội dung và mức độ.',
    mcqQuestions: ['may_tinh_xh_tri_thuc_003','may_tinh_xh_tri_thuc_009','may_tinh_xh_tri_thuc_015','mang_internet_006','mang_internet_012','mang_internet_018','co_so_du_lieu_003','co_so_du_lieu_009','co_so_du_lieu_015','dao_duc_so_003','dao_duc_so_009','dao_duc_so_015','thiet_ke_web_003','thiet_ke_web_009','thiet_ke_web_015','python_gqvd_003','python_gqvd_009','python_gqvd_015','huong_nghiep_003','huong_nghiep_009','huong_nghiep_015','may_tinh_xh_tri_thuc_020','thiet_ke_web_018','mang_internet_002'],
    tfQuestions: ['tf_01','tf_05','tf_08','tf_13','tf_14','tf_18']
  }
];
