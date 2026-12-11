/* ==========================================================================
   VSTEP C1 PRACTICE EXAMS (Part B: Đề C1-04 & Đề C1-05)
   Hoàn thiện trọn bộ 5 đề luyện tập chuẩn VSTEP Bậc 5 (C1: 8.5–10.0)
   ========================================================================== */

(function () {
  const MORE_C1 = [
    // =========================================================================
    // ĐỀ C1-04: Tuần Làm việc 4 Ngày, Kinh tế Tự chủ & Giá trị Bằng cấp Đại học
    // =========================================================================
    {
      id: 'c1-04',
      code: 'Đề C1-04',
      level: 'C1',
      targetBand: '8.5 – 10.0 (Bậc 5)',
      title: 'Tuần Làm việc 4 Ngày, Kinh tế Tự chủ & Bằng cấp vs Chứng chỉ Thực chiến',
      themeVi: 'Kinh tế Lao động & Quản trị Tương lai',
      syllabusNotesVi: [
        'Nghe hiểu C1: Xử lý thông báo sở hữu trí tuệ/nhân sự (Part 1), tranh luận rủi ro kinh tế việc làm tự do (Part 2) và bài giảng kinh tế học năng suất (Part 3).',
        'Đọc hiểu C1: Văn bản ~525 từ phân tích thực nghiệm Tuần làm việc 4 ngày (100-80-100 model) với câu hỏi phân biệt nhận định tinh tế & chèn câu [A][B][C][D].',
        'Viết & Nói C1: Thư đàm phán hợp tác nghiên cứu đa trung tâm + Luận Evaluative Opinion về Bằng cấp Đại học vs Chứng chỉ Kỹ năng; Nói Part 3 Mind-map Nghề nghiệp Linh hoạt.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo quản trị & pháp chế (Câu 1–3)',
          recordings: [
            {
              id: 'c104-l1',
              title: 'Announcement 1 — Chính sách Sở hữu Trí tuệ cho Đề án Đổi mới Nội bộ',
              lines: [
                {
                  speaker: 'Legal Counsel',
                  en: 'Engineers submitting software prototypes to our annual Innovation Incubator should review Section 4 of the revised Intellectual Property Charter. Code developed during paid office hours using proprietary company datasets remains corporate property; however, inventors now receive a twenty-five-percent licensing royalty share if their prototype is commercialized externally.',
                  vi: 'Các kỹ sư nộp sản phẩm mẫu phần mềm vào Vườn ươm Đổi mới hằng năm cần xem kỹ Mục 4 Quy chế Sở hữu Trí tuệ sửa đổi. Mã nguồn phát triển trong giờ hành chính hưởng lương sử dụng bộ dữ liệu độc quyền của công ty vẫn thuộc quyền sở hữu doanh nghiệp; tuy nhiên, tác giả sáng chế nay được chia 25% tiền bản quyền cấp phép nếu sản phẩm được thương mại hóa ra bên ngoài.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'What new incentive does the revised Intellectual Property Charter grant employee inventors?',
                  options: [
                    'Full personal ownership of all code written during paid office hours',
                    'A twenty-five-percent share of licensing royalties if their prototype is commercialized externally',
                    'Six months of paid sabbatical leave for every submitted idea',
                    'Exemption from using proprietary company datasets'
                  ],
                  answer: 1,
                  explainVi: 'Tác giả được hưởng 25% tiền bản quyền cấp phép ("a twenty-five-percent licensing royalty share") khi sản phẩm thương mại hóa bên ngoài.'
                }
              ]
            },
            {
              id: 'c104-l2',
              title: 'Announcement 2 — Quỹ Đào tạo lại Kỹ năng Chuyển đổi Nghề',
              lines: [
                {
                  speaker: 'Director',
                  en: 'Mid-career professionals aged thirty to fifty applying for the Municipal Reskilling Voucher may now split their twenty-million-dong tuition credit across up to three accredited micro-credentials within eighteen months, rather than committing the full voucher to a single diploma program. Applications lacking an employer or career-counselor skills plan will be returned for revision.',
                  vi: 'Người đi làm trung niên từ 30–50 tuổi đăng ký Phiếu Đào tạo lại Kỹ năng của Thành phố nay có thể chia nhỏ hạn mức học phí 20 triệu đồng cho tối đa 3 chứng chỉ vi mô đạt chuẩn trong 18 tháng, thay vì phải dồn toàn bộ vào một văn bằng duy nhất. Hồ sơ thiếu kế hoạch kỹ năng từ doanh nghiệp hoặc cố vấn nghề nghiệp sẽ được trả lại để bổ sung.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'What change has been introduced to the Municipal Reskilling Voucher?',
                  options: [
                    'Applicants may now distribute the credit across up to three accredited short credentials over 18 months',
                    'The maximum tuition allowance has been reduced by half',
                    'Only university students under twenty-five remain eligible',
                    'Career-counselor plans are no longer needed for approval'
                  ],
                  answer: 0,
                  explainVi: 'Được chia hạn mức 20 triệu cho tối đa 3 chứng chỉ vi mô đạt chuẩn trong 18 tháng thay vì dồn vào 1 chương trình duy nhất.'
                }
              ]
            },
            {
              id: 'c104-l3',
              title: 'Announcement 3 — Lịch Đánh giá Hiệu suất Nửa năm',
              lines: [
                {
                  speaker: 'HR Lead',
                  en: 'As part of our shift toward outcome-based appraisals, this June’s mid-year review replaces ranked bell-curve scoring with narrative peer and client impact portfolios. Team leads must complete calibration roundtables by June 18 before individual coaching conversations commence on June 24.',
                  vi: 'Trong lộ trình chuyển sang đánh giá dựa trên kết quả đầu ra, đợt đánh giá giữa năm tháng Sáu này thay thế thang xếp hạng phân phối chuông cứng nhắc bằng hồ sơ tác động thực tế kèm nhận xét đồng nghiệp và khách hàng. Trưởng nhóm phải hoàn tất phiên hiệu chuẩn chung trước 18/06 trước khi trao đổi định hướng cá nhân bắt đầu ngày 24/06.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'When will individual coaching reviews begin?',
                  options: ['June 1', 'June 18', 'June 24', 'July 1'],
                  answer: 2,
                  explainVi: '18/06 là hạn hiệu chuẩn của trưởng nhóm; buổi trao đổi cá nhân bắt đầu vào ngày 24/06 ("commence on June 24").'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại phân tích Kinh tế (Câu 4–7)',
          recordings: [
            {
              id: 'c104-l4',
              title: 'Conversation — Mặt trái ẩn giấu của Kinh tế Việc làm Tự do (Gig Economy)',
              lines: [
                {
                  speaker: 'Man',
                  en: 'Ha, I’ve been interviewing independent UX designers and ride-hailing drivers for our policy brief on the gig economy. Most young freelancers initially rave about setting their own hours and escaping rigid office politics.',
                  vi: 'Hà ơi, mình vừa phỏng vấn các nhà thiết kế UX tự do và tài xế công nghệ cho báo cáo chính sách về kinh tế việc làm tự do. Hầu hết freelancer trẻ ban đầu đều ca ngợi việc tự chủ giờ giấc và thoát khỏi thị phi văn phòng cứng nhắc.'
                },
                {
                  speaker: 'Woman',
                  en: 'That autonomy is real—especially for top-tier specialists who command high project rates. Did you ask them what happens during a two-month client drought or an unexpected hospitalization, though?',
                  vi: 'Sự tự chủ đó là có thật—đặc biệt với nhóm chuyên gia top đầu có mức thù lao dự án cao. Nhưng cậu có hỏi họ điều gì xảy ra khi 2 tháng liền vắng khách hàng hoặc chẳng may phải nhập viện đột xuất không?'
                },
                {
                  speaker: 'Man',
                  en: 'That’s where the tone flipped completely! Nearly seventy percent carried zero voluntary social insurance or paid sick-leave reserves. Worse, delivery couriers pointed out that their supposed "flexibility" is largely an illusion because platform algorithms downgrade dispatch priority if they decline peak-hour shifts.',
                  vi: 'Đó chính là lúc câu chuyện đảo chiều hoàn toàn! Gần 70% không có bảo hiểm xã hội tự nguyện hay quỹ nghỉ ốm hưởng lương. Tệ hơn, các tài xế giao hàng chỉ ra "sự linh hoạt" thực chất mang tính ảo giác vì thuật toán nền tảng sẽ hạ điểm ưu tiên nhận đơn nếu họ từ chối ca giờ cao điểm.'
                },
                {
                  speaker: 'Woman',
                  en: 'Exactly—platforms shift business volatility downward onto individual contractors. In our policy recommendations, let’s champion "portable benefits": attaching a tiny pro-rated social-insurance contribution automatically to every completed platform invoice so workers preserve flexibility without forfeiting long-term security.',
                  vi: 'Chính xác—nền tảng đẩy rủi ro biến động kinh doanh xuống vai từng cá nhân nhận việc. Trong kiến nghị chính sách, hãy đề xuất cơ chế "phúc lợi di động" (portable benefits): tự động trích một tỷ lệ nhỏ đóng góp an sinh theo từng hóa đơn hoàn thành để người lao động giữ được sự linh hoạt mà không mất lưới an toàn dài hạn.'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'What vulnerability did nearly 70 percent of interviewed gig workers share?',
                  options: [
                    'Lack of reliable high-speed home internet',
                    'Absence of voluntary social insurance or paid medical-leave protection',
                    'Inability to find short-term design software',
                    'Refusal to work during weekday mornings'
                  ],
                  answer: 1,
                  explainVi: 'Gần 70% không tham gia bảo hiểm xã hội tự nguyện và không có quỹ dự phòng nghỉ ốm.'
                },
                {
                  qNum: 5,
                  stem: 'Why do delivery couriers call platform "flexibility" an illusion?',
                  options: [
                    'Apps lock couriers out of working more than two hours daily',
                    'Refusing peak-hour shifts causes algorithms to penalize their future order priority',
                    'Couriers must wear formal business suits while riding',
                    'Customers personally choose each driver’s working hours'
                  ],
                  answer: 1,
                  explainVi: 'Thuật toán nền tảng hạ thứ hạng ưu tiên phân bổ đơn nếu tài xế từ chối ca giờ cao điểm.'
                },
                {
                  qNum: 6,
                  stem: 'How does the proposed "portable benefits" system work?',
                  options: [
                    'Banning independent freelancing across technology platforms',
                    'Attaching a small proportional social-security contribution automatically to every completed task invoice',
                    'Forcing freelance designers to work exclusively for one employer',
                    'Replacing digital apps with municipal employment offices'
                  ],
                  answer: 1,
                  explainVi: 'Tự động cộng một khoản đóng góp an sinh tỷ lệ nhỏ gắn trực tiếp theo từng hóa đơn/chuyến việc hoàn thành.'
                },
                {
                  qNum: 7,
                  stem: 'What goal does Ha aim to achieve with "portable benefits"?',
                  options: [
                    'Preserving work flexibility while restoring a reliable social safety net',
                    'Eliminating all digital ride-hailing companies',
                    'Lowering hourly wages for senior UX specialists',
                    'Increasing corporate tax exemptions for foreign platforms'
                  ],
                  answer: 0,
                  explainVi: 'Giữ nguyên lợi thế linh hoạt của công việc tự do mà không đánh mất an sinh dài hạn.'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài giảng Kinh tế học Năng suất C1 (Câu 8–12)',
          recordings: [
            {
              id: 'c104-l5',
              title: 'Lecture — Định luật Parkinson & Nghịch lý Giờ làm dài trong Kinh tế Tri thức',
              lines: [
                {
                  speaker: 'Professor',
                  en: 'In nineteenth-century textile mills, output tracked labor hours almost linearly: running a loom for ten hours produced roughly twenty-five percent more cloth than running it for eight. Yet applying that factory arithmetic to twenty-first-century knowledge work collides with two well-documented economic realities: diminishing cognitive returns and Parkinson’s Law.',
                  vi: 'Trong các xưởng dệt thế kỷ 19, sản lượng tỷ lệ gần như tuyến tính với số giờ lao động: chạy máy dệt 10 tiếng tạo ra nhiều vải hơn 8 tiếng khoảng 25%. Thế nhưng áp dụng phép tính nhà máy đó vào lao động tri thức thế kỷ 21 lại đụng phải hai quy luật kinh tế rõ rệt: hiệu suất nhận thức giảm dần và Định luật Parkinson.'
                },
                {
                  speaker: 'Professor',
                  en: 'Historical productivity analyses by Stanford economist John Pencavel demonstrated that after roughly forty-eight hours per week, hourly output plunges so steeply that a sixty-hour week generates scarcely more net value than a fifty-hour week—while error rates, rework, and sick leave climb dramatically. Meanwhile, Cyril Parkinson famously observed that "work expands so as to fill the time available for its completion": when calendars stretch across forty loosely structured hours, organizations unconsciously inflate them with recurring status meetings and performative email threads.',
                  vi: 'Phân tích năng suất lịch sử của nhà kinh tế học John Pencavel (ĐH Stanford) chứng minh sau khoảng 48 giờ/tuần, năng suất mỗi giờ lao dốc mạnh tới mức tuần làm 60 giờ tạo ra giá trị ròng hầu như không cao hơn tuần 50 giờ—trong khi tỷ lệ sai sót, làm lại và nghỉ ốm tăng vọt. Cùng lúc, Cyril Parkinson từng nhận định nổi tiếng: "công việc sẽ tự phình ra để lấp đầy quỹ thời gian sẵn có": khi lịch làm trải dài 40 giờ thiếu chặt chẽ, tổ chức vô thức lấp đầy nó bằng các cuộc họp báo cáo tiến độ lặp lại và chuỗi email hình thức.'
                },
                {
                  speaker: 'Professor',
                  en: 'Understanding these two dynamics clarifies why high-performing Nordic economies achieve higher GDP per hour worked than nations logging far longer annual hours. Sustainable competitiveness hinges not on squeezing exhausted workers into late evenings, but on stripping away low-value administrative friction and safeguarding uninterrupted deep-work blocks.',
                  vi: 'Hiểu hai động lực này lý giải vì sao các nền kinh tế Bắc Âu đạt GDP trên mỗi giờ lao động cao hơn nhiều quốc gia có tổng số giờ làm hằng năm dài hơn. Năng lực cạnh tranh bền vững không nằm ở việc vắt kiệt nhân viên vào buổi tối muộn, mà ở việc cắt bỏ rườm rà hành chính giá trị thấp và bảo vệ các khung giờ làm việc sâu không bị ngắt quãng.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'Why does nineteenth-century factory output logic fail in modern knowledge professions?',
                  options: [
                    'Knowledge workers refuse to use computer spreadsheets',
                    'Mental sharpness declines sharply past threshold hours, breaking any linear link between time spent and value created',
                    'Modern offices operate exclusively during nighttime shifts',
                    'Textile looms required higher creativity than software design'
                  ],
                  answer: 1,
                  explainVi: 'Khác với máy dệt tăng tuyến tính theo giờ, năng lực nhận thức suy giảm mạnh sau ngưỡng mệt mỏi, phá vỡ tỷ lệ thuận giữa số giờ ngồi bàn và giá trị ròng.'
                },
                {
                  qNum: 9,
                  stem: 'According to John Pencavel’s research, what happens when employees work 60 hours instead of 50 hours per week?',
                  options: [
                    'Net valuable output barely rises while errors and rework escalate',
                    'Creativity improves by twenty-five percent',
                    'Annual employee sick leave drops to zero',
                    'Hourly productivity doubles on Fridays'
                  ],
                  answer: 0,
                  explainVi: 'Tuần 60 giờ gần như không tạo thêm giá trị ròng so với 50 giờ, nhưng lỗi sai, sửa lại và nghỉ ốm tăng vọt.'
                },
                {
                  qNum: 10,
                  stem: 'What workplace behavior illustrates Parkinson’s Law in the lecture?',
                  options: [
                    'Automating routine payroll calculations with software',
                    'Filling loosely structured workweeks with redundant status meetings and performative emails',
                    'Granting two weeks of paid annual holiday',
                    'Cutting meeting durations from sixty minutes to fifteen'
                  ],
                  answer: 1,
                  explainVi: 'Lấp đầy quỹ thời gian làm việc rộng rãi bằng họp cập nhật lặp lại và chuỗi email hình thức.'
                },
                {
                  qNum: 11,
                  stem: 'Why does the professor cite high-performing Nordic economies?',
                  options: [
                    'To prove that shorter annual work hours can coexist with superior output per hour',
                    'To show that colder climates prevent office fatigue',
                    'To argue that textile manufacturing dominates Northern Europe',
                    'To criticize Nordic countries for prohibiting remote work'
                  ],
                  answer: 0,
                  explainVi: 'Chứng minh rằng tổng giờ làm thấp hơn hoàn toàn có thể đi cùng GDP/giờ lao động vượt trội.'
                },
                {
                  qNum: 12,
                  stem: 'According to the conclusion, what truly drives sustainable knowledge-sector competitiveness?',
                  options: [
                    'Extending weekday shifts past 9:00 p.m.',
                    'Eliminating low-value administrative friction and protecting focused deep-work time',
                    'Holding daily two-hour department check-ins',
                    'Paying bonuses solely based on earliest morning arrival'
                  ],
                  answer: 1,
                  explainVi: '"stripping away low-value administrative friction and safeguarding uninterrupted deep-work blocks."'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'The Four-Day Workweek: Genuine Productivity Breakthrough or Sectoral Mirage?',
        topicVi: 'Kinh tế học Lao động & Tái thiết Tổ chức',
        wordCount: 530,
        passageHtml: `
          <p><span class="para-tag">[1]</span> A century ago, when industrialist Henry Ford compressed factory schedules from six days to five without cutting daily pay, rivals predicted imminent bankruptcy. Instead, rested assembly workers made fewer costly defects, and the forty-hour week became global orthodoxy. <mark class="ev-mark" data-ev="c104r1">Now, large-scale trials across Britain, Portugal, and South Africa are testing whether a similar leap—the "100-80-100" four-day workweek, offering 100 percent pay for 80 percent hours in exchange for maintaining 100 percent output—represents the next logical evolution of work.</mark></p>

          <p><span class="para-tag">[2]</span> Preliminary outcomes from the landmark 2022–2023 UK pilot, spanning sixty-one diverse firms and nearly three thousand employees, surprised even cautious labor economists. <mark class="ev-mark" data-ev="c104r2">Ninety-two percent of participating companies elected to continue the four-day schedule after the six-month trial concluded, reporting steady or rising revenue alongside a fifty-seven-percent plunge in voluntary staff resignations and steep declines in burnout scores.</mark> <mark class="ev-mark" data-ev="c104r3">Crucially, successful firms did not squeeze forty exhausting hours into four ten-hour marathons; rather, they redesigned operations ruthlessly—canceling standing meetings lacking decision agendas, batching email checks into two daily windows, and delegating routine approvals downward.</mark></p>

          <p><span class="para-tag">[3]</span> Yet extrapolating from voluntary pilot results to entire national economies demands rigorous skepticism. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c104r4">First, self-selection bias looms large: organizations bold enough to volunteer for a four-day experiment already tended to be agile marketing agencies, software consultancies, and progressive nonprofits possessing ample operational slack to trim.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c104r5">Second, "coverage-constrained" frontline sectors—hospital emergency wards, primary schools, public bus fleets, and retail pharmacies—cannot simply compress five days of human presence into four through sharper software workflows.</mark> <span class="ins-marker">[C]</span> Delivering an uninterrupted four-day week for nurses or teachers without sacrificing patient safety or classroom hours requires hiring roughly twenty percent more staff—a fiscal hurdle many public budgets struggle to absorb. <span class="ins-marker">[D]</span></p>

          <p><span class="para-tag">[4]</span> Labor researchers also caution against a subtler internal hazard dubbed "work intensification." <mark class="ev-mark" data-ev="c104r6">In a minority of trial companies where executives announced a four-day week without pruning bloated client targets or legacy bureaucracy, employees experienced heightened weekday anxiety—skipping lunches and racing through frantic deadlines just to safeguard their Friday off.</mark> Over multiple years, hyper-compressed four-day sprints can quietly erode the very psychological <mark class="ev-mark" data-ev="c104r7">restoration</mark> the policy sought to deliver.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c104r8">These caveats do not invalidate shorter workweeks; rather, <mark class="ev-mark" data-ev="c104r9">they</mark> expose why blanket legislation rarely outperforms tailored organizational redesign.</mark> <mark class="ev-mark" data-ev="c104r10">Knowledge firms can unlock genuine four-day gains by purging performative busywork, while hospitals and schools may achieve comparable well-being through staggered nine-day fortnights, protected staffing ratios, and predictable shift rosters—proving that the future of humane productivity lies in redesigning how work works, not merely counting days on a wall calendar.</mark></p>
        `,
        questions: [
          {
            id: 'c104r1', qNum: 1, type: 'Detail',
            stem: 'What does the "100-80-100" workweek model in paragraph 1 entail?',
            options: [
              'Cutting employee salaries by twenty percent to fund an extra day off',
              'Paying full wages for eighty percent of standard hours while sustaining full productivity',
              'Working eighty hours across four days every two weeks',
              'Guaranteeing 100 percent remote work for 80 percent of factory staff'
            ],
            answer: 1, evidenceId: 'c104r1',
            explainVi: '100% lương — 80% thời lượng giờ làm — giữ vững 100% sản lượng đầu ra.'
          },
          {
            id: 'c104r2', qNum: 2, type: 'Detail',
            stem: 'Which business outcome stood out in the UK six-month trial (paragraph 2)?',
            options: [
              'Over half of participating firms abandoned the schedule after month three',
              'Voluntary employee turnover dropped by 57 percent while revenues stayed stable or grew',
              'Companies doubled the number of weekly standing meetings',
              'Average employee salaries fell across sixty-one participating firms'
            ],
            answer: 1, evidenceId: 'c104r2',
            explainVi: '92% doanh nghiệp tiếp tục duy trì mô hình; tỷ lệ tự nguyện nghỉ việc giảm 57% trong khi doanh thu giữ ổn định hoặc tăng.'
          },
          {
            id: 'c104r3', qNum: 3, type: 'Detail',
            stem: 'How did successful UK trial companies maintain output within four days?',
            options: [
              'By forcing staff to work ten exhausting hours daily without lunch breaks',
              'By eliminating agenda-less meetings, batching emails, and decentralizing routine approvals',
              'By outsourcing twenty percent of customer calls overseas',
              'By banning staff from taking annual summer vacations'
            ],
            answer: 1, evidenceId: 'c104r3',
            explainVi: 'Họ KHÔNG ép làm 10 tiếng/ngày mà tái thiết vận hành quyết liệt: bỏ họp vô bổ, gom khung giờ kiểm email và phân quyền phê duyệt.'
          },
          {
            id: 'c104r4', qNum: 4, type: 'Detail',
            stem: 'What methodological flaw ("self-selection bias") complicates generalizing the UK pilot results?',
            options: [
              'Only giant automotive factories participated in the trial',
              'Volunteer companies were disproportionately flexible knowledge firms that already had inefficient slack to trim',
              'Participating employees hid negative survey feedback from researchers',
              'The trial lasted only two weeks during winter holidays'
            ],
            answer: 1, evidenceId: 'c104r4',
            explainVi: 'Các công ty tình nguyện tham gia chủ yếu là agency, công ty phần mềm vốn đã linh hoạt và còn dư địa cắt bớt rườm rà.'
          },
          {
            id: 'c104r5', qNum: 5, type: 'Insertion',
            stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Efficiency gains achievable in a software studio do not translate effortlessly to institutions requiring continuous physical staffing."',
            options: ['[A]', '[B]', '[C]', '[D]'],
            answer: 1, evidenceId: 'c104r5',
            explainVi: 'Trước [B] nói về đặc thù các công ty phần mềm/agency; câu chèn tạo nhịp chuyển so sánh sang các tổ chức đòi hỏi nhân sự trực liên tục, mở thẳng vào câu ngay sau [B] ("Second, coverage-constrained frontline sectors—hospital emergency wards, primary schools...").'
          },
          {
            id: 'c104r6', qNum: 6, type: 'Detail',
            stem: 'Under what condition did "work intensification" harm employees in paragraph 4?',
            options: [
              'When managers trimmed client targets by twenty percent',
              'When leadership shortened the week without reducing excessive workloads or legacy bureaucracy',
              'When companies hired twenty percent additional nurses and teachers',
              'When employees took quiet Friday afternoons off'
            ],
            answer: 1, evidenceId: 'c104r6',
            explainVi: 'Khi lãnh đạo tuyên bố làm 4 ngày nhưng không cắt giảm chỉ tiêu quá tải hay thủ tục rườm rà, nhân viên phải nhịn ăn trưa chạy đua căng thẳng.'
          },
          {
            id: 'c104r7', qNum: 7, type: 'Vocab',
            stem: 'The word "restoration" in paragraph 4 is closest in meaning to ______.',
            options: ['recovery and renewal', 'commercial expansion', 'financial penalty', 'technological obsolescence'],
            answer: 0, evidenceId: 'c104r7',
            explainVi: '"Psychological restoration" = sự phục hồi và tái tạo năng lượng tâm lý ("recovery and renewal").'
          },
          {
            id: 'c104r8', qNum: 8, type: 'Reference',
            stem: 'The word "they" in paragraph 5 ("rather, they expose why...") refers to ______.',
            options: ['shorter workweeks', 'these caveats', 'knowledge firms', 'hospitals and schools'],
            answer: 1, evidenceId: 'c104r9',
            explainVi: '"These caveats do not invalidate shorter workweeks; rather, they expose..." — "they" quy chiếu về "these caveats" (những lưu ý/giới hạn đã phân tích).'
          },
          {
            id: 'c104r9', qNum: 9, type: 'Inference',
            stem: 'What does the author imply about passing a single nationwide law imposing an identical four-day week on every industry?',
            options: [
              'It is less effective than adapting schedule reforms to each sector’s operational realities',
              'It would immediately cut hospital budgets by twenty percent',
              'It is the only way to replicate Henry Ford’s historic success',
              'It would eliminate work intensification across all nonprofits'
            ],
            answer: 0, evidenceId: 'c104r8',
            explainVi: '"blanket legislation rarely outperforms tailored organizational redesign" — áp dụng đồng loạt một luật cứng kém hiệu quả hơn thiết kế phù hợp từng ngành.'
          },
          {
            id: 'c104r10', qNum: 10, type: 'Main Idea',
            stem: 'Which summary best reflects the author’s balanced conclusion in paragraph 5?',
            options: [
              'The four-day week is purely a short-lived marketing fad destined to fail',
              'Humane productivity depends on eliminating wasteful workflows and tailoring flexible schedules to sectoral needs',
              'Only software engineers deserve shorter workweeks',
              'Henry Ford’s five-day schedule should remain untouched forever'
            ],
            answer: 1, evidenceId: 'c104r10',
            explainVi: 'Cốt lõi năng suất nhân văn nằm ở tái thiết quy trình (cắt việc hình thức ở khối tri thức; lịch 9 ngày/2 tuần & định biên an toàn ở y tế/giáo dục).'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư đàm phán học thuật/chuyên môn C1 (Formal Negotiation Email • ≥150 từ • 1/3 điểm)',
          title: 'Đàm phán điều khoản chia sẻ dữ liệu & bản quyền cho Dự án Nghiên cứu Đa trung tâm',
          promptEn: `Your hospital research unit has received a draft Memorandum of Understanding (MoU) from MedNova Biotech in Singapore to collaborate on a two-year clinical outcomes study. While your leadership welcomes the partnership, two clauses need revision: Clause 5 transfers exclusive data ownership to the corporate sponsor, and Clause 8 restricts your clinicians from publishing findings for twenty-four months.

Write a formal email to Dr. Marcus Lim, Vice-President of Research at MedNova Biotech. In your email, you should:
• express enthusiasm for the joint clinical study and acknowledge MedNova’s technical contribution;
• explain clearly why Clauses 5 and 8 conflict with public-hospital ethics and academic freedom;
• propose balanced wording (joint anonymized data stewardship and a ninety-day pre-publication review window) and suggest a video call next week.`,
          outlineVi: [
            'Mở thư: Khẳng định Ban lãnh đạo bệnh viện rất trân trọng triển vọng hợp tác nghiên cứu lâm sàng 2 năm cùng MedNova Biotech.',
            'Thân thư 1: Nêu rõ hai vướng mắc pháp lý & y đức trong bản dự thảo (Điều 5 giao độc quyền dữ liệu cho nhà tài trợ đi ngược quy định bảo mật bệnh nhân công lập; Điều 8 trì hoãn công bố 24 tháng cản trở nghĩa vụ khoa học công khai).',
            'Thân thư 2: Đề xuất giải pháp dung hòa cùng có lợi (đồng quản trị dữ liệu đã ẩn danh hóa + khung rà soát bảo hộ sở hữu trí tuệ 90 ngày trước khi gửi tạp chí thay vì cấm 24 tháng) và đề nghị họp trực tuyến chốt văn bản tuần tới.',
            'Kết thư: Trân trọng thiện chí hợp tác + Yours sincerely.'
          ],
          phrases: [
            'Thank you for sharing the draft Memorandum of Understanding for our prospective joint clinical study.',
            'While our leadership enthusiastically welcomes MedNova’s analytical expertise, two clauses require refinement to align with public-hospital governance.',
            'Specifically, granting exclusive raw-data ownership under Clause 5 conflicts with...',
            'To safeguard both proprietary innovation and transparent clinical science, we respectfully propose...',
            'Would you be available for a thirty-minute video call next Tuesday to finalize the revised text?'
          ],
          modelEn: `Dear Dr. Lim,

Thank you for forwarding the draft Memorandum of Understanding for our prospective two-year clinical outcomes collaboration. Our hospital leadership warmly welcomes the partnership and deeply values the biostatistical infrastructure MedNova Biotech brings to the study.

Following review by our Ethics and Legal Committee, however, two provisions require adjustment before signature. First, Clause 5 currently assigns exclusive ownership of primary patient records to MedNova, which conflicts with national public-hospital data-protection statutes. Second, the twenty-four-month publication embargo under Clause 8 is incompatible with academic transparency, particularly should the trial uncover timely clinical safety insights.

To protect MedNova’s legitimate commercial patents while upholding public-interest science, we propose two balanced revisions: establishing joint stewardship over strictly anonymized datasets retained on encrypted hospital servers, and replacing the two-year embargo with a standard ninety-day pre-publication review window for intellectual-property clearance.

I have attached our redlined draft for your counsel’s review. Would you and your legal team be available for a brief video call next Tuesday at 2:00 p.m. (Hanoi time) to finalize the wording?

Yours sincerely,
Dr. Pham Quoc Bao
Head of Clinical Research Unit`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Ngôn ngữ thương thảo ngoại giao sắc bén nhưng mềm mỏng, lập luận cân bằng lợi ích hai bên ("protect MedNova’s legitimate commercial patents while upholding public-interest science"), ~205 từ.'
        },
        task2: {
          essayType: 'Nghị luận Đánh giá C1 (Evaluative Opinion Essay • ≥280 từ • 2/3 điểm)',
          title: 'Bằng cấp Đại học Truyền thống có đang giảm giá trị trước Chứng chỉ Kỹ năng Thực chiến?',
          promptEn: `As major technology and service firms increasingly drop university degree requirements in favor of skills-based tests and short industry certifications, some commentators predict that traditional four-year university degrees will soon lose most of their economic value.

To what extent do you agree or disagree with this prediction? Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Ghi nhận làn sóng tuyển dụng theo kỹ năng (skills-first hiring) và chứng chỉ ngắn hạn bùng nổ + Khẳng định quan điểm phân tầng: Không đồng tình rằng đại học sẽ mất giá trị cốt lõi, nhưng đồng ý rằng đại học chỉ giữ được vị thế nếu ngừng bán "tấm bằng danh nghĩa" và tập trung vào năng lực tư duy sâu mà khóa ngắn hạn không thể thay thế.',
            'Thân bài 1 — Công nhận đúng vai trò của chứng chỉ thực chiến (Concession): Trong các mảng kỹ thuật thay đổi nhanh (điện toán đám mây, phân tích dữ liệu, tiếp thị số), chứng chỉ ngắn hạn cập nhật hơn, tiết kiệm chi phí và mở cửa cơ hội công bằng cho người tự học.',
            'Thân bài 2 — Chứng minh vì sao đại học 4 năm chất lượng cao vẫn giữ giá trị không thể thay thế: Chứng chỉ dạy "cách vận hành công cụ hôm nay" (công cụ sớm lỗi thời sau 3 năm), còn giáo dục đại học thực thụ rèn năng lực tư duy liên ngành, phương pháp luận khoa học, đạo đức nghề nghiệp và mạng lưới cố vấn nghiên cứu (đặc biệt sống còn với y khoa, kỹ thuật lõi, pháp lý và lãnh đạo chiến lược).',
            'Kết bài: Tương lai không phải là sự xóa sổ đại học mà là hệ sinh thái lai — nền tảng đại học vững chắc đi kèm các chứng chỉ vi mô cập nhật suốt đời.'
          ],
          phrases: [
            'The rise of skills-first recruitment and industry micro-credentials has prompted bold forecasts that...',
            'While short certifications undeniably challenge complacent degree programs, I disagree that traditional university education is heading toward obsolescence.',
            'Admittedly, modular certifications excel where technical stacks evolve faster than university syllabi.',
            'Yet equating narrow software proficiency with holistic intellectual formation confuses immediate employability with career longevity.',
            'Ultimately, the labor market is moving not from degrees to certificates, but toward a complementary ecosystem pairing...'
          ],
          modelEn: `The proliferation of skills-first hiring initiatives and agile industry micro-credentials has prompted frequent forecasts that traditional four-year university degrees are entering irreversible economic decline. While short vocational certifications rightly challenge complacent academic programs, I strongly disagree that university education will lose its core value; rather, the two pathways serve fundamentally different stages of intellectual and professional growth.

Admittedly, the surging appeal of targeted industry certificates rests on genuine labor-market merits. In fast-moving applied domains such as cloud administration, digital marketing, or user-interface design, four-year curricula often lag behind commercial toolchains. Accredited six-month bootcamps allow motivated learners from modest financial backgrounds to demonstrate tangible portfolio competence quickly without accumulating years of tuition debt—breaking down unfair credential barriers that once excluded talented self-taught practitioners.

Nevertheless, predicting the demise of higher education conflates short-term technical proficiency with enduring analytical capacity. Specific software frameworks routinely become obsolete within half a decade; what sustains a forty-year career across successive technological disruptions is conceptual synthesis, statistical skepticism, ethical reasoning, and the ability to interrogate unfamiliar problems across disciplines. Intensive university seminars, laboratory mentorship, and sustained thesis research cultivate precisely these transferable intellectual habits—qualities indispensable not only in high-stakes professions such as medicine, civil engineering, and law, but also in senior organizational leadership. Indeed, empirical wage studies continue to show that while certificate holders enjoy brisk early earnings, university graduates pull substantially ahead in mid-career adaptability and leadership mobility.

Ultimately, framing four-year degrees and industry micro-credentials as rival substitutes creates a false dichotomy. Rather than rendering universities obsolete, skills-based hiring is compelling higher education to sharpen its rigor—paving the way for a resilient hybrid model where foundational university inquiry is continually refreshed by modular lifelong certifications.`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Tư duy phản biện kinh tế lao động sắc sảo, đối lập thuyết phục giữa "short-term technical proficiency" và "enduring analytical capacity", ~315 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about career autonomy and ambition.',
            questions: [
              { q: 'Would you prefer a four-day workweek with intense days or a relaxed five-day schedule?', sample: 'Provided workloads were genuinely streamlined rather than crammed, a four-day schedule would appeal immensely—an extra weekday morning opens priceless space for deep study, health checkups, and family errands.' },
              { q: 'How important is having a clear mentor early in one’s career?', sample: 'Invaluable. Textbooks teach technical rules, whereas a candid mentor illuminates unspoken professional judgment—how to navigate tough negotiations and learn gracefully from early missteps.' },
              { q: 'Do you think changing career fields in one’s thirties or forties should be encouraged?', sample: 'Wholeheartedly yes. With careers stretching past forty years, pivoting midlife brings fresh cross-disciplinary insights and prevents decades of quiet disengagement.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about qualifications and learning.',
            questions: [
              { q: 'Are short online professional certificates respected by employers in your field?', sample: 'Reputable, exam-proctored credentials carry solid credibility when backed by a tangible project portfolio, though employers remain skeptical of passive completion badges anyone can click through.' },
              { q: 'What single university course you took proved most useful in real life?', sample: 'Research methodology and statistics—it trained me to read data critically, spot flawed sample designs, and build structured, evidence-based arguments in every workplace report.' },
              { q: 'If you had a paid six-month sabbatical, what skill or subject would you immerse yourself in?', sample: 'I would combine advanced academic writing with applied health economics to understand how public budgets can deliver better preventative care to rural provinces.' }
            ]
          }
        ],
        part2: {
          situationEn: 'A regional technology and healthcare institute is struggling to retain experienced mid-career specialists who are leaving for higher-paying overseas firms. Leadership is choosing one retention strategy:',
          options: [
            { label: 'Option A', text: 'Combining transparent merit-based pay bands with protected weekly research time and flexible hybrid autonomy' },
            { label: 'Option B', text: 'Requiring all specialists to sign strict five-year financial penalty contracts if they resign early' },
            { label: 'Option C', text: 'Renovating the headquarters lounge with luxury espresso bars and game tables while keeping policies unchanged' }
          ],
          frameworkVi: [
            'Chọn Option A (Kết hợp khung đãi ngộ minh bạch theo năng lực với thời gian nghiên cứu chuyên môn được bảo vệ và quyền tự chủ làm việc kết hợp).',
            '2 ưu điểm C1: (1) Đánh trúng 3 động lực nội tại lớn nhất của chuyên gia giàu kinh nghiệm: công bằng đãi ngộ, cơ hội phát triển đỉnh cao chuyên môn và sự tôn trọng quyền tự chủ; (2) Tạo sức hút bền vững giúp thu hút cả nhân tài mới.',
            'Phản biện B & C: Hợp đồng phạt tài chính 5 năm tạo tâm lý bị giam cầm, làm thui chột động lực sáng tạo và khiến ứng viên giỏi tránh xa; nâng cấp quầy cà phê/phòng game chỉ là phúc lợi trang trí bề nổi không chữa được gốc rễ chảy máu chất xám.'
          ],
          modelSpeech: `When retaining seasoned mid-career specialists who hold attractive overseas offers, Option A—pairing transparent merit-based compensation with protected research time and hybrid autonomy—is unmistakably the only sustainable strategy.

Experienced experts rarely depart solely over minor salary differentials; they leave when stagnation, arbitrary promotion criteria, and bureaucratic micromanagement choke their professional growth. Guaranteeing fair pay transparency alongside dedicated weekly hours for independent research and flexible hybrid scheduling respects both their intellect and personal lives—cultivating genuine institutional loyalty.

By comparison, the other two measures risk backfiring sharply. Binding professionals to five-year financial penalty clauses breeds resentment and quiet disengagement while deterring top future applicants from signing on in the first place. Meanwhile, installing luxury espresso bars and game tables merely palliates surface aesthetics while leaving underlying career frustration untouched.

Ultimately, treating specialists as trusted partners through fair pay, intellectual space, and autonomy is the surest way to keep top talent thriving at home.`
        },
        part3: {
          centralTopic: 'The shift from lifelong single-employer careers to flexible portfolios brings mixed effects',
          nodes: {
            top: 'Expands personal autonomy & variety',
            left: 'Encourages continuous skill agility',
            right: 'Weakens pension & medical security',
            ownIdea: '[Your own idea] → Erodes deep long-term institutional mentorship'
          },
          modelSpeech: `The twentieth-century norm of joining one organization at twenty-two and retiring with a gold watch at sixty has largely given way to fluid, multi-employer and freelance career portfolios—a shift bringing both liberating opportunities and sobering trade-offs.

On the empowering side, career mobility grants professionals unprecedented autonomy to align projects with evolving family stages and intellectual curiosity rather than enduring decades of mismatched hierarchy. Navigating varied teams and industries also sharpens adaptability, compelling individuals to keep learning continuously. On the vulnerable side, fragmented employment weakens traditional employer-sponsored pensions, paid medical leave, and mortgage credit stability—concentrating economic volatility directly onto households.

To add a subtler organizational consequence of my own, rapid job-hopping can quietly erode deep, multi-year mentorship: firms hesitate to invest heavily in cultivating junior apprentices if they anticipate losing them within eighteen months.

Therefore, realizing the upside of modern work flexibility requires modernizing portable social security alongside stronger cultures of mutual investment.`,
          followUps: [
            { q: 'Does frequent job-hopping hurt an applicant’s credibility when applying for senior leadership roles?', sample: 'Moving every two to three years with clear progression of impact signals ambition, whereas switching every six months without finishing major deliverables raises valid doubts about persistence.' },
            { q: 'How should governments adapt labor laws to protect independent digital workers?', sample: 'By establishing portable social-insurance accounts funded proportionally per contract, enforcing algorithmic transparency on pay deductions, and recognizing collective bargaining rights for platform workers.' },
            { q: 'Do you believe future generations will work fewer total hours per week than people today?', sample: 'Only if productivity dividends from AI are shared equitably through collective policy; otherwise, competitive pressure historically absorbs efficiency gains into higher expectations rather than greater leisure.' }
          ]
        }
      }
    },

    // =========================================================================
    // ĐỀ C1-05: Di sản Kiến trúc, Chỉnh trang Đô thị (Gentrification) & Quyền lực Mềm
    // =========================================================================
    {
      id: 'c1-05',
      code: 'Đề C1-05',
      level: 'C1',
      targetBand: '8.5 – 10.0 (Bậc 5)',
      title: 'Di sản Kiến trúc, Chỉnh trang Phố cổ & Bản sắc Đô thị Toàn cầu hóa',
      themeVi: 'Văn hóa, Kiến trúc & Chính sách Công',
      syllabusNotesVi: [
        'Nghe hiểu C1: Nắm quy chuẩn bảo tồn kiến trúc (Part 1), tranh luận bảo tồn khu phố cổ vs thương mại hóa (Part 2) và bài giảng kiến trúc bản địa thích ứng khí hậu (Part 3).',
        'Đọc hiểu C1: Văn bản ~530 từ về "Gentrification" và bài toán giữ hồn cộng đồng trong khu phố di sản — chuẩn độ sâu cao nhất của Passage 4 VSTEP.',
        'Viết & Nói C1: Thư kiến nghị bảo tồn di sản gửi Hội đồng Nhân dân thành phố + Luận Discussion về Ngân sách công cho Nghệ thuật hàn lâm & Ngôn ngữ thiểu số; Nói Part 3 Mind-map Bản sắc trong Toàn cầu hóa.'
      ],
      listening: [
        {
          partLabel: 'Part 1 • Thông báo Di sản & Kiến trúc (Câu 1–3)',
          recordings: [
            {
              id: 'c105-l1',
              title: 'Announcement 1 — Quy chế Cải tạo Mặt tiền Khu Phố cổ Bảo tồn',
              lines: [
                {
                  speaker: 'Officer',
                  en: 'Property owners within the Grade-1 Historic Conservation Zone planning exterior facade repairs must submit architectural elevations to the Heritage Board thirty days before scaffolding is erected. Interior plumbing and electrical upgrades require no heritage clearance, provided original timber load-bearing frames and street-facing tiled roofs remain unaltered.',
                  vi: 'Chủ sở hữu nhà trong Khu Bảo tồn Phố cổ Cấp 1 dự định sửa mặt tiền bên ngoài phải nộp bản vẽ kiến trúc cho Ban Quản lý Di sản 30 ngày trước khi dựng giàn giáo. Nâng cấp điện nước nội thất không cần xin phép di sản, miễn là khung gỗ chịu lực nguyên bản và mái ngói mặt phố được giữ nguyên vẹn.'
                }
              ],
              questions: [
                {
                  qNum: 1,
                  stem: 'Which renovation requires NO clearance from the Heritage Board?',
                  options: [
                    'Replacing street-facing clay roof tiles with corrugated steel',
                    'Altering original load-bearing wooden beams',
                    'Upgrading interior electrical wiring without touching original timber frames or exterior roofs',
                    'Erecting scaffolding to repaint the historic street facade'
                  ],
                  answer: 2,
                  explainVi: 'Cải tạo điện nước nội thất không cần phép di sản với điều kiện giữ nguyên khung gỗ chịu lực và mái ngói mặt phố.'
                }
              ]
            },
            {
              id: 'c105-l2',
              title: 'Announcement 2 — Trưng bày Kiến trúc Bản địa Đông Nam Á',
              lines: [
                {
                  speaker: 'Curator',
                  en: 'Our autumn exhibition, "Cooling Without Concrete: Vernacular Architecture of Southeast Asia," opens this Friday at the Museum of Ethnology. Evening curator-led tours run every Wednesday at 6:30 p.m. and are complimentary for architecture students presenting valid IDs; audio guides in Vietnamese, English, and French are included with general admission.',
                  vi: 'Triển lãm mùa thu "Làm mát Không cần Bê tông: Kiến trúc Bản địa Đông Nam Á" khai mạc thứ Sáu này tại Bảo tàng Dân tộc học. Chuyến tham quan tối do giám tuyển dẫn dắt diễn ra mỗi thứ Tư lúc 18:30 và miễn phí cho sinh viên kiến trúc có thẻ hợp lệ; thiết bị thuyết minh tiếng Việt, Anh và Pháp đã bao gồm trong vé vào cổng phổ thông.'
                }
              ],
              questions: [
                {
                  qNum: 2,
                  stem: 'Who qualifies for free admission to Wednesday evening curator tours?',
                  options: [
                    'All foreign visitors carrying passports',
                    'Architecture students showing a valid student ID',
                    'Anyone purchasing a French audio guide',
                    'Residents living near the museum'
                  ],
                  answer: 1,
                  explainVi: '"complimentary for architecture students presenting valid IDs".'
                }
              ]
            },
            {
              id: 'c105-l3',
              title: 'Announcement 3 — Học bổng Ghi âm Lưu trữ Ngôn ngữ Thiểu số',
              lines: [
                {
                  speaker: 'Director',
                  en: 'Field linguists applying for the Endangered Languages Archival Grant should note an updated deliverable: in addition to depositing lossless audio recordings in our open university repository, grantees must co-produce an illustrated bilingual storybook with local elders for distribution to village primary schools.',
                  vi: 'Các nhà ngôn ngữ học điền dã nộp hồ sơ Quỹ Lưu trữ Ngôn ngữ Nguy cấp lưu ý hạng mục bàn giao mới: ngoài việc lưu trữ bản ghi âm chất lượng gốc tại kho mở của đại học, người nhận tài trợ phải cùng các nghệ nhân cao tuổi địa phương biên soạn một cuốn truyện tranh song ngữ phát cho trường tiểu học bản làng.'
                }
              ],
              questions: [
                {
                  qNum: 3,
                  stem: 'What new requirement has been added to the Endangered Languages Archival Grant?',
                  options: [
                    'Translating recordings exclusively into French',
                    'Co-creating an illustrated bilingual storybook with elders for local primary schools',
                    'Charging subscription fees to access the university audio archive',
                    'Restricting fieldwork strictly to coastal cities'
                  ],
                  answer: 1,
                  explainVi: 'Yêu cầu mới: phối hợp cùng các bậc cao niên biên soạn truyện tranh song ngữ tặng trường tiểu học địa phương.'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 2 • Hội thoại phản biện Đô thị (Câu 4–7)',
          recordings: [
            {
              id: 'c105-l4',
              title: 'Conversation — Tái thiết Khu Nhà máy Dệt Cổ 100 Tuổi thành Không gian Sáng tạo',
              lines: [
                {
                  speaker: 'Man',
                  en: 'Chi, the city council just shortlisted two proposals for the abandoned 1924 brick textile factory beside the river. A real-estate consortium wants to demolish it completely and erect three forty-story luxury condominiums, promising substantial land-auction revenue.',
                  vi: 'Chi ơi, hội đồng thành phố vừa chốt 2 phương án vào vòng cuối cho nhà máy dệt gạch đỏ xây từ năm 1924 bị bỏ hoang bên bờ sông. Một liên danh bất động sản muốn phá bỏ hoàn toàn để xây 3 tòa chung cư cao cấp 40 tầng, hứa hẹn mang lại nguồn thu đấu giá đất khổng lồ.'
                },
                {
                  speaker: 'Woman',
                  en: 'Short-term land revenue is tempting, yet once you bulldoze a century-old industrial landmark with soaring saw-tooth skylights, no budget on earth can ever recreate its authenticity. What is the second proposal?',
                  vi: 'Nguồn thu đất ngắn hạn rất hấp dẫn, nhưng một khi ủi phẳng công trình di sản công nghiệp trăm năm với hệ mái răng cưa đón sáng trời cao vút đó, chẳng ngân sách nào trên đời dựng lại được chất nguyên bản. Phương án thứ hai là gì?'
                },
                {
                  speaker: 'Man',
                  en: 'An adaptive-reuse cultural district—preserving the brick shells to house a public design library, artisan studios, affordable indie bookshops, and a riverside performance courtyard. Skeptics on the finance committee worry it will become a permanent tax drain needing annual subsidies.',
                  vi: 'Một tổ hợp văn hóa tái sử dụng thích ứng—giữ nguyên vỏ gạch cổ để đặt thư viện thiết kế công cộng, xưởng nghệ nhân, hiệu sách độc lập giá mềm và sân biểu diễn ven sông. Những người hoài nghi trong ủy ban tài chính lo ngại nó sẽ thành gánh nặng ngân sách cần trợ cấp hằng năm.'
                },
                {
                  speaker: 'Woman',
                  en: 'That financial fear is easy to address through cross-subsidization! Look at Taipei’s Songshan Cultural Park or London’s Tate Modern: leasing twenty-five percent of the complex to boutique architecture offices and riverside restaurants generates steady commercial rent that fully funds free public galleries and subsidized artisan workshops—creating enduring cultural prestige and tourism revenue without erasing urban memory.',
                  vi: 'Nỗi lo tài chính đó hoàn toàn giải quyết được bằng cơ chế trợ giá chéo! Hãy nhìn Công viên Văn hóa Tùng Sơn ở Đài Bắc hay Tate Modern ở London: cho thuê 25% diện tích cho văn phòng kiến trúc và nhà hàng ven sông tạo dòng tiền thuê ổn định nuôi trọn các phòng trưng bày miễn phí và xưởng nghệ nhân trợ giá—vừa tạo vị thế văn hóa, doanh thu du lịch bền lâu mà không xóa sổ ký ức đô thị.'
                }
              ],
              questions: [
                {
                  qNum: 4,
                  stem: 'What attracts some city officials to the real-estate consortium’s proposal?',
                  options: [
                    'It preserves the factory’s 1924 brick skylights',
                    'It promises high short-term revenue from auctioning the riverside land',
                    'It includes a free public design library on the ground floor',
                    'It prevents foreign tourists from visiting the riverfront'
                  ],
                  answer: 1,
                  explainVi: 'Hứa hẹn nguồn thu đấu giá đất lớn trong ngắn hạn ("substantial land-auction revenue").'
                },
                {
                  qNum: 5,
                  stem: 'What concern has the finance committee raised about the adaptive-reuse cultural proposal?',
                  options: [
                    'The old brick walls are completely impossible to reinforce',
                    'It might require ongoing public subsidies every year to cover operating costs',
                    'Local artists have refused to rent riverside studios',
                    'Forty-story apartments are prohibited near rivers'
                  ],
                  answer: 1,
                  explainVi: 'Lo ngại tổ hợp văn hóa sẽ trở thành gánh nặng ngân sách ("a permanent tax drain needing annual subsidies").'
                },
                {
                  qNum: 6,
                  stem: 'How does Chi propose making the heritage cultural district financially self-sustaining?',
                  options: [
                    'Charging steep entrance tickets for the public library',
                    'Using commercial rents from boutique offices and restaurants in 25% of the space to fund free cultural zones',
                    'Selling half the land to build a forty-story tower',
                    'Relying exclusively on international charity donations'
                  ],
                  answer: 1,
                  explainVi: 'Cơ chế trợ giá chéo (cross-subsidization): trích 25% diện tích cho thuê thương mại chọn lọc để nuôi toàn bộ không gian nghệ thuật miễn phí.'
                },
                {
                  qNum: 7,
                  stem: 'Why does Chi cite Songshan Cultural Park and Tate Modern?',
                  options: [
                    'To prove that brick factories are cheaper to demolish than renovate',
                    'To provide real-world proof that adaptive heritage reuse can succeed both culturally and commercially',
                    'To argue that Taipei and London lack luxury apartments',
                    'To show that public libraries should close on weekends'
                  ],
                  answer: 1,
                  explainVi: 'Dẫn chứng thực tế chứng minh tái sử dụng di sản công nghiệp vừa thành công về bản sắc văn hóa vừa tự chủ tài chính.'
                }
              ]
            }
          ]
        },
        {
          partLabel: 'Part 3 • Bài giảng Nhân học Kiến trúc C1 (Câu 8–12)',
          recordings: [
            {
              id: 'c105-l5',
              title: 'Lecture — Trí tuệ Khí hậu trong Kiến trúc Bản địa Nhiệt đới (Passive Vernacular Wisdom)',
              lines: [
                {
                  speaker: 'Professor',
                  en: 'Walk through the financial skyline of almost any tropical metropolis today and you encounter sealed glass-curtain skyscrapers cloned straight from temperate climates like Chicago or Frankfurt. Under fierce equatorial sunshine, those all-glass towers function like vertical greenhouses—trapping intense solar radiation and devouring colossal megawatts of mechanical air conditioning merely to remain habitable.',
                  vi: 'Dạo qua đường chân trời tài chính của hầu hết các đại đô thị nhiệt đới ngày nay, bạn sẽ thấy những tòa nhà chọc trời bọc kính kín mít sao chép nguyên xi từ vùng ôn đới như Chicago hay Frankfurt. Dưới nắng gắt xích đạo, các tháp kính ấy hoạt động như nhà kính thẳng đứng—giữ chặt bức xạ mặt trời và ngốn hàng megawatt điện điều hòa chỉ để có thể ở được.'
                },
                {
                  speaker: 'Professor',
                  en: 'Long before mechanical compressors existed, vernacular builders across Vietnam, Malaysia, and southern China perfected passive bioclimatic engineering through centuries of empirical trial. Traditional courtyard tube houses paired deep overhanging tiled eaves to block high midday sun, porous terracotta breeze-blocks and wooden louvered shutters to channel prevailing monsoon drafts, and shaded central lightwells with water basins that cooled rising warm air via natural stack ventilation.',
                  vi: 'Từ rất lâu trước khi máy nén điều hòa ra đời, các nghệ nhân xây dựng bản địa tại Việt Nam, Malaysia và Hoa Nam đã hoàn thiện kỹ thuật sinh khí hậu thụ động qua hàng thế kỷ thử nghiệm thực tế. Nhà ống sân trong truyền thống kết hợp mái ngói đua rộng chắn nắng trưa gay gắt, gạch bông gió đất nung cùng cửa chớp gỗ đón gió mùa, và giếng trời râm mát kèm bể nước giúp làm mát luồng khí nóng bốc lên qua thông gió ống khói tự nhiên.'
                },
                {
                  speaker: 'Professor',
                  en: 'Contemporary green architects are not advocating nostalgic wooden huts; rather, they are translating those passive thermodynamic principles into twenty-first-century materials—double-skin perforated facades, recessed planted balconies, and thermal-chimney atriums that slash building cooling energy by forty to sixty percent while reconnecting urban dwellers with breeze, daylight, and regional aesthetic identity.',
                  vi: 'Các kiến trúc sư xanh đương đại không kêu gọi quay về nhà tranh hoài cổ; đúng hơn, họ chuyển ngữ các nguyên lý nhiệt động lực thụ động đó sang vật liệu thế kỷ 21—mặt đứng hai lớp đục lỗ, ban công cây xanh lùi sâu và giếng trời ống khói nhiệt giúp cắt giảm 40–60% điện năng làm mát đồng thời kết nối lại cư dân đô thị với gió trời, ánh sáng tự nhiên và bản sắc thẩm mỹ bản địa.'
                }
              ],
              questions: [
                {
                  qNum: 8,
                  stem: 'Why does the professor compare tropical glass-curtain skyscrapers to "vertical greenhouses"?',
                  options: [
                    'They grow organic vegetables on every office balcony',
                    'Sealed glass exteriors trap intense solar heat, forcing massive air-conditioning energy use',
                    'Their green-tinted windows block natural daylight completely',
                    'They require wooden frames imported from Chicago'
                  ],
                  answer: 1,
                  explainVi: 'Tháp kính kín mít giữ nhiệt bức xạ mạnh dưới nắng nhiệt đới, ngốn lượng điện điều hòa khổng lồ.'
                },
                {
                  qNum: 9,
                  stem: 'How did traditional courtyard houses cool indoor spaces without electricity?',
                  options: [
                    'Through overhanging eaves, louvered shutters, breeze-blocks, and shaded water-cooled lightwells',
                    'By sealing windows airtight with thick glass sheets',
                    'By building underground concrete bunkers beneath rivers',
                    'By painting roofs shiny metallic black'
                  ],
                  answer: 0,
                  explainVi: 'Kết hợp mái đua sâu chắn nắng, cửa chớp gỗ, gạch bông gió và giếng trời kèm bể nước tạo thông gió đối lưu tự nhiên.'
                },
                {
                  qNum: 10,
                  stem: 'How are modern green architects applying vernacular principles today?',
                  options: [
                    'By banning high-rise buildings across Southeast Asia',
                    'By adapting passive cooling physics into modern perforated facades, recessed green balconies, and thermal atriums',
                    'By rebuilding historical palaces strictly from antique timber',
                    'By removing all windows from commercial towers'
                  ],
                  answer: 1,
                  explainVi: 'Chuyển hóa nguyên lý nhiệt động lực truyền thống sang ngôn ngữ kiến trúc hiện đại (mặt đứng 2 lớp, ban công cây lùi sâu, ống khói nhiệt).'
                },
                {
                  qNum: 11,
                  stem: 'By how much can modern bioclimatic designs cut building cooling energy according to the lecture?',
                  options: ['5 to 10 percent', '15 to 20 percent', '40 to 60 percent', 'Exactly 100 percent'],
                  answer: 2,
                  explainVi: '"slash building cooling energy by forty to sixty percent".'
                },
                {
                  qNum: 12,
                  stem: 'What dual benefit do contemporary bioclimatic buildings deliver beyond energy savings?',
                  options: [
                    'Cheaper imported glass and faster elevator speeds',
                    'Restoring human connection to natural airflow, daylight, and distinctive regional identity',
                    'Eliminating the need for urban parks altogether',
                    'Making every tropical skyline look identical to Frankfurt'
                  ],
                  answer: 1,
                  explainVi: 'Vừa tiết kiệm 40–60% điện làm mát, vừa kết nối con người với gió tự nhiên, ánh sáng và bản sắc thẩm mỹ vùng miền.'
                }
              ]
            }
          ]
        }
      ],
      reading: {
        title: 'Museumification or Living Soul? Navigating Gentrification in Historic Urban Quarters',
        topicVi: 'Đô thị học, Bảo tồn Di sản & Công bằng Xã hội',
        wordCount: 535,
        passageHtml: `
          <p><span class="para-tag">[1]</span> Across historic districts from Kyoto and Lisbon to Hoi An and Hanoi’s Old Quarter, municipal preservation has scored an undeniable architectural triumph: crumbling merchant townhouses once slated for demolition have been meticulously restored, power cables buried underground, and cobblestone lanes transformed into pedestrian promenades. <mark class="ev-mark" data-ev="c105r1">Yet urban geographers increasingly document a bitter paradox trailing behind successful restoration: the very charm that attracts boutique hotels and global tourists frequently prices out the multigenerational families whose daily crafts and customs originally endowed those streets with soul.</mark></p>

          <p><span class="para-tag">[2]</span> Sociologists analyze this displacement through the lens of "heritage gentrification." <mark class="ev-mark" data-ev="c105r2">Once a historic quarter earns international acclaim, speculative real-estate investment drives commercial leases and property taxes skyward within a few seasons.</mark> Neighborhood tailors, traditional medicine apothecaries, hardware shops, and family noodle stalls—businesses operating on modest local margins—cannot match the rents offered by international coffee chains, souvenir boutiques, or short-term vacation-rental operators. <mark class="ev-mark" data-ev="c105r3">Gradually, a bustling residential ecosystem hollows out into a "museumified" stage set: impeccably photographed by day, eerily deserted after tour buses depart at dusk.</mark></p>

          <p><span class="para-tag">[3]</span> Preserving stone facades while losing living inhabitants fundamentally misunderstands what makes historic cities resilient. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c105r4">As urbanist Jane Jacobs famously demonstrated, street safety, cultural continuity, and civic warmth depend on "eyes on the street"—ordinary elders sweeping doorsteps, children walking to neighborhood primary schools, and shopkeepers exchanging daily gossip.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c105r5">Ironically, over-commercialized tourist enclaves often defeat their own economic premise: discerning travelers eventually grow weary of identical magnet stalls and manicured shells devoid of authentic local rhythm.</mark> <span class="ins-marker">[C]</span> Once local schools close for lack of resident children, reversing demographic hollowing becomes exceedingly difficult. <span class="ins-marker">[D]</span></p>

          <p><span class="para-tag">[4]</span> Encouragingly, several heritage municipalities are proving that architectural revival need not entail social eviction. <mark class="ev-mark" data-ev="c105r6">In Vienna and Bologna, city authorities deploy "community land trusts" and long-term commercial rent caps reserved specifically for legacy artisans, neighborhood grocers, and residential families—shielding everyday livelihoods from speculative spikes.</mark> Simultaneously, regulating short-term holiday apartment conversions and dedicating a share of tourist hotel levies to subsidize structural roof repairs for low-income homeowners ensures original residents share directly in preservation’s <mark class="ev-mark" data-ev="c105r7">windfall</mark> rather than fleeing <mark class="ev-mark" data-ev="c105r8">it</mark>.</p>

          <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c105r9">Ultimately, historic conservation faces a clear ethical choice between curating inanimate backdrops for transient visitors and sustaining living neighborhoods for citizens.</mark> <mark class="ev-mark" data-ev="c105r10">Cities that pair brick-and-mortar restoration with equitable housing protections keep their oldest streets vibrant, unscripted, and genuinely welcoming—to residents and travelers alike.</mark></p>
        `,
        questions: [
          {
            id: 'c105r1', qNum: 1, type: 'Detail',
            stem: 'What paradox of historic district restoration is presented in paragraph 1?',
            options: [
              'Restoring old townhouses destroys underground electricity cables',
              'Architectural revival attracts tourism and capital that inadvertently push out the long-term families who gave the district its living character',
              'Tourists dislike cobblestone pedestrian lanes in historic Asian quarters',
              'Municipal governments refuse to repair crumbling facades'
            ],
            answer: 1, evidenceId: 'c105r1',
            explainVi: 'Chính sự hồi sinh kiến trúc thu hút khách sạn và du lịch lại đẩy giá lên cao khiến các gia đình cư dân nhiều thế hệ tạo nên linh hồn khu phố phải rời đi.'
          },
          {
            id: 'c105r2', qNum: 2, type: 'Detail',
            stem: 'How does "heritage gentrification" alter the commercial mix of historic quarters (paragraph 2)?',
            options: [
              'Traditional apothecaries and family eateries outbid global coffee chains',
              'Soaring rents driven by real-estate speculation replace modest local trades with chain cafes, souvenir shops, and holiday rentals',
              'Municipalities ban international visitors from renting apartments',
              'Property taxes drop steeply after a district wins international acclaim'
            ],
            answer: 1, evidenceId: 'c105r2',
            explainVi: 'Đầu cơ bất động sản đẩy tiền thuê tăng vọt, đánh bật tiệm may, hiệu thuốc bắc, quán ăn gia đình và thay bằng chuỗi cà phê, cửa hàng lưu niệm.'
          },
          {
            id: 'c105r3', qNum: 3, type: 'Vocab',
            stem: 'What does the author mean by describing a hollowed-out historic district as a "museumified stage set" (paragraph 2)?',
            options: [
              'A thriving center for contemporary museum research',
              'A visually polished shell curated for daytime photos but emptied of genuine everyday residential life',
              'An outdoor theater staging traditional folk operas every night',
              'A protected archeological dig closed to pedestrians'
            ],
            answer: 1, evidenceId: 'c105r3',
            explainVi: 'Phim trường "bảo tàng hóa": đẹp hoàn hảo để chụp ảnh ban ngày nhưng vắng lặng vô hồn khi xe du lịch rời đi lúc tối.'
          },
          {
            id: 'c105r4', qNum: 4, type: 'Detail',
            stem: 'According to Jane Jacobs’s principle cited in paragraph 3, what sustains authentic street safety and vitality?',
            options: [
              'Installing surveillance cameras on every souvenir boutique',
              'Active daily presence of ordinary residents, elders, children, and local shopkeepers',
              'Restricting historic streets strictly to daytime tour buses',
              'Replacing primary schools with luxury boutique hotels'
            ],
            answer: 1, evidenceId: 'c105r4',
            explainVi: 'Khái niệm "eyes on the street": sự hiện diện sống động hằng ngày của người dân thường, cụ già quét bậc thềm, trẻ em đi học và chủ tiệm bản địa.'
          },
          {
            id: 'c105r5', qNum: 5, type: 'Insertion',
            stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"When those everyday routines vanish, historic lanes lose not only their civic warmth, but eventually their appeal to visitors as well."',
            options: ['[A]', '[B]', '[C]', '[D]'],
            answer: 1, evidenceId: 'c105r5',
            explainVi: 'Trước [B] mô tả các sinh hoạt thường nhật ("ordinary elders sweeping... children walking..."); câu chèn nối bằng "When those everyday routines vanish... lose their appeal to visitors as well" dẫn trực tiếp sang câu sau [B] ("Ironically, over-commercialized tourist enclaves often defeat their own economic premise...").'
          },
          {
            id: 'c105r6', qNum: 6, type: 'Detail',
            stem: 'Which policy instruments have Vienna and Bologna used to keep original artisans and families in historic centers?',
            options: [
              'Demolishing heritage buildings to build cheaper suburban malls',
              'Community land trusts and targeted commercial rent caps protecting legacy trades and residents',
              'Banning tourists from taking photographs after 5:00 p.m.',
              'Transferring ownership of historic homes to vacation-rental platforms'
            ],
            answer: 1, evidenceId: 'c105r6',
            explainVi: 'Dùng quỹ đất cộng đồng ("community land trusts") và trần giá thuê thương mại dài hạn dành riêng cho nghệ nhân lâu năm, cửa hàng tạp hóa địa phương và hộ dân.'
          },
          {
            id: 'c105r7', qNum: 7, type: 'Vocab',
            stem: 'The word "windfall" in paragraph 4 is closest in meaning to ______.',
            options: ['financial gain or bonanza', 'destructive storm', 'architectural flaw', 'legal prohibition'],
            answer: 0, evidenceId: 'c105r7',
            explainVi: '"Preservation’s windfall" = khoản lợi ích tài chính dồi dào sinh ra từ quá trình bảo tồn và du lịch.'
          },
          {
            id: 'c105r8', qNum: 8, type: 'Reference',
            stem: 'The word "it" at the end of paragraph 4 ("rather than fleeing it") refers to ______.',
            options: ['a tourist hotel levy', 'preservation’s windfall (the economic boom from restoration)', 'a structural roof repair', 'a community land trust'],
            answer: 1, evidenceId: 'c105r8',
            explainVi: 'Trích thuế du lịch hỗ trợ sửa mái nhà cho hộ thu nhập thấp giúp cư dân gốc được hưởng chung thành quả kinh tế ("share directly in preservation’s windfall") thay vì phải chạy trốn khỏi nó.'
          },
          {
            id: 'c105r9', qNum: 9, type: 'Attitude',
            stem: 'What best describes the author’s tone in paragraph 5?',
            options: [
              'Pessimistic that gentrification can ever be regulated',
              'Principled and constructive, urging equitable housing safeguards alongside physical restoration',
              'Hostile toward all international tourism in historic cities',
              'Indifferent to whether local residents stay or relocate'
            ],
            answer: 1, evidenceId: 'c105r9',
            explainVi: 'Lập trường nhân văn và mang tính xây dựng cao: đặt rõ lựa chọn đạo đức và chỉ ra rằng bảo vệ nhà ở công bằng giúp phố cổ sống động cho cả cư dân lẫn du khách.'
          },
          {
            id: 'c105r10', qNum: 10, type: 'Main Idea',
            stem: 'Which title best encapsulates the central thesis of the passage?',
            options: [
              'Why Cobblestone Streets Increase Urban Maintenance Costs',
              'Protecting Both Historic Architecture and Living Communities Against Displacement',
              'How Luxury Hotels Revitalize Deserted Industrial Suburbs',
              'The Economic Triumph of Short-Term Vacation Rentals'
            ],
            answer: 1, evidenceId: 'c105r10',
            explainVi: 'Xuyên suốt toàn bài: bảo tồn di sản đích thực phải bảo vệ cả công trình kiến trúc lẫn cộng đồng cư dân sống trong đó khỏi làn sóng đẩy đuổi do tăng giá thuê.'
          }
        ]
      },
      writing: {
        task1: {
          register: 'Thư kiến nghị Công dân C1 (Formal Civic Petition Letter • ≥150 từ • 1/3 điểm)',
          title: 'Kiến nghị Bảo tồn Rạp chiếu phim Cổ 1938 trước Dự án Phá dỡ Xây Trung tâm Thương mại',
          promptEn: `Your City Council is considering a private developer’s request to demolish the historic 1938 Lotus Cinema—a beloved Art Deco landmark in the city center—to construct an underground parking garage and luxury shopping mall.

Write a formal letter to the Chairperson of the City Council. In your letter, you should:
• articulate the architectural and civic-memory value of the 1938 Lotus Cinema;
• argue why demolishing it for another shopping mall is shortsighted both culturally and economically;
• propose an adaptive-reuse compromise (preserving the facade and main hall as an independent arts cinema and cultural café while locating commercial retail on an adjacent empty lot).`,
          outlineVi: [
            'Mở thư: Viết với tư cách cư dân và hội viên Hội Kiến trúc Đô thị kiến nghị bảo tồn Rạp Sen 1938 trước kỳ họp Hội đồng Nhân dân sắp tới.',
            'Thân thư 1: Khẳng định giá trị kiến trúc Art Deco nhiệt đới hiếm có và vai trò neo giữ ký ức tập thể 3 thế hệ người dân; chỉ ra khu trung tâm đã dư thừa mặt bằng trung tâm thương mại nên phá di sản không thể phục hồi là thiển cận.',
            'Thân thư 2: Đề xuất phương án dung hòa tái sử dụng thích ứng (giữ nguyên mặt tiền và khán phòng chính làm rạp phim nghệ thuật, không gian triển lãm & cà phê văn hóa tự chủ thu chi; chuyển bãi xe và khối thương mại mới sang khu đất trống kế cận).',
            'Kết thư: Đề nghị tổ chức phiên điều trần tham vấn công chúng + Yours faithfully.'
          ],
          phrases: [
            'I am writing as a long-term resident and urban-design researcher to respectfully urge the City Council to reconsider...',
            'Constructed in 1938, the Lotus Cinema is far more than aging masonry; it embodies...',
            'Plausible as short-term commercial leasing may appear, sacrificing an irreplaceable landmark for yet another retail mall is profoundly shortsighted.',
            'Happily, heritage preservation and downtown vitality need not be mutually exclusive.',
            'I respectfully urge the Council to convene an open public hearing before any demolition permit is granted.'
          ],
          modelEn: `Dear Chairperson of the City Council,

I am writing as a longtime resident and urban heritage researcher to respectfully urge the Council to reject the proposed demolition of the 1938 Lotus Cinema in favor of adaptive preservation.

Designed in rare tropical Art Deco style with shaded verandas and hand-cast geometric plasterwork, the Lotus Cinema represents far more than aging masonry: for nearly nine decades, it has anchored our city’s collective civic memory across three generations. Plausible as the developer’s short-term commercial projections may appear, sacrificing an irreplaceable architectural landmark for yet another luxury shopping mall—in a downtown district already grappling with vacant retail floors—would prove both culturally impoverished and economically shortsighted.

Happily, heritage stewardship and commercial revitalization represent a false dichotomy. Rather than bulldozing the structure, the city could partner with cultural foundations to restore the historic facade and auditorium as a self-sustaining independent film house, archival gallery, and book café, while directing new parking and retail construction onto the vacant municipal parcel two blocks east. Comparable adaptive-reuse projects across Asia have demonstrated that authentic cultural landmarks drive far steadier foot traffic and international prestige than generic glass malls.

I respectfully encourage the Council to hold an open public consultation before issuing any demolition clearance.

Yours faithfully,
Nguyen Thu Ha`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Ngôn ngữ kiến nghị công dân hào sảng, sắc bén nhưng đầy tính xây dựng với giải pháp đất thay thế thực tế ("the vacant municipal parcel two blocks east"), ~215 từ.'
        },
        task2: {
          essayType: 'Thảo luận 2 chiều & Đánh giá C1 (Discussion & Opinion Essay • ≥280 từ • 2/3 điểm)',
          title: 'Ngân sách Nhà nước có nên tài trợ cho Nghệ thuật Hàn lâm và Bảo tồn Ngôn ngữ Thiểu số?',
          promptEn: `Some taxpayers argue that governments with limited budgets should stop funding classical arts, public museums, and minority-language preservation, redirecting every cent exclusively to hospitals, roads, and schools. Others contend that public patronage of culture and linguistic diversity is indispensable to a healthy nation.

Discuss both viewpoints and present your own reasoned position. Write at least 250 words.`,
          outlineVi: [
            'Mở bài: Đặt vấn đề tranh luận về phân bổ ngân sách tài khóa hữu hạn giữa hạ tầng thiết yếu (y tế, giáo dục, đường sá) và tài trợ văn hóa/ngôn ngữ thiểu số + Quan điểm C1 rõ ràng: Không nên đặt hai lĩnh vực ở thế triệt tiêu nhau (false dichotomy); trong khi y tế và giáo dục đương nhiên giữ tỷ trọng lớn nhất, một tỷ lệ ngân sách khiêm tốn nhưng ổn định cho nghệ thuật và ngôn ngữ nguy cấp là hoàn toàn không thể thiếu.',
            'Thân bài 1 — Phân tích lý lẽ của phe ưu tiên hạ tầng vật chất (View 1): Ngân sách công luôn hữu hạn; khi bệnh viện tuyến huyện quá tải hoặc đường nông thôn xuống cấp, người dân dễ bức xúc nếu thấy chi tiền lớn cho các nhà hát hàn lâm vốn chỉ một nhóm nhỏ giới thượng lưu lui tới.',
            'Thân bài 2 — Phân tích lý lẽ của phe bảo vệ tài trợ văn hóa & quan điểm tác giả (View 2 + Opinion): Thị trường tự do chỉ nuôi sống giải trí thương mại ăn khách tức thì, không bao giờ tự bảo tồn được ngôn ngữ bản địa hay di sản nhạc cổ (mất một ngôn ngữ là mất vĩnh viễn kho tri thức thực vật, lịch sử và thế giới quan nhân loại); thực tế ngân sách văn hóa thường chỉ chiếm dưới 1% chi tiêu công nhưng lại tạo quyền lực mềm, du lịch chiều sâu và sự gắn kết tinh thần dân tộc → Cần quản trị minh bạch, mở cửa bảo tàng miễn phí cho học sinh thay vì cắt bỏ.',
            'Kết bài: Khẳng định hạ tầng nuôi sống thể xác, còn văn hóa và ngôn ngữ nuôi dưỡng linh hồn cộng đồng — cả hai đều xứng đáng có vị trí tương xứng trong ngân sách quốc gia.'
          ],
          phrases: [
            'Deciding how to allocate finite public revenue inevitably sparks intense debate between immediate material needs and cultural stewardship.',
            'Those demanding an end to state arts subsidies raise an understandable utilitarian concern.',
            'Nevertheless, treating healthcare and cultural preservation as mutually exclusive adversaries creates a false dichotomy.',
            'Left entirely to commercial market forces, non-profit heritage and endangered minority languages face silent extinction.',
            'In conclusion, while essential clinical and educational infrastructure must command the lion’s share of taxation, modest public patronage of culture remains vital...'
          ],
          modelEn: `Deciding how to allocate finite public revenue inevitably sparks tension between urgent material infrastructure and long-term cultural stewardship. While critics argue that state funds should flow exclusively toward hospitals, highways, and schools, others insist that public patronage of the arts and endangered languages is essential to national vitality. Although core healthcare and education must unquestionably command the lion’s share of budgets, I firmly believe that modest, well-governed state funding for culture remains indispensable.

Opponents of cultural subsidies advance an understandable utilitarian case. In developing and wealthy nations alike, overcrowded clinics, underpaid rural teachers, and aging drainage systems represent tangible daily hardships. Taxpayers understandably bristle when public funds appear to subsidize elite opera houses or prestigious exhibitions patronized predominantly by affluent urban audiences. From a strictly short-term fiscal perspective, redirecting arts grants toward essential public utilities seems intuitively fairer and more pragmatic.

Nevertheless, pitting hospitals against heritage creates a false dichotomy that misunderstands both public finance and market failure. In reality, cultural and linguistic preservation typically absorbs less than one percent of national budgets—trimming it would scarcely resolve structural healthcare deficits, yet cutting it would inflict irreversible cultural loss. Commercial markets excel at funding blockbuster entertainment, but they will never profitably sustain endangered indigenous languages, folk polyphony, or non-commercial archival museums. Once a minority tongue vanishes for lack of bilingual schooling and documentation, humanity permanently forfeits centuries of ecological wisdom, oral history, and unique cognitive perspectives. Furthermore, accessible public museums, free regional libraries, and flourishing creative arts nurture civic empathy, project enduring international soft power, and anchor high-value cultural tourism that repays initial public investment many times over.

In conclusion, the proper remedy for elitist arts spending is democratic reform—ensuring free student access and regional distribution—rather than abolition. Just as roads and clinics sustain a nation’s physical survival, shared cultural memory and linguistic diversity sustain the meaning of that survival.`,
          rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Cấu trúc lập luận sắc bén đẳng cấp quốc tế, chỉ ra "tỷ trọng dưới 1%" (fiscal realism) và "thất bại thị trường" (market failure) trong bảo tồn ngôn ngữ thiểu số, kết bài đầy âm hưởng triết lý, ~325 từ.'
        }
      },
      speaking: {
        part1: [
          {
            topicEn: 'Let’s talk about architecture and city aesthetics.',
            questions: [
              { q: 'Do you feel more drawn to historic architecture or sleek modern skyscrapers?', sample: 'I am far more drawn to human-scale historic quarters—weathered yellow plaster walls, shaded balconies, and tiled courtyards carry quiet warmth and texture that uniform glass towers rarely match.' },
              { q: 'Is there a particular old building in Vietnam you hope will always be preserved?', sample: 'Hanoi’s Long Bien Bridge and the centuries-old wooden shophouses of Hoi An—both embody remarkable engineering resilience and unmistakable historical character.' },
              { q: 'How does the visual beauty of a neighborhood affect people’s daily mood?', sample: 'Profoundly. Walking past mature trees, harmonious facades, and lively street cafés subtly calms nervous tension compared to commuting along gray, treeless concrete expressways.' }
            ]
          },
          {
            topicEn: 'Now, let’s talk about languages and cultural memory.',
            questions: [
              { q: 'Why does the disappearance of a small ethnic language matter to the wider world?', sample: 'Every language encodes distinct ecological knowledge, poetry, and ways of framing human relationships; losing one narrows humanity’s collective intellectual library permanently.' },
              { q: 'Do you think globalization is making young people less interested in local history?', sample: 'Not necessarily—many Vietnamese Gen-Z creators now use short documentaries, modern fashion, and graphic novels to revive imperial history and folk painting with fresh pride.' },
              { q: 'What museum or cultural exhibition left the strongest impression on you?', sample: 'The Vietnam Museum of Ethnology impressed me deeply because its full-scale outdoor communal houses let visitors step physically inside architectural traditions from fifty-four ethnic communities.' }
            ]
          }
        ],
        part2: {
          situationEn: 'A historic riverside quarter in your city is being revitalized to boost cultural tourism while keeping the neighborhood livable for local residents. Three management strategies are proposed:',
          options: [
            { label: 'Option A', text: 'A mixed-stewardship model capping commercial chain shops, subsidizing legacy artisan rents, and opening weekend pedestrian craft markets' },
            { label: 'Option B', text: 'Turning the entire quarter into a gated ticketed theme park operated by one private resort corporation' },
            { label: 'Option C', text: 'Leaving the district completely unregulated so market forces decide which historic buildings stay or get rebuilt' }
          ],
          frameworkVi: [
            'Chọn Option A (Mô hình quản trị hỗn hợp: giới hạn chuỗi thương hiệu đại trà, trợ giá thuê cho nghệ nhân bản địa và mở chợ thủ công đi bộ cuối tuần).',
            '2 ưu điểm C1: (1) Giữ trọn sức sống thật của cư dân bản địa lẫn bản sắc kiến trúc, chống "bảo tàng hóa" vô hồn; (2) Mang lại trải nghiệm chân thực khiến du khách chất lượng cao quay lại nhiều lần và nguồn thu chảy thẳng vào cộng đồng.',
            'Phản biện B & C: Giao thành công viên bán vé khép kín biến di sản sống thành sân khấu thương mại giả tạo và đẩy dân gốc ra ngoài; buông lỏng hoàn toàn cho thị trường sẽ dẫn đến phá dỡ nhà cổ, đồng hóa thành chuỗi cửa hàng rập khuôn mất sạch sức hút.'
          ],
          modelSpeech: `Revitalizing a historic riverside quarter requires protecting the delicate alchemy between architectural beauty and living community life. Seen through that lens, Option A—a mixed-stewardship model that curbs generic retail chains, supports legacy artisan rents, and hosts lively weekend pedestrian craft markets—is far and away the wisest path.

Two clear strengths elevate this strategy. First, safeguarding affordable spaces for longtime families and traditional craftspeople preserves the authentic human rhythm—daily street life, local eateries, and real workshops—that discerning visitors travel thousands of miles to experience. Second, pedestrianized weekend craft markets channel tourism earnings directly to neighborhood artisans rather than distant corporate shareholders.

Neither alternative protects long-term value. Converting a living quarter into a gated, ticketed theme park evicts ordinary neighbors and reduces genuine heritage to a sterile commercial backdrop. At the opposite extreme, leaving development entirely unregulated invites speculative demolition and cookie-cutter chains that erase the district’s distinctive character within a decade.

Therefore, balanced public-community stewardship sustains both living heritage and enduring economic prosperity.`
        },
        part3: {
          centralTopic: 'Preserving local cultural identity matters deeply in an age of globalization',
          nodes: {
            top: 'Anchors collective belonging & pride',
            left: 'Protects linguistic & artistic diversity',
            right: 'Distinguishes nations in global tourism',
            ownIdea: '[Your own idea] → Inspires climate-smart modern design'
          },
          modelSpeech: `As global digital platforms and multinational franchises make city skylines and consumer habits look increasingly interchangeable, intentionally preserving local cultural identity has become more vital than ever.

First, shared traditions, culinary rituals, and historic streetscapes anchor psychological belonging, grounding citizens amidst rapid socioeconomic upheaval. Second, safeguarding regional dialects, folk music, and indigenous crafts preserves irreplaceable artistic and ecological diversity that global monoculture cannot replicate. Third, from an economic standpoint, unmistakable local character is a country’s strongest asset in high-value cultural tourism and international soft power—travelers seek Hanoi’s tiled alleys or Hue’s culinary refinement precisely because they cannot be duplicated elsewhere.

Adding a practical dimension of my own, vernacular heritage frequently inspires climate-smart contemporary innovation: ancient Vietnamese passive-cooling courtyard houses and natural botanical dyes offer proven blueprints for sustainable twenty-first-century architecture and fashion.

Ultimately, embracing global connectivity does not require erasing local roots; the most confident modern societies engage the world precisely from the strength of their own distinct identity.`,
          followUps: [
            { q: 'Can cultural traditions change to fit modern gender equality and lifestyles without losing authenticity?', sample: 'Absolutely—living cultures have always evolved ethically. Keeping the warmth of family reunions while sharing holiday cooking equally among men and women strengthens tradition rather than betraying it.' },
            { q: 'How can young Vietnamese artists make traditional arts appealing to global audiences?', sample: 'By mastering authentic foundational motifs—like silk lacquer, ca tru vocals, or bamboo craftsmanship—and fusing them boldly with contemporary cinema, minimalist industrial design, and interactive digital storytelling.' },
            { q: 'Is learning English widely a threat to the richness of a nation’s mother tongue?', sample: 'Not when national literature, clear media journalism, and bilingual education remain strong. True multilingualism widens intellectual horizons while deepening appreciation for the subtle beauty of one’s own native language.' }
          ]
        }
      }
    }
  ];

  if (Array.isArray(window.VSTEP_EXAMS_C1)) {
    window.VSTEP_EXAMS_C1 = window.VSTEP_EXAMS_C1.concat(MORE_C1);
  } else {
    window.VSTEP_EXAMS_C1 = MORE_C1;
  }
})();
