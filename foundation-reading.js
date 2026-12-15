/* Original, short foundation drills. Question ranges describe the skill focus;
   these drills are not reproductions of an official TOPIK paper. */
(() => {
  'use strict';
  const ready = 'Gợi ý trước khi chuyển nhóm: làm đúng khoảng 4/5 câu và giải thích được vì sao chọn. Đây là mốc tự học; không dùng để suy ra cấp TOPIK.';
  const guides = [
    {
      id:'fr01', skill:'reading', range:[1,5], title:'Đọc 1–5: ngữ pháp, gần nghĩa và chủ đề',
      goal:'Nhìn được mục đích, thứ tự hành động và ý chính của một mẩu quảng cáo ngắn.',
      typeNotes:['Trong các đề PBT đang dùng: câu 1–2 điền ngữ pháp; câu 3–4 chọn cách diễn đạt gần nghĩa; câu 5 bắt đầu nhóm nhận diện chủ đề.', 'Nhóm 5 câu này gồm nhiều dạng. Làm xong một dạng rồi mới đổi cách đọc cho dạng kế tiếp.'],
      steps:['Đọc yêu cầu trước: điền chỗ trống, tìm cách nói gần nghĩa hay chọn chủ đề.', 'Với câu ngữ pháp, gạch từ chỉ mục đích, thời gian hoặc nguyên nhân ở hai vế.', 'Với câu gần nghĩa, thử thay đáp án vào cả câu rồi kiểm tra ý và thời điểm có còn giữ nguyên không.', 'Với mẩu quảng cáo, tìm hai hoặc ba từ cùng nói về một sản phẩm hay dịch vụ.'],
      pitfalls:['Đừng chọn một mẫu chỉ vì thấy quen; -기 전에 và -고 나서 cho thứ tự ngược nhau.', 'Câu 5 cần chủ đề chung; một danh từ xuất hiện trong quảng cáo chưa chắc là thứ được quảng cáo.'],
      vocab:[{ko:'목적',vi:'mục đích'},{ko:'-(으)려고',vi:'để, định làm'},{ko:'-고 나서',vi:'sau khi làm xong'},{ko:'-기 전에',vi:'trước khi làm'},{ko:'예약하다',vi:'đặt trước'},{ko:'할인',vi:'giảm giá'}],
      example:{prompt:'점심을 먹은 뒤에 이를 닦았어요.\nChọn cách nói gần nghĩa với “먹은 뒤에”.',options:['먹기 전에','먹고 나서','먹는 동안','먹을수록'],answer:1,explanation:'먹은 뒤에 và 먹고 나서 đều đặt việc ăn trước, đánh răng sau. 먹기 전에 đảo thứ tự; 먹는 동안 là trong lúc ăn; 먹을수록 là càng ăn càng…'},
      ready
    },
    {
      id:'fr06', skill:'reading', range:[6,10], title:'Đọc 6–10: quảng cáo, thông báo và số liệu',
      goal:'Nhận ra bài nói về việc gì và kiểm tra một thông tin cụ thể thay vì dịch từng chữ.',
      typeNotes:['Câu 6–8 tiếp tục dạng chọn chủ đề; câu 9–10 chuyển sang chọn thông tin đúng trong thông báo hoặc biểu đồ.', 'Bài khởi động dùng chữ và số liệu ngắn. Ở bài đề thật, bạn sẽ đọc cả bố cục thông báo và hình biểu đồ gốc.'],
      steps:['Phân loại nhanh: quảng cáo dịch vụ, lời nhắc, thông báo hay số liệu.', 'Tìm từ khóa lặp lại để xác định chủ đề ở câu 6–8.', 'Ở câu 9–10, đánh dấu ngày, giờ, giá, số lượng, nhóm đối tượng và từ phủ định.', 'Đối chiếu từng đáp án với đúng dòng thông tin; kiểm tra các từ như 모두, 가장, 무료, 까지.'],
      pitfalls:['예약 là đặt trước, không đồng nghĩa với trả tiền.', '많다, 가장 많다 và 절반 là ba nhận xét khác nhau; phải kiểm tra số liệu trước khi chọn.'],
      vocab:[{ko:'이용 시간',vi:'giờ sử dụng'},{ko:'휴관',vi:'đóng cửa nghỉ, thường dùng cho thư viện/bảo tàng'},{ko:'무료',vi:'miễn phí'},{ko:'유료',vi:'có thu phí'},{ko:'절반',vi:'một nửa'},{ko:'분리배출',vi:'phân loại rác để bỏ đúng nơi'}],
      example:{prompt:'문화센터 강좌 안내\n수업: 토요일 오전 10시\n신청: 금요일 오후 6시까지\n수강료: 무료\n\n내용과 같은 것을 고르세요.',options:['토요일 오후에 수업이 있다.','수업료를 내야 한다.','금요일 저녁 여섯 시까지 신청해야 한다.','수업이 끝난 후 신청할 수 있다.'],answer:2,explanation:'“금요일 오후 6시까지” chính là hạn đăng ký đến 6 giờ chiều thứ Sáu. 수강료 무료 nghĩa là không thu học phí; lớp học vào sáng thứ Bảy.'},
      ready
    },
    {
      id:'fr11', skill:'reading', range:[11,15], title:'Đọc 11–15: thông tin đúng và thứ tự câu',
      goal:'Tìm bằng chứng cho đáp án và nối được bốn câu thành một đoạn có trình tự.',
      typeNotes:['Câu 11–12 chọn thông tin khớp với đoạn văn; câu 13–15 sắp xếp thứ tự bốn câu.', 'Trong bài sắp xếp, xem quan hệ giữa các câu; không chỉ chọn câu nghe tự nhiên khi đứng riêng.'],
      steps:['Với câu thông tin đúng, khoanh chủ thể và hành động; đối chiếu thêm thời gian hoặc điều kiện.', 'Với câu sắp xếp, tìm câu giới thiệu người, vật hoặc sự việc lần đầu.', 'Tìm những từ cần nội dung đứng trước như 이, 그, 이러한, 그래서 và 잠시 후.', 'Nối các cặp chắc chắn trước rồi đọc lại toàn bộ thứ tự để kiểm tra mạch thời gian và nguyên nhân.'],
      pitfalls:['Một đáp án có đúng chủ đề vẫn có thể đổi người thực hiện hoặc đổi trước thành sau.', 'Câu bắt đầu bằng 이 가게, 그 자료 thường cần câu trước giới thiệu cửa hàng hoặc tài liệu đó.'],
      vocab:[{ko:'내용과 같다',vi:'đúng/khớp với nội dung'},{ko:'순서',vi:'thứ tự'},{ko:'먼저',vi:'trước tiên'},{ko:'잠시 후',vi:'một lát sau'},{ko:'그 자료',vi:'tài liệu đó'},{ko:'덕분에',vi:'nhờ vào'}],
      example:{prompt:'(가) 그 책을 빌려서 집으로 가져왔다.\n(나) 도서관에서 읽고 싶은 책을 찾았다.\n(다) 집에 도착한 뒤 바로 책을 읽기 시작했다.\n\n알맞은 순서를 고르세요.',options:['(가)－(나)－(다)','(나)－(가)－(다)','(나)－(다)－(가)','(다)－(가)－(나)'],answer:1,explanation:'Tìm thấy sách trước, sau đó mượn “cuốn sách đó”, rồi đến nhà mới đọc. 그 책 cần cuốn sách đã được giới thiệu ở (나); 집에 도착한 뒤 phải sau việc mang sách về.'},
      ready
    },
    {
      id:'fr16', skill:'reading', range:[16,20], title:'Đọc 16–20: điền ý và nối hai vế',
      goal:'Dùng câu trước và câu sau để đoán ý còn thiếu; nhận ra quan hệ đối lập hoặc nguyên nhân.',
      typeNotes:['Câu 16–18 điền nội dung vào đoạn văn; câu 19–20 dùng chung một đoạn và thường kiểm tra từ nối cùng thông tin đúng.', 'Nội dung chính xác của yêu cầu cần đọc trên đề đang làm; đừng chọn từ nối chỉ theo số câu.'],
      steps:['Đọc câu trước và câu sau chỗ trống; nói thử ý cần điền bằng tiếng Việt.', 'Xác định hai phần đang bổ sung, đối lập, nêu ví dụ hay giải thích nguyên nhân.', 'Chọn đáp án phù hợp với cả mạch ý lẫn phần ngữ pháp nối ngay sau chỗ trống.', 'Nếu hai câu dùng cùng một đoạn, tìm bằng chứng riêng cho từng câu hỏi.'],
      pitfalls:['Đáp án chứa một từ giống đoạn văn có thể vẫn trái với ý kết luận.', '그러나 diễn tả sự đối lập; 왜냐하면 cần đưa ra lý do, không chỉ một thông tin tiếp theo.'],
      vocab:[{ko:'그러나',vi:'tuy nhiên'},{ko:'따라서',vi:'vì vậy, do đó'},{ko:'예를 들어',vi:'ví dụ'},{ko:'왜냐하면',vi:'bởi vì, lý do là'},{ko:'줄이다',vi:'giảm bớt'},{ko:'대신',vi:'thay cho'}],
      example:{prompt:'이 가방은 크기가 작다. (      ) 필요한 물건을 많이 넣을 수 있다.\n빈칸에 알맞은 말을 고르세요.',options:['예를 들어','왜냐하면','그러나','따라서'],answer:2,explanation:'Túi nhỏ nhưng vẫn đựng được nhiều đồ: hai ý đối lập nên dùng 그러나. Câu sau không nêu ví dụ hay nguyên nhân của việc túi nhỏ.'},
      ready
    },
    {
      id:'fr21', skill:'reading', range:[21,25], title:'Đọc 21–25: thành ngữ, ý chính và cảm xúc',
      goal:'Hiểu một cách nói theo ngữ cảnh; phân biệt ý chính, cảm xúc nhân vật và sự việc có trong bài.',
      typeNotes:['Trong các đề đang dùng, câu 21–22 thường có cách nói quen thuộc/thành ngữ và ý chính; câu 23–24 đọc chuyện để tìm cảm xúc và chi tiết.', 'Câu 25 đã sang dạng diễn giải tiêu đề báo. Nhóm 21–25 vì thế gồm ba cụm kỹ năng, không phải một dạng duy nhất.'],
      steps:['Đọc ngữ cảnh quanh cách nói quen thuộc; tự thay nó bằng một ý đơn giản trước khi nhìn đáp án.', 'Ở câu ý chính, chọn nhận xét bao quát cả đoạn, không chỉ một ví dụ nhỏ.', 'Ở câu cảm xúc, xác định nhân vật đang vui, tiếc, biết ơn hay lo vì sự việc nào.', 'Ở tiêu đề báo, thêm chủ ngữ và động từ còn thiếu rồi kiểm tra quan hệ nguyên nhân, kết quả hoặc đối lập.'],
      pitfalls:['Đừng dịch từng chữ của thành ngữ như 발이 넓다.', 'Cảm xúc của người kể chuyện có thể thay đổi; chỉ xét đúng phần được hỏi.', 'Tiêu đề ngắn không cho phép tự thêm nguyên nhân chưa được nêu.'],
      vocab:[{ko:'발이 넓다',vi:'quen biết rộng, có nhiều mối quan hệ'},{ko:'입이 무겁다',vi:'kín miệng, biết giữ bí mật'},{ko:'고맙다',vi:'biết ơn'},{ko:'섭섭하다',vi:'buồn, hụt hẫng vì điều không như mong đợi'},{ko:'중심 생각',vi:'ý chính'},{ko:'확대하다',vi:'mở rộng'}],
      example:{prompt:'지수 씨는 친구의 비밀을 다른 사람에게 말하지 않는다. 그래서 친구들은 지수 씨가 (      )고 말한다.',options:['눈이 높다','입이 무겁다','발이 넓다','손이 크다'],answer:1,explanation:'Ngữ cảnh nói về việc không kể bí mật của bạn cho người khác. 입이 무겁다 là kín miệng, biết giữ bí mật; không liên quan đến cân nặng của miệng.'},
      ready
    },
    {
      id:'fr26', skill:'reading', range:[26,30], title:'Đọc 26–30: tiêu đề báo và suy luận chỗ trống',
      goal:'Viết lại tiêu đề thành câu đầy đủ và tìm ý còn thiếu từ bằng chứng trong đoạn.',
      typeNotes:['Câu 26–27 tiếp tục dạng diễn giải tiêu đề báo; câu 28–30 thuộc nhóm điền nội dung vào đoạn.', 'Câu 31 trong đề thật cũng thường tiếp tục dạng điền nội dung; lộ trình nền này dừng phần bắt buộc ở câu 30.'],
      steps:['Với tiêu đề, tìm ai/lĩnh vực nào, điều gì xảy ra và kết quả được nêu.', 'Kiểm tra sắc thái: tăng hay giảm, đã xảy ra hay mới dự kiến, chắc chắn hay còn chưa rõ.', 'Với chỗ trống, ghi một ý ngắn từ hai câu xung quanh trước khi so các lựa chọn.', 'Loại đáp án thêm thông tin mới, đảo nguyên nhân–kết quả hoặc chỉ nhắc một chi tiết không liên quan.'],
      pitfalls:['예정 và 완료 không cùng nghĩa: dự kiến chưa phải đã xong.', 'Một kết luận nghe hợp lý ngoài đời vẫn sai nếu đoạn văn không cung cấp bằng chứng.'],
      vocab:[{ko:'개통',vi:'mở tuyến, đưa vào hoạt động'},{ko:'취소',vi:'hủy'},{ko:'증가',vi:'tăng'},{ko:'감소',vi:'giảm'},{ko:'예정',vi:'dự kiến'},{ko:'참여하다',vi:'tham gia'}],
      example:{prompt:'시민 의견 반영, 공원 운동시설 추가 설치 예정\n제목을 가장 잘 설명한 것을 고르세요.',options:['시민들은 공원 운동시설을 모두 없애기로 했다.','공원에 운동시설을 추가로 설치하는 공사가 끝났다.','공원의 운동시설이 줄어 시민들이 불편해졌다.','시민들의 의견을 받아들여 공원에 운동시설을 더 설치할 계획이다.'],answer:3,explanation:'의견 반영 là tiếp nhận ý kiến; 추가 설치 là lắp thêm; 예정 là dự kiến. Chưa thể kết luận công trình đã hoàn thành.'},
      ready
    }
  ];

  const drills = [
    {
      id:'fr01-drill', title:'5 câu khởi động · Đọc 1–5', level:'Nền tảng theo nhóm câu', minutes:15, passage:'', translation:'',
      questions:[
        {id:'fr01q1',question:'목적을 나타내도록 빈칸에 알맞은 것을 고르세요.',passage:'한국어 공부가 제 목적이에요. 그래서 한국어를 배우(      ) 한국에 왔어요.',options:['지만','느라고','려고','거나'],answer:2,explanation:'Mục đích đến Hàn là học tiếng Hàn, nên 배우려고 phù hợp. -(으)려고 nối hành động ở trước với mục đích của hành động ở sau.',translation:'Mục đích của tôi là học tiếng Hàn. Vì vậy tôi đến Hàn Quốc để học tiếng Hàn.'},
        {id:'fr01q2',question:'두 문장의 뜻이 같도록 빈칸에 알맞은 것을 고르세요.',passage:'손을 씻은 후에 밥을 먹어요.\n즉, 손을 (      ) 밥을 먹어요.',options:['씻고 나서','씻기 전에','씻는 동안','씻을까 봐'],answer:0,explanation:'씻은 후에 = 씻고 나서: rửa tay xong rồi ăn. Các đáp án khác lần lượt là trước khi rửa, trong lúc rửa và vì lo sẽ rửa.',translation:'Tôi ăn sau khi rửa tay.'},
        {id:'fr01q3',question:'“오는 대로”와 의미가 가장 비슷한 것을 고르세요.',passage:'버스가 오는 대로 타세요.',options:['오지 않아도','오기 전에','오는 동안','오자마자'],answer:3,explanation:'Ở ngữ cảnh này, 오는 대로 có nghĩa là ngay khi xe buýt đến. 오자마자 giữ được ý làm ngay sau thời điểm xe đến.',translation:'Hãy lên xe ngay khi xe buýt đến.'},
        {id:'fr01q4',question:'“친구의 설명 덕분에”와 의미가 가장 비슷한 것을 고르세요.',passage:'친구의 설명 덕분에 문제를 이해했어요.',options:['친구가 설명하지 않았지만','친구가 설명해 주어서','친구가 설명하기 전에','친구가 설명할까 봐'],answer:1,explanation:'Bạn giải thích nên tôi hiểu được bài; 친구가 설명해 주어서 thể hiện cùng nguyên nhân. 덕분에 còn bộc lộ kết quả tích cực và sự biết ơn.',translation:'Nhờ lời giải thích của bạn, tôi đã hiểu được bài.'},
        {id:'fr01q5',question:'다음은 무엇에 대한 글입니까?',passage:'매일 아침 직접 굽습니다.\n따뜻한 빵과 달콤한 케이크를 만나 보세요.',options:['약국','세탁소','빵집','은행'],answer:2,explanation:'굽다, 빵, 케이크 cùng hướng đến tiệm bánh. Chỉ cần ghép các từ khóa, chưa cần dịch toàn bộ câu quảng cáo.',translation:'Mỗi sáng đều tự nướng. Mời bạn thưởng thức bánh mì ấm và bánh ngọt.'}
      ]
    },
    {
      id:'fr06-drill', title:'5 câu khởi động · Đọc 6–10', level:'Nền tảng theo nhóm câu', minutes:15, passage:'', translation:'',
      questions:[
        {id:'fr06q1',question:'다음 글이 소개하는 곳을 고르세요.',passage:'이불부터 운동화까지 깨끗하게!\n큰 세탁기로 빨고 건조기로 바로 말리세요.\n하루 24시간 이용할 수 있습니다.',options:['빨래방','문구점','미용실','사진관'],answer:0,explanation:'세탁기 và 건조기 là máy giặt và máy sấy; cùng với 이불, 운동화 cho thấy đây là cửa hàng giặt đồ tự phục vụ.',translation:'Từ chăn đến giày thể thao đều sạch sẽ. Giặt bằng máy lớn rồi sấy ngay. Có thể sử dụng 24 giờ mỗi ngày.'},
        {id:'fr06q2',question:'다음은 무엇에 대한 글입니까?',passage:'종이, 캔, 플라스틱을 따로 버려 주세요.\n작은 실천으로 쓰레기를 줄일 수 있습니다.',options:['교통 안전','물건 구입','전기 요금','분리배출'],answer:3,explanation:'따로 버리다 nghĩa là bỏ riêng từng loại. Giấy, lon và nhựa là các nhóm cần phân loại, nên chủ đề là 분리배출.',translation:'Hãy bỏ riêng giấy, lon và nhựa. Những hành động nhỏ có thể giúp giảm rác.'},
        {id:'fr06q3',question:'다음 글의 목적을 고르세요.',passage:'도서관 안에서는 휴대 전화를 진동으로 바꿔 주세요.\n통화는 밖에서 해 주시기 바랍니다.',options:['새 전화기를 광고하려고','이용 시 주의할 점을 알리려고','전화 수리를 신청하려고','도서관 위치를 물어보려고'],answer:1,explanation:'Thông báo yêu cầu chuyển điện thoại sang rung và ra ngoài khi gọi. Đây là lưu ý khi sử dụng thư viện, không phải quảng cáo điện thoại.',translation:'Trong thư viện, hãy để điện thoại ở chế độ rung. Xin hãy gọi điện ở bên ngoài.'},
        {id:'fr06q4',question:'내용과 같은 것을 고르세요.',passage:'작은 도서관 이용 안내\n운영 시간: 오전 9시–오후 6시\n매주 월요일 휴관\n책 대출: 1인 3권까지',options:['월요일에도 문을 연다.','밤 여덟 시까지 이용할 수 있다.','한 사람이 책을 세 권까지 빌릴 수 있다.','하루에 한 시간만 이용할 수 있다.'],answer:2,explanation:'1인 3권까지 nghĩa là mỗi người được mượn tối đa ba cuốn. Thư viện nghỉ thứ Hai và đóng lúc 6 giờ chiều; không có giới hạn một giờ được nêu.',translation:'Thư viện mở 9 giờ sáng–6 giờ chiều, nghỉ thứ Hai hằng tuần. Mỗi người mượn tối đa ba cuốn.'},
        {id:'fr06q5',question:'조사 결과와 같은 것을 고르세요.',passage:'도서관에 온 가장 큰 목적을 100명에게 하나씩 물었습니다.\n책 대출: 50명\n공부: 30명\n컴퓨터 사용: 20명',options:['컴퓨터를 사용하러 온 사람이 가장 많다.','책을 빌리러 온 사람이 전체의 절반이다.','공부하러 온 사람은 컴퓨터를 사용하러 온 사람의 두 배이다.','컴퓨터를 사용하러 온 사람은 한 명도 없다.'],answer:1,explanation:'100 người có 50 người đến mượn sách, tức một nửa. 30 không gấp đôi 20; nhóm dùng máy tính có 20 người và không phải nhóm đông nhất.',translation:'Hỏi 100 người về mục đích chính đến thư viện: 50 người mượn sách, 30 người học, 20 người dùng máy tính.'}
      ]
    },
    {
      id:'fr11-drill', title:'5 câu khởi động · Đọc 11–15', level:'Nền tảng theo nhóm câu', minutes:18, passage:'', translation:'',
      questions:[
        {id:'fr11q1',question:'내용과 같은 것을 고르세요.',passage:'우리 학교 식당은 이번 달부터 저녁에도 문을 연다. 늦게까지 공부하는 학생들이 저녁 식사를 할 곳이 없다고 말했기 때문이다. 점심 메뉴와 저녁 메뉴는 서로 다르지만 가격은 같다.',options:['학생들의 의견 때문에 저녁에도 식당을 열게 되었다.','저녁 식사는 점심 식사보다 비싸다.','점심과 저녁에 같은 음식을 판매한다.','학교 식당은 이번 달부터 점심에 문을 닫는다.'],answer:0,explanation:'Đoạn giải thích trường mở căng tin buổi tối vì sinh viên nói không có chỗ ăn khi học muộn. Giá bằng nhau nhưng thực đơn khác nhau.',translation:'Từ tháng này, căng tin trường mở cả buổi tối vì sinh viên học muộn phản ánh không có chỗ ăn. Thực đơn trưa và tối khác nhau nhưng giá bằng nhau.'},
        {id:'fr11q2',question:'내용과 같은 것을 고르세요.',passage:'문화센터의 요리 수업은 인터넷으로 신청할 수 있다. 신청한 사람은 수업 이틀 전까지 취소하면 낸 돈을 모두 돌려받는다. 그러나 수업 당일에는 취소해도 돈을 돌려받을 수 없다.',options:['수업에 참여하려면 반드시 직접 방문해 신청해야 한다.','수업 당일 취소하면 돈을 모두 돌려받는다.','신청한 후에는 취소할 수 없다.','수업 이틀 전까지 취소하면 낸 돈을 모두 돌려받는다.'],answer:3,explanation:'Câu thứ hai nêu rõ hạn được hoàn toàn bộ tiền là đến hai ngày trước buổi học. Có thể đăng ký trực tuyến; hủy ngay ngày học thì không được hoàn tiền.',translation:'Có thể đăng ký lớp nấu ăn qua mạng. Hủy trước buổi học ít nhất hai ngày được hoàn toàn bộ tiền, còn hủy trong ngày học thì không được hoàn.'},
        {id:'fr11q3',question:'순서대로 맞게 배열한 것을 고르세요.',passage:'(가) 이메일을 열어 보니 회의 자료가 들어 있었다.\n(나) 회사에 도착하자마자 컴퓨터를 켰다.\n(다) 인쇄한 자료를 들고 회의실로 갔다.\n(라) 화면으로만 보기 불편해서 그 자료를 인쇄했다.',options:['(가)－(나)－(다)－(라)','(나)－(가)－(라)－(다)','(나)－(라)－(가)－(다)','(다)－(나)－(가)－(라)'],answer:1,explanation:'Bật máy tính → mở email thấy tài liệu → in tài liệu đó → mang tài liệu đã in vào phòng họp. 그 자료 nối với tài liệu trong email; 인쇄한 자료 phải sau hành động in.',translation:'Đến công ty bật máy tính; mở email thấy tài liệu họp; in tài liệu vì đọc trên màn hình bất tiện; cầm bản in đến phòng họp.'},
        {id:'fr11q4',question:'순서대로 맞게 배열한 것을 고르세요.',passage:'(가) 그 설명을 들은 뒤부터 화분을 창가에 두고 물을 조금씩 주었다.\n(나) 친구에게 생일 선물로 화분 하나를 받았다.\n(다) 한 달이 지나자 새 잎이 나기 시작해서 기분이 좋았다.\n(라) 식물을 키워 본 적이 없어서 친구에게 관리 방법을 물었다.',options:['(나)－(가)－(라)－(다)','(가)－(라)－(나)－(다)','(나)－(라)－(가)－(다)','(라)－(다)－(나)－(가)'],answer:2,explanation:'Nhận chậu cây → hỏi cách chăm → nghe giải thích rồi làm theo → một tháng sau cây ra lá mới. 그 설명 ở (가) phải sau việc hỏi ở (라).',translation:'Nhận chậu cây từ bạn làm quà sinh nhật, hỏi cách chăm vì chưa từng trồng cây, đặt bên cửa sổ và tưới ít nước theo lời bạn, rồi vui khi thấy lá mới sau một tháng.'},
        {id:'fr11q5',question:'순서대로 맞게 배열한 것을 고르세요.',passage:'(가) 자리에 앉아 주문한 음식을 기다렸다.\n(나) 식당에 도착해서 먼저 입구에서 번호표를 뽑았다.\n(다) 잠시 후 직원이 내 번호를 불러서 안으로 들어갔다.\n(라) 음식이 나오자 친구와 이야기를 하며 맛있게 먹었다.',options:['(나)－(다)－(가)－(라)','(가)－(나)－(다)－(라)','(나)－(가)－(라)－(다)','(다)－(라)－(나)－(가)'],answer:0,explanation:'Lấy số ở cửa → được gọi số nên vào trong → ngồi chờ món → món lên thì ăn. 내 번호 cần số đã lấy ở (나); 잠시 후 nối hai việc theo thời gian.',translation:'Đến nhà hàng lấy số, nhân viên gọi thì vào trong, ngồi đợi món đã gọi rồi vừa ăn vừa nói chuyện với bạn.'}
      ]
    },
    {
      id:'fr16-drill', title:'5 câu khởi động · Đọc 16–20', level:'Nền tảng theo nhóm câu', minutes:18, passage:'', translation:'',
      questions:[
        {id:'fr16q1',question:'빈칸에 들어갈 내용으로 가장 알맞은 것을 고르세요.',passage:'이 카페는 음료를 포장할 때 일회용 컵을 사용한다. 하지만 개인 컵을 가져온 손님에게는 음료 가격을 할인해 준다. 손님들이 개인 컵을 사용하면 버리는 컵의 수가 줄어들기 때문이다. 이 할인 제도의 목적은 (      ) 것이다.',options:['일회용 컵을 더 많이 판매하는','쓰레기를 줄이는','음료 종류를 줄이는','카페 문을 일찍 닫는'],answer:1,explanation:'Lý do đã cho là giảm số cốc bị vứt đi. Vì thế mục đích giảm giá là giảm rác, không phải bán thêm cốc hay thay đổi giờ mở cửa.',translation:'Quán giảm giá cho khách mang cốc cá nhân để giảm số cốc dùng một lần bị vứt đi.'},
        {id:'fr16q2',question:'빈칸에 들어갈 내용으로 가장 알맞은 것을 고르세요.',passage:'민수 씨는 해야 할 일이 생기면 바로 수첩에 적는다. 그리고 아침마다 수첩을 보며 그날 할 일을 확인한다. 이렇게 하면 중요한 약속이나 해야 할 일을 (      ) 수 있다.',options:['다른 사람에게 맡길','하루 만에 모두 끝낼','더 많이 만들','잊지 않을'],answer:3,explanation:'Ghi việc vào sổ rồi xem lại mỗi sáng giúp không quên. Đoạn không nói về giao việc cho người khác hay chắc chắn làm xong mọi việc trong một ngày.',translation:'Minsu ghi việc phát sinh vào sổ và kiểm tra mỗi sáng. Nhờ vậy anh có thể không quên cuộc hẹn hay việc cần làm.'},
        {id:'fr16q3',question:'빈칸에 들어갈 내용으로 가장 알맞은 것을 고르세요.',passage:'예전에는 이 마을 사람들이 필요한 물건을 사려면 먼 시장까지 가야 했다. 그런데 지난달에 마을 안에 작은 가게가 생겼다. 이제 주민들은 물건을 사기 위해 (      ).',options:['멀리 갈 필요가 없다','반드시 시장에 가야 한다','마을을 떠나 살아야 한다','지난달까지 기다려야 한다'],answer:0,explanation:'Trước đây phải đi chợ xa; nay có cửa hàng ngay trong làng. Kết luận phù hợp là không cần đi xa để mua đồ.',translation:'Trước kia dân làng phải đi chợ xa. Từ khi cửa hàng mở ngay trong làng tháng trước, họ không còn cần đi xa để mua đồ.'},
        {id:'fr16q4',question:'빈칸에 들어갈 가장 알맞은 말을 고르세요.',passage:'이 도서관은 공간이 작다. (      ) 책이 많고 조용해서 이용하는 주민이 많다. 월요일을 제외한 평일에는 저녁 여덟 시까지 문을 열며, 월요일에는 쉰다.',options:['예를 들면','왜냐하면','그러나','따라서'],answer:2,explanation:'Không gian nhỏ nhưng sách nhiều, yên tĩnh nên vẫn được nhiều cư dân sử dụng. 그러나 nối sự đối lập giữa hạn chế về diện tích và ưu điểm/độ thu hút của thư viện.',translation:'Thư viện này nhỏ. Tuy nhiên, vì có nhiều sách và yên tĩnh nên nhiều cư dân đến dùng. Những ngày trong tuần có mở cửa thì mở đến 8 giờ tối; thư viện nghỉ thứ Hai.'},
        {id:'fr16q5',question:'내용과 같은 것을 고르세요.',passage:'이 도서관은 공간이 작다. 그러나 책이 많고 조용해서 이용하는 주민이 많다. 월요일을 제외한 평일에는 저녁 여덟 시까지 문을 열며, 월요일에는 쉰다.',options:['도서관에는 책이 거의 없다.','월요일에는 도서관을 이용할 수 없다.','도서관은 시끄러워서 이용하는 사람이 없다.','도서관은 모든 날에 아침 여덟 시에 문을 닫는다.'],answer:1,explanation:'월요일에는 쉰다 nghĩa là thư viện nghỉ vào thứ Hai. Các đáp án khác trái với 책이 많다, 조용하다, 이용하는 주민이 많다 hoặc đổi 저녁 thành 아침.',translation:'Thư viện nhỏ nhưng nhiều sách, yên tĩnh và có nhiều người sử dụng. Thư viện nghỉ thứ Hai.'}
      ]
    },
    {
      id:'fr21-drill', title:'5 câu khởi động · Đọc 21–25', level:'Nền tảng theo nhóm câu', minutes:20, passage:'', translation:'',
      questions:[
        {id:'fr21q1',question:'빈칸에 들어갈 표현으로 가장 알맞은 것을 고르세요.',passage:'민수 씨는 동네에서 모르는 사람이 거의 없다. 사람들은 민수 씨가 (      )고 말한다. 그는 평소에 알던 사람들의 도움을 받아 동네 축제를 준비했다. 주민들은 각자 잘하는 일을 맡아 축제를 성공적으로 마쳤다.',options:['손이 작다','눈이 높다','발이 넓다','입이 무겁다'],answer:2,explanation:'Trong khu phố hầu như ai Minsu cũng biết; anh nhận được sự giúp đỡ từ những người quen. 발이 넓다 là có mối quan hệ rộng, đúng với ngữ cảnh.',translation:'Minsu quen biết hầu như mọi người trong khu phố. Anh nhờ những người quen cùng chuẩn bị lễ hội; mỗi cư dân phụ trách việc mình giỏi nên lễ hội diễn ra thành công.'},
        {id:'fr21q2',question:'이 글의 중심 생각으로 가장 알맞은 것을 고르세요.',passage:'민수 씨는 동네에서 모르는 사람이 거의 없다. 그는 평소에 알던 사람들의 도움을 받아 동네 축제를 준비했다. 주민들은 각자 잘하는 일을 맡아 축제를 성공적으로 마쳤다.',options:['축제를 준비할 때는 돈을 가장 많이 쓰는 것이 좋다.','동네 축제는 전문가만 준비해야 한다.','다른 사람과 함께 일하면 언제나 문제가 생긴다.','평소에 쌓은 인간관계가 함께 일을 해내는 데 도움이 될 수 있다.'],answer:3,explanation:'Toàn đoạn kể việc các mối quen biết giúp tập hợp sự giúp đỡ và hoàn thành lễ hội. Không có căn cứ về chi nhiều tiền, chỉ thuê chuyên gia hoặc luôn nảy sinh vấn đề.',translation:'Mối quan hệ Minsu đã xây dựng giúp anh cùng cư dân tổ chức lễ hội thành công.'},
        {id:'fr21q3',question:'마지막 문장에서 “나”의 심정으로 가장 알맞은 것을 고르세요.',passage:'발표 자료가 갑자기 지워져서 당황했다. 늦은 밤이었지만 친구가 우리 집에 와서 자료를 복구하는 일을 도와주었다. 나는 늦게까지 도와준 친구의 손을 잡고 여러 번 인사했다.',options:['고맙다','억울하다','섭섭하다','짜증스럽다'],answer:0,explanation:'Câu được hỏi là cuối đoạn: người kể nắm tay và cảm ơn nhiều lần vì bạn giúp đến khuya. Tâm trạng lúc này là biết ơn; 당황했다 là trạng thái lúc đầu, trước khi được giúp.',translation:'Tài liệu thuyết trình bị xóa khiến tôi bối rối. Dù đã khuya, bạn đến nhà giúp khôi phục. Tôi nắm tay và cảm ơn bạn nhiều lần.'},
        {id:'fr21q4',question:'내용과 같은 것을 고르세요.',passage:'발표 자료가 갑자기 지워져서 당황했다. 늦은 밤이었지만 친구가 우리 집에 와서 자료를 복구하는 일을 도와주었다. 나는 늦게까지 도와준 친구의 손을 잡고 여러 번 인사했다.',options:['나는 친구가 도와주기 전에 발표 자료를 모두 복구했다.','친구는 늦은 밤이라서 오지 않았다.','친구는 자료를 복구하는 것을 도와주었다.','나는 친구가 도와준 일이 마음에 들지 않았다.'],answer:2,explanation:'자료를 복구하는 일을 도와주었다 nêu trực tiếp việc bạn giúp khôi phục tài liệu. Bạn đã đến dù khuya; đoạn không nói người kể tự khôi phục xong trước đó.',translation:'Người bạn đã đến và giúp khôi phục tài liệu bị xóa.'},
        {id:'fr21q5',question:'신문 기사 제목을 가장 잘 설명한 것을 고르세요.',passage:'시립도서관 야간 개방 확대, 퇴근 후 이용자 늘어',options:['도서관이 밤에 문을 닫으면서 이용자가 줄었다.','도서관이 밤에 여는 시간을 늘리자 퇴근 후 찾는 사람이 많아졌다.','도서관이 직장인들에게 책을 판매하기 시작했다.','도서관이 아침에만 문을 열어 이용자들이 불편해졌다.'],answer:1,explanation:'야간 개방 확대 là mở cửa ban đêm nhiều hơn; 퇴근 후 이용자 늘어 là số người dùng sau giờ tan làm tăng. Đáp án phải giữ cả hai ý này, không thêm việc bán sách.',translation:'Thư viện thành phố mở rộng giờ mở ban đêm, số người sử dụng sau giờ tan làm tăng.'}
      ]
    },
    {
      id:'fr26-drill', title:'5 câu khởi động · Đọc 26–30', level:'Nền tảng theo nhóm câu', minutes:20, passage:'', translation:'',
      questions:[
        {id:'fr26q1',question:'신문 기사 제목을 가장 잘 설명한 것을 고르세요.',passage:'새 버스 노선 개통, 역까지 이동 시간 단축',options:['새 버스가 생기면 역이 다른 곳으로 옮겨질 예정이다.','역까지 가는 버스 노선이 모두 없어졌다.','새 버스의 요금이 비싸져서 이용객이 줄었다.','새 버스 노선이 생겨 역까지 가는 시간이 짧아졌다.'],answer:3,explanation:'개통 là tuyến mới đi vào hoạt động; 이동 시간 단축 là thời gian di chuyển được rút ngắn. Tiêu đề không đề cập chuyển ga hay tăng giá vé.',translation:'Tuyến xe buýt mới khai trương, thời gian đi đến ga được rút ngắn.'},
        {id:'fr26q2',question:'신문 기사 제목을 가장 잘 설명한 것을 고르세요.',passage:'계속된 비로 야외 공연 취소, 입장료 전액 환불',options:['비 때문에 야외 공연을 하지 않고 입장료를 모두 돌려준다.','공연 장소를 실내로 바꾸고 입장료를 더 받는다.','비가 그친 후 공연을 열고 입장료를 절반만 받는다.','공연이 끝난 뒤 입장료를 올린다.'],answer:0,explanation:'비로 nêu nguyên nhân; 취소 là hủy; 전액 환불 là hoàn lại toàn bộ tiền. Các ý chuyển vào trong nhà, giảm một nửa hoặc tăng vé đều không có trong tiêu đề.',translation:'Vì mưa kéo dài nên hủy buổi biểu diễn ngoài trời và hoàn lại toàn bộ tiền vé.'},
        {id:'fr26q3',question:'빈칸에 들어갈 내용으로 가장 알맞은 것을 고르세요.',passage:'이 선생님은 교실 앞에 이름을 쓰지 않고 질문을 넣을 수 있는 상자를 두었다. 친구들 앞에서 손을 들기 어려워하던 학생들도 질문을 적어 넣기 시작했다. 이 상자 덕분에 학생들은 (      ) 수 있게 되었다.',options:['모든 시험을 보지 않을','부담 없이 질문을 할','다른 학생의 이름을 알','수업 시간에 늦게 올'],answer:1,explanation:'Không cần ghi tên nên học sinh ngại giơ tay cũng bắt đầu đặt câu hỏi. Kết quả phù hợp là có thể hỏi thoải mái hơn, không phải được bỏ thi hay đến lớp muộn.',translation:'Giáo viên đặt hộp để học sinh gửi câu hỏi không cần ghi tên. Nhờ vậy những em ngại hỏi trước bạn bè cũng có thể hỏi mà bớt áp lực.'},
        {id:'fr26q4',question:'빈칸에 들어갈 내용으로 가장 알맞은 것을 고르세요.',passage:'이 가게는 아이들이 자라서 더 이상 입지 못하는 옷을 모아 판매한다. 상태가 좋은 옷을 새 옷보다 싸게 살 수 있어서 부모들에게 인기가 있다. 또한 아직 입을 수 있는 옷을 버리지 않고 다시 사용하므로 (      ) 데에도 도움이 된다.',options:['새 옷의 가격을 올리는','아이들이 빨리 자라게 하는','버려지는 옷을 줄이는','가게의 문을 닫는'],answer:2,explanation:'Câu trước chỗ trống nói dùng lại quần áo vẫn mặc được thay vì vứt đi. Vì vậy đáp án là giảm quần áo bị bỏ đi; không có căn cứ về tăng giá hay tốc độ lớn của trẻ.',translation:'Cửa hàng bán lại quần áo trẻ không còn vừa nhưng vẫn tốt, giá rẻ hơn đồ mới. Việc tái sử dụng còn giúp giảm lượng quần áo bị vứt bỏ.'},
        {id:'fr26q5',question:'빈칸에 들어갈 내용으로 가장 알맞은 것을 고르세요.',passage:'이 박물관에서는 관람객이 작은 기계를 직접 조립해 볼 수 있다. 설명을 읽을 때 잘 이해하지 못했던 사람들도 부품을 끼우고 움직여 보면서 기계가 어떻게 작동하는지 알게 된다. 이처럼 직접 해 보는 활동은 (      ) 데 도움이 된다.',options:['기계의 작동 원리를 이해하는','박물관 건물을 더 크게 짓는','관람 시간을 항상 짧게 만드는','설명 없이 모든 기계를 수리하는'],answer:0,explanation:'Đoạn kể khách tự lắp và chuyển động các bộ phận để hiểu máy hoạt động thế nào. Kết luận cần giữ ý hiểu nguyên lý hoạt động; không thể suy rộng thành sửa mọi máy mà không cần hướng dẫn.',translation:'Khách tham quan bảo tàng tự lắp một chiếc máy nhỏ. Qua thao tác thực tế, họ hiểu cách máy hoạt động rõ hơn khi chỉ đọc giải thích.'}
      ]
    }
  ];

  window.FOUNDATION_GUIDES = window.FOUNDATION_GUIDES || {};
  for (const guide of guides) window.FOUNDATION_GUIDES[guide.id] = guide;
  window.CORE.reading.push(...drills);
})();
