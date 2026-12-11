/* ==========================================================================
   VSTEP C1 PRACTICE EXAMS (Part A: Đề C1-01, C1-02, C1-03)
   Bám sát 100% Đề cương thi VSTEP Bậc 5 (8.5–10.0) — Quyết định 729/QĐ-BGDĐT
   Độ khó phân hóa cao: Suy luận sâu, Thái độ/Hàm ý, Chèn câu [A][B][C][D],
   Nghị luận phản biện đa tầng & Diễn đạt học thuật tinh xác.
   ========================================================================== */

window.VSTEP_EXAMS_C1 = [
  // =========================================================================
  // ĐỀ C1-01: Trí tuệ Nhân tạo, Thiên kiến Thuật toán & Đạo đức Tri thức
  // =========================================================================
  {
    id: 'c1-01',
    code: 'Đề C1-01',
    level: 'C1',
    targetBand: '8.5 – 9.5 (Bậc 5)',
    title: 'Trí tuệ Nhân tạo, Thiên kiến Thuật toán & Đánh giá Năng lực Tri thức',
    themeVi: 'Công nghệ Cao & Đạo đức Học thuật',
    syllabusNotesVi: [
      'Nghe hiểu C1: Xử lý thông báo hội nghị khoa học có nhiều điều kiện lồng ghép (Part 1), tranh luận đạo đức dữ liệu (Part 2) và bài giảng phân tích thiên kiến thuật toán (Part 3).',
      'Đọc hiểu C1: Văn bản học thuật ~515 từ về đánh giá năng lực thời AI với câu hỏi Inference, Rhetorical Purpose, Author Attitude & Sentence Insertion [A][B][C][D].',
      'Viết & Nói C1: Thư kiến nghị học thuật gửi Hội đồng Khoa học (Register chuẩn) + Luận Evaluative C1 (≥280 từ) có đảo ngữ nhượng bộ & lập luận phản biện sâu.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo học thuật (Câu 1–3)',
        recordings: [
          {
            id: 'c101-l1',
            title: 'Announcement 1 — Quy định công bố sử dụng AI cho Tạp chí Khoa học',
            lines: [
              {
                speaker: 'Editor',
                en: 'Contributors submitting manuscripts to the Asia-Pacific Journal of Bioethics must now include a standardized AI Disclosure Statement prior to peer review. Using generative tools strictly for grammar proofreading or formatting tables is permissible if declared; however, listing an AI model as a co-author or submitting synthetic data without raw experimental logs will trigger immediate desk rejection.',
                vi: 'Tác giả gửi bản thảo tới Tạp chí Đạo đức Sinh học Châu Á - Thái Bình Dương nay bắt buộc đính kèm Tuyên bố Minh bạch AI trước vòng phản biện kín. Dùng công cụ tạo sinh thuần túy để hiệu đính ngữ pháp hoặc định dạng bảng được phép nếu khai báo rõ; tuy nhiên, ghi mô hình AI làm đồng tác giả hoặc nộp dữ liệu mô phỏng thiếu nhật ký thực nghiệm gốc sẽ bị từ chối ngay tại bàn biên tập.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'Under the journal’s new policy, which use of generative AI is acceptable?',
                options: [
                  'Credit-sharing with an AI system listed as a co-author',
                  'Generating synthetic clinical records without original lab logs',
                  'Polishing grammatical phrasing provided the usage is formally disclosed',
                  'Submitting unverified literature summaries without notifying editors'
                ],
                answer: 2,
                explainVi: 'Chỉ cho phép dùng để rà lỗi ngữ pháp/định dạng bảng với điều kiện phải khai báo minh bạch ("permissible if declared").'
              }
            ]
          },
          {
            id: 'c101-l2',
            title: 'Announcement 2 — Cấp quyền truy cập cụm máy chủ tính toán',
            lines: [
              {
                speaker: 'Administrator',
                en: 'Doctoral fellows requesting high-performance GPU hours on Cluster Orion for the spring cycle should note a procedural revision. Rather than allocating quotas on a first-come, first-served basis, the Review Board will prioritize reproducible codebases that have passed a preliminary efficiency benchmark on local nodes before March 12.',
                vi: 'Nghiên cứu sinh đề nghị cấp giờ GPU hiệu năng cao trên Cụm Orion học kỳ xuân lưu ý thay đổi quy trình. Thay vì phân bổ theo thứ tự nộp trước được trước, Hội đồng sẽ ưu tiên các mã nguồn có thể tái lập và đã vượt qua bài kiểm chuẩn hiệu suất trên nút máy cục bộ trước ngày 12/03.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'How will GPU computing hours on Cluster Orion now be awarded?',
                options: [
                  'Strictly in the order applications arrive',
                  'Exclusively to first-year undergraduate teams',
                  'Based on reproducible code that clears an efficiency test before March 12',
                  'Equally split among all departments without review'
                ],
                answer: 2,
                explainVi: 'Bỏ cơ chế "first-come, first-served", chuyển sang ưu tiên mã nguồn tái lập được và vượt qua bài kiểm chuẩn hiệu suất trước 12/03.'
              }
            ]
          },
          {
            id: 'c101-l3',
            title: 'Announcement 3 — Phiên hội thảo đối thoại Chính sách Số',
            lines: [
              {
                speaker: 'Moderator',
                en: 'Before our keynote debate on algorithmic governance begins, please note that the session operates under the Chatham House Rule. Attendees are free to reference insights shared today in public briefings, provided neither the speaker’s identity nor their institutional affiliation is revealed without explicit written consent.',
                vi: 'Trước khi phiên tranh luận về quản trị thuật toán bắt đầu, xin lưu ý phiên họp áp dụng Quy tắc Chatham House. Đại biểu được tự do dẫn lại các nhận định chia sẻ hôm nay trong báo cáo công khai, với điều kiện không tiết lộ danh tính diễn giả hay cơ quan của họ nếu chưa có văn bản chấp thuận.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'What restriction does the Chatham House Rule impose on attendees?',
                options: [
                  'No notes or summaries may ever leave the conference room',
                  'Ideas may be cited publicly, but speakers and their organizations must remain anonymous unless consent is given',
                  'Only journalists with press badges may ask questions',
                  'Audio recordings must be posted online within twenty-four hours'
                ],
                answer: 1,
                explainVi: 'Được dẫn lại nội dung nhận định công khai, nhưng không được nêu danh tính hay cơ quan của người phát ngôn nếu chưa được đồng ý bằng văn bản.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại chuyên sâu (Câu 4–7)',
        recordings: [
          {
            id: 'c101-l4',
            title: 'Conversation — Thẩm định phần mềm AI sàng lọc X-quang tại Bệnh viện Đa khoa',
            lines: [
              {
                speaker: 'Woman',
                en: 'Dr. Hung, I finished reviewing the vendor’s validation brochure for that chest X-ray triage AI. They report ninety-six percent diagnostic accuracy on their European hospital dataset—pretty impressive at first glance.',
                vi: 'Thưa TS. Hùng, tôi vừa xem xong báo cáo thẩm định của hãng cho phần mềm AI phân loại phim X-quang ngực. Họ báo cáo độ chính xác chẩn đoán 96% trên tập dữ liệu bệnh viện châu Âu—thoạt nhìn rất ấn tượng.'
              },
              {
                speaker: 'Man',
                en: 'Impressive in Lisbon or Zurich, perhaps—but look closely at the patient demographics and scanner models listed in the appendix. Over eighty percent of their training images came from brand-new digital radiography units, whereas our provincial satellite clinics still operate older analog-to-digital machines with higher background noise.',
                vi: 'Ấn tượng ở Lisbon hay Zurich đấy—nhưng hãy xem kỹ nhân khẩu học bệnh nhân và dòng máy chụp ở phần phụ lục. Hơn 80% ảnh huấn luyện lấy từ máy X-quang kỹ thuật số đời mới, trong khi các phòng khám vệ tinh tuyến tỉnh của ta vẫn dùng máy đời cũ có độ nhiễu nền cao hơn.'
              },
              {
                speaker: 'Woman',
                en: 'Exactly what I suspected—domain shift! Plus, tuberculosis prevalence in Southeast Asia differs markedly from Western Europe, so false negatives on atypical lesions could carry grave clinical consequences.',
                vi: 'Đúng như tôi nghi ngờ—sự lệch miền dữ liệu (domain shift)! Thêm nữa, tỷ lệ lao phổi ở Đông Nam Á khác biệt rõ rệt so với Tây Âu, nên âm tính giả ở các tổn thương không điển hình có thể gây hậu quả lâm sàng nghiêm trọng.'
              },
              {
                speaker: 'Man',
                en: 'We shouldn’t reject the tool outright, though, because nighttime emergency workloads are brutal. Let’s negotiate a six-month "shadow-mode" trial: the AI flags scans silently in the background without altering treatment while our senior radiologists benchmark its real-world sensitivity on local images before we commit a cent.',
                vi: 'Tuy nhiên, ta cũng không nên gạt bỏ công cụ ngay, vì áp lực trực cấp cứu đêm rất nặng. Hãy đàm phán chạy thử "chế độ ẩn" (shadow-mode) trong 6 tháng: AI chạy ngầm đánh dấu phim mà không can thiệp phác đồ để các bác sĩ chẩn đoán hình ảnh giàu kinh nghiệm kiểm chuẩn độ nhạy thực tế trên phim địa phương trước khi chi một đồng nào.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'Why is Dr. Hung cautious about the vendor’s 96-percent accuracy claim?',
                options: [
                  'The vendor refused to share any European hospital figures',
                  'The AI was trained predominantly on newer scanners unlike those in local satellite clinics',
                  'European radiologists disagreed on how to read chest scans',
                  'The software takes thirty minutes to process each image'
                ],
                answer: 1,
                explainVi: 'Hơn 80% ảnh huấn luyện đến từ máy chụp đời mới, khác biệt hoàn toàn về độ nhiễu nền với thiết bị tại các phòng khám vệ tinh tuyến tỉnh.'
              },
              {
                qNum: 5,
                stem: 'What additional regional risk does the woman identify?',
                options: [
                  'Higher electricity tariffs during nighttime emergency shifts',
                  'Differences in local disease prevalence such as tuberculosis increasing the risk of missed atypical cases',
                  'Insufficient English proficiency among hospital receptionists',
                  'Incompatible file formats across European laptops'
                ],
                answer: 1,
                explainVi: 'Tỷ lệ lưu hành lao phổi ở Đông Nam Á khác Tây Âu, làm tăng nguy cơ âm tính giả trên các tổn thương không điển hình.'
              },
              {
                qNum: 6,
                stem: 'How does the proposed "shadow-mode" trial protect patient safety?',
                options: [
                  'It limits AI screening strictly to healthy volunteer athletes',
                  'The AI operates silently without influencing treatment while senior doctors verify its local accuracy',
                  'Patients sign waivers allowing software to replace overnight doctors',
                  'It sends every scan to Zurich for manual double-checking'
                ],
                answer: 1,
                explainVi: '"the AI flags scans silently in the background without altering treatment while our senior radiologists benchmark its real-world sensitivity".'
              },
              {
                qNum: 7,
                stem: 'What best describes the speakers’ overall stance toward adopting clinical AI?',
                options: [
                  'Unconditionally enthusiastic',
                  'Categorically opposed to all automation',
                  'Pragmatically skeptical—open to adoption only after rigorous local validation',
                  'Indifferent as long as the vendor offers a discount'
                ],
                answer: 2,
                explainVi: 'Thái độ C1 chuẩn xác: thận trọng thực tế (không bác bỏ mù quáng vì cần giảm tải trực đêm, nhưng kiên quyết kiểm chuẩn nội địa trước khi mua).'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng đại học C1 (Câu 8–12)',
        recordings: [
          {
            id: 'c101-l5',
            title: 'Lecture — Thiên kiến Tự động hóa (Automation Bias) & Bẫy Tin tưởng Mù quáng',
            lines: [
              {
                speaker: 'Professor',
                en: 'Engineers originally envisioned human-AI collaboration as a foolproof safety net: machines would process vast datasets swiftly while vigilant human experts caught occasional algorithmic blunders. Yet empirical trials in aviation cockpits, financial auditing, and medical triage reveal an unsettling paradox termed automation bias.',
                vi: 'Các kỹ sư ban đầu hình dung sự phối hợp người–AI như tấm lưới an toàn tuyệt đối: máy xử lý dữ liệu khổng lồ còn chuyên gia con người cảnh giác bắt các lỗi thuật toán. Thế nhưng thực nghiệm trong buồng lái hàng không, kiểm toán tài chính và phân loại y khoa lại bộc lộ một nghịch lý đáng ngại gọi là thiên kiến tự động hóa.'
              },
              {
                speaker: 'Professor',
                en: 'Human cognition is evolutionarily wired to conserve mental energy. Once an automated system demonstrates ninety-percent reliability over several weeks, operators unconsciously stop cross-checking primary evidence—gradually slipping from active decision-makers into passive "rubber-stampers" who override their own accurate intuition whenever the screen flashes a confident recommendation.',
                vi: 'Nhận thức con người được tiến hóa để tiết kiệm năng lượng tinh thần. Một khi hệ thống tự động đạt độ tin cậy 90% suốt vài tuần, người vận hành vô thức ngừng kiểm tra chéo dữ liệu gốc—dần trượt từ người ra quyết định chủ động sang người "đóng dấu thụ động", thậm chí gạt bỏ trực giác đúng đắn của chính mình khi màn hình hiện khuyến nghị đầy tự tin.'
              },
              {
                speaker: 'Professor',
                en: 'Crucially, adding a simple warning banner—"AI may make mistakes"—barely dents this effect. What genuinely restores critical vigilance is "cognitive forcing": requiring the human expert to commit to a preliminary hypothesis before the AI reveals its suggestion, and displaying calibrated uncertainty intervals rather than a single authoritative verdict.',
                vi: 'Điều cốt lõi là thêm một dòng cảnh báo đơn giản—"AI có thể mắc lỗi"—gần như không làm suy chuyển hiệu ứng này. Thứ thực sự khôi phục sự tỉnh táo phản biện là "cưỡng bức nhận thức chủ động" (cognitive forcing): buộc chuyên gia ghi nhận giả thuyết sơ bộ trước khi AI hiển thị gợi ý, đồng thời trình bày khoảng bất định được hiệu chuẩn thay vì một phán quyết tuyệt đối.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What original expectation about human-AI teamwork does automation bias undermine?',
                options: [
                  'That computers calculate faster than human beings',
                  'That human oversight will consistently catch occasional algorithmic errors',
                  'That aviation pilots enjoy reading printed flight manuals',
                  'That automated systems require regular software patches'
                ],
                answer: 1,
                explainVi: 'Kỳ vọng ban đầu rằng con người sẽ luôn tỉnh táo bắt lỗi máy bị sụp đổ bởi thiên kiến tự động hóa.'
              },
              {
                qNum: 9,
                stem: 'Why do experienced professionals turn into passive "rubber-stampers" over time?',
                options: [
                  'Software locks them out of viewing original patient files',
                  'Consistent high accuracy lulls energy-conserving human minds into suspending independent verification',
                  'Managers penalize operators who disagree with automated scores',
                  'Screen fonts make primary evidence too small to read'
                ],
                answer: 1,
                explainVi: 'Độ chính xác ~90% kéo dài ru ngủ cơ chế tiết kiệm năng lượng của não, khiến chuyên gia ngừng kiểm tra chéo bằng chứng gốc.'
              },
              {
                qNum: 10,
                stem: 'What does the professor say about placing a generic "AI may make mistakes" disclaimer on screen?',
                options: [
                  'It completely eliminates automation bias in hospitals',
                  'It has minimal real impact on reducing over-reliance',
                  'It slows aviation response times dangerously',
                  'It encourages operators to switch off AI permanently'
                ],
                answer: 1,
                explainVi: '"barely dents this effect" = hầu như không làm giảm đáng kể hiệu ứng ỷ lại.'
              },
              {
                qNum: 11,
                stem: 'How does "cognitive forcing" strengthen independent human judgment?',
                options: [
                  'By hiding raw data until the machine finishes diagnosing',
                  'By requiring experts to form their own initial assessment before seeing the AI’s output',
                  'By increasing the frequency of loud alarm chimes',
                  'By restricting AI usage to junior trainees only'
                ],
                answer: 1,
                explainVi: 'Yêu cầu chuyên gia chốt nhận định sơ bộ trước khi AI hiện kết quả giúp giữ vững tư duy độc lập.'
              },
              {
                qNum: 12,
                stem: 'Why should AI interfaces display uncertainty intervals instead of a single verdict?',
                options: [
                  'To shorten software development budgets',
                  'To avoid projecting false certainty that discourages critical scrutiny',
                  'To confuse unauthorized external hackers',
                  'To meet printing layout standards in financial reports'
                ],
                answer: 1,
                explainVi: 'Hiển thị khoảng bất định được hiệu chuẩn giúp tránh vẻ "phán quyết tuyệt đối" dễ khiến con người tin mù quáng.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Rethinking Merit and Authorship: Academic Assessment in the Era of Generative Models',
      topicVi: 'Triết lý Giáo dục Đại học & Công nghệ Tạo sinh',
      wordCount: 525,
      passageHtml: `
        <p><span class="para-tag">[1]</span> For more than a century, the unsupervised take-home essay functioned as higher education’s gold standard for verifying intellectual maturity. Submitting three thousand words of coherent prose was treated as transparent proxy evidence that a student had wrestled with primary texts, synthesized rival theories, and refined an argument through iterative drafting. <mark class="ev-mark" data-ev="c101r1">Large language models have shattered that implicit equation: polished, grammatically immaculate essays can now be conjured in twelve seconds, severing the traditional link between the final artifact and the cognitive struggle that once produced it.</mark></p>

        <p><span class="para-tag">[2]</span> Initial institutional reactions oscillated between two equally fragile extremes. <mark class="ev-mark" data-ev="c101r2">Some faculties rushed to deploy commercial "AI detectors," only to confront mounting empirical evidence that such classifiers generate alarming false-positive rates—disproportionately flagging clear, formulaic prose written by diligent non-native English speakers.</mark> Others retreated wholesale to timed, closed-book handwritten examinations, a nostalgic remedy that curbs digital cheating yet poorly measures how modern scholars actually research, verify citations, and revise complex policy briefs over several weeks.</p>

        <p><span class="para-tag">[3]</span> Assessment theorists increasingly argue that the crisis merely exposes a flaw predating artificial intelligence: over-indexing on finished products while rendering the intellectual process invisible. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c101r3">When grades hinge exclusively on a pristine PDF uploaded at midnight, students face perverse incentives to outsource messy thinking.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c101r4">A more resilient architecture—termed "process-transparent assessment"—evaluates staged research logs, annotated bibliographies documenting dead-end hypotheses, and brief ten-minute oral defenses in which undergraduates explain why they rejected alternative frameworks.</mark> <span class="ins-marker">[C]</span> Remarkably, even a five-minute conversational probe effortlessly distinguishes a scholar who genuinely internalized an argument from a passive prompt-copier. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Crucially, redesigning evaluation does not entail banishing computational assistants from classrooms. <mark class="ev-mark" data-ev="c101r5">Just as pocket calculators neither destroyed mathematics nor excused children from grasping arithmetic principles, generative models invite faculties to bifurcate coursework deliberately.</mark> Foundational seminars preserve unassisted writing and live analytical drills so students build core <mark class="ev-mark" data-ev="c101r6">fluency</mark> without crutches; upper-level capstones then integrate AI openly, grading students on how rigorously <mark class="ev-mark" data-ev="c101r7">they</mark> audit hallucinated claims, interrogate algorithmic framing, and add empirical fieldwork that no statistical model can fabricate.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c101r8">Implementing oral defenses and staged portfolios undeniably demands institutional courage, as bloated seminar ratios leave overburdened lecturers scarce hours for individualized dialogue.</mark> <mark class="ev-mark" data-ev="c101r9">Yet clinging to obsolete policing software while ignoring structural teaching loads is a losing arms race.</mark> <mark class="ev-mark" data-ev="c101r10">Ultimately, the rise of fluent machines compels universities to reclaim their deepest mandate—not certifying who can assemble plausible paragraphs, but cultivating independent minds capable of questioning, verifying, and standing publicly behind their own reasoning.</mark></p>
      `,
      questions: [
        {
          id: 'c101r1', qNum: 1, type: 'Detail',
          stem: 'According to paragraph 1, what fundamental assumption about take-home essays have large language models broken?',
          options: [
            'That essays must exceed three thousand words to be rigorous',
            'That polished written output automatically proves the author underwent deep cognitive effort',
            'That university students prefer printed libraries over online journals',
            'That grammatical accuracy matters more than theoretical originality'
          ],
          answer: 1, evidenceId: 'c101r1',
          explainVi: 'Mô hình ngôn ngữ lớn phá vỡ mối liên hệ mặc định giữa "sản phẩm văn bản bóng bẩy" và "quá trình vật lộn nhận thức của người viết".'
        },
        {
          id: 'c101r2', qNum: 2, type: 'Detail',
          stem: 'Why did commercial AI-detection software prove ethically problematic in paragraph 2?',
          options: [
            'It failed to detect text generated in under twelve seconds',
            'It frequently misidentified authentic writing—especially by non-native English students—as machine-generated',
            'It violated university copyright rules on published textbooks',
            'It could only scan handwritten examination booklets'
          ],
          answer: 1, evidenceId: 'c101r2',
          explainVi: 'Phần mềm phát hiện AI tạo tỷ lệ dương tính giả đáng báo động, đặc biệt quy chụp oan văn phong mạch lạc của sinh viên không phải bản xứ.'
        },
        {
          id: 'c101r3', qNum: 3, type: 'Inference',
          stem: 'What criticism does paragraph 2 imply about returning exclusively to timed, closed-book handwritten exams?',
          options: [
            'Students can still smuggle language models into exam rooms easily',
            'While reducing cheating, timed exams poorly reflect real-world scholarly research and multi-week revision',
            'Handwritten prose takes too long for professors to decipher accurately',
            'Closed-book tests discriminate against native English speakers'
          ],
          answer: 1, evidenceId: 'c101r2',
          explainVi: 'Thi viết tay đóng sách ngăn gian lận số nhưng lại kém tương thích với cách học giả hiện đại nghiên cứu, kiểm chứng trích dẫn và hiệu đính dài ngày.'
        },
        {
          id: 'c101r4', qNum: 4, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Reversing that incentive requires making the messy evolution of thought itself the central object of evaluation."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'c101r4',
          explainVi: 'Trước [B] nói về động cơ sai lệch ("perverse incentives to outsource messy thinking"); câu chèn bắt nối chính xác bằng "Reversing that incentive requires making the messy evolution of thought..." dẫn sang giải pháp "process-transparent assessment" ngay sau [B].'
        },
        {
          id: 'c101r5', qNum: 5, type: 'Purpose',
          stem: 'Why does the author invoke "pocket calculators" in paragraph 4?',
          options: [
            'To argue that mathematical equations are simpler than academic essays',
            'To illustrate how education can separate foundational skill-building from later tool-assisted advanced work',
            'To prove that banning calculators improved university graduation rates',
            'To suggest that humanities professors lack quantitative training'
          ],
          answer: 1, evidenceId: 'c101r5',
          explainVi: 'Phép loại suy với máy tính bỏ túi minh họa mô hình tách 2 tầng: nền tảng làm không công cụ để rèn nội lực, bậc cao tích hợp công cụ để thẩm định và giải bài toán phức tạp.'
        },
        {
          id: 'c101r6', qNum: 6, type: 'Vocab',
          stem: 'In paragraph 4, the word "bifurcate" (as seen in "bifurcate coursework deliberately") is closest in meaning to ______.',
          options: ['divide into two distinct tracks', 'abandon permanently', 'merge randomly', 'outsource commercially'],
          answer: 0, evidenceId: 'c101r5',
          explainVi: '"Bifurcate" (từ học thuật C1, tiền tố bi- = hai) nghĩa là chia tách chủ đích thành hai nhánh riêng biệt (cơ sở không dùng AI vs nâng cao dùng AI có kiểm định).'
        },
        {
          id: 'c101r7', qNum: 7, type: 'Reference',
          stem: 'The word "they" in paragraph 4 refers to ______.',
          options: ['generative models', 'foundational seminars', 'students', 'hallucinated claims'],
          answer: 2, evidenceId: 'c101r7',
          explainVi: '"grading students on how rigorously they audit hallucinated claims..." — "they" quy chiếu về sinh viên (students).'
        },
        {
          id: 'c101r8', qNum: 8, type: 'Detail',
          stem: 'What structural barrier complicates adopting oral defenses and staged portfolios (paragraph 5)?',
          options: [
            'Students universally refuse to speak aloud during examinations',
            'Oversized class ratios leave lecturers too little time for individualized assessment',
            'Oral examinations cannot be graded using clear rubrics',
            'Universities lack microphones in seminar rooms'
          ],
          answer: 1, evidenceId: 'c101r8',
          explainVi: 'Sĩ số lớp quá đông ("bloated seminar ratios") khiến giảng viên quá tải thiếu quỹ giờ đối thoại từng sinh viên.'
        },
        {
          id: 'c101r9', qNum: 9, type: 'Attitude',
          stem: 'How does the author view continuing to invest primarily in AI-policing detection software?',
          options: [
            'As a futile arms race that dodges necessary structural teaching reforms',
            'As the most cost-effective long-term shield for academic integrity',
            'As an unavoidable compromise until calculators improve',
            'As a fair measure welcomed by non-native scholars'
          ],
          answer: 0, evidenceId: 'c101r9',
          explainVi: 'Tác giả gọi đó là "a losing arms race" (cuộc chạy đua vũ trang cầm chắc thất bại) né tránh bài toán cấu trúc sĩ số và đổi mới đánh giá.'
        },
        {
          id: 'c101r10', qNum: 10, type: 'Main Idea',
          stem: 'What is the overarching thesis of the passage?',
          options: [
            'Universities should eliminate written assignments across all degree programs',
            'Generative AI compels higher education to replace product-only grading with process-transparent, critical assessment',
            'Commercial AI detectors should be calibrated specifically for non-native writers',
            'Handwritten examinations remain the sole reliable indicator of scholarly merit'
          ],
          answer: 1, evidenceId: 'c101r10',
          explainVi: 'Luận điểm xuyên suốt: AI buộc đại học chuyển từ chấm sản phẩm cuối cùng sang đánh giá minh bạch quá trình, kết hợp vấn đáp và kiểm định phản biện.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư kiến nghị học thuật C1 (Formal Proposal Letter • ≥150 từ • 1/3 điểm)',
        title: 'Đề xuất Khung Minh bạch sử dụng AI cho Luận văn Sau đại học gửi Hội đồng Khoa học',
        promptEn: `You are a postgraduate representative on your university’s Faculty of Social Sciences. Recently, inconsistent departmental rules on generative AI have caused confusion—some supervisors permit grammar-checking tools while others ban all digital editing outright.

Write a formal letter to the Chair of the Academic Senate, Professor Jonathan Wells. In your letter, you should:
• outline the ambiguity postgraduate students currently face;
• propose a three-tier AI transparency guideline distinguishing prohibited drafting from permitted language editing;
• suggest hosting a joint faculty-student workshop to finalize the policy before the next thesis cycle.`,
        outlineVi: [
          'Mở thư: Xác lập tư cách đại diện học viên sau đại học + nêu mục đích đề xuất quy chế AI thống nhất toàn khoa.',
          'Thân thư 1: Nêu hệ lụy của sự thiếu nhất quán (học viên không bản xứ lo bị phạt oan khi dùng công cụ sửa ngữ pháp, gây bất bình đẳng giữa các nhóm hướng dẫn).',
          'Thân thư 2: Đề xuất khung 3 tầng rõ ràng (Tầng 1 cấm AI viết thay luận điểm/số liệu; Tầng 2 cho phép rà soát diễn đạt/định dạng có khai báo; Tầng 3 khuyến khích vấn đáp bảo vệ lập luận) + đề nghị tổ chức tọa đàm thầy-trò chốt văn bản trước kỳ luận văn mới.',
          'Kết thư: Sẵn sàng gửi bản dự thảo chi tiết + Yours sincerely.'
        ],
        phrases: [
          'I am writing in my capacity as postgraduate representative to respectfully propose...',
          'At present, divergent interpretations among supervisors have created considerable anxiety...',
          'To replace ambiguity with fairness, we propose a transparent three-tier framework...',
          'Concurrently, convening a joint faculty-student roundtable prior to the autumn intake...',
          'Should the Senate find this initiative constructive, I would gladly circulate a concise draft.'
        ],
        modelEn: `Dear Professor Wells,

I am writing in my capacity as postgraduate representative for the Faculty of Social Sciences to respectfully propose a unified institutional guideline governing generative AI in thesis preparation.

At present, divergent informal practices among supervisors have created considerable uncertainty. While some advisors encourage non-native researchers to use digital tools strictly for grammatical proofreading, others prohibit any algorithmic assistance altogether—leaving candidates anxious about inadvertent misconduct and unequal standards across research groups.

To replace ambiguity with academic fairness, we recommend adopting a concise three-tier disclosure framework. Tier One would explicitly prohibit delegating conceptual arguments, literature synthesis, or empirical data to automated models. Tier Two would permit declared use of editing tools solely for syntax refinement and bibliography formatting, logged in a mandatory methodology appendix. Tier Three would pair written submissions with brief supervisory oral checkpoints verifying genuine conceptual ownership.

Before finalizing any regulation, convening a joint faculty-student consultation workshop next month would help ensure broad consensus ahead of the upcoming thesis cycle. Should the Senate find this proposal constructive, I would be pleased to submit our preliminary briefing note.

Yours sincerely,
Quang Minh Le`,
        rubricVi: 'Đạt chuẩn C1 (9.0–9.5): Văn phong học thuật chuẩn mực ("in my capacity as", "inadvertent misconduct", "Should the Senate find..."), bố cục chính sách 3 tầng sắc sảo, ~195 từ.'
      },
      task2: {
        essayType: 'Nghị luận Đánh giá C1 (Evaluative Opinion Essay • ≥280 từ • 2/3 điểm)',
        title: 'Liệu việc tự động hóa các tác vụ trí thức có làm xói mòn năng lực tư duy độc lập của con người?',
        promptEn: `As artificial intelligence systems increasingly draft legal memos, diagnose medical scans, and synthesize academic research, some thinkers warn that widespread cognitive automation will gradually weaken humanity’s capacity for deep, independent judgment.

To what extent do you agree or disagree with this warning? Support your argument with nuanced reasoning and concrete examples. Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Đặt vấn đề tự động hóa không chỉ thay thế lao động cơ bắp mà đang tiến vào lãnh địa phán đoán chuyên môn + Luận điểm C1 phân tầng: Đồng tình rằng rủi ro "teo cơ nhận thức" là hoàn toàn có thật nếu sử dụng thụ động, NHƯNG đây là hệ quả của thiết kế quy trình sai lầm chứ không phải định mệnh tất yếu của công nghệ.',
          'Thân bài 1 — Chứng minh nguy cơ có thật (Thiên kiến tự động hóa & đứt gãy đào tạo thế hệ kế cận): Khi chuyên gia mới bỏ qua giai đoạn tự soạn thảo sơ bộ hay tự đọc phim cơ bản, họ mất nền tảng thực hành để nhận ra sai sót tinh vi của máy (ví dụ: thực tập sinh y khoa/luật sư phụ thuộc tóm tắt tự động).',
          'Thân bài 2 — Lý giải vì sao tư duy con người vẫn có thể vươn tầm cao hơn nếu kiểm soát đúng cách: Tách biệt việc tự động hóa thao tác cơ học nhàm chán (tra cứu văn bản, chuẩn hóa dữ liệu) khỏi quyền ra quyết định cốt lõi; áp dụng quy chuẩn "tư duy trước, đối chiếu AI sau" giúp chuyên gia dành băng thông cho đạo đức, chiến lược và sáng tạo liên ngành.',
          'Kết bài: Chốt thông điệp sắc bén — trí tuệ con người chỉ suy yếu khi ta dùng AI làm cái nạng thay thế nỗ lực nền tảng, thay vì dùng nó như đá mài kiểm chứng tư duy.'
        ],
        phrases: [
          'Unlike earlier waves of mechanization that chiefly displaced manual labor,...',
          'I largely concur that uncritical cognitive offloading poses a genuine hazard—yet this erosion is a design choice rather than an inevitability.',
          'Foremost among these hazards is the quiet atrophy of foundational mastery among junior practitioners.',
          'Nevertheless, framing computational assistance and human intellect as zero-sum rivals creates a false dichotomy.',
          'Ultimately, independent judgment withers only when institutions treat fluent automation as a substitute for formative struggle.'
        ],
        modelEn: `Unlike earlier industrial revolutions that primarily automated physical toil, contemporary artificial intelligence reaches directly into domains of analytical synthesis, clinical triage, and legal drafting. I largely concur that uncritical reliance on these tools poses a genuine threat to independent human judgment; nevertheless, intellectual erosion is a preventable failure of institutional design rather than an inevitable consequence of the technology itself.

The warning voiced by cognitive scientists rests on two disturbing mechanisms. Foremost is skill atrophy through premature outsourcing. Professional mastery—whether spotting an atypical shadow on a radiograph or structuring a persuasive legal rebuttal—is forged through thousands of hours of messy, foundational practice. If junior trainees routinely delegate initial research and first drafts to algorithmic assistants, they bypass the formative struggle required to develop diagnostic intuition. Compounding this pipeline problem is automation bias: empirical studies across aviation and medicine show that once software achieves ninety-percent reliability, even seasoned experts unconsciously suspend independent verification, transforming from critical evaluators into passive rubber-stampers blind to subtle algorithmic errors.

Even so, portraying computational power and human discernment as zero-sum rivals creates a false dichotomy. Historically, instruments from nautical chronometers to statistical software liberated scholars from mechanical drudgery, enabling deeper conceptual breakthroughs. Used deliberately as an adversarial sparring partner rather than a ghostwriter, AI can expose blind spots in an argument, surface cross-disciplinary counter-evidence, and free specialists to wrestle with ethical ambiguity and human nuance that statistical models cannot fathom. The decisive safeguard lies in governance: preserving unassisted foundational training, instituting "human-first hypothesis" workflows before revealing algorithmic output, and rewarding rigorous verification over sheer speed.

Ultimately, independent judgment will neither vanish automatically nor survive effortlessly. Protecting human intellectual agency demands redesigning education and professional workflows so that algorithms sharpen—rather than supplant—our capacity to think for ourselves.`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.0–9.5): Tư duy biện chứng sắc bén, dùng thuật ngữ học thuật chính xác ("cognitive offloading", "skill atrophy", "false dichotomy", "adversarial sparring partner"), liên kết đoạn mượt mà không kẽ hở, ~315 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about research and information habits.',
          questions: [
            { q: 'How do you verify whether an alarming health or science headline online is trustworthy?', sample: 'I immediately trace the claim back to its primary peer-reviewed source or reputable institutional body, checking sample size and whether the headline conflated correlation with causation.' },
            { q: 'Do you find it harder to sustain deep concentration today than five years ago?', sample: 'Candidly, yes—ubiquitous notifications have shortened everyone’s patience for slow reading. Reclaiming deep focus now requires deliberate boundaries like phone-free morning study blocks.' },
            { q: 'What kind of long-form content—books, podcasts, or documentaries—teaches you the most?', sample: 'Well-edited academic podcasts paired with narrative non-fiction books work wonders for me because they unpack complex policy trade-offs rather than reducing issues to polarized slogans.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about digital ethics.',
          questions: [
            { q: 'Should companies be legally forced to disclose when an advertisement or video was generated by AI?', sample: 'Unquestionably. Transparent provenance labeling protects consumer trust and prevents synthetic media from eroding public confidence in genuine journalism.' },
            { q: 'What aspect of rapid automation excites you most in your own profession?', sample: 'I am most excited by tools that absorb repetitive clerical documentation, returning precious hours to thoughtful human mentorship and direct communication.' },
            { q: 'Do you think schools spend enough time teaching ethical technology use?', sample: 'Not yet. Most curricula still emphasize technical operation—how to code or slide-design—while giving scant attention to data privacy, source verification, and digital empathy.' }
          ]
        }
      ],
      part2: {
        situationEn: 'A university faculty wants to equip its lecturers with practical AI literacy before the new academic year so they can guide students responsibly. Three capacity-building formats are proposed:',
        options: [
          { label: 'Option A', text: 'A hands-on discipline-specific workshop series where lecturers co-design new AI-resilient assessments' },
          { label: 'Option B', text: 'Circulating a sixty-page technical manual written by the IT department' },
          { label: 'Option C', text: 'Purchasing an expensive university-wide AI plagiarism detector license without faculty training' }
        ],
        frameworkVi: [
          'Chọn Option A (Chuỗi tập huấn thực hành theo từng chuyên ngành, nơi giảng viên cùng thiết kế lại hình thức kiểm tra đánh giá thích ứng AI).',
          '2 lợi thế C1: (1) Mỗi ngành học (Y khoa, Kinh tế, Ngôn ngữ) có đặc thù kiểm tra hoàn toàn khác nhau nên thực hành gắn chuyên ngành tạo sản phẩm áp dụng ngay; (2) Chuyển tâm thế giảng viên từ "sợ hãi đối phó" sang "chủ động nâng chuẩn học thuật".',
          'Phản biện B & C: Tài liệu 60 trang khô khan hiếm giảng viên bận rộn nào đọc hết và thiếu thực hành; mua phần mềm dò AI đắt tiền mà không đào tạo gây tỷ lệ báo giả oan sai cho sinh viên và không giải quyết gốc rễ thiết kế đề thi.'
        ],
        modelSpeech: `When preparing university faculty to navigate generative AI responsibly, Option A—a hands-on, discipline-specific workshop series centered on redesigning assessments—stands out as far and away the most transformative investment.

Two strategic considerations justify this choice. First, pedagogical realities vary dramatically across fields: what constitutes ethical AI usage in biostatistics looks entirely different from literary criticism. Discipline-specific workshops enable professors to test live prompts, inspect typical algorithmic blind spots, and walk away with redesigned rubrics ready for Monday’s seminar. Second, collaborative design shifts institutional morale from defensive anxiety toward confident academic leadership.

By contrast, the remaining alternatives fall short upon closer scrutiny. Distributing a sixty-page technical manual from IT ignores how time-strapped lecturers actually learn; dense policy PDFs gather digital dust without interactive practice. Meanwhile, spending scarce budgets exclusively on commercial AI-detection licenses fuels an unwinnable policing arms race—one notorious for false positives against non-native writers while leaving outdated take-home exams untouched.

Ultimately, empowering educators through practical, subject-tailored workshops builds durable pedagogical resilience that no software license can buy.`
      },
      part3: {
        centralTopic: 'Artificial intelligence is redefining the boundaries of skilled professions',
        nodes: {
          top: 'Automates routine analysis & drafting',
          left: 'Elevates demand for ethical judgment',
          right: 'Requires continuous workforce reskilling',
          ownIdea: '[Your own idea] → Threatens traditional entry-level apprenticeships'
        },
        modelSpeech: `Artificial intelligence is no longer confined to factory assembly lines; it is actively redrawing the core responsibilities of medicine, law, engineering, and academia.

First, generative and analytical models swiftly absorb routine data synthesis and boilerplate drafting, dramatically accelerating preliminary research workflows. Second, as technical execution becomes increasingly abundant, the economic and moral premium shifts sharply toward distinctly human discernment—ethical accountability, cross-cultural negotiation, and empathetic client judgment that no statistical system can assume. Third, shortened technological half-lives mean a static university degree can no longer sustain a forty-year career; continuous, employer-supported reskilling becomes mandatory.

Adding a critical dimension of my own, automation disrupts the traditional apprenticeship ladder. Historically, junior analysts honed professional judgment precisely by performing routine drafting and research under senior review; if machines swallow those entry-level tasks wholesale, professions must intentionally invent new mentored simulations to train tomorrow’s senior experts.

In sum, thriving alongside AI demands pairing technological leverage with deliberate investment in human judgment and generational mentorship.`,
        followUps: [
          { q: 'If AI makes a serious diagnostic or financial error, who should bear legal accountability?', sample: 'Accountability must remain anchored in identifiable human and corporate actors—software vendors for transparent validation limits, and deploying institutions for maintaining rigorous human oversight rather than hiding behind "the algorithm decided."' },
          { q: 'Could widespread automation widen global inequality between wealthy nations and developing economies?', sample: 'There is a real risk if compute infrastructure and proprietary models concentrate in a handful of monopolies; however, open-weight models and localized clinical or agricultural tools can also help developing regions leapfrog specialist shortages.' },
          { q: 'Which human abilities should primary schools prioritize today to prepare children for 2040?', sample: 'Deep reading stamina, structured oral persuasion, collaborative problem-framing, and scientific skepticism—timeless intellectual habits that outlast any single software generation.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ C1-02: Kinh tế Tuần hoàn, An ninh Nguồn nước & Chính sách Thuế Carbon
  // =========================================================================
  {
    id: 'c1-02',
    code: 'Đề C1-02',
    level: 'C1',
    targetBand: '8.5 – 9.5 (Bậc 5)',
    title: 'Kinh tế Tuần hoàn, Quản trị Lưu vực Sông & Chính sách Carbon',
    themeVi: 'Môi trường Toàn cầu & Chính sách Bền vững',
    syllabusNotesVi: [
      'Nghe hiểu C1: Xử lý thuật ngữ chính sách môi trường (Part 1), phân tích vòng đời vật liệu sinh học (Part 2) và bài giảng kinh tế tuần hoàn "Right to Repair" (Part 3).',
      'Đọc hiểu C1: Văn bản ~520 từ về quản trị lưu vực sông xuyên biên giới với đủ dạng câu hỏi phân hóa cao và chèn câu [A][B][C][D].',
      'Viết & Nói C1: Thư góp ý chính sách gửi lãnh đạo Sở Môi trường + Luận Outweigh đánh giá Thuế Carbon; Nói Part 3 Mind-map Kinh tế tuần hoàn.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo chính sách (Câu 1–3)',
        recordings: [
          {
            id: 'c102-l1',
            title: 'Announcement 1 — Quy định Trách nhiệm Mở rộng của Nhà sản xuất (EPR)',
            lines: [
              {
                speaker: 'Spokesperson',
                en: 'Under the amended Packaging Sustainability Decree taking effect January 1, beverage manufacturers distributing more than two million bottles annually must either achieve a thirty-percent post-consumer recycled plastic ratio or contribute proportionally to the National Circular Infrastructure Fund. Small artisanal producers below that threshold remain exempt for a three-year transition window.',
                vi: 'Theo Nghị định Bao bì Bền vững sửa đổi có hiệu lực từ 01/01, doanh nghiệp đồ uống phân phối trên 2 triệu chai/năm phải đạt tỷ lệ nhựa tái chế sau tiêu dùng tối thiểu 30% hoặc đóng góp tương ứng vào Quỹ Hạ tầng Tuần hoàn Quốc gia. Các cơ sở thủ công nhỏ dưới ngưỡng này được miễn trong giai đoạn chuyển tiếp 3 năm.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'Who is temporarily exempt from the January 1 packaging mandate?',
                options: [
                  'All imported luxury beverage brands',
                  'Manufacturers choosing to pay into the infrastructure fund',
                  'Small artisanal producers distributing fewer than two million bottles per year',
                  'Companies operating outside metropolitan centers'
                ],
                answer: 2,
                explainVi: 'Các nhà sản xuất thủ công nhỏ dưới ngưỡng 2 triệu chai/năm được miễn trong giai đoạn chuyển tiếp 3 năm.'
              }
            ]
          },
          {
            id: 'c102-l2',
            title: 'Announcement 2 — Cảnh báo xâm nhập mặn đồng bằng châu thổ',
            lines: [
              {
                speaker: 'Hydrologist',
                en: 'Regional Water Bulletin for Delta Provinces: Driven by low upstream reservoir releases and spring tidal peaks, salinity levels exceeding four grams per liter are forecast to penetrate fifty-five kilometers inland along the eastern estuary between March 14 and March 19. Orchard cooperatives should seal sluice gates before Tuesday noon and rely on stored freshwater canals until Friday evening.',
                vi: 'Bản tin Thủy văn Khu vực Đồng bằng: Do lượng xả hồ thượng nguồn thấp kết hợp triều cường, độ mặn vượt 4 g/lít dự báo xâm nhập sâu 55 km vào cửa sông phía Đông từ 14/03 đến 19/03. Các hợp tác xã vườn cây ăn trái cần đóng cống ngăn mặn trước trưa thứ Ba và sử dụng nguồn nước ngọt trữ trong kênh nội đồng tới tối thứ Sáu.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'What action are orchard cooperatives instructed to take before Tuesday noon?',
                options: [
                  'Harvest all remaining fruit prematurely',
                  'Close sluice gates to block saltwater intrusion and use stored freshwater',
                  'Pump estuarine water directly into irrigation canals',
                  'Release upstream reservoir reserves immediately'
                ],
                answer: 1,
                explainVi: 'Đóng cống ngăn mặn ("seal sluice gates") trước trưa thứ Ba và dùng nguồn nước ngọt đã trữ sẵn.'
              }
            ]
          },
          {
            id: 'c102-l3',
            title: 'Announcement 3 — Quỹ Hỗ trợ Cải tiến Công nghiệp Xanh',
            lines: [
              {
                speaker: 'Officer',
                en: 'Medium-sized textile mills applying for zero-interest Green Retrofit Loans must submit an accredited third-party energy audit alongside their equipment quotation. Proposals focusing solely on cosmetic rooftop landscaping without measurable wastewater or thermal recovery gains will not advance to committee review.',
                vi: 'Các nhà máy dệt quy mô vừa nộp hồ sơ Vay Cải tạo Xanh lãi suất 0% phải đính kèm kiểm toán năng lượng từ bên thứ ba uy tín cùng báo giá thiết bị. Những đề xuất chỉ tập trung trang trí cây xanh bề mặt mà không chứng minh được hiệu quả thu hồi nhiệt hoặc giảm nước thải sẽ không qua vòng xét duyệt.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'Why would a textile mill’s loan application be rejected before committee review?',
                options: [
                  'It requests financing for wastewater recycling boilers',
                  'It proposes purely decorative greenery lacking measurable energy or water savings',
                  'It employs fewer than five hundred factory operators',
                  'It submits an energy audit conducted by an independent agency'
                ],
                answer: 1,
                explainVi: 'Hồ sơ chỉ làm cảnh quan trang trí bề nổi ("cosmetic rooftop landscaping") không có chỉ số tiết kiệm nhiệt/nước đo lường được sẽ bị loại.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại phân tích C1 (Câu 4–7)',
        recordings: [
          {
            id: 'c102-l4',
            title: 'Conversation — Thẩm định bao bì "Phân hủy Sinh học" cho Chuỗi Cà phê',
            lines: [
              {
                speaker: 'Man',
                en: 'Trang, our marketing team wants to replace all plastic iced-coffee cups across forty branches with corn-based PLA "biodegradable" cups next quarter. It sounds like an instant sustainability win, doesn’t it?',
                vi: 'Trang này, đội tiếp thị muốn thay toàn bộ ly nhựa cà phê đá ở 40 chi nhánh bằng ly PLA "phân hủy sinh học" làm từ tinh bột ngô vào quý tới. Nghe giống một thắng lợi bền vững tức thì nhỉ?'
              },
              {
                speaker: 'Woman',
                en: 'Hold on—before we sign a huge supplier contract, let’s check the end-of-life reality. PLA bioplastic only breaks down inside high-temperature industrial composting plants heated above sixty degrees Celsius. Our city doesn’t operate a single industrial composter yet!',
                vi: 'Khoan đã—trước khi ký hợp đồng lớn với nhà cung cấp, hãy xem thực tế cuối vòng đời của nó. Nhựa sinh học PLA chỉ phân hủy trong nhà máy ủ phân công nghiệp nhiệt độ trên 60 độ C. Thành phố mình còn chưa có nhà máy ủ công nghiệp nào!'
              },
              {
                speaker: 'Man',
                en: 'Wait—so if a customer tosses a PLA cup into a regular landfill or ocean, it acts almost like ordinary plastic? Worse, what if people drop it into standard PET recycling bins?',
                vi: 'Khoan—vậy nếu khách vứt ly PLA ra bãi rác thường hay biển thì nó gần như y hệt nhựa thường sao? Tệ hơn, nhỡ người ta bỏ nó vào thùng tái chế nhựa PET tiêu chuẩn thì sao?'
              },
              {
                speaker: 'Woman',
                en: 'It actually contaminates the entire PET recycling batch because they melt at different temperatures! Instead of falling into unintentional greenwashing, let’s launch a reusable stainless-cup deposit system for dine-in and regular office customers, and use mono-material clear PET cups—which local recyclers genuinely buy back—only for true grab-and-go orders.',
                vi: 'Nó thực sự làm hỏng cả mẻ nhựa PET tái chế vì hai loại nóng chảy ở nhiệt độ khác nhau! Thay vì vô tình rơi vào bẫy tẩy xanh, hãy triển khai hệ thống cọc ly thép không gỉ dùng nhiều lần cho khách ngồi tại quán và khách văn phòng quen, còn đơn mang đi thì dùng ly PET đơn chất trong suốt—loại mà cơ sở tái chế địa phương thực sự thu mua lại.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'Why does Trang warn against adopting corn-based PLA cups right now?',
                options: [
                  'PLA cups leak hot coffee within five minutes',
                  'The city lacks the high-temperature industrial composting plants required to decompose PLA',
                  'Corn-based cups cost less than standard plastic, lowering brand prestige',
                  'Customers dislike transparent cold-drink containers'
                ],
                answer: 1,
                explainVi: 'Nhựa PLA cần nhà máy ủ công nghiệp trên 60°C để phân hủy, trong khi thành phố chưa có cơ sở nào như vậy.'
              },
              {
                qNum: 5,
                stem: 'What hidden damage occurs when PLA bioplastic is mixed into standard PET recycling streams?',
                options: [
                  'It strengthens recycled polyester fibers',
                  'Different melting points cause it to contaminate the entire PET batch',
                  'It dissolves immediately upon touching cold water',
                  'It increases electricity consumption in coffee machines'
                ],
                answer: 1,
                explainVi: 'Nhiệt độ nóng chảy khác biệt khiến PLA làm nhiễm bẩn hỏng cả mẻ tái chế nhựa PET.'
              },
              {
                qNum: 6,
                stem: 'What dual solution does Trang recommend instead?',
                options: [
                  'Banning all takeaway iced beverages permanently',
                  'A reusable cup deposit scheme for dine-in/regulars paired with genuinely recyclable mono-material PET for takeaway',
                  'Importing private industrial composters for each café kitchen',
                  'Switching entirely to wax-coated paper cartons'
                ],
                answer: 1,
                explainVi: 'Kết hợp ly thép đặt cọc tái sử dụng cho khách ngồi quán/khách quen + ly PET đơn chất tái chế thực sự được cho đơn mang đi.'
              },
              {
                qNum: 7,
                stem: 'What underlying principle guides Trang’s environmental reasoning?',
                options: [
                  'Selecting materials based on real local waste-management infrastructure rather than marketing labels',
                  'Always choosing whichever material carries the lowest purchase price',
                  'Copying packaging trends from overseas capitals blindly',
                  'Eliminating cold beverages during summer months'
                ],
                answer: 0,
                explainVi: 'Tư duy hệ thống chuẩn C1: đánh giá vật liệu dựa trên hạ tầng xử lý rác thực tế tại địa phương thay vì nhãn mác tiếp thị.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng Kinh tế Tuần hoàn C1 (Câu 8–12)',
        recordings: [
          {
            id: 'c102-l5',
            title: 'Lecture — Từ "Khai thác – Vứt bỏ" đến "Quyền Được Sửa chữa" (Right to Repair)',
            lines: [
              {
                speaker: 'Professor',
                en: 'Conventional recycling often receives celebratory headlines, yet industrial ecologists rank it near the bottom of the circular hierarchy. Melting down a two-year-old smartphone to recover traces of gold and cobalt destroys ninety-five percent of the precision manufacturing energy embedded in its microchips and glass display.',
                vi: 'Tái chế thông thường thường được tung hô trên báo chí, nhưng các nhà sinh thái công nghiệp lại xếp nó gần đáy thang bậc kinh tế tuần hoàn. Nung chảy một chiếc điện thoại mới dùng 2 năm để thu hồi chút vàng và coban đã phá hủy tới 95% năng lượng chế tạo tinh vi kết tinh trong vi mạch và màn hình.'
              },
              {
                speaker: 'Professor',
                en: 'Far superior is extending product lifespan through modular design and "Right to Repair" legislation. Over the past fifteen years, many electronics makers glued batteries shut, introduced proprietary star-shaped screws, and serialized replacement screens so independent repair shops could not restore a cracked phone without manufacturer software locks.',
                vi: 'Vượt trội hơn nhiều là kéo dài vòng đời sản phẩm thông qua thiết kế mô-đun và luật "Quyền được sửa chữa". Suốt 15 năm qua, nhiều hãng điện tử dán keo chết pin, dùng ốc vít độc quyền và khóa mã sê-ri màn hình khiến thợ sửa độc lập không thể thay linh kiện nếu thiếu khóa phần mềm của hãng.'
              },
              {
                speaker: 'Professor',
                en: 'New European repairability directives are reversing that planned obsolescence: mandating user-replaceable batteries, seven-year spare-parts availability, and a visible 1-to-10 Repairability Index printed beside retail price tags. Critics predicted modular phones would grow clunky or unprofitable; instead, pioneering brands are discovering that durable, repairable hardware commands fierce customer loyalty and higher resale value.',
                vi: 'Các chỉ thị mới của châu Âu về khả năng sửa chữa đang đảo ngược sự lỗi thời có chủ đích này: bắt buộc pin thay thế được, sẵn linh kiện trong 7 năm và in chỉ số dễ sửa thang 1–10 ngay cạnh bảng giá. Giới phản biện từng dự đoán điện thoại mô-đun sẽ thô kệch hoặc kém lãi; ngược lại, các hãng tiên phong phát hiện phần cứng bền bỉ dễ sửa tạo lòng trung thành mãnh liệt và giá trị bán lại cao hơn.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'Why do industrial ecologists rank material recycling lower than lifespan extension?',
                options: [
                  'Gold and cobalt cannot be extracted from discarded phones',
                  'Smelting intact electronics wastes the vast precision energy invested during manufacturing',
                  'Consumers refuse to drop old phones at recycling centers',
                  'Recycled metals corrode faster than mined ores'
                ],
                answer: 1,
                explainVi: 'Nung chảy phá hủy tới 95% năng lượng chế tạo chính xác đã đầu tư vào vi mạch và màn hình.'
              },
              {
                qNum: 9,
                stem: 'Which tactic have electronics manufacturers used to obstruct independent repairs?',
                options: [
                  'Publishing open-source repair manuals online',
                  'Gluing batteries shut and software-locking serialized replacement parts',
                  'Offering seven-year free warranty extensions',
                  'Standardizing screws across all laptop models'
                ],
                answer: 1,
                explainVi: 'Dán keo chết pin, dùng ốc độc quyền và khóa phần mềm linh kiện thay thế theo số sê-ri.'
              },
              {
                qNum: 10,
                stem: 'What information does the European Repairability Index give shoppers at the point of purchase?',
                options: [
                  'The exact country where raw lithium was mined',
                  'A visible 1-to-10 score showing how easily a device can be repaired',
                  'A list of local recycling factories accepting plastic cases',
                  'The device’s expected Wi-Fi download speed'
                ],
                answer: 1,
                explainVi: 'Thang điểm 1–10 in rõ ngay cạnh giá bán cho biết mức độ dễ sửa chữa của thiết bị.'
              },
              {
                qNum: 11,
                stem: 'How have real market outcomes contradicted critics of modular, repairable electronics?',
                options: [
                  'Modular phones proved completely waterproof without batteries',
                  'Durable, repairable devices earned stronger brand loyalty and higher resale values',
                  'Independent repair shops went out of business across Europe',
                  'Retail prices dropped to zero within two years'
                ],
                answer: 1,
                explainVi: 'Trái với dự đoán thô kệch/kém lời, phần cứng bền dễ sửa mang lại lòng trung thành khách hàng cao và giá bán lại tốt hơn.'
              },
              {
                qNum: 12,
                stem: 'What is the overarching thesis of the lecture?',
                options: [
                  'Consumers should recycle smartphones every twelve months',
                  'Prioritizing repairability and longevity beats end-of-life recycling in a true circular economy',
                  'Proprietary screws are essential for electrical safety',
                  'Software updates cause more pollution than hardware manufacturing'
                ],
                answer: 1,
                explainVi: 'Trọng tâm kinh tế tuần hoàn thực chất nằm ở kéo dài vòng đời và khả năng sửa chữa, ưu việt hơn hẳn việc chỉ tái chế cuối vòng đời.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'Shared Waters, Divergent Claims: Governing Transboundary River Basins Under Climate Stress',
      topicVi: 'An ninh Nguồn nước & Ngoại giao Môi trường',
      wordCount: 530,
      passageHtml: `
        <p><span class="para-tag">[1]</span> Nearly half of Earth’s land surface lies within river basins shared by two or more sovereign states—from the Nile and the Danube to the Mekong. For millennia, seasonal flood pulses carried both life-sustaining irrigation water and mineral-rich alluvial sediment downstream without regard for cartographic borders. <mark class="ev-mark" data-ev="c102r1">Today, however, intensifying monsoon erraticism and surging hydropower ambitions have turned transboundary hydrology into one of the twenty-first century’s most delicate diplomatic arenas.</mark></p>

        <p><span class="para-tag">[2]</span> The core structural asymmetry of river politics is starkly geographic. <mark class="ev-mark" data-ev="c102r2">Upstream nations control headwater dams capable of storing dry-season runoff to generate low-carbon electricity, whereas downstream deltas depend on unobstructed seasonal surges to flush coastal salinity, replenish rice-paddy silt, and sustain migratory freshwater fisheries.</mark> <mark class="ev-mark" data-ev="c102r3">When upstream storage reservoirs trap coarse sediment behind concrete walls, downstream riverbanks experience accelerated erosion—often dubbed "hungry water"—even if total annual water volume appears unchanged on paper.</mark></p>

        <p><span class="para-tag">[3]</span> Early water treaties frequently failed because <mark class="ev-mark" data-ev="c102r4">they</mark> treated river flow as a fixed, predictable pie to be divided into rigid cubic-meter quotas. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c102r5">Drafted during twentieth-century climatic baselines, such static allocations collapse during multi-year droughts when the river physically carries thirty percent less water than promised.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c102r6">Contemporary water diplomacy instead pivots from "water-sharing" toward "benefit-sharing": reframing the basin as an integrated regional system where upstream power grids, downstream agricultural exports, and joint flood forecasting create reciprocal incentives.</mark> <span class="ins-marker">[C]</span> Under such arrangements, downstream economies might co-finance solar-and-wind parks upstream so reservoir operators face less pressure to hold back critical dry-season flows. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Equally transformative is real-time hydrological transparency. <mark class="ev-mark" data-ev="c102r7">Historically, mistrust festered whenever sudden downstream water drops occurred without explanation, fueling public rumors of deliberate withholding.</mark> Open-access satellite altimetry paired with automated basin-wide sensor networks now allows independent scientists across every riparian state to track reservoir storage, rainfall anomalies, and sediment flux virtually overnight—replacing speculative accusation with shared <mark class="ev-mark" data-ev="c102r8">empirical</mark> baselines.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c102r9">Skeptical commentators often forecast imminent "water wars," yet historical diplomatic archives tell a far more nuanced story: over the past seventy years, cooperative basin accords have vastly outnumbered armed river disputes.</mark> <mark class="ev-mark" data-ev="c102r10">Water’s irreplaceable nature makes unilateral breakdown mutually ruinous, creating powerful pressure for adaptive treaties that adjust quotas dynamically to climate reality while protecting the ecological pulse of entire deltas.</mark></p>
      `,
      questions: [
        {
          id: 'c102r1', qNum: 1, type: 'Detail',
          stem: 'What two forces have recently heightened diplomatic sensitivity around shared river basins (paragraph 1)?',
          options: [
            'Declining international shipping and falling global rice demand',
            'Unpredictable monsoon patterns alongside expanding hydropower dam development',
            'Outdated cartographic maps and coastal tourism expansion',
            'Shortages of concrete needed for urban bridges'
          ],
          answer: 1, evidenceId: 'c102r1',
          explainVi: '"intensifying monsoon erraticism and surging hydropower ambitions" = mưa gió mùa thất thường kết hợp tham vọng thủy điện gia tăng.'
        },
        {
          id: 'c102r2', qNum: 2, type: 'Detail',
          stem: 'What geographical imbalance shapes upstream-downstream river negotiations in paragraph 2?',
          options: [
            'Downstream countries control the mountain snowpack while upstream states manage ocean tides',
            'Upstream states regulate dam storage for power while downstream deltas need natural pulses to curb salinity and feed fisheries',
            'Upstream regions experience severe coastal saltwater intrusion',
            'Downstream nations generate more hydroelectricity than mountainous territories'
          ],
          answer: 1, evidenceId: 'c102r2',
          explainVi: 'Thượng nguồn nắm đập tích nước phát điện; hạ lưu phụ thuộc dòng chảy mùa tự nhiên để đẩy mặn, bồi phù sa và duy trì cá di cư.'
        },
        {
          id: 'c102r3', qNum: 3, type: 'Inference',
          stem: 'What does the phenomenon of "hungry water" in paragraph 2 demonstrate?',
          options: [
            'Measuring total annual water volume alone masks destructive riverbank erosion caused by trapped sediment',
            'Downstream farms consume too much water during winter frost',
            'Concrete dams dissolve mineral silt into toxic salt',
            'Fish populations grow faster when rivers carry zero silt'
          ],
          answer: 0, evidenceId: 'c102r3',
          explainVi: 'Dù tổng lượng nước hằng năm trên giấy không đổi, nước bị chặn mất phù sa trở thành "nước đói" gây xói lở bờ sông hạ lưu nghiêm trọng.'
        },
        {
          id: 'c102r4', qNum: 4, type: 'Reference',
          stem: 'The word "they" in paragraph 3 refers to ______.',
          options: ['rigid quotas', 'early water treaties', 'multi-year droughts', 'agricultural exports'],
          answer: 1, evidenceId: 'c102r4',
          explainVi: '"Early water treaties frequently failed because they treated river flow as a fixed, predictable pie..."'
        },
        {
          id: 'c102r5', qNum: 5, type: 'Detail',
          stem: 'Why do twentieth-century static water-quota treaties break down under modern climate change?',
          options: [
            'They prohibit building wind turbines near mountain borders',
            'Rigid cubic-meter promises become physically impossible to fulfill during prolonged droughts',
            'They omitted navigation rights for cargo barges',
            'Satellite sensors were unavailable to measure river depth'
          ],
          answer: 1, evidenceId: 'c102r5',
          explainVi: 'Hạn ngạch mét khối cố định sụp đổ khi hạn hán kéo dài làm lưu lượng sông thực tế hụt 30% so với cam kết cứng.'
        },
        {
          id: 'c102r6', qNum: 6, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"When scarcity hits, rigid numerical commitments pit neighbors against one another in zero-sum standoffs."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'c102r6',
          explainVi: 'Tại vị trí [B], câu trước giải thích hạn hán làm sụp đổ hạn ngạch cứng; câu chèn chỉ hệ quả bế tắc "zero-sum standoffs", mở đường cho bước ngoặt "instead pivots from water-sharing toward benefit-sharing" ngay sau [B].'
        },
        {
          id: 'c102r7', qNum: 7, type: 'Detail',
          stem: 'How do open satellite altimetry and basin sensor networks improve regional trust (paragraph 4)?',
          options: [
            'They automatically open upstream dam gates during droughts',
            'They replace rumor and suspicion with shared, real-time scientific data visible to all states',
            'They predict exact international rice prices one year ahead',
            'They eliminate the need for diplomatic meetings altogether'
          ],
          answer: 1, evidenceId: 'c102r7',
          explainVi: 'Minh bạch dữ liệu thời gian thực giúp thay thế tin đồn/nghi kỵ bằng nền tảng bằng chứng thực nghiệm dùng chung.'
        },
        {
          id: 'c102r8', qNum: 8, type: 'Vocab',
          stem: 'The word "empirical" in paragraph 4 is closest in meaning to ______.',
          options: ['observed and evidence-based', 'secretive and political', 'hypothetical and unverified', 'ancient and traditional'],
          answer: 0, evidenceId: 'c102r8',
          explainVi: '"Empirical baselines" = chuẩn cơ sở thực nghiệm dựa trên dữ liệu quan trắc đo đạc thực tế.'
        },
        {
          id: 'c102r9', qNum: 9, type: 'Attitude',
          stem: 'What is the author’s response to commentators predicting inevitable "water wars" in paragraph 5?',
          options: [
            'Full agreement that armed river conflicts have already overtaken diplomacy',
            'Measured skepticism grounded in seventy years of historical evidence favoring cooperation',
            'Dismissal of climate change as a factor in river management',
            'Criticism of downstream farmers for demanding too much water'
          ],
          answer: 1, evidenceId: 'c102r9',
          explainVi: 'Tác giả phản bác có cơ sở bằng lịch sử 70 năm cho thấy các hiệp định hợp tác vượt xa xung đột vũ trang.'
        },
        {
          id: 'c102r10', qNum: 10, type: 'Main Idea',
          stem: 'Which approach does the author advocate for future transboundary river governance?',
          options: [
            'Enforcing rigid twentieth-century cubic-meter quotas through military sanctions',
            'Adaptive benefit-sharing treaties backed by transparent data and ecological protection',
            'Halting all renewable energy projects across mountainous borderlands',
            'Allowing each state to manage its river segment independently without sharing data'
          ],
          answer: 1, evidenceId: 'c102r10',
          explainVi: 'Kết bài chốt giải pháp: hiệp ước thích ứng chia sẻ lợi ích, minh bạch dữ liệu và bảo vệ nhịp sinh thái toàn châu thổ.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư góp ý chính sách C1 (Formal Policy Consultation Email • ≥150 từ • 1/3 điểm)',
        title: 'Góp ý Dự thảo Quy chế Phân loại Rác Doanh nghiệp gửi Sở Tài nguyên & Môi trường',
        promptEn: `Your municipal Department of Environment has invited local business associations to comment on a draft regulation requiring offices and restaurants to sort waste into four categories starting next year, backed by immediate heavy fines.

Write a formal letter to the Director of the Department of Environment. In your letter, you should:
• endorse the environmental objective of the draft regulation;
• highlight two practical hurdles small businesses face (synchronized collection trucks and staff training);
• propose a phased rollout pairing six months of technical guidance with fee discounts for compliant firms.`,
        outlineVi: [
          'Mở thư: Viết với tư cách đại diện hiệp hội doanh nghiệp vừa & nhỏ hưởng ứng vòng tham vấn dự thảo quy chế phân loại rác 4 nhóm.',
          'Thân thư 1: Khẳng định đồng thuận mục tiêu giảm rác chôn lấp, nhưng chỉ rõ 2 nút thắt thực thi (xe thu gom phân khoang chưa đồng bộ dễ làm mất niềm tin + nhà hàng nhỏ thiếu hướng dẫn trực quan/không gian lưu chứa).',
          'Thân thư 2: Kiến nghị lộ trình 2 giai đoạn (6 tháng hướng dẫn kỹ thuật + miễn/giảm phí thu gom cho đơn vị phân loại chuẩn trước khi áp chế tài phạt).',
          'Kết thư: Sẵn sàng phối hợp thí điểm tại 1 phường trung tâm + Yours faithfully.'
        ],
        phrases: [
          'We write on behalf of our local small-business association in response to your public consultation on...',
          'At the outset, our members wholeheartedly endorse the city’s commitment to...',
          'To ensure the decree achieves durable compliance rather than administrative friction, two operational realities warrant attention.',
          'Accordingly, we respectfully advocate a phased rollout combining...',
          'We would welcome the opportunity to partner on a pilot ward trial prior to city-wide enforcement.'
        ],
        modelEn: `Dear Director of the Department of Environment,

We are writing on behalf of the Municipal Small Enterprise Association in response to your public consultation on the draft regulation mandating four-stream commercial waste sorting next year. At the outset, our members wholeheartedly endorse the city’s ambition to divert recyclables and organic matter from overstretched landfills.

To ensure this decree achieves lasting behavioral change rather than unintended frustration, two practical hurdles merit close attention. First, business owners need ironclad assurance that municipal collection fleets will operate dedicated compartmentalized trucks; nothing erodes civic compliance faster than watching carefully sorted bags recombined at the curb. Second, compact neighborhood eateries often lack storage corners and clear bilingual pictograms to train rotating part-time staff effectively.

Accordingly, we respectfully propose a phased implementation schedule. Introducing a six-month advisory grace period—supported by standardized bin signage and a twenty-percent waste-fee rebate for audited compliant firms—would build genuine momentum before financial penalties take effect. Our association would gladly coordinate a ninety-day pilot across District 1 to help refine collection logistics.

Thank you for welcoming stakeholder input on this vital urban reform.

Yours faithfully,
Minh Anh Nguyen
Executive Secretary, Municipal Small Enterprise Association`,
        rubricVi: 'Đạt chuẩn C1 (9.0–9.5): Văn phong chính sách chững chạc, lập luận thuyết phục chạm đúng tâm lý tuân thủ thực tiễn ("nothing erodes civic compliance faster than..."), ~205 từ.'
      },
      task2: {
        essayType: 'Lợi ích & Bất cập C1 (Advantages/Disadvantages Outweigh • ≥280 từ • 2/3 điểm)',
        title: 'Đánh thuế Carbon lên ngành Hàng không và Thời trang nhanh: Lợi ích có vượt trội hơn Bất cập?',
        promptEn: `To accelerate emission cuts, several economists advocate levying substantial carbon taxes on high-emission consumer industries such as commercial aviation and fast fashion.

Do the environmental and economic advantages of imposing carbon taxes on these industries outweigh the potential social disadvantages? Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Nêu đề xuất đánh thuế carbon vào hai ngành phát thải lớn là hàng không & thời trang nhanh + Nêu rõ quan điểm: Lợi ích dài hạn hoàn toàn vượt trội NẾU nguồn thu thuế được hoàn trả công bằng (revenue-recycling / carbon dividend) để bảo vệ nhóm thu nhập thấp.',
          'Thân bài 1 — Phân tích mặt bất cập xã hội có thật (Disadvantages): Rủi ro mang tính lũy thoái (regressive impact) làm tăng giá quần áo cơ bản của gia đình thu nhập thấp, tăng chi phí vé bay thăm thân của lao động xa quê và gây sức ép việc làm tạm thời tại nhà máy gia công dệt may.',
          'Thân bài 2 — Chứng minh lợi ích vượt trội và cách hóa giải bất cập (Why Advantages Outweigh): Đưa chi phí ngoại ứng môi trường vào đúng giá bán (internalize externalities), buộc doanh nghiệp đầu tư nhiên liệu hàng không bền vững (SAF) và sợi dệt tuần hoàn; đồng thời dùng chính nguồn thu thuế trợ giá tàu hỏa tốc độ cao, đào tạo lại công nhân và hoàn thuế trực tiếp cho hộ thu nhập thấp.',
          'Kết bài: Khẳng định cái giá của việc KHÔNG hành động trước biến đổi khí hậu còn nặng nề và bất công hơn rất nhiều so với một sắc thuế carbon thiết kế công bằng.'
        ],
        phrases: [
          'Pricing greenhouse emissions directly in consumer markets has emerged as a cornerstone of climate economics.',
          'While poorly designed environmental levies risk straining modest households, I contend that well-structured carbon taxes deliver advantages that decisively outweigh their drawbacks.',
          'Critics legitimately highlight the regressive danger of higher retail prices...',
          'Crucially, however, these social side effects are not inherent flaws of carbon pricing; they stem from how revenues are spent.',
          'On balance, pricing carbon accurately—paired with equitable revenue recycling—offers far greater long-term gains...'
        ],
        modelEn: `As voluntary corporate climate pledges repeatedly fall short of international temperature targets, economists increasingly propose levying carbon taxes on emission-intensive sectors such as commercial aviation and fast fashion. Although poorly designed consumption taxes risk imposing unfair burdens on modest households, I contend that the ecological and innovative dividends of carbon pricing substantially outweigh its social drawbacks—provided revenues are recycled equitably.

Admittedly, the social objections deserve serious scrutiny. Consumption levies tend to operate regressively: raising the price of inexpensive garments hits lower-income families far harder as a percentage of earnings than affluent shoppers. Similarly, higher airfares could disproportionately penalize migrant workers visiting distant relatives, while rapid demand shifts in fast fashion might temporarily disrupt employment in export-oriented garment hubs if no transition support exists. Dismissing these livelihood anxieties risks provoking fierce public backlash against climate policy altogether.

Nevertheless, these drawbacks are solvable design challenges rather than fatal flaws, whereas the benefits of pricing pollution accurately are profound and irreplaceable. Currently, ultra-cheap short-haul flights and disposable garments thrive precisely because their retail prices omit the colossal public costs of extreme heatwaves, coastal flooding, and textile landfill pollution. Internalizing those environmental externalities immediately alters corporate incentives, making sustainable aviation fuels, electrified regional rail, and durable circular textiles financially competitive overnight. Equally vital, governments can neutralize regressive impacts through "fee-and-dividend" architecture—rebating a fixed share of carbon revenues directly to lower-income households while channeling the remainder into worker reskilling and affordable high-speed rail alternatives.

On balance, the hidden economic toll of unchecked climate instability is vastly more regressive than a transparent carbon tax. When anchored in equitable revenue redistribution, taxing high-emission industries yields transformative environmental and economic gains that decisively eclipse its transitional costs.`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.0–9.5): Giải quyết bài toán kinh tế - công bằng xã hội cực kỳ thuyết phục bằng cơ chế "fee-and-dividend" (thuế gắn hoàn trả công bằng), từ vựng học thuật tinh xác, ~310 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about sustainable consumption.',
          questions: [
            { q: 'Have you changed any everyday shopping habits in recent years for environmental reasons?', sample: 'Yes, I stopped buying trend-driven fast-fashion garments and instead invest in fewer, well-stitched linen and cotton pieces that last five years rather than a single season.' },
            { q: 'Do you think individuals or large corporations carry greater responsibility for cutting pollution?', sample: 'Both matter, yet corporations and regulators carry decisive systemic leverage—redesigning packaging and clean power grids achieves in one year what individual goodwill takes decades to reach.' },
            { q: 'Would you be willing to repair an aging phone or laptop rather than upgrade to the latest model?', sample: 'Gladly, provided spare batteries and honest repair shops are accessible. Most modern devices remain plenty fast for five years once a fresh battery is installed.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about water and rivers.',
          questions: [
            { q: 'How important are rivers or lakes to the identity of cities in Vietnam?', sample: 'They sit at the very soul of Vietnamese urban identity—from the Red River shaping Hanoi’s history to the Perfume River giving Hue its poetic calm and seasonal rhythm.' },
            { q: 'Do citizens in your city conserve fresh water conscientiously?', sample: 'Awareness is higher during dry summers, yet low utility tariffs mean many urban households still underestimate how vulnerable our river deltas are to drought and salinity.' },
            { q: 'What simple policy could encourage buildings to save water?', sample: 'Requiring dual-flush fixtures and rainwater capture for garden irrigation in all newly licensed apartment towers would conserve millions of cubic meters effortlessly.' }
          ]
        }
      ],
      part2: {
        situationEn: 'A coastal province has been awarded a regional climate-adaptation grant and must select one flagship public project for the next two years:',
        options: [
          { label: 'Option A', text: 'Restoring 400 hectares of coastal mangrove forest alongside eco-aquaculture training for local fishers' },
          { label: 'Option B', text: 'Building a massive concrete sea promenade lined with luxury souvenir shops' },
          { label: 'Option C', text: 'Funding a week-long international music festival to raise climate awareness' }
        ],
        frameworkVi: [
          'Chọn Option A (Phục hồi 400 ha rừng ngập mặn ven biển kết hợp đào tạo nuôi trồng thủy sản sinh thái cho ngư dân địa phương).',
          '2 lợi ích C1: (1) Hạ tầng tự nhiên sống (nature-based defense) vừa cắt sóng bão, chống xói lở bờ biển vừa hấp thụ "carbon xanh" gấp nhiều lần rừng cạn; (2) Gắn bảo tồn với sinh kế thủy sản bền vững giúp chính cộng đồng ngư dân trở thành người giữ rừng lâu dài.',
          'Phản biện B & C: Kè bê tông kết hợp dãy ki-ốt thương mại vừa phá hủy hệ sinh thái bãi triều, tốn chi phí duy tu trước nước biển dâng; lễ hội âm nhạc 1 tuần tạo tiếng vang ngắn ngủi, thậm chí phát sinh rác thải sự kiện mà không bảo vệ nổi một mét bờ biển.'
        ],
        modelSpeech: `When investing a scarce climate-adaptation grant in a vulnerable coastal province, Option A—restoring four hundred hectares of mangroves paired with eco-aquaculture training—clearly delivers the highest ecological and socioeconomic return.

Two strategic advantages make this nature-based solution superior. First, mature mangroves act as living storm barriers, dissipating typhoon wave energy and trapping coastal sediment far more adaptively than rigid walls while sequestering remarkable volumes of "blue carbon." Second, coupling restoration with sustainable shrimp-and-crab aquaculture ensures local fishing families earn tangible livelihoods from healthy forests, turning residents into committed lifelong stewards.

By contrast, the remaining proposals miss the core mandate of climate resilience. Pouring concrete into a luxury commercial promenade destroys vital tidal habitats and demands perpetual maintenance as sea levels rise, benefiting retail developers rather than exposed villages. Meanwhile, a week-long music festival generates brief headlines—along with significant travel emissions—without shielding a single kilometer of coastline from next monsoon’s storm surge.

Consequently, restoring mangroves while empowering coastal fishers represents the most farsighted and equitable use of public funds.`
      },
      part3: {
        centralTopic: 'Transitioning to a circular economy is essential for sustainable prosperity',
        nodes: {
          top: 'Reduces raw material depletion',
          left: 'Cuts industrial waste & emissions',
          right: 'Sparks repair & green-design jobs',
          ownIdea: '[Your own idea] → Shields economies from supply-chain shocks'
        },
        modelSpeech: `Replacing our centuries-old "take-make-dispose" industrial model with a circular economy is no longer a niche environmental ideal; it is becoming a cornerstone of long-term economic resilience.

First, designing products for durability, modular repair, and closed-loop remanufacturing slows the depletion of finite minerals such as lithium, copper, and rare earths. Second, keeping textiles, metals, and construction materials circulating at high value slashes landfill overflow and cuts the carbon emissions embedded in mining and smelting virgin resources. Third, far from stifling enterprise, circularity creates skilled local employment across diagnostics, refurbishment, and sustainable industrial design—jobs that cannot easily be offshored.

To expand the map with an economic insight of my own, circular supply chains insulate domestic manufacturers from volatile global commodity shocks. Reclaiming materials locally reduces vulnerability whenever geopolitical disruptions spike raw import prices.

Taken together, embedding circular principles into regulation and product design aligns ecological stewardship directly with industrial competitiveness.`,
        followUps: [
          { q: 'Why do many businesses still resist designing longer-lasting, repairable products?', sample: 'Legacy retail revenue models rely on high-volume replacement sales; shifting toward durability requires innovating business models such as paid maintenance plans, certified refurbishment, or leasing.' },
          { q: 'Can developing economies afford to adopt circular standards without slowing industrial growth?', sample: 'Yes—developing nations already possess vibrant informal repair cultures; formalizing repair skills and leapfrogging directly into modular clean manufacturing avoids costly cleanup liabilities later.' },
          { q: 'How can consumers tell the difference between genuine circular brands and greenwashing?', sample: 'Look past vague leaf logos and check concrete commitments: length of spare-parts warranties, independent lifecycle audits, and transparent take-back repair programs.' }
        ]
      }
    }
  },

  // =========================================================================
  // ĐỀ C1-03: Già hóa Dân số, Dự trữ Nhận thức & Sức khỏe Tinh thần Đô thị
  // =========================================================================
  {
    id: 'c1-03',
    code: 'Đề C1-03',
    level: 'C1',
    targetBand: '8.5 – 10.0 (Bậc 5)',
    title: 'Già hóa Dân số, Dự trữ Nhận thức & Tái thiết Y tế Dự phòng',
    themeVi: 'Y học, Nhân khẩu học & Xã hội Đô thị',
    syllabusNotesVi: [
      'Nghe hiểu C1: Nắm chi tiết nghiên cứu thử nghiệm lâm sàng (Part 1), thiết kế đô thị thân thiện người cao tuổi (Part 2) và bài giảng khoa học thần kinh "Cognitive Reserve" (Part 3).',
      'Đọc hiểu C1: Văn bản ~525 từ về chuyển dịch từ "tuổi thọ sinh học" (lifespan) sang "tuổi thọ khỏe mạnh" (healthspan) với câu hỏi phân tích sâu.',
      'Viết & Nói C1: Thư mời Giáo sư quốc tế làm diễn giả chính (Formal Invitation) + Luận Causes & Solutions về Cô đơn Đô thị; Nói Part 3 Mind-map Thích ứng Già hóa Dân số.'
    ],
    listening: [
      {
        partLabel: 'Part 1 • Thông báo Y tế & Cộng đồng (Câu 1–3)',
        recordings: [
          {
            id: 'c103-l1',
            title: 'Announcement 1 — Tuyển tình nguyện viên nghiên cứu Sức khỏe Não bộ',
            lines: [
              {
                speaker: 'Researcher',
                en: 'The Institute of Healthy Aging is recruiting bilingual adults aged sixty to seventy-five for a twelve-month memory and walking study. Eligible volunteers must be free of diagnosed neurological disorders and willing to attend quarterly ninety-minute cognitive assessments. Transportation vouchers and complimentary lipid screenings are provided, though no direct cash honorarium is offered.',
                vi: 'Viện Lão hóa Khỏe mạnh đang tuyển người trưởng thành song ngữ từ 60–75 tuổi tham gia nghiên cứu 12 tháng về trí nhớ và vận động đi bộ. Tình nguyện viên đủ điều kiện phải không mắc bệnh lý thần kinh đã chẩn đoán và sẵn sàng dự các buổi đánh giá nhận thức 90 phút mỗi quý. Viện cấp phiếu đi lại và xét nghiệm mỡ máu miễn phí, nhưng không chi trả thù lao tiền mặt trực tiếp.'
              }
            ],
            questions: [
              {
                qNum: 1,
                stem: 'What will participants in the twelve-month aging study receive?',
                options: [
                  'A monthly cash stipend of two million dong',
                  'Travel vouchers and free blood-lipid health checks',
                  'Prescription memory supplements',
                  'Free home-nursing visits twice a week'
                ],
                answer: 1,
                explainVi: 'Cấp phiếu di chuyển và xét nghiệm mỡ máu miễn phí ("Transportation vouchers and complimentary lipid screenings"), không có tiền mặt trực tiếp.'
              }
            ]
          },
          {
            id: 'c103-l2',
            title: 'Announcement 2 — Mở rộng mô hình Trạm Y tế Gia đình',
            lines: [
              {
                speaker: 'Official',
                en: 'Starting next quarter, residents registered with Ward Health Clinics may renew chronic hypertension and diabetes prescriptions electronically following a brief video check-in, provided their quarterly blood-pressure readings remain stable. Patients experiencing new symptoms or requiring dosage adjustments must still schedule an in-person consultation.',
                vi: 'Từ quý tới, cư dân đăng ký tại Trạm Y tế Phường có thể gia hạn đơn thuốc tăng huyết áp và tiểu đường mạn tính qua hệ thống điện tử sau cuộc kiểm tra video ngắn, với điều kiện chỉ số huyết áp hằng quý ổn định. Bệnh nhân xuất hiện triệu chứng mới hoặc cần chỉnh liều vẫn phải đặt lịch khám trực tiếp.'
              }
            ],
            questions: [
              {
                qNum: 2,
                stem: 'When is an in-person clinic visit still mandatory under the new telehealth system?',
                options: [
                  'Every time a patient needs a routine blood-pressure refill',
                  'Whenever a patient develops new symptoms or needs medication doses altered',
                  'Only for citizens under forty years old',
                  'Whenever the pharmacy runs out of printed paper receipts'
                ],
                answer: 1,
                explainVi: '"Patients experiencing new symptoms or requiring dosage adjustments must still schedule an in-person consultation."'
              }
            ]
          },
          {
            id: 'c103-l3',
            title: 'Announcement 3 — Lịch trình Trung tâm Học tập Thế hệ Vàng',
            lines: [
              {
                speaker: 'Director',
                en: 'Our autumn "Intergenerational Exchange" program pairs retired engineers and teachers with high-school students for Saturday morning robotics and storytelling workshops. Because demand exceeded capacity last term, priority enrollment this week goes to first-time senior mentors before general registration opens on Monday.',
                vi: 'Chương trình "Giao lưu Liên thế hệ" mùa thu ghép cặp các kỹ sư và giáo viên nghỉ hưu với học sinh THPT vào sáng thứ Bảy để thực hành robot và kể chuyện. Do nhu cầu vượt sức chứa kỳ trước, tuần này ưu tiên đăng ký cho các cố vấn cao tuổi tham gia lần đầu trước khi mở cổng chung vào thứ Hai.'
              }
            ],
            questions: [
              {
                qNum: 3,
                stem: 'Who receives registration priority during this week?',
                options: [
                  'Returning retired mentors from last semester',
                  'Senior volunteers joining the mentorship program for the first time',
                  'University engineering professors',
                  'High-school freshmen winning robotics prizes'
                ],
                answer: 1,
                explainVi: '"priority enrollment this week goes to first-time senior mentors before general registration opens on Monday."'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 2 • Hội thoại chuyên môn (Câu 4–7)',
        recordings: [
          {
            id: 'c103-l4',
            title: 'Conversation — Thiết kế Khu căn hộ Liên thế hệ (Intergenerational Housing)',
            lines: [
              {
                speaker: 'Woman',
                en: 'Architect Khoa, we’ve been asked to rethink our standard suburban nursing-home blueprint. The health board noticed that even in spotless, medically well-equipped care facilities on the outskirts, residents frequently experience steep emotional decline within six months of moving in.',
                vi: 'Kiến trúc sư Khoa, chúng ta được đề nghị thiết kế lại mẫu viện dưỡng lão ngoại ô truyền thống. Hội đồng y tế nhận thấy ngay cả ở những cơ sở sạch bong, đủ trang thiết bị y tế ngoài rìa thành phố, cư dân vẫn thường suy sụp tinh thần rõ rệt trong 6 tháng sau khi chuyển vào.'
              },
              {
                speaker: 'Man',
                en: 'That doesn’t surprise me at all. Isolating older adults thirty kilometers from city rhythm signals that society views them purely as fragile patients rather than active neighbors. Look at the Dutch "Humanitas" model—they co-located affordable student apartments right inside senior residences, offering free rent in exchange for thirty hours of neighborly companionship each month.',
                vi: 'Tôi không hề ngạc nhiên. Cách ly người lớn tuổi cách nhịp sống đô thị 30 km gửi đi thông điệp rằng xã hội chỉ xem họ là bệnh nhân yếu ớt chứ không phải hàng xóm năng động. Hãy nhìn mô hình "Humanitas" ở Hà Lan—họ bố trí căn hộ sinh viên ngay trong khu nhà người cao tuổi, miễn tiền thuê đổi lấy 30 giờ bầu bạn sinh hoạt hàng xóm mỗi tháng.'
              },
              {
                speaker: 'Woman',
                en: 'Brilliant concept, though privacy boundaries matter too—older residents don’t want late-night student parties echoing down the corridor!',
                vi: 'Ý tưởng xuất sắc, nhưng ranh giới riêng tư cũng rất quan trọng—các cụ chắc chắn không muốn tiếng tiệc sinh viên đêm khuya vang dọc hành lang đâu!'
              },
              {
                speaker: 'Man',
                en: 'Precisely. That’s an acoustic and zoning puzzle we can solve gracefully: place acoustic-insulated quiet residential wings on upper floors, while designing a sunlit ground-floor courtyard housing a shared community kitchen, botanical terrace, and neighborhood kindergarten. Casual greetings happen naturally every morning without ever intruding on private sleep.',
                vi: 'Chính xác. Đó là bài toán âm học và phân khu mà ta giải quyết êm đẹp được: bố trí các nhánh phòng ở cách âm yên tĩnh ở tầng trên, còn tầng trệt ngập nắng thiết kế sân chung gồm bếp cộng đồng, vườn thực vật và nhà trẻ khu phố. Những lời chào hỏi tự nhiên diễn ra mỗi sáng mà tuyệt đối không xâm phạm giấc ngủ riêng tư.'
              }
            ],
            questions: [
              {
                qNum: 4,
                stem: 'What troubling pattern did the health board observe in conventional suburban nursing homes?',
                options: [
                  'Poor sanitation and shortages of basic medical equipment',
                  'Noticeable emotional deterioration among residents despite high medical standards',
                  'Excessive construction noise from downtown shopping centers',
                  'High turnover among university architects'
                ],
                answer: 1,
                explainVi: 'Dù sạch sẽ và đủ thiết bị y tế, người lớn tuổi bị tách biệt ở ngoại ô vẫn suy giảm cảm xúc nhanh trong 6 tháng đầu.'
              },
              {
                qNum: 5,
                stem: 'How does the Dutch "Humanitas" housing model operate?',
                options: [
                  'University students pay double rent to live near downtown parks',
                  'Students receive free housing in exchange for spending thirty monthly hours socializing with senior neighbors',
                  'Retired doctors provide free medical care to kindergarten pupils',
                  'Older adults relocate to university dormitories during winter'
                ],
                answer: 1,
                explainVi: 'Sinh viên được miễn tiền thuê nhà đổi lấy 30 giờ/tháng giao lưu bầu bạn cùng cư dân cao tuổi.'
              },
              {
                qNum: 6,
                stem: 'What practical concern does the woman raise about mixing students and seniors?',
                options: [
                  'Students might disrupt seniors’ rest with noisy late-night gatherings',
                  'Ground-floor kitchens consume too much electricity',
                  'Kindergarten teachers might complain about parking',
                  'Older residents dislike botanical gardens'
                ],
                answer: 0,
                explainVi: 'Cô lo ngại ranh giới riêng tư và tiếng ồn tiệc sinh viên khuya dọc hành lang.'
              },
              {
                qNum: 7,
                stem: 'How does Architect Khoa balance social connection with personal privacy in his layout?',
                options: [
                  'By banning visitors after 6:00 p.m.',
                  'By separating sound-insulated upper living quarters from vibrant shared ground-floor social spaces',
                  'By building two separate towers three kilometers apart',
                  'By requiring residents to eat every meal silently in their rooms'
                ],
                answer: 1,
                explainVi: 'Phân tầng tinh tế: tầng trên cách âm riêng tư để nghỉ ngơi, tầng trệt là sân chung, bếp cộng đồng và vườn mở tạo giao tiếp tự nhiên.'
              }
            ]
          }
        ]
      },
      {
        partLabel: 'Part 3 • Bài giảng Khoa học Thần kinh C1 (Câu 8–12)',
        recordings: [
          {
            id: 'c103-l5',
            title: 'Lecture — Dự trữ Nhận thức (Cognitive Reserve) & Tính Dẻo của Não bộ Trưởng thành',
            lines: [
              {
                speaker: 'Professor',
                en: 'During the late twentieth century, autopsies conducted in landmark longitudinal studies—most famously the Nun Study—yielded an astonishing neurological puzzle. Several elderly participants whose brain tissue showed extensive physical markers of Alzheimer’s pathology had displayed sharp memory, fluent wit, and independent daily judgment right up until their final weeks.',
                vi: 'Cuối thế kỷ 20, các ca giải phẫu trong những nghiên cứu dọc kinh điển—nổi tiếng nhất là Nghiên cứu các Nữ tu (Nun Study)—đặt ra một câu đố thần kinh học kinh ngạc. Nhiều người cao tuổi có mô não mang dấu hiệu bệnh lý Alzheimer dày đặc nhưng lại vẫn giữ trí nhớ minh mẫn, sự dí dỏm trôi chảy và khả năng tự chủ cho tới tận những tuần cuối đời.'
              },
              {
                speaker: 'Professor',
                en: 'Neuroscientists explain this resilience through "cognitive reserve": the brain’s acquired ability to improvise alternative neural detours when primary circuits sustain wear or disease. Think of a metropolitan road network—if a city relies on one lone highway, a single landslide paralyzes traffic; if it maintains dozens of interconnected avenues and side streets, commuters reroute smoothly around blockages.',
                vi: 'Các nhà khoa học thần kinh giải thích sức chống chịu này qua khái niệm "dự trữ nhận thức" (cognitive reserve): năng lực tự kiến tạo các đường vòng thần kinh thay thế khi mạch chính bị lão hóa hoặc tổn thương. Hãy hình dung mạng lưới đường phố—nếu thành phố chỉ có một quốc lộ độc đạo, một vụ sạt lở làm tê liệt giao thông; còn nếu có hàng chục đại lộ và phố nhánh đan xen, dòng xe dễ dàng chuyển hướng êm ái.'
              },
              {
                speaker: 'Professor',
                en: 'Crucially, building reserve is never sealed off after youth, nor is it achieved merely by repeating familiar crossword puzzles already mastered. Neuroplasticity responds strongest to sustained novelty—acquiring a second language, learning musical phrasing, engaging in unscripted social debate, and maintaining brisk aerobic movement—activities that force disparate brain regions to coordinate simultaneously.',
                vi: 'Điều quan trọng là xây dựng quỹ dự trữ này không hề khép lại sau tuổi trẻ, và cũng không đạt được chỉ bằng cách lặp đi lặp lại trò ô chữ quen thuộc đã thuần thục. Tính dẻo thần kinh phản hồi mạnh nhất với sự mới mẻ bền bỉ—học ngoại ngữ thứ hai, học diễn tấu nhạc cụ, tham gia tranh luận xã hội tự nhiên và vận động nhịp điệu—những hoạt động buộc nhiều vùng não khác nhau phải phối hợp đồng thời.'
              }
            ],
            questions: [
              {
                qNum: 8,
                stem: 'What surprising discovery emerged from the Nun Study autopsies?',
                options: [
                  'Elderly participants showed zero physical brain aging',
                  'Some individuals remained mentally sharp despite severe physical Alzheimer’s markers in their brain tissue',
                  'Crossword puzzles completely prevented physical brain pathology',
                  'Bilingual speakers had physically larger skulls'
                ],
                answer: 1,
                explainVi: 'Nhiều cụ vẫn minh mẫn, sắc bén dù mô não đã xuất hiện dấu hiệu bệnh lý Alzheimer dày đặc.'
              },
              {
                qNum: 9,
                stem: 'Why does the professor compare cognitive reserve to a city with interconnected avenues and side streets?',
                options: [
                  'To show that urban noise accelerates memory decline',
                  'To illustrate how dense neural networks can reroute mental functions around damaged pathways',
                  'To argue that older adults should drive cars daily',
                  'To explain how blood pressure rises during traffic jams'
                ],
                answer: 1,
                explainVi: 'Ẩn dụ mạng lưới giao thông đa nhánh giải thích cách não dùng đường vòng thần kinh thay thế khi đường chính tổn thương.'
              },
              {
                qNum: 10,
                stem: 'Why are familiar crossword puzzles insufficient by themselves to maximize cognitive reserve?',
                options: [
                  'They strain eyesight in dim lighting',
                  'Repeating already-mastered routines lacks the sustained novelty needed to forge fresh neural links',
                  'They exclusively activate motor skills rather than vocabulary',
                  'They raise stress hormones dangerously'
                ],
                answer: 1,
                explainVi: 'Lặp lại thói quen đã thành thạo thiếu tính mới mẻ bền bỉ ("sustained novelty") để kích thích kết nối thần kinh mới.'
              },
              {
                qNum: 11,
                stem: 'Which combination of activities most powerfully stimulates adult neuroplasticity?',
                options: [
                  'Passive television viewing and afternoon napping',
                  'Sustained novel learning (like languages or music), dynamic social dialogue, and aerobic exercise',
                  'Memorizing phone numbers silently for ten minutes once a year',
                  'Avoiding all challenging conversations after age sixty'
                ],
                answer: 1,
                explainVi: 'Học ngoại ngữ, âm nhạc, đối thoại xã hội không kịch bản và vận động aerobic buộc nhiều vùng não phối hợp cùng lúc.'
              },
              {
                qNum: 12,
                stem: 'What encouraging implication can be drawn from paragraph 3 of the lecture?',
                options: [
                  'Adults can continue strengthening cognitive resilience well into midlife and older age',
                  'Cognitive reserve is strictly determined by genetics at birth',
                  'Only formal university degrees contribute to brain health',
                  'Physical exercise has no effect on neurological aging'
                ],
                answer: 0,
                explainVi: '"building reserve is never sealed off after youth" — người trưởng thành hoàn toàn có thể bồi đắp quỹ dự trữ nhận thức suốt đời.'
              }
            ]
          }
        ]
      }
    ],
    reading: {
      title: 'From Lifespan to Healthspan: Reimagining Society for the Hundred-Year Life',
      topicVi: 'Nhân khẩu học, Y tế Dự phòng & Tái cấu trúc Xã hội',
      wordCount: 525,
      passageHtml: `
        <p><span class="para-tag">[1]</span> Public discussion of population aging routinely adopts the vocabulary of crisis—"silver tsunamis," shrinking tax bases, and unsustainable pension bills. <mark class="ev-mark" data-ev="c103r1">Yet demographers point out that rising longevity is not an economic misfortune, but arguably humanity’s grandest public-health triumph: a child born in East Asia or Europe today can reasonably expect three extra decades of life compared with a great-grandparent born in 1920.</mark> The true policy predicament is not that people live longer, but that our institutions remain calibrated to a three-stage industrial life script—education, uninterrupted full-time work, and abrupt retirement at sixty—engineered for a sixty-five-year lifespan.</p>

        <p><span class="para-tag">[2]</span> Equally urgent is closing the widening chasm between "lifespan" (total years lived) and "healthspan" (years lived free from debilitating chronic illness). <mark class="ev-mark" data-ev="c103r2">Over recent decades, modern hospitals have excelled at rescuing patients from acute cardiac crises and extending survival, yet many seniors still spend their final ten to twelve years managing overlapping metabolic, mobility, and depressive conditions.</mark> <mark class="ev-mark" data-ev="c103r3">Reorienting healthcare budgets from late-stage acute repair toward midlife preventive medicine—strength training to preserve muscle mass, early vascular screening, and community nutrition coaching—compresses morbidity into a far shorter window near life’s end.</mark></p>

        <p><span class="para-tag">[3]</span> Extending healthspan inevitably transforms how societies conceptualize work and retirement. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="c103r4">Forcing healthy, experienced professionals out of the workforce overnight on an arbitrary birthday squanders vast institutional memory while frequently triggering a sudden loss of social purpose.</mark> <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="c103r5">Progressive employers in Japan and Scandinavia instead pioneer "phased retirement" and encore careers—allowing seasoned specialists over sixty to transition into three-day advisory roles, quality auditing, or apprenticeship mentoring without physically exhausting shifts.</mark> <span class="ins-marker">[C]</span> Crucially, such flexibility requires dismantling ageist hiring assumptions that falsely equate chronological age with technological rigidity. <span class="ins-marker">[D]</span></p>

        <p><span class="para-tag">[4]</span> Yet economic reforms alone cannot succeed if urban architecture sidelines older citizens. <mark class="ev-mark" data-ev="c103r6">Step-free public transit, longer pedestrian crosswalk signals, shaded neighborhood benches spaced every two hundred meters, and accessible lifelong-learning libraries determine whether an eighty-year-old remains an engaged neighbor or becomes housebound.</mark> Epidemiological studies reveal that chronic loneliness among homebound seniors carries a mortality risk comparable to smoking fifteen cigarettes daily—underscoring why <mark class="ev-mark" data-ev="c103r7">civic</mark> design is itself a branch of preventive medicine.</p>

        <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="c103r8">To be sure, blue-collar workers whose bodies have endured decades of heavy manual labor deserve earlier, dignified pension security rather than blanket hikes in retirement age.</mark> <mark class="ev-mark" data-ev="c103r9">Recognizing that diversity—pairing humane social protection for strenuous trades with flexible late-career pathways and lifelong preventive care—turns demographic aging from a fiscal liability into a multigenerational dividend.</mark> <mark class="ev-mark" data-ev="c103r10">Ultimately, the measure of a civilized society is not merely how many years it adds to human life, but how much vitality, dignity, and belonging it adds to those years.</mark></p>
      `,
      questions: [
        {
          id: 'c103r1', qNum: 1, type: 'Attitude',
          stem: 'How does paragraph 1 reframe the common media narrative of a "silver tsunami"?',
          options: [
            'By denying that pension budgets face demographic adjustments',
            'By portraying increased longevity as a major triumph undermined only by outdated twentieth-century social scripts',
            'By arguing that life expectancy has stopped growing in East Asia',
            'By claiming that retirement should be abolished completely at age eighty'
          ],
          answer: 1, evidenceId: 'c103r1',
          explainVi: 'Tuổi thọ tăng là thành tựu y tế công cộng vĩ đại; nút thắt nằm ở việc thể chế giáo dục – lao động – nghỉ hưu vẫn mắc kẹt ở kịch bản 3 chặng cũ.'
        },
        {
          id: 'c103r2', qNum: 2, type: 'Detail',
          stem: 'What gap between "lifespan" and "healthspan" is highlighted in paragraph 2?',
          options: [
            'Hospitals extend total years of survival, yet many seniors endure over a decade of overlapping chronic illnesses',
            'Healthspan has grown faster than lifespan in industrial countries',
            'Modern hospitals refuse to treat acute cardiac emergencies',
            'Midlife strength training shortens overall longevity'
          ],
          answer: 0, evidenceId: 'c103r2',
          explainVi: 'Y học kéo dài tổng số năm sống (lifespan), nhưng nhiều người cao tuổi vẫn phải chịu 10–12 năm cuối đời sống chung với đa bệnh lý mạn tính.'
        },
        {
          id: 'c103r3', qNum: 3, type: 'Detail',
          stem: 'What does "compressing morbidity" in paragraph 2 achieve?',
          options: [
            'Eliminating all hospital emergency rooms nationwide',
            'Shortening the period of chronic illness near the end of life through earlier preventive care',
            'Encouraging patients to ignore metabolic screenings until age seventy',
            'Replacing nutrition coaching with surgical interventions'
          ],
          answer: 1, evidenceId: 'c103r3',
          explainVi: 'Nén giai đoạn bệnh tật ("compresses morbidity into a far shorter window near life’s end") bằng y tế dự phòng từ tuổi trung niên.'
        },
        {
          id: 'c103r4', qNum: 4, type: 'Detail',
          stem: 'What twin harms result from abrupt mandatory retirement at an arbitrary age (paragraph 3)?',
          options: [
            'Higher factory accidents and lower student test scores',
            'Loss of valuable institutional expertise alongside a sudden drop in retirees’ sense of purpose',
            'Immediate bankruptcy of Japanese pension funds',
            'Shortages of office space for younger graduates'
          ],
          answer: 1, evidenceId: 'c103r4',
          explainVi: 'Lãng phí kho kinh nghiệm tổ chức quý giá đồng thời gây hụt hẫng mục đích sống đột ngột cho người nghỉ hưu.'
        },
        {
          id: 'c103r5', qNum: 5, type: 'Insertion',
          stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Yet keeping older staff in rigid, sixty-hour schedules is neither realistic nor desirable."',
          options: ['[A]', '[B]', '[C]', '[D]'],
          answer: 1, evidenceId: 'c103r5',
          explainVi: 'Trước [B] phê phán việc ép nghỉ đột ngột; câu chèn cân bằng lại rằng ép làm tiếp 60 giờ/tuần cũng phi thực tế, mở đường hoàn hảo cho mô hình "phased retirement" (nghỉ hưu từng bước 3 ngày/tuần) ngay sau [B].'
        },
        {
          id: 'c103r6', qNum: 6, type: 'Detail',
          stem: 'Why does the author compare severe loneliness to smoking fifteen cigarettes daily in paragraph 4?',
          options: [
            'To prove that tobacco taxes should fund public benches',
            'To emphasize that accessible urban design preventing social isolation directly saves lives',
            'To argue that eighty-year-olds should move into isolated rural farms',
            'To suggest that libraries are more harmful than crowded buses'
          ],
          answer: 1, evidenceId: 'c103r6',
          explainVi: 'So sánh số liệu dịch tễ nhấn mạnh thiết kế đô thị không rào cản giúp tránh cô lập xã hội chính là một nhánh của y tế dự phòng.'
        },
        {
          id: 'c103r7', qNum: 7, type: 'Vocab',
          stem: 'The word "civic" in paragraph 4 is closest in meaning to ______.',
          options: ['public and municipal', 'private and corporate', 'ancient and religious', 'surgical and clinical'],
          answer: 0, evidenceId: 'c103r7',
          explainVi: '"Civic design" = thiết kế không gian công cộng đô thị ("public and municipal").'
        },
        {
          id: 'c103r8', qNum: 8, type: 'Purpose',
          stem: 'Why does the author mention "blue-collar workers" in paragraph 5?',
          options: [
            'To argue that retirement ages should be raised identically for every occupation',
            'To introduce an ethical nuance showing that manual laborers need earlier pension protection rather than uniform retirement hikes',
            'To prove that manual trades suffer less physical wear than office jobs',
            'To criticize Scandinavian factories for hiring older advisors'
          ],
          answer: 1, evidenceId: 'c103r8',
          explainVi: 'Lập luận nhân văn, tinh tế chuẩn C1: không cào bằng tăng tuổi nghỉ hưu vì lao động chân tay nặng nhọc xứng đáng được nghỉ sớm an toàn.'
        },
        {
          id: 'c103r9', qNum: 9, type: 'Inference',
          stem: 'What can be inferred about the author’s policy approach to aging societies?',
          options: [
            'Effective adaptation requires tailored, multi-sector reforms spanning healthcare, labor flexibility, and city design',
            'Raising pension taxes alone resolves every challenge of population aging',
            'Preventive medicine works only for wealthy corporate executives',
            'Younger workers lose jobs whenever seniors work part-time as mentors'
          ],
          answer: 0, evidenceId: 'c103r9',
          explainVi: 'Cần phối hợp đa ngành (y tế dự phòng + lao động linh hoạt có phân hóa ngành nghề + thiết kế đô thị thân thiện).'
        },
        {
          id: 'c103r10', qNum: 10, type: 'Main Idea',
          stem: 'Which sentence best captures the concluding philosophical statement in paragraph 5?',
          options: [
            'Quality of health, dignity, and social inclusion matter as deeply as sheer longevity',
            'Extending maximum human lifespan to 120 years is medicine’s sole priority',
            'Pension budgets should focus solely on emergency hospital care',
            'Traditional three-stage careers remain optimal for modern cities'
          ],
          answer: 0, evidenceId: 'c103r10',
          explainVi: 'Thước đo xã hội văn minh không chỉ là cộng thêm bao nhiêu năm vào cuộc đời, mà là cộng thêm bao nhiêu sức sống, phẩm giá và sự gắn kết vào những năm tháng đó.'
        }
      ]
    },
    writing: {
      task1: {
        register: 'Thư mời Diễn giả Học thuật C1 (Formal Keynote Invitation • ≥150 từ • 1/3 điểm)',
        title: 'Thư mời Giáo sư Y tế Công cộng Quốc tế làm Diễn giả Chính Hội nghị Lão hóa Khỏe mạnh',
        promptEn: `You are the Organizing Chair of the Southeast Asian Forum on Healthy Aging and Preventive Medicine, hosted in Hanoi this November. You wish to invite Professor Kenji Takahashi from the University of Tokyo—a leading expert on age-friendly urban design—to deliver the opening keynote address.

Write a formal invitation letter to Professor Takahashi. In your letter, you should:
• explain the forum’s theme and why his specific research aligns closely with regional needs;
• outline the expected audience, keynote format (35-minute lecture + 15-minute Q&A), and covered hospitality (business-class airfare and accommodation);
• invite him to confirm availability by July 15 and offer to arrange an optional visit to a local community health clinic.`,
        outlineVi: [
          'Mở thư: Trân trọng gửi lời mời chính thức Giáo sư Takahashi làm Diễn giả Chính phiên khai mạc Diễn đàn tại Hà Nội tháng 11.',
          'Thân thư 1: Nêu lý do đặc biệt trân trọng công trình của ông về thiết kế đô thị thân thiện người cao tuổi và ý nghĩa cấp thiết với tốc độ già hóa tại Việt Nam & ASEAN.',
          'Thân thư 2: Nêu chi tiết chuyên nghiệp: đối tượng 400 bác sĩ, nhà quy hoạch & hoạch định chính sách; định dạng 35 phút diễn thuyết + 15 phút hỏi đáp; toàn bộ vé máy bay hạng thương gia & khách sạn 5 sao do Ban tổ chức đài thọ; gợi ý chuyến thăm thực địa mô hình chăm sóc sức khỏe cộng đồng.',
          'Kết thư: Mong nhận phản hồi trước 15/07 + Yours sincerely.'
        ],
        phrases: [
          'On behalf of the Organizing Committee, it is my distinct privilege to invite you to deliver...',
          'Your seminal fieldwork on age-friendly urban neighborhoods resonates deeply with...',
          'The plenary session will bring together roughly four hundred clinicians, planners, and policymakers...',
          'Naturally, the Forum will cover round-trip business-class airfare, accommodation, and local hospitality.',
          'Should your schedule permit, we would also be delighted to arrange a brief visit to...'
        ],
        modelEn: `Dear Professor Takahashi,

On behalf of the Organizing Committee, it is my distinct privilege to invite you to deliver the opening keynote address at the Southeast Asian Forum on Healthy Aging and Preventive Medicine, convening in Hanoi on November 12–13.

As Vietnam and neighboring economies navigate among the fastest demographic transitions in Asia, your seminal scholarship on age-friendly streetscapes and community-based preventive care resonates deeply with our central theme: "Extending Healthspan Through Civic and Clinical Innovation." Your insights into translating urban architecture into measurable geriatric well-being would illuminate vital pathways for regional leaders.

The opening plenary will gather approximately four hundred clinicians, municipal planners, and public-health policymakers. We envision a thirty-five-minute keynote lecture followed by a fifteen-minute moderated dialogue. Naturally, our committee will cover round-trip business-class airfare, four nights’ hotel accommodation, and full local hospitality. Should your schedule permit an additional half-day, we would also be delighted to host a private visit to our pilot intergenerational community health clinic.

We would be most grateful for confirmation of your availability by July 15, and I remain entirely at your disposal for any preliminary inquiries.

Yours sincerely,
Dr. Hoang Minh Tuan
Organizing Chair, Southeast Asian Forum on Healthy Aging`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Văn phong ngoại giao học thuật mẫu mực ("it is my distinct privilege", "seminal scholarship", "convening in Hanoi"), đầy đủ chi tiết hậu cần tinh tế, ~205 từ.'
      },
      task2: {
        essayType: 'Nguyên nhân & Giải pháp C1 (Causes & Solutions • ≥280 từ • 2/3 điểm)',
        title: 'Hội chứng Cô đơn Đô thị ở Người cao tuổi và Người trẻ: Nguyên nhân Cấu trúc & Giải pháp',
        promptEn: `Despite living in densely populated modern cities connected by instant digital communication, growing numbers of both young adults and elderly residents report experiencing chronic loneliness and social isolation.

Examine the underlying causes of this urban paradox and propose effective institutional and community solutions. Write at least 250 words.`,
        outlineVi: [
          'Mở bài: Nêu nghịch lý đô thị hiện đại (sống chen chúc cạnh hàng triệu người và kết nối mạng 24/7 nhưng cảm giác cô đơn mạn tính lại gia tăng ở cả người trẻ lẫn người cao tuổi) + Định hướng phân tích 2 nguyên nhân cấu trúc và giải pháp đồng bộ.',
          'Thân bài 1 — Nguyên nhân cấu trúc (2 Causes): (1) Biến đổi cấu trúc gia đình và không gian đô thị thương mại hóa (chung cư khép kín thay xóm ngõ mở; các "không gian thứ ba" miễn phí như sân chơi, thư viện, quán trà cộng đồng bị thu hẹp); (2) Ảo giác kết nối số thụ động thay thế cho tương tác trực tiếp có chiều sâu, cộng với áp lực giờ làm dài khiến việc hẹn gặp đời thực trở nên xa xỉ.',
          'Thân bài 2 — Giải pháp cấp thể chế và cộng đồng (2 Matched Solutions): (1) Quy hoạch đô thị coi "hạ tầng xã hội" (công viên có ghế ngồi, thư viện mở, nhà ở liên thế hệ) ngang hàng với đường sá; (2) Nhân rộng mô hình "kê đơn xã hội" (social prescribing) tại trạm y tế phường — kết nối người cô đơn với câu lạc bộ đi bộ, làm vườn, cố vấn cộng đồng — đi kèm quy chế tôn trọng giờ nghỉ tại doanh nghiệp.',
          'Kết bài: Khẳng định cô đơn đô thị không phải lỗi yếu đuối cá nhân mà là bài toán thiết kế cộng đồng có thể chữa lành bằng không gian sống nhân văn.'
        ],
        phrases: [
          'One of the starkest ironies of contemporary metropolitan life is the epidemic of solitude amid physical crowding.',
          'Rather than stemming merely from individual shyness, this paradox reflects deeper structural shifts.',
          'Foremost is the erosion of accessible "third places" alongside nuclearized high-rise living.',
          'Addressing a systemic civic deficit demands intentional interventions across urban planning and community health.',
          'Ultimately, loneliness is not an inevitable price of modernization, but a design challenge societies can consciously remedy.'
        ],
        modelEn: `One of the starkest ironies of contemporary metropolitan life is the quiet spread of chronic loneliness amid unprecedented physical density and round-the-clock digital connectivity. Affecting both relocated young professionals and aging retirees, this epidemic stems less from personal frailty than from structural shifts in urban design and social rhythms—shifts that demand deliberate institutional remedies.

Two interlocking forces drive modern urban isolation. Foremost is the disappearance of accessible "third places"—informal, non-commercial arenas outside home and work where neighbors cross paths effortlessly. High-rise apartment towers with private elevators, long suburban commutes, and commercialized boulevards leave scant room for casual porch conversations, particularly stranding retirees whose adult children work demanding hours across town. Compounding this spatial fragmentation is the substitution of curated digital scrolling for reciprocal presence. While messaging apps sustain superficial updates, algorithmic feeds absorb scarce evening hours that once nurtured neighborhood clubs, volunteer associations, or unhurried dinners—leaving young adults hyper-connected online yet emotionally unseen offline.

Rebuilding urban belonging requires treating social infrastructure as a core public-health investment. At the municipal level, urban planners should mandate barrier-free pocket parks, sunlit community libraries, and mixed-generation housing developments where students and seniors share ground-floor gardens and kitchens. Simultaneously, primary healthcare clinics can adopt "social prescribing"—a proven practice in Britain and Japan whereby doctors connect isolated patients not solely to medication, but to funded walking circles, choir groups, and neighborhood mentoring networks. Employers, too, play a vital role by curbing chronic after-hours overtime so working adults retain the time and emotional bandwidth to invest in friendships and civic life.

Ultimately, urban loneliness is neither a private character flaw nor an unavoidable byproduct of economic progress. By designing humane, walkable neighborhoods and nurturing real-world civic rituals, modern cities can transform physical proximity back into genuine human community.`,
        rubricVi: 'Đạt chuẩn C1 xuất sắc (9.5): Khái niệm xã hội học đắt giá ("third places", "spatial fragmentation", "social prescribing"), phân tích chạm sâu cả hai đối tượng người trẻ & người cao tuổi, ~320 từ.'
      }
    },
    speaking: {
      part1: [
        {
          topicEn: 'Let’s talk about healthy aging and longevity.',
          questions: [
            { q: 'What habits do the healthiest older people you know share in common?', sample: 'Every vibrant octogenarian I admire shares three traits: waking early for gentle outdoor exercise, staying genuinely curious about current events, and maintaining a warm circle of neighbors or grandchildren.' },
            { q: 'Should retired professionals remain active in part-time mentoring or volunteering?', sample: 'Yes, if they wish to. Sharing hard-earned craft or leadership wisdom benefits younger generations immensely while giving retirees a deeply fulfilling daily rhythm.' },
            { q: 'Do people in your country talk openly enough about mental health?', sample: 'Younger urban generations have grown far more open and empathetic toward burnout and anxiety, though stigma still lingers among older adults who were taught to endure stress silently.' }
          ]
        },
        {
          topicEn: 'Now, let’s talk about neighborhoods and community.',
          questions: [
            { q: 'Do you know your immediate neighbors well?', sample: 'Fairly well—we share a building chat group for package alerts and greet each other warmly in the elevator, though daily chats are definitely briefer than in my parents’ old street neighborhood.' },
            { q: 'What facility makes a residential neighborhood feel truly welcoming?', sample: 'A shaded, car-free community courtyard with benches where toddlers learn to cycle while seniors practice tai chi brings instant warmth to any block.' },
            { q: 'How can busy young residents stay connected with elderly relatives living far away?', sample: 'Short, predictable weekly video routines—like a ten-minute Sunday morning coffee call—keep bonds far warmer than rare, overly formal holiday phone calls.' }
          ]
        }
      ],
      part2: {
        situationEn: 'A municipal Health Department has funding to launch one new city-wide preventive health initiative aimed at adults aged fifty and over. Three options are under review:',
        options: [
          { label: 'Option A', text: 'Establishing free neighborhood "Active Aging Hubs" offering morning strength classes, blood-pressure checks, and social tea clubs' },
          { label: 'Option B', text: 'Distributing expensive fitness-tracking smartwatches to 10,000 seniors without follow-up coaching' },
          { label: 'Option C', text: 'Building a single luxury private geriatric hospital on the far outskirts of the city' }
        ],
        frameworkVi: [
          'Chọn Option A (Mở các Điểm "Lão hóa Chủ động" ngay tại khu phố kết hợp tập sức mạnh buổi sáng, đo huyết áp và câu lạc bộ trà giao lưu).',
          '2 lợi ích C1: (1) Đánh trúng đồng thời cả 3 trụ cột sức khỏe tuổi già: thể chất (duy trì khối cơ), sàng lọc tim mạch sớm và kết nối xã hội chống cô đơn; (2) Nằm ngay gần nhà nên người lớn tuổi dễ đi bộ tới đều đặn mỗi ngày.',
          'Phản biện B & C: Phát đồng hồ thông minh không có người hướng dẫn dễ bị bỏ xó trong ngăn kéo vì rào cản công nghệ; xây 1 bệnh viện tư xa hoa ở ngoại ô chỉ phục vụ nhóm nhỏ có tiền ở giai đoạn bệnh đã nặng, đi ngược mục tiêu y tế dự phòng toàn dân.'
        ],
        modelSpeech: `When allocating public-health funds to expand healthy longevity for residents aged fifty and above, Option A—establishing accessible neighborhood Active Aging Hubs—is unmistakably the highest-impact choice.

Its power lies in tackling physical and emotional health simultaneously at the doorstep. Placing free strength-and-balance classes, routine blood-pressure monitoring, and warm social tea circles right inside local wards removes transportation barriers and builds lasting peer accountability—preventing falls, cardiovascular crises, and silent loneliness all at once.

Neither alternative matches this preventive reach. Handing out expensive smartwatches without human coaching ignores how frequently unfamiliar gadgets end up abandoned in drawers; passive step counters cannot replace real community encouragement. Meanwhile, constructing a single luxury geriatric hospital on the distant outskirts treats illness only after health has deteriorated and prices out ordinary retirees—undermining the core mission of equitable preventive care.

Therefore, neighborhood Active Aging Hubs offer the most inclusive, humane, and cost-effective path to vibrant longevity.`
      },
      part3: {
        centralTopic: 'Societies can adapt positively to rapid population aging',
        nodes: {
          top: 'Invest in midlife preventive care',
          left: 'Offer flexible phased retirement',
          right: 'Design age-friendly public spaces',
          ownIdea: '[Your own idea] → Foster intergenerational housing & lifelong learning'
        },
        modelSpeech: `Rather than treating population aging as an inevitable demographic decline, forward-looking nations can harness longer lives as a profound social dividend through coordinated structural reform.

First, pivoting healthcare investment toward midlife preventive medicine—prioritizing muscular strength, early vascular screening, and healthy nutrition—compresses chronic illness and extends vigorous healthspan well into residents’ seventies and eighties. Second, replacing abrupt mandatory retirement with flexible, phased advisory roles allows seasoned professionals to contribute institutional wisdom without physical burnout while stabilizing pension finances. Third, universal urban design—step-free transit, ample benches, and well-lit crossings—enables older adults to remain independent consumers and active citizens rather than isolated dependents.

Adding an idea of my own, fostering intergenerational housing and open senior university courses bridges generational empathy while continually stimulating adult cognitive reserve.

Ultimately, when healthcare, workplaces, and urban spaces evolve in tandem with human longevity, an aging society becomes wiser, kinder, and remarkably resilient.`,
        followUps: [
          { q: 'Will keeping older employees working longer reduce job opportunities for young graduates?', sample: 'Economic evidence largely refutes that "lump-of-labor fallacy." Senior advisors and digital-native juniors hold complementary skills; keeping experienced workers earning and spending actually expands overall economic demand.' },
          { q: 'How can traditional Asian expectations of family eldercare adapt when adult children work full-time in nuclear families?', sample: 'By combining deep filial devotion with professional daytime community care centers and home-visit nurses—relieving family caregivers from burnout while preserving warm daily family presence.' },
          { q: 'What single change would make your own city immediately friendlier for an eighty-year-old pedestrian?', sample: 'Clearing parked motorbikes off sidewalks, smoothing uneven curbs into gentle ramps, and extending green pedestrian crossing timers by five extra seconds.' }
        ]
      }
    }
  }
];
