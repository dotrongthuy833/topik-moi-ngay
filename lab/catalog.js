/* Build a read-only question index. Existing answer order, IDs and study records stay intact. */
window.createTopikCatalog = function () {
  const index = new Map(), quizzes = new Map(), official = new Map();
  function add(q) { index.set(q.id,q); return q; }
  const topics = {
    fr01:['Ngữ pháp','Cách diễn đạt gần nghĩa','Đọc chủ đề'],
    fr06:['Đọc thông tin','Đọc chủ đề','Số liệu và biểu đồ'],
    fr11:['Đọc thông tin','Đọc sắp xếp câu'],
    fr16:['Điền ý và từ nối','Đọc sắp xếp câu','Ngữ pháp'],
    fr21:['Đọc chủ đề','Đọc suy luận','Cảm xúc và thái độ','Thành ngữ','Tiêu đề báo'],
    fr26:['Tiêu đề báo','Đọc suy luận','Điền ý và từ nối'],
    fl01:['Nghe tình huống','Nghe chỉ đường','Nghe lời đáp'],
    fl06:['Nghe lời đáp','Nghe đề nghị','Hành động tiếp theo'],
    fl11:['Hành động tiếp theo','Nghe thông tin','Nghe lý do'],
    fl16:['Nghe thông tin','Nghe ý chính'], fl21:['Nghe ý chính','Nghe thông tin','Nghe tình huống'],
    fl26:['Nghe ý định','Nghe thông tin','Nghe vai trò','Nghe lý do']
  };
  for(let n=51;n<=54;n++) topics['fw'+n]=['Viết '+n];
  function numberTopic(skill,n) {
    if(skill==='listening'){
      if(n<=3)return 'Nghe tình huống';
      if(n<=8)return 'Nghe lời đáp';
      if(n<=12)return 'Hành động tiếp theo';
      if(n<=16||n%2===0&&n>=22)return 'Nghe thông tin';
      if(n===23||n===27)return 'Nghe ý định';
      if(n===29)return 'Nghe vai trò';
      return 'Nghe ý chính';
    }
    if(n<=2)return 'Ngữ pháp';
    if(n<=4)return 'Cách diễn đạt gần nghĩa';
    if(n<=8||n===22)return 'Đọc chủ đề';
    if(n===10)return 'Số liệu và biểu đồ';
    if(n<=12||n===20||n===24)return 'Đọc thông tin';
    if(n<=15)return 'Đọc sắp xếp câu';
    if(n===21)return 'Thành ngữ';
    if(n===23)return 'Cảm xúc và thái độ';
    if(n>=25&&n<=27)return 'Tiêu đề báo';
    if(n<=31)return 'Điền ý và từ nối';
    if(n<=34)return 'Đọc suy luận';
    if(n<=38)return 'Đọc chủ đề';
    return 'Đọc suy luận';
  }
  function classify(skill,stem,fallback){
    const s=stem.split('\n')[0];
    if(skill==='listening'){
      if(/이어질 말|응답/.test(s))return 'Nghe lời đáp';
      if(/의도|목적/.test(s))return 'Nghe ý định';
      if(/누구|직업/.test(s))return 'Nghe vai trò';
      if(/할 일|할 행동|무엇을 할|하기로|앞으로|이어서/.test(s))return 'Hành động tiếp theo';
      if(/이유|왜 |계기/.test(s))return 'Nghe lý do';
      if(/중심|생각|요지|태도|기분|주장/.test(s))return 'Nghe ý chính';
      if(/제안|권하/.test(s))return 'Nghe đề nghị';
      if(/상황|위치|맞는 설명/.test(s))return 'Nghe tình huống';
      if(/내용|몇 |얼마|언제|어디/.test(s))return 'Nghe thông tin';
    }else{
      if(/순서|배열|들어갈 곳/.test(s))return 'Đọc sắp xếp câu';
      if(/제목/.test(s))return 'Tiêu đề báo';
      if(/알 수 있|추론/.test(s))return 'Đọc suy luận';
      if(/심정|태도|기분/.test(s))return 'Cảm xúc và thái độ';
      if(/같도록|뜻이 비슷|의미가 가장 비슷/.test(s))return 'Cách diễn đạt gần nghĩa';
      if(/조사 결과|그래프/.test(s))return 'Số liệu và biểu đồ';
      if(/무엇에 대한|주제|중심|요지|주장|목적을 고르/.test(s))return 'Đọc chủ đề';
      if(/내용과|안내와/.test(s))return 'Đọc thông tin';
      if(/빈칸/.test(s)&&!['Ngữ pháp','Thành ngữ'].includes(fallback))return 'Điền ý và từ nối';
    }
    return fallback;
  }
  for(const q of TOPIK_DATA.questions){
    const topic=q.skill==='listen'?classify('listening',q.stem,q.topic):q.topic;
    add({...q,topic,source:'Thi thử',mock:true,group:q.group.replace('vocab-recall-','vocab-')});
  }
  for(const [kind,list] of [['reading',CORE.reading],['grammar',CORE.grammar],['listening',PRACTICE.listening]]){
    for(const item of list){
      const key=kind+'-'+item.id, skill=kind==='listening'?'listen':'read';
      const guide=item.id.match(/^(f[rl]\d\d)/)?.[1];
      const groupStart=Number(guide?.slice(2)||item.id.match(/guided-\w+-(\d+)/)?.[1]||0);
      const difficulty=groupStart?(groupStart>=31||guide&&groupStart>=21?3:groupStart>=11?2:1):item.level==='Nền tảng'?1:2;
      const questions=(item.quiz||item.questions).map((v,i)=>{
        const audio=v.audioText||v.transcript||item.transcript||'',passage=v.passage||item.passage||'';
        const fallback=groupStart?numberTopic(kind,groupStart+i):skill==='read'?'Đọc thông tin':'Nghe thông tin';
        const topic=kind==='grammar'?'Ngữ pháp':classify(kind,v.question,fallback);
        const id=key+'-'+v.id;
        return add({id,key,local:v.id,skill,topic,stem:v.question,choices:v.options,answer:v.answer,explain:v.explanation,
          passage,audio,source:item.title,href:'#/practice/'+kind+'/'+item.id,difficulty,guide,
          group:audio||passage||id,mock:true});
      });
      quizzes.set(key,questions);
    }
  }
  for(const [key,entries] of Object.entries(PAPER_EXPLANATIONS)){
    const [pack,kind]=key.split(':'),paper=PAPERS.find(p=>p.id===pack),material=paper[kind];
    for(const [k,e] of Object.entries(entries)){
      const n=Number(k),id='paper-'+key+'-'+n;
      const clip=material.clips?.find(c=>n>=c.from&&n<=c.to);
      const q=add({id,skill:kind==='reading'?'read':'listen',topic:numberTopic(kind,n),source:'Đề thật · Kỳ '+paper.round,
        stem:'Kỳ '+paper.round+' · '+(kind==='reading'?'Đọc':'Nghe')+' · Câu '+n,
        choices:[1,2,3,4].map(x=>'Phương án '+x),answer:(material.key?.[n-1]||e.answer)-1,
        explain:e.why,tip:e.tip,reasons:e.options.map(x=>x.reason),meanings:e.options.map(x=>x.meaning),
        paper:{pack,kind,page:e.sourcePage,n,clip,url:material.pdf,transcript:material.transcript,scriptPage:e.transcriptPage},
        group:id});
      official.set(key+':'+n,q);
    }
  }
  // Two directions of recall share a group so a session never gives away its own answer.
  function addWords(list,key,guide){
    list.forEach(({ko,vi,example,translation},i)=>{
      const distractors=[1,2,3].map(j=>list[(i+j)%list.length]);
      for(const reverse of [false,true]){
        const listening=guide?.startsWith('fl')&&!reverse;
        const id='word-'+key+'-'+i+'-'+Number(reverse);
        const skill=listening?'listen':guide?.startsWith('fw')?'write':'read';
        const topic=skill==='write'?'Viết '+guide.slice(2):listening?'Nghe từ khóa':'Từ vựng';
        add({id,guide,word:key+':'+i,topic,skill,source:guide?FOUNDATION_GUIDES[guide].title:'Từ vựng đã học',
          stem:listening?'Nghe và chọn nghĩa đúng.':reverse?'Chọn cách diễn đạt tiếng Hàn cho “'+vi+'”.':'“'+ko+'” có nghĩa là gì?',
          audio:listening?ko:'',answer:0,choices:[{ko,vi},...distractors].map(w=>reverse?w.ko:w.vi),
          explain:ko+' — '+vi+'. '+[example,translation].filter(Boolean).join(' '),group:'term-'+ko});
      }
    });
  }
  CORE.vocab.forEach(v=>addWords(v.words,v.id,null));
  for(const g of Object.values(FOUNDATION_GUIDES)){
    addWords(g.vocab,g.id,g.id);
    const e=g.example;
    if(!e.options)continue;
    const listen=g.skill==='listening',lines=e.prompt.split('\n'),id='ex-'+g.id;
    add({id,skill:listen?'listen':'read',guide:g.id,source:g.title,topic:classify(g.skill,lines.at(-1),topics[g.id][0]),
      stem:listen?(g.id==='fl01'?'이어질 말로 가장 알맞은 것을 고르십시오.':lines.at(-1)):e.prompt,
      audio:listen?lines.slice(0,-1).join('\n'):'',choices:e.options,answer:e.answer,explain:e.explanation,group:id});
  }
  const drills={
    51:[
      ['모임에 참석하고 싶습니다. 신청 방법을 알려 주시면 (   ).','감사하겠습니다','신청했습니다','늦었습니다','끝났습니다','Dùng 알려 주시면 감사하겠습니다 khi nhờ cung cấp thông tin một cách lịch sự.'],
      ['내일은 회의실 공사가 있습니다. 따라서 회의실을 (   ).','사용할 수 없습니다','공사한 적이 없습니다','빌려 주셔서 감사합니다','사용하고 있습니다','따라서 báo hiệu hệ quả. Vì thi công nên không thể sử dụng phòng.'],
      ['약속 시간에 늦어서 정말 (   ). 다음부터는 일찍 오겠습니다.','죄송합니다','축하드립니다','다행입니다','반갑습니다','Đến muộn và hứa sửa đổi là ngữ cảnh xin lỗi.'],
      ['참가를 원하시는 분은 금요일까지 신청서를 (   ).','제출해 주시기 바랍니다','잃어버렸습니다','잊으셨습니다','받은 적이 없습니다','Thông báo yêu cầu nộp đơn trước hạn dùng mẫu -아/어 주시기 바랍니다.'],
      ['친구에게 보내는 문자입니다. “오늘은 못 만나. 내일 같이 (   )?”','점심 먹을까','먹었어','갔니','먹지 않았니','내일 yêu cầu lời rủ cho tương lai. Dùng -(으)ㄹ까 với bạn thân.'],
      ['분실한 지갑을 찾았습니다. 도와주셔서 (   ).','감사합니다','찾아보겠습니다','신청합니다','분실했습니다','Nêu kết quả tốt rồi cảm ơn người đã giúp bằng -아/어 주셔서 감사합니다.']
    ],
    52:[
      ['아침을 거르면 집중하기 어렵다. (   ) 아침을 챙겨 먹는 것이 좋다.','따라서','반면에','그러나','그런데도','Lời khuyên được rút ra từ kết quả ở câu trước. 따라서 nối hai ý theo quan hệ kết luận.'],
      ['종이책은 넘기기 편하다. (   ) 전자책은 휴대하기 편하다.','반면에','예를 들어','왜냐하면','그러므로','Hai ưu điểm của hai loại sách được đặt đối chiếu.'],
      ['무리하게 운동하면 오히려 건강을 (   ).','해칠 수 있다','신청할 수 있다','설명한 적이 있다','지키기 위해서','오히려 đảo kỳ vọng. Tập quá sức có thể gây hại.'],
      ['식물을 키울 때 햇빛이 필요하다. 햇빛이 부족하면 식물이 잘 (   ).','자라지 못한다','자라기 때문이다','자라게 한다','자라도록 한다','Điều kiện thiếu ánh sáng dẫn đến kết quả cây không phát triển tốt.'],
      ['충분한 수면은 기억력에 좋은 영향을 (   ).','미친다','든다','끊는다','접는다','Cụm cố định 영향을 미치다 mang nghĩa gây ảnh hưởng.'],
      ['대중교통을 이용하면 교통비를 줄일 수 있다. (   ) 환경 보호에도 도움이 된다.','또한','그럼에도 불구하고','반대로','하지만','Hai lợi ích cùng chiều nên dùng 또한 để bổ sung.']
    ],
    53:[
      ['이용률이 20%에서 35%로 올랐다. 몇 퍼센트포인트 증가했는가?','15%p','35%p','55%p','75%p','Lấy 35 trừ 20 được 15 điểm phần trăm. Phân biệt mức chênh lệch và tốc độ tăng.'],
      ['A 50%, B 30%, C 20%. 자료와 일치하는 문장을 고르세요.','A의 비율이 가장 높았다.','C가 절반을 차지했다.','A와 B가 같았다.','B가 가장 낮았다.','So sánh các tỷ lệ trong cùng bảng. A đứng đầu với 50%.'],
      ['작년 100명, 올해 200명. 올해 이용자 수는 작년의 (   ).','두 배가 되었다','절반으로 줄었다','세 배가 되었다','수준에 머물렀다','200 chia cho 100 bằng 2. Số người năm nay gấp đôi năm ngoái.'],
      ['도서관 이용 목적을 (   ) 독서가 1위를 차지했다.','조사한 결과','조사하기 전에','조사할수록','조사하려고','조사한 결과 là mẫu mở đầu khi trình bày kết quả khảo sát.'],
      ['참가자 수가 500명에서 400명으로 (   ).','감소했다','증가했다','유지됐다','두 배가 됐다','Dùng 감소하다 cho xu hướng giảm.'],
      ['버스 40%, 지하철 20%. 버스 이용률은 지하철 이용률에 비해 (   ).','20%p 높았다','20%p 낮았다','같았다','40%p 낮았다','A에 비해 lấy A làm mốc. Tỷ lệ đi xe buýt cao hơn 20 điểm phần trăm.']
    ],
    54:[
      ['문제 해결을 주장하는 글에 알맞은 순서를 고르세요.','문제 제기 → 원인 분석 → 해결 방안','결론 → 제목 → 인사말','사례 → 인사말 → 날짜','주소 → 이름 → 연락처','Nêu vấn đề, phân tích nguyên nhân rồi đề xuất cách giải quyết cụ thể.'],
      ['“독서의 장점”을 뒷받침하는 예를 고르세요.','예를 들어 소설을 읽으며 다양한 표현을 배울 수 있다.','어제 책을 샀다.','서점은 역 앞에 있다.','책값이 올랐다.','Dẫn chứng phải nêu được lợi ích cụ thể, ở đây là học thêm cách diễn đạt.'],
      ['혼자 공부하면 집중하기 쉽다. (   ) 질문할 사람이 없다는 단점도 있다.','그러나','따라서','예를 들어','즉','Chuyển từ ưu điểm sang nhược điểm nên dùng từ nối tương phản.'],
      ['논설문에 어울리는 문장을 고르세요.','사회의 지속적인 지원이 필요하다.','지원이 필요해요!','도와줄래?','꼭 좀 도와줘.','Bài nghị luận nên giữ văn phong viết nhất quán với đuôi -다.'],
      ['“쓰레기를 줄이는 구체적인 방법”에 맞는 내용을 고르세요.','일회용 컵 대신 개인 컵을 사용한다.','쓰레기가 문제다.','환경은 소중하다.','고민할 필요가 있다.','Câu hỏi về phương pháp cần hành động cụ thể, ví dụ dùng cốc cá nhân.'],
      ['“온라인 수업의 단점과 보완책”에 빠짐없이 답한 문장을 고르세요.','소통이 부족하므로 소그룹 토론을 늘려야 한다.','통학 시간이 줄어든다.','온라인 수업은 편리하다.','질문하기가 어렵다.','Đề yêu cầu cả nhược điểm và cách khắc phục. Cần trả lời cả hai ý.']
    ]
  };
  drills[51].push(
    ["“어디에서 모이는지 (   )? 장소를 몰라서 연락드립니다.”", "알려 주시겠습니까", "정했기 때문입니다", "모여야 합니다", "잊어버렸습니다", "Người viết hỏi địa điểm với thái độ lịch sự nên dùng 알려 주시겠습니까."],
    ["“예약을 취소하고 싶은데 인터넷으로 취소하는 것이 (   )?”", "가능한가요", "늦었습니다", "신청했습니다", "제출했습니다", "Câu hỏi về khả năng thực hiện một việc dùng -는 것이 가능한가요."],
    ["“참석하지 못하는 분은 오늘까지 저에게 (   ).”", "연락해 주세요", "출발하겠습니다", "안내했습니다", "받은 적이 있습니다", "저에게 cho biết người nhận liên lạc. Hãy yêu cầu người không tham dự báo lại."]);
  drills[52].push(
    ["“물을 충분히 마셔야 한다. (   ) 수분이 부족하면 몸의 기능이 떨어지기 때문이다.”", "왜냐하면", "그 대신", "반대로", "그럼에도 불구하고", "왜냐하면 kết hợp với -기 때문이다 để giải thích lý do."],
    ["“자전거는 연료가 필요 없다. (   ) 연료비를 아낄 수 있다.”", "그 결과", "반면에", "예를 들어", "그러나", "Không cần nhiên liệu dẫn đến tiết kiệm chi phí. 그 결과 nêu hệ quả."],
    ["“실수를 줄이기 (   ) 제출 전에 다시 읽어 보는 것이 좋다.”", "위해서는", "무섭게", "나름이다", "마련이다", "-기 위해서는 đứng sau mục đích và trước biện pháp thực hiện."]);
  drills[53].push(
    ["작년 30%, 올해 30%. 비율의 변화를 설명한 문장은?", "작년과 같은 수준을 유지했다.", "소폭 증가했다.", "꾸준히 감소했다.", "두 배가 되었다.", "Hai năm cùng tỷ lệ nên dùng 같은 수준을 유지했다."],
    ["“응답자 200명 중 50명이 자전거를 선택했다.” 자전거를 선택한 비율은?", "25%", "50%", "75%", "20%", "Chia số người chọn cho tổng số người trả lời rồi nhân 100."],
    ["“인터넷 이용 목적 중 정보 검색이 60%를 (   ).”", "차지했다", "기록할수록", "비교했다", "조사했다", "Khi nêu tỷ trọng trong tổng số, dùng tỷ lệ kèm 을/를 차지하다."]);
  drills[54].push(
    ["“교통 혼잡의 원인”에 대한 설명은 무엇인가?", "출퇴근 시간에 차가 한꺼번에 몰리기 때문이다.", "버스 노선을 늘려야 한다.", "지하철을 이용하자.", "도착 시간이 늦어졌다.", "Đề hỏi nguyên nhân. Phân biệt lý do với giải pháp hoặc hậu quả."],
    ["“개인뿐만 아니라 (   ) 함께 노력해야 한다.”", "사회도", "개인은", "그리고", "개인의", "Cấu trúc A뿐만 아니라 B도 bổ sung một chủ thể khác."],
    ["“온라인 학습에는 한계가 있다.” 이 주장에 대한 근거로 알맞은 것은?", "실습 수업에서는 직접 지도를 받기 어렵다.", "언제든 수업을 들을 수 있다.", "통학 시간이 줄어든다.", "다양한 강의를 선택할 수 있다.", "Cần chọn một hạn chế cụ thể để chứng minh luận điểm. Ba phương án còn lại đều nêu lợi ích."]);
  for(const [n,rows] of Object.entries(drills))rows.forEach(([stem,a,b,c,d,explain],i)=>{
    const id='compose-'+n+'-'+i;
    add({id,skill:'write',guide:'fw'+n,source:'Luyện cấu trúc câu '+n,topic:'Viết '+n,stem,choices:[a,b,c,d],answer:0,explain,group:id});
  });
  window.topikFocusTopics=topics;
  return {index,quizzes,official,topics,bank:Array.from(index.values())};
};
