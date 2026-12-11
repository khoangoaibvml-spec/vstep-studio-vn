/* ==========================================================================
   VSTEP READING BANK — Full 40-Question Exam Set (4 Passages × 10 Questions)
   Chuẩn Quyết định 729/QĐ-BGDĐT (60 phút • 40 câu A/B/C/D):
   - Đủ tất cả dạng câu hỏi đặc trưng VSTEP: Main Idea, Detail, EXCEPT,
     Vocabulary-in-Context, Pronoun Reference, Sentence Insertion [A][B][C][D],
     Inference & Author's Attitude/Rhetorical Purpose.
   ========================================================================== */

window.VSTEP_READING = [
  {
    id: 'p1',
    order: 1,
    badge: 'Passage 1 • Câu 1–10',
    level: 'B2',
    topicVi: 'Sinh học Nhịp sinh học & Sức khỏe Đô thị',
    title: 'Circadian Biology and the Hidden Cost of Artificial Light at Night',
    wordCount: 495,
    passageHtml: `
      <p><span class="para-tag">[1]</span> For nearly four billion years, life on Earth evolved under a predictable oscillation between brilliant solar daylight and profound nocturnal darkness. <mark class="ev-mark" data-ev="p1q1">Within humans, this environmental rhythm is orchestrated by the suprachiasmatic nucleus (SCN), a pinhead-sized cluster of roughly twenty thousand neurons nestled in the hypothalamus that synchronizes hormone secretion, core body temperature, and cellular repair with the twenty-four-hour day.</mark> Until the widespread electrification of cities a century ago, human exposure to short-wavelength light vanished abruptly at dusk.</p>

      <p><span class="para-tag">[2]</span> Modern urban environments have blurred that ancient boundary. Streetlamps, illuminated billboards, and back-lit screens bathe evening routines in blue-enriched wavelengths between 460 and 480 nanometers. <mark class="ev-mark" data-ev="p1q3">Specialized retinal ganglion cells containing a photopigment called melanopsin are exquisitely sensitive to this spectrum, even in individuals who are otherwise visually impaired.</mark> When stimulated after sunset, <mark class="ev-mark" data-ev="p1q4">they</mark> transmit a daytime signal directly to the SCN, <mark class="ev-mark" data-ev="p1q2">suppressing</mark> pineal production of melatonin—the chemical messenger that prepares organs for restorative night modes.</p>

      <p><span class="para-tag">[3]</span> <mark class="ev-mark" data-ev="p1q5">Public discussion often frames evening screen exposure merely as a cause of delayed sleep onset, yet chronobiologists emphasize that circadian disruption reaches far beyond feeling drowsy the next morning.</mark> Peripheral clocks exist inside liver, pancreatic, and cardiovascular tissues, expecting metabolic rest during darkness. <mark class="ev-mark" data-ev="p1q6">Controlled clinical trials show that dim room lighting of just 100 lux during late-evening meals elevates post-meal insulin resistance, blunts nocturnal blood-pressure dipping, and alters gene expression linked to DNA repair.</mark> Note, however, that daytime visual acuity remains unaffected by short-term evening light exposure.</p>

      <p><span class="para-tag">[4]</span> Equally overlooked is the inverse half of the equation: light starvation during working hours. <mark class="ev-mark" data-ev="p1q7">Office employees spend ninety percent of their day indoors under 300-lux ceiling fixtures—barely a fraction of the 10,000 to 50,000 lux available outdoors even under an overcast sky.</mark> Without a strong morning photic anchor, the internal clock becomes <mark class="ev-mark" data-ev="p1q8">susceptible</mark> to drifting later each night. <mark class="ev-mark" data-ev="p1q9">Paradoxically, bright morning sunlight acts as biological armor: volunteers who received forty-five minutes of outdoor daylight before 9:00 a.m. experienced significantly less melatonin suppression when exposed to tablet screens that same evening.</mark></p>

      <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="p1q10">Consequently, sleep researchers advocate a dual "bright days, dark nights" protocol rather than demonizing technology altogether.</mark> Shifting municipal streetlights toward warm amber LEDs, dimming household fixtures two hours before bedtime, and prioritizing morning outdoor commutes offer low-cost interventions capable of realigning modern physiology with its evolutionary blueprint.</p>
    `,
    questions: [
      {
        id: 'p1q1',
        qNum: 1,
        type: 'Detail',
        level: 'B2',
        stem: 'According to paragraph 1, what is the primary role of the suprachiasmatic nucleus (SCN)?',
        options: [
          'Filtering ultraviolet radiation before it reaches the retina',
          'Coordinating internal physiological processes with the daily light-dark cycle',
          'Generating electrical impulses that power conscious visual memory',
          'Protecting brain neurons from sudden drops in outdoor temperature'
        ],
        answer: 1,
        evidenceId: 'p1q1',
        explainVi: 'Đoạn [1] nêu rõ SCN đồng bộ hóa (synchronizes) việc tiết hormone, thân nhiệt và sửa chữa tế bào theo chu kỳ 24 giờ ngày-đêm.'
      },
      {
        id: 'p1q2',
        qNum: 2,
        type: 'Vocab',
        level: 'B2',
        stem: 'The word "suppressing" in paragraph 2 is closest in meaning to ______.',
        options: [
          'accelerating',
          'inhibiting',
          'measuring',
          'imitating'
        ],
        answer: 1,
        evidenceId: 'p1q2',
        explainVi: '"Suppressing" = kìm hãm, ức chế sự tiết melatonin, đồng nghĩa chính xác với "inhibiting".'
      },
      {
        id: 'p1q3',
        qNum: 3,
        type: 'Inference',
        level: 'B2–C1',
        stem: 'What can be inferred from paragraph 2 about melanopsin-containing retinal cells?',
        options: [
          'They respond only to natural sunlight and ignore LED screens',
          'They function through a pathway distinct from ordinary image-forming vision',
          'They degenerate rapidly in people living in rural areas',
          'They produce melatonin directly inside the eye'
        ],
        answer: 1,
        evidenceId: 'p1q3',
        explainVi: 'Câu dẫn chứng ghi: nhạy cảm với phổ ánh sáng xanh "even in individuals who are otherwise visually impaired" (ngay cả ở người khiếm thị), suy ra chúng hoạt động độc lập với thị giác tạo ảnh thông thường.'
      },
      {
        id: 'p1q4',
        qNum: 4,
        type: 'Reference',
        level: 'B2',
        stem: 'The word "they" in paragraph 2 refers to ______.',
        options: [
          'illuminated billboards',
          'blue-enriched wavelengths',
          'specialized retinal ganglion cells',
          'restorative night modes'
        ],
        answer: 2,
        evidenceId: 'p1q4',
        explainVi: '"Specialized retinal ganglion cells... When stimulated after sunset, they transmit a daytime signal..." — "they" quy chiếu về các tế bào hạch võng mạc chuyên biệt.'
      },
      {
        id: 'p1q5',
        qNum: 5,
        type: 'Purpose',
        level: 'B2',
        stem: 'Why does the author mention "delayed sleep onset" in paragraph 3?',
        options: [
              'To argue that insomnia is purely psychological rather than biological',
              'To contrast a narrow popular view with broader systemic metabolic effects',
              'To prove that morning drowsiness cannot be measured clinically',
              'To recommend prescription sleeping pills for shift workers'
            ],
        answer: 1,
        evidenceId: 'p1q5',
        explainVi: 'Tác giả nêu cách nhìn hạn hẹp của công chúng ("merely as a cause of delayed sleep onset") để đối lập ("yet... reaches far beyond") với các hệ lụy chuyển hóa toàn thân.'
      },
      {
        id: 'p1q6',
        qNum: 6,
        type: 'EXCEPT',
        level: 'B2',
        stem: 'According to paragraph 3, all of the following are linked to late-evening room lighting EXCEPT ______.',
        options: [
          'higher insulin resistance after evening meals',
          'reduced nighttime drop in blood pressure',
          'changes in DNA-repair gene activity',
          'permanent loss of daytime visual sharpness'
        ],
        answer: 3,
        evidenceId: 'p1q6',
        explainVi: 'Ba ý A, B, C đều có trong câu thử nghiệm lâm sàng; câu cuối đoạn [3] khẳng định "daytime visual acuity remains unaffected" nên D là đáp án EXCEPT.'
      },
      {
        id: 'p1q7',
        qNum: 7,
        type: 'Detail',
        level: 'B2',
        stem: 'What point does paragraph 4 make about standard indoor office lighting?',
        options: [
          'It exceeds outdoor brightness on cloudy winter mornings',
          'It provides far less light intensity than natural outdoor daylight',
          'It emits dangerous levels of ultraviolet radiation',
          'It resets the circadian clock within fifteen minutes'
        ],
        answer: 1,
        evidenceId: 'p1q7',
        explainVi: 'Đèn trần văn phòng chỉ đạt ~300 lux, quá nhỏ so với 10.000–50.000 lux ngoài trời ngay cả khi nhiều mây.'
      },
      {
        id: 'p1q8',
        qNum: 8,
        type: 'Vocab',
        level: 'B2',
        stem: 'The word "susceptible" in paragraph 4 is closest in meaning to ______.',
        options: [
          'resistant',
          'vulnerable',
          'indifferent',
          'identical'
        ],
        answer: 1,
        evidenceId: 'p1q8',
        explainVi: '"Susceptible to" = dễ bị ảnh hưởng / tổn thương bởi, đồng nghĩa chuẩn B2 với "vulnerable".'
      },
      {
        id: 'p1q9',
        qNum: 9,
        type: 'Detail',
        level: 'B2–C1',
        stem: 'According to paragraph 4, how does bright morning sunlight benefit evening screen users?',
        options: [
          'It eliminates the need for more than five hours of sleep',
          'It buffers their circadian system against evening melatonin suppression',
          'It blocks blue wavelengths from entering the cornea at night',
          'It lowers indoor office temperatures throughout the afternoon'
        ],
        answer: 1,
        evidenceId: 'p1q9',
        explainVi: 'Tiếp xúc nắng sáng 45 phút trước 9h đóng vai trò như "giáp sinh học", giúp giảm đáng kể mức ức chế melatonin khi dùng màn hình vào tối cùng ngày.'
      },
      {
        id: 'p1q10',
        qNum: 10,
        type: 'Main Idea',
        level: 'B2',
        stem: 'Which of the following best summarizes the author’s overall recommendation?',
        options: [
          'Banning digital screens after 6:00 p.m. across urban households',
          'Pairing abundant morning daylight exposure with dimmer, warmer evening lighting',
          'Replacing all municipal streetlights with high-intensity white LEDs',
          'Taking synthetic melatonin supplements before every evening meal'
        ],
        answer: 1,
        evidenceId: 'p1q10',
        explainVi: 'Đoạn kết [5] đúc kết giải pháp cốt lõi: giao thức kép "bright days, dark nights" (tăng ánh sáng tự nhiên buổi sáng + giảm và làm ấm ánh sáng buổi tối).'
      }
    ]
  },

  {
    id: 'p2',
    order: 2,
    badge: 'Passage 2 • Câu 11–20',
    level: 'B2+',
    topicVi: 'Khoa học Nhận thức & Phương pháp Học tập',
    title: 'The Sensorimotor Advantage: Why Handwriting Fosters Deeper Conceptual Encoding',
    wordCount: 505,
    passageHtml: `
      <p><span class="para-tag">[1]</span> Walk into almost any university lecture hall today and the dominant soundtrack is the rhythmic clatter of laptop keyboards. Typing allows students to capture spoken explanations at sixty or more words per minute—roughly triple the speed of longhand writing. <mark class="ev-mark" data-ev="p2q11">Intuitively, a fuller transcript ought to produce superior exam performance, yet controlled educational experiments repeatedly demonstrate the opposite when students are tested on conceptual synthesis rather than rote dates.</mark></p>

      <p><span class="para-tag">[2]</span> In a seminal series of investigations by Pam Mueller and Daniel Oppenheimer, undergraduates watched academic lectures while taking notes either on laptops or in paper notebooks. <mark class="ev-mark" data-ev="p2q12">Although typists produced nearly seventy percent more words, a high proportion consisted of verbatim overlap—strings copied word-for-word from the speaker without semantic restructuring.</mark> Longhand writers, constrained by slower hand movements, were forced to listen for underlying arguments, <mark class="ev-mark" data-ev="p2q13">distill</mark> core relationships, and rephrase ideas in their own shorthand. Even when laptop users were explicitly warned against transcribing mechanically, the temptation of speed still pulled them toward shallower processing.</p>

      <p><span class="para-tag">[3]</span> Recent high-density electroencephalography (EEG) studies from the Norwegian University of Science and Technology add a neurobiological dimension to <mark class="ev-mark" data-ev="p2q14">this behavioral finding</mark>. <span class="ins-marker">[A]</span> When participants formed letters using a stylus or pen, researchers recorded widespread theta-wave synchronization across parietal and central brain regions critical for memory consolidation. <span class="ins-marker">[B]</span> <mark class="ev-mark" data-ev="p2q15">Pressing uniform keys involves repetitive ballistic finger taps—pressing the "A" key feels kinesthetically identical to pressing "K"—whereas shaping each handwritten character demands continuous visual-motor feedback, variable pressure, and spatial trajectory planning.</mark> <span class="ins-marker">[C]</span> <mark class="ev-mark" data-ev="p2q16">This rich sensorimotor trace acts as an extra retrieval hook inside hippocampal networks.</mark> <span class="ins-marker">[D]</span></p>

      <p><span class="para-tag">[4]</span> Spatial memory reinforces the advantage further. <mark class="ev-mark" data-ev="p2q17">Readers and note-takers construct an implicit mental map of physical pages, recalling that a key counterargument sat near an arrow sketched in the upper-left margin.</mark> Infinite vertical scrolling on digital documents dissolves fixed page landmarks, weakening spatial anchors that aid recall under exam pressure. Nevertheless, digital tablets paired with active styluses preserve motor benefits while offering searchable archives—suggesting that the <mark class="ev-mark" data-ev="p2q18">culprit</mark> is uniform keyboarding rather than screens per se.</p>

      <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="p2q20">None of these findings imply that keyboards belong in museums; drafting lengthy essays, organizing bibliographies, and collaborating across time zones unquestionably benefit from digital speed.</mark> Rather, cognitive scientists recommend matching the tool to the stage of thought: slowing down with pen or stylus when first wrestling with unfamiliar concepts, then switching to keyboards once comprehension has solidified into structured prose.</p>
    `,
    questions: [
      {
        id: 'p2q11',
        qNum: 11,
        type: 'Detail',
        level: 'B2',
        stem: 'What counterintuitive pattern is introduced in paragraph 1?',
        options: [
          'Students type much more slowly in lecture halls than at home',
          'Recording more words on a laptop often fails to yield better conceptual comprehension',
          'University professors prohibit paper notebooks in introductory courses',
          'Rote memorization of historical dates is harder than conceptual synthesis'
        ],
        answer: 1,
        evidenceId: 'p2q11',
        explainVi: 'Nghịch lý ở đoạn [1]: gõ phím nhanh gấp 3 lần giúp ghi được nhiều chữ hơn, nhưng khi kiểm tra tư duy tổng hợp khái niệm (conceptual synthesis) thì kết quả lại kém hơn viết tay.'
      },
      {
        id: 'p2q12',
        qNum: 12,
        type: 'Detail',
        level: 'B2',
        stem: 'In Mueller and Oppenheimer’s study, why did laptop note-takers process material more superficially?',
        options: [
          'They spent half the lecture browsing unrelated websites',
          'They tended to copy the lecturer’s exact phrasing without reframing meaning',
          'Their laptop batteries ran out before the summary slides',
          'They wrote seventy percent fewer words than notebook users'
        ],
        answer: 1,
        evidenceId: 'p2q12',
        explainVi: '"verbatim overlap—strings copied word-for-word from the speaker without semantic restructuring" = chép nguyên văn từng chữ mà không tái cấu trúc ý nghĩa.'
      },
      {
        id: 'p2q13',
        qNum: 13,
        type: 'Vocab',
        level: 'B2–C1',
        stem: 'The word "distill" in paragraph 2 is closest in meaning to ______.',
        options: [
          'exaggerate',
          'extract the essential meaning of',
          'postpone indefinitely',
          'memorize alphabetically'
        ],
        answer: 1,
        evidenceId: 'p2q13',
        explainVi: '"Distill" (chưng cất / chắt lọc tinh túy) trong ngữ cảnh ghi bài học thuật nghĩa là chắt lọc những mối liên hệ cốt lõi ("extract the essential meaning of").'
      },
      {
        id: 'p2q14',
        qNum: 14,
        type: 'Reference',
        level: 'B2',
        stem: 'The phrase "this behavioral finding" in paragraph 3 refers to ______.',
        options: [
          'the triple typing speed achieved by computer programmers',
          'the deeper conceptual learning observed among longhand note-takers',
          'the high cost of electroencephalography sensors in Norway',
          'the decline of cursive handwriting in primary schools'
        ],
        answer: 1,
        evidenceId: 'p2q14',
        explainVi: 'Cụm "this behavioral finding" nối tiếp kết quả thực nghiệm hành vi ở đoạn [2]: người viết tay hiểu sâu khái niệm hơn người gõ phím chép nguyên văn.'
      },
      {
        id: 'p2q15',
        qNum: 15,
        type: 'Detail',
        level: 'B2–C1',
        stem: 'According to paragraph 3, how does handwriting differ neurologically from pressing keyboard keys?',
        options: [
          'Handwriting uses only visual cortex areas while typing engages motor cortex',
          'Each handwritten letter requires distinct visual-motor coordination and spatial control',
          'Typing produces stronger theta-wave synchronization in the parietal lobe',
          'Handwriting suppresses hippocampal activity to prevent sensory overload'
        ],
        answer: 1,
        evidenceId: 'p2q15',
        explainVi: 'Gõ phím chỉ là động tác gõ ngón tay đồng nhất (phím A giống phím K), còn viết tay đòi hỏi phản hồi thị giác-vận động liên tục, lực nhấn biến thiên và định hướng không gian riêng cho từng nét chữ.'
      },
      {
        id: 'p2q16',
        qNum: 16,
        type: 'Insertion',
        level: 'C1',
        stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"By contrast, tapping keys on a standard keyboard elicited far weaker neural connectivity across those same memory hubs."',
        options: [
          '[A]',
          '[B]',
          '[C]',
          '[D]'
        ],
        answer: 1,
        evidenceId: 'p2q16',
        explainVi: 'Câu trước [B] mô tả sóng theta lan tỏa mạnh khi viết bằng bút/stylus; câu cần chèn bắt đầu bằng "By contrast, tapping keys..." tạo bước chuyển đối lập hoàn hảo sang câu ngay sau [B] giải thích vì sao "Pressing uniform keys involves repetitive ballistic finger taps...".'
      },
      {
        id: 'p2q17',
        qNum: 17,
        type: 'Detail',
        level: 'B2',
        stem: 'Why does infinite vertical scrolling on screens weaken recall compared to physical pages?',
        options: [
          'Screen brightness erases short-term visual memory',
          'It removes stable page boundaries that help anchor where ideas appeared',
          'Digital fonts cannot display margin arrows or diagrams',
          'Scrolling forces readers to vocalize every word silently'
        ],
        answer: 1,
        evidenceId: 'p2q17',
        explainVi: '"Infinite vertical scrolling... dissolves fixed page landmarks, weakening spatial anchors that aid recall".'
      },
      {
        id: 'p2q18',
        qNum: 18,
        type: 'Vocab',
        level: 'B2',
        stem: 'The word "culprit" in paragraph 4 is closest in meaning to ______.',
        options: [
          'breakthrough',
          'underlying cause of the problem',
          'unintended beneficiary',
          'hardware accessory'
        ],
        answer: 1,
        evidenceId: 'p2q18',
        explainVi: '"Culprit" (thủ phạm / nguyên nhân gây hạn chế) = "underlying cause of the problem".'
      },
      {
        id: 'p2q19',
        qNum: 19,
        type: 'Inference',
        level: 'C1',
        stem: 'What can be inferred from paragraph 4 about taking handwritten notes with a stylus on a digital tablet?',
        options: [
          'It suffers from the exact same verbatim-copying trap as laptop typing',
          'It combines neurological encoding benefits of handwriting with digital convenience',
          'It requires special EEG training before students can use it in class',
          'It completely prevents students from drawing diagrams in margins'
        ],
        answer: 1,
        evidenceId: 'p2q18',
        explainVi: '"digital tablets paired with active styluses preserve motor benefits while offering searchable archives" — kết hợp được lợi thế vận động-thần kinh của viết tay với kho lưu trữ số dễ tra cứu.'
      },
      {
        id: 'p2q20',
        qNum: 20,
        type: 'Main Idea',
        level: 'B2–C1',
        stem: 'What is the author’s concluding perspective in paragraph 5?',
        options: [
          'Universities should ban laptops from all humanities and science courses',
          'Learners should use handwriting for initial conceptual encoding and keyboards for drafting',
          'Paper notebooks will soon replace cloud collaboration tools in workplaces',
          'Typing speed training is the best predictor of academic achievement'
        ],
        answer: 1,
        evidenceId: 'p2q20',
        explainVi: 'Kết luận cân bằng: chọn công cụ phù hợp từng giai đoạn tư duy — viết tay/stylus khi mới tiếp thu khái niệm khó, và chuyển sang bàn phím khi soạn thảo văn bản dài.'
      }
    ]
  },

  {
    id: 'p3',
    order: 3,
    badge: 'Passage 3 • Câu 21–30',
    level: 'B2–C1',
    topicVi: 'Sinh thái học Dòng sông & Quản trị Rủi ro Lũ lụt',
    title: 'Rewilding Floodplains: Ecological Engineering Beyond Concrete Levees',
    wordCount: 515,
    passageHtml: `
      <p><span class="para-tag">[1]</span> Throughout the industrial era, river management rested on an ambition of geometric control. Meandering waterways were dredged, straightened into shipping canals, and hemmed in behind towering earthen dikes or concrete levees so adjacent floodplains could be converted into prime real estate and intensive farmland. <mark class="ev-mark" data-ev="p3q21">In calm decades, such embankments fostered a comforting illusion of permanence, encouraging municipalities to approve dense neighborhoods right up to the levee toe.</mark></p>

      <p><span class="para-tag">[2]</span> Hydrologists term this behavioral trap the "levee effect." <mark class="ev-mark" data-ev="p3q22">When a river is detached from its natural floodplain, floodwaters that once spread harmlessly across wide marshes are squeezed into a narrow chute, raising both water velocity and crest height downstream.</mark> Worse still, eliminating modest annual overflows starves agricultural soils of nutrient-rich silt while raising the stakes of an eventual breach: when a century-scale storm finally overtops a rigid wall, catastrophe strikes communities that had stopped preparing for water altogether.</p>

      <p><span class="para-tag">[3]</span> Confronting record river surges in the mid-1990s, the Netherlands broke with centuries of purely defensive dike-raising through its landmark <em>Room for the River</em> program. <span class="ins-marker">[A]</span> <mark class="ev-mark" data-ev="p3q23">Across more than thirty sites along the Rhine delta, engineers set levees several hundred meters farther inland, excavated side channels, and lowered artificial groynes so swollen rivers could expand laterally during winter peaks.</mark> <span class="ins-marker">[B]</span> Far from turning land into barren swamp, <mark class="ev-mark" data-ev="p3q24">these buffer zones</mark> double as grazing pastures, cycling trails, and migratory bird sanctuaries for ten dry months of the year. <span class="ins-marker">[C]</span> Farmers participating in flood-easement contracts receive <mark class="ev-mark" data-ev="p3q25">remuneration</mark> for allowing their low-lying fields to act as temporary overflow basins during extreme alerts. <span class="ins-marker">[D]</span></p>

      <p><span class="para-tag">[4]</span> In upland watersheds, ecological restoration operates on an even smaller, self-maintaining scale. <mark class="ev-mark" data-ev="p3q27">Reintroducing Eurasian beavers or constructing leaky wooden dams across headwater streams slows mountain runoff before tributaries converge into a single destructive torrent.</mark> <mark class="ev-mark" data-ev="p3q28">Monitoring across British catchments found that series of beaver-engineered ponds delayed flood peaks by several hours and reduced downstream peak discharge by up to thirty percent, while trapping agricultural phosphorus that would otherwise trigger toxic algal blooms.</mark></p>

      <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="p3q29">Transitioning toward living floodplains is neither frictionless nor universally applicable; densely packed historic city centers still depend on reinforced floodwalls, and negotiating land buyouts demands patient political consensus.</mark> <mark class="ev-mark" data-ev="p3q30">Yet economic audits consistently show that giving rivers controlled space to breathe costs a fraction of perpetually elevating concrete barriers against an intensifying hydrological cycle—while yielding biodiversity dividends that concrete can never replicate.</mark></p>
    `,
    questions: [
      {
        id: 'p3q21',
        qNum: 21,
        type: 'Detail',
        level: 'B2',
        stem: 'What unintended social consequence is associated with the "illusion of permanence" in paragraph 1?',
        options: [
          'Shipping companies abandoned inland river transport',
          'Cities permitted heavy residential construction directly beside flood barriers',
          'Farmers stopped irrigating crops during summer droughts',
          'Engineers refused to inspect concrete dikes for decades'
        ],
        answer: 1,
        evidenceId: 'p3q21',
        explainVi: 'Đê bê tông tạo cảm giác an toàn giả tạo ("illusion of permanence"), khiến chính quyền cấp phép xây dựng khu dân cư dày đặc sát chân đê ("right up to the levee toe").'
      },
      {
        id: 'p3q22',
        qNum: 22,
        type: 'Detail',
        level: 'B2–C1',
        stem: 'According to paragraph 2, how does confining a river within narrow embankments affect downstream areas?',
        options: [
          'It slows river currents and deposits excess fertile silt downstream',
          'It accelerates water flow and increases flood peak levels downstream',
          'It lowers water temperatures enough to restore native fish stocks',
          'It diverts floodwaters automatically into underground limestone caves'
        ],
        answer: 1,
        evidenceId: 'p3q22',
        explainVi: 'Nước lũ bị ép vào lòng kênh hẹp ("squeezed into a narrow chute"), làm tăng cả vận tốc dòng chảy lẫn đỉnh lũ ở hạ lưu ("raising both water velocity and crest height downstream").'
      },
      {
        id: 'p3q23',
        qNum: 23,
        type: 'Detail',
        level: 'B2',
        stem: 'What was the core strategy of the Dutch "Room for the River" initiative?',
        options: [
          'Doubling the height of concrete walls along the entire Rhine delta',
          'Moving dikes back and creating side channels so floodwaters can spread outward',
          'Pumping river water into the North Sea through heated pipelines',
          'Relocating all agricultural villages out of the Netherlands'
        ],
        answer: 1,
        evidenceId: 'p3q23',
        explainVi: 'Chương trình dời đê lùi sâu vào trong, đào kênh phụ để dòng sông dâng cao có không gian mở rộng theo chiều ngang ("expand laterally").'
      },
      {
        id: 'p3q24',
        qNum: 24,
        type: 'Reference',
        level: 'B2',
        stem: 'The phrase "these buffer zones" in paragraph 3 refers to ______.',
        options: [
          'shipping canals built in the nineteenth century',
          'widened floodplain areas created by relocating levees and digging side channels',
          'urban apartment districts protected by sea gates',
          'mountain glaciers feeding the Rhine river'
        ],
        answer: 1,
        evidenceId: 'p3q24',
        explainVi: '"these buffer zones" quy chiếu về các vùng bãi bồi mở rộng được tạo ra ở câu ngay trước đó.'
      },
      {
        id: 'p3q25',
        qNum: 25,
        type: 'Vocab',
        level: 'C1',
        stem: 'The word "remuneration" in paragraph 3 is closest in meaning to ______.',
        options: [
          'financial compensation',
          'legal prosecution',
          'public criticism',
          'technical training'
        ],
        answer: 0,
        evidenceId: 'p3q25',
        explainVi: '"Remuneration" (từ vựng chuẩn C1) = khoản thù lao / đền bù tài chính ("financial compensation").'
      },
      {
        id: 'p3q26',
        qNum: 26,
        type: 'Insertion',
        level: 'C1',
        stem: 'In which position — [A], [B], [C], or [D] — in paragraph 3 would the following sentence best fit?\n"Instead of treating horizontal expansion as wasted territory, planners designed the landscape for dual seasonal use."',
        options: [
          '[A]',
          '[B]',
          '[C]',
          '[D]'
        ],
        answer: 1,
        evidenceId: 'p3q24',
        explainVi: 'Tại vị trí [B], câu trước vừa nói về mở rộng dòng sông theo chiều ngang ("expand laterally"), câu chèn nhắc lại "horizontal expansion" và giới thiệu "dual seasonal use", nối khớp hoàn hảo với câu sau ("Far from turning land into barren swamp, these buffer zones double as grazing pastures... for ten dry months").'
      },
      {
        id: 'p3q27',
        qNum: 27,
        type: 'Detail',
        level: 'B2',
        stem: 'How do beaver dams and leaky wooden barriers reduce flood severity?',
        options: [
          'They evaporate mountain rainfall before it reaches the ground',
          'They hold back headwater streams so tributaries do not peak simultaneously',
          'They deepen riverbeds to accommodate cargo vessels',
          'They replace concrete floodwalls inside dense historic cities'
        ],
        answer: 1,
        evidenceId: 'p3q27',
        explainVi: '"slows mountain runoff before tributaries converge into a single destructive torrent" = làm chậm dòng chảy thượng nguồn trước khi các nhánh sông dồn lại cùng lúc.'
      },
      {
        id: 'p3q28',
        qNum: 28,
        type: 'Detail',
        level: 'B2–C1',
        stem: 'Besides moderating flood peaks, what secondary environmental benefit did British beaver ponds provide?',
        options: [
          'Generating hydroelectric power for rural villages',
          'Capturing farm phosphorus run-off that causes harmful algal growth',
          'Eliminating invasive insects from commercial timber forests',
          'Desalinating brackish estuary water'
        ],
        answer: 1,
        evidenceId: 'p3q28',
        explainVi: '"trapping agricultural phosphorus that would otherwise trigger toxic algal blooms".'
      },
      {
        id: 'p3q29',
        qNum: 29,
        type: 'Attitude',
        level: 'C1',
        stem: 'In paragraph 5, why does the author mention "densely packed historic city centers"?',
        options: [
          'To argue that old European cities should be demolished and rebuilt on hills',
          'To acknowledge realistic constraints where engineered floodwalls remain indispensable',
          'To prove that floodplain restoration has failed economically in the Netherlands',
          'To criticize urban historians for opposing cycling trails'
        ],
        answer: 1,
        evidenceId: 'p3q29',
        explainVi: 'Tác giả giữ lập luận khách quan C1: thừa nhận những nơi chật hẹp như trung tâm thành phố cổ vẫn cần tường chắn lũ kiên cố chứ không áp dụng máy móc một giải pháp.'
      },
      {
        id: 'p3q30',
        qNum: 30,
        type: 'Main Idea',
        level: 'C1',
        stem: 'Which statement best expresses the central thesis of the passage?',
        options: [
          'Concrete levees have permanently solved river flooding across industrialized nations',
          'Restoring controlled floodplain capacity and upstream ecology offers a more resilient, cost-effective complement to rigid dikes',
          'Beaver reintroduction alone can protect coastal megacities from rising sea levels',
          'Agricultural subsidies should be abolished in all river delta regions'
        ],
        answer: 1,
        evidenceId: 'p3q30',
        explainVi: 'Luận điểm xuyên suốt toàn bài: kết hợp trả lại không gian tự nhiên cho bãi bồi và phục hồi sinh thái thượng nguồn bền vững, kinh tế và đa lợi ích hơn việc chỉ nâng cao đê bê tông cứng nhắc.'
      }
    ]
  },

  {
    id: 'p4',
    order: 4,
    badge: 'Passage 4 • Câu 31–40',
    level: 'C1',
    topicVi: 'Xã hội học Văn hóa & Kinh tế Di sản Số',
    title: 'The Paradox of Living Heritage in the Age of Algorithmic Tourism',
    wordCount: 520,
    passageHtml: `
      <p><span class="para-tag">[1]</span> Unlike stone monuments—whose preservation chiefly demands shielding mortar from weathering—intangible cultural heritage survives only through continuous human enactment. Ritual polyphony, hand-loom weaving, and seasonal agrarian festivals endure because communities transmit tacit skills across generations while adapting <mark class="ev-mark" data-ev="p4q32">them</mark> to shifting social realities. <mark class="ev-mark" data-ev="p4q31">Paradoxically, when well-meaning preservationists attempt to "freeze" a living tradition in an idealized pre-modern form, they risk severing the adaptive vitality that kept the practice meaningful to local youth.</mark></p>

      <p><span class="para-tag">[2]</span> In the past decade, a subtler force has begun reshaping vernacular traditions: algorithmic visibility on short-video platforms. <mark class="ev-mark" data-ev="p4q33">Recommendation engines reward immediate visual spectacle—vivid indigo splashes, fiery kiln openings, or synchronized ceremonial leaps condensable into fifteen-second clips—while sidelining the months of meditative preparation and oral apprenticeship that give those moments cultural weight.</mark> <mark class="ev-mark" data-ev="p4q34">Artisans quickly discover that crafting photogenic souvenirs tailored to visitor cameras generates far higher daily income than producing utilitarian textiles whose intricate weave patterns take six weeks to complete.</mark></p>

      <p><span class="para-tag">[3]</span> Anthropologists describe the resulting transformation as "performative compression." <mark class="ev-mark" data-ev="p4q35">Ceremonies once tied to lunar harvests are restaged thrice daily in hotel courtyards to match tour-bus schedules, stripped of sacred verses that audiences find slow or untranslatable.</mark> To dismiss local performers as passive victims of commercialization, however, would be <mark class="ev-mark" data-ev="p4q36">patronizing</mark>. <mark class="ev-mark" data-ev="p4q37">In dozens of mountain and coastal villages, tourism revenue has financed vernacular language workshops and offered young apprentices a viable alternative to migrating toward urban factories.</mark></p>

      <p><span class="para-tag">[4]</span> The decisive distinction lies in governance and narrative authority—who decides which elements may evolve for visitors and which remain non-negotiable. <mark class="ev-mark" data-ev="p4q38">Consider artisan cooperatives in Kyoto and Hue that adopted a "two-tier stewardship" model: workshops host abbreviated, interactive demonstrations designed specifically for curious travelers, yet ring-fence revenues to subsidize multi-year masterclasses where unhurried ceremonial techniques are taught without commercial shortcuts.</mark> Digital archives play a complementary role when curated by practitioners themselves, documenting rare technical variations rather than chasing viral metrics.</p>

      <p><span class="para-tag">[5]</span> <mark class="ev-mark" data-ev="p4q39">Ultimately, cultural resilience has never meant isolation in an ethnographic time capsule.</mark> <mark class="ev-mark" data-ev="p4q40">Traditions thrive when practitioner communities retain economic agency and editorial control, harnessing modern visibility on their own terms rather than letting external algorithms dictate what deserves to survive.</mark></p>
    `,
    questions: [
      {
        id: 'p4q31',
        qNum: 31,
        type: 'Detail',
        level: 'C1',
        stem: 'In paragraph 1, why does the author warn against "freezing" intangible heritage in a fixed historical form?',
        options: [
          'Ancient tools deteriorate faster when stored in climate-controlled museums',
          'Preventing natural adaptation can alienate younger community members from the tradition',
          'International heritage treaties forbid recording oral music on digital media',
          'Stone monuments require less financial investment than seasonal festivals'
        ],
        answer: 1,
        evidenceId: 'p4q31',
        explainVi: 'Đóng băng di sản sống ở một khuôn mẫu tiền hiện đại cứng nhắc có nguy cơ cắt đứt sức sống thích ứng từng giữ cho thực hành đó có ý nghĩa với thế hệ trẻ địa phương.'
      },
      {
        id: 'p4q32',
        qNum: 32,
        type: 'Reference',
        level: 'B2',
        stem: 'The word "them" in paragraph 1 refers to ______.',
        options: [
          'stone monuments',
          'tacit skills',
          'shifting social realities',
          'well-meaning preservationists'
        ],
        answer: 1,
        evidenceId: 'p4q32',
        explainVi: '"communities transmit tacit skills across generations while adapting them..." — "them" quy chiếu về "tacit skills" (những kỹ năng ngầm truyền dạy qua thực hành).'
      },
      {
        id: 'p4q33',
        qNum: 33,
        type: 'Detail',
        level: 'C1',
        stem: 'How do short-video recommendation algorithms distort public perception of traditional crafts?',
        options: [
          'They block rural artisans from opening online retail accounts',
          'They amplify brief, visually dramatic moments while obscuring slow foundational mastery',
          'They favor black-and-white archival documentaries over colorful festivals',
          'They require artisans to narrate tutorials exclusively in English'
        ],
        answer: 1,
        evidenceId: 'p4q33',
        explainVi: 'Thuật toán ưu ái những khoảnh khắc mãn nhãn trong 15 giây ("immediate visual spectacle") và gạt ra rìa ("sidelining") hàng tháng trời chuẩn bị tĩnh lặng và truyền nghề.'
      },
      {
        id: 'p4q34',
        qNum: 34,
        type: 'Inference',
        level: 'C1',
        stem: 'What economic pressure on weavers can be inferred from paragraph 2?',
        options: [
          'Imported synthetic dyes have become more expensive than natural indigo',
          'Market incentives push artisans away from labor-intensive masterworks toward quick photo-friendly items',
          'Tourists refuse to buy souvenirs unless they take six weeks to weave',
          'Local governments tax hand-loom textiles more heavily than factory clothing'
        ],
        answer: 1,
        evidenceId: 'p4q34',
        explainVi: 'Đồ lưu niệm bắt mắt lên hình mang lại thu nhập ngày cao hơn hẳn vải dệt thủ công tinh xảo mất 6 tuần, tạo sức ép kinh tế đẩy nghệ nhân rời xa kỹ thuật đỉnh cao tốn công.'
      },
      {
        id: 'p4q35',
        qNum: 35,
        type: 'Detail',
        level: 'B2–C1',
        stem: 'Which of the following best illustrates "performative compression" in paragraph 3?',
        options: [
          'Translating ancient agricultural songs into bilingual poetry books',
          'Shortening seasonal rituals and repeating them daily to fit tourist itineraries',
          'Teaching traditional weaving patterns in university design departments',
          'Restricting festival attendance to village elders during harvest months'
        ],
        answer: 1,
        evidenceId: 'p4q35',
        explainVi: 'Nghi lễ vốn gắn với mùa vụ âm lịch bị rút ngắn, cắt bỏ lời cổ và diễn lại 3 lần/ngày ở sân khách sạn theo giờ xe du lịch.'
      },
      {
        id: 'p4q36',
        qNum: 36,
        type: 'Vocab',
        level: 'C1',
        stem: 'The word "patronizing" in paragraph 3 is closest in meaning to ______.',
        options: [
          'condescending',
          'generous',
          'innovative',
          'unprofitable'
        ],
        answer: 0,
        evidenceId: 'p4q36',
        explainVi: '"Patronizing" (trịch thượng, bề trên khi xem người bản địa chỉ là nạn nhân thụ động) đồng nghĩa chuẩn C1 với "condescending".'
      },
      {
        id: 'p4q37',
        qNum: 37,
        type: 'Purpose',
        level: 'C1',
        stem: 'Why does the author note that tourism funds vernacular language classes and local apprenticeships in paragraph 3?',
        options: [
          'To argue that urban factories should relocate to mountain villages',
          'To show that commercial engagement can actively support cultural continuity',
          'To suggest that hotel courtyards are more authentic than village temples',
          'To prove that short-video apps pay fair royalties to folk musicians'
        ],
        answer: 1,
        evidenceId: 'p4q37',
        explainVi: 'Ví dụ này minh chứng góc nhìn đa chiều: doanh thu du lịch giúp nuôi dưỡng lớp dạy ngôn ngữ bản địa và giữ chân người trẻ học nghề thay vì phải đi làm công nhân xa quê.'
      },
      {
        id: 'p4q38',
        qNum: 38,
        type: 'Detail',
        level: 'C1',
        stem: 'How does the "two-tier stewardship" model in Kyoto and Hue protect deep craftsmanship?',
        options: [
          'By banning foreign visitors from entering artisan districts entirely',
          'By using income from brief visitor workshops to fund uncompromised long-term masterclasses',
          'By replacing human weavers with automated looms for domestic sales',
          'By outsourcing marketing decisions to international social-media agencies'
        ],
        answer: 1,
        evidenceId: 'p4q38',
        explainVi: 'Mô hình hai tầng: tầng 1 mở trải nghiệm ngắn gọn cho du khách, và trích riêng nguồn thu đó ("ring-fence revenues") để tài trợ các lớp truyền nghề chuyên sâu dài hạn không thỏa hiệp chất lượng.'
      },
      {
        id: 'p4q39',
        qNum: 39,
        type: 'Vocab',
        level: 'C1',
        stem: 'By stating that cultural resilience has never meant "isolation in an ethnographic time capsule" (paragraph 5), the author implies that ______.',
        options: [
          'authentic cultures naturally interact with and adapt to changing eras',
          'artifacts survive only when buried underground away from oxygen',
          'anthropologists should stop visiting remote rural communities',
          'modern technology inevitably erases every traditional language'
        ],
        answer: 0,
        evidenceId: 'p4q39',
        explainVi: 'Ẩn dụ "ethnographic time capsule" (hộp thời gian dân tộc học biệt lập) khẳng định sức bền văn hóa không nằm ở sự bế quan tỏa cảng mà ở năng lực tương tác và thích ứng chủ động.'
      },
      {
        id: 'p4q40',
        qNum: 40,
        type: 'Attitude',
        level: 'C1',
        stem: 'What does the author identify as the ultimate key to sustaining living heritage today?',
        options: [
          'Maximizing viral video views regardless of how rituals are altered',
          'Ensuring practicing communities hold economic power and decision-making control',
          'Transferring ownership of village festivals to municipal hotel chains',
          'Eliminating all monetary exchange from traditional craft workshops'
        ],
        answer: 1,
        evidenceId: 'p4q40',
        explainVi: 'Câu chốt toàn bài: di sản hưng thịnh khi chính cộng đồng thực hành nắm giữ chủ quyền kinh tế và quyền biên tập nội dung ("retain economic agency and editorial control").'
      }
    ]
  }
];
