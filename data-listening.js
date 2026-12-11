/* ==========================================================================
   VSTEP LISTENING BANK — Full 35-Question Exam Set (Parts 1, 2, 3)
   Chuẩn Quyết định 729/QĐ-BGDĐT:
   - Part 1: 8 Short Announcements / Instructions (Questions 1–8)
   - Part 2: 3 Extended Conversations × 4 Questions (Questions 9–20)
   - Part 3: 3 Academic Talks / Lectures × 5 Questions (Questions 21–35)
   ========================================================================== */

window.VSTEP_LISTENING = [
  {
    id: 'part1',
    partNumber: 1,
    badge: 'Part 1 • Câu 1–8',
    level: 'B1–B2',
    title: 'Thông báo & Hướng dẫn ngắn (Short Announcements)',
    subtitleVi: '8 đoạn thông báo độc lập — Luyện kỹ năng bắt từ khóa chuyển ý (however, instead of, postponed until) để tránh bẫy thông tin đầu câu.',
    strategyVi: 'Trong Part 1, thông tin xuất hiện đầu tiên (giờ cũ, cổng cũ, mức phí cũ) gần như luôn là bẫy nhiễu. Hãy tập trung cao độ vào câu đứng ngay sau các từ báo hiệu thay đổi như "However", "Please note that", "Due to", "Instead".',
    recordings: [
      {
        id: 'l-p1-1',
        title: 'Recording 1 — Thông báo đổi cổng bay quốc tế',
        contextVi: 'Thông báo tại nhà ga sân bay quốc tế',
        lines: [
          {
            speaker: 'Announcer',
            en: 'Attention passengers booked on Vietnam Airlines flight VN218 to Frankfurt, originally scheduled to board at Gate 14B at 9:30 p.m. Due to a late incoming aircraft inspection, boarding has been moved to Gate 22A on the lower concourse and will commence twenty minutes later than planned. Meal vouchers are only issued for delays exceeding two hours, so please proceed directly to Gate 22A with your passport ready.',
            vi: 'Xin lưu ý hành khách trên chuyến bay VN218 đi Frankfurt, ban đầu dự kiến lên máy bay tại Cổng 14B lúc 21:30. Do kiểm tra kỹ thuật tàu bay đến muộn, cổng lên máy bay được chuyển sang Cổng 22A ở sảnh dưới và bắt đầu muộn hơn 20 phút so với kế hoạch. Phiếu ăn chỉ cấp cho chuyến trễ trên 2 tiếng, vì vậy xin di chuyển thẳng tới Cổng 22A cùng hộ chiếu.'
          }
        ],
        questions: [
          {
            qNum: 1,
            level: 'B2',
            stem: 'What are passengers on flight VN218 instructed to do?',
            options: [
              'Wait at Gate 14B until 9:50 p.m.',
              'Collect meal vouchers at the customer desk',
              'Go to Gate 22A for boarding at 9:50 p.m.',
              'Rebook their flight on the lower concourse'
            ],
            answer: 2,
            explainVi: 'Cổng cũ 14B lúc 9:30 p.m. là bẫy. Thông báo nêu rõ chuyển sang Gate 22A và bắt đầu muộn hơn 20 phút (9:30 + 20 phút = 9:50 p.m.). Phiếu ăn chỉ dành cho chuyến trễ trên 2 giờ.'
          }
        ]
      },
      {
        id: 'l-p1-2',
        title: 'Recording 2 — Quy định gia hạn sách thư viện đại học',
        contextVi: 'Hướng dẫn mượn tài liệu nghiên cứu sau đại học',
        lines: [
          {
            speaker: 'Librarian',
            en: 'Welcome to the Graduate Research Library. Standard monographs may be renewed twice through your online portal unless another researcher has placed a hold on the title. Reference journals and archival theses, however, must remain on the third-floor reading room and cannot be checked out overnight under any circumstances.',
            vi: 'Chào mừng bạn đến Thư viện Nghiên cứu Sau đại học. Sách chuyên khảo tiêu chuẩn có thể gia hạn hai lần qua cổng trực tuyến trừ khi có người khác đặt giữ trước. Tuy nhiên, tạp chí tham khảo và luận văn lưu trữ phải để tại phòng đọc tầng 3 và tuyệt đối không được mượn qua đêm.'
          }
        ],
        questions: [
          {
            qNum: 2,
            level: 'B2',
            stem: 'When is an online book renewal NOT permitted?',
            options: [
              'When the borrower is a first-year student',
              'When another library user has reserved the book',
              'When the book is located on the first floor',
              'When the renewal request is submitted after 5 p.m.'
            ],
            answer: 1,
            explainVi: 'Cụm "unless another researcher has placed a hold on the title" đồng nghĩa với "reserved the book" (đã có người đặt giữ trước).'
          }
        ]
      },
      {
        id: 'l-p1-3',
        title: 'Recording 3 — Thay đổi phòng hội thảo Y học',
        contextVi: 'Thông báo từ Ban tổ chức Hội nghị Y khoa Châu Á',
        lines: [
          {
            speaker: 'Coordinator',
            en: 'Good morning, delegates. Because registration for Dr. Minh’s keynote on clinical AI diagnostics has exceeded the 150-seat capacity of Lotus Hall, the session will now take place in the Grand Auditorium on Level 4. The afternoon panel on medical ethics remains in Orchid Room as printed in your brochure.',
            vi: 'Chào buổi sáng các đại biểu. Vì số lượng đăng ký bài diễn thuyết của TS. Minh về chẩn đoán AI lâm sàng đã vượt quá sức chứa 150 chỗ của Hội trường Sen, phiên họp sẽ chuyển sang Khán phòng Lớn ở Tầng 4. Phiên thảo luận chiều về y đức vẫn giữ nguyên tại Phòng Lan như trong sổ tay.'
          }
        ],
        questions: [
          {
            qNum: 3,
            level: 'B2',
            stem: 'Why was Dr. Minh’s session relocated?',
            options: [
              'The projector in Lotus Hall malfunctioned',
              'More people signed up than the original room could hold',
              'The afternoon medical ethics panel ran overtime',
              'Dr. Minh requested a smaller seminar format'
            ],
            answer: 1,
            explainVi: '"registration ... has exceeded the 150-seat capacity of Lotus Hall" được paraphrase chuẩn B2 thành "More people signed up than the original room could hold".'
          }
        ]
      },
      {
        id: 'l-p1-4',
        title: 'Recording 4 — Bảo trì tuyến tàu điện ngầm cuối tuần',
        contextVi: 'Thông báo giao thông đô thị',
        lines: [
          {
            speaker: 'Announcer',
            en: 'Commuters using Metro Line 2 this weekend should note that signal upgrades will suspend train service between Central Station and Riverside Park from Saturday midnight until 5:00 a.m. Monday. Complimentary shuttle buses will operate every ten minutes along those four stops, while the northern section of Line 2 continues running normally.',
            vi: 'Hành khách đi Tuyến Metro số 2 cuối tuần này lưu ý: việc nâng cấp tín hiệu sẽ tạm dừng tàu chạy giữa Ga Trung tâm và Công viên Bờ sông từ nửa đêm thứ Bảy đến 5 giờ sáng thứ Hai. Xe buýt trung chuyển miễn phí sẽ chạy mỗi 10 phút qua 4 trạm này, trong khi nhánh phía Bắc của Tuyến số 2 vẫn hoạt động bình thường.'
          }
        ],
        questions: [
          {
            qNum: 4,
            level: 'B2',
            stem: 'What will happen on Sunday along Metro Line 2?',
            options: [
              'The entire metro line will be closed for signal testing',
              'Trains will run every ten minutes at reduced speed',
              'Free buses will replace trains between Central Station and Riverside Park',
              'Passengers must pay an extra fare for shuttle transfers'
            ],
            answer: 2,
            explainVi: '"Complimentary shuttle buses" = "Free buses" thay thế đoạn giữa Central Station và Riverside Park; bẫy A sai vì nhánh phía Bắc vẫn chạy bình thường.'
          }
        ]
      },
      {
        id: 'l-p1-5',
        title: 'Recording 5 — Hướng dẫn tham quan triển lãm cổ vật',
        contextVi: 'Hướng dẫn khách tham quan Bảo tàng Mỹ thuật',
        lines: [
          {
            speaker: 'Guide',
            en: 'Before entering the seventeenth-century lacquerware gallery, please deposit umbrellas and backpacks larger than a laptop sleeve at Lockers C1 through C12. Non-flash photography is welcome for personal study, whereas tripods and commercial video recording require written clearance from the curator’s office.',
            vi: 'Trước khi vào phòng trưng bày sơn mài thế kỷ 17, vui lòng gửi ô dù và ba lô lớn hơn túi đựng laptop tại tủ C1 đến C12. Chụp ảnh không đèn flash được hoan nghênh cho mục đích học tập cá nhân, trong khi chân máy và quay phim thương mại cần giấy phép bằng văn bản từ văn phòng giám tuyển.'
          }
        ],
        questions: [
          {
            qNum: 5,
            level: 'B2',
            stem: 'Which activity is allowed inside the gallery without special permission?',
            options: [
              'Carrying a large hiking backpack',
              'Taking photographs with the camera flash turned off',
              'Setting up a compact tripod for portrait shots',
              'Filming a short promotional clip'
            ],
            answer: 1,
            explainVi: '"Non-flash photography is welcome for personal study" = chụp ảnh tắt đèn flash không cần xin phép đặc biệt.'
          }
        ]
      },
      {
        id: 'l-p1-6',
        title: 'Recording 6 — Nâng cấp bảo mật hệ thống doanh nghiệp',
        contextVi: 'Thông báo nội bộ từ bộ phận Công nghệ thông tin',
        lines: [
          {
            speaker: 'IT Director',
            en: 'Starting Friday at 6:00 p.m., remote access to our financial database will switch from SMS codes to hardware security keys or the company authenticator app. Staff who have not activated either method before Thursday noon will retain email access but will be locked out of payroll and procurement portals until Monday.',
            vi: 'Bắt đầu từ 18:00 thứ Sáu, quyền truy cập từ xa vào cơ sở dữ liệu tài chính sẽ chuyển từ mã SMS sang khóa cứng hoặc ứng dụng xác thực của công ty. Nhân viên chưa kích hoạt một trong hai phương thức trước trưa thứ Năm vẫn vào được email nhưng sẽ bị khóa khỏi cổng lương và mua sắm tới thứ Hai.'
          }
        ],
        questions: [
          {
            qNum: 6,
            level: 'B2–C1',
            stem: 'What will happen to employees who miss Thursday’s activation deadline?',
            options: [
              'Their company email accounts will be suspended immediately',
              'They can continue logging in via SMS codes over the weekend',
              'They will temporarily lose access to financial portals while keeping email',
              'They must visit the IT desk on Saturday morning'
            ],
            answer: 2,
            explainVi: '"retain email access but will be locked out of payroll and procurement portals until Monday" khớp hoàn toàn với phương án C.'
          }
        ]
      },
      {
        id: 'l-p1-7',
        title: 'Recording 7 — Gia hạn nộp bài Tạp chí Khoa học',
        contextVi: 'Thông báo từ Ban biên tập Tạp chí Kinh tế Bền vững',
        lines: [
          {
            speaker: 'Editor',
            en: 'Thank you for your interest in our special issue on green supply chains. Although full manuscripts are now due on November 18 rather than November 4, authors must still upload a 250-word structured abstract by October 25 so we can assign peer reviewers in advance.',
            vi: 'Cảm ơn quý tác giả đã quan tâm tới số đặc biệt về chuỗi cung ứng xanh. Mặc dù hạn nộp bản thảo đầy đủ được lùi sang 18/11 thay vì 04/11, các tác giả vẫn bắt buộc tải lên tóm tắt có cấu trúc dài 250 từ trước ngày 25/10 để chúng tôi phân công phản biện sớm.'
          }
        ],
        questions: [
          {
            qNum: 7,
            level: 'B2–C1',
            stem: 'What must contributors submit by October 25?',
            options: [
              'A complete peer-reviewed manuscript',
              'A short summary of their proposed paper',
              'A list of three recommended reviewers',
              'A request for a two-week deadline extension'
            ],
            answer: 1,
            explainVi: '3 mốc ngày (Nov 18, Nov 4, Oct 25) là bẫy kinh điển của VSTEP. Ngày 25/10 yêu cầu nộp "a 250-word structured abstract" = "a short summary of their proposed paper".'
          }
        ]
      },
      {
        id: 'l-p1-8',
        title: 'Recording 8 — Thay đổi tiêu chí xét học bổng trao đổi',
        contextVi: 'Thông báo Phòng Hợp tác Quốc tế',
        lines: [
          {
            speaker: 'Officer',
            en: 'Applicants for the Spring ASEAN Exchange Grant should note one key revision. While we previously required two academic recommendation letters, we now ask for one faculty reference paired with a community project portfolio. Language proficiency certificates dated within the past twenty-four months remain mandatory.',
            vi: 'Ứng viên Học bổng Trao đổi ASEAN học kỳ Xuân cần lưu ý một thay đổi quan trọng. Trước đây chúng tôi yêu cầu hai thư giới thiệu học thuật, nay chỉ cần một thư từ giảng viên đi kèm hồ sơ dự án cộng đồng. Chứng chỉ ngoại ngữ cấp trong vòng 24 tháng qua vẫn là bắt buộc.'
          }
        ],
        questions: [
          {
            qNum: 8,
            level: 'B2',
            stem: 'What has changed in this year’s scholarship application?',
            options: [
              'Language certificates are no longer compulsory',
              'One academic reference has been replaced by a community portfolio',
              'Applicants must submit three faculty recommendation letters',
              'Only final-year students are eligible to apply'
            ],
            answer: 1,
            explainVi: 'Thay vì 2 thư học thuật như cũ ("previously required two"), nay cần 1 thư giảng viên + 1 hồ sơ dự án cộng đồng ("one faculty reference paired with a community project portfolio").'
          }
        ]
      }
    ]
  },

  {
    id: 'part2',
    partNumber: 2,
    badge: 'Part 2 • Câu 9–20',
    level: 'B2',
    title: 'Hội thoại mở rộng (Extended Conversations)',
    subtitleVi: '3 đoạn hội thoại học thuật & công sở (mỗi đoạn 4 câu hỏi) — Tập trung nghe sự đồng thuận/bất đồng và quyết định cuối cùng của hai người nói.',
    strategyVi: 'Ở Part 2, mỗi câu hỏi đi theo đúng trình tự thời gian của cuộc hội thoại. Hãy chú ý thái độ khi một người đề xuất ý tưởng và người kia phản hồi bằng "That makes sense, except..." hoặc "Wouldn’t it be wiser to...".',
    recordings: [
      {
        id: 'l-p2-1',
        title: 'Conversation 1 (Câu 9–12) — Điều chỉnh thiết kế nghiên cứu luận văn Thạc sĩ',
        contextVi: 'Học viên cao học Thảo trao đổi với Giáo sư hướng dẫn về khảo sát y tế từ xa',
        lines: [
          {
            speaker: 'Woman',
            en: 'Professor Carter, I’ve drafted the questionnaire for my thesis on telehealth adoption among rural clinics. I planned to mail 600 printed surveys next Monday.',
            vi: 'Thưa Giáo sư Carter, em đã soạn bảng hỏi cho luận văn về việc ứng dụng khám chữa bệnh từ xa ở các trạm y tế nông thôn. Em định gửi bưu điện 600 phiếu khảo sát in giấy vào thứ Hai tới.'
          },
          {
            speaker: 'Man',
            en: 'Your variables look solid, Thao, especially how you separate bandwidth reliability from digital literacy. Still, postal surveys to busy clinic staff typically yield a response rate below fifteen percent.',
            vi: 'Các biến số nghiên cứu của em rất chắc chắn, Thảo ạ, nhất là cách em tách biệt độ ổn định đường truyền với kỹ năng số. Tuy nhiên, khảo sát qua đường bưu điện gửi nhân viên y tế bận rộn thường chỉ có tỷ lệ phản hồi dưới 15%.'
          },
          {
            speaker: 'Woman',
            en: 'I worried about that too. Would switching to a mobile form distributed through provincial health coordinators improve participation?',
            vi: 'Em cũng lo điều đó. Liệu chuyển sang biểu mẫu di động gửi qua điều phối viên y tế tuyến tỉnh có cải thiện tỷ lệ tham gia không ạ?'
          },
          {
            speaker: 'Man',
            en: 'Considerably—provided you keep it under twelve minutes. Even better, pair a 250-clinic mobile survey with twelve in-depth interviews with head nurses. Quantitative numbers show what is happening, whereas interviews reveal why older patients hesitate to use video consultations.',
            vi: 'Cải thiện đáng kể đấy—miễn là em giữ thời lượng làm dưới 12 phút. Tốt hơn nữa, hãy kết hợp khảo sát di động 250 trạm y tế với 12 cuộc phỏng vấn sâu cùng điều dưỡng trưởng. Số liệu định lượng cho thấy điều gì đang diễn ra, còn phỏng vấn tiết lộ vì sao bệnh nhân lớn tuổi ngần ngại khám qua video.'
          },
          {
            speaker: 'Woman',
            en: 'A mixed-methods approach makes much stronger sense. Should I apply for ethics clearance again if I add recorded interviews?',
            vi: 'Phương pháp kết hợp định lượng và định tính hợp lý hơn hẳn. Em có phải nộp lại hồ sơ hội đồng đạo đức từ đầu nếu thêm phỏng vấn ghi âm không ạ?'
          },
          {
            speaker: 'Man',
            en: 'Not a full application—just submit a two-page amendment form attaching your consent script by Friday. Once approved, run a pilot test with five nurses before rolling out the full survey.',
            vi: 'Không cần nộp bộ hồ sơ mới hoàn toàn—chỉ cần nộp mẫu bổ sung dài 2 trang đính kèm kịch bản xin sự đồng thuận trước thứ Sáu. Khi được duyệt, hãy chạy thử nghiệm nhỏ với 5 điều dưỡng trước khi triển khai diện rộng.'
          }
        ],
        questions: [
          {
            qNum: 9,
            level: 'B2',
            stem: 'What aspect of Thao’s initial draft does Professor Carter praise?',
            options: [
              'Her plan to mail 600 printed questionnaires',
              'Her distinction between internet quality and users’ digital skills',
              'Her selection of five pilot hospitals in the city',
              'Her concise two-page ethics approval request'
            ],
            answer: 1,
            explainVi: 'Giáo sư khen: "especially how you separate bandwidth reliability from digital literacy" (tách biệt chất lượng đường truyền và kỹ năng số).'
          },
          {
            qNum: 10,
            level: 'B2',
            stem: 'Why does the professor advise against postal surveys?',
            options: [
              'Printing and postage costs exceed the department grant',
              'Rural postal delivery takes over a month',
              'Very few clinic staff are likely to complete and return them',
              'Printed forms cannot measure patient satisfaction accurately'
            ],
            answer: 2,
            explainVi: '"postal surveys to busy clinic staff typically yield a response rate below fifteen percent" = rất ít nhân viên y tế phản hồi.'
          },
          {
            qNum: 11,
            level: 'B2–C1',
            stem: 'Why does the professor recommend adding interviews with head nurses?',
            options: [
              'To replace quantitative statistics entirely',
              'To uncover underlying reasons behind older patients’ reluctance',
              'To train nurses on operating video equipment',
              'To meet the minimum word count of a Master’s thesis'
            ],
            answer: 1,
            explainVi: '"interviews reveal why older patients hesitate to use video consultations" = làm rõ nguyên nhân sâu xa khiến bệnh nhân lớn tuổi e ngại.'
          },
          {
            qNum: 12,
            level: 'B2',
            stem: 'What must Thao submit by Friday?',
            options: [
              'A brand-new full ethics application',
              'Transcripts from five pilot interviews',
              'A short ethics amendment with a participant consent script',
              'The final list of 250 participating clinics'
            ],
            answer: 2,
            explainVi: '"Not a full application—just submit a two-page amendment form attaching your consent script by Friday."'
          }
        ]
      },
      {
        id: 'l-p2-2',
        title: 'Conversation 2 (Câu 13–16) — Đánh giá thử nghiệm mô hình làm việc linh hoạt',
        contextVi: 'Hai quản lý vận hành đánh giá kết quả 3 tháng thử nghiệm Hybrid Work',
        lines: [
          {
            speaker: 'Man',
            en: 'Have you reviewed the quarterly metrics from our three-month hybrid work pilot? Individual software output actually rose by eleven percent when engineers worked remotely on Tuesdays and Thursdays.',
            vi: 'Chị đã xem số liệu quý từ đợt thử nghiệm làm việc kết hợp 3 tháng qua chưa? Sản lượng phần mềm cá nhân thực tế tăng 11% khi các kỹ sư làm từ xa vào thứ Ba và thứ Năm.'
          },
          {
            speaker: 'Woman',
            en: 'I saw that, and deep-focus coding clearly benefited from fewer office interruptions. What concerns me is the onboarding survey from our eight junior analysts hired in September.',
            vi: 'Tôi thấy rồi, việc lập trình cần tập trung sâu rõ ràng hưởng lợi khi ít bị ngắt quãng ở văn phòng. Điều làm tôi bận tâm là khảo sát hội nhập của 8 chuyên viên phân tích trẻ mới tuyển hồi tháng Chín.'
          },
          {
            speaker: 'Man',
            en: 'Let me guess—they felt isolated without spontaneous feedback from senior leads?',
            vi: 'Để tôi đoán nhé—họ cảm thấy lạc lõng vì thiếu những góp ý tức thời từ các trưởng nhóm kỳ cựu?'
          },
          {
            speaker: 'Woman',
            en: 'Precisely. When senior architects stay home on different days, newcomers wait nearly forty-eight hours for simple code reviews instead of asking across the desk. Returning to five mandatory office days would hurt retention, though.',
            vi: 'Chính xác. Khi các kiến trúc sư trưởng ở nhà vào các ngày lệch nhau, nhân sự mới phải chờ gần 48 tiếng cho những lượt duyệt mã đơn giản thay vì hỏi ngay tại bàn. Tuy nhiên, ép quay lại văn phòng đủ 5 ngày sẽ làm tăng tỷ lệ nghỉ việc.'
          },
          {
            speaker: 'Man',
            en: 'Then let’s synchronize the schedule rather than scrap it. If every team designates Monday and Wednesday as universal anchor days on-site, mentorship happens face-to-face while preserving two quiet remote days.',
            vi: 'Vậy hãy đồng bộ lịch thay vì hủy bỏ nó. Nếu mọi nhóm quy định thứ Hai và thứ Tư là ngày neo cố định có mặt tại văn phòng, việc kèm cặp sẽ diễn ra trực tiếp mà vẫn giữ được hai ngày làm từ xa yên tĩnh.'
          },
          {
            speaker: 'Woman',
            en: 'And on remote days, pairing each newcomer with a dedicated mentor for a fifteen-minute morning check-in should close the feedback gap. Let’s propose that to the board.',
            vi: 'Và vào những ngày làm từ xa, ghép mỗi nhân viên mới với một người hướng dẫn riêng để trao đổi nhanh 15 phút đầu giờ sáng sẽ lấp được khoảng trống phản hồi. Hãy đề xuất phương án đó lên ban giám đốc.'
          }
        ],
        questions: [
          {
            qNum: 13,
            level: 'B2',
            stem: 'What positive outcome did the three-month hybrid pilot achieve?',
            options: [
              'Office rental expenses dropped by eleven percent',
              'Engineers produced more individual output due to fewer distractions',
              'New hires completed training twice as fast as before',
              'Client meetings became shorter and less frequent'
            ],
            answer: 1,
            explainVi: 'Sản lượng cá nhân tăng 11% ("Individual software output actually rose by eleven percent") nhờ ít bị gián đoạn khi lập trình sâu.'
          },
          {
            qNum: 14,
            level: 'B2',
            stem: 'What problem did recently hired analysts report?',
            options: [
              'Inadequate home internet stipends',
              'Delayed guidance because senior staff worked on mismatched schedules',
              'Excessive morning meetings on Mondays and Wednesdays',
              'Difficulty installing company security software'
            ],
            answer: 1,
            explainVi: 'Các trưởng nhóm ở nhà lệch ngày nhau khiến nhân sự mới phải chờ gần 48 giờ mới được duyệt bài và góp ý.'
          },
          {
            qNum: 15,
            level: 'B2–C1',
            stem: 'Why does the woman reject returning to a five-day office week?',
            options: [
              'The office no longer has enough desks for all staff',
              'It could cause experienced employees to leave the company',
              'Commuting subsidies would become too expensive',
              'The board has already signed a remote-first charter'
            ],
            answer: 1,
            explainVi: '"Returning to five mandatory office days would hurt retention" — "hurt retention" (giảm tỷ lệ giữ chân nhân sự = khiến nhân viên rời công ty) là cụm từ C1 rất hay xuất hiện trong đề VSTEP.'
          },
          {
            qNum: 16,
            level: 'B2',
            stem: 'What solution do the speakers agree to present to the board?',
            options: [
              'Shared on-site anchor days combined with brief daily mentor check-ins on remote days',
              'Requiring junior staff to work on-site five days while seniors stay remote',
              'Hiring external trainers to conduct weekly code reviews',
              'Pausing recruitment of junior analysts until next quarter'
            ],
            answer: 0,
            explainVi: 'Hai người thống nhất đặt ngày có mặt chung (anchor days: Thứ Hai & Thứ Tư) kết hợp 15 phút check-in buổi sáng với mentor vào ngày làm từ xa.'
          }
        ]
      },
      {
        id: 'l-p2-3',
        title: 'Conversation 3 (Câu 17–20) — Dự án cải tạo khuôn viên xanh trường đại học',
        contextVi: 'Đại diện Hội sinh viên bàn với Giám đốc Cơ sở vật chất về ngân sách bền vững',
        lines: [
          {
            speaker: 'Woman',
            en: 'Mr. Hoang, our Student Sustainability Council finalized two proposals for the Green Campus Fund: installing rooftop solar panels on the sports complex or building a rainwater harvesting system for campus landscaping.',
            vi: 'Thưa thầy Hoàng, Hội đồng Bền vững Sinh viên đã hoàn thiện hai đề xuất cho Quỹ Khuôn viên Xanh: lắp pin mặt trời trên mái khu liên hợp thể thao hoặc xây hệ thống thu gom nước mưa tưới cây toàn trường.'
          },
          {
            speaker: 'Man',
            en: 'Both align well with our carbon target. However, the structural engineering audit last month found that the sports complex roof needs steel reinforcement scheduled for next summer before it can bear solar panel loads.',
            vi: 'Cả hai đều rất khớp với mục tiêu giảm phát thải của trường. Tuy nhiên, đợt kiểm định kết cấu tháng trước phát hiện mái khu thể thao cần gia cố thép vào mùa hè năm sau trước khi có thể chịu tải trọng dàn pin mặt trời.'
          },
          {
            speaker: 'Woman',
            en: 'Ah, I hadn’t seen that engineering report. Does that mean the rainwater project is more feasible for this semester’s grant?',
            vi: 'Ồ, em chưa được xem báo cáo kỹ thuật đó. Vậy có nghĩa là dự án thu gom nước mưa khả thi hơn cho khoản tài trợ học kỳ này phải không ạ?'
          },
          {
            speaker: 'Man',
            en: 'Yes, and the timing is ideal before the monsoon season begins. Currently, forty percent of our municipal water bill goes toward irrigating lawns and botanical beds during dry months.',
            vi: 'Đúng vậy, và thời điểm cũng rất lý tưởng trước khi mùa mưa bắt đầu. Hiện tại, 40% hóa đơn nước sạch đô thị của trường dùng để tưới thảm cỏ và vườn thực vật vào các tháng khô hạn.'
          },
          {
            speaker: 'Woman',
            en: 'If we install underground cisterns beside the science courtyard, could environmental engineering students also monitor filtration data for their coursework?',
            vi: 'Nếu chúng ta lắp bể ngầm cạnh sân tòa nhà khoa học, sinh viên ngành kỹ thuật môi trường có thể theo dõi dữ liệu lọc nước cho học phần thực hành không ạ?'
          },
          {
            speaker: 'Man',
            en: 'That educational component will actually unlock an additional twenty percent co-funding from the Faculty of Engineering. Revise your budget sheet to include digital flow sensors and send it to me by Wednesday.',
            vi: 'Hạng mục phục vụ đào tạo đó thực chất sẽ mở khóa thêm 20% vốn đối ứng từ Khoa Kỹ thuật. Em hãy cập nhật bảng dự toán thêm cảm biến lưu lượng kỹ thuật số rồi gửi thầy trước thứ Tư nhé.'
          }
        ],
        questions: [
          {
            qNum: 17,
            level: 'B2',
            stem: 'Why must the rooftop solar project be postponed?',
            options: [
              'Solar panel prices have risen sharply this quarter',
              'The sports complex roof requires structural strengthening first',
              'The campus receives insufficient sunlight during winter',
              'The Student Council missed the national energy grant deadline'
            ],
            answer: 1,
            explainVi: '"the sports complex roof needs steel reinforcement scheduled for next summer before it can bear solar panel loads."'
          },
          {
            qNum: 18,
            level: 'B2',
            stem: 'According to Mr. Hoang, how much of the university’s municipal water bill is spent on outdoor irrigation?',
            options: [
              '15 percent',
              '20 percent',
              '40 percent',
              '60 percent'
            ],
            answer: 2,
            explainVi: '"forty percent of our municipal water bill goes toward irrigating lawns and botanical beds". Chú ý phân biệt với con số 20% vốn đối ứng ở cuối bài.'
          },
          {
            qNum: 19,
            level: 'B2–C1',
            stem: 'What benefit comes from allowing students to track water-filtration data?',
            options: [
              'It qualifies the project for extra funding from the Engineering Faculty',
              'It eliminates the need for professional maintenance staff',
              'It shortens construction time by three weeks',
              'It satisfies a municipal environmental inspection rule'
            ],
            answer: 0,
            explainVi: '"That educational component will actually unlock an additional twenty percent co-funding from the Faculty of Engineering."'
          },
          {
            qNum: 20,
            level: 'B2',
            stem: 'What will the student add to the revised budget before Wednesday?',
            options: [
              'Steel roof beams',
              'Drought-resistant grass seeds',
              'Digital flow sensors',
              'Portable solar chargers'
            ],
            answer: 2,
            explainVi: '"Revise your budget sheet to include digital flow sensors and send it to me by Wednesday."'
          }
        ]
      }
    ]
  },

  {
    id: 'part3',
    partNumber: 3,
    badge: 'Part 3 • Câu 21–35',
    level: 'B2–C1',
    title: 'Bài giảng & Diễn thuyết học thuật (Academic Lectures)',
    subtitleVi: '3 bài giảng đại học chuyên sâu (mỗi bài 5 câu hỏi) — Phần quyết định điểm 8.5–10.0 (C1) với câu hỏi Suy luận (Inference), Thái độ & Cấu trúc lập luận.',
    strategyVi: 'Trong Part 3, giảng viên thường mở đầu bằng một quan niệm phổ biến (common misconception) rồi bác bỏ nó bằng bằng chứng nghiên cứu ("Contrary to popular belief...", "Yet empirical trials demonstrate..."). Đáp án câu Main Idea luôn nằm ở bước ngoặt này.',
    recordings: [
      {
        id: 'l-p3-1',
        title: 'Lecture 1 (Câu 21–25) — Tâm lý học nhận thức: Hiện tượng "Dư lượng Chú ý" (Attention Residue)',
        contextVi: 'Bài giảng Tâm lý học Lao động & Nhận thức',
        lines: [
          {
            speaker: 'Professor',
            en: 'In modern knowledge work, many professionals pride themselves on rapid multitasking—glancing at an urgent message for thirty seconds before returning to a complex financial report. Intuitively, we assume our attention behaves like a light switch that flips cleanly from Task A to Task B.',
            vi: 'Trong lao động tri thức hiện đại, nhiều người tự hào về khả năng đa nhiệm nhanh—liếc tin nhắn khẩn trong 30 giây rồi quay lại báo cáo tài chính phức tạp. Theo trực giác, ta tưởng sự chú ý hoạt động như công tắc đèn bật tắt dứt khoát từ Việc A sang Việc B.'
          },
          {
            speaker: 'Professor',
            en: 'However, controlled laboratory studies led by organizational psychologist Sophie Leroy reveal a stubborn cognitive phenomenon known as attention residue. When you switch away from an unfinished task, a fraction of your working memory continues processing the prior problem in the background, even when you consciously try to focus on the new assignment.',
            vi: 'Tuy nhiên, các nghiên cứu phòng thí nghiệm có kiểm soát do nhà tâm lý học tổ chức Sophie Leroy dẫn dắt đã chỉ ra một hiện tượng nhận thức dai dẳng mang tên "dư lượng chú ý". Khi bạn rời khỏi một việc chưa xong, một phần trí nhớ làm việc vẫn âm thầm xử lý vấn đề cũ ở chế độ nền, ngay cả khi bạn cố ý tập trung vào nhiệm vụ mới.'
          },
          {
            speaker: 'Professor',
            en: 'Interestingly, Leroy discovered that residue is thickest when the first task was left open-ended under low time pressure, whereas finishing a task under a brisk deadline allows the brain to achieve cognitive closure. Even brief email checks—often dismissed as harmless micro-breaks—can depress analytical performance on the subsequent task for fifteen to twenty minutes.',
            vi: 'Thú vị thay, Leroy phát hiện dư lượng chú ý dày đặc nhất khi nhiệm vụ đầu bị bỏ dở chưa có hướng chốt trong điều kiện ít áp lực thời gian, trong khi hoàn tất công việc dưới hạn chót gọn gàng giúp não đạt trạng thái "khép lại nhận thức". Ngay cả việc lướt email chớp nhoáng—thường bị xem nhẹ như nghỉ giải lao ngắn vô hại—cũng làm giảm hiệu suất phân tích ở việc kế tiếp suốt 15 đến 20 phút.'
          },
          {
            speaker: 'Professor',
            en: 'Does this mean knowledge workers must isolate themselves all day? Not necessarily. Experiments show that spending just ninety seconds writing a concrete "ready-to-resume" plan—noting exactly what next step awaits when you return—dramatically clears working memory. The brain no longer fears forgetting loose ends, freeing full bandwidth for deep analytical work.',
            vi: 'Điều này có nghĩa người lao động tri thức phải cô lập cả ngày sao? Không hẳn. Thực nghiệm cho thấy chỉ cần dành 90 giây viết kế hoạch "sẵn sàng làm tiếp" cụ thể—ghi rõ bước tiếp theo khi quay lại—sẽ giải phóng đáng kể trí nhớ làm việc. Bộ não không còn sợ quên đầu việc dang dở, trả lại toàn bộ băng thông cho tư duy sâu.'
          }
        ],
        questions: [
          {
            qNum: 21,
            level: 'B2',
            stem: 'What is the main focus of the lecture?',
            options: [
              'Why financial reports require collaborative software',
              'How unfinished tasks impair focus on subsequent work and how to mitigate it',
              'Why strict deadlines invariably cause employee burnout',
              'How memory declines naturally across adulthood'
            ],
            answer: 1,
            explainVi: 'Toàn bài phân tích cơ chế "attention residue" khi chuyển khỏi việc dang dở làm giảm hiệu suất việc kế tiếp và cách hóa giải bằng kế hoạch 90 giây.'
          },
          {
            qNum: 22,
            level: 'B2–C1',
            stem: 'Why does the professor mention "a light switch"?',
            options: [
              'To illustrate a mistaken assumption people hold about human attention',
              'To explain how laboratory timers measure reaction speed',
              'To praise professionals who respond rapidly to messages',
              'To compare visual perception with auditory memory'
            ],
            answer: 0,
            explainVi: 'Câu hỏi Rhetorical Purpose chuẩn C1: Giảng viên nêu hình ảnh "light switch" đi kèm "Intuitively, we assume... However..." để minh họa một ngộ nhận phổ biến về khả năng bật/tắt sự chú ý tức thì.'
          },
          {
            qNum: 23,
            level: 'C1',
            stem: 'According to the lecture, under which condition is attention residue MOST severe?',
            options: [
              'After completing a routine task under a tight deadline',
              'When moving away from an incomplete, unscheduled task without closure',
              'During physical exercise between two study sessions',
              'After writing down a structured summary of remaining steps'
            ],
            answer: 1,
            explainVi: '"residue is thickest when the first task was left open-ended under low time pressure" = bỏ dở việc chưa có điểm chốt.'
          },
          {
            qNum: 24,
            level: 'B2',
            stem: 'What effect can a quick thirty-second email check have?',
            options: [
              'It refreshes working memory before complex reasoning',
              'It lowers analytical sharpness for up to twenty minutes afterward',
              'It permanently erases recall of the earlier document',
              'It doubles typing speed on routine correspondence'
            ],
            answer: 1,
            explainVi: '"can depress analytical performance on the subsequent task for fifteen to twenty minutes."'
          },
          {
            qNum: 25,
            level: 'C1',
            stem: 'Why does writing a "ready-to-resume" note reduce cognitive residue?',
            options: [
              'It forces employees to finish Task A before starting Task B',
              'It reassures the brain that unfinished details will not be forgotten',
              'It notifies colleagues not to send instant messages',
              'It converts analytical tasks into creative brainstorming'
            ],
            answer: 1,
            explainVi: '"The brain no longer fears forgetting loose ends, freeing full bandwidth for deep analytical work."'
          }
        ]
      },
      {
        id: 'l-p3-2',
        title: 'Lecture 2 (Câu 26–30) — Quy hoạch Đô thị Khí hậu: Mô hình "Đô thị Bọt biển" (Sponge Cities)',
        contextVi: 'Bài giảng Kỹ thuật Thủy văn & Quy hoạch Đô thị Bền vững',
        lines: [
          {
            speaker: 'Professor',
            en: 'For over a century, twentieth-century civil engineers approached urban rainfall with a single philosophy: rapid expulsion. Cities paved over wetlands with impermeable asphalt and channeled stormwater into concrete pipes designed to flush runoff downstream as swiftly as possible.',
            vi: 'Suốt hơn một thế kỷ, các kỹ sư xây dựng thế kỷ 20 tiếp cận nước mưa đô thị bằng một triết lý duy nhất: thoát càng nhanh càng tốt. Đô thị bê tông hóa đầm lầy bằng nhựa đường không thấm nước và gom nước mưa vào cống ngầm bê tông để đẩy về hạ lưu nhanh nhất có thể.'
          },
          {
            speaker: 'Professor',
            en: 'Under intensifying monsoon extremes, this rigid "gray infrastructure" faces a double paradox. During cloudbursts, concrete drains bottleneck within minutes, triggering flash floods; yet weeks later, the very same cities suffer groundwater depletion and severe urban heat islands because almost no rainwater infiltrated the soil.',
            vi: 'Trước các đợt mưa cực đoan ngày càng khốc liệt, "hạ tầng xám" cứng nhắc này vấp phải nghịch lý kép. Khi mưa lớn dồn dập, cống bê tông tắc nghẽn chỉ sau vài phút gây ngập quét; thế nhưng vài tuần sau, chính các thành phố đó lại cạn kiệt nước ngầm và chịu đảo nhiệt đô thị gay gắt vì gần như không giọt mưa nào thấm xuống đất.'
          },
          {
            speaker: 'Professor',
            en: 'Enter the "sponge city" paradigm pioneered by landscape architect Kongjian Yu. Rather than fighting water exclusively with higher walls, sponge cities restore natural hydrological cycles using porous pavements, sunken bioswales along boulevards, and terraced wetland parks that absorb, filter, and store up to seventy percent of annual rainfall on-site.',
            vi: 'Từ đó xuất hiện mô hình "đô thị bọt biển" do kiến trúc sư cảnh quan Du Khổng Kiên tiên phong. Thay vì chống nước thuần túy bằng tường cao hơn, đô thị bọt biển khôi phục vòng tuần hoàn thủy văn tự nhiên nhờ mặt đường rỗng thấm nước, rãnh sinh học trũng dọc đại lộ và công viên đầm lầy bậc thang giúp hấp thụ, lọc và trữ tới 70% lượng mưa hằng năm ngay tại chỗ.'
          },
          {
            speaker: 'Professor',
            en: 'Critics sometimes assume green infrastructure cannot handle major typhoons alone—and they have a fair point. The most resilient metropolises do not demolish deep drainage tunnels; instead, green sponge layers shave off peak flood volumes during the crucial first hour of a storm, preventing underground conduits from overflowing while recharging aquifers for dry seasons.',
            vi: 'Giới phê bình đôi khi cho rằng hạ tầng xanh một mình không gánh nổi siêu bão—và nhận định đó có cơ sở. Các đại đô thị chống chịu tốt nhất không phá bỏ đường hầm thoát nước sâu; thay vào đó, lớp bọt biển xanh cắt giảm đỉnh lũ trong giờ đầu tiên then chốt của cơn bão, ngăn cống ngầm quá tải đồng thời bổ cập tầng nước ngầm cho mùa khô.'
          }
        ],
        questions: [
          {
            qNum: 26,
            level: 'B2',
            stem: 'How did conventional twentieth-century cities manage stormwater?',
            options: [
              'By storing rainwater in rooftop agricultural gardens',
              'By sealing ground surfaces and piping runoff away rapidly',
              'By diverting river water into underground aquifers',
              'By restricting road construction near coastal zones'
            ],
            answer: 1,
            explainVi: '"rapid expulsion... paved over wetlands with impermeable asphalt and channeled stormwater into concrete pipes".'
          },
          {
            qNum: 27,
            level: 'C1',
            stem: 'What "double paradox" of gray infrastructure does the speaker highlight?',
            options: [
              'It costs little to build but requires imported concrete to repair',
              'Cities experience both sudden flash floods and subsequent groundwater shortages',
              'Pipes expand during winter frost and shrink during summer heatwaves',
              'Wetland parks attract wildlife but reduce commercial land values'
            ],
            answer: 1,
            explainVi: 'Nghịch lý kép: khi mưa lớn thì ngập tức thì, nhưng vài tuần sau lại cạn nước ngầm và nóng bức vì nước không thấm xuống đất.'
          },
          {
            qNum: 28,
            level: 'B2',
            stem: 'Which feature is mentioned as part of a "sponge city" design?',
            options: [
              'Elevated steel highways above riverbanks',
              'Permeable street surfaces and sunken vegetated channels',
              'Desalination plants powered by offshore wind',
              'Concrete seawalls surrounding downtown districts'
            ],
            answer: 1,
            explainVi: '"porous pavements, sunken bioswales along boulevards, and terraced wetland parks" = mặt đường thấm nước và rãnh thực vật trũng.'
          },
          {
            qNum: 29,
            level: 'C1',
            stem: 'What is the professor’s attitude toward critics of green infrastructure?',
            options: [
              'Completely dismissive of their outdated engineering training',
              'Balanced, acknowledging a valid limitation while showing how hybrid systems work',
              'Pessimistic about whether sponge cities can survive any monsoon',
              'Indifferent because municipal budgets favor concrete tunnels'
            ],
            answer: 1,
            explainVi: 'Câu hỏi Attitude chuẩn C1: Cụm "and they have a fair point. The most resilient metropolises do not demolish deep drainage tunnels; instead..." thể hiện thái độ cân bằng, thừa nhận giới hạn hợp lý và chỉ ra giải pháp kết hợp xanh + xám.'
          },
          {
            qNum: 30,
            level: 'B2–C1',
            stem: 'How do sponge layers assist deep underground drainage tunnels during heavy storms?',
            options: [
              'They warm rainwater to prevent pipe corrosion',
              'They reduce peak runoff volume during the storm’s initial stage',
              'They pump excess sewage directly into coastal bays',
              'They filter out plastic debris after floods recede'
            ],
            answer: 1,
            explainVi: '"green sponge layers shave off peak flood volumes during the crucial first hour of a storm, preventing underground conduits from overflowing".'
          }
        ]
      },
      {
        id: 'l-p3-3',
        title: 'Lecture 3 (Câu 31–35) — Kinh tế học Hành vi: Kiến trúc Lựa chọn & Hiệu ứng Chim mồi',
        contextVi: 'Bài giảng Kinh tế học Hành vi & Tâm lý Người tiêu dùng',
        lines: [
          {
            speaker: 'Professor',
            en: 'Classical economic theory assumes that offering consumers more choices strictly improves welfare: if you dislike an option, you can simply ignore it. Yet a landmark field experiment by Sheena Iyengar and Mark Lepper challenged that premise at an upscale grocery store.',
            vi: 'Lý thuyết kinh tế học cổ điển giả định rằng trao cho người tiêu dùng nhiều lựa chọn hơn luôn làm tăng phúc lợi: nếu không thích phương án nào, bạn chỉ việc bỏ qua. Thế nhưng thí nghiệm thực địa kinh điển của Sheena Iyengar và Mark Lepper tại một cửa hàng thực phẩm cao cấp đã thách thức tiền đề đó.'
          },
          {
            speaker: 'Professor',
            en: 'On one Saturday, shoppers encountered a tasting booth displaying twenty-four varieties of gourmet jam; the next weekend, the booth displayed only six. While the twenty-four-jar display attracted forty percent more passersby to stop and browse, shoppers at the six-jar table were ten times more likely to actually purchase a jar.',
            vi: 'Vào một ngày thứ Bảy, khách gặp quầy dùng thử bày 24 loại mứt cao cấp; cuối tuần kế tiếp, quầy chỉ bày 6 loại. Dù quầy 24 hũ thu hút nhiều người dừng lại xem hơn 40%, khách ở bàn 6 hũ lại có xác suất thực sự mua hàng cao gấp 10 lần.'
          },
          {
            speaker: 'Professor',
            en: 'Why does abundance paralyze action? Comparing twenty-four subtle flavor profiles inflates cognitive effort and triggers anticipated regret—the nagging worry that whichever jar you pick, one of the twenty-three rejected alternatives might have been superior. Walking away empty-handed becomes the easiest escape from decision fatigue.',
            vi: 'Vì sao sự dồi dào lại làm tê liệt hành động? Việc so sánh 24 hương vị tinh tế làm phình đại nỗ lực nhận thức và kích hoạt "nỗi tiếc nuối dự phóng"—nỗi lo âm ỉ rằng dù chọn hũ nào, một trong 23 hũ bị bỏ lại có thể ngon hơn. Bỏ đi tay không trở thành lối thoát dễ nhất khỏi sự mệt mỏi quyết định.'
          },
          {
            speaker: 'Professor',
            en: 'Modern digital platforms exploit a related bias called the asymmetric decoy effect. Suppose a newspaper offers a digital subscription for ten dollars and a print-plus-digital bundle for twenty-two dollars. By inserting a third "print-only" tier also priced at twenty-two dollars—an option virtually nobody wants—the bundle suddenly looks like an irresistible bargain, shifting over sixty percent of buyers toward the premium tier.',
            vi: 'Các nền tảng số hiện đại khai thác một thiên kiến liên quan gọi là hiệu ứng chim mồi bất đối xứng. Giả sử tờ báo bán gói điện tử 10 đô và gói in kèm điện tử 22 đô. Chỉ bằng cách chèn thêm gói thứ ba "chỉ báo in" cũng giá 22 đô—một lựa chọn hầu như chẳng ai muốn—gói kết hợp bỗng trông như món hời khó cưỡng, đẩy hơn 60% người mua sang gói cao cấp.'
          }
        ],
        questions: [
          {
            qNum: 31,
            level: 'B2',
            stem: 'What assumption of classical economics did the jam experiment question?',
            options: [
              'Consumers always prefer lower prices over brand reputation',
              'Having a larger number of options is always beneficial to buyers',
              'Free food samples reduce long-term supermarket profits',
              'Luxury goods sell better online than in physical stores'
            ],
            answer: 1,
            explainVi: '"Classical economic theory assumes that offering consumers more choices strictly improves welfare... Yet a landmark field experiment... challenged that premise."'
          },
          {
            qNum: 32,
            level: 'B2',
            stem: 'What happened at the tasting booth with twenty-four jam varieties?',
            options: [
              'Few shoppers stopped to look, and almost nobody bought jam',
              'More shoppers stopped to browse, but far fewer made a purchase',
              'It generated ten times more revenue than the six-jar display',
              'Customers complained that the flavors were indistinguishable'
            ],
            answer: 1,
            explainVi: 'Bẫy số liệu tinh vi: bàn 24 hũ thu hút nhiều người ghé xem hơn 40%, nhưng bàn 6 hũ mới có tỷ lệ mua cao gấp 10 lần!'
          },
          {
            qNum: 33,
            level: 'C1',
            stem: 'What does the speaker mean by "anticipated regret"?',
            options: [
              'Store owners regretting unsold seasonal inventory',
              'Buyers fearing that an unchosen option would have been better than their choice',
              'Researchers realizing their sample size was statistically small',
              'Consumers feeling guilty about spending money on luxury sweets'
            ],
            answer: 1,
            explainVi: '"anticipated regret—the nagging worry that whichever jar you pick, one of the twenty-three rejected alternatives might have been superior."'
          },
          {
            qNum: 34,
            level: 'C1',
            stem: 'In the newspaper pricing example, what is the purpose of the "print-only" tier?',
            options: [
              'To clear surplus paper stock from regional warehouses',
              'To serve elderly readers without internet access',
              'To make the equally priced print-plus-digital bundle appear high-value',
              'To encourage subscribers to choose the ten-dollar basic plan'
            ],
            answer: 2,
            explainVi: 'Gói "print-only" giá $22 đóng vai trò chim mồi (decoy) để làm gói "print-plus-digital" cùng giá $22 trông như một món hời vượt trội.'
          },
          {
            qNum: 35,
            level: 'C1',
            stem: 'What can be inferred from the lecture about consumer preferences?',
            options: [
              'Preferences are heavily shaped by how options are framed and grouped',
              'Consumers calculate utility mathematically regardless of context',
              'Limiting a catalog to two items maximizes sales in every industry',
              'Decoy pricing works only for printed media products'
            ],
            answer: 0,
            explainVi: 'Câu hỏi Suy luận tổng quát (Global Inference) chuẩn C1: Cả hai thí nghiệm đều chứng minh quyết định mua hàng phụ thuộc mạnh vào kiến trúc trình bày và đặt khung lựa chọn (choice framing).'
          }
        ]
      }
    ]
  }
];
