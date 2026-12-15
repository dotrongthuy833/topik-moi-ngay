/* Short, original foundation lessons. Official question bands are a study map;
   these warm-ups are not reproduced TOPIK questions or a score prediction. */
(() => {
  'use strict';
  const readiness = 'Sau khi hiểu lời giải, thử lại một lượt không mở lời thoại. Có thể chuyển nhóm khi đúng ít nhất 4/5 câu và nói được căn cứ; đây là mốc ôn tập, không phải dự đoán cấp TOPIK.';
  const guides = {
    fl01: {
      id:'fl01', skill:'listening', range:[1,5], title:'Nghe 1–5 · Nhìn tình huống, nghe hành động và câu đáp',
      goal:'Nhận ra ai đang làm gì, nghe đúng chi tiết và chọn một lời đáp hợp ngữ cảnh.',
      typeNotes:['Trong bộ đề mẫu: câu 1–3 chọn hình, câu 4–5 thuộc nhóm chọn lời nói tiếp theo 4–8.','Bài khởi động bên dưới dùng mô tả bằng chữ để tập nghe tình huống; không thay thế dạng hình ảnh của đề thật.'],
      steps:['Trước khi nghe, tìm điểm khác nhau giữa các lựa chọn: người, hành động, vị trí hoặc số lượng.','Nghe động từ chính và từ chỉ vị trí như 앞, 뒤, 옆, 안.','Với câu đáp, xác định người kia đang hỏi, nhờ, xin lỗi hay đề nghị.','Nghe lần hai để kiểm tra đúng một chi tiết còn phân vân, rồi mới mở lời thoại.'],
      pitfalls:['Nghe thấy một danh từ quen rồi chọn ngay, dù hành động không khớp.','Chọn câu có từ giống đoạn nghe nhưng không trả lời điều người kia hỏi.'],
      vocab:[{ko:'줍다',vi:'nhặt'},{ko:'접다',vi:'gấp'},{ko:'옆에',vi:'ở bên cạnh'},{ko:'닫다',vi:'đóng'},{ko:'잠깐',vi:'một lát'},{ko:'괜찮다',vi:'ổn, không sao'}],
      example:{prompt:'가: 창문을 좀 닫아 주시겠어요?\n나: (          )',options:['네, 지금 닫아 드릴게요.','어제 창문을 샀어요.','창문 옆에 책상이 있어요.','날씨가 정말 좋았어요.'],answer:0,explanation:'Người nói nhờ đóng cửa sổ. Câu đáp cần nhận lời hoặc từ chối phù hợp. “지금 닫아 드릴게요” trực tiếp nhận làm việc được nhờ.'},
      ready:readiness
    },
    fl06: {
      id:'fl06', skill:'listening', range:[6,10], title:'Nghe 6–10 · Lời đáp và việc sẽ làm ngay',
      goal:'Phân biệt phản hồi tự nhiên với thông tin không liên quan; xác định hành động tiếp theo của đúng người.',
      typeNotes:['Câu 6–8 tiếp tục dạng chọn lời nói tiếp theo.','Câu 9–10 nằm trong nhóm 9–12 hỏi hành động tiếp theo; luôn đọc xem đề hỏi 남자 hay 여자.'],
      steps:['Đọc trước câu hỏi để biết cần chọn lời đáp hay hành động.','Nghe hết lượt nói cuối, nhất là 네, 그럼, 먼저 và 제가 … 할게요.','Tách việc đã làm, việc định làm và việc sẽ làm ngay.','Với hành động tiếp theo, kiểm tra đúng chủ thể rồi chọn động từ.'],
      pitfalls:['Chọn việc được nhắc đầu tiên dù cuối đoạn đã đổi kế hoạch.','Nhầm hành động của người đàn ông với người phụ nữ.'],
      vocab:[{ko:'먼저',vi:'trước tiên'},{ko:'그럼',vi:'vậy thì'},{ko:'준비하다',vi:'chuẩn bị'},{ko:'보여 주다',vi:'cho xem'},{ko:'가져오다',vi:'mang đến'},{ko:'신청하다',vi:'đăng ký'}],
      example:{prompt:'남자: 서류는 다 준비했어요. 이메일로 보내 주세요.\n여자: 네, 지금 보내 드릴게요.\n여자가 이어서 할 일은 무엇입니까?',options:['서류를 새로 만든다.','이메일을 보낸다.','서류를 우편으로 보낸다.','남자에게 전화를 한다.'],answer:1,explanation:'“지금 보내 드릴게요” cho biết người phụ nữ sẽ gửi email ngay. Chuẩn bị giấy tờ là việc người đàn ông đã làm.'},
      ready:readiness
    },
    fl11: {
      id:'fl11', skill:'listening', range:[11,15], title:'Nghe 11–15 · Hành động tiếp theo và chi tiết đúng',
      goal:'Nghe có mục tiêu: đúng người, đúng thời gian và đúng điều kiện.',
      typeNotes:['Câu 11–12 hoàn tất nhóm hành động tiếp theo 9–12.','Câu 13–15 nằm trong nhóm 13–16 chọn thông tin khớp nội dung.'],
      steps:['Gạch trong đầu danh từ và động từ làm các lựa chọn khác nhau.','Khi có nhiều giờ hoặc địa điểm, giữ mốc cuối cùng được xác nhận.','Chú ý phủ định: 안, 못, 없다, 필요 없다.','Đối chiếu từng lựa chọn với một câu cụ thể trong lời thoại; không suy diễn thêm.'],
      pitfalls:['Giữ lịch ban đầu, bỏ qua thông báo thay đổi.','Đổi “có thể” thành “bắt buộc” hoặc “không cần” thành “không được”.'],
      vocab:[{ko:'변경되다',vi:'được thay đổi'},{ko:'연기되다',vi:'được hoãn'},{ko:'신분증',vi:'giấy tờ tùy thân'},{ko:'운영하다',vi:'vận hành, mở phục vụ'},{ko:'돌려주다',vi:'trả lại'},{ko:'무료',vi:'miễn phí'}],
      example:{prompt:'안내: 도서관은 평일에는 밤 아홉 시까지, 토요일에는 오후 다섯 시까지 운영합니다. 일요일에는 쉽니다.\n들은 내용과 같은 것은 무엇입니까?',options:['도서관은 일요일에도 문을 연다.','토요일에는 밤 아홉 시에 문을 닫는다.','평일에는 밤 아홉 시까지 이용할 수 있다.','매일 오후 다섯 시에 문을 닫는다.'],answer:2,explanation:'Phải ghép đúng cặp 평일–밤 아홉 시. Giờ đóng cửa thứ Bảy và ngày nghỉ Chủ nhật là hai thông tin khác.'},
      ready:readiness
    },
    fl16: {
      id:'fl16', skill:'listening', range:[16,20], title:'Nghe 16–20 · Từ chi tiết đúng đến ý chính',
      goal:'Nghe được điều người nói muốn nhấn mạnh, không chỉ một ví dụ được nhắc tới.',
      typeNotes:['Câu 16 là câu cuối của nhóm chọn thông tin đúng 13–16.','Câu 17–20 hỏi ý chính của người được nêu trong đề.'],
      steps:['Đọc câu hỏi để xác định cần chi tiết đúng hay 중심 생각.','Nghe các dấu hiệu ý kiến như … 좋겠어요, … 필요해요, … 해야 해요.','Tách ý kiến chính khỏi lý do hoặc ví dụ dùng để giải thích.','Chọn câu bao quát đúng ý kiến, tránh lựa chọn tuyệt đối hóa bằng 항상 hoặc 반드시 khi đoạn nghe không nói vậy.'],
      pitfalls:['Chọn một chi tiết đúng nhưng không trả lời câu hỏi về ý chính.','Đồng nhất ý của hai người, dù một người đang phản đối hoặc đề xuất cách khác.'],
      vocab:[{ko:'중심 생각',vi:'ý chính'},{ko:'필요하다',vi:'cần thiết'},{ko:'대신',vi:'thay vì'},{ko:'줄이다',vi:'giảm'},{ko:'습관',vi:'thói quen'},{ko:'집중하다',vi:'tập trung'}],
      example:{prompt:'남자: 공부를 오래 하는 것도 좋지만 쉬지 않으면 집중하기 어려워요. 한 시간 공부한 뒤에는 잠깐 쉬는 게 좋겠어요.\n남자의 중심 생각은 무엇입니까?',options:['공부할 때 적절히 쉬어야 한다.','공부는 하루에 한 시간만 해야 한다.','쉬는 시간에는 어려운 문제를 풀어야 한다.','오래 공부하면 항상 집중이 잘된다.'],answer:0,explanation:'Đề xuất chính là nghỉ ngắn hợp lý khi học. “Một giờ” là ví dụ về nhịp học, không phải giới hạn tổng thời gian học trong ngày.'},
      ready:readiness
    },
    fl21: {
      id:'fl21', skill:'listening', range:[21,25], title:'Nghe 21–25 · Một đoạn, hai nhiệm vụ nghe',
      goal:'Ghi được một ý chính và một chi tiết mà không phải hiểu mọi từ.',
      typeNotes:['Câu 21–22 dùng chung một đoạn: ý chính và nội dung đúng. Câu 23–24 cũng dùng chung đoạn: việc hoặc mục đích người nói và nội dung đúng.','Câu 25 bắt đầu cặp 25–26. Khi chuyển sang nhóm 26–30, nghe lại toàn bộ đoạn chung; không cắt mất ngữ cảnh chỉ vì chia nhóm năm câu.'],
      steps:['Đọc cả hai câu hỏi của đoạn chung trước khi nghe.','Lượt đầu xác định tình huống và điều người nói muốn nói hoặc muốn làm.','Lượt hai tập trung vào người, nơi, thời gian hoặc điều kiện mà lựa chọn hỏi.','Ghi tối đa hai từ khóa cho mỗi câu; tránh chép lại toàn bộ đoạn.'],
      pitfalls:['Dùng câu trả lời về ý chính để chọn luôn câu hỏi chi tiết.','Nghe riêng câu 25 hoặc 26 mà bỏ phần chung của cặp.'],
      vocab:[{ko:'활용하다',vi:'tận dụng, sử dụng'},{ko:'절차',vi:'thủ tục'},{ko:'문의하다',vi:'hỏi thông tin'},{ko:'교환하다',vi:'đổi hàng'},{ko:'영수증',vi:'hóa đơn'},{ko:'대여하다',vi:'cho thuê, cho mượn'}],
      example:{prompt:'남자: 회의실이 비어 있는 시간이 많아요. 그 시간에 직원들이 외국어 공부를 할 수 있게 하면 좋겠어요.\n남자의 중심 생각은 무엇입니까?',options:['회의실을 더 크게 만들어야 한다.','직원들이 회의를 줄여야 한다.','외국어 수업을 모두 온라인으로 해야 한다.','사용하지 않는 회의실을 학습 공간으로 활용하면 좋다.'],answer:3,explanation:'Người nói đề xuất tận dụng phòng họp khi trống làm nơi học. Đoạn nghe không yêu cầu xây phòng lớn hơn hay thay tất cả lớp học bằng trực tuyến.'},
      ready:readiness
    },
    fl26: {
      id:'fl26', skill:'listening', range:[26,30], title:'Nghe 26–30 · Ý định, vai trò và bằng chứng',
      goal:'Phân biệt vì sao người nói lên tiếng với công việc hoặc vai trò của người ấy.',
      typeNotes:['Câu 26 tiếp nối đoạn chung của cặp 25–26.','Trong bộ mẫu, 27–28 hỏi ý định và nội dung; 29–30 hỏi người nói là ai và nội dung. Bài luyện này giữ cách tách hai nhiệm vụ đó.'],
      steps:['Với 의도, tự hỏi: người nói đang nhờ, đề nghị, giải thích, xin lỗi hay góp ý?','Với 누구, tìm công việc được mô tả bằng động từ; không suy ra nghề chỉ từ địa điểm.','Với nội dung đúng, chọn thông tin được nói rõ trong đoạn.','Nếu hai câu dùng chung lời thoại, phát lại cùng đoạn rồi tập trung vào yêu cầu còn lại.'],
      pitfalls:['Nhầm chủ đề đang bàn với mục đích người nói.','Chọn nghề của người được nhắc tới thay cho nghề của người đang nói.'],
      vocab:[{ko:'의도',vi:'ý định, mục đích'},{ko:'부탁하다',vi:'nhờ, đề nghị giúp'},{ko:'참여하다',vi:'tham gia'},{ko:'담당하다',vi:'phụ trách'},{ko:'진행하다',vi:'tiến hành, dẫn dắt'},{ko:'안내하다',vi:'hướng dẫn'}],
      example:{prompt:'남자: 다음 주 행사에 안내를 맡을 사람이 부족해요. 시간이 되시면 한 시간만 도와주실 수 있을까요?\n남자가 말하는 의도는 무엇입니까?',options:['행사의 날짜를 바꾸려고','행사 진행에 도움을 부탁하려고','안내 업무가 끝났음을 알리려고','행사에 사람이 많이 왔다고 설명하려고'],answer:1,explanation:'“도와주실 수 있을까요?” là lời nhờ hỗ trợ. Người nói đưa lý do thiếu người trước khi đưa ra yêu cầu.'},
      ready:readiness
    },
    fw51: {
      id:'fw51', skill:'writing', range:[51,51], title:'Viết 51 · Điền đúng câu trong tình huống thực tế',
      goal:'Mỗi lần chỉ giải một bài hai chỗ trống, hiểu người viết và mục đích trước khi chọn cách diễn đạt.',
      typeNotes:['Luyện riêng dạng điền ㉠, ㉡ trong văn bản có tình huống giao tiếp.','Giữ mức lịch sự theo câu xung quanh; không áp dụng máy móc đuôi -다 cho mọi thư hoặc thông báo.'],
      steps:['Xác định ai viết, viết cho ai và để làm gì.','Đọc cả câu trước lẫn câu sau mỗi chỗ trống.','Viết ý cần điền bằng tiếng Việt thật ngắn, rồi chuyển sang cấu trúc tiếng Hàn đã biết.','Ghép câu hoàn chỉnh để kiểm tra tiểu từ, thì, kính ngữ và phần đuôi đã có sẵn.'],
      pitfalls:['Điền một câu đúng ngữ pháp nhưng không hợp mục đích của đoạn.','Viết trùng phần đuôi hoặc từ mà đề đã cho sau chỗ trống.','Sao chép một đáp án mẫu vào mọi tình huống.'],
      vocab:[{ko:'참석하다',vi:'tham dự'},{ko:'알려 주다',vi:'cho biết'},{ko:'변경하다',vi:'thay đổi'},{ko:'가능하다',vi:'có thể'},{ko:'연락하다',vi:'liên hệ'},{ko:'감사하겠습니다',vi:'tôi xin cảm ơn nếu…'}],
      example:{prompt:'이번 동아리 모임에 참석하고 싶습니다. 그런데 모임 장소를 모릅니다. 이번 모임은 어디에서 (㉠)? 장소를 알려 주시면 (㉡).',model:'㉠ 열립니까\n㉡ 감사하겠습니다',explanation:'Người viết muốn hỏi địa điểm và nhờ thông báo. Hai phần điền tạo thành “어디에서 열립니까?” và “알려 주시면 감사하겠습니다.” Đây là một cách trả lời phù hợp; cách khác vẫn có thể đúng nếu ý và ngữ pháp khớp.'},
      ready:'Chuyển sang bài tiếp theo khi tự giải thích được chức năng của cả hai chỗ trống và tự soát được câu hoàn chỉnh. Bài viết cần được chữa theo ngữ cảnh; không chấm đúng bằng cách so từng chữ với mẫu.'
    },
    fw52: {
      id:'fw52', skill:'writing', range:[52,52], title:'Viết 52 · Nối ý giải thích cho hợp logic',
      goal:'Nhận ra quan hệ nguyên nhân, đối lập, điều kiện hoặc kết luận quanh hai chỗ trống.',
      typeNotes:['Học riêng dạng điền câu vào đoạn giải thích.','Ưu tiên logic và đuôi văn viết phù hợp với đoạn; chưa cần dùng ngữ pháp khó.'],
      steps:['Tìm chủ đề và chiều ý của cả đoạn.','Khoanh từ nối như 그러나, 따라서, 예를 들어, 반대로.','Dự đoán ý còn thiếu từ hai phía của chỗ trống.','Kiểm tra phủ định, chủ thể và mức độ khẳng định trước khi hoàn tất.'],
      pitfalls:['Thấy một từ quen rồi viết theo ý riêng, không nối với câu sau.','Đảo quan hệ nguyên nhân và kết quả.','Dùng lời khuyên quá mạnh khi đoạn chỉ nói khả năng.'],
      vocab:[{ko:'반면에',vi:'trái lại, trong khi đó'},{ko:'따라서',vi:'vì vậy'},{ko:'오히려',vi:'trái lại, ngược lại'},{ko:'영향을 미치다',vi:'gây ảnh hưởng'},{ko:'해치다',vi:'làm hại'},{ko:'적절하다',vi:'thích hợp'}],
      example:{prompt:'규칙적으로 운동하면 체력이 좋아진다. 하지만 무리해서 운동하면 오히려 (㉠). 따라서 자신의 체력에 맞게 (㉡).',model:'㉠ 건강을 해칠 수 있다\n㉡ 운동하는 것이 좋다',explanation:'하지만 báo chuyển sang tác hại của tập quá sức; 따라서 dẫn đến lời khuyên phù hợp. Đáp án cần giữ liên kết đó, không đổi sang một lợi ích khác của vận động.'},
      ready:'Tự nêu được quan hệ giữa mỗi chỗ trống và hai câu xung quanh, rồi viết lại một bản đã sửa mà không nhìn mẫu.'
    },
    fw53: {
      id:'fw53', skill:'writing', range:[53,53], title:'Viết 53 · Từ số liệu đến đoạn văn 200–300 ký tự',
      goal:'Luyện theo ba bước nhỏ: đọc số liệu, viết câu so sánh, ghép thành đoạn đúng yêu cầu.',
      typeNotes:['Bài hoàn chỉnh dạng 53 theo yêu cầu 200–300 ký tự trong đề luyện.','Bắt đầu từ vài câu mô tả số liệu, rồi ghép thành bản nháp theo đề. Buổi tiếp theo áp dụng vào đề mới và chữa.'],
      steps:['Ghi rõ đối tượng khảo sát, năm, nhóm và đơn vị.','Chọn số liệu cần nêu theo đề; so sánh cùng một đơn vị.','Viết câu giới thiệu, các số liệu chính và nhận xét được số liệu hỗ trợ.','Kiểm tra sự khác nhau giữa tăng bao nhiêu người, tăng bao nhiêu phần trăm và tăng bao nhiêu điểm phần trăm.','Soát độ dài và đuôi văn viết sau khi nội dung đã đúng.'],
      pitfalls:['Tự thêm nguyên nhân mà biểu đồ không cung cấp.','Viết “gấp đôi” khi số liệu chỉ tăng 50%.','Chép tất cả con số thành danh sách mà không tạo liên kết.'],
      vocab:[{ko:'조사한 결과',vi:'theo kết quả khảo sát'},{ko:'나타나다',vi:'thể hiện, được ghi nhận'},{ko:'증가하다',vi:'tăng'},{ko:'감소하다',vi:'giảm'},{ko:'비율',vi:'tỷ lệ'},{ko:'에 비해',vi:'so với'}],
      example:{prompt:'Bài tập ba câu: số người sử dụng một thư viện là 200 người năm 2024 và 300 người năm 2025. Hãy nêu số liệu và mức tăng, không tự thêm nguyên nhân.',model:'한 도서관의 이용자 수를 조사한 결과, 2024년에는 200명이었으나 2025년에는 300명으로 나타났다. 1년 사이에 이용자 수가 100명 증가한 것이다. 이는 2024년에 비해 50% 늘어난 수치이다.',explanation:'Từ 200 lên 300 là tăng 100 người, tương đương 50% so với năm đầu. Đây chỉ là đoạn tập ba câu, chưa phải bài 53 hoàn chỉnh đủ 200–300 ký tự. Đề đầy đủ và ô viết nằm ở bước thực hành.'},
      ready:'Chỉ chuyển sang bài mới khi số liệu, đơn vị và chiều tăng giảm đều đúng. Sau đó kiểm tra đủ yêu cầu của đề và độ dài; không tự suy ra điểm thi từ bộ đếm ký tự.'
    },
    fw54: {
      id:'fw54', skill:'writing', range:[54,54], title:'Viết 54 · Lập dàn ý rồi mới viết bài hoàn chỉnh',
      goal:'Bắt đầu từ dàn ý và đoạn ngắn, sau đó triển khai thành bản nháp đủ các yêu cầu. Buổi tiếp theo áp dụng cách làm vào đề mới và chữa.',
      typeNotes:['Một đề viết 54 thường kèm nhiều yêu cầu; mỗi yêu cầu cần có ý trả lời rõ.','Với bài hoàn chỉnh được giao, kiểm tra yêu cầu 600–700 ký tự của đề. Dàn ý và đoạn tập không được coi là bài thi đã hoàn thành.'],
      steps:['Gạch chân các yêu cầu trong đề và viết một câu trả lời ngắn cho từng yêu cầu.','Sắp xếp mở bài, các ý chính và kết luận; không viết mở bài quá dài.','Mỗi ý chính đi với một lời giải thích hoặc ví dụ phù hợp.','Dùng cấu trúc quen thuộc và đuôi văn viết nhất quán.','Cuối cùng soát thiếu ý, câu nối, chính tả và độ dài.'],
      pitfalls:['Viết nhiều nhưng chỉ trả lời một trong các yêu cầu của đề.','Chèn câu học thuộc không liên quan đến chủ đề.','Cố dùng ngữ pháp khó đến mức câu mất rõ nghĩa.'],
      vocab:[{ko:'이유',vi:'lý do'},{ko:'어려움',vi:'khó khăn'},{ko:'해결하다',vi:'giải quyết'},{ko:'예를 들어',vi:'ví dụ'},{ko:'지속하다',vi:'duy trì'},{ko:'노력하다',vi:'nỗ lực'}],
      example:{prompt:'Lập dàn ý cho chủ đề học ngoại ngữ: Vì sao cần học? Khó khăn thường gặp là gì? Làm sao duy trì việc học?',model:'도입: 외국어 학습의 필요성\n첫째: 다른 나라 사람들과 소통하고 정보를 얻을 수 있다.\n둘째: 어휘를 기억하고 꾸준히 공부하기가 어렵다.\n셋째: 작은 목표를 세우고 매일 복습하는 습관이 필요하다.\n결론: 자신의 수준에 맞는 계획을 지속하는 것이 중요하다.',explanation:'Dàn ý trả lời đủ ba yêu cầu và tạo thứ tự triển khai. Đây không phải bài mẫu 600–700 ký tự. Ở bước thực hành, thêm lời giải thích và ví dụ của bạn để tạo thành bài hoàn chỉnh.'},
      ready:'Trước hết tự trả lời đủ các yêu cầu bằng một dàn ý rõ. Chỉ đánh dấu đã viết bài hoàn chỉnh sau khi đã triển khai các đoạn và soát lại; điểm tự luận cần người có chuyên môn chữa.'
    }
  };
  window.FOUNDATION_GUIDES = window.FOUNDATION_GUIDES || {};
  Object.assign(window.FOUNDATION_GUIDES, guides);

  const q=(id,question,transcript,translation,options,answer,explanation)=>({id,question,transcript,translation,options,answer,explanation});
  const shared2122='여자: 학교 복도 벽이 좀 비어 보이네요.\n남자: 학생들이 그린 그림을 걸면 좋겠어요. 복도도 밝아지고 학생들도 기뻐할 거예요.\n여자: 좋은 생각이에요. 그림은 언제까지 받으면 될까요?\n남자: 이번 금요일까지 받고 다음 주 월요일에 함께 걸어요.';
  const shared2122Vi='Nữ: Tường hành lang trường trông hơi trống nhỉ.\nNam: Tôi nghĩ treo tranh học sinh vẽ sẽ tốt. Hành lang sẽ sáng sủa hơn và các em cũng vui.\nNữ: Ý hay đấy. Nhận tranh đến khi nào thì được?\nNam: Nhận đến thứ Sáu này rồi thứ Hai tuần sau cùng treo nhé.';
  const shared2324='남자: 어제 여기서 산 셔츠가 조금 작은데 큰 것으로 바꿀 수 있을까요?\n여자: 네. 입지 않은 옷이면 구입한 날부터 일주일 안에 교환하실 수 있어요.\n남자: 영수증을 가지고 와야 하나요?\n여자: 영수증이 없어도 결제한 카드가 있으면 확인할 수 있습니다.';
  const shared2324Vi='Nam: Chiếc áo sơ mi mua ở đây hôm qua hơi nhỏ. Tôi đổi sang cỡ lớn được không?\nNữ: Vâng. Nếu áo chưa mặc, anh có thể đổi trong vòng một tuần từ ngày mua.\nNam: Tôi phải mang hóa đơn đến à?\nNữ: Không có hóa đơn vẫn kiểm tra được nếu có thẻ đã thanh toán.';
  const shared2526='여자: 아파트에 공구 대여소가 생겼다면서요?\n남자: 네. 집집마다 자주 쓰지 않는 공구를 살 필요가 없어서 좋은 것 같아요.\n여자: 언제 이용할 수 있어요?\n남자: 평일 저녁 여섯 시부터 여덟 시까지요. 빌린 공구는 다음 날까지 돌려줘야 해요.';
  const shared2526Vi='Nữ: Nghe nói chung cư vừa có chỗ cho mượn dụng cụ à?\nNam: Vâng. Tôi thấy hay vì mỗi nhà không phải mua những dụng cụ ít dùng.\nNữ: Khi nào có thể sử dụng?\nNam: Từ 6 đến 8 giờ tối các ngày trong tuần. Dụng cụ mượn phải trả chậm nhất vào hôm sau.';
  const shared2728='여자: 이번 토요일에 봉사 활동을 한다고 들었어요.\n남자: 네. 혼자 사는 어르신께 도시락을 배달하려고요. 사람이 조금 부족한데 시간이 되면 같이 할래요?\n여자: 오전에는 일이 있는데 몇 시에 시작해요?\n남자: 오후 두 시에 주민 센터 앞에서 만나요. 배달은 한 시간 정도 걸릴 거예요.';
  const shared2728Vi='Nữ: Tôi nghe nói thứ Bảy này có hoạt động tình nguyện.\nNam: Vâng. Chúng tôi định giao cơm hộp cho người cao tuổi sống một mình. Hơi thiếu người; nếu có thời gian bạn cùng tham gia nhé?\nNữ: Buổi sáng tôi có việc. Mấy giờ bắt đầu?\nNam: Gặp nhau lúc 2 giờ chiều trước trung tâm cộng đồng. Giao cơm mất khoảng một giờ.';
  const shared2930='여자: 이 박물관에서 어떤 일을 하세요?\n남자: 어린이 체험 수업을 만들고 진행합니다. 전시 내용을 어린이 눈높이에 맞게 설명해요.\n여자: 주말에만 수업이 있어요?\n남자: 아니요. 평일에도 학교 단체 수업이 있어요. 직접 만들어 보는 활동을 아이들이 가장 좋아합니다.';
  const shared2930Vi='Nữ: Anh làm công việc gì ở bảo tàng này?\nNam: Tôi xây dựng và tổ chức các buổi trải nghiệm cho trẻ em, giải thích nội dung triển lãm phù hợp với các em.\nNữ: Chỉ có lớp cuối tuần thôi à?\nNam: Không. Ngày thường cũng có lớp cho đoàn học sinh. Các em thích nhất hoạt động tự tay làm.';
  const drills=[
    {id:'fl01-drill',title:'Khởi động nghe 1–5 · Năm tình huống ngắn',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl01q1','들은 상황에 맞는 설명을 고르십시오.','여자: 저기 공원에서 학생들이 뭘 하고 있어요?\n남자: 나무를 심는 게 아니라 바닥에 떨어진 쓰레기를 줍고 있어요.','Nữ: Học sinh ở công viên kia đang làm gì vậy?\nNam: Các em không trồng cây mà đang nhặt rác dưới đất.',['학생들이 쓰레기를 줍고 있다.','학생들이 나무를 심고 있다.','학생들이 벤치에 앉아 있다.','학생들이 운동장에서 뛰고 있다.'],0,'Cụm “쓰레기를 줍고 있어요” nêu hành động đang diễn ra. “나무를 심는 게 아니라” phủ định việc trồng cây; đừng chọn chỉ vì nghe thấy từ 나무.'),
      q('fl01q2','상자의 위치로 알맞은 것을 고르십시오.','남자: 이 상자를 책상 위에 놓을까요?\n여자: 책상 위에는 책이 많아요. 책상 옆 의자 위에 놓아 주세요.\n남자: 네, 책상 옆 의자 위에 놓았어요.','Nam: Tôi đặt hộp này lên bàn nhé?\nNữ: Trên bàn nhiều sách. Anh đặt lên chiếc ghế cạnh bàn giúp tôi.\nNam: Vâng, tôi đã đặt lên chiếc ghế cạnh bàn rồi.',['책상 아래에 있다.','책상 옆 의자 위에 있다.','책상 위 책 옆에 있다.','문 밖 바닥에 있다.'],1,'Vị trí là “책상 옆 의자 위”: trên ghế cạnh bàn. Người đàn ông đã xác nhận đặt hộp ở đó. Phải nghe cả hai quan hệ 옆 và 위.'),
      q('fl01q3','들은 내용에 맞는 설명을 고르십시오.','여자: 작년에 이 수업을 들은 학생은 스무 명이었어요.\n남자: 올해는 서른 명이니까 작년보다 열 명 늘었네요.','Nữ: Năm ngoái có 20 học viên học lớp này.\nNam: Năm nay có 30, vậy tăng 10 người so với năm ngoái.',['학생 수가 30명에서 20명으로 줄었다.','작년과 올해 학생 수가 같다.','학생 수가 20명에서 30명으로 늘었다.','학생 수가 10명에서 20명으로 늘었다.'],2,'Ghép đúng năm và số: năm ngoái 20, năm nay 30. Đây là bài nghe số lượng để chuẩn bị cho việc đối chiếu hình hoặc biểu đồ; lựa chọn của bài khởi động được viết bằng chữ.'),
      q('fl01q4','이어질 말로 가장 알맞은 것을 고르십시오.','여자: 여기 앉아도 될까요?\n남자: 네, 아무도 없어요.','Nữ: Tôi ngồi đây được không?\nNam: Vâng, chỗ này không có ai.',['어제 의자를 샀어요.','저는 벌써 떠났어요.','여기에서 내리세요.','감사합니다. 그럼 여기 앉을게요.'],3,'Người phụ nữ xin phép ngồi và đã được đồng ý. Lời đáp tự nhiên là cảm ơn rồi ngồi xuống, không phải nói về việc mua ghế hay xuống xe.'),
      q('fl01q5','이어질 말로 가장 알맞은 것을 고르십시오.','남자: 내일 비가 많이 온대요.\n여자: 정말요? 저는 내일 밖에서 일을 해야 하는데요.','Nam: Nghe nói mai mưa to.\nNữ: Thật à? Mai tôi phải làm việc ngoài trời.',['그럼 우산을 꼭 챙기세요.','내일은 날씨가 맑았어요.','어제 일을 모두 끝냈어요.','비가 와서 기분이 좋았어요.'],0,'Lời khuyên mang ô nối đúng với dự báo mưa và việc phải ra ngoài. Những câu kể về hôm qua không đáp lại nỗi lo trong tình huống này.')
    ]},
    {id:'fl06-drill',title:'Khởi động nghe 6–10 · Đáp lời và xác định việc kế tiếp',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl06q1','이어질 말로 가장 알맞은 것을 고르십시오.','여자: 교통 카드를 잃어버려서 버스를 못 타겠어요.\n남자: 현금은 가지고 있어요?','Nữ: Tôi mất thẻ giao thông nên không đi xe buýt được.\nNam: Bạn có tiền mặt không?',['버스가 벌써 도착했어요.','네, 지갑에 조금 있어요.','카드를 어제 만들었어요.','버스보다 지하철이 빨라요.'],1,'Câu hỏi trực tiếp hỏi có tiền mặt hay không. “네, 지갑에 조금 있어요” trả lời đúng điều đó. Các lựa chọn khác chỉ liên quan đến giao thông nhưng không trả lời câu hỏi.'),
      q('fl06q2','이어질 말로 가장 알맞은 것을 고르십시오.','남자: 이 그림은 직접 그리신 거예요? 색이 정말 예쁘네요.\n여자: (          )','Nam: Bức tranh này chị tự vẽ à? Màu đẹp thật.\nNữ: (…)',['그림은 다음 주에 그릴 거예요.','여기에서는 그림을 만지면 안 돼요.','감사합니다. 지난달부터 조금씩 그렸어요.','색연필은 책상 밑에 있어요.'],2,'Lời khen cần một câu đáp phù hợp. Cảm ơn và giải thích mình đã vẽ dần từ tháng trước vừa trả lời câu hỏi vừa đáp lại lời khen.'),
      q('fl06q3','이어질 말로 가장 알맞은 것을 고르십시오.','여자: 방학 때 뭘 할 계획이에요?\n남자: (          )','Nữ: Kỳ nghỉ bạn có kế hoạch làm gì?\nNam: (…)',['방학이 어제 끝났어요.','지난번 여행이 즐거웠어요.','학교에 늦어서 뛰어왔어요.','운전면허 시험을 준비하려고 해요.'],3,'Câu hỏi yêu cầu nêu kế hoạch trong kỳ nghỉ. “준비하려고 해요” thể hiện dự định chuẩn bị thi bằng lái; các câu còn lại kể việc đã xảy ra.'),
      q('fl06q4','여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','여자: 회의 자료를 바로 인쇄할까요?\n남자: 인쇄하기 전에 제목에 있는 날짜부터 고쳐 주세요. 날짜가 틀렸어요.\n여자: 네, 먼저 수정할게요.','Nữ: Tôi in tài liệu họp ngay nhé?\nNam: Trước khi in, chị sửa ngày ở tiêu đề giúp tôi. Ngày bị sai.\nNữ: Vâng, tôi sẽ sửa trước.',['자료의 날짜를 수정한다.','회의 자료를 배포한다.','회의실을 예약한다.','회의를 취소한다.'],0,'Hành động ngay tiếp theo là sửa ngày: “먼저 수정할게요”. In là việc định làm ban đầu, nhưng phải sửa trước.'),
      q('fl06q5','여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','여자: 공연장에 들어가려면 종이 표가 있어야 하나요?\n남자: 아니요. 휴대 전화로 받은 입장 코드를 보여 주시면 됩니다.\n여자: 네, 지금 화면을 열어 드릴게요.','Nữ: Muốn vào xem biểu diễn thì cần vé giấy à?\nNam: Không. Chị chỉ cần cho xem mã vào cửa nhận trên điện thoại.\nNữ: Vâng, tôi sẽ mở màn hình ngay.',['종이 표를 인쇄한다.','휴대 전화의 입장 코드를 보여 준다.','새 표를 구입한다.','집에서 표를 가져온다.'],1,'Người phụ nữ nói sẽ mở màn hình để cho xem mã. Vé giấy được hỏi tới nhưng câu trả lời đã nói không cần.')
    ]},
    {id:'fl11-drill',title:'Khởi động nghe 11–15 · Giữ đúng người, giờ và điều kiện',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl11q1','여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','여자: 행사가 끝났으니 남은 빵을 상자에 넣을까요?\n남자: 상자는 제가 준비할게요. 빵에 붙일 날짜 스티커부터 써 주세요.\n여자: 알겠어요. 오늘 날짜를 적으면 되죠?','Nữ: Sự kiện xong rồi, tôi cho bánh còn lại vào hộp nhé?\nNam: Tôi sẽ chuẩn bị hộp. Chị viết nhãn ngày để dán lên bánh trước giúp tôi.\nNữ: Được. Ghi ngày hôm nay đúng không?',['상자를 산다.','빵을 새로 만든다.','스티커에 날짜를 적는다.','행사 안내문을 붙인다.'],2,'Người đàn ông phụ trách hộp; người phụ nữ được nhờ ghi ngày lên nhãn. Cần theo đúng người được câu hỏi nêu.'),
      q('fl11q2','여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','여자: 이 카트는 여기에 두면 돼요?\n남자: 출입문 앞을 막으면 안 돼요. 오른쪽에 있는 카트 보관소에 가져다주세요.\n여자: 네, 그쪽으로 옮길게요.','Nữ: Tôi để xe đẩy ở đây được không?\nNam: Không được chắn cửa ra vào. Chị mang đến chỗ để xe đẩy bên phải giúp tôi.\nNữ: Vâng, tôi sẽ chuyển sang đó.',['카트에 물건을 더 담는다.','출입문을 잠근다.','직원에게 카트를 빌린다.','카트를 보관소로 옮긴다.'],3,'“그쪽으로 옮길게요” xác nhận việc tiếp theo là chuyển xe đẩy tới chỗ để xe. Không có việc khóa cửa hay mượn thêm xe.'),
      q('fl11q3','들은 내용과 같은 것을 고르십시오.','안내: 이번 달부터 수영장은 평일 아침 여섯 시에 문을 엽니다. 주말에는 지금처럼 아침 여덟 시에 문을 엽니다. 이용 요금은 바뀌지 않습니다.','Thông báo: Từ tháng này, hồ bơi mở lúc 6 giờ sáng các ngày trong tuần. Cuối tuần vẫn mở lúc 8 giờ như hiện tại. Giá sử dụng không đổi.',['평일에는 아침 여섯 시부터 이용할 수 있다.','주말에도 아침 여섯 시에 문을 연다.','이번 달부터 이용 요금이 오른다.','수영장은 주말에 운영하지 않는다.'],0,'Mốc mới 6 giờ chỉ áp dụng ngày thường. Cuối tuần vẫn 8 giờ và giá không đổi; chú ý phạm vi của thông báo.'),
      q('fl11q4','들은 내용과 같은 것을 고르십시오.','여자: 토요일 요리 수업이 취소됐어요?\n남자: 취소된 건 아니고 시작 시간이 바뀌었어요. 열 시가 아니라 열한 시에 시작한대요. 장소는 같은 교실이에요.','Nữ: Lớp nấu ăn thứ Bảy bị hủy à?\nNam: Không hủy mà đổi giờ bắt đầu. Nghe nói bắt đầu lúc 11 giờ, không phải 10 giờ. Địa điểm vẫn phòng cũ.',['수업 장소가 바뀌었다.','수업은 열한 시에 시작한다.','수업이 취소되었다.','수업은 평일에 열린다.'],1,'Thông tin cuối cùng là 11 giờ. “취소된 건 아니고” phủ định việc hủy; “같은 교실” xác nhận địa điểm không đổi.'),
      q('fl11q5','들은 내용과 같은 것을 고르십시오.','남자: 제가 잃어버린 우산을 찾았다고 연락을 받았어요.\n여자: 네. 안내 데스크에서 보관하고 있습니다. 오늘은 저녁 여덟 시까지 오시면 되고, 본인 확인을 위해 신분증을 가져오세요.','Nam: Tôi được báo đã tìm thấy chiếc ô bị mất.\nNữ: Vâng, chúng tôi giữ ở quầy hướng dẫn. Hôm nay anh có thể đến chậm nhất 8 giờ tối; mang giấy tờ tùy thân để xác minh.',['우산을 찾으려면 돈을 내야 한다.','우산은 내일 아침에만 찾을 수 있다.','우산을 찾을 때 신분증이 필요하다.','우산은 이미 다른 사람에게 주었다.'],2,'“신분증을 가져오세요” là điều kiện được nêu rõ. Đoạn nghe không nói phải trả tiền và vẫn cho nhận ô trong hôm nay.')
    ]},
    {id:'fl16-drill',title:'Khởi động nghe 16–20 · Chọn đúng ý muốn nhấn mạnh',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl16q1','들은 내용과 같은 것을 고르십시오.','여자: 이번 달 책 정리 봉사는 처음 하는 사람도 신청할 수 있나요?\n남자: 네. 경험이 없어도 됩니다. 다만 금요일 오후까지 신청해야 하고, 활동은 일요일 오전에 해요.','Nữ: Người tham gia lần đầu cũng đăng ký tình nguyện sắp xếp sách tháng này được à?\nNam: Vâng, không cần kinh nghiệm. Nhưng phải đăng ký trước chiều thứ Sáu; hoạt động diễn ra sáng Chủ nhật.',['활동은 금요일 오후에 진행된다.','경험이 있는 사람만 신청할 수 있다.','일요일 오후까지 신청할 수 있다.','처음 참여하는 사람도 신청할 수 있다.'],3,'“경험이 없어도 됩니다” cho phép người chưa có kinh nghiệm tham gia. Thứ Sáu là hạn đăng ký; sáng Chủ nhật mới là thời gian hoạt động.'),
      q('fl16q2','남자의 중심 생각으로 알맞은 것을 고르십시오.','여자: 오늘도 일회용 컵을 썼네요.\n남자: 맞아요. 하루에 하나씩만 써도 쓰레기가 많이 생기겠어요. 조금 귀찮더라도 개인 컵을 가지고 다녀야겠어요.','Nữ: Hôm nay anh lại dùng cốc một lần.\nNam: Đúng vậy. Mỗi ngày chỉ một cái cũng tạo nhiều rác. Dù hơi phiền, tôi nên mang cốc cá nhân.',['개인 컵을 가지고 다니는 것이 좋다.','일회용 컵을 더 자주 사용해야 한다.','하루에 물을 한 잔만 마셔야 한다.','컵을 매일 새로 사는 것이 편리하다.'],0,'Ý kiến được chốt bằng “개인 컵을 가지고 다녀야겠어요”. Rác là lý do hỗ trợ đề xuất, không phải lời khuyên uống ít nước.'),
      q('fl16q3','남자의 중심 생각으로 알맞은 것을 고르십시오.','여자: 시험이 얼마 안 남아서 쉬지 않고 공부하고 있어요.\n남자: 그러면 오히려 집중하기 어려울 수 있어요. 잠깐씩 쉬면서 공부하는 게 더 도움이 될 것 같아요.','Nữ: Sắp thi nên tôi học không nghỉ.\nNam: Như vậy có thể ngược lại khó tập trung. Tôi nghĩ vừa học vừa nghỉ ngắn sẽ có ích hơn.',['시험 전에는 공부를 하지 않는 것이 좋다.','공부하는 중에 적절히 쉬는 것이 좋다.','쉬는 시간에는 시험 문제만 생각해야 한다.','쉬지 않고 오래 공부해야 한다.'],1,'Đề xuất là nghỉ phù hợp trong lúc học. Người đàn ông không bảo bỏ học trước thi; cũng không đồng ý cách học liên tục không nghỉ.'),
      q('fl16q4','남자의 중심 생각으로 알맞은 것을 고르십시오.','여자: 가게 안내문에 설명을 많이 넣었어요. 손님들이 자세히 알 수 있겠죠?\n남자: 그런데 글씨가 너무 작네요. 꼭 필요한 내용만 크게 쓰는 편이 더 읽기 쉬울 것 같아요.','Nữ: Tôi cho nhiều giải thích vào thông báo cửa hàng. Khách sẽ hiểu chi tiết nhỉ?\nNam: Nhưng chữ nhỏ quá. Viết to những nội dung thật cần thiết thì sẽ dễ đọc hơn.',['안내문에 모든 정보를 자세히 써야 한다.','손님에게 안내문을 읽지 말라고 해야 한다.','중요한 내용을 큰 글씨로 보여 주는 것이 좋다.','안내문을 가게 밖에만 붙여야 한다.'],2,'Nam góp ý về cách trình bày: giảm phần không cần, làm lớn nội dung quan trọng. Không có đề xuất chỉ dán ngoài cửa hàng.'),
      q('fl16q5','남자의 중심 생각으로 알맞은 것을 고르십시오.','여자: 조별 과제 때문에 연락이 자주 오는데 매번 바로 답하기가 어려워요.\n남자: 팀원들과 연락할 시간을 정해 보면 어때요? 모두 가능한 시간을 정하면 대답을 기다리는 일도 줄어들 거예요.','Nữ: Bài tập nhóm có nhiều tin nhắn, khó trả lời ngay mỗi lần.\nNam: Bạn thử thống nhất giờ liên lạc với nhóm xem? Chọn giờ mọi người đều tiện sẽ giảm việc phải chờ trả lời.',['조별 과제를 혼자 하는 것이 좋다.','모든 연락에 즉시 답해야 한다.','팀원들에게 연락하지 않는 것이 좋다.','서로 연락하기 편한 시간을 정하는 것이 좋다.'],3,'Lời đề nghị chính là thống nhất thời gian mọi người thuận tiện. Người nói không yêu cầu trả lời tức thì hay ngừng liên lạc.')
    ]},
    {id:'fl21-drill',title:'Khởi động nghe 21–25 · Tách ý chính và chi tiết',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl21q1','남자의 중심 생각으로 알맞은 것을 고르십시오.',shared2122,shared2122Vi,['학생들의 그림으로 복도를 꾸미면 좋다.','학교 복도를 더 넓혀야 한다.','학생들에게 그림을 사 주어야 한다.','학교 벽을 모두 새로 칠해야 한다.'],0,'Đề xuất là treo tranh học sinh vẽ để trang trí hành lang. Hành lang sáng hơn và học sinh vui là hai lợi ích giải thích cho ý đó.'),
      q('fl21q2','들은 내용과 같은 것을 고르십시오.',shared2122,shared2122Vi,['그림은 이번 월요일까지 받는다.','그림은 다음 주 월요일에 걸 예정이다.','남자는 복도에 그림을 걸지 않으려고 한다.','학생들이 이미 그림을 모두 걸었다.'],1,'Thứ Sáu là hạn nhận tranh; thứ Hai tuần sau mới treo. Cùng một đoạn nhưng câu này hỏi chi tiết thời gian, không hỏi ý chính.'),
      q('fl21q3','남자가 무엇을 하고 있는지 고르십시오.',shared2324,shared2324Vi,['셔츠의 가격을 깎고 있다.','셔츠를 세탁하는 방법을 묻고 있다.','산 옷을 교환하는 방법을 알아보고 있다.','다음 달에 살 옷을 예약하고 있다.'],2,'Người đàn ông đã mua áo và muốn đổi cỡ nên hỏi điều kiện đổi. Không có nội dung mặc cả, giặt áo hay đặt hàng cho tháng sau.'),
      q('fl21q4','들은 내용과 같은 것을 고르십시오.',shared2324,shared2324Vi,['한 달이 지나도 옷을 교환할 수 있다.','입은 옷도 언제든지 교환할 수 있다.','영수증이 없으면 절대로 교환할 수 없다.','결제한 카드로 구입 내용을 확인할 수 있다.'],3,'Nhân viên nói vẫn xác minh được bằng thẻ đã thanh toán nếu không có hóa đơn. Cần giữ đúng điều kiện: áo chưa mặc và trong một tuần.'),
      q('fl21q5','남자의 중심 생각으로 알맞은 것을 고르십시오.',shared2526,shared2526Vi,['자주 쓰지 않는 공구를 빌려 쓰는 것은 도움이 된다.','모든 가정에서 같은 공구를 사야 한다.','공구 대여소는 주말에만 열어야 한다.','공구를 빌리는 기간을 한 달로 늘려야 한다.'],0,'Nam đánh giá điểm tốt của chỗ cho mượn: mỗi nhà không phải mua dụng cụ ít dùng. Câu hỏi chi tiết về cùng đoạn sẽ được luyện lại ở nhóm 26–30.')
    ]},
    {id:'fl26-drill',title:'Khởi động nghe 26–30 · Ý định và vai trò của người nói',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl26q1','들은 내용과 같은 것을 고르십시오.',shared2526,shared2526Vi,['공구는 주말 오전에만 빌릴 수 있다.','대여소는 평일 저녁 여섯 시부터 여덟 시까지 운영한다.','빌린 공구는 일주일 후에 돌려줘야 한다.','아파트에서는 공구를 빌려 주지 않는다.'],1,'Đây là đoạn chung đã gặp ở câu cuối nhóm trước. Thời gian mở là 18–20 giờ ngày thường, và phải trả dụng cụ chậm nhất hôm sau.'),
      q('fl26q2','남자가 여자에게 말하는 의도로 알맞은 것을 고르십시오.',shared2728,shared2728Vi,['봉사 활동의 시작 시간을 늦추려고','여자의 오전 약속을 취소하려고','봉사 활동에 함께 참여해 달라고 부탁하려고','도시락 배달이 끝났음을 알리려고'],2,'“시간이 되면 같이 할래요?” cho thấy nam muốn nhờ nữ tham gia. Lý do thiếu người giúp làm rõ lời đề nghị.'),
      q('fl26q3','들은 내용과 같은 것을 고르십시오.',shared2728,shared2728Vi,['봉사 활동은 일요일에 진행된다.','참가자는 오전 두 시에 만난다.','여자는 오전에 아무 일이 없다.','참가자는 주민 센터 앞에서 만날 예정이다.'],3,'Địa điểm hẹn là trước trung tâm cộng đồng. Hoạt động vào thứ Bảy, hẹn 2 giờ chiều; người nữ nói buổi sáng có việc.'),
      q('fl26q4','남자는 누구인지 고르십시오.',shared2930,shared2930Vi,['박물관에서 어린이 교육을 담당하는 사람','박물관의 고장 난 시설을 수리하는 사람','박물관의 입장권만 판매하는 사람','박물관 건물을 설계하는 사람'],0,'Căn cứ là “체험 수업을 만들고 진행합니다”: xây dựng và tổ chức buổi học trải nghiệm. Địa điểm là bảo tàng nhưng nghề phải suy từ công việc cụ thể.'),
      q('fl26q5','들은 내용과 같은 것을 고르십시오.',shared2930,shared2930Vi,['체험 수업은 주말에만 열린다.','평일에도 학교 단체를 위한 수업이 있다.','아이들은 직접 만드는 활동을 싫어한다.','남자는 전시 내용을 어린이에게 설명하지 않는다.'],1,'“평일에도 학교 단체 수업이 있어요” trực tiếp xác nhận có lớp cho đoàn học sinh vào ngày thường. Câu hỏi về vai trò và câu hỏi về nội dung cần hai căn cứ khác nhau.')
    ]}
  ];
  // A fresh set for the reinforcement day of each early question band.
  drills.push(
    {id:'fl01b-drill',title:'Củng cố nghe 1–5 · Năm tình huống mới',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl01bq1','들은 상황에 맞는 설명을 고르십시오.','남자: 저분은 지금 빨래를 널고 있어요?\n여자: 아니요. 빨래는 다 말랐어요. 마른 옷을 접고 있어요.','Nam: Người kia đang phơi đồ à?\nNữ: Không. Đồ đã khô hết rồi. Người đó đang gấp quần áo khô.',['옷을 다리고 있다.','옷을 세탁기에 넣고 있다.','젖은 옷을 널고 있다.','마른 옷을 접고 있다.'],3,'“마른 옷을 접고 있어요” xác định hành động gấp quần áo đã khô. Phơi đồ chỉ là phỏng đoán bị phủ định ở câu đầu.'),
      q('fl01bq2','시계의 위치로 알맞은 것을 고르십시오.','여자: 시계가 문 위에 있나요?\n남자: 아니요. 문 옆에 창문이 있죠? 그 창문 위에 있어요.','Nữ: Đồng hồ ở trên cửa ra vào à?\nNam: Không. Có cửa sổ bên cạnh cửa ra vào ấy. Đồng hồ ở trên cửa sổ đó.',['창문 위에 있다.','문 위에 있다.','창문 아래에 있다.','문 뒤에 있다.'],0,'그 창문 chỉ cửa sổ vừa được nhắc tới. Đồng hồ nằm phía trên cửa sổ, không phải trên cửa ra vào.'),
      q('fl01bq3','가장 많이 빌린 책의 종류를 고르십시오.','남자: 지난주에는 어떤 책을 많이 빌렸어요?\n여자: 여행 책을 서른 권, 역사 책을 스무 권, 과학 책을 열 권 빌렸어요. 소설은 다섯 권이었어요.','Nam: Tuần trước mọi người mượn nhiều loại sách nào?\nNữ: Đã mượn 30 cuốn du lịch, 20 cuốn lịch sử và 10 cuốn khoa học. Tiểu thuyết là 5 cuốn.',['역사 책','여행 책','과학 책','소설'],1,'Ba mươi là số lớn nhất và đi cùng 여행 책. Hãy ghép loại sách với số lượng, thay vì chỉ nhớ con số đầu hoặc cuối. Đây là bài khởi động nghe số liệu bằng lựa chọn chữ.'),
      q('fl01bq4','이어질 말로 가장 알맞은 것을 고르십시오.','남자: 늦어서 죄송해요. 버스를 잘못 탔어요.\n여자: (          )','Nam: Xin lỗi vì tôi đến muộn. Tôi đi nhầm xe buýt.\nNữ: (…)',['저도 어제 버스를 샀어요.','여기는 버스 정류장이 아니에요.','괜찮아요. 다음에는 조금 일찍 나오세요.','버스가 지하철보다 길어요.'],2,'Người đàn ông đang xin lỗi. Lời đáp chấp nhận lời xin lỗi và nhắc lần sau đi sớm hơn hợp ngữ cảnh hơn những câu chỉ có từ 버스.'),
      q('fl01bq5','이어질 말로 가장 알맞은 것을 고르십시오.','여자: 이 프린터를 처음 써 봐서 사용법을 모르겠어요.\n남자: (          )','Nữ: Tôi dùng máy in này lần đầu nên không biết cách sử dụng.\nNam: (…)',['프린터가 어제 도착했어요.','저는 종이를 많이 샀어요.','지난번에는 쉽게 사용했어요.','제가 알려 드릴게요. 먼저 이 버튼을 누르세요.'],3,'Nữ nói mình chưa biết cách dùng. Đề nghị hướng dẫn rồi chỉ thao tác đầu tiên đáp ứng đúng nhu cầu; các câu khác không giúp giải quyết vấn đề.')
    ]},
    {id:'fl06b-drill',title:'Củng cố nghe 6–10 · Đáp lời và theo đúng người làm',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl06bq1','이어질 말로 가장 알맞은 것을 고르십시오.','남자: 안녕하세요. 이번 학기에 새로 들어온 민수입니다.\n여자: (          )','Nam: Xin chào. Tôi là Minsu, mới tham gia học kỳ này.\nNữ: (…)',['반가워요. 우리 동아리에 오신 것을 환영해요.','저는 이미 집에 갔어요.','학기는 지난달에 끝났어요.','민수 씨에게 전화해 보세요.'],0,'Sau lời chào và tự giới thiệu của thành viên mới, câu chào mừng là phản hồi phù hợp. Không cần chuyển sang một việc đã qua hoặc nhờ gọi cho chính người đang nói.'),
      q('fl06bq2','이어질 말로 가장 알맞은 것을 고르십시오.','여자: 오늘 선물 가게는 몇 시까지 해요?\n남자: (          )','Nữ: Hôm nay cửa hàng quà tặng mở đến mấy giờ?\nNam: (…)',['선물은 두 개 샀어요.','저녁 아홉 시까지 문을 열어요.','가게는 역 옆에 있어요.','친구에게 선물을 주려고 해요.'],1,'몇 시까지 hỏi thời điểm kết thúc. Câu trả lời 9 giờ tối đúng loại thông tin; vị trí, số lượng và mục đích mua quà không trả lời câu hỏi.'),
      q('fl06bq3','이어질 말로 가장 알맞은 것을 고르십시오.','남자: 내일 새 전시회가 시작한대요. 오후에 같이 보러 갈래요?\n여자: (          )','Nam: Nghe nói triển lãm mới bắt đầu vào ngày mai. Chiều mai cùng đi xem nhé?\nNữ: (…)',['전시회는 작년에 끝났을 거예요.','저는 지금 그림을 그리고 있어요.','좋아요. 몇 시에 만나면 될까요?','친구가 그림을 잘 그려요.'],2,'Đây là lời rủ đi cùng. Nhận lời rồi hỏi giờ hẹn tạo một cuộc hội thoại tự nhiên. Các câu còn lại không đáp rõ lời rủ trong tình huống đã cho.'),
      q('fl06bq4','여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','여자: 주문할 물건을 다 골랐어요. 이제 결제하면 되죠?\n남자: 결제 전에 받을 주소부터 입력해 주세요.\n여자: 네, 주소를 먼저 적을게요.','Nữ: Tôi đã chọn xong hàng cần đặt. Giờ thanh toán được rồi đúng không?\nNam: Trước khi thanh toán, chị nhập địa chỉ nhận hàng giúp tôi.\nNữ: Vâng, tôi sẽ ghi địa chỉ trước.',['주문한 물건을 취소한다.','직접 물건을 찾으러 간다.','결제를 마친다.','받을 주소를 입력한다.'],3,'Hành động được xác nhận cuối đoạn là nhập địa chỉ trước. Thanh toán là bước sau đó, dù được nêu ở đầu đoạn.'),
      q('fl06bq5','남자가 이어서 할 행동으로 알맞은 것을 고르십시오.','남자: 노트북이 안 켜지네요. 고장 난 걸까요?\n여자: 배터리가 없나 봐요. 전원 케이블이 연결되어 있지 않아요.\n남자: 아, 그럼 케이블부터 연결해 볼게요.','Nam: Máy tính xách tay không bật lên. Hỏng rồi à?\nNữ: Chắc hết pin. Dây nguồn chưa được nối.\nNam: À, vậy tôi sẽ thử nối dây nguồn trước.',['전원 케이블을 연결한다.','새 노트북을 주문한다.','배터리를 버린다.','수리점에 전화를 한다.'],0,'남자 nói “케이블부터 연결해 볼게요”, nên sẽ nối dây nguồn. “Có hỏng không?” chỉ là nghi vấn ban đầu, chưa dẫn đến mua máy hay gọi sửa.')
    ]},
    {id:'fl11b-drill',title:'Củng cố nghe 11–15 · Nghe thông tin thay đổi',level:'Nền tảng theo nhóm câu',transcript:'',translation:'',questions:[
      q('fl11bq1','여자가 이어서 할 행동으로 알맞은 것을 고르십시오.','여자: 회원 신청서를 다 썼어요. 여기 드리면 되나요?\n남자: 네. 그런데 서명란이 비어 있네요. 아래쪽에 서명해 주세요.\n여자: 알겠습니다. 지금 할게요.','Nữ: Tôi điền xong đơn đăng ký thành viên rồi. Đưa ở đây phải không?\nNam: Vâng. Nhưng ô ký tên còn trống. Chị ký ở phía dưới giúp tôi.\nNữ: Được, tôi sẽ ký ngay.',['회원 카드를 받는다.','신청서에 서명한다.','새 신청서를 가져온다.','이름을 지운다.'],1,'Việc còn thiếu và được yêu cầu làm ngay là ký tên. Hoàn thành phần thông tin không có nghĩa toàn bộ đơn đã xong; cần nghe lời nhắc cuối.'),
      q('fl11bq2','남자가 이어서 할 행동으로 알맞은 것을 고르십시오.','남자: 강의가 끝났으니 책상부터 닦을까요?\n여자: 먼저 통로에 있는 의자를 벽 쪽으로 옮겨 주세요. 제가 청소 도구를 가져올게요.\n남자: 네, 의자부터 옮기겠습니다.','Nam: Lớp kết thúc rồi, tôi lau bàn trước nhé?\nNữ: Anh chuyển ghế ở lối đi về phía tường trước giúp tôi. Tôi sẽ đi lấy dụng cụ vệ sinh.\nNam: Vâng, tôi sẽ chuyển ghế trước.',['청소 도구를 가져온다.','책상을 닦는다.','의자를 벽 쪽으로 옮긴다.','강의실 문을 잠근다.'],2,'Người đàn ông chuyển ghế; người phụ nữ đi lấy đồ vệ sinh. Lau bàn là dự định ban đầu, không phải việc được chốt cuối cùng.'),
      q('fl11bq3','들은 내용과 같은 것을 고르십시오.','안내: 수요일 낮 열두 시부터 오후 두 시까지 사물함을 점검합니다. 그 시간에는 사물함을 사용할 수 없습니다. 도서관 열람실은 평소처럼 이용하실 수 있습니다.','Thông báo: Kiểm tra tủ đồ từ 12 giờ trưa đến 2 giờ chiều thứ Tư. Trong thời gian đó không thể sử dụng tủ. Phòng đọc thư viện vẫn dùng bình thường.',['도서관은 수요일 하루 종일 문을 닫는다.','사물함 점검은 오후 두 시에 시작한다.','점검하는 동안 열람실도 이용할 수 없다.','사물함을 점검할 때도 열람실은 이용할 수 있다.'],3,'Việc hạn chế chỉ áp dụng cho tủ đồ trong hai giờ. Câu cuối xác nhận phòng đọc vẫn sử dụng bình thường; không được mở rộng thông báo thành đóng cả thư viện.'),
      q('fl11bq4','들은 내용과 같은 것을 고르십시오.','여자: 금요일에 야외 공연을 보러 가려고 했는데요.\n남자: 그날 바람이 많이 불 것 같아서 공연이 토요일로 연기됐대요. 장소와 시작 시간은 그대로래요.','Nữ: Tôi định đi xem biểu diễn ngoài trời thứ Sáu.\nNam: Vì dự báo gió mạnh hôm đó nên nghe nói hoãn sang thứ Bảy. Địa điểm và giờ bắt đầu giữ nguyên.',['공연 날짜가 토요일로 바뀌었다.','공연이 실내로 옮겨졌다.','공연 시작 시간이 한 시간 늦어졌다.','공연이 완전히 취소되었다.'],0,'Đoạn nghe chỉ đổi ngày sang thứ Bảy. 장소와 시작 시간은 그대로 nói địa điểm và giờ vẫn giữ nguyên; 연기 là hoãn chứ không phải hủy hoàn toàn.'),
      q('fl11bq5','들은 내용과 같은 것을 고르십시오.','여자: 주문 금액이 이만 팔천 원인데 배송비가 있나요?\n남자: 네. 삼만 원 이상 주문하시면 무료인데 지금은 배송비가 붙습니다.\n여자: 그럼 이천 원짜리 물건을 하나 더 고를게요.','Nữ: Đơn hàng 28.000 won thì có phí giao hàng không?\nNam: Có. Đơn từ 30.000 won được miễn phí, nhưng đơn hiện tại có phí.\nNữ: Vậy tôi chọn thêm một món giá 2.000 won.',['이만 팔천 원을 주문하면 배송비가 무료이다.','삼만 원 이상 주문하면 배송비가 없다.','여자는 주문을 취소하려고 한다.','물건을 하나 더 고르면 주문 금액이 줄어든다.'],1,'Điều kiện miễn phí được nói rõ là 삼만 원 이상, từ 30.000 won trở lên. Đơn 28.000 won chưa đạt; thêm món 2.000 won sẽ vừa đạt mức đó.')
    ]}
  );
  for (const drill of drills) {
    drill.minutes=15;
    drill.sourceType='self-authored';
    drill.groupNote='Mỗi nút nghe phát một đoạn ngắn cho đúng câu đang làm. Bài tự biên soạn để luyện kỹ năng nền, không phải audio hoặc câu hỏi của đề thi thật.';
  }
  window.PRACTICE.listening.push(...drills);
})();
