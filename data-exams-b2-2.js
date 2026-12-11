/* ==========================================================================
   VSTEP B2 PRACTICE EXAMS (Part B: Đề B2-04 & Đề B2-05)
   Hoàn thiện trọn bộ 5 đề luyện tập chuẩn VSTEP Bậc 4 (B2: 6.0–8.0)
   ========================================================================== */

(function () {
  const MORE_B2 = [
    // =========================================================================
    // ĐỀ B2-04: Nghề nghiệp, Kỹ năng Mềm & Văn hóa Công sở Hiện đại
    // =========================================================================
    {
      id: 'b2-04',
      code: 'Đề B2-04',
      level: 'B2',
      targetBand: '6.5 – 8.0 (Bậc 4)',
      title: 'Kỹ năng Mềm, Khởi nghiệp vs Tập đoàn & Văn hóa Làm việc Nhóm',
      themeVi: 'Công việc & Phát triển Nghề nghiệp',
      syllabusNotesVi: [
        'Nghe hiểu B2+: Nắm yêu cầu tuyển dụng (Part 1), phân công tiến độ dự án (Part 2) và phân tích giao tiếp công sở đa thế hệ (Part 3).',
        'Đọc hiểu B2+: Luyện nhận diện từ vựng công sở theo ngữ cảnh, câu hỏi EXCEPT và quy chiếu đại từ trong bài đọc tuyển dụng.',
        'Viết & Nói B2+: Thư ứng tuyển điều phối tình nguyện (Formal) + Luận Discussion (Tập đoàn lớn vs Startup); Nói Part 2 chọn quà hưu trí & Part 3 môi trường làm việc.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
          recordings: [
            {
              id: 'b204-l1',
              title: 'Announcement 1 — Ngày hội Việc làm Mùa xuân',
              lines: [
                {
                  speaker: 'Officer',
                  en: 'Graduating seniors planning to attend next Tuesday’s Career Fair should upload their digital resumes to the Career Portal by Sunday evening. Printed resumes are still welcome for on-site booths, but only students who upload beforehand can reserve one-on-one mock interview slots with visiting HR directors.',
                  vi: 'Sinh viên năm cuối dự định tham gia Ngày hội Việc làm thứ Ba tới cần tải CV điện tử lên Cổng Việc làm trước tối Chủ nhật. Bản in giấy vẫn được chào đón tại gian hàng, nhưng chỉ sinh viên tải lên trước mới được đặt lịch phỏng vấn thử 1-1 với giám đốc nhân sự.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'What benefit is reserved exclusively for students who upload resumes by Sunday evening?',
                  options: [
                    'Free printing of ten resume copies',
                    'Booking individual practice interviews with visiting HR directors',
                    'Early admission to the fair at 7:00 a.m.',
                    'Guaranteed summer internship placement'
                  ],
                  answer: 1,
                  explainVi: 'Chỉ sinh viên tải CV lên trước tối Chủ nhật mới đặt được lịch "one-on-one mock interview slots with visiting HR directors".'
                }
              ]
            },
            {
              id: 'b204-l2',
              title: 'Announcement 2 — Thay đổi quy trình duyệt công tác phí',
              lines: [
                {
                  speaker: 'Accountant',
                  en: 'Beginning May 1, employees submitting business-travel expense claims must attach clear mobile photos of itemized hotel and rail receipts through the finance app within five working days of returning. Handwritten summary notes without original receipts will no longer qualify for reimbursement.',
                  vi: 'Từ ngày 01/05, nhân viên làm thủ tục thanh toán công tác phí phải đính kèm ảnh chụp rõ nét hóa đơn khách sạn và vé tàu chi tiết qua ứng dụng tài chính trong vòng 5 ngày làm việc sau khi trở về. Bản kê viết tay không kèm hóa đơn gốc sẽ không còn đủ điều kiện hoàn tiền.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'Under the new May 1 policy, how soon must staff submit travel receipts after returning?',
                  options: ['Within 24 hours', 'Within 5 working days', 'By the end of the calendar year', 'Within 30 days'],
                  answer: 1,
                  explainVi: '"within five working days of returning."'
                }
              ]
            },
            {
              id: 'b204-l3',
              title: 'Announcement 3 — Buổi đào tạo Kỹ năng Thuyết trình',
              lines: [
                {
                  speaker: 'Trainer',
                  en: 'Our quarterly workshop on Persuasive Data Presentations will run this Friday from 2:00 p.m. to 4:30 p.m. in Meeting Room 5. Participants do not need to bring laptops because interactive slide templates will be projected on the shared screen; however, please bring a two-minute summary of one current project to practice aloud.',
                  vi: 'Buổi tập huấn hằng quý về Thuyết trình Dữ liệu Thuyết phục diễn ra thứ Sáu này từ 14:00 đến 16:30 tại Phòng họp 5. Người tham dự không cần mang laptop vì mẫu slide sẽ được chiếu trên màn hình chung; tuy nhiên hãy chuẩn bị tóm tắt 2 phút về một dự án hiện tại để thực hành nói trực tiếp.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'What should workshop participants prepare in advance?',
                  options: [
                    'A fully charged company laptop',
                    'A brief two-minute summary of a current project',
                    'Twenty printed handouts for coworkers',
                    'A financial report from last year'
                  ],
                  answer: 1,
                  explainVi: 'Không cần mang laptop, nhưng cần mang "a two-minute summary of one current project to practice aloud".'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
          recordings: [
            {
              id: 'b204-l4',
              title: 'Conversation — Điều phối lại lịch bàn giao Dự án Thiết kế Ứng dụng',
              lines: [
                {
                  speaker: 'Man',
                  en: 'Hi Mai, our client in Da Nang just asked if we can demonstrate the updated booking prototype this Thursday instead of next Monday. Do you think our team can hit that earlier deadline?',
                  vi: 'Chào Mai, khách hàng ở Đà Nẵng vừa hỏi liệu nhóm mình có thể trình diễn bản mẫu đặt lịch mới vào thứ Năm tuần này thay vì thứ Hai tuần sau không. Em thấy đội mình kịp tiến độ mới không?'
                },
                {
                  speaker: 'Woman',
                  en: 'The user interface screens are ninety percent finished, so visually it looks great. My only concern is payment testing—our QA engineer is out on medical leave until Wednesday afternoon.',
                  vi: 'Các màn hình giao diện đã xong 90% nên phần hình ảnh rất ổn. Điều em lo duy nhất là khâu kiểm thử thanh toán—kỹ sư kiểm thử của mình đang nghỉ ốm tới chiều thứ Tư.'
                },
                {
                  speaker: 'Man',
                  en: 'Understood. We definitely shouldn’t show an untested payment screen that could crash live. Could we present the full search-and-booking walkthrough on Thursday using sample data, then deliver the verified payment checkout module on Monday as originally planned?',
                  vi: 'Anh hiểu rồi. Chắc chắn ta không nên trình diễn màn hình thanh toán chưa kiểm thử kẻo lỗi ngay lúc họp. Mình có thể trình diễn trọn luồng tìm kiếm & đặt lịch bằng dữ liệu mẫu vào thứ Năm, rồi bàn giao phần thanh toán đã kiểm định vào thứ Hai đúng hẹn cũ không?'
                },
                {
                  speaker: 'Woman',
                  en: 'That’s a much safer compromise! It shows responsiveness without risking bugs. I’ll update the slide deck today so the demo scope is crystal clear to the client.',
                  vi: 'Phương án dung hòa đó an toàn hơn nhiều! Vừa thể hiện sự nhanh nhạy vừa không mạo hiểm lỗi kỹ thuật. Hôm nay em sẽ cập nhật slide để phạm vi bản demo thật rõ ràng với khách hàng.'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'What did the client in Da Nang request?',
                  options: [
                    'Adding three new booking languages',
                    'Moving the prototype demonstration up from Monday to Thursday',
                    'Reducing the total project budget by ten percent',
                    'Hosting the meeting in person instead of online'
                  ],
                  answer: 1,
                  explainVi: 'Khách hàng đề nghị dời buổi demo sớm hơn: từ thứ Hai tuần sau lên thứ Năm tuần này.'
                },
                {
                  qNum: 5,
                  stem: 'Why is Mai hesitant about demonstrating the complete system on Thursday?',
                  options: [
                    'The visual design screens are barely half finished',
                    'The testing engineer responsible for payment checks is on medical leave until Wednesday afternoon',
                    'The client has not signed the confidentiality contract',
                    'The office internet is scheduled for repair on Thursday'
                  ],
                  answer: 1,
                  explainVi: 'Kỹ sư QA phụ trách kiểm thử thanh toán đang nghỉ ốm đến chiều thứ Tư.'
                },
                {
                  qNum: 6,
                  stem: 'What phased delivery plan do the speakers agree on?',
                  options: [
                    'Refusing Thursday’s meeting completely',
                    'Showing the search-and-booking flow on Thursday with sample data, and finalizing payments on Monday',
                    'Hiring an outside agency to test payments overnight',
                    'Removing the payment feature from the final app'
                  ],
                  answer: 1,
                  explainVi: 'Demo luồng tìm kiếm và đặt lịch vào thứ Năm bằng dữ liệu mẫu; giao module thanh toán đã kiểm định vào thứ Hai.'
                },
                {
                  qNum: 7,
                  stem: 'What will Mai do today?',
                  options: [
                    'Fly to Da Nang to meet the client',
                    'Revise the presentation slides to clarify Thursday’s demo scope',
                    'Write payment test scripts herself',
                    'Cancel Monday’s follow-up call'
                  ],
                  answer: 1,
                  explainVi: '"I’ll update the slide deck today so the demo scope is crystal clear to the client."'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài nói kỹ năng công sở (Câu 8–12)',
          recordings: [
            {
              id: 'b204-l5',
              title: 'Talk — Giao tiếp Đa thế hệ tại Nơi làm việc Hiện đại',
              lines: [
                {
                  speaker: 'Consultant',
                  en: 'For the first time in modern history, many organizations employ four distinct age groups under one roof—from veteran directors nearing retirement to recent university graduates entering their first role. While media articles love dramatizing "generation wars," workplace studies show that most friction actually stems from unspoken communication preferences rather than conflicting values.',
                  vi: 'Lần đầu tiên trong lịch sử hiện đại, nhiều tổ chức có tới 4 nhóm tuổi khác nhau làm việc chung một mái nhà—từ giám đốc kỳ cựu sắp nghỉ hưu đến sinh viên mới ra trường. Dù báo chí hay thổi phồng "xung đột thế hệ", nghiên cứu công sở cho thấy hầu hết va chạm thực ra bắt nguồn từ thói quen giao tiếp chưa nói rõ chứ không phải mâu thuẫn giá trị.'
                },
                {
                  speaker: 'Consultant',
                  en: 'For example, senior managers often view a quick phone call or structured email as respectful and decisive, whereas younger staff frequently prefer concise instant chat messages to resolve minor questions swiftly. When neither side clarifies channel norms, an older lead may read a brief chat reply as abrupt, while a junior analyst may perceive an unscheduled phone call as urgent panic.',
                  vi: 'Ví dụ, quản lý lớn tuổi thường xem cuộc gọi nhanh hay email chỉn chu là tôn trọng và dứt khoát, trong khi nhân sự trẻ ưa tin nhắn nhanh gọn để giải quyết việc nhỏ. Khi hai bên không thống nhất quy ước kênh giao tiếp, cấp trên có thể thấy tin nhắn ngắn hơi cộc lốc, còn nhân viên trẻ lại tưởng cuộc gọi bất ngờ là chuyện khẩn cấp.'
                },
                {
                  speaker: 'Consultant',
                  en: 'The simplest antidote is writing a one-page "Team Communication Charter" during onboarding—agreeing which channel fits emergencies, routine updates, and complex feedback—alongside reverse mentoring, where juniors share digital workflow tips while seniors pass on client diplomacy and institutional wisdom.',
                  vi: 'Liều thuốc đơn giản nhất là soạn một "Quy ước Giao tiếp Nhóm" dài 1 trang ngay lúc hội nhập—thống nhất kênh nào dùng cho việc khẩn, cập nhật thường ngày và góp ý sâu—kết hợp cố vấn ngược, nơi người trẻ chia sẻ mẹo công cụ số còn người đi trước truyền đạt nghệ thuật ứng xử khách hàng và kinh nghiệm tổ chức.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'According to workplace studies cited by the consultant, what causes most intergenerational friction?',
                  options: [
                    'Completely incompatible work ethics between older and younger staff',
                    'Unstated differences in preferred communication channels and styles',
                    'Unequal annual vacation days across age groups',
                    'Competition over corner office desks'
                  ],
                  answer: 1,
                  explainVi: 'Nguyên nhân chính là "unspoken communication preferences rather than conflicting values" (sự khác biệt thói quen kênh giao tiếp chưa thống nhất).'
                },
                {
                  qNum: 9,
                  stem: 'How might a junior employee misinterpret an unexpected phone call from a senior manager?',
                  options: [
                    'As a casual invitation to lunch',
                    'As a sign of an urgent emergency or serious mistake',
                    'As proof that company chat software is broken',
                    'As a polite routine check-in'
                  ],
                  answer: 1,
                  explainVi: '"a junior analyst may perceive an unscheduled phone call as urgent panic."'
                },
                {
                  qNum: 10,
                  stem: 'What does a "Team Communication Charter" specify?',
                  options: [
                    'Strict dress codes for client presentations',
                    'Which communication tool should be used for urgent, routine, or complex messages',
                    'Salary raises linked to years of seniority',
                    'Rules banning instant messaging apps in offices'
                  ],
                  answer: 1,
                  explainVi: 'Quy ước 1 trang thống nhất kênh nào cho việc khẩn cấp, cập nhật thường quy và góp ý chuyên sâu.'
                },
                {
                  qNum: 11,
                  stem: 'What is "reverse mentoring" as described in the talk?',
                  options: [
                    'Younger staff sharing digital tools with seniors while learning judgment and diplomacy from them',
                    'Retirees returning part-time to clean office databases',
                    'Managers grading each other anonymously every quarter',
                    'New hires teaching university professors how to lecture'
                  ],
                  answer: 0,
                  explainVi: 'Cố vấn hai chiều: nhân sự trẻ chia sẻ mẹo công nghệ số, còn nhân sự kỳ cựu truyền đạt bản lĩnh ứng xử khách hàng và kinh nghiệm tổ chức.'
                },
                {
                  qNum: 12,
                  stem: 'What is the speaker’s overall view of multi-generational workplaces?',
                  options: [
                    'They are impossible to manage harmoniously',
                    'Differences can be turned into mutual strengths through clear norms and shared learning',
                    'Companies should separate departments strictly by age',
                    'Email should replace all instant chat platforms'
                  ],
                  answer: 1,
                  explainVi: 'Thái độ tích cực, xây dựng: biến khác biệt thành bổ trợ lẫn nhau qua quy ước rõ ràng và cố vấn hai chiều.'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'Beyond Technical Credentials: Why Soft Skills Anchor Modern Careers',
        topicVi: 'Thị trường Lao động & Năng lực Cốt lõi',
        wordCount: 465,
        passageHtml: `
          <p><span class="para-tag">[1]</span> For generations, career advice followed a predictable script: secure top grades in a technical specialty—whether accounting, software engineering, or clinical pharmacy—and employers would handle the rest. <mark class="ev-mark" data-ev="b204r1">While domain competence remains the essential entry ticket, global hiring surveys increasingly reveal that durable soft skills—clear communication, emotional regulation, and collaborative problem-solving—often determine who advances after the first year.</mark></p>

          <p><span class="para-tag">[2]</span> One major force behind this shift is automation. <mark class="ev-mark" data-ev="b204r2">Routine calculations, template coding, and document translation are now executed in seconds by software algorithms, raising the economic premium on distinctly human capabilities that resist mechanization.</mark> An engineer who can explain complex trade-offs plainly to non-technical clients, or a nurse who calms an anxious family during a crisis, creates value that automated dashboards cannot <mark class="ev-mark" data-ev="b204r3">replicate</mark>.</p>

          <p><span class="para-tag">[3]</span> Calling these abilities "soft" is actually misleading, because mastering <mark class="ev-mark" data-ev="b204r4">them</mark> is often harder than memorizing technical formulas. <mark class="ev-mark" data-ev="b204r5">Active listening, for example, demands suspending the urge to interrupt while accurately summarizing a colleague’s concern before proposing a counter-solution.</mark> Similarly, constructive disagreement requires critiquing a flawed spreadsheet or workflow without triggering personal defensiveness—a skill that directly accelerates project turnaround across cross-functional teams.</p>

          <p><span class="para-tag">[4]</span> <mark class="ev-mark" data-ev="b204r6">Employers also note a common misconception among university graduates: assuming soft skills are innate personality traits—that extroverts are naturally charismatic while introverts struggle to lead.</mark> <mark class="ev-mark" data-ev="b204r7">Organizational research contradicts that stereotype; many highly effective team leads are thoughtful introverts who prepare structured meeting agendas, ask probing questions, and give quieter members room to contribute.</mark> Soft skills are learnable habits refined through deliberate practice and honest peer feedback, rather than fixed gifts at birth.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b204r8">Forward-looking universities are responding by embedding oral case defenses, interdisciplinary team projects, and structured reflection journals directly into technical majors—rather than isolating communication inside a single first-year elective.</mark> <mark class="ev-mark" data-ev="b204r9">Graduates who pair solid analytical mastery with empathy, clarity, and adaptability do not merely land their first job; <mark class="ev-mark" data-ev="b204r10">they build careers resilient enough to thrive across decades of technological change.</mark></mark></p>
        `,
        questions: [
          {
            id: 'b204r1', qNum: 1, type: 'Main Idea',
            stem: 'What is the central message of paragraph 1?',
            options: [
              'Technical degrees are no longer needed for engineering or healthcare jobs',
              'Technical mastery opens the door, but soft skills increasingly drive long-term career advancement',
              'Employers value academic grades above all workplace habits',
              'First-year employees rarely need collaborative skills'
            ],
            answer: 1, evidenceId: 'b204r1',
            explainVi: 'Năng lực chuyên môn là "tấm vé vào cửa thiết yếu", còn kỹ năng mềm quyết định ai thăng tiến bền vững sau năm đầu tiên.'
          },
          {
            id: 'b204r2', qNum: 2, type: 'Detail',
            stem: 'Why has automation increased the value of interpersonal capabilities?',
            options: [
              'Software handles routine technical tasks, making uniquely human judgment and communication scarcer and more valuable',
              'Algorithms require human programmers to work in complete silence',
              'Automated systems have replaced all hospital nurses and engineers',
              'Technical universities have stopped teaching software coding'
            ],
            answer: 0, evidenceId: 'b204r2',
            explainVi: 'Phần mềm đã đảm nhận tính toán/mã hóa lặp lại trong vài giây, làm tăng giá trị kinh tế của các năng lực con người khó cơ giới hóa.'
          },
          {
            id: 'b204r3', qNum: 3, type: 'Vocab',
            stem: 'The word "replicate" in paragraph 2 is closest in meaning to ______.',
            options: ['duplicate', 'criticize', 'postpone', 'simplify'],
            answer: 0, evidenceId: 'b204r3',
            explainVi: '"Replicate" = sao chép, tái tạo lại y hệt = "duplicate".'
          },
          {
            id: 'b204r4', qNum: 4, type: 'Reference',
            stem: 'The word "them" in paragraph 3 refers to ______.',
            options: ['technical formulas', 'soft skills (these abilities)', 'flawed spreadsheets', 'project turnarounds'],
            answer: 1, evidenceId: 'b204r4',
            explainVi: '"Calling these abilities \'soft\' is actually misleading, because mastering them..." — "them" quy chiếu về các kỹ năng mềm.'
          },
          {
            id: 'b204r5', qNum: 5, type: 'Detail',
            stem: 'According to paragraph 3, what does effective active listening involve?',
            options: [
              'Immediately offering advice before a coworker finishes speaking',
              'Refraining from interrupting and accurately restating the colleague’s concern first',
              'Taking verbatim notes during every five-minute chat',
              'Avoiding all disagreements inside project meetings'
            ],
            answer: 1, evidenceId: 'b204r5',
            explainVi: 'Lắng nghe chủ động đòi hỏi kiềm chế ngắt lời và tóm tắt chính xác mối quan ngại của đồng nghiệp trước khi đề xuất giải pháp.'
          },
          {
            id: 'b204r6', qNum: 6, type: 'Detail',
            stem: 'What misconception among graduates is highlighted in paragraph 4?',
            options: [
              'Believing that salaries depend solely on overtime hours',
              'Assuming that soft skills are fixed personality traits people are simply born with',
              'Thinking that introverts prefer working in sales teams',
              'Expecting universities to guarantee job offers'
            ],
            answer: 1, evidenceId: 'b204r6',
            explainVi: 'Ngộ nhận phổ biến: cho rằng kỹ năng mềm là tính cách bẩm sinh (hướng ngoại mặc định giỏi lãnh đạo, hướng nội thì không).'
          },
          {
            id: 'b204r7', qNum: 7, type: 'Inference',
            stem: 'What can be inferred from paragraph 4 about introverted professionals?',
            options: [
              'They can become outstanding leaders through preparation, thoughtful questions, and inclusive facilitation',
              'They must force themselves to behave like loud extroverts to get promoted',
              'They generally refuse honest feedback from colleagues',
              'They perform better only when working completely alone'
            ],
            answer: 0, evidenceId: 'b204r7',
            explainVi: 'Nhiều trưởng nhóm rất hiệu quả là người hướng nội sâu sắc nhờ chuẩn bị chương trình họp rõ ràng, đặt câu hỏi sắc và lắng nghe thành viên trầm tính.'
          },
          {
            id: 'b204r8', qNum: 8, type: 'EXCEPT',
            stem: 'According to paragraph 5, progressive universities integrate all of the following into technical majors EXCEPT ______.',
            options: [
              'oral defenses of case studies',
              'interdisciplinary group projects',
              'structured reflection journals',
              'confining communication training strictly to one isolated first-year elective'
            ],
            answer: 3, evidenceId: 'b204r8',
            explainVi: 'Đoạn [5] viết rõ "rather than isolating communication inside a single first-year elective" → D là ngoại lệ.'
          },
          {
            id: 'b204r9', qNum: 9, type: 'Purpose',
            stem: 'Why does the author mention "a nurse who calms an anxious family" in paragraph 2?',
            options: [
              'To prove that healthcare pays higher salaries than software engineering',
              'To provide a concrete example of human empathy that machines cannot replace',
              'To criticize hospital automated monitoring dashboards',
              'To encourage engineering students to switch to nursing'
            ],
            answer: 1, evidenceId: 'b204r2',
            explainVi: 'Ví dụ điều dưỡng trấn an gia đình bệnh nhân minh họa sống động cho năng lực thấu cảm mà máy móc không thể sao chép.'
          },
          {
            id: 'b204r10', qNum: 10, type: 'Main Idea',
            stem: 'Which outcome does the concluding sentence promise for graduates who combine technical and soft skills?',
            options: [
              'Never having to learn new software after graduation',
              'Long-term career adaptability across ongoing technological shifts',
              'Automatic executive promotion within six months',
              'Shorter daily office hours than their peers'
            ],
            answer: 1, evidenceId: 'b204r10',
            explainVi: 'Kết hợp chuyên môn vững với thấu cảm, rõ ràng và thích ứng giúp xây dựng sự nghiệp bền bỉ qua nhiều thập kỷ biến đổi công nghệ.'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư ứng tuyển trang trọng (Formal Application Email • ≥120 từ • 1/3 điểm)',
          title: 'Ứng tuyển vị trí Điều phối viên Tình nguyện Hội nghị Sinh viên Đông Nam Á',
          promptEn: `Your university is hosting the Southeast Asian Youth Sustainability Forum next month and is recruiting bilingual student Volunteer Coordinators to welcome overseas delegations and manage seminar rooms.

Write an application email to the Forum Director, Ms. Clara Tan. In your email, you should:
• state which position you are applying for and why the forum interests you;
• highlight relevant language, teamwork, or event-organization experience you have;
• confirm your availability during the three-day forum and offer to attend an interview.`,
          outlineVi: [
            'Mở thư: Chào Ms. Tan, nêu rõ vị trí ứng tuyển (Volunteer Coordinator) và niềm quan tâm tới chủ đề phát triển bền vững Đông Nam Á.',
            'Thân thư 1: Nêu năng lực nổi bật (tiếng Anh B2 giao tiếp tự tin, từng tổ chức ngày hội đón tân sinh viên & điều phối CLB Tiếng Anh 80 thành viên).',
            'Thân thư 2: Xác nhận rảnh trọn vẹn 3 ngày diễn ra diễn đàn (và buổi tập huấn trước sự kiện), bày tỏ sẵn sàng phỏng vấn.',
            'Kết thư: Cảm ơn sự xem xét + Yours sincerely.'
          ],
          phrases: [
            'I am writing to apply for the role of Volunteer Coordinator at...',
            'Having actively organized student events over the past two years,...',
            'In addition to strong B2-level spoken English, I bring...',
            'I am fully available throughout all three days of the forum...',
            'I would welcome the opportunity to discuss my suitability at an interview.'
          ],
          modelEn: `Dear Ms. Tan,

I am writing to apply for the position of Volunteer Coordinator for next month’s Southeast Asian Youth Sustainability Forum. As a third-year Environmental Economics student deeply passionate about green urban initiatives, I would be honored to help welcome international delegates to our campus.

Over the past two years, I have developed strong organizational and communication skills as Vice-President of our University English Club, where I coordinated weekly seminars for eighty students and assisted visiting lecturers from Malaysia and Singapore. Through these roles, I learned how to stay calm under tight schedules, troubleshoot audio equipment swiftly, and guide multicultural teams smoothly.

I have already checked my academic timetable and can confirm complete availability for both the pre-event orientation and all three days of the forum. I have attached my resume for your review and would gladly attend an interview at any time convenient for your committee.

Thank you very much for considering my application.

Yours sincerely,
An Tran`,
          rubricVi: 'Đạt chuẩn B2+ (7.5–8.0): Cấu trúc thư ứng tuyển chuẩn mực quốc tế, bằng chứng kinh nghiệm cụ thể thay vì tự khen chung chung, ~175 từ.'
        },
        task2: {
          essayType: 'Thảo luận 2 chiều (Discussion Essay • ≥250 từ • 2/3 điểm)',
          title: 'Khởi đầu sự nghiệp: Tập đoàn Đa quốc gia Lớn hay Doanh nghiệp Khởi nghiệp (Startup)?',
          promptEn: `Some career advisors believe recent university graduates should begin their careers at large, established corporations for structured training and stability. Others argue that joining small startup companies offers faster learning and broader responsibility.

Discuss both views and give your own opinion. Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Nêu hai lựa chọn khởi nghiệp phổ biến của sinh viên mới ra trường + Quan điểm cá nhân (cả hai đều có giá trị riêng, nhưng bắt đầu 1–2 năm đầu tại môi trường có quy trình chuẩn giúp dựng nền tảng vững chắc trước khi thử sức môi trường linh hoạt).',
            'Thân bài 1 — Lợi thế của Tập đoàn lớn: Quy trình đào tạo bài bản, hệ thống cố vấn kỳ cựu, phúc lợi ổn định và thương hiệu uy tín giúp CV sáng giá.',
            'Thân bài 2 — Lợi thế của Startup + Quan điểm cá nhân: Tiếp xúc trực tiếp ban sáng lập, kiêm nhiệm nhiều mảng giúp trưởng thành tốc độ và rèn tư duy giải quyết vấn đề toàn diện; tuy nhiên rủi ro thiếu người kèm cặp và áp lực cao → Kết luận chọn môi trường phù hợp tính cách, ưu tiên nơi có người hướng dẫn thực chất.',
            'Kết bài: Khẳng định quy mô doanh nghiệp ít quan trọng hơn chất lượng đào tạo và sự chủ động học hỏi của chính ứng viên.'
          ],
          phrases: [
            'Choosing a first employer is a pivotal milestone for fresh university graduates.',
            'Proponents of established corporations emphasize structured mentorship and stability.',
            'Conversely, advocates of startups highlight rapid hands-on growth...',
            'In my view, while startups cultivate impressive agility, beginners gain lasting foundations when...',
            'Ultimately, both pathways offer distinct merits depending on a graduate’s career goals.'
          ],
          modelEn: `Securing a first full-time position is a decisive milestone for recent university graduates. While some career advisors recommend joining large, established corporations for structured guidance, others insist that small startups provide faster professional growth. This essay will examine both pathways before explaining my own perspective.

On the one hand, established corporations offer clear structural advantages for newcomers. Large firms typically invest heavily in formal onboarding programs, standardized workflows, and experienced mentors who teach industry best practices step by step. Financial stability, transparent promotion ladders, and a recognizable company name on a resume also give graduates long-term security and mobility across the job market. The main limitation, however, is narrow specialization: junior staff may spend years managing one small component of a massive project without seeing how the overall business operates.

On the other hand, small startup companies provide unmatched hands-on exposure. Because teams are lean, a recent graduate might interact directly with founders, pitch ideas to clients, and coordinate across marketing and product design within their first six months. This intense responsibility accelerates adaptability, confidence, and entrepreneurial problem-solving. Nevertheless, startups carry higher risks of budget instability, heavy overtime, and limited formal mentoring when founders are overwhelmed.

In my opinion, starting at a well-structured medium or large organization for the first two years is slightly wiser for most graduates. Absorbing professional standards and strong teamwork habits early creates a solid foundation, after which young professionals can join or launch a startup with far higher effectiveness. Ultimately, whichever path graduates choose, active curiosity matters even more than company size.`,
          rubricVi: 'Đạt chuẩn B2+ (8.0): Phân tích công bằng cả mặt mạnh và giới hạn của 2 mô hình, nêu lập trường rõ ràng và thuyết phục ở đoạn 4, ~285 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about teamwork.',
            questions: [
              { q: 'Do you enjoy working as part of a team or independently?', sample: 'I enjoy both, depending on the task. Brainstorming fresh ideas works best in a diverse team, while detailed writing or data checking goes more smoothly when I work quietly on my own.' },
              { q: 'What quality makes someone a great teammate?', sample: 'Reliability and open communication top my list—meeting agreed deadlines and speaking up early whenever a problem arises keeps the whole team stress-free.' },
              { q: 'Have you ever disagreed with a teammate, and how did you handle it?', sample: 'Yes, during a university survey project we disagreed on questionnaire length. We tested both versions with five friends and let the pilot feedback decide objectively.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about ideal jobs.',
            questions: [
              { q: 'What matters more to you in a job: a high salary or a supportive team culture?', sample: 'Once a salary comfortably covers living expenses, a respectful, supportive team matters far more because we spend nearly a third of our weekday lives with our colleagues.' },
              { q: 'Would you like to work abroad for a few years in the future?', sample: 'I would love to spend one or two years working or researching overseas to learn international standards, and then bring that experience back home to Vietnam.' },
              { q: 'Which profession do you admire most besides your own?', sample: 'I deeply admire rural schoolteachers who dedicate years to inspiring children in remote mountain communities despite modest resources.' }
            ]
          }
        ],
        part2: {
          situationEn: 'A respected senior colleague who mentored many staff in your office for twenty years is retiring next Friday. Your department is choosing a retirement celebration plan:',
          options: [
            { label: 'Option A', text: 'Hosting a warm evening dinner at a cozy local restaurant with a tribute video from coworkers' },
            { label: 'Option B', text: 'Simply transferring cash into his bank account as a retirement gift' },
            { label: 'Option C', text: 'Throwing a loud karaoke party at a downtown nightclub' }
          ],
          frameworkVi: [
            'Chọn Option A (Bữa tối ấm cúng tại nhà hàng địa phương kèm video tri ân từ đồng nghiệp nhiều thế hệ).',
            '2 ưu điểm: Trân trọng tình cảm 20 năm cống hiến bằng không gian vừa lịch sự vừa gần gũi để mọi người chia sẻ kỷ niệm; video lưu giữ lâu dài cho gia đình chú/bác xem lại.',
            'Phản biện B & C: Chuyển khoản tiền mặt quá lạnh lùng, nặng tính giao dịch; tiệc karaoke ồn ào ở câu lạc bộ đêm không phù hợp lứa tuổi nghỉ hưu và khó trò chuyện tâm tình.'
          ],
          modelSpeech: `To honor a senior colleague who has mentored our team wholeheartedly for twenty years, Option A—hosting a warm dinner at a cozy local restaurant with a tribute video—is unmistakably the most fitting celebration.

First, a cozy restaurant dinner creates a respectful, unhurried atmosphere where both current staff and former mentees can share heartfelt stories face to face. Second, compiling a short video of thank-you messages gives him a priceless emotional keepsake to share with his family during retirement.

By comparison, simply wiring cash to his bank account feels cold and impersonal—more like an accounting bonus than a genuine farewell to a beloved mentor. Meanwhile, a loud downtown karaoke nightclub would overwhelm a retiring senior colleague and make meaningful conversation impossible.

In short, an intimate tribute dinner strikes the ideal note of gratitude and respect.`
        },
        part3: {
          centralTopic: 'A positive workplace culture boosts both productivity and retention',
          nodes: {
            top: 'Transparent, fair leadership',
            left: 'Recognition & growth paths',
            right: 'Healthy work-life balance',
            ownIdea: '[Your own idea] → Psychological safety to share ideas'
          },
          modelSpeech: `Salary attracts talented applicants, yet it is a positive workplace culture that truly sustains high productivity and keeps skilled staff loyal over the long run.

First, transparent and fair leadership builds institutional trust. When managers explain goals honestly and apply evaluation criteria consistently, employees focus on excellence rather than office politics. Second, regular recognition and clear learning pathways motivate staff to upgrade their skills instead of feeling stuck in routine roles. Third, respecting work-life balance—avoiding unnecessary weekend emails and unrealistic overtime—prevents exhaustion and keeps creativity sharp.

Adding my own perspective, psychological safety is equally crucial. When junior members feel safe asking questions or proposing bold ideas without fear of ridicule, organizations catch errors early and innovate far faster.

In conclusion, investing in trust, growth, balance, and open dialogue creates a thriving workplace where both employees and businesses succeed together.`,
          followUps: [
            { q: 'Can small companies with tight budgets still build a great workplace culture?', sample: 'Absolutely. Respectful communication, flexible hours, genuine praise, and fair workload distribution cost zero extra budget yet transform daily morale.' },
            { q: 'How does remote work affect maintaining company culture?', sample: 'It requires more intentional effort—like clear written norms, regular video check-ins, and periodic in-person team gatherings—so remote staff never feel invisible.' },
            { q: 'Whose responsibility is it to improve a toxic office culture—leaders or employees?', sample: 'Senior leaders hold primary accountability because they set policies and reward behaviors, though everyday kindness and professionalism among peers reinforce that tone.' }
          ]
        }
      }
    },

    // =========================================================================
    // ĐỀ B2-05: Thương mại Điện tử, Truyền thông Số & Đời sống Gia đình
    // =========================================================================
    {
      id: 'b2-05',
      code: 'Đề B2-05',
      level: 'B2',
      targetBand: '7.0 – 8.0 (Bậc 4 cao)',
      title: 'Thương mại Điện tử, Mạng Xã hội & Tiêu dùng Thông minh',
      themeVi: 'Công nghệ Số & Xã hội Hiện đại',
      syllabusNotesVi: [
        'Nghe hiểu B2+: Bắt chi tiết điều kiện đổi trả/bảo hành (Part 1), tư vấn kỹ năng an toàn số (Part 2) và cơ chế tâm lý mua sắm trực tuyến (Part 3).',
        'Đọc hiểu B2+: Đủ cả chèn câu [A][B][C][D], câu hỏi suy luận & từ vựng thương mại điện tử, bước đệm hoàn hảo từ B2 cao lên C1.',
        'Viết & Nói B2+: Thư khiếu nại bán trang trọng về đơn hàng + Luận Opinion về giới hạn mạng xã hội cho thanh thiếu niên; Nói Part 3 về Mua sắm trực tuyến.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo ngắn (Câu 1–3)',
          recordings: [
            {
              id: 'b205-l1',
              title: 'Announcement 1 — Chính sách đổi trả thiết bị điện tử',
              lines: [
                {
                  speaker: 'Representative',
                  en: 'Thank you for calling TechMart Customer Care. Unopened electronics purchased online may be returned for a full cash refund within fourteen days of delivery. Opened headphones or laptops with a factory defect qualify for a free direct replacement within thirty days, provided the original serial-number box is included.',
                  vi: 'Cảm ơn quý khách đã gọi Chăm sóc Khách hàng TechMart. Thiết bị điện tử chưa mở hộp mua trực tuyến có thể trả hoàn tiền 100% trong vòng 14 ngày kể từ khi giao. Tai nghe hoặc laptop đã mở hộp gặp lỗi nhà sản xuất được đổi mới miễn phí trong 30 ngày, với điều kiện còn vỏ hộp gốc có số sê-ri.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'What is required to receive a free replacement for a defective opened laptop?',
                  options: [
                    'Returning it within exactly forty-eight hours',
                    'Including the original box displaying the serial number',
                    'Paying a ten-percent inspection fee',
                    'Submitting a repair quote from an outside shop'
                  ],
                  answer: 1,
                  explainVi: '"provided the original serial-number box is included."'
                }
              ]
            },
            {
              id: 'b205-l2',
              title: 'Announcement 2 — Lớp hướng dẫn An toàn Số cho Người cao tuổi',
              lines: [
                {
                  speaker: 'Librarian',
                  en: 'Registration is now open for our free "Safe Smartphone Basics" course for adults over fifty-five, held every Saturday morning in October. Participants will practice spotting fake delivery text messages, activating two-factor banking alerts, and organizing family photo albums. Seating is limited to twenty attendees per class, so register at the front desk by Thursday.',
                  vi: 'Lớp học miễn phí "Kỹ năng Điện thoại An toàn" cho người trên 55 tuổi đã mở đăng ký, học vào các sáng thứ Bảy tháng Mười. Học viên sẽ thực hành nhận diện tin nhắn giao hàng giả mạo, bật cảnh báo ngân hàng 2 lớp và sắp xếp album ảnh gia đình. Lớp giới hạn 20 chỗ, hãy đăng ký tại quầy lễ tân trước thứ Năm.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'Who is the "Safe Smartphone Basics" course designed for?',
                  options: [
                    'High school computer science clubs',
                    'Adults aged fifty-five and older',
                    'Online retail delivery drivers',
                    'Professional mobile app developers'
                  ],
                  answer: 1,
                  explainVi: '"for adults over fifty-five".'
                }
              ]
            },
            {
              id: 'b205-l3',
              title: 'Announcement 3 — Thông báo nâng cấp cổng thanh toán học phí',
              lines: [
                {
                  speaker: 'Officer',
                  en: 'Parents and students are advised that the university’s QR tuition payment gateway will be offline this Sunday from midnight until 6:00 a.m. for security encryption updates. Bank-branch transfers remain unaffected, and no late-payment penalties apply to installments processed on Monday.',
                  vi: 'Phụ huynh và sinh viên lưu ý cổng thanh toán học phí QR của trường sẽ tạm ngưng Chủ nhật này từ nửa đêm đến 6:00 sáng để cập nhật mã hóa bảo mật. Chuyển khoản tại quầy ngân hàng không bị ảnh hưởng và không tính phí nộp chậm với các khoản hoàn tất vào thứ Hai.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'When will the QR tuition payment gateway resume normal operation?',
                  options: ['Saturday at midnight', 'Sunday at 6:00 a.m.', 'Monday at noon', 'Tuesday morning'],
                  answer: 1,
                  explainVi: 'Hệ thống bảo trì từ nửa đêm đến 6:00 sáng Chủ nhật ("from midnight until 6:00 a.m.").'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại mở rộng (Câu 4–7)',
          recordings: [
            {
              id: 'b205-l4',
              title: 'Conversation — Giúp cha mẹ phòng tránh lừa đảo khi mua hàng trên mạng',
              lines: [
                {
                  speaker: 'Woman',
                  en: 'Minh, my mom almost transferred two million dong yesterday after receiving a message claiming her online herbal-tea parcel was stuck at customs and needed an urgent "clearance fee" through a strange web link.',
                  vi: 'Minh ơi, hôm qua mẹ mình suýt chuyển 2 triệu đồng vì nhận tin nhắn bảo kiện trà thảo mộc đặt trên mạng bị kẹt hải quan, cần đóng gấp "phí thông quan" qua một đường link lạ.'
                },
                {
                  speaker: 'Man',
                  en: 'That scam is everywhere right now! Fraudsters count on people clicking in a hurry before checking their real shopping app. I’m glad she asked you first.',
                  vi: 'Chiêu lừa đó đang rộ khắp nơi luôn! Kẻ gian đánh vào tâm lý người dùng bấm vội trước khi kiểm tra trong ứng dụng mua hàng chính thức. May quá bác đã hỏi cậu trước.'
                },
                {
                  speaker: 'Woman',
                  en: 'I explained it to her, yet she felt embarrassed and said she’ll just stop using smartphones altogether. I don’t want her to feel scared—she loves video-calling my sister abroad.',
                  vi: 'Mình giải thích rồi mà mẹ thấy ngại quá, bảo hay thôi không dùng điện thoại thông minh nữa. Mình đâu muốn mẹ sợ công nghệ—mẹ thích gọi video cho chị gái mình ở nước ngoài lắm.'
                },
                {
                  speaker: 'Man',
                  en: 'What worked wonderfully with my dad was writing three simple golden rules on a small sticky card next to his charger: never click payment links in texts, always check order status inside the official app, and call family before sending money to any stranger. Keep the tone encouraging, not lecturing!',
                  vi: 'Cách cực hiệu quả mình áp dụng với bố là viết 3 nguyên tắc vàng ngắn gọn lên tấm thẻ nhỏ đặt cạnh chỗ sạc: không bao giờ bấm link trả tiền trong tin nhắn, luôn kiểm tra đơn trong ứng dụng chính thức, và gọi hỏi người nhà trước khi chuyển tiền cho người lạ. Giữ giọng động viên nhẹ nhàng chứ đừng lên lớp nhé!'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'How did scammers try to trick the woman’s mother?',
                  options: [
                    'By offering a fake lottery prize over the phone',
                    'By sending a link demanding an urgent customs fee for a delayed parcel',
                    'By pretending to be her daughter living abroad',
                    'By selling expired herbal tea at a local market'
                  ],
                  answer: 1,
                  explainVi: 'Tin nhắn giả báo kiện hàng bị kẹt hải quan cần bấm link lạ nộp "phí thông quan" gấp.'
                },
                {
                  qNum: 5,
                  stem: 'Why was the woman worried after explaining the scam to her mother?',
                  options: [
                    'Her mother had already lost two million dong',
                    'Her mother felt discouraged and wanted to stop using smartphones altogether',
                    'Her mother refused to believe the message was fake',
                    'Her mother deleted her banking application permanently'
                  ],
                  answer: 1,
                  explainVi: 'Mẹ cảm thấy ngại và định bỏ dùng smartphone luôn, trong khi bà rất thích gọi video cho con gái ở nước ngoài.'
                },
                {
                  qNum: 6,
                  stem: 'What practical reminder method worked well for Minh’s father?',
                  options: [
                    'Installing five paid antivirus subscriptions',
                    'Keeping a small three-rule safety card beside his phone charger',
                    'Blocking all incoming text messages permanently',
                    'Taking a six-month university cybersecurity class'
                  ],
                  answer: 1,
                  explainVi: 'Viết 3 nguyên tắc vàng ngắn gọn lên tấm thẻ nhỏ đặt cạnh chỗ sạc điện thoại.'
                },
                {
                  qNum: 7,
                  stem: 'What advice does Minh give about tone when teaching older relatives?',
                  options: [
                    'Be supportive and encouraging rather than lecturing',
                    'Test them with fake messages every week',
                    'Handle all their online purchases privately for them',
                    'Limit their video calls to weekends only'
                  ],
                  answer: 0,
                  explainVi: '"Keep the tone encouraging, not lecturing!"'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài giảng tâm lý tiêu dùng (Câu 8–12)',
          recordings: [
            {
              id: 'b205-l5',
              title: 'Lecture — Kiến trúc Kích thích Mua sắm Bốc đồng trên Sàn Thương mại Điện tử',
              lines: [
                {
                  speaker: 'Professor',
                  en: 'Have you ever opened a shopping app intending solely to buy a pack of AA batteries, only to check out twenty minutes later with a desk lamp, two ceramic mugs, and a discounted backpack? Consumer psychologists explain this pattern through "frictionless spending" combined with artificial scarcity cues.',
                  vi: 'Bạn đã bao giờ mở ứng dụng mua sắm chỉ định mua một vỉ pin tiểu, nhưng 20 phút sau lại thanh toán thêm đèn bàn, hai chiếc cốc sứ và ba lô giảm giá chưa? Các nhà tâm lý tiêu dùng lý giải hiện tượng này bằng "chi tiêu không ma sát" kết hợp tín hiệu khan hiếm giả tạo.'
                },
                {
                  speaker: 'Professor',
                  en: 'When we pay with physical banknotes, the brain registers a subtle discomfort called the "pain of paying," prompting a moment of rational reflection. One-click digital wallets and saved credit cards strip away that pause, while flashing countdown clocks—"Flash Sale ends in 04:12!"—and "Only 2 left in stock!" banners bypass analytical deliberation by triggering fear of missing out.',
                  vi: 'Khi trả bằng tiền giấy, não ghi nhận một chút tiếc nhẹ gọi là "nỗi đau chi tiền", tạo khoảng dừng để cân nhắc lý trí. Ví điện tử 1 chạm và thẻ lưu sẵn xóa bỏ khoảng dừng đó, trong khi đồng hồ đếm ngược chớp nháy—"Flash Sale kết thúc sau 04:12!"—và thông báo "Chỉ còn 2 sản phẩm!" vượt qua lý trí bằng nỗi sợ bỏ lỡ (FOMO).'
                },
                {
                  speaker: 'Professor',
                  en: 'Fortunately, countering impulse traps requires one remarkably simple habit: the "48-hour cart rule." Whenever a non-essential item catches your eye during a midnight livestream, add it to your cart and close the app for two days. Studies show that over sixty percent of impulsive urges evaporate completely once the countdown timer stops flashing.',
                  vi: 'May mắn là hóa giải bẫy mua bốc đồng chỉ cần một thói quen cực kỳ đơn giản: "quy tắc giỏ hàng 48 giờ". Mỗi khi món đồ không thiết yếu lọt vào mắt bạn trong phiên livestream nửa đêm, hãy thêm vào giỏ rồi đóng ứng dụng 2 ngày. Nghiên cứu cho thấy hơn 60% cơn hứng mua bốc đồng tan biến hoàn toàn khi đồng hồ đếm ngược ngừng nháy.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'What is the "pain of paying" mentioned in the lecture?',
                  options: [
                    'High shipping fees charged on bulky parcels',
                    'A mild psychological hesitation felt when handing over physical cash',
                    'Eye strain caused by late-night smartphone browsing',
                    'Bank penalties for exceeding monthly credit limits'
                  ],
                  answer: 1,
                  explainVi: 'Cảm giác tiếc nhẹ khi cầm tiền mặt trả giúp não có khoảng dừng suy xét lý trí.'
                },
                {
                  qNum: 9,
                  stem: 'How do countdown timers and "Only 2 left" banners influence shoppers?',
                  options: [
                    'They encourage buyers to compare product specifications patiently',
                    'They rush decisions by triggering fear of missing out',
                    'They notify customers when factory warranties expire',
                    'They guarantee the lowest annual retail price'
                  ],
                  answer: 1,
                  explainVi: 'Chúng vượt qua bước cân nhắc lý trí bằng cách kích hoạt nỗi sợ bỏ lỡ ("triggering fear of missing out").'
                },
                {
                  qNum: 10,
                  stem: 'What does the "48-hour cart rule" advise shoppers to do?',
                  options: [
                    'Check out within forty-eight minutes to secure flash vouchers',
                    'Leave non-essential items in the shopping cart for two days before deciding',
                    'Delete shopping apps completely for forty-eight weeks',
                    'Buy items only from physical neighborhood stores'
                  ],
                  answer: 1,
                  explainVi: 'Để món đồ không thiết yếu nằm yên trong giỏ hàng 2 ngày trước khi quyết định có mua thật hay không.'
                },
                {
                  qNum: 11,
                  stem: 'According to studies cited in the lecture, what happens to most impulsive buying urges after 48 hours?',
                  options: [
                    'Over sixty percent of them disappear completely',
                    'Shoppers end up spending twice as much',
                    'The items always double in price',
                    'Half of users forget their app passwords'
                  ],
                  answer: 0,
                  explainVi: '"over sixty percent of impulsive urges evaporate completely once the countdown timer stops flashing."'
                },
                {
                  qNum: 12,
                  stem: 'What is the primary purpose of this lecture?',
                  options: [
                    'To train e-commerce companies how to raise midnight sales',
                    'To explain psychological triggers behind online impulse buying and offer a practical defense',
                    'To argue that digital wallets should be outlawed nationwide',
                    'To compare battery prices across three online marketplaces'
                  ],
                  answer: 1,
                  explainVi: 'Bài giảng giải thích cơ chế tâm lý đứng sau mua sắm bốc đồng và đưa ra biện pháp phòng vệ thực tế (quy tắc 48 giờ).'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'Click, Deliver, Return: The Hidden Economics of E-Commerce Convenience',
        topicVi: 'Kinh tế Số, Logistics & Tiêu dùng Bền vững',
        wordCount: 485,
        passageHtml: `
          <p><span class="para-tag">[1]</span> Within a single generation, e-commerce has rewritten everyday retail habits across both megacities and rural towns. <mark class="ev-mark" data-ev="b205r1">Consumers who once spent entire Sunday afternoons visiting three separate districts to compare prices can now filter customer reviews, order specialty books or kitchenware, and receive parcels at their doorstep within twenty-four hours.</mark> Small provincial producers—such as highland coffee roasters or ceramic artisans—likewise gained direct access to nationwide buyers without paying steep downtown mall rents.</p>

          <p><span class="para-tag">[2]</span> Yet behind the effortless tap of a "Buy Now" button lies a vast, resource-intensive logistics web. <mark class="ev-mark" data-ev="b205r2">To meet next-day delivery promises, platforms rely on fragmented last-mile shipments: a single household ordering toothpaste on Monday, a phone cable on Tuesday, and notebooks on Wednesday generates three separate cardboard cartons, layers of plastic bubble wrap, and three separate courier trips.</mark> Urban transport analysts calculate that booming parcel vans now account for a rapidly expanding share of residential street congestion and curbside double-parking.</p>

          <p><span class="para-tag">[3]</span> Even costlier—both financially and ecologically—is the hidden surge in product returns, particularly in online apparel. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="b205r3">Lacking fitting rooms, many shoppers practice "bracketing"—ordering the same jacket in three sizes and mailing two back under free-return guarantees.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="b205r4">Inspecting, steaming, repackaging, and restocking returned garments often costs retailers more than the wholesale value of inexpensive items.</mark> <span class="ins-marker">[C]</span> Consequently, a <mark class="ev-mark" data-ev="b205r5">disturbing</mark> proportion of pristine returned merchandise is quietly liquidated or diverted to landfills rather than resold. <span class="ins-marker">[D]</span></p>

          <p><span class="para-tag">[4]</span> Recognizing that unchecked waste erodes both profit margins and public trust, innovative platforms and logistics firms are redesigning delivery architecture. <mark class="ev-mark" data-ev="b205r7">Automated neighborhood parcel lockers placed at metro exits and apartment lobbies allow couriers to drop off forty packages in one single stop instead of knocking on forty separate doors, slashing delivery emissions by up to thirty percent.</mark> Meanwhile, checkout screens increasingly offer a "consolidated green shipping" option that bundles a buyer’s weekly items into one reusable tote bag or recyclable carton—rewarding patience with small loyalty discounts.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="b205r8">Shoppers themselves hold considerable leverage in shaping a cleaner retail future.</mark> <mark class="ev-mark" data-ev="b205r9">Checking verified size charts carefully, grouping routine household purchases into one weekly order, and selecting nearby pickup lockers require minimal extra effort while dramatically curbing packaging waste.</mark> <mark class="ev-mark" data-ev="b205r10">E-commerce convenience is undeniably here to stay, yet balancing instant gratification with smarter logistics is essential if digital retail is to remain environmentally viable.</mark></p>
        `,
        questions: [
          {
            id: 'b205r1', qNum: 1, type: 'Detail',
            stem: 'Besides saving shoppers time, who else benefited directly from the rise of e-commerce in paragraph 1?',
            options: [
              'Downtown shopping mall landlords',
              'Small regional producers who can reach nationwide buyers without high storefront rents',
              'Cardboard recycling plants in remote suburbs',
              'Traditional print newspaper advertisers'
            ],
            answer: 1, evidenceId: 'b205r1',
            explainVi: 'Các nhà sản xuất nhỏ ở tỉnh (như xưởng rang cà phê vùng cao, nghệ nhân gốm) tiếp cận trực tiếp khách hàng toàn quốc không cần thuê mặt bằng đắt đỏ.'
          },
          {
            id: 'b205r2', qNum: 2, type: 'Detail',
            stem: 'Why do next-day delivery promises often increase packaging waste and street congestion?',
            options: [
              'Couriers refuse to carry more than one box per truck',
              'Households place frequent separate small orders requiring individual boxes and trips',
              'Cardboard boxes cannot be stacked inside electric vans',
              'Customers return every toothpaste tube they buy online'
            ],
            answer: 1, evidenceId: 'b205r2',
            explainVi: 'Đặt lắt nhắt từng món rời các ngày khác nhau tạo ra nhiều thùng carton, xốp chống sốc và nhiều chuyến xe giao hàng riêng lẻ.'
          },
          {
            id: 'b205r3', qNum: 3, type: 'Detail',
            stem: 'What is "bracketing" as explained in paragraph 3?',
            options: [
              'Comparing prices across three different shopping apps',
              'Ordering multiple sizes of the same clothing item intending to return the ones that do not fit',
              'Grouping weekly groceries into a single reusable tote bag',
              'Rating delivery drivers on a five-star scale'
            ],
            answer: 1, evidenceId: 'b205r3',
            explainVi: 'Đặt cùng một chiếc áo với 3 kích cỡ khác nhau rồi gửi trả 2 chiếc nhờ chính sách đổi trả miễn phí.'
          },
          {
            id: 'b205r4', qNum: 4, type: 'Detail',
            stem: 'Why do some retailers fail to resell returned inexpensive garments?',
            options: [
              'Health laws forbid reselling any tried-on clothing',
              'The labor and logistics cost of inspecting and restocking them can exceed their wholesale value',
              'Online warehouses have no space to store seasonal jackets',
              'Shipping companies lose half of all returned parcels'
            ],
            answer: 1, evidenceId: 'b205r4',
            explainVi: 'Chi phí kiểm tra, là ủi, đóng gói lại và nhập kho đôi khi vượt quá giá vốn của món đồ giá rẻ.'
          },
          {
            id: 'b205r5', qNum: 5, type: 'Vocab',
            stem: 'The word "disturbing" in paragraph 3 is closest in meaning to ______.',
            options: ['alarming', 'profitable', 'predictable', 'entertaining'],
            answer: 0, evidenceId: 'b205r5',
            explainVi: '"Disturbing proportion" = tỷ lệ đáng báo động / đáng lo ngại = "alarming".'
          },
          {
            id: 'b205r6', qNum: 6, type: 'Insertion',
            stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"While free returns feel effortless to the buyer, reverse logistics impose steep hidden costs on sellers."',
            options: ['[A]', '[B]', '[C]', '[D]'],
            answer: 1, evidenceId: 'b205r4',
            explainVi: 'Tại vị trí [B], câu trước vừa giới thiệu thói quen đổi trả miễn phí ("free-return guarantees"), câu chèn kết nối sang chi phí ẩn của logistics ngược ("reverse logistics impose steep hidden costs"), mở đường cho câu ngay sau [B] liệt kê các công đoạn tốn kém (Inspecting, steaming, repackaging...).'
          },
          {
            id: 'b205r7', qNum: 7, type: 'Detail',
            stem: 'How do automated neighborhood parcel lockers cut delivery emissions?',
            options: [
              'They run exclusively on rooftop wind turbines',
              'Couriers deliver dozens of packages in one stop instead of driving door to door',
              'They automatically recycle plastic bubble wrap inside each slot',
              'They prevent shoppers from ordering apparel online'
            ],
            answer: 1, evidenceId: 'b205r7',
            explainVi: 'Nhân viên giao 40 kiện hàng tại 1 điểm tủ khóa thay vì chạy gõ cửa 40 nhà riêng lẻ, giảm tới 30% phát thải.'
          },
          {
            id: 'b205r8', qNum: 8, type: 'Inference',
            stem: 'What can be inferred about "consolidated green shipping" in paragraph 4?',
            options: [
              'It requires buyers to wait slightly longer in exchange for lower waste and small rewards',
              'It delivers parcels within two hours using drones',
              'It charges customers double the standard shipping fee',
              'It is available only for highland coffee orders'
            ],
            answer: 0, evidenceId: 'b205r7',
            explainVi: 'Gom đơn trong tuần vào một hộp chung và "rewarding patience with small loyalty discounts" → chấp nhận chờ chậm hơn chút để giảm rác và nhận điểm thưởng.'
          },
          {
            id: 'b205r9', qNum: 9, type: 'EXCEPT',
            stem: 'According to paragraph 5, shoppers can reduce e-commerce waste by doing all of the following EXCEPT ______.',
            options: [
              'checking verified garment size charts before ordering',
              'combining routine household items into a single weekly order',
              'choosing nearby parcel pickup lockers',
              'boycotting online shopping platforms permanently'
            ],
            answer: 3, evidenceId: 'b205r9',
            explainVi: 'Tác giả khuyên kiểm tra bảng size, gom đơn tuần và chọn tủ nhận hàng — KHÔNG kêu gọi tẩy chay mua sắm trực tuyến.'
          },
          {
            id: 'b205r10', qNum: 10, type: 'Main Idea',
            stem: 'Which title best reflects the balanced perspective of the entire passage?',
            options: [
              'Why Online Shopping Should Be Banned in Big Cities',
              'Making Digital Retail Sustainable Through Smarter Logistics and Mindful Habits',
              'How to Launch a Profitable Clothing Brand on Social Media',
              'The Decline of Rural Craftsmanship in the Internet Age'
            ],
            answer: 1, evidenceId: 'b205r10',
            explainVi: 'Toàn bài ghi nhận lợi ích của TMĐT, chỉ rõ chi phí ẩn về rác thải/đổi trả và nêu giải pháp logistics thông minh + thói quen tiêu dùng tỉnh táo.'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư khiếu nại trang trọng (Formal Complaint Email • ≥120 từ • 1/3 điểm)',
          title: 'Khiếu nại đơn hàng mua trực tuyến giao thiếu phụ kiện và đóng gói sơ sài',
          promptEn: `Three days ago, you ordered a wireless ergonomic keyboard and matching mouse bundle (Order #VN-8492) from an online electronics store called DigiHome. When the parcel arrived yesterday, the cardboard box was crushed and the wireless mouse and USB receiver were missing inside.

Write a formal email to DigiHome Customer Support. In your email, you should:
• provide the order details and describe the condition of the parcel upon arrival;
• explain what items were missing and how this affects your work;
• request either an urgent shipment of the missing items or a full refund.`,
          outlineVi: [
            'Mở thư: Nêu mã đơn hàng #VN-8492 đặt 3 ngày trước và mục đích thông báo sự cố thiếu hàng.',
            'Thân thư 1: Mô tả cụ thể hộp giấy bị móp méo thiếu đệm chống sốc, mở ra chỉ có bàn phím còn thiếu chuột không dây và đầu thu USB — làm gián đoạn công việc soạn thảo hằng ngày.',
            'Thân thư 2: Yêu cầu gửi bù hỏa tốc trong vòng 3 ngày làm việc không tính phí vận chuyển, hoặc hoàn tiền 100% nếu hết hàng; đính kèm ảnh mở hộp.',
            'Kết thư: Mong phản hồi sớm trong 24 giờ + Yours faithfully.'
          ],
          phrases: [
            'I am writing regarding Order #VN-8492, placed on your online store three days ago.',
            'Upon opening the crushed parcel, I discovered to my disappointment that...',
            'Because I rely on this bundle for daily remote work, this omission has...',
            'I have attached clear unboxing photographs for your verification.',
            'I would appreciate either an expedited dispatch of the missing components or a full refund.'
          ],
          modelEn: `Dear DigiHome Customer Support Team,

I am writing regarding Order #VN-8492 for a wireless ergonomic keyboard and mouse bundle, which I placed on your website three days ago and received yesterday afternoon.

Unfortunately, the parcel arrived in poor condition: the outer cardboard box was visibly crushed on one side and lacked protective bubble wrap. Upon opening the package, I discovered that while the keyboard was present, both the wireless mouse and the USB receiver were completely missing. Because the keyboard cannot connect without that shared receiver, I am currently unable to use the set for my daily remote office work.

I have attached photographs of the damaged box and the shipping invoice for your verification. Could you please arrange an urgent, free-of-charge shipment of the missing mouse and USB receiver within three working days? Alternatively, if the bundle is out of stock, I would request a full refund and prepaid pickup of the keyboard.

Thank you for your prompt assistance. I look forward to your reply within twenty-four hours.

Yours faithfully,
Khanh Vo`,
          rubricVi: 'Đạt chuẩn B2+ (8.0): Rõ ràng, chặt chẽ, nêu đầy đủ bằng chứng (ảnh mở hộp + hóa đơn) và đề xuất giải quyết chuyên nghiệp 2 phương án, ~185 từ.'
        },
        task2: {
          essayType: 'Luận Quan điểm (Opinion Essay • ≥250 từ • 2/3 điểm)',
          title: 'Có nên áp dụng quy định giới hạn độ tuổi và thời gian dùng mạng xã hội cho thanh thiếu niên?',
          promptEn: `Several countries are considering laws that restrict social media access for users under sixteen and require platforms to enforce daily time limits for teenagers.

To what extent do you agree or disagree that strict legal restrictions on teenage social media use are necessary? Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Nêu thực tế nhiều nước siết luật mạng xã hội với người dưới 16 tuổi + Nêu lập trường rõ: Đồng tình với việc thiết lập rào cản pháp lý về thiết kế thuật toán & giới hạn khung giờ ban đêm, nhưng phải đi đôi với giáo dục kỹ năng số thay vì chỉ cấm đoán cứng nhắc.',
            'Thân bài 1 — Vì sao cần quy định pháp lý chặt chẽ: Thuật toán video ngắn được thiết kế gây nghiện vượt quá khả năng tự kiểm soát của não bộ tuổi dậy thì → gây thiếu ngủ, lo âu so sánh ngoại hình và giảm tập trung học tập; cha mẹ đơn lẻ khó chống lại nền tảng tỷ đô nếu không có luật.',
            'Thân bài 2 — Lưu ý thực thi thông minh để không phản tác dụng: Cấm tuyệt đối có thể khiến trẻ dùng tài khoản giả lách luật và mất đi kênh học ngoại ngữ/kết nối tích cực → Luật nên tập trung khóa thuật toán gây nghiện, bật chế độ nghỉ tự động sau 22:00 và kết hợp dạy kỹ năng sử dụng mạng lành mạnh ở trường học.',
            'Kết bài: Khẳng định quy định pháp lý có trọng tâm kết hợp đồng hành gia đình là hướng đi cần thiết và nhân văn nhất.'
          ],
          phrases: [
            'Growing evidence linking heavy social media use to teenage anxiety has prompted...',
            'I largely agree that legal safeguards are urgently needed, provided they target...',
            'First, adolescent brains are uniquely vulnerable to engagement-driven algorithms...',
            'However, a blanket ban alone risks pushing teenagers toward unmonitored workarounds.',
            'In conclusion, sensible legal limits paired with digital literacy education offer...'
          ],
          modelEn: `Mounting psychological research linking heavy social media exposure to sleep deprivation and anxiety among adolescents has prompted several governments to propose age restrictions and mandatory daily time caps. I largely agree that legal safeguards are necessary to protect teenagers, although regulations should focus on curbing addictive platform designs alongside family digital education rather than relying solely on blunt bans.

First and foremost, individual parents cannot realistically compete against billion-dollar recommendation algorithms without legal support. Short-video feeds and endless notification loops are deliberately engineered to maximize screen time, exploiting developing teenage brains that have not yet built mature impulse control. As a result, millions of middle-school students routinely stay awake past midnight scrolling through idealized images, leading to chronic fatigue, weakened classroom concentration, and unhealthy body-image comparisons. Requiring platforms to verify ages responsibly, disable autoplay after 10:00 p.m., and default teenage accounts to private settings provides essential baseline protection—much like age rules already accepted for driving or alcohol.

At the same time, policymakers must recognize that total prohibition carries practical flaws. Tech-savvy adolescents often bypass blanket bans using fake birthdates or parents’ devices, driving their online activity underground where adults cannot offer guidance. Moreover, curated educational channels, science communities, and language-exchange groups bring genuine intellectual value when used in moderation. Consequently, legal limits work best when paired with school digital-literacy classes and regular screen-free family hobbies that fulfill teenagers’ need for real-world belonging.

In conclusion, leaving teenagers unprotected against addictive social media algorithms has proven deeply harmful. Enacting smart legal restrictions on youth platform design, reinforced by open parental guidance, is both necessary and overdue.`,
          rubricVi: 'Đạt chuẩn B2+ / C1 tiệm cận (8.0–8.5): Lập luận sắc sảo, có so sánh thuyết phục ("much like age rules already accepted for driving") và chỉ ra giới hạn của cấm tuyệt đối, ~290 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about online shopping.',
            questions: [
              { q: 'What kinds of items do you prefer buying online versus in physical stores?', sample: 'I usually buy books, household supplies, and phone accessories online because prices are transparent, whereas I prefer buying shoes and formal clothes in person to check fit and fabric quality.' },
              { q: 'Do you always read customer reviews before placing an online order?', sample: 'Yes, I always filter for reviews with real customer photos and pay special attention to three-star ratings, which tend to be the most honest and balanced.' },
              { q: 'Have you ever received an online order that disappointed you?', sample: 'Once I ordered a winter coat that looked thick online, yet arrived much thinner than advertised. Fortunately, the store processed a refund within three days.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about social media.',
            questions: [
              { q: 'How much time do you spend on social media on a typical day?', sample: 'I try to limit myself to roughly thirty minutes in the evening—mostly checking messages from family and following a few English learning pages.' },
              { q: 'What is one positive benefit social media has brought to your life?', sample: 'It helps me stay closely connected with university classmates who now live in different provinces and countries without expensive international call charges.' },
              { q: 'Do you think people share too much personal information online nowadays?', sample: 'Definitely. Posting real-time travel check-ins or children’s school uniforms publicly can create unnecessary safety and privacy risks.' }
            ]
          }
        ],
        part2: {
          situationEn: 'Your grandmother is turning seventy-five next month, and your extended family wants to celebrate her milestone birthday thoughtfully. Three celebration styles are proposed:',
          options: [
            { label: 'Option A', text: 'Cooking a home-style family banquet at her house with grandchildren performing songs and gifting a printed family photo book' },
            { label: 'Option B', text: 'Booking a crowded banquet hall at a downtown hotel for 150 acquaintances' },
            { label: 'Option C', text: 'Taking her on a fast-paced three-city group bus tour' }
          ],
          frameworkVi: [
            'Chọn Option A (Tiệc gia đình ấm cúng tại nhà với các món bà thích, con cháu văn nghệ và tặng cuốn album ảnh đại gia đình).',
            '2 ưu điểm: Không gian quen thuộc giúp bà thoải mái nghỉ ngơi không mệt mỏi; tràn ngập tình cảm chân thành và cuốn album ảnh in chữ to giúp bà ngắm lại mỗi ngày.',
            'Phản biện B & C: Tiệc khách sạn 150 người quá ồn ào, hình thức và khiến người lớn tuổi mệt vì tiếp khách lạ; tour xe buýt đi 3 thành phố quá gấp gáp và vất vả cho sức khỏe tuổi 75.'
          ],
          modelSpeech: `Celebrating a grandmother’s seventy-fifth birthday should center entirely on her comfort, joy, and closeness to loved ones. That is why I wholeheartedly favor Option A: a warm home-style banquet with grandchildren performing songs and presenting a printed family photo book.

First, hosting the celebration at home lets my grandmother relax in familiar surroundings without enduring traffic or loud microphones, and she can rest comfortably whenever she feels tired. Second, home-cooked favorite dishes and a printed photo book full of family memories touch the heart far more deeply than expensive commercial venues.

In contrast, booking a crowded hotel hall for 150 acquaintances often turns into a formal, exhausting social duty where the birthday honoree barely gets five quiet minutes with her own grandchildren. Likewise, a fast-paced three-city bus tour involves long sitting hours and rushed sightseeing that would quickly drain the energy of a seventy-five-year-old.

All things considered, an intimate home celebration filled with warmth and music is the most meaningful gift.`
        },
        part3: {
          centralTopic: 'Online shopping has reshaped both convenience and consumer habits',
          nodes: {
            top: 'Saves travel time & effort',
            left: 'Offers wide price comparison',
            right: 'Risks impulse overspending',
            ownIdea: '[Your own idea] → Challenges traditional neighborhood shops'
          },
          modelSpeech: `Online shopping has moved from an occasional novelty to an everyday pillar of modern life, transforming how families spend both time and money.

First, digital retail saves enormous commuting effort. Busy parents and office workers can restock groceries or school supplies in five minutes instead of battling rush-hour traffic and parking queues. Second, online marketplaces create transparent price and review comparisons, helping informed buyers avoid overpriced goods and access niche products unavailable locally. Third, however, effortless one-click checkouts and flash-sale countdowns easily trigger impulsive overspending on discounted items people barely use.

Adding my own perspective, rapid e-commerce growth puts real pressure on small traditional neighborhood shops, pushing local merchants to adapt by offering warmer personal service and online pickup options.

Ultimately, online shopping is a wonderful convenience when consumers practice mindful budgeting and support sustainable delivery habits.`,
          followUps: [
            { q: 'Will physical shopping streets and markets eventually disappear?', sample: 'Unlikely—people still crave tactile experiences, fresh local markets, trying on garments, and socializing with friends over coffee while browsing shops.' },
            { q: 'How can small traditional shop owners compete with giant e-commerce platforms?', sample: 'By focusing on trusted curation, immediate face-to-face advice, after-sales repair service, and adding simple local online ordering through messaging apps.' },
            { q: 'Should young teenagers be allowed to have their own online shopping accounts?', sample: 'Only under supervised monthly spending caps, which actually serves as a safe, practical way to teach budgeting before adulthood.' }
          ]
        }
      }
    }
  ];

  if (Array.isArray(window.VSTEP_EXAMS_B2)) {
    window.VSTEP_EXAMS_B2 = window.VSTEP_EXAMS_B2.concat(MORE_B2);
  } else {
    window.VSTEP_EXAMS_B2 = MORE_B2;
  }
})();
