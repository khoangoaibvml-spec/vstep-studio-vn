/* ==========================================================================
   VSTEP B2 PRACTICE EXAMS (Part A: Đề B2-01, B2-02, B2-03)
   Bám sát 100% Đề cương thi VSTEP Bậc 4 (6.0–8.0) — Quyết định 729/QĐ-BGDĐT
   Mỗi đề gồm đủ 4 kỹ năng: Nghe (3 phần • 12 câu), Đọc (10 câu + dẫn chứng),
   Viết (Task 1 Thư + Task 2 Luận), Nói (Part 1, Part 2 giải pháp, Part 3 Mind-map)
   ========================================================================== */

window.VSTEP_EXAMS_B2 = [
  // =========================================================================
  // ĐỀ B2-01: Giáo dục Đại học, Không gian Thư viện Số & Học tập Kết hợp
  // =========================================================================
  {
    id: 'b2-01',
    code: 'Đề B2-01',
    level: 'B2',
    targetBand: '6.0 – 7.5 (Bậc 4)',
    title: 'Giáo dục Đại học, Thư viện Cộng đồng & Học tập Kết hợp',
    themeVi: 'Giáo dục & Đời sống Sinh viên',
    syllabusNotesVi: [
      'Nghe hiểu B2: Bắt chi tiết đổi lịch/địa điểm (Part 1), hiểu mục đích trao đổi học vụ (Part 2) và nắm ý chính + nguyên nhân trong bài thuyết trình (Part 3).',
      'Đọc hiểu B2: Xử lý 5 dạng câu hỏi chuẩn đề cương (Main Idea, Detail, EXCEPT, Vocab-in-Context, Reference & Inference) trên văn bản ~460 từ.',
      'Viết & Nói B2: Thư thân mật tự nhiên (≥120 từ) + Luận quan điểm rõ ràng 4 đoạn (≥250 từ); Nói trôi chảy 3 phần có lý do và ví dụ cụ thể.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
        recordings: [
          {
            id: 'b201-l1',
            title: 'Announcement 1 — Lịch đăng ký học phần bổ sung',
            lines: [
              {
                speaker: 'Officer',
                en: 'Attention undergraduate students. The online add-drop period for autumn electives was initially set to close this Wednesday at 5:00 p.m. Because the registration server underwent emergency maintenance last night, the Registrar’s Office has extended the deadline by forty-eight hours until Friday at 5:00 p.m. Paper forms will not be accepted unless a prerequisite override signature is required.',
                vi: 'Lưu ý sinh viên hệ đại học. Thời hạn đăng ký/hủy học phần tự chọn mùa thu ban đầu chốt vào 17:00 thứ Tư tuần này. Do máy chủ đăng ký phải bảo trì khẩn cấp tối qua, Phòng Đào tạo gia hạn thêm 48 giờ tới 17:00 thứ Sáu. Đơn giấy sẽ không được tiếp nhận trừ trường hợp cần chữ ký duyệt miễn học phần tiên quyết.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'When is the revised deadline for online course changes?',
                options: ['Wednesday at 5:00 p.m.', 'Thursday at 5:00 p.m.', 'Friday at 5:00 p.m.', 'Monday morning'],
                answer: 2,
                explainVi: 'Bẫy đầu câu là Wednesday 5:00 p.m.; câu sau nêu rõ gia hạn thêm 48 giờ đến Friday at 5:00 p.m.'
              }
            ]
          },
          {
            id: 'b201-l2',
            title: 'Announcement 2 — Xe buýt tham quan Bảo tàng Lịch sử',
            lines: [
              {
                speaker: 'Guide',
                en: 'Students joining tomorrow’s field trip to the National History Museum should gather beside the Science Building fountain at 7:45 a.m. Please note that the museum cafeteria is closed for renovation, so bring a refillable water bottle and a light packed lunch. Entrance tickets are already covered by your student activity fee.',
                vi: 'Sinh viên tham gia chuyến thực tế Bảo tàng Lịch sử Quốc gia ngày mai tập trung cạnh đài phun nước Tòa nhà Khoa học lúc 7:45 sáng. Xin lưu ý căng tin bảo tàng đang đóng cửa sửa chữa nên hãy mang theo bình nước cá nhân và bữa trưa nhẹ. Vé vào cổng đã nằm trong lệ phí hoạt động sinh viên.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'What are students advised to bring on the field trip?',
                options: ['Extra cash for museum entry tickets', 'Their own lunch and a water bottle', 'A printed map of the Science Building', 'Formal academic uniforms'],
                answer: 1,
                explainVi: 'Căng tin bảo tàng đang đóng cửa sửa chữa ("closed for renovation"), nên sinh viên được dặn mang bình nước và bữa trưa nhẹ.'
              }
            ]
          },
          {
            id: 'b201-l3',
            title: 'Announcement 3 — Lịch bảo trì phòng máy thực hành',
            lines: [
              {
                speaker: 'Technician',
                en: 'Computer Lab B on the second floor will close at 2:00 p.m. today for statistical software installation. Students needing workstations to complete data assignments may use Media Lab D on the fourth floor, which will stay open until 10:00 p.m. tonight.',
                vi: 'Phòng máy B ở tầng hai sẽ đóng cửa lúc 14:00 hôm nay để cài đặt phần mềm thống kê. Sinh viên cần máy tính hoàn thành bài tập dữ liệu có thể sử dụng Phòng Media D ở tầng bốn, mở cửa tới 22:00 tối nay.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'Where should students go to use computers after 2:00 p.m. today?',
                options: ['Computer Lab B on the second floor', 'The main library basement', 'Media Lab D on the fourth floor', 'The Registrar’s Office'],
                answer: 2,
                explainVi: 'Phòng Lab B đóng cửa lúc 14:00, sinh viên được hướng dẫn chuyển sang Media Lab D ở tầng 4.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
        recordings: [
          {
            id: 'b201-l4',
            title: 'Conversation — Lên kế hoạch Câu lạc bộ Tiếng Anh Học thuật',
            lines: [
              {
                speaker: 'Woman',
                en: 'Hi Nam, have you checked the sign-up sheet for our English Speaking Club this semester? Almost eighty freshmen registered, which is double last year’s turnout.',
                vi: 'Chào Nam, cậu đã xem danh sách đăng ký Câu lạc bộ Nói tiếng Anh học kỳ này chưa? Gần 80 tân sinh viên đăng ký, gấp đôi năm ngoái luôn.'
              },
              {
                speaker: 'Man',
                en: 'That’s encouraging, though our usual seminar room only seats thirty-five people comfortably. If we squeeze everyone into one big hall, shy beginners won’t dare speak up.',
                vi: 'Tin mừng đấy, nhưng phòng hội thảo quen thuộc của tụi mình chỉ ngồi thoải mái được 35 người. Nếu nhồi tất cả vào một hội trường lớn, các bạn mới còn rụt rè sẽ không dám mở lời.'
              },
              {
                speaker: 'Woman',
                en: 'Good point. What if we divide members into two weekly sessions—say, a foundational conversation group on Tuesdays and an exam-debate group on Thursdays?',
                vi: 'Đúng lý lắm. Hay mình chia thành hai buổi mỗi tuần—ví dụ nhóm giao tiếp nền tảng vào thứ Ba và nhóm tranh biện luyện thi vào thứ Năm?'
              },
              {
                speaker: 'Man',
                en: 'Splitting by level solves both room size and confidence! We’ll just need two more senior volunteers to help moderate small discussion tables. I’ll ask my classmates in the linguistics department this afternoon.',
                vi: 'Chia theo trình độ giải quyết được cả diện tích phòng lẫn tâm lý tự tin! Mình chỉ cần thêm hai anh chị tình nguyện viên năm trên điều phối các bàn thảo luận nhỏ. Chiều nay mình sẽ hỏi các bạn cùng khoa Ngôn ngữ học.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'Why is Nam concerned about holding one large meeting for all eighty freshmen?',
                options: [
                  'The university charges extra fees for large auditoriums',
                  'Less confident beginners may hesitate to practice speaking',
                  'Senior students refuse to attend Tuesday meetings',
                  'There are not enough printed handouts for everyone'
                ],
                answer: 1,
                explainVi: 'Nam lo ngại nếu dồn hết vào hội trường lớn, "shy beginners won’t dare speak up" (người mới rụt rè sẽ không dám nói).'
              },
              {
                qNum: 5,
                stem: 'What solution does the woman propose?',
                options: [
                  'Capping club membership at thirty-five students',
                  'Moving all speaking meetings online via video chat',
                  'Running two separate weekly sessions grouped by skill focus',
                  'Canceling the debate activities until next semester'
                ],
                answer: 2,
                explainVi: 'Bạn nữ đề xuất chia làm 2 buổi/tuần theo trình độ: giao tiếp nền tảng (Thứ Ba) và tranh biện luyện thi (Thứ Năm).'
              },
              {
                qNum: 6,
                stem: 'What additional support do the organizers need for the new plan?',
                options: [
                  'Two senior volunteers to guide small-group tables',
                  'A portable microphone system from the student union',
                  'Approval from the faculty dean for weekend access',
                  'Funding for refreshments during Thursday debates'
                ],
                answer: 0,
                explainVi: '"We’ll just need two more senior volunteers to help moderate small discussion tables."'
              },
              {
                qNum: 7,
                stem: 'What will Nam do this afternoon?',
                options: [
                  'Book the main auditorium for eighty students',
                  'Contact senior peers in his department to recruit moderators',
                  'Email freshmen to cancel Tuesday sessions',
                  'Prepare grammar worksheets for beginners'
                ],
                answer: 1,
                explainVi: 'Nam nói: "I’ll ask my classmates in the linguistics department this afternoon."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài nói học thuật (Câu 8–12)',
        recordings: [
          {
            id: 'b201-l5',
            title: 'Talk — Vì sao Ôn tập Ngắt quãng (Spaced Repetition) hiệu quả hơn Học nhồi?',
            lines: [
              {
                speaker: 'Lecturer',
                en: 'Before midterm exams, many university students spend six straight hours highlighting textbooks late at night. Although cramming creates a comforting feeling of familiarity the next morning, cognitive psychology shows that nearly seventy percent of crammed vocabulary vanishes within a week.',
                vi: 'Trước kỳ thi giữa kỳ, nhiều sinh viên thức khuya 6 tiếng liên tục tô sáng giáo trình. Dù việc học nhồi tạo cảm giác quen mắt dễ chịu vào sáng hôm sau, tâm lý học nhận thức cho thấy gần 70% lượng từ vựng học nhồi biến mất trong vòng một tuần.'
              },
              {
                speaker: 'Lecturer',
                en: 'A far more durable strategy is spaced repetition combined with active retrieval. Instead of rereading a chapter four times in one evening, learners review key concepts after one day, three days, one week, and two weeks—closing the book each time and trying to recall definitions from memory.',
                vi: 'Chiến lược bền vững hơn nhiều là lặp lại ngắt quãng kết hợp gợi nhớ chủ động. Thay vì đọc đi đọc lại một chương bốn lần trong một tối, người học ôn lại khái niệm cốt lõi sau 1 ngày, 3 ngày, 1 tuần và 2 tuần—mỗi lần đều gấp sách lại và tự nhớ lại định nghĩa.'
              },
              {
                speaker: 'Lecturer',
                en: 'Why does waiting until you have almost forgotten work so well? Psychologists call this "desirable difficulty." When your brain works slightly harder to pull an answer back into awareness, it strengthens neural pathways far more robustly than passive rereading ever can.',
                vi: 'Vì sao chờ tới lúc gần quên lại hiệu quả đến vậy? Các nhà tâm lý gọi đó là "độ khó mong muốn". Khi bộ não phải nỗ lực hơn một chút để kéo câu trả lời trở lại ý thức, nó củng cố các đường dẫn thần kinh mạnh mẽ hơn hẳn so với việc đọc lướt thụ động.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What is the main topic of the talk?',
                options: [
                  'Why late-night study groups improve exam grades',
                  'How spaced active recall outperforms last-minute cramming',
                  'Why printed textbooks are cheaper than digital flashcards',
                  'How to highlight academic chapters more neatly'
                ],
                answer: 1,
                explainVi: 'Toàn bài so sánh hạn chế của học nhồi (cramming) và giải thích cơ chế vượt trội của ôn tập ngắt quãng + gợi nhớ chủ động.'
              },
              {
                qNum: 9,
                stem: 'According to the lecturer, what happens to most crammed vocabulary within one week?',
                options: [
                  'It transfers permanently into long-term memory',
                  'Roughly seventy percent of it is forgotten',
                  'Students can still write it accurately in essays',
                  'It replaces earlier grammar rules'
                ],
                answer: 1,
                explainVi: '"nearly seventy percent of crammed vocabulary vanishes within a week."'
              },
              {
                qNum: 10,
                stem: 'What should learners do during each spaced review session?',
                options: [
                  'Copy every textbook page word-for-word',
                  'Reread highlighted lines four times in a row',
                  'Close the book and test themselves from memory',
                  'Listen to fast background music while skimming'
                ],
                answer: 2,
                explainVi: '"closing the book each time and trying to recall definitions from memory."'
              },
              {
                qNum: 11,
                stem: 'What does "desirable difficulty" refer to?',
                options: [
                  'Taking exams in noisy lecture halls',
                  'Productive mental effort during recall that deepens memory traces',
                  'Choosing textbooks written in an unfamiliar language',
                  'Studying for six uninterrupted hours before bed'
                ],
                answer: 1,
                explainVi: 'Nỗ lực gợi nhớ vừa sức khi gần quên giúp củng cố kết nối thần kinh bền vững hơn.'
              },
              {
                qNum: 12,
                stem: 'Who is the most likely audience for this talk?',
                options: [
                  'Primary school bus drivers',
                  'University students preparing for exams',
                  'Library construction engineers',
                  'Bookstore retail managers'
                ],
                answer: 1,
                explainVi: 'Bài nói mở đầu bằng "Before midterm exams, many university students..." hướng tới sinh viên ôn thi.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Reinventing the Public Library as a Community Learning Hub',
      topicVi: 'Giáo dục Cộng đồng & Không gian Văn hóa',
      wordCount: 460,
      passageHtml: `
        <p><span class="para-tag">[1]</span> Thirty years ago, technology forecasters predicted that affordable home internet and downloadable e-books would render neighborhood public libraries obsolete. <mark class="ev-mark" data-ev="b201r1">Yet across Europe, North America, and rapidly developing Asian cities, visitor numbers have remained remarkably resilient—largely because libraries quietly reinvented themselves from silent book warehouses into vibrant civic learning hubs.</mark></p>

        <p><span class="para-tag">[2]</span> Today’s renovated municipal libraries still house curated print collections, yet books occupy a smaller fraction of total floor space. <mark class="ev-mark" data-ev="b201r2">Architects now prioritize flexible zones: glass-walled study pods for university project teams, sunlit children’s storytelling corners, and digital media labs equipped with audio microphones, 3D printers, and statistical software.</mark> <mark class="ev-mark" data-ev="b201r3">Crucially, unlike cafés that expect patrons to purchase beverages every hour, libraries remain among the last indoor public spaces where citizens can spend an entire afternoon reading, working, or cooling off without paying a single coin.</mark></p>

        <p><span class="para-tag">[3]</span> Beyond architecture, librarians themselves have expanded <mark class="ev-mark" data-ev="b201r4">their</mark> professional mandate. <mark class="ev-mark" data-ev="b201r5">Rather than merely shelving volumes and stamping due dates, modern librarians host weekly workshops helping senior citizens spot online banking scams, guiding job seekers through resume formatting, and teaching teenagers how to verify news sources.</mark> During exam periods, many city branches extend evening hours until 9:00 p.m. to assist students who lack quiet desks at home—though <mark class="ev-mark" data-ev="b201r6">overnight sleeping inside reading halls remains prohibited for safety reasons</mark>.</p>

        <p><span class="para-tag">[4]</span> This social function proves especially <mark class="ev-mark" data-ev="b201r7">indispensable</mark> during economic downturns or extreme summer heatwaves. <mark class="ev-mark" data-ev="b201r8">In Helsinki’s celebrated Oodi Central Library, for instance, residents can borrow not only novels and sheet music, but also sewing machines, acoustic guitars, and portable air-quality monitors.</mark> Surveys conducted by urban sociologists reveal that frequent library users report stronger neighborhood trust because people of every age and income bracket naturally share tables side by side.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b201r9">Maintaining such multifaceted services does face funding hurdles, as local councils frequently debate whether digital subscriptions deserve budget priority over building upkeep.</mark> <mark class="ev-mark" data-ev="b201r10">Nevertheless, cities that invest steadily in modern libraries discover an unmatched social return: an inclusive institution that nurtures lifelong learning, bridges digital gaps, and strengthens community belonging.</mark></p>
      `,
      questions: [
        {
          id: 'b201r1', qNum: 1, type: 'Main Idea',
          stem: 'Why did public libraries survive despite predictions that the internet would replace them?',
          options: [
            'E-books became more expensive than hardcover novels',
            'They transformed from quiet book storage into multi-purpose community learning centers',
            'Governments required every university student to visit weekly',
            'Home internet connections remained unreliable across Europe'
          ],
          answer: 1, evidenceId: 'b201r1',
          explainVi: 'Đoạn [1] khẳng định thư viện bền vững nhờ tái định vị từ "kho chứa sách yên tĩnh" thành "trung tâm học tập cộng đồng sống động".'
        },
        {
          id: 'b201r2', qNum: 2, type: 'Detail',
          stem: 'Which facility is mentioned as part of modern library interior design in paragraph 2?',
          options: [
            'Private dormitories for visiting researchers',
            'Glass-walled group study pods and digital media labs',
            'Indoor swimming pools for neighborhood youth',
            'Commercial coffee chains with minimum purchase rules'
          ],
          answer: 1, evidenceId: 'b201r2',
          explainVi: 'Đoạn [2] liệt kê rõ "glass-walled study pods", "children’s storytelling corners" và "digital media labs".'
        },
        {
          id: 'b201r3', qNum: 3, type: 'Detail',
          stem: 'How do public libraries differ from cafés according to paragraph 2?',
          options: [
            'Libraries ban laptops and mobile devices',
            'Visitors can stay for hours without having to buy anything',
            'Cafés offer quieter study rooms for exam preparation',
            'Libraries charge a small hourly fee for air conditioning'
          ],
          answer: 1, evidenceId: 'b201r3',
          explainVi: 'Khác với quán cà phê phải mua đồ uống, thư viện là một trong số ít không gian trong nhà miễn phí hoàn toàn ("without paying a single coin").'
        },
        {
          id: 'b201r4', qNum: 4, type: 'Reference',
          stem: 'The word "their" in paragraph 3 refers to ______.',
          options: ['architects', 'librarians', 'senior citizens', 'job seekers'],
          answer: 1, evidenceId: 'b201r4',
          explainVi: '"librarians themselves have expanded their professional mandate" — "their" quy chiếu về các thủ thư (librarians).'
        },
        {
          id: 'b201r5', qNum: 5, type: 'Detail',
          stem: 'What modern community training do librarians organize in paragraph 3?',
          options: [
            'Teaching retirees how to recognize online financial scams',
            'Repairing broken smartphones for local businesses',
            'Offering medical checkups during exam season',
            'Grading official high-school entrance essays'
          ],
          answer: 0, evidenceId: 'b201r5',
          explainVi: '"host weekly workshops helping senior citizens spot online banking scams..."'
        },
        {
          id: 'b201r6', qNum: 6, type: 'EXCEPT',
          stem: 'According to paragraph 3, all of the following are offered or practiced by modern libraries EXCEPT ______.',
          options: [
            'Resume-formatting guidance for job applicants',
            'Workshops on verifying news accuracy for teens',
            'Extended evening opening hours until 9:00 p.m. during exams',
            'Permitting students to sleep overnight in reading halls'
          ],
          answer: 3, evidenceId: 'b201r6',
          explainVi: 'Cuối đoạn [3] ghi rõ "overnight sleeping inside reading halls remains prohibited for safety reasons".'
        },
        {
          id: 'b201r7', qNum: 7, type: 'Vocab',
          stem: 'The word "indispensable" in paragraph 4 is closest in meaning to ______.',
          options: ['unnecessary', 'essential', 'temporary', 'expensive'],
          answer: 1, evidenceId: 'b201r7',
          explainVi: '"Indispensable" = tối quan trọng, không thể thiếu = "essential".'
        },
        {
          id: 'b201r8', qNum: 8, type: 'Purpose',
          stem: 'Why does the author cite Helsinki’s Oodi Central Library in paragraph 4?',
          options: [
            'To criticize cities for wasting funds on musical instruments',
            'To illustrate how modern libraries lend practical tools beyond printed books',
            'To show that Finnish readers prefer physical newspapers over novels',
            'To prove that libraries only succeed in cold northern climates'
          ],
          answer: 1, evidenceId: 'b201r8',
          explainVi: 'Ví dụ Thư viện Oodi (cho mượn máy may, đàn guitar, máy đo chất lượng không khí) minh họa cho dịch vụ cộng đồng đa dạng vượt ra ngoài sách giấy.'
        },
        {
          id: 'b201r9', qNum: 9, type: 'Detail',
          stem: 'What challenge facing modern public libraries is mentioned in paragraph 5?',
          options: [
            'Declining interest among young families',
            'Budget debates between funding digital licenses and maintaining buildings',
            'A shortage of qualified architects in European capitals',
            'Strict laws preventing libraries from buying e-books'
          ],
          answer: 1, evidenceId: 'b201r9',
          explainVi: '"local councils frequently debate whether digital subscriptions deserve budget priority over building upkeep."'
        },
        {
          id: 'b201r10', qNum: 10, type: 'Inference',
          stem: 'What is the author’s overall tone toward modern public libraries?',
          options: ['Skeptical', 'Appreciative and supportive', 'Indifferent', 'Nostalgic for silent book warehouses'],
          answer: 1, evidenceId: 'b201r10',
          explainVi: 'Tác giả ca ngợi rõ ràng ("unmatched social return", "inclusive institution that nurtures lifelong learning...") — thái độ trân trọng và ủng hộ.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư thân mật (Informal Email • ≥120 từ • 1/3 điểm)',
        title: 'Mời bạn người Anh tham dự Lễ hội Đọc sách & Giao lưu Văn hóa cuối tuần',
        promptEn: `Your British friend, Oliver, has just moved to your city for a university exchange semester and mentioned feeling a bit lonely on weekends. Next Saturday, your local public library is hosting a free Cultural Book Fair with live acoustic music and street food stalls.

Write an email to Oliver. In your email, you should:
• invite Oliver to join you at the book fair next Saturday;
• describe two interesting activities happening at the event;
• suggest a convenient time and place to meet beforehand.`,
        outlineVi: [
          'Mở thư thân mật: Hỏi thăm việc hòa nhập của Oliver và mời bạn đi Hội sách Văn hóa thứ Bảy tới.',
          'Mô tả 2 hoạt động hấp dẫn: Gian sách tiếng Anh đổi cũ lấy mới + sân khấu nhạc acoustic & quầy ẩm thực địa phương.',
          'Chốt giờ & điểm hẹn cụ thể: Hẹn 9:00 sáng tại quán cà phê góc phố cạnh cổng thư viện rồi cùng vào.'
        ],
        phrases: [
          'I hope you’re settling into your new apartment!',
          'Are you free next Saturday morning?',
          'There’ll be plenty to enjoy, including...',
          'How about meeting around 9:00 a.m. at...',
          'Let me know if that works for you!'
        ],
        modelEn: `Hi Oliver,

I hope your first couple of weeks at the university have been going smoothly! Since you mentioned wanting to explore more of the city on weekends, I’d love to invite you to the Annual Cultural Book Fair at our Central Library next Saturday.

Admission is completely free, and there is a wonderful lineup of activities. First, they are setting up an English book-swap corner where local students and expats trade novels and chat over iced coffee. Right beside the main courtyard, there will also be live acoustic performances alongside traditional street-food stalls, so you can sample authentic snacks while relaxing in the shade.

How about meeting at 9:00 a.m. at Lotus Café right across from the library’s main gate? We can grab a quick breakfast together before the fair gets crowded.

Let me know if that sounds good to you—I’m really looking forward to catching up!

Warm wishes,
Minh`,
        rubricVi: 'Đạt chuẩn B2 (7.5): Văn phong thân mật tự nhiên (dùng dạng rút gọn I’d, there’ll), giải quyết trọn vẹn 3 gạch đầu dòng, chia đoạn mạch lạc ~165 từ.'
      },
      task2: {
        essayType: 'Luận Quan điểm (Opinion Essay • ≥250 từ • 2/3 điểm)',
        title: 'Học tập kết hợp (Blended Learning) có nên trở thành chuẩn mới ở bậc Đại học?',
        promptEn: `Many universities are replacing a portion of traditional face-to-face lectures with recorded online lessons while keeping seminar discussions on campus (blended learning).

To what extent do you agree or disagree that blended learning is more effective than purely traditional classroom teaching for university students? Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Giới thiệu xu hướng Blended Learning ở đại học + Khẳng định đồng tình rằng mô hình kết hợp hiệu quả vượt trội hơn dạy học truyền thống thuần túy.',
          'Thân bài 1 — Lợi ích của bài giảng trực tuyến nền tảng: Sinh viên được tua lại đoạn kiến thức khó theo nhịp riêng, tiết kiệm thời gian di chuyển và giảm quá tải giảng đường.',
          'Thân bài 2 — Giá trị tối ưu hóa giờ lên lớp trực tiếp: Khi lý thuyết đã xem trước, giờ gặp giảng viên tập trung 100% vào thảo luận nhóm, giải bài tập tình huống và phản hồi chuyên sâu (đồng thời lưu ý cần hướng dẫn kỹ năng tự kỷ luật cho tân sinh viên).',
          'Kết bài: Khẳng định học kết hợp khai thác được điểm mạnh nhất của công nghệ lẫn tương tác thầy–trò.'
        ],
        phrases: [
          'In recent years, higher education has increasingly embraced...',
          'I strongly agree that combining online instruction with on-campus seminars...',
          'First and foremost, recorded lectures empower students to...',
          'Equally important, freeing classroom hours from one-way lecturing allows...',
          'In conclusion, blended learning captures the strengths of both worlds...'
        ],
        modelEn: `Over the past decade, digital platforms have reshaped how universities deliver knowledge. Rather than relying exclusively on crowded lecture halls, many institutions now combine recorded online modules with interactive on-campus seminars. I strongly agree that this blended approach is significantly more effective than purely traditional classroom teaching.

First and foremost, moving foundational theory online allows students to learn at their own pace. In a conventional ninety-minute lecture, professors must speak at a single speed, leaving slower note-takers confused while faster learners grow bored. With pre-recorded videos and digital quizzes, undergraduates can pause, replay complex formulas, and review explanations before exams. Moreover, reducing unnecessary commutes two days a week saves students both travel expenses and physical fatigue, enabling them to devote more energy to independent reading and part-time internships.

Equally important, blended learning dramatically elevates the quality of face-to-face time on campus. When students absorb basic definitions beforehand, in-person seminars are no longer wasted on one-way dictation. Instead, lecturers can dedicate classroom hours to case-study debates, laboratory problem-solving, and personalized feedback—activities that truly develop critical thinking. Although skeptics rightly note that first-year students may struggle with self-discipline at first, simple weekly online checkpoints and clear study calendars easily keep learners on track.

In conclusion, purely traditional lecturing struggles to accommodate diverse student needs in the modern era. By uniting the flexibility of digital resources with the depth of live academic mentorship, blended learning provides a far more engaging and effective university education.`,
        rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Lập luận cân đối, có thừa nhận phản biện nhẹ ở cuối Thân bài 2 ("Although skeptics rightly note..."), từ vựng học thuật vừa tầm, độ dài ~270 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about your study or reading space.',
          questions: [
            { q: 'Where do you usually prefer to study or read—at home, in a library, or in a café?', sample: 'I usually study best in a quiet corner of my home desk in the morning, though when I need deep focus for exam prep, I head to the public library because seeing others concentrate motivates me.' },
            { q: 'Do you like studying alone or in a small group?', sample: 'I prefer studying alone first to understand the core material, and then joining a two- or three-person study group to test each other and exchange perspectives.' },
            { q: 'What helps you stay focused when you have a tight deadline?', sample: 'I switch my phone to airplane mode and work in focused forty-five-minute blocks with brief stretching breaks in between.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about your hometown.',
          questions: [
            { q: 'What is your favorite public place in your hometown?', sample: 'My favorite spot is the tree-lined walking path around the central lake, where residents of all ages gather to jog and chat every evening.' },
            { q: 'How has your hometown changed over the last ten years?', sample: 'It has modernized rapidly with wider boulevards, new coffee shops, and cleaner public parks, although rush-hour traffic has also grown busier.' },
            { q: 'Would you recommend your hometown to foreign tourists?', sample: 'Definitely, especially for travelers who appreciate authentic local street food, friendly people, and peaceful historic neighborhoods.' }
          ]
        }
      ],
      part2: {
        situationEn: 'Your younger cousin wants to improve her spoken English from B1 to B2 within six months before starting university. Three study options are being considered:',
        options: [
          { label: 'Option A', text: 'Joining a small-group speaking class with a qualified local teacher' },
          { label: 'Option B', text: 'Practicing daily using a free smartphone language app' },
          { label: 'Option C', text: 'Watching English movies without subtitles every night' }
        ],
        frameworkVi: [
          'Chọn Option A (Lớp nói nhóm nhỏ với giáo viên có chuyên môn).',
          '2 ưu điểm của Option A: Được sửa trực tiếp lỗi phát âm/ngữ pháp theo chuẩn B2 và có bạn học tương tác phản xạ 2 chiều.',
          'Phản biện B & C: App miễn phí dễ chán và ít sửa lỗi phát triển ý dài; xem phim không phụ đề dễ gây nản với trình độ B1 và chỉ luyện nghe thụ động chứ chưa buộc phải nói.'
        ],
        modelSpeech: `Considering that my cousin aims to move from B1 to B2 in just six months before university, I believe Option A—joining a small-group speaking class with a qualified teacher—is the most reliable choice.

There are two clear reasons for this. First, moving up to B2 requires structured feedback on pronunciation, grammar accuracy, and idea development, which an experienced teacher can provide immediately. Second, practicing in a small group builds real conversational confidence and keeps her accountable to a fixed weekly schedule.

By comparison, while free smartphone apps are convenient for reviewing vocabulary on the bus, they cannot hold nuanced two-way discussions and learners easily lose discipline after a few weeks. Similarly, watching movies without subtitles is enjoyable for listening exposure, yet at the B1 level it can feel overwhelming and does not actively train speaking fluency.

Therefore, a small-group class gives her the fastest and most structured path to B2.`
      },
      part3: {
        centralTopic: 'Extracurricular clubs play a vital role in university life',
        nodes: {
          top: 'Builds teamwork & leadership',
          left: 'Expands social friendships',
          right: 'Relieves academic stress',
          ownIdea: '[Your own idea] → Strengthens future job CVs'
        },
        modelSpeech: `Participating in extracurricular clubs is far more than a pastime; it is an essential part of a well-rounded university education.

First, student clubs build practical teamwork and leadership skills. Organizing a charity fundraiser or debate competition teaches undergraduates how to budget, resolve disagreements, and lead meetings—abilities rarely mastered from textbooks alone. Second, clubs expand social networks beyond one’s own faculty, helping freshmen who moved away from home form supportive friendships quickly. Third, weekly sports, music, or photography sessions offer healthy relief from exam pressure, refreshing students’ minds for lectures.

Adding my own idea, active club involvement makes graduates stand out to employers. Recruiters value candidates who demonstrate initiative and real project experience alongside good academic grades.

In short, balancing coursework with meaningful club activities prepares students for both personal happiness and career success.`,
        followUps: [
          { q: 'Can joining too many clubs negatively affect a student’s academic results?', sample: 'Yes, if students overcommit without prioritizing deadlines. Choosing one or two clubs aligned with personal interests is far healthier than signing up for five.' },
          { q: 'Should universities make volunteering a mandatory requirement for graduation?', sample: 'Offering modest credit incentives works better than strict compulsion, so students volunteer with genuine enthusiasm rather than treating it as paperwork.' },
          { q: 'How do university clubs today differ from clubs twenty years ago?', sample: 'Modern clubs collaborate online across campuses and focus heavily on tech startups, mental health, and environmental sustainability alongside traditional arts and sports.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ B2-02: Sức khỏe Cộng đồng, Đi bộ Đô thị & Thói quen Dinh dưỡng
  // =========================================================================
  {
    id: 'b2-02',
    code: 'Đề B2-02',
    level: 'B2',
    targetBand: '6.0 – 7.5 (Bậc 4)',
    title: 'Sức khỏe Cộng đồng, Đi bộ Đô thị & Lối sống Cân bằng',
    themeVi: 'Sức khỏe & Đời sống Hằng ngày',
    syllabusNotesVi: [
      'Nghe hiểu B2: Nhận diện thông tin loại trừ (ngoại lệ y tế/lịch hẹn), nắm đề xuất cải thiện sức khỏe và hiểu lý do khoa học cơ bản.',
      'Đọc hiểu B2: Rèn kỹ năng tìm dẫn chứng số liệu sức khỏe, phân biệt ý chính và suy luận thực tế trên văn bản khoa học thường thức.',
      'Viết & Nói B2: Thư trang trọng góp ý dịch vụ thể thao + Bài luận Causes & Solutions chuẩn cấu trúc song song; Nói Part 3 về Bữa cơm gia đình.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
        recordings: [
          {
            id: 'b202-l1',
            title: 'Announcement 1 — Lịch khám sức khỏe định kỳ nhân viên',
            lines: [
              {
                speaker: 'Nurse',
                en: 'Good morning, staff members. Annual health screenings will take place in Conference Room C next Tuesday and Wednesday from 7:30 a.m. to 11:30 a.m. Please avoid eating breakfast or drinking sweet coffee for at least eight hours before your blood draw; plain water is completely fine. Eye exams do not require fasting.',
                vi: 'Chào buổi sáng các nhân viên. Đợt khám sức khỏe định kỳ diễn ra tại Phòng họp C vào thứ Ba và thứ Tư tuần tới từ 7:30 đến 11:30 sáng. Vui lòng không ăn sáng hay uống cà phê ngọt ít nhất 8 tiếng trước khi lấy máu; nước lọc hoàn toàn được phép. Khám mắt không cần nhịn ăn.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'What are employees allowed to consume right before their blood test?',
                options: ['Sweet iced coffee', 'A light fruit breakfast', 'Plain water', 'Orange juice'],
                answer: 2,
                explainVi: 'Thông báo dặn tránh ăn sáng và cà phê ngọt ít nhất 8 giờ, chỉ được uống "plain water" (nước lọc).'
              }
            ]
          },
          {
            id: 'b202-l2',
            title: 'Announcement 2 — Thay đổi lịch lớp Yoga buổi tối',
            lines: [
              {
                speaker: 'Receptionist',
                en: 'Members enrolled in the 6:30 p.m. beginner yoga class at Harmony Fitness should note a brief schedule shift this Thursday. Because Studio 1 is receiving new wooden flooring, Thursday’s session will move to the rooftop garden at 7:00 p.m. Mats are provided free of charge, so just bring a light towel.',
                vi: 'Hội viên lớp yoga cơ bản 18:30 tại Harmony Fitness lưu ý thay đổi nhỏ vào thứ Năm tuần này. Vì Phòng tập 1 đang lát sàn gỗ mới, buổi tập thứ Năm chuyển lên vườn sân thượng lúc 19:00. Thảm tập được phát miễn phí, bạn chỉ cần mang khăn nhỏ.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'Why has Thursday’s yoga class been moved to the rooftop garden?',
                options: [
                  'The instructor prefers teaching outdoors',
                  'Studio 1 is having new flooring installed',
                  'Too many new members signed up this week',
                  'The air conditioner in Studio 1 broke down'
                ],
                answer: 1,
                explainVi: '"Because Studio 1 is receiving new wooden flooring..."'
              }
            ]
          },
          {
            id: 'b202-l3',
            title: 'Announcement 3 — Chương trình hiến máu tình nguyện',
            lines: [
              {
                speaker: 'Coordinator',
                en: 'Our community blood drive returns to City Hall Plaza this Sunday morning. Healthy volunteers aged eighteen to sixty who weigh at least forty-five kilograms are warmly invited to participate. Remember to bring a valid national ID card and eat a nutritious, low-fat meal beforehand.',
                vi: 'Ngày hội hiến máu cộng đồng trở lại Quảng trường Tòa thị chính sáng Chủ nhật này. Tình nguyện viên khỏe mạnh từ 18 đến 60 tuổi nặng ít nhất 45 kg được chào đón tham gia. Nhớ mang theo căn cước công dân hợp lệ và ăn bữa nhẹ ít béo trước khi đến.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'What must volunteers bring to participate in the blood drive?',
                options: ['A doctor’s fitness letter', 'An official national ID card', 'A packed high-fat lunch', 'Previous blood test printouts'],
                answer: 1,
                explainVi: '"Remember to bring a valid national ID card..."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
        recordings: [
          {
            id: 'b202-l4',
            title: 'Conversation — Cải thiện chế độ ăn trưa và thói quen vận động nơi công sở',
            lines: [
              {
                speaker: 'Man',
                en: 'Linh, I’ve noticed I always feel terribly sleepy around two o’clock after lunch. I even drink a second cup of strong coffee, yet my afternoon focus barely improves.',
                vi: 'Linh ơi, mình để ý cứ tầm 2 giờ chiều sau bữa trưa là buồn ngủ rũ rượi. Dù uống thêm cốc cà phê đậm thứ hai mà độ tập trung buổi chiều cũng chẳng khá hơn.'
              },
              {
                speaker: 'Woman',
                en: 'That sounds familiar! What do you usually order for lunch? Heavy fried rice or sweet milk tea right after eating causes a rapid blood-sugar spike followed by a sharp energy crash.',
                vi: 'Nghe quen quá! Cậu hay gọi gì cho bữa trưa? Cơm chiên nhiều dầu hay trà sữa ngọt ngay sau ăn làm đường huyết tăng vọt rồi tụt năng lượng đột ngột đấy.'
              },
              {
                speaker: 'Man',
                en: 'Guilty as charged—I usually grab quick fried noodles at my desk while answering emails. And drinking coffee at three p.m. probably ruins my sleep at night too.',
                vi: 'Trúng phóc rồi—mình hay ăn vội mì xào ngay tại bàn vừa ăn vừa trả lời email. Chắc uống cà phê lúc 3 giờ chiều còn làm tối khó ngủ nữa.'
              },
              {
                speaker: 'Woman',
                en: 'Try switching to balanced portions with grilled protein and vegetables, and step away from your screen for a brisk ten-minute walk around the park after lunch. A couple of us walk at 12:40 every weekday—come join us tomorrow!',
                vi: 'Thử chuyển sang suất ăn cân bằng có đạm nướng và rau xanh, rồi rời màn hình đi bộ nhanh 10 phút quanh công viên sau bữa trưa xem. Mấy anh chị em mình đi bộ lúc 12:40 mỗi ngày trong tuần—mai đi cùng tụi mình nhé!'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'What problem is the man experiencing at work?',
                options: [
                  'Skipping lunch because of tight deadlines',
                  'Feeling severe drowsiness during early afternoon hours',
                  'Headaches caused by loud office air conditioning',
                  'Allergies triggered by the office cafeteria food'
                ],
                answer: 1,
                explainVi: 'Bạn nam chia sẻ luôn buồn ngủ rũ rượi khoảng 2 giờ chiều sau ăn trưa.'
              },
              {
                qNum: 5,
                stem: 'According to Linh, what causes the afternoon energy crash?',
                options: [
                  'Drinking too much cold water at noon',
                  'Eating heavy fried dishes and sugary drinks that spike blood sugar',
                  'Walking outside in direct sunlight',
                  'Working standing up instead of sitting'
                ],
                answer: 1,
                explainVi: 'Linh giải thích đồ ăn nhiều dầu mỡ/đồ uống ngọt gây tăng đường huyết nhanh rồi tụt năng lượng đột ngột.'
              },
              {
                qNum: 6,
                stem: 'What mistake does the man admit about his afternoon coffee habit?',
                options: [
                  'It costs too much every week',
                  'Drinking it at 3 p.m. likely disrupts his nighttime sleep',
                  'He spills it on his office keyboard',
                  'He forgets to add milk to it'
                ],
                answer: 1,
                explainVi: '"drinking coffee at three p.m. probably ruins my sleep at night too."'
              },
              {
                qNum: 7,
                stem: 'What does Linh invite the man to do tomorrow at 12:40?',
                options: [
                  'Cook lunch together in the office pantry',
                  'Join colleagues for a short brisk walk in the nearby park',
                  'Attend a seminar on caffeine reduction',
                  'Sign up for a five-kilometer weekend marathon'
                ],
                answer: 1,
                explainVi: '"A couple of us walk at 12:40 every weekday—come join us tomorrow!"'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng sức khỏe (Câu 8–12)',
        recordings: [
          {
            id: 'b202-l5',
            title: 'Talk — Quy tắc 7–8 Giờ Ngủ & Tầm quan trọng của Sự Đều đặn',
            lines: [
              {
                speaker: 'Doctor',
                en: 'Many busy professionals treat sleep like a bank account: they sleep only five hours on weeknights and hope to repay their "sleep debt" by sleeping eleven hours on Sunday morning. Unfortunately, human biology does not work like a simple savings ledger.',
                vi: 'Nhiều người bận rộn coi giấc ngủ như tài khoản ngân hàng: ngày thường chỉ ngủ 5 tiếng rồi hy vọng trả "nợ ngủ" bằng cách ngủ 11 tiếng sáng Chủ nhật. Đáng tiếc là sinh học con người không vận hành như sổ tiết kiệm đơn giản.'
              },
              {
                speaker: 'Doctor',
                en: 'While sleeping in on weekends relieves temporary fatigue, shifting your wake-up time by three or four hours creates "social jet lag"—leaving your internal body clock disoriented on Monday morning as if you had flown across three time zones.',
                vi: 'Dù ngủ nướng cuối tuần giúp đỡ mệt tức thời, việc lệch giờ thức dậy 3–4 tiếng tạo ra hiện tượng "lệch múi giờ xã hội"—khiến đồng hồ sinh học rối loạn vào sáng thứ Hai hệt như bạn vừa bay qua 3 múi giờ.'
              },
              {
                speaker: 'Doctor',
                en: 'Recent clinical studies show that wake-time consistency predicts cardiovascular health even more strongly than total weekend sleep hours. Keeping your wake-up time within a forty-five-minute window all week, combined with a cool, dark bedroom, delivers far deeper restorative sleep.',
                vi: 'Nghiên cứu lâm sàng gần đây chỉ ra tính đều đặn của giờ thức dậy dự báo sức khỏe tim mạch mạnh hơn cả tổng số giờ ngủ bù cuối tuần. Giữ giờ thức dậy chênh lệch không quá 45 phút suốt cả tuần, kết hợp phòng ngủ mát và tối, mang lại giấc ngủ phục hồi sâu hơn nhiều.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What common habit does the speaker criticize at the beginning?',
                options: [
                  'Taking short fifteen-minute naps after lunch',
                  'Cutting weekday sleep short and trying to catch up heavily on weekends',
                  'Waking up early to exercise before breakfast',
                  'Sleeping in cool, dark rooms during summer'
                ],
                answer: 1,
                explainVi: 'Bác sĩ chỉ ra sai lầm coi giấc ngủ như tài khoản ngân hàng: ngủ thiếu 5 tiếng ngày thường rồi ngủ bù 11 tiếng Chủ nhật.'
              },
              {
                qNum: 9,
                stem: 'What is "social jet lag" as explained in the talk?',
                options: [
                  'Exhaustion caused by frequent international business flights',
                  'Clock disruption from waking up several hours later on weekends than on weekdays',
                  'Anxiety from attending too many social dinners at night',
                  'Insomnia triggered by loud city traffic'
                ],
                answer: 1,
                explainVi: 'Lệch giờ thức dậy 3–4 tiếng cuối tuần làm đồng hồ sinh học rối loạn sáng thứ Hai giống như lệch múi giờ khi bay xa.'
              },
              {
                qNum: 10,
                stem: 'According to recent clinical studies, what strongly predicts cardiovascular health?',
                options: [
                  'Sleeping eleven hours every Sunday',
                  'Waking up at a consistent time throughout the week',
                  'Drinking herbal tea right after waking up',
                  'Avoiding all daytime sunlight'
                ],
                answer: 1,
                explainVi: '"wake-time consistency predicts cardiovascular health even more strongly than total weekend sleep hours."'
              },
              {
                qNum: 11,
                stem: 'How much variation in wake-up time does the speaker consider acceptable across the week?',
                options: ['No more than 10 minutes', 'Within 45 minutes', 'Up to three hours', 'Exactly four hours'],
                answer: 1,
                explainVi: '"Keeping your wake-up time within a forty-five-minute window all week..."'
              },
              {
                qNum: 12,
                stem: 'Which bedroom condition is recommended for deeper sleep?',
                options: ['Warm and brightly lit', 'Cool and dark', 'Equipped with a television', 'Completely silent with bright nightlights'],
                answer: 1,
                explainVi: '"combined with a cool, dark bedroom, delivers far deeper restorative sleep."'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'The Quiet Power of Daily Walking in Modern Cities',
      topicVi: 'Y học Dự phòng & Thiết kế Đô thị Lành mạnh',
      wordCount: 455,
      passageHtml: `
        <p><span class="para-tag">[1]</span> When health magazines feature fitness advice, they often showcase expensive boutique gyms, intense marathon training, or high-tech smartwatches. <mark class="ev-mark" data-ev="b202r1">Yet public health researchers increasingly emphasize that one of the most powerful preventive medicines costs nothing at all: regular brisk walking woven naturally into daily commutes and neighborhood errands.</mark></p>

        <p><span class="para-tag">[2]</span> For decades, fitness marketing popularized the round target of 10,000 steps per day—a slogan originally created by a Japanese pedometer company in 1965 rather than a medical board. <mark class="ev-mark" data-ev="b202r2">Large-scale epidemiological studies published in recent years clarify that substantial cardiovascular and longevity benefits begin much earlier, around 7,000 to 8,000 daily steps, with brisk pace adding extra protection for blood vessels and metabolic regulation.</mark></p>

        <p><span class="para-tag">[3]</span> Equally remarkable are the cognitive dividends of walking outdoors. <mark class="ev-mark" data-ev="b202r3">In a classic Stanford University experiment, participants who walked for twenty minutes along tree-lined campus paths generated sixty percent more creative ideas on divergent-thinking tests than peers who remained seated indoors.</mark> Walking gently elevates cerebral blood flow while letting the mind wander freely without demanding intense conscious effort—which explains why countless writers and scientists historically relied on daily strolls to untangle stubborn problems.</p>

        <p><span class="para-tag">[4]</span> Despite <mark class="ev-mark" data-ev="b202r4">its</mark> proven advantages, walking rates have plummeted in many sprawling metropolises. <mark class="ev-mark" data-ev="b202r5">Urban planners point out that citizens rarely avoid walking out of pure laziness; rather, cracked pavements occupied by parked motorbikes, missing shade trees, and dangerous multi-lane crossings actively discourage pedestrians.</mark> <mark class="ev-mark" data-ev="b202r6">Where cities widen sidewalks, plant dense street canopies, and link bus stations directly to residential blocks, daily walking rises rapidly among children, office workers, and older adults alike—even without gym subsidies or advertising campaigns.</mark></p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b202r7">Furthermore, walkable streets generate measurable economic vitality for local commerce.</mark> <mark class="ev-mark" data-ev="b202r8">Retail surveys in Singapore and Melbourne confirm that shoppers arriving on foot stop at neighborhood bakeries, pharmacies, and bookstores more frequently than motorists speeding past in enclosed cars.</mark> <mark class="ev-mark" data-ev="b202r9">Building safe, shaded footpaths is therefore far from a decorative <mark class="ev-mark" data-ev="b202r10">luxury</mark>: it is an accessible investment in public health, mental clarity, and thriving street life.</mark></p>
      `,
      questions: [
        {
          id: 'b202r1', qNum: 1, type: 'Main Idea',
          stem: 'What is the main argument of the passage?',
          options: [
            'Smartwatches are unreliable tools for counting daily steps',
            'Everyday walking brings broad physical, mental, and economic benefits when cities support pedestrians',
            'Running marathons is dangerous for office workers over forty',
            'Boutique gyms should replace neighborhood parks in dense cities'
          ],
          answer: 1, evidenceId: 'b202r1',
          explainVi: 'Toàn bài chứng minh lợi ích lớn của đi bộ hằng ngày về sức khỏe, sáng tạo và thương mại khi đô thị đầu tư hạ tầng vỉa hè thân thiện.'
        },
        {
          id: 'b202r2', qNum: 2, type: 'Detail',
          stem: 'What do recent epidemiological studies reveal about daily step counts?',
          options: [
            'People gain zero health benefits unless they walk 15,000 steps',
            'Major health gains already appear around 7,000 to 8,000 steps, especially at a brisk pace',
            'The 10,000-step rule was established by European heart surgeons in 1965',
            'Walking speed has no influence on cardiovascular protection'
          ],
          answer: 1, evidenceId: 'b202r2',
          explainVi: 'Con số 10.000 bước vốn là khẩu hiệu quảng cáo năm 1965; nghiên cứu dịch tễ chỉ ra lợi ích rõ rệt đã đạt được ở mức 7.000–8.000 bước/ngày.'
        },
        {
          id: 'b202r3', qNum: 3, type: 'Detail',
          stem: 'In the Stanford experiment (paragraph 3), how did outdoor walkers perform compared to seated peers?',
          options: [
            'They solved arithmetic problems twice as fast',
            'They produced sixty percent more creative ideas',
            'They memorized longer lists of historical dates',
            'They felt more fatigued immediately afterward'
          ],
          answer: 1, evidenceId: 'b202r3',
          explainVi: 'Người đi bộ 20 phút dưới tán cây tạo ra nhiều hơn 60% ý tưởng sáng tạo so với nhóm ngồi trong phòng.'
        },
        {
          id: 'b202r4', qNum: 4, type: 'Reference',
          stem: 'The word "its" in paragraph 4 refers to ______.',
          options: ['brain blood flow’s', 'walking’s', 'laziness’s', 'a metropolis’s'],
          answer: 1, evidenceId: 'b202r4',
          explainVi: '"Despite its proven advantages, walking rates have plummeted..." — "its" quy chiếu về việc đi bộ (walking).'
        },
        {
          id: 'b202r5', qNum: 5, type: 'Detail',
          stem: 'According to urban planners in paragraph 4, why do many city residents walk less?',
          options: [
            'They prefer buying expensive gym memberships',
            'Poor sidewalks, lack of shade, and unsafe crossings deter walking',
            'Doctors warn against walking outdoors during mild weather',
            'Public buses are banned from residential streets'
          ],
          answer: 1, evidenceId: 'b202r5',
          explainVi: 'Nguyên nhân không phải do lười biếng mà do vỉa hè nứt vỡ bị xe máy chiếm chỗ, thiếu bóng mát và nút giao nguy hiểm.'
        },
        {
          id: 'b202r6', qNum: 6, type: 'Inference',
          stem: 'What can be inferred from paragraph 4 about increasing walking rates in cities?',
          options: [
            'Improving physical street design is more effective than posters or gym discounts',
            'Only young office workers benefit from shaded footpaths',
            'Advertising campaigns double walking rates even on broken pavements',
            'Older adults rarely use upgraded sidewalks'
          ],
          answer: 0, evidenceId: 'b202r6',
          explainVi: 'Khi cải tạo vỉa hè, trồng cây bóng mát và nối thẳng trạm xe buýt, mọi lứa tuổi đi bộ nhiều hẳn lên "even without gym subsidies or advertising campaigns".'
        },
        {
          id: 'b202r7', qNum: 7, type: 'Purpose',
          stem: 'Why does the author introduce retail surveys in Singapore and Melbourne in paragraph 5?',
          options: [
            'To show that cars are completely banned in both countries',
            'To demonstrate that pedestrian-friendly streets also boost local small shops',
            'To complain about high bakery prices in downtown areas',
            'To argue that online shopping hurts street canopies'
          ],
          answer: 1, evidenceId: 'b202r8',
          explainVi: 'Dẫn chứng khảo sát bán lẻ chứng minh phố đi bộ tốt giúp tăng sức mua cho tiệm bánh, nhà thuốc, hiệu sách địa phương.'
        },
        {
          id: 'b202r8', qNum: 8, type: 'EXCEPT',
          stem: 'According to the passage, walkable neighborhoods are linked to all of the following EXCEPT ______.',
          options: [
            'better cardiovascular and metabolic health',
            'stronger creative problem-solving',
            'higher foot traffic for neighborhood businesses',
            'guaranteed elimination of all urban traffic accidents'
          ],
          answer: 3, evidenceId: 'b202r8',
          explainVi: 'Bài đọc nhắc sức khỏe tim mạch, sáng tạo và sức sống cửa hàng địa phương; không tuyên bố xóa bỏ hoàn toàn mọi tai nạn giao thông.'
        },
        {
          id: 'b202r9', qNum: 9, type: 'Detail',
          stem: 'How does the author describe safe, shaded footpaths in the final sentence?',
          options: [
            'An optional decorative project for wealthy suburbs',
            'A practical investment supporting health, thinking, and local street vitality',
            'A temporary measure until self-driving cars arrive',
            'A burden on municipal hospital budgets'
          ],
          answer: 1, evidenceId: 'b202r9',
          explainVi: 'Câu kết khẳng định vỉa hè an toàn rợp bóng cây là khoản đầu tư thiết thực cho y tế công cộng, sự minh mẫn và sức sống đường phố.'
        },
        {
          id: 'b202r10', qNum: 10, type: 'Vocab',
          stem: 'The word "luxury" in paragraph 5 is closest in meaning to ______.',
          options: ['non-essential extravagance', 'urgent medical need', 'public transportation', 'scientific discovery'],
          answer: 0, evidenceId: 'b202r10',
          explainVi: '"far from a decorative luxury" = không phải thứ xa xỉ trang trí không thiết yếu ("non-essential extravagance").'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư trang trọng (Formal Email • ≥120 từ • 1/3 điểm)',
        title: 'Góp ý cải thiện vệ sinh và trang thiết bị tại Trung tâm Thể thao',
        promptEn: `You have been a regular member of Greenlife Sports Center for over a year. Recently, you noticed that three treadmills have remained out of order for two weeks and the locker-room ventilation has been poor during evening peak hours.

Write a formal email to the Center Manager, Mr. David Le. In your email, you should:
• mention what you appreciate about the sports center;
• explain the two maintenance problems clearly;
• suggest practical ways to resolve them promptly.`,
        outlineVi: [
          'Mở thư: Chào Mr. Le, nêu tư cách hội viên hơn 1 năm và khen ngợi đội ngũ huấn luyện viên/không gian hồ bơi.',
          'Thân thư 1: Mô tả cụ thể 2 vấn đề (3 máy chạy bộ hỏng suốt 2 tuần gây chờ lâu + hệ thống thông gió phòng thay đồ kém vào giờ cao điểm buổi tối).',
          'Thân thư 2: Đề xuất sửa nhanh hoặc đặt lịch bảo trì định kỳ, thông báo tiến độ sửa chữa và vệ sinh quạt thông gió phòng thay đồ.',
          'Kết thư: Cảm ơn sự quan tâm + Yours sincerely.'
        ],
        phrases: [
          'I am writing as a long-standing member of Greenlife Sports Center to...',
          'First, I truly appreciate the friendly staff and clean swimming facilities.',
          'However, two recent maintenance issues have affected evening workouts.',
          'To keep members satisfied, I would kindly suggest...',
          'Thank you for your prompt attention to these matters.'
        ],
        modelEn: `Dear Mr. Le,

I am writing as a loyal member of Greenlife Sports Center for the past fourteen months to share some constructive feedback regarding our facilities. First of all, I truly appreciate your helpful trainers and the spotless condition of the swimming pool, which make exercising here a pleasure.

Recently, however, two maintenance problems have affected many evening visitors. Firstly, three of the six cardio treadmills have displayed "Out of Order" signs for nearly two weeks, leading to long queues between 6:00 p.m. and 8:00 p.m. Secondly, the ventilation system in the men’s locker room has felt noticeably stuffy during peak hours, creating an unpleasant odor after intense workouts.

To resolve these issues smoothly, could your technical team prioritize repairing the broken treadmills this week and post an estimated repair date on the noticeboard? Checking and cleaning the locker-room exhaust fans before the evening rush would also greatly improve air quality.

Thank you very much for your time and attention. I look forward to seeing these improvements soon.

Yours sincerely,
Tuan Pham`,
        rubricVi: 'Đạt chuẩn B2 (7.5): Giọng văn lịch sự, có mở đầu khen trước khi góp ý (chiến thuật vàng trong thư phàn nàn VSTEP), giải quyết trọn vẹn 3 yêu cầu, ~175 từ.'
      },
      task2: {
        essayType: 'Nguyên nhân & Giải pháp (Causes & Solutions • ≥250 từ • 2/3 điểm)',
        title: 'Vì sao giới trẻ ngày càng phụ thuộc vào đồ ăn nhanh và giải pháp khắc phục?',
        promptEn: `In many cities today, teenagers and young adults rely heavily on fast food and sugary delivery drinks instead of home-cooked meals.

What are the main causes of this trend, and what practical measures can be taken to encourage healthier eating habits? Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Nêu thực trạng tiêu thụ đồ ăn nhanh & trà sữa giao tận nơi tăng mạnh ở giới trẻ + Dẫn dắt 2 nguyên nhân và 2 giải pháp đồng bộ.',
          'Thân bài 1 (2 Nguyên nhân): (1) Nhịp học tập/làm việc gấp gáp kết hợp ứng dụng giao đồ ăn khuyến mãi 24/7 làm thực phẩm chế biến sẵn tiện và rẻ trước mắt; (2) Quảng cáo mạng xã hội bắt mắt và thiếu kỹ năng nấu ăn cơ bản ở học sinh.',
          'Thân bài 2 (2 Giải pháp đối xứng): (1) Nhà trường và gia đình dạy kỹ năng chuẩn bị bữa ăn đơn giản trong 15 phút và cải thiện chất lượng căng tin; (2) Chính quyền yêu cầu ghi rõ nhãn đường/calo trên thực đơn ứng dụng và đánh thuế nhẹ đồ uống quá nhiều đường để trợ giá trái cây/rau sạch.',
          'Kết bài: Khẳng định cần kết hợp giáo dục thói quen từ sớm với quy định minh bạch dinh dưỡng.'
        ],
        phrases: [
          'In contemporary cities, convenience meals and sugary beverages have increasingly replaced...',
          'Two primary factors explain this widespread dietary shift.',
          'Compounding this busy schedule is aggressive digital marketing...',
          'Encouraging healthier habits requires practical steps from both schools and authorities.',
          'In conclusion, tackling youth reliance on fast food demands...'
        ],
        modelEn: `Across rapidly modernizing cities, home-cooked family meals are steadily giving way to fast food and sweetened delivery drinks, particularly among teenagers and young adults. Examining the root causes of this dietary shift is vital to designing workable solutions.

Two primary factors explain why young people rely so heavily on processed convenience food. First, hectic academic schedules and long working hours leave minimal time for grocery shopping and cooking. Smartphone delivery apps amplify this temptation by offering constant discount vouchers that deliver fried chicken or milk tea to one’s doorstep within twenty minutes. Second, aggressive social-media advertising makes high-sugar snacks look trendy and social, while many schools no longer teach basic nutrition or simple cooking skills, leaving young graduates unsure how to prepare quick, affordable meals at home.

Reversing this unhealthy trend demands practical action from both educational institutions and public authorities. At the school and family level, practical workshops teaching students how to cook nutritious fifteen-minute meals can remove the fear of the kitchen, while university cafeterias should offer reasonably priced salad bowls, fruit, and grilled dishes alongside conventional options. At the policy level, governments should require food-delivery platforms and restaurant chains to display clear calorie and sugar warnings beside every item, helping young consumers make informed choices rather than relying on attractive promotional photos.

In conclusion, tight schedules, instant delivery apps, and persuasive marketing drive youth dependence on fast food. By combining practical cooking education with transparent nutrition labeling, society can make healthy eating convenient and appealing once again.`,
        rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Cấu trúc Nguyên nhân – Giải pháp cân xứng rõ ràng, từ vựng dinh dưỡng & chính sách chuẩn xác, ~265 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about your daily routine.',
          questions: [
            { q: 'Are you more productive in the morning or late at night?', sample: 'I am definitely a morning person. My mind feels clearest between seven and eleven a.m., so I always tackle difficult reading or writing tasks early in the day.' },
            { q: 'What is one healthy habit you try to maintain every weekday?', sample: 'I make sure to drink plenty of plain water and walk briskly for twenty minutes after dinner rather than sitting right in front of the television.' },
            { q: 'How do you usually unwind after a stressful workday?', sample: 'Cooking a simple warm dinner while listening to soft acoustic music helps me switch off from work responsibilities peacefully.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about food and cooking.',
          questions: [
            { q: 'How often do you cook at home during the week?', sample: 'I cook about four or five evenings a week because home-cooked dishes are fresher, less oily, and much more economical than eating out daily.' },
            { q: 'What traditional Vietnamese dish would you introduce to a foreign visitor?', sample: 'I would recommend bun cha because it balances grilled pork, fresh green herbs, and light sweet-and-sour dipping sauce harmoniously.' },
            { q: 'Do you think young people today know how to cook as well as their parents did?', sample: 'Generally not yet, because busy study schedules and delivery apps make ordering food effortless, though many young adults are rediscovering cooking through short recipe videos.' }
          ]
        }
      ],
      part2: {
        situationEn: 'Your friend has been working overtime all month and feels mentally exhausted. She asks your advice on choosing a relaxing weekend activity to recharge:',
        options: [
          { label: 'Option A', text: 'Spending a quiet morning cycling and having tea in a botanical park' },
          { label: 'Option B', text: 'Going on a full-day shopping spree at a busy downtown mall' },
          { label: 'Option C', text: 'Staying in bed all weekend binge-watching television series' }
        ],
        frameworkVi: [
          'Chọn Option A (Đạp xe nhẹ và uống trà thư giãn tại công viên thực vật).',
          '2 lý do: Ánh nắng sớm & vận động nhẹ kích thích endorphin giải tỏa căng thẳng thần kinh; không gian xanh yên tĩnh tách biệt hoàn toàn khỏi màn hình.',
          'Phản biện B & C: Trung tâm thương mại ồn ào, đông đúc và tốn tiền dễ mệt chân hơn; nằm lì xem phim suốt 2 ngày khiến cơ thể uể oải, mỏi mắt và lệch giấc ngủ.'
        ],
        modelSpeech: `When someone is mentally drained after a month of overtime, true recovery requires fresh air and gentle movement rather than more noise or screen glare. For that reason, I strongly recommend Option A: cycling gently and enjoying tea in a quiet botanical park.

First, light outdoor exercise under morning sunlight naturally lowers stress hormones and lifts mood far better than staying indoors. Second, tranquil greenery gives an overworked mind space to breathe and reset without spending much money.

By contrast, spending a whole day shopping at a crowded downtown mall involves loud music, long queues, and impulsive spending, which often leaves people even more exhausted by Sunday evening. Similarly, staying in bed binge-watching shows all weekend might feel tempting on Saturday morning, yet excessive screen time causes eye strain, sluggishness, and disrupted Sunday-night sleep.

All things considered, a peaceful park outing offers the healthiest and most refreshing weekend recharge.`
      },
      part3: {
        centralTopic: 'Regular family meals strengthen both health and relationships',
        nodes: {
          top: 'Encourages nutritious home cooking',
          left: 'Builds open daily communication',
          right: 'Teaches good habits to children',
          ownIdea: '[Your own idea] → Saves household money'
        },
        modelSpeech: `Despite busy modern schedules, gathering around the table for regular family meals remains one of the most valuable daily rituals for both physical health and emotional warmth.

First, home-cooked family dinners are naturally more nutritious than rushed restaurant takeout because parents control oil, sugar, and fresh vegetable portions. Second, sharing a screen-free meal gives family members a dedicated time to talk openly about school, work challenges, and personal joys, preventing emotional distance. Third, children who eat alongside parents and grandparents pick up polite table manners and balanced food preferences by example.

Adding my own point, cooking shared family meals saves significant household expenses compared to ordering separate individual meals online every evening.

To conclude, protecting even four or five family dinners each week nurtures healthier bodies, closer relationships, and smarter household budgets.`,
        followUps: [
          { q: 'Why do many modern urban families eat together less frequently than in the past?', sample: 'Longer commutes, evening extra classes for children, and irregular work shifts make it harder for everyone to arrive home at the same hour.' },
          { q: 'Should smartphones be banned from the dining table during family meals?', sample: 'Yes, setting a friendly rule that everyone keeps phones in another room for thirty minutes encourages genuine eye contact and warmer conversation.' },
          { q: 'How can busy working parents still prepare healthy meals without spending two hours in the kitchen?', sample: 'Planning menus on Sunday, washing vegetables in advance, and sharing simple cooking chores with teenagers cuts weekday cooking down to twenty-five minutes.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ B2-03: Năng lượng Sạch, Xe Điện Đô thị & Phân loại Rác Tại nguồn
  // =========================================================================
  {
    id: 'b2-03',
    code: 'Đề B2-03',
    level: 'B2',
    targetBand: '6.5 – 8.0 (Bậc 4)',
    title: 'Năng lượng Mặt trời Dân dụng, Xe Điện & Giao thông Xanh',
    themeVi: 'Môi trường & Đô thị Bền vững',
    syllabusNotesVi: [
      'Nghe hiểu B2+: Nắm chính sách ưu đãi môi trường, đối chiếu ưu/nhược điểm trong hội thoại dự án cộng đồng và nhận diện kết luận bài giảng.',
      'Đọc hiểu B2+: Làm quen dạng câu hỏi chèn câu [A][B][C][D] và phân tích nguyên nhân – hệ quả trên văn bản năng lượng tái tạo.',
      'Viết & Nói B2+: Thư kiến nghị gửi nhà trường + Luận Advantages/Disadvantages cân bằng; Nói Part 3 về Phân loại rác tại nguồn.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
        recordings: [
          {
            id: 'b203-l1',
            title: 'Announcement 1 — Thu gom rác điện tử tại khu dân cư',
            lines: [
              {
                speaker: 'Announcer',
                en: 'Residents of Greenview District are reminded that our quarterly e-waste collection van will park outside the Community Center this Saturday from 8:00 a.m. to 1:00 p.m. You may drop off old batteries, broken keyboards, and expired lightbulbs free of charge. Large household refrigerators, however, must be scheduled separately for curbside pickup.',
                vi: 'Cư dân Quận Greenview lưu ý xe thu gom rác thải điện tử định kỳ hằng quý sẽ đỗ trước Trung tâm Cộng đồng thứ Bảy này từ 8:00 đến 13:00. Bạn có thể mang pin cũ, bàn phím hỏng và bóng đèn hết hạn hoàn toàn miễn phí. Tuy nhiên, tủ lạnh gia đình cỡ lớn phải đặt lịch thu gom riêng tại nhà.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'Which item will NOT be accepted at the Saturday collection van?',
                options: ['Used household batteries', 'Broken computer keyboards', 'Large old refrigerators', 'Expired lightbulbs'],
                answer: 2,
                explainVi: 'Tủ lạnh cỡ lớn ("Large household refrigerators") phải đặt lịch thu gom riêng, không nhận tại xe lưu động.'
              }
            ]
          },
          {
            id: 'b203-l2',
            title: 'Announcement 2 — Tuyến xe buýt điện mới đi sân bay',
            lines: [
              {
                speaker: 'Announcer',
                en: 'Starting Monday, Electric Express Bus E09 will connect Downtown Square directly with Terminal 2 every twenty minutes. Passengers paying with the city transit card receive a twenty-percent discount off the standard forty-thousand-dong fare, while students under twenty-two ride for half price.',
                vi: 'Từ thứ Hai, tuyến Xe buýt Điện Nhanh E09 sẽ kết nối trực tiếp Quảng trường Trung tâm với Nhà ga T2 mỗi 20 phút. Hành khách thanh toán bằng thẻ giao thông thành phố được giảm 20% so với giá vé chuẩn 40.000 đồng, trong khi sinh viên dưới 22 tuổi chỉ phải trả nửa giá.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'How much does a twenty-year-old university student pay to ride Bus E09?',
                options: ['16,000 VND', '20,000 VND', '32,000 VND', '40,000 VND'],
                answer: 1,
                explainVi: 'Giá chuẩn 40.000 VND; sinh viên dưới 22 tuổi đi với nửa giá ("ride for half price") = 20.000 VND.'
              }
            ]
          },
          {
            id: 'b203-l3',
            title: 'Announcement 3 — Cuộc thi Thiết kế Góc Xanh Văn phòng',
            lines: [
              {
                speaker: 'Coordinator',
                en: 'Teams wishing to enter this month’s Eco-Office Challenge must register online before Friday noon. Judges will evaluate electricity savings and paper reduction over thirty days, and the winning department will receive a solar-powered coffee bar plus a donation made in their name to a coastal mangrove nursery.',
                vi: 'Các nhóm muốn tham gia Thử thách Văn phòng Xanh tháng này phải đăng ký trực tuyến trước trưa thứ Sáu. Ban giám khảo đánh giá mức tiết kiệm điện và giảm giấy in trong 30 ngày; phòng ban chiến thắng nhận quầy cà phê chạy điện mặt trời cùng khoản quyên góp mang tên nhóm cho vườn ươm rừng ngập mặn ven biển.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'What criteria will judges use to pick the winning department?',
                options: [
                  'Number of potted plants bought for desks',
                  'Reductions in power consumption and printed paper over a month',
                  'Hours spent cleaning nearby public streets',
                  'Total number of employees cycling to work'
                ],
                answer: 1,
                explainVi: '"Judges will evaluate electricity savings and paper reduction over thirty days."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
        recordings: [
          {
            id: 'b203-l4',
            title: 'Conversation — Đánh giá hệ thống Xe đạp Công cộng quanh khu Đô thị',
            lines: [
              {
                speaker: 'Woman',
                en: 'Have you tried the new city bike-sharing stations along Riverside Boulevard yet? I rode one from the metro exit to my office this morning in under seven minutes.',
                vi: 'Anh đã thử các trạm xe đạp công cộng mới dọc Đại lộ Bờ sông chưa? Sáng nay em đạp từ cửa ga metro tới văn phòng chưa đầy 7 phút.'
              },
              {
                speaker: 'Man',
                en: 'I downloaded the app last week and loved the smooth e-assist bikes. My only frustration was returning the bike near Central Market—all twelve docking slots were full, so I had to pedal two blocks farther to find an empty space.',
                vi: 'Anh tải ứng dụng tuần trước và rất thích mấy chiếc xe trợ lực điện êm ru. Điểm bực duy nhất là lúc trả xe gần Chợ Trung tâm—cả 12 chốt khóa đều kín chỗ nên anh phải đạp thêm 2 dãy phố mới tìm được ô trống.'
              },
              {
                speaker: 'Woman',
                en: 'That happened to my coworker too during the morning rush! Apparently, hundreds of commuters ride downhill into the business district before nine, leaving downtown racks packed while suburban docks sit completely empty.',
                vi: 'Đồng nghiệp em cũng gặp y hệt vào giờ cao điểm sáng! Hình như hàng trăm người cùng đạp hướng vào khu thương mại trước 9 giờ nên giá để xe trung tâm chật cứng còn trạm ngoại ô trống trơn.'
              },
              {
                speaker: 'Man',
                en: 'The operator just announced a clever fix: riders who return a bike from a crowded downtown hub back to an under-supplied station earn five free ride credits. That should rebalance the fleet pretty quickly.',
                vi: 'Đơn vị vận hành vừa công bố giải pháp rất thông minh: người dùng lấy xe từ trạm trung tâm đông đúc trả về trạm thiếu xe sẽ được tặng 5 lượt đi miễn phí. Cách đó chắc sẽ cân bằng lại đội xe rất nhanh.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'What problem did the man encounter when using the bike-sharing service?',
                options: [
                  'The mobile app failed to unlock the bicycle',
                  'No empty parking slots were available at his destination station',
                  'The electric battery ran out halfway to Central Market',
                  'The rental fee was higher than a taxi ride'
                ],
                answer: 1,
                explainVi: 'Cả 12 chốt khóa gần Chợ Trung tâm đều đầy ("all twelve docking slots were full").'
              },
              {
                qNum: 5,
                stem: 'Why do downtown bike racks overflow before 9:00 a.m.?',
                options: [
                  'Tourists rent bicycles only in suburban neighborhoods',
                  'Maintenance trucks unload broken bikes near Central Market',
                  'Most morning commuters travel in one direction toward the business district',
                  'The city removed half the parking slots for road repairs'
                ],
                answer: 2,
                explainVi: 'Hàng trăm người đi làm cùng di chuyển một chiều vào khu thương mại buổi sáng.'
              },
              {
                qNum: 6,
                stem: 'How is the operator encouraging users to rebalance bicycles?',
                options: [
                  'Charging fines for parking in downtown areas',
                  'Rewarding free ride credits to users who return bikes to low-supply stations',
                  'Closing suburban docks until noon',
                  'Doubling prices during weekday rush hours'
                ],
                answer: 1,
                explainVi: 'Tặng 5 lượt đi miễn phí ("earn five free ride credits") khi đưa xe từ trạm đông về trạm thiếu xe.'
              },
              {
                qNum: 7,
                stem: 'What is the man’s attitude toward the new incentive plan?',
                options: ['Optimistic that it will work', 'Skeptical that riders will care', 'Angry about extra app notifications', 'Indifferent because he bought his own bike'],
                answer: 0,
                explainVi: 'Anh gọi đó là "a clever fix" và tin rằng "That should rebalance the fleet pretty quickly" — thái độ lạc quan.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng môi trường (Câu 8–12)',
        recordings: [
          {
            id: 'b203-l5',
            title: 'Lecture — Tiết kiệm Điện Thông minh: Hiểu về "Tải Điện Ma" (Phantom Load)',
            lines: [
              {
                speaker: 'Professor',
                en: 'When families try to lower household electricity bills, they usually focus on air conditioners and water heaters—which certainly consume the largest share of power. However, energy auditors consistently uncover a quieter source of waste known as phantom load, or standby power.',
                vi: 'Khi các gia đình muốn giảm hóa đơn tiền điện, họ thường tập trung vào điều hòa và bình nóng lạnh—những thiết bị rõ ràng tiêu thụ tỷ trọng lớn nhất. Tuy nhiên, kiểm toán viên năng lượng liên tục phát hiện một nguồn lãng phí âm thầm gọi là tải điện ma, hay điện chờ.'
              },
              {
                speaker: 'Professor',
                en: 'Modern appliances such as smart televisions, gaming consoles, microwave clocks, and plugged-in phone chargers continue drawing small currents even when switched "off" by remote control. Individually, each gadget draws barely two to five watts; collectively, across twenty household devices running twenty-four hours a day, standby power accounts for five to ten percent of an average residential electricity bill.',
                vi: 'Các thiết bị hiện đại như TV thông minh, máy chơi game, đồng hồ lò vi sóng và củ sạc điện thoại cắm sẵn vẫn rút dòng điện nhỏ ngay cả khi đã tắt bằng điều khiển. Riêng lẻ mỗi món chỉ tốn 2–5 watt; nhưng cộng gộp 20 thiết bị chạy 24/24, điện chờ chiếm tới 5–10% hóa đơn điện hộ gia đình.'
              },
              {
                speaker: 'Professor',
                en: 'Eliminating this waste does not require crawling behind furniture every evening to unplug cords one by one. Grouping entertainment devices onto a single smart power strip with a master switch cuts standby draw cleanly with one press—saving both money and thousands of tons of power-plant emissions across a city.',
                vi: 'Xóa bỏ lãng phí này không đòi hỏi tối nào cũng phải cúi sau tủ rút từng phích cắm. Gom nhóm thiết bị giải trí vào một ổ cắm thông minh có công tắc tổng giúp ngắt điện chờ gọn gàng chỉ bằng một lần bấm—tiết kiệm cả tiền bạc lẫn hàng nghìn tấn phát thải nhà máy điện trên quy mô thành phố.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What is "phantom load"?',
                options: [
                  'Sudden electricity surges during summer thunderstorms',
                  'Power quietly consumed by plugged-in devices left in standby mode',
                  'Extra fees charged by utility companies at night',
                  'Energy lost in old copper streetlights'
                ],
                answer: 1,
                explainVi: 'Tải điện ma (phantom load / standby power) là điện năng thiết bị vẫn âm thầm tiêu thụ khi đang cắm nguồn ở chế độ chờ.'
              },
              {
                qNum: 9,
                stem: 'Approximately what share of a typical household electricity bill comes from standby power?',
                options: ['Less than 1 percent', '5 to 10 percent', '25 to 30 percent', 'Nearly 50 percent'],
                answer: 1,
                explainVi: '"standby power accounts for five to ten percent of an average residential electricity bill."'
              },
              {
                qNum: 10,
                stem: 'Why do households often overlook standby electricity waste?',
                options: [
                  'Utility bills hide daytime power usage',
                  'Each individual device draws only a tiny amount of watts on its own',
                  'Remote controls disable all electrical flow completely',
                  'Smart TVs only consume standby power in winter'
                ],
                answer: 1,
                explainVi: 'Mỗi thiết bị riêng lẻ chỉ tiêu thụ 2–5 watt rất nhỏ, nhưng cộng 20 thiết bị suốt 24 giờ lại thành con số đáng kể.'
              },
              {
                qNum: 11,
                stem: 'What practical solution does the professor recommend?',
                options: [
                  'Replacing all televisions with portable tablets',
                  'Unplugging refrigerators every night before bed',
                  'Connecting grouped appliances to a power strip with a master switch',
                  'Installing separate electrical meters in each bedroom'
                ],
                answer: 2,
                explainVi: 'Gom các thiết bị giải trí vào ổ cắm có công tắc tổng ("a single smart power strip with a master switch") để ngắt bằng 1 nút bấm.'
              },
              {
                qNum: 12,
                stem: 'Besides lower household bills, what wider benefit does cutting standby draw provide?',
                options: [
                  'Faster home Wi-Fi upload speeds',
                  'Substantial reductions in city-wide power-plant emissions',
                  'Longer warranty coverage on microwave ovens',
                  'Cooler water temperatures in solar heaters'
                ],
                answer: 1,
                explainVi: '"saving both money and thousands of tons of power-plant emissions across a city."'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Rooftop Solar Power: Turning Ordinary Homes into Clean Mini-Generators',
      topicVi: 'Năng lượng Tái tạo & Lưới Điện Phân tán',
      wordCount: 475,
      passageHtml: `
        <p><span class="para-tag">[1]</span> For more than a century, electricity flowed strictly in one direction: generated inside massive coal or hydroelectric plants far outside cities and transmitted over hundreds of kilometers of high-voltage cables to passive consumers. <mark class="ev-mark" data-ev="b203r1">Today, plunging photovoltaic manufacturing costs have disrupted that centralized model, enabling ordinary homeowners, factories, and rural schools to generate clean electricity directly on their own rooftops.</mark></p>

        <p><span class="para-tag">[2]</span> Between 2010 and 2024, the global cost of silicon solar modules dropped by more than eighty-five percent thanks to automated factory scaling and higher cell efficiency. <mark class="ev-mark" data-ev="b203r2">In sun-drenched tropical countries such as Vietnam and Australia, a typical five-kilowatt residential array can pay back its installation expense within four to six years—while panels reliably operate for twenty-five years or longer with minimal routine cleaning.</mark> Furthermore, rooftop panels shade corrugated roofs directly underneath, <mark class="ev-mark" data-ev="b203r3">trimming</mark> indoor afternoon temperatures and reducing air-conditioning loads simultaneously.</p>

        <p><span class="para-tag">[3]</span> Rapid rooftop adoption also reshapes how utility engineers manage municipal power grids. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="b203r4">At noon on clear sunny days, thousands of homes simultaneously feed surplus electricity back into neighborhood distribution lines, relieving strain during midday commercial peaks.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="b203r5">When the sun sets around 6:00 p.m., however, solar generation drops abruptly to zero just as families arrive home, switch on kitchen stoves, and power up cooling units.</mark> <span class="ins-marker">[C]</span> Utility planners call this steep evening surge the "duck curve" because the resulting demand graph resembles a duck’s arching neck. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Bridging that evening gap no longer relies purely on burning backup natural gas. <mark class="ev-mark" data-ev="b203r7">Rapid advances in lithium-iron-phosphate (LFP) home batteries allow households to store excess midday sunshine and discharge <mark class="ev-mark" data-ev="b203r6">it</mark> seamlessly between 6:00 p.m. and 10:00 p.m.</mark> Meanwhile, "time-of-use" electricity tariffs reward families for running washing machines or charging electric scooters around midday when solar power is abundant and inexpensive.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b203r8">Admittedly, upfront financing still bars lower-income tenants who rent apartments rather than own sunny roofs from enjoying direct savings.</mark> <mark class="ev-mark" data-ev="b203r9">To ensure an equitable energy transition, several cities now pioneer "community solar gardens," allowing apartment residents to subscribe to shared panels mounted on public school roofs and receive proportional credits on their monthly utility bills.</mark> <mark class="ev-mark" data-ev="b203r10">Paired with smart storage and inclusive policies, decentralized solar transforms everyday citizens from passive ratepayers into active partners in climate resilience.</mark></p>
      `,
      questions: [
        {
          id: 'b203r1', qNum: 1, type: 'Main Idea',
          stem: 'How is rooftop solar changing the traditional electricity system described in paragraph 1?',
          options: [
            'It requires building taller high-voltage transmission towers across cities',
            'It allows homes and local buildings to produce clean power instead of relying solely on distant plants',
            'It eliminates the need for electric wires inside neighborhoods',
            'It doubles electricity prices for industrial factories'
          ],
          answer: 1, evidenceId: 'b203r1',
          explainVi: 'Thay vì điện đi một chiều từ nhà máy xa tới người tiêu dùng thụ động, điện mặt trời áp mái biến hộ gia đình và trường học thành điểm phát điện sạch tại chỗ.'
        },
        {
          id: 'b203r2', qNum: 2, type: 'Detail',
          stem: 'In sunny countries like Vietnam, how long does a typical residential solar setup take to recover its installation cost?',
          options: ['About one year', 'Four to six years', 'Fifteen to twenty years', 'Over twenty-five years'],
          answer: 1, evidenceId: 'b203r2',
          explainVi: '"pay back its installation expense within four to six years—while panels reliably operate for twenty-five years or longer."'
        },
        {
          id: 'b203r3', qNum: 3, type: 'Vocab',
          stem: 'The word "trimming" in paragraph 2 is closest in meaning to ______.',
          options: ['reducing', 'measuring', 'doubling', 'ignoring'],
          answer: 0, evidenceId: 'b203r3',
          explainVi: '"trimming indoor afternoon temperatures" = cắt giảm / hạ nhiệt độ trong nhà buổi chiều = "reducing".'
        },
        {
          id: 'b203r4', qNum: 4, type: 'Detail',
          stem: 'What helpful role do rooftop solar homes play at noon on sunny days?',
          options: [
            'They disconnect completely from municipal power lines',
            'They supply extra electricity to neighborhood grids during midday demand',
            'They store cold rainwater underneath solar frames',
            'They shut down commercial air conditioners automatically'
          ],
          answer: 1, evidenceId: 'b203r4',
          explainVi: 'Trưa nắng, hàng nghìn mái nhà phát điện dư lên lưới phân phối khu vực, giảm áp lực giờ cao điểm thương mại ban ngày.'
        },
        {
          id: 'b203r5', qNum: 5, type: 'Detail',
          stem: 'Why does the "duck curve" challenge occur around 6:00 p.m.?',
          options: [
            'Solar panels overheat and break at sunset',
            'Solar output falls to zero right as residential evening electricity demand surges',
            'Factories increase heavy machinery shifts after 6:00 p.m.',
            'Wind speeds disappear completely at dusk'
          ],
          answer: 1, evidenceId: 'b203r5',
          explainVi: 'Lúc 18:00 mặt trời lặn khiến điện mặt trời rơi về 0 đúng lúc các gia đình về nhà bật bếp và điều hòa.'
        },
        {
          id: 'b203r6', qNum: 6, type: 'Reference',
          stem: 'The word "it" in paragraph 4 refers to ______.',
          options: ['backup natural gas', 'excess midday sunshine (stored solar energy)', 'a washing machine', 'an electric scooter'],
          answer: 1, evidenceId: 'b203r6',
          explainVi: '"store excess midday sunshine and discharge it seamlessly between 6:00 p.m. and 10:00 p.m."'
        },
        {
          id: 'b203r7', qNum: 7, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Yet this sunny midday abundance creates a sharp balancing challenge just a few hours later."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'b203r5',
          explainVi: 'Trước [B] nói về nguồn điện dư dồi dào buổi trưa nắng; câu cần chèn chuyển mạch bằng "Yet this sunny midday abundance creates a sharp balancing challenge..." dẫn thẳng sang câu ngay sau [B] giải thích cảnh 6:00 p.m. mặt trời lặn.'
        },
        {
          id: 'b203r8', qNum: 8, type: 'Detail',
          stem: 'Who currently struggles to benefit directly from private rooftop solar installations?',
          options: [
            'Suburban factory owners with large metal roofs',
            'Lower-income residents who rent apartments without private roof access',
            'Utility engineers operating natural gas turbines',
            'Electric scooter manufacturers'
          ],
          answer: 1, evidenceId: 'b203r8',
          explainVi: 'Chi phí ban đầu và việc thuê chung cư không có mái riêng khiến nhóm người thuê nhà thu nhập thấp khó hưởng lợi trực tiếp.'
        },
        {
          id: 'b203r9', qNum: 9, type: 'Detail',
          stem: 'How do "community solar gardens" include apartment renters?',
          options: [
            'By giving away free batteries to every tenant',
            'By letting renters subscribe to shared panels on public buildings for monthly bill credits',
            'By forcing landlords to cut apartment rents in half',
            'By installing tiny panels inside apartment windows'
          ],
          answer: 1, evidenceId: 'b203r9',
          explainVi: 'Cư dân chung cư đăng ký cổ phần điện mặt trời chung trên mái trường học công và được khấu trừ tương ứng trên hóa đơn điện hằng tháng.'
        },
        {
          id: 'b203r10', qNum: 10, type: 'Inference',
          stem: 'What does the author imply in the concluding sentence?',
          options: [
            'Ordinary citizens can actively contribute to clean-energy resilience when supportive storage and policies exist',
            'Central power stations will be demolished within two years',
            'Solar panels only work effectively in Australia and Europe',
            'Home batteries are too expensive to ever gain popularity'
          ],
          answer: 0, evidenceId: 'b203r10',
          explainVi: 'Câu kết nhấn mạnh khi kết hợp lưu trữ thông minh và chính sách bao trùm, người dân chuyển từ khách hàng thụ động thành đối tác chủ động chống biến đổi khí hậu.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư trang trọng kiến nghị (Formal Letter • ≥120 từ • 1/3 điểm)',
        title: 'Đề xuất mở tuyến xe buýt trung chuyển xanh từ ga tàu điện vào trường Đại học',
        promptEn: `Your university campus sits two kilometers from the nearest elevated metro station, forcing hundreds of students to ride petrol motorbikes or walk along a hot, unshaded road every morning.

Write a formal letter to the University Vice-President for Operations. In your letter, you should:
• explain the daily commuting difficulties students currently face;
• propose launching a low-cost electric shuttle bus linking the metro station to campus;
• highlight two benefits this service would bring to the university.`,
        outlineVi: [
          'Mở thư: Nêu tư cách đại diện sinh viên viết thư đề xuất cải thiện giao thông xanh cho trường.',
          'Thân thư 1: Nêu khó khăn thực tế (cách ga metro 2 km, nắng nóng, thiếu vỉa hè che mát khiến sinh viên vẫn phải đi xe máy xăng và kẹt cổng trường giờ vào lớp).',
          'Thân thư 2: Đề xuất tuyến xe buýt điện trung chuyển giá ưu đãi sinh viên chạy 10 phút/chuyến + nêu 2 lợi ích (giảm khí thải/ùn tắc bãi xe & hỗ trợ mục tiêu Đại học Xanh).',
          'Kết thư: Mong được trao đổi chi tiết cùng Hội sinh viên + Yours faithfully.'
        ],
        phrases: [
          'I am writing on behalf of fellow undergraduates to respectfully propose...',
          'At present, the two-kilometer stretch between the metro station and our campus...',
          'Introducing a frequent electric shuttle bus would deliver two clear benefits.',
          'Not only would it relieve morning congestion at the main gate, but it would also...',
          'I would welcome the opportunity to discuss a pilot schedule with your office.'
        ],
        modelEn: `Dear Vice-President for Operations,

I am writing on behalf of a group of commuting undergraduates to respectfully propose an electric shuttle bus service linking Riverside Metro Station with our main university campus.

Currently, although the metro offers fast transit across the city, the final two-kilometer road to campus lacks shaded footpaths and becomes scorching hot by mid-morning. As a result, hundreds of students abandon public transit and ride petrol motorbikes instead, causing severe traffic jams and overcrowded parking lots right before 8:00 a.m. lectures.

Launching two electric minibuses running every ten minutes during peak hours—funded through a modest monthly student pass—would bring two major benefits. First, it would significantly cut noise, exhaust fumes, and parking congestion around our lecture halls. Second, convenient metro connectivity would actively advance our university’s Green Campus commitment while ensuring students arrive on time safely in rainy weather.

Our Student Union would be delighted to assist with a ridership survey to help plan the timetable. Thank you very much for considering this proposal.

Yours faithfully,
Huy Nguyen`,
        rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Lập luận thực tế, có đề xuất phương án tài chính hợp lý (vé tháng ưu đãi + khảo sát Hội sinh viên), ~180 từ.'
      },
      task2: {
        essayType: 'Lợi ích & Bất cập (Advantages & Disadvantages • ≥250 từ • 2/3 điểm)',
        title: 'Khuyến khích người dân chuyển sang xe điện tại các thành phố lớn',
        promptEn: `Many municipal governments are offering tax discounts and free parking to encourage residents to switch from petrol motorbikes and cars to electric vehicles (EVs).

Discuss the advantages and disadvantages of rapidly expanding electric vehicle use in large cities. Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Giới thiệu xu hướng trợ giá xe điện đô thị + Nêu rõ bài viết phân tích cả lợi ích rõ rệt về không khí lẫn những thách thức hạ tầng cần giải quyết.',
          'Thân bài 1 — Lợi ích (Advantages): (1) Loại bỏ hoàn toàn khí thải ống xả trực tiếp và giảm tiếng ồn nội đô (bảo vệ hô hấp người dân); (2) Chi phí sạc điện và bảo dưỡng thấp hơn đáng kể so với xăng dầu về dài hạn.',
          'Thân bài 2 — Bất cập (Disadvantages): (1) Áp lực lên hạ tầng trạm sạc an toàn tại chung cư cũ và lưới điện giờ cao điểm tối; (2) Thách thức tái chế pin lithium hết vòng đời và thực tế là xe điện cá nhân vẫn gây tắc đường nếu không đi kèm tàu điện/xe buýt.',
          'Kết bài: Khẳng định xe điện mang lại lợi ích môi trường lớn nếu kết hợp đồng bộ quy chuẩn trạm sạc, tái chế pin và giao thông công cộng.'
        ],
        phrases: [
          'In response to worsening urban air quality, city authorities are actively promoting...',
          'On the positive side, electric mobility delivers immediate improvements in...',
          'In addition to cleaner air, owners benefit from lower running costs...',
          'Nevertheless, rapid electrification also brings practical drawbacks that planners must address.',
          'In summary, while electric vehicles offer vital health benefits, they work best alongside...'
        ],
        modelEn: `As urban air pollution reaches hazardous levels across major Asian metropolises, municipal governments are actively encouraging citizens to replace petrol motorbikes and cars with electric vehicles. While this transition offers undeniable environmental and financial benefits, rapid electrification also presents infrastructure and ecological challenges that deserve careful planning.

On the positive side, switching to electric vehicles produces immediate improvements in street-level air quality and acoustic comfort. Because electric motors emit zero tailpipe fumes, dense residential avenues experience sharp reductions in fine particulate dust and respiratory irritation, especially among children and elderly pedestrians. In addition, electric vehicles contain far fewer moving mechanical parts than combustion engines, translating into lower routine maintenance costs and quieter urban commutes. When powered increasingly by solar and wind electricity, their lifetime carbon footprint drops far below that of petrol transport.

Nevertheless, expanding electric fleets at high speed involves notable drawbacks. Foremost is charging infrastructure: millions of urban residents live in older apartment blocks or narrow alleys where safe, standardized charging stations remain scarce, raising fire-safety anxieties if low-quality batteries are charged indoors overnight. Furthermore, recycling millions of spent lithium batteries responsibly requires costly industrial facilities to prevent soil contamination. Finally, replacing every petrol car with an electric car still leaves downtown traffic gridlock unresolved unless cities simultaneously invest in public rail and bus networks.

In conclusion, electric vehicles bring major gains in cleaner air, quieter streets, and lower operating expenses. To maximize these advantages without creating new battery or grid bottlenecks, governments must pair purchase incentives with safe public charging standards, battery recycling laws, and accessible mass transit.`,
        rubricVi: 'Đạt chuẩn B2+ (8.0): Nhìn nhận thấu đáo cả lợi ích lẫn điểm mù thực tế tại đô thị Việt Nam (chung cư cũ sạc pin, tái chế pin, kẹt xe vẫn còn nếu không có metro), ~280 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about weather and seasons.',
          questions: [
            { q: 'Which season of the year do you enjoy most in Vietnam?', sample: 'I love autumn in Hanoi most because the air turns crisp and dry, the sunlight feels gentle, and walking outdoors becomes truly enjoyable.' },
            { q: 'How does extremely hot summer weather affect your daily routine?', sample: 'During summer heatwaves, I shift my outdoor jogging to 5:30 a.m. and try to stay hydrated throughout the afternoon to avoid fatigue.' },
            { q: 'Have you noticed any changes in local weather patterns over recent years?', sample: 'Yes, summer heatwaves seem to last longer and sudden heavy downpours flood low-lying streets more frequently than when I was a child.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about public transportation.',
          questions: [
            { q: 'What kind of public transport is most common where you live?', sample: 'Public buses are the most widespread network right now, and electric bus lines plus elevated metro trains are rapidly gaining popularity.' },
            { q: 'What do you like or dislike about riding public buses?', sample: 'I appreciate the affordable fares and air conditioning on newer electric buses, though unpredictable waiting times during traffic jams can still be frustrating.' },
            { q: 'Do you think young people will buy fewer private cars in the future?', sample: 'If metro lines cover more districts reliably, many young urbanites will gladly choose public transit and ride-hailing over the cost of owning and parking a car.' }
          ]
        }
      ],
      part2: {
        situationEn: 'Your neighborhood committee received a small community grant to improve environmental cleanliness in your ward. Three ideas are being debated:',
        options: [
          { label: 'Option A', text: 'Placing color-coded recycling bins with clear illustrated signs on every street corner' },
          { label: 'Option B', text: 'Hiring extra cleaning workers to sweep streets twice a day' },
          { label: 'Option C', text: 'Organizing a one-day environmental poster competition for local children' }
        ],
        frameworkVi: [
          'Chọn Option A (Lắp đặt thùng rác phân loại có mã màu & hướng dẫn minh họa trực quan ở các góc phố).',
          '2 lợi ích: Tạo hạ tầng bền vững giúp cư dân hình thành thói quen phân loại hằng ngày; giúp đơn vị thu gom tái chế hiệu quả và giữ vỉa hè sạch gọn liên tục.',
          'Phản biện B & C: Thuê thêm công nhân quét dọn chỉ xử lý phần ngọn và hết quỹ tài trợ sẽ dừng; thi vẽ tranh 1 ngày vui vẻ nhưng không giải quyết tình trạng thiếu thùng rác thực tế.'
        ],
        modelSpeech: `To make the smartest long-term use of a limited community environmental grant, I firmly believe Option A—installing color-coded recycling bins with clear visual labels on street corners—is the best choice.

First, providing accessible bins solves the practical obstacle behind littering and mixed waste. When residents see clean, clearly illustrated bins for organic waste and recyclables right along their walking routes, sorting rubbish becomes an effortless daily habit. Second, sturdy bins are a durable physical investment that keeps serving the entire neighborhood for years.

Looking at the other two options, hiring extra street sweepers only cleans up messes after people litter, and once the small grant runs out, the extra staff cannot be maintained. As for a one-day children’s poster contest, while it raises cheerful awareness, awareness alone cannot keep streets clean if pedestrians still have nowhere to throw bottles properly.

Therefore, color-coded community recycling bins offer the most practical and lasting impact.`
      },
      part3: {
        centralTopic: 'Sorting household waste at the source brings lasting environmental gains',
        nodes: {
          top: 'Increases recycling rates',
          left: 'Cuts landfill overflow',
          right: 'Produces organic compost',
          ownIdea: '[Your own idea] → Educates eco-conscious habits for kids'
        },
        modelSpeech: `Separating household waste at the source—dividing organic kitchen scraps from clean plastics, paper, and hazardous batteries—is a foundational step toward cleaner modern cities.

First, source sorting dramatically boosts recycling quality. When paper and plastic bottles stay clean instead of getting soaked in food waste, recycling plants can turn them into valuable new materials cheaply. Second, separating waste shrinks the massive volume of rubbish dumped into overcrowded landfills, preventing toxic leachate from polluting groundwater. Third, sorted organic scraps can be converted into rich agricultural compost or clean biogas rather than releasing methane gas.

Adding my own perspective, daily sorting at home serves as the most practical environmental lesson for children, teaching them accountability for what they consume.

In conclusion, when households sort waste properly and cities match it with synchronized collection trucks, everyone benefits from cleaner air, soil, and neighborhoods.`,
        followUps: [
          { q: 'Why do many households still hesitate to sort waste even when they care about the environment?', sample: 'Many residents feel discouraged when they carefully separate bags at home, only to watch collection trucks toss all bags back into a single mixed compartment.' },
          { q: 'Should cities fine families who refuse to follow waste-sorting rules?', sample: 'Gentle rewards—like lower collection fees for sorted recyclables—combined with clear education should come first, followed by modest fines only once separate collection trucks operate reliably.' },
          { q: 'What role should supermarkets play in reducing household packaging waste?', sample: 'Supermarkets can replace single-use foam trays with paper wraps, offer refill stations for detergents, and reward shoppers who bring reusable cloth bags.' }
        ]
      }
    }
  }
];
