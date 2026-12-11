/* ==========================================================================
   VSTEP WRITING WORKSHOP — Task 1 (1/3 điểm) & Task 2 (2/3 điểm)
   Phương pháp Bậc Thang B2 -> C1:
   - Khung dàn ý 4 đoạn cực dễ nhớ (không học vẹt máy móc)
   - Đối chiếu trực tiếp Bài Mẫu B2 (7.5) và Bài Mẫu C1 (9.0+)
   - Cụm câu chức năng bấm 1 chạm để chèn vào trình soạn thảo
   ========================================================================== */

window.VSTEP_WRITING = {
  task1: [
    {
      id: 'w-t1-1',
      badge: 'Task 1 • Formal Email',
      register: 'Trang trọng (Formal)',
      title: 'Hỏi thông tin Học bổng Nghiên cứu Ngắn hạn tại Anh',
      minWords: 120,
      minutes: 20,
      promptEn: `You are planning to apply for a three-month Visiting Postgraduate Research Fellowship at Warwick University. You read an announcement from Dr. Eleanor Vance, the Fellowship Coordinator, inviting international inquiries.

Write an email to Dr. Vance. In your email, you should:
• briefly introduce your academic background and research focus;
• ask whether applicants holding a domestic VSTEP C1 / B2 certificate satisfy the language requirement;
• inquire about campus accommodation options and the exact deadline for submitting the research proposal.`,
      checklistVi: [
        'Mở đầu đúng chuẩn thư trang trọng (Dear Dr. Vance,) và nêu rõ mục đích xin thông tin học bổng.',
        'Giới thiệu ngắn gọn chuyên ngành đang học/công tác và hướng nghiên cứu dự kiến.',
        'Hỏi rõ điều kiện chấp nhận chứng chỉ ngoại ngữ trong hồ sơ xét tuyển.',
        'Hỏi thông tin ký túc xá/nhà ở và hạn chót nộp đề cương nghiên cứu + Kết thư chuẩn (Yours sincerely,).'
      ],
      blueprintVi: [
        'Đoạn 1 (Mở thư - 2 câu): Chào trang trọng + Nêu lý do viết thư sau khi đọc thông báo học bổng.',
        'Đoạn 2 (Giới thiệu & Câu hỏi 1 - 3 câu): Tóm tắt nền tảng chuyên môn + Hỏi về tiêu chuẩn chứng chỉ tiếng Anh.',
        'Đoạn 3 (Câu hỏi 2 & 3 - 3 câu): Hỏi khéo về chỗ ở trong khuôn viên trường và hạn nộp đề cương.',
        'Đoạn 4 (Kết thư - 1–2 câu): Cảm ơn thời gian phản hồi + Ký tên lịch sự (Yours sincerely, [Tên giả định]).'
      ],
      phrases: [
        'I am writing to inquire about the Visiting Postgraduate Research Fellowship...',
        'Could you kindly clarify whether...',
        'I would also be most grateful for further details regarding...',
        'Thank you in advance for your time and consideration.',
        'I look forward to hearing from you at your earliest convenience.'
      ],
      modelB2: `Dear Dr. Vance,

I am writing to express my strong interest in the three-month Visiting Postgraduate Research Fellowship at Warwick University, which was recently advertised on your department’s website, and to request several clarifications before submitting my application.

Currently, I am a second-year Master’s student in Public Health at Hanoi Medical University, focusing on digital preventive care in rural communities. First, could you please let me know whether a certified English proficiency report at CEFR B2 or C1 level issued in Vietnam meets the fellowship’s language requirement, or if an international test score is mandatory?

In addition, I would appreciate some information regarding accommodation. Are visiting fellows eligible to apply for university-managed residences, and how early should a room reservation be made? Finally, could you confirm the exact submission deadline for the two-page research proposal so that I can coordinate my supervisor’s endorsement letter in time?

Thank you very much for your time and assistance. I look forward to hearing from you soon.

Yours sincerely,
Minh Nguyen`,
      modelC1: `Dear Dr. Vance,

I am writing with reference to the announcement regarding the three-month Visiting Postgraduate Research Fellowship at Warwick University. Having followed your faculty’s publications on health systems governance, I am keen to apply for the upcoming autumn intake and would be grateful for clarification on a few administrative details.

By way of background, I am completing a Master’s degree in Public Health in Vietnam, with my thesis examining telehealth integration across provincial clinics. Could you kindly clarify whether an official CEFR-aligned C1 certificate accredited by the Vietnamese Ministry of Education satisfies your linguistic benchmark, or whether an external qualification remains compulsory?

Furthermore, I would welcome guidance on short-stay housing arrangements—specifically, whether visiting fellows are prioritized for postgraduate halls on campus. Lastly, I would appreciate confirmation of the final cut-off date for uploading the formal research proposal, as my academic referee wishes to align his letter of support accordingly.

Thank you in advance for your time and consideration. I look forward to your reply at your convenience.

Yours sincerely,
Minh Nguyen`,
      upgradeNotesVi: [
        'Nâng cấp mở bài: B2 dùng "I am writing to express my strong interest..." (rất chuẩn mực); C1 nâng lên "I am writing with reference to... Having followed your faculty’s publications..." (phân từ hoàn thành cực sang trọng).',
        'Nâng cấp câu hỏi gián tiếp: Từ "could you please let me know whether..." (B2) lên "Could you kindly clarify whether... satisfies your linguistic benchmark" (C1).',
        'Lưu ý phòng thi VSTEP: Tuyệt đối không viết tên thật/số điện thoại thật nếu đề nhắc ẩn danh; dùng tên giả định trung tính như Minh Nguyen hoặc Alex Tran.'
      ]
    },
    {
      id: 'w-t1-2',
      badge: 'Task 1 • Formal Letter',
      register: 'Trang trọng — Phản hồi & Đề xuất',
      title: 'Góp ý chất lượng tổ chức Hội thảo Chuyên ngành Quốc tế',
      minWords: 120,
      minutes: 20,
      promptEn: `Last weekend, you attended a two-day International Symposium on Sustainable Urban Design. While the keynote speeches were insightful, you experienced technical issues with the translation headsets and received no prior notice when two afternoon workshops changed rooms.

Write a letter to the Conference Organizing Committee. In your letter, you should:
• commend the quality of the academic speakers and research topics;
• describe the two logistical problems you encountered during the event;
• suggest practical improvements for next year’s symposium.`,
      checklistVi: [
        'Giữ thái độ lịch thiệp, khách quan: Khen ngợi chất lượng chuyên môn trước khi phê bình hậu cần.',
        'Mô tả cụ thể sự cố tai nghe phiên dịch và việc đổi phòng workshop không thông báo.',
        'Đề xuất giải pháp thiết thực cho kỳ hội thảo năm tới (kiểm tra thiết bị trước giờ, gửi thông báo đẩy qua ứng dụng/email).',
        'Dùng đúng cặp mở-kết thư trang trọng khi không biết tên riêng: Dear Organizing Committee / Dear Sir or Madam → Yours faithfully.'
      ],
      blueprintVi: [
        'Đoạn 1 (Mở thư & Khen ngợi - 2–3 câu): Nêu tư cách đại biểu tham dự + Đánh giá cao chất lượng diễn giả chính.',
        'Đoạn 2 (Nêu 2 vấn đề hậu cần - 3–4 câu): Trình bày mạch lạc lỗi tai nghe cabin và việc đổi phòng đột xuất buổi chiều.',
        'Đoạn 3 (Đề xuất giải pháp - 2–3 câu): Đưa ra 2 giải pháp mang tính xây dựng cho năm sau.',
        'Đoạn 4 (Kết thư - 1 câu): Bày tỏ mong muốn tiếp tục tham dự các kỳ hội nghị tới + Yours faithfully.'
      ],
      phrases: [
        'I am writing as a registered delegate to share constructive feedback on...',
        'First and foremost, I wish to commend the committee for...',
        'Regrettably, a few logistical oversights detracted from the overall experience.',
        'To prevent similar disruptions at future events, I would respectfully suggest...',
        'I trust these observations will prove helpful in planning next year’s symposium.'
      ],
      modelB2: `Dear Sir or Madam,

I am writing as a registered participant in last weekend’s International Symposium on Sustainable Urban Design to share my feedback on the event. First of all, I would like to congratulate the committee on inviting outstanding keynote speakers whose presentations on green transport were truly inspiring.

However, two practical problems affected many attendees on the first day. During the morning plenary session, several wireless translation headsets suffered from severe static noise, and there were no technicians nearby to replace faulty units. Furthermore, two afternoon workshops on Saturday were moved to another building without any announcement, causing many of us to miss the opening twenty minutes.

For next year’s conference, I would suggest testing all audio devices thirty minutes before each session and assigning a technical desk outside the main hall. In addition, sending instant room-change alerts via email or a simple QR schedule page would keep participants well informed.

Thank you for considering my suggestions, and I look forward to attending future events.

Yours faithfully,
Lan Pham`,
      modelC1: `Dear Organizing Committee,

I am writing as a delegate at last weekend’s International Symposium on Sustainable Urban Design to offer constructive feedback regarding the event. At the outset, allow me to commend your team for curating an exceptional academic program; the keynote lectures on climate-resilient architecture were remarkably thought-provoking.

Regrettably, two logistical shortcomings somewhat detracted from an otherwise rewarding conference. Throughout Saturday morning’s plenary address, a significant number of simultaneous-interpretation headsets experienced persistent audio interference, yet no on-duty support staff were available to issue replacements. Compounding this inconvenience, two parallel afternoon workshops were relocated to the East Wing without prior notification, leaving dozens of delegates searching corridors after discussions had already commenced.

To elevate future editions, I would respectfully recommend instituting pre-session audio checks alongside a dedicated troubleshooting booth outside the auditorium. Adopting a live digital itinerary—updated via QR code or automated SMS alerts—would likewise ensure seamless communication whenever last-minute room adjustments arise.

I trust these observations prove constructive as you prepare next year’s symposium.

Yours faithfully,
Lan Pham`,
      upgradeNotesVi: [
        'Sự tinh tế của C1 trong thư phàn nàn: Không dùng giọng điệu gay gắt mà dùng cụm giảm nhẹ cực chuẩn học thuật: "somewhat detracted from an otherwise rewarding conference" (làm giảm đôi chút trải nghiệm của một kỳ hội nghị vốn rất giá trị).',
        'Liên kết đoạn: "Compounding this inconvenience,..." (Cộng thêm vào sự bất tiện này...) tạo mạch văn trôi chảy vượt bậc so với "Furthermore" đơn thuần.'
      ]
    },
    {
      id: 'w-t1-3',
      badge: 'Task 1 • Informal Email',
      register: 'Thân mật (Informal)',
      title: 'Tư vấn cho bạn nước ngoài sắp sang Việt Nam làm việc 1 năm',
      minWords: 120,
      minutes: 20,
      promptEn: `Your Australian friend, Alex, has just accepted a one-year English teaching position in Hanoi starting next month. Alex sent you an email asking for practical advice before packing.

Write an email back to Alex. In your email, you should:
• congratulate Alex and say how excited you are to meet up;
• advise Alex on what clothes to pack for the upcoming seasonal weather;
• give tips on daily commuting in the city and one important workplace custom in Vietnam.`,
      checklistVi: [
        'Đúng văn phong thân mật tự nhiên (Hi Alex, / It was wonderful to hear from you! — được phép dùng dạng rút gọn như I’m, you’ll, don’t).',
        'Chúc mừng công việc mới và hẹn gặp khi bạn tới Hà Nội.',
        'Tư vấn trang phục sát đặc điểm thời tiết giao mùa miền Bắc.',
        'Chia sẻ mẹo đi lại hằng ngày và 1 nét văn hóa ứng xử nơi công sở Việt Nam.'
      ],
      blueprintVi: [
        'Đoạn 1 (Chào & Chúc mừng - 2 câu): Bày tỏ niềm vui khi nghe tin bạn trúng tuyển và hẹn đi cà phê đón bạn.',
        'Đoạn 2 (Thời tiết & Trang phục - 3 câu): Lưu ý mùa đông miền Bắc ẩm lạnh khác với hình dung nhiệt đới.',
        'Đoạn 3 (Đi lại & Văn hóa công sở - 3–4 câu): Khuyên dùng ứng dụng gọi xe/metro thời gian đầu + văn hóa chào hỏi/tôn trọng đồng nghiệp lớn tuổi.',
        'Đoạn 4 (Kết thư thân mật - 1–2 câu): Nhắn bạn báo lịch chuyến bay + Best wishes / Warmly.'
      ],
      phrases: [
        'What fantastic news about your teaching contract in Hanoi!',
        'One thing that catches many newcomers off guard is...',
        'When it comes to getting around the city,...',
        'As for workplace etiquette, Vietnamese colleagues really appreciate...',
        'Let me know your flight details once they’re finalized!'
      ],
      modelB2: `Hi Alex,

What fantastic news! Congratulations on landing the teaching job in Hanoi. I’m thrilled that we’ll finally live in the same city, and I can’t wait to take you out for authentic pho once you settle in.

Regarding your suitcase, don’t assume Vietnam is hot all year round. Northern winters can feel surprisingly damp and chilly from December to February, so bring a warm windproof jacket and several light layers alongside breathable cotton shirts for warmer months.

For daily commuting, Hanoi’s motorbike traffic looks chaotic at first, so I’d recommend using ride-hailing apps or the elevated metro for your first few weeks rather than renting a scooter right away. At work, Vietnamese schools value warmth and mutual respect: greeting senior teachers politely and sharing small snacks in the staffroom will help you build rapport effortlessly.

Send me your flight details when you book your ticket—I’d love to pick you up at the airport!

Best wishes,
Khoa`,
      modelC1: `Hi Alex,

What brilliant news! Huge congratulations on securing the teaching post in Hanoi—I’m over the moon that you’ll be just across town, and dinner is definitely on me once you’ve recovered from jet lag.

Before you pack exclusively for the tropics, bear in mind that Hanoi’s winter catches plenty of newcomers off guard. Although temperatures rarely drop below ten degrees, the high humidity makes the chill bite indoors, so pack a cosy fleece and a windproof jacket alongside breathable linen shirts for spring.

When it comes to getting around, resist the urge to rent a motorbike straight away; rush-hour roundabouts take some getting used to! Ride-hailing apps and the city metro are hassle-free while you find your bearings. On the workplace front, Vietnamese academic culture blends friendliness with quiet deference toward seniority—a warm morning greeting to older colleagues and saving direct criticism for private one-on-one chats rather than open meetings will earn instant goodwill.

Drop me your flight details whenever they’re confirmed so I can meet you at Arrivals!

Warmly,
Khoa`,
      upgradeNotesVi: [
        'Bí quyết đạt C1 ở thư thân mật (Informal): Tuyệt đối KHÔNG nhồi từ học thuật khô cứng (như "Furthermore", "Consequently", "remuneration" — sẽ bị trừ điểm sai văn phong Register!). Thay vào đó, C1 dùng thành ngữ tự nhiên bản xứ: "catches plenty of newcomers off guard", "while you find your bearings", "earn instant goodwill".',
        'Độ chi tiết sắc sảo: Không chỉ khuyên "lịch sự", bài C1 chỉ ra nét tinh tế văn hóa Á Đông ("saving direct criticism for private one-on-one chats rather than open meetings").'
      ]
    },
    {
      id: 'w-t1-4',
      badge: 'Task 1 • Formal Email',
      register: 'Trang trọng — Công việc',
      title: 'Xin phép vắng mặt hội thảo nước ngoài & Đề cử đồng nghiệp thay thế',
      minWords: 120,
      minutes: 20,
      promptEn: `Your regional director, Ms. Sarah Jenkins, invited you to represent your department at a three-day Healthcare Innovation Workshop in Singapore next month. Unfortunately, an urgent national hospital accreditation audit has just been scheduled for the exact same week.

Write an email to Ms. Jenkins. In your email, you should:
• thank her for the invitation and apologize for being unable to travel;
• explain clearly why your presence at your workplace is indispensable that week;
• recommend an experienced colleague to attend in your place and offer to prepare the presentation slides beforehand.`,
      checklistVi: [
        'Cảm ơn sự tin tưởng của Giám đốc vùng và cáo lỗi chân thành vì không thể sang Singapore.',
        'Giải thích lý do bất khả kháng: trùng lịch đoàn kiểm định chất lượng quốc gia mà bạn là đầu mối phụ trách.',
        'Đề cử một đồng nghiệp đủ năng lực đi thay và cam kết chuẩn bị sẵn bộ tài liệu thuyết trình.',
        'Giọng văn chuyên nghiệp, chủ động giải quyết vấn đề thay vì chỉ từ chối.'
      ],
      blueprintVi: [
        'Đoạn 1 (Cảm ơn & Cáo lỗi - 2 câu): Trân trọng lời mời đi Singapore + Thông báo tiếc nuối không thể tham dự trực tiếp.',
        'Đoạn 2 (Giải thích lý do - 2–3 câu): Nêu lịch kiểm định cấp quốc gia vừa ấn định trùng tuần đó.',
        'Đoạn 3 (Giải pháp thay thế chủ động - 3 câu): Đề cử đồng nghiệp giỏi tiếng Anh & chuyên môn + Cam kết soạn sẵn slide.',
        'Đoạn 4 (Kết thư - 1–2 câu): Xin sự chấp thuận của lãnh đạo + Best regards / Yours sincerely.'
      ],
      phrases: [
        'Thank you sincerely for inviting me to represent our department at...',
        'Much as I would be honored to attend, I regret to inform you that...',
        'To ensure our team is still strongly represented, I would like to nominate...',
        'I will gladly finalize all briefing slides prior to her departure.',
        'Please accept my apologies for any inconvenience this schedule conflict may cause.'
      ],
      modelB2: `Dear Ms. Jenkins,

Thank you very much for inviting me to represent our department at next month’s Healthcare Innovation Workshop in Singapore. It is a great honor, and I truly appreciate your trust in my work. Unfortunately, I am writing to apologize that I will not be able to attend the event in person.

Yesterday, the Ministry of Health announced that our annual national accreditation audit will take place during that exact week. As I serve as the lead coordinator for clinical quality records, my presence on-site is required throughout the three-day inspection to answer the auditors’ questions.

To make sure our department does not miss this valuable opportunity, I would like to recommend my deputy, Dr. Thu Ha, to attend in my place. She has five years of experience in digital patient care and speaks fluent English. I will also prepare all our project slides and data reports beforehand so she is fully ready.

Thank you for your understanding, and I hope you approve this arrangement.

Yours sincerely,
Duc Tran`,
      modelC1: `Dear Ms. Jenkins,

Thank you sincerely for selecting me to represent our department at next month’s Healthcare Innovation Workshop in Singapore. Much as I was looking forward to contributing to the regional sessions, I regret to inform you of an unavoidable scheduling conflict that prevents me from traveling that week.

Earlier today, we received formal notification that our hospital’s triennial national accreditation audit has been scheduled for those exact dates. As principal coordinator of our clinical governance portfolio, I am required to remain on-site to oversee document verification and brief the external inspection panel directly.

To ensure our department remains effectively represented in Singapore, I would like to nominate my senior colleague, Dr. Thu Ha, as my replacement. Having co-authored our recent digital triage initiative, she possesses thorough command of the project data and communicates persuasively in international forums. Should you approve, I will finalize our slide deck and executive summary well ahead of her departure.

Please accept my apologies for this unforeseen adjustment, and thank you for your understanding.

Yours sincerely,
Duc Tran`,
      upgradeNotesVi: [
        'Cấu trúc đảo ngữ nhượng bộ chuẩn C1: "Much as I was looking forward to contributing..., I regret to inform you..." ăn điểm Ngữ pháp tuyệt đối.',
        'Từ vựng công sở cao cấp: "unavoidable scheduling conflict", "possesses thorough command of the project data", "unforeseen adjustment".'
      ]
    }
  ],

  task2: [
    {
      id: 'w-t2-1',
      badge: 'Task 2 • Opinion Essay',
      essayType: 'Quan điểm (Agree / Disagree)',
      title: 'Làm việc từ xa & Kết hợp (Hybrid Work): Năng suất hay Rạn nứt gắn kết?',
      minWords: 250,
      minutes: 40,
      promptEn: `Read the following extract from a business magazine:
"Since digital tools allow professionals to collaborate from anywhere, requiring employees to commute to central offices every day has become unnecessary and counterproductive."

Write an essay to an educated reader to state whether you agree or disagree with this statement. Give reasons and specific examples to support your opinion. You should write at least 250 words.`,
      peelOutlineVi: [
        'Mở bài (3 câu): Paraphrase nhận định + Nêu luận điểm cân bằng (Đồng tình rằng bắt buộc lên văn phòng đủ 5 ngày đã lỗi thời, nhưng mô hình kết hợp có điều phối — structured hybrid — mới tối ưu hơn làm từ xa hoàn toàn).',
        'Thân bài 1 — Lợi thế làm việc từ xa (P-E-E-L): Giảm kiệt sức do kẹt xe đô thị & Tạo không gian tập trung sâu (deep work) cho các tác vụ phân tích, viết báo cáo → Ví dụ kỹ sư phần mềm/nghiên cứu viên.',
        'Thân bài 2 — Vì sao không nên bỏ hẳn văn phòng vật lý (Nhượng bộ sắc sảo C1): Giao tiếp trực tiếp giúp đào tạo nhân sự trẻ (mentorship), kích thích ý tưởng ngẫu hứng và giữ văn hóa tin cậy → Giải pháp: 2–3 ngày neo tại văn phòng.',
        'Kết bài (2 câu): Khẳng định lại quan điểm (bỏ quy định chấm công 5 ngày cứng nhắc để chuyển sang mô hình linh hoạt có mục đích) + Hàm ý tương lai.'
      ],
      connectors: [
        'While it is undeniable that...',
        'From an individual productivity standpoint,...',
        'Eliminating the daily rush-hour commute...',
        'Nevertheless, completely abandoning physical workplaces carries hidden costs.',
        'Spontaneous corridor conversations often spark...',
        'In conclusion, the evidence strongly suggests that...'
      ],
      modelB2: `The rapid advancement of cloud software and video conferencing has transformed how modern organizations operate. While some managers still prefer traditional five-day office attendance, I largely agree that forcing knowledge workers to commute daily is outdated, although maintaining occasional face-to-face interaction remains valuable.

First and foremost, abolishing mandatory daily commuting significantly improves both employee well-being and deep concentration. In crowded cities such as Hanoi or Ho Chi Minh City, office staff routinely lose up to two hours every day in congested traffic, arriving at their desks already fatigued. Working from home several days a week eliminates this unproductive stress and reduces urban carbon emissions. Moreover, open-plan offices are filled with constant interruptions, whereas a quiet home environment allows analysts, writers, and programmers to complete complex individual tasks with far higher accuracy.

On the other hand, relying exclusively on virtual communication has practical limitations that businesses should not ignore. Newly recruited graduates often struggle to learn company culture and tacit professional skills through scheduled video calls alone. Spontaneous discussions over coffee frequently generate creative solutions faster than formal chains of emails. Therefore, rather than closing offices altogether, a structured hybrid schedule—where teams gather on-site two days a week for brainstorming and mentoring—captures the best of both worlds.

In conclusion, requiring staff to sit in a central office five days a week is no longer justified for digital professions. By replacing rigid attendance rules with purposeful hybrid arrangements, employers can boost productivity while preserving team cohesion.`,
      modelC1: `Ubiquitous cloud platforms and high-bandwidth collaboration tools have fundamentally redefined the geography of professional work. I strongly concur that compelling knowledge workers to endure daily office commutes has grown largely counterproductive; nevertheless, the optimal alternative lies not in total virtual isolation, but in intentional hybrid flexibility.

From an operational and human-capital perspective, dismantling rigid five-day attendance mandates yields immediate dividends in cognitive performance. In rapidly urbanizing metropolises, rush-hour commuting consumes hours of mental energy before the workday even commences, contributing directly to chronic burnout. Equally important, empirical workplace studies consistently show that open-plan offices fragment sustained attention through frequent, low-priority interruptions. Granting professionals autonomy to work remotely during tasks that demand deep analytical synthesis—such as drafting policy briefs, auditing data, or engineering software—elevates output quality while signaling organizational trust.

Admittedly, treating physical offices as entirely obsolete overlooks the subtle social architecture of innovation. Virtual meetings excel at executing clearly defined agendas, yet they rarely replicate the serendipitous exchanges that spark cross-departmental breakthroughs or the informal apprenticeship through which junior recruits absorb professional judgment. When newcomers interact solely via screens, delayed feedback can breed isolation and erode institutional loyalty. Consequently, forward-looking organizations repurpose offices from rows of monitored desks into collaborative hubs reserved for two synchronized anchor days of mentoring and strategic planning.

Ultimately, equating physical presence with productivity is a relic of industrial management. Replacing compulsory daily commuting with well-orchestrated hybrid models empowers professionals to produce superior work while sustaining vibrant human connection.`,
      upgradeNotesVi: [
        'Mở bài C1 định vị lập luận cực kỳ trí tuệ: Không chỉ viết "I agree", mà tách bạch sắc thái ("not in total virtual isolation, but in intentional hybrid flexibility") — đúng chuẩn tư duy phê phán Bậc 5.',
        'Nâng cấp từ vựng B2 → C1: "constant interruptions" → "fragment sustained attention"; "accidental talks" → "serendipitous exchanges"; "outdated idea" → "a relic of industrial management".',
        'Đoạn nhượng bộ mở đầu bằng "Admittedly,..." giúp bài viết chặt chẽ không kẽ hở trước mọi câu hỏi phản biện.'
      ]
    },
    {
      id: 'w-t2-2',
      badge: 'Task 2 • Discussion Essay',
      essayType: 'Thảo luận 2 chiều (Discuss Both Views)',
      title: 'Giải quyết kẹt xe đô thị: Mở rộng đường bộ hay Đầu tư giao thông công cộng?',
      minWords: 250,
      minutes: 40,
      promptEn: `Read the following topic:
Some urban planners argue that widening roads and building elevated highways is the most practical answer to traffic congestion. Others contend that cities can only solve gridlock by investing heavily in reliable public transit and restricting private vehicles.

Write an essay to an educated reader discussing both views and giving your own opinion. You should write at least 250 words.`,
      peelOutlineVi: [
        'Mở bài: Nêu cuộc tranh luận quy hoạch đô thị (Mở rộng hạ tầng đường bộ vs Ưu tiên vận tải công cộng khối lượng lớn) + Nêu rõ quan điểm cá nhân nghiêng về giao thông công cộng bền vững.',
        'Thân bài 1 — Góc nhìn bên thứ nhất (Vì sao nhiều người ủng hộ mở đường): Giải tỏa điểm nghẽn giao thông trước mắt, kết nối vành đai logistics hàng hóa và đáp ứng nhu cầu di chuyển linh hoạt ở vùng ngoại ô.',
        'Thân bài 2 — Góc nhìn bên thứ hai + Quan điểm tác giả (Vì sao giao thông công cộng mới là lời giải gốc rễ): Hiện tượng "nhu cầu cảm ứng" (induced demand — đường càng rộng xe cá nhân càng mua nhiều, nhanh chóng tắc lại); tàu điện/xe buýt nhanh chở gấp hàng chục lần trên cùng diện tích mặt đường và giảm bụi mịn.',
        'Kết bài: Tóm lược cân bằng (hạ tầng đường vành đai vẫn cần cho vận tải hàng hóa, nhưng trọng tâm ngân sách nội đô phải đặt vào mạng lưới giao thông công cộng đồng bộ).'
      ],
      connectors: [
        'Proponents of highway expansion point out that...',
        'At first glance, adding traffic lanes appears to offer immediate relief.',
        'However, decades of urban transport research point to a counterintuitive reality.',
        'Known among economists as "induced demand,"...',
        'By contrast, high-capacity mass transit...',
        'Taking both perspectives into account, I firmly believe that...'
      ],
      modelB2: `Traffic congestion has become one of the most pressing challenges facing rapidly growing cities worldwide. While some people believe constructing wider roads and flyovers is the fastest remedy, others argue that prioritizing public transport is the only lasting solution. This essay will examine both viewpoints before explaining why mass transit deserves primary investment.

On the one hand, supporters of road expansion have understandable practical reasons. In many developing cities, existing streets were built decades ago for bicycles and small populations, creating severe bottlenecks at major intersections. Building ring roads, bridges, and underpasses immediately improves traffic flow for freight trucks delivering essential goods and helps suburban residents reach hospitals or industrial zones where train lines do not yet exist.

On the other hand, experience from major metropolises shows that widening inner-city roads rarely solves congestion permanently. When driving becomes temporarily easier, more households purchase private cars, filling up the newly added lanes within a few years. By contrast, a single metro line or dedicated bus lane can move tens of thousands of commuters per hour while occupying a fraction of road space. In my view, only affordable, punctual public transit—supported by shaded pedestrian walkways—can persuade commuters to leave private vehicles at home and curb hazardous air pollution.

In conclusion, although strategic ring roads remain necessary for freight connectivity, expanding downtown highways alone cannot outpace private vehicle growth. Governments should therefore channel the majority of urban transport budgets into integrated metro and bus networks.`,
      modelC1: `Chronic gridlock exacts a heavy economic and environmental toll on contemporary metropolises, sparking debate over how municipal budgets should be allocated. Although advocates of highway expansion emphasize immediate bottleneck relief, I share the conviction of urban economists that prioritizing high-capacity public transit offers the only durable escape from urban congestion.

Admittedly, the case for upgrading road infrastructure rests on tangible logistical needs. Rapidly industrializing cities often suffer from fragmented street networks where freight corridors intersect directly with commuter traffic. Constructing peripheral ring roads, river crossings, and grade-separated interchanges plays an indispensable role in diverting heavy cargo trucks away from residential districts and connecting outer suburbs not yet dense enough to sustain rail lines. Without baseline road modernization, supply-chain efficiency inevitably falters.

Nevertheless, treating inner-city road widening as a cure for commuter gridlock consistently fails due to a well-documented phenomenon known as induced demand. Expanding asphalt capacity lowers the short-term inconvenience of driving, inadvertently incentivizing thousands of residents to switch from two-wheelers or buses to private automobiles until congestion returns at an even larger scale. Conversely, integrated metro systems and bus rapid transit address the geometric root of the problem: moving an equivalent number of passengers in private cars requires roughly fifteen times more urban space than rail carriages. When paired with safe last-mile walkways and congestion pricing in historic cores, mass transit simultaneously reclaims street life and slashes particulate emissions.

In summary, while targeted arterial roads remain vital for regional freight, pouring concrete cannot outbuild private car ownership. Sustainable mobility requires placing reliable, affordable public transit at the heart of urban planning.`,
      upgradeNotesVi: [
        'Đưa khái niệm chuyên môn gọn gàng ("induced demand" — nhu cầu cảm ứng) vào Thân bài 2 giúp điểm Task Fulfillment & Vocabulary vọt thẳng lên ngưỡng C1.',
        'Cấu trúc so sánh không gian thuyết phục: "moving an equivalent number of passengers in private cars requires roughly fifteen times more urban space than rail carriages".'
      ]
    },
    {
      id: 'w-t2-3',
      badge: 'Task 2 • Advantages / Disadvantages',
      essayType: 'Lợi ích & Bất cập (Outweigh)',
      title: 'Trí tuệ Nhân tạo Tạo sinh (Generative AI) trong Giáo dục Đại học',
      minWords: 250,
      minutes: 40,
      promptEn: `Read the following topic:
Generative artificial intelligence tools are increasingly used by university students to brainstorm ideas, summarize academic papers, and polish writing. Do the educational advantages of integrating these tools outweigh the potential disadvantages?

Write an essay to an educated reader to present your argument. Give reasons and relevant examples from your knowledge or experience. You should write at least 250 words.`,
      peelOutlineVi: [
        'Mở bài: Giới thiệu sự bùng nổ của công cụ AI tạo sinh trong giảng đường đại học + Khẳng định lợi ích vượt trội hơn rủi ro NẾU nhà trường đổi mới phương thức kiểm tra thay vì cấm đoán.',
        'Thân bài 1 — Phân tích rủi ro có thật (Disadvantages): Nguy cơ ỷ lại nhận thức (cognitive offloading), mất thói quen tự vật lộn với lập luận gốc và nguy cơ thông tin bịa đặt (hallucinated citations) nếu sinh viên sao chép thụ động.',
        'Thân bài 2 — Chứng minh lợi ích lớn hơn (Why Advantages Outweigh): Đóng vai trò "gia sư cá nhân hóa 24/7" giải thích khái niệm khó cho sinh viên khác trình độ; hỗ trợ người học không phải bản xứ sửa diễn đạt học thuật, giúp giảng viên nâng tầm đề thi lên tư duy phản biện và bảo vệ vấn đáp.',
        'Kết bài: Chốt lại cán cân nghiêng về lợi ích dài hạn khi đại học dạy năng lực thẩm định AI (AI literacy).'
      ],
      connectors: [
        'Critics legitimately worry that uncritical reliance on...',
        'If students delegate initial drafting entirely to algorithms,...',
        'Despite these valid pitfalls, the pedagogical benefits prove far more transformative.',
        'Used as a Socratic sparring partner rather than a ghostwriter,...',
        'Furthermore, this technological shift compels universities to modernize outdated assessments.',
        'On balance, the educational gains clearly outweigh the drawbacks...'
      ],
      modelB2: `Generative artificial intelligence has rapidly entered university classrooms, assisting undergraduates with literature summaries, coding problems, and language editing. Although improper use poses genuine risks to academic honesty, I believe the educational advantages of integrating AI tools outweigh the drawbacks when guided by clear institutional rules.

Admittedly, unrestricted reliance on AI carries noticeable dangers. The primary concern is passive learning: if students simply prompt a chatbot to write their essays, they bypass the mental effort required to build logical arguments and evaluate sources independently. In addition, automated tools occasionally invent inaccurate references, which can mislead inexperienced learners who fail to verify facts against original textbooks.

Despite these concerns, purposeful adoption of AI offers far greater benefits for higher education. First, AI functions as an accessible personal tutor available around the clock. Students struggling with abstract statistical formulas or dense scientific articles can ask step-by-step follow-up questions without feeling embarrassed in a crowded lecture hall. Second, for non-native English learners, AI feedback on grammar and academic phrasing narrows the gap in global publishing without replacing the student’s own research ideas. Finally, since graduates will inevitably use AI tools in future professions, teaching them how to verify and critique machine outputs prepares them far better than imposing unenforceable bans.

In conclusion, while lazy copying can weaken foundational skills, guided AI integration democratizes personalized academic support and modernizes workforce preparation. Its long-term advantages therefore clearly outweigh its risks.`,
      modelC1: `Few technological shifts have unsettled higher education as swiftly as generative artificial intelligence. While skeptics fear that algorithmic assistants will erode independent reasoning, I contend that the pedagogical dividends of integrating AI into university curricula substantially outweigh its hazards—provided institutions redesign assessment around critical inquiry.

The reservations voiced by educators are by no means trivial. Chief among them is cognitive offloading: eloquent prose emerges from the productive struggle of organizing messy thoughts, and outsourcing first drafts to an algorithm risks cultivating intellectual passivity. Furthermore, language models prioritize statistical plausibility over factual truth, occasionally fabricating citations that novice undergraduates lack the domain expertise to detect. Left unchecked, superficial usage could blur the boundary between genuine comprehension and polished imitation.

Nevertheless, when positioned as an interactive cognitive scaffold rather than a shortcut, generative AI unlocks transformative learning gains that eclipse these risks. Most notably, it democratizes individualized tutoring at scale. An undergraduate grappling with quantum mechanics or econometrics can request tailored analogies and iterative practice problems at midnight—support previously accessible only to students who could afford private mentors. For researchers working in a second language, AI-assisted stylistic refinement levels the academic playing field while leaving conceptual ownership intact. Crucially, the presence of AI compels faculties to retire formulaic take-home essays in favor of oral defenses, live data critique, and annotated process portfolios that measure authentic mastery far more rigorously.

On balance, banning generative tools merely leaves graduates unprepared for an AI-augmented workforce. By pairing integration with rigorous source-verification standards, universities gain far more than they risk.`,
      upgradeNotesVi: [
        'Cụm ẩn dụ học thuật cực đắt ở C1: "eloquent prose emerges from the productive struggle of organizing messy thoughts" (văn phong sắc sảo nảy sinh từ quá trình vật lộn hữu ích để sắp xếp các ý tưởng hỗn độn).',
        'Chiến thuật viết dạng Outweigh: Đặt đoạn Bất cập (Disadvantages) lên Thân bài 1 và đoạn Lợi ích (Advantages) ở Thân bài 2 với độ sâu lớn hơn để dẫn thẳng vào Kết luận một cách tự nhiên, đầy sức nặng.'
      ]
    },
    {
      id: 'w-t2-4',
      badge: 'Task 2 • Causes & Solutions',
      essayType: 'Nguyên nhân & Giải pháp (Causes & Solutions)',
      title: 'Hội chứng Kiệt sức (Burnout) và Thiếu ngủ ở Người trẻ Đô thị',
      minWords: 250,
      minutes: 40,
      promptEn: `Read the following topic:
An increasing number of young urban professionals report experiencing chronic exhaustion, sleep deprivation, and occupational burnout early in their careers.

Write an essay to an educated reader examining the main causes of this trend and proposing practical solutions to address it. You should write at least 250 words.`,
      peelOutlineVi: [
        'Mở bài: Nêu thực trạng báo động về kiệt sức nghề nghiệp sớm ở lao động trẻ thành thị + Giới thiệu bài viết sẽ phân tích 2 nguyên nhân cấu trúc và đề xuất giải pháp đồng bộ từ doanh nghiệp lẫn cá nhân.',
        'Thân bài 1 — Nguyên nhân gốc rễ (2 Causes): (1) Văn hóa kết nối số "luôn trực chiến 24/7" xóa nhòa ranh giới giờ làm - giờ nghỉ; (2) Áp lực chi phí sinh hoạt & nhà ở đắt đỏ buộc người trẻ làm thêm giờ và cạnh tranh khốc liệt.',
        'Thân bài 2 — Giải pháp khả thi (2 Matched Solutions): (1) Về phía tổ chức: Thiết lập quyền ngắt kết nối ngoài giờ hành chính (right to disconnect) và đánh giá theo hiệu quả đầu ra thay vì số giờ ngồi muộn; (2) Về phía cá nhân & đô thị: Thiết lập kỷ luật giấc ngủ số (digital curfew) và mở rộng không gian vận động cộng đồng.',
        'Kết bài: Tóm tắt nguyên nhân - giải pháp, nhấn mạnh sức khỏe tinh thần là nền tảng của năng suất bền vững.'
      ],
      connectors: [
        'Two interrelated factors primarily drive this surge in early-career exhaustion.',
        'Foremost among them is the erosion of work-life boundaries...',
        'Compounding this digital tether is escalating financial anxiety...',
        'Reversing this trajectory demands coordinated action from both employers and individuals.',
        'At an organizational level, enterprises should institute...',
        'Ultimately, safeguarding young professionals from burnout is an economic necessity.'
      ],
      modelB2: `In recent years, chronic fatigue and occupational burnout—once associated mainly with senior executives—have become widespread among young professionals in major cities. Understanding the root causes of this phenomenon is essential to designing realistic remedies for both workplaces and individuals.

Two primary factors explain why early-career workers feel increasingly depleted. First, smartphone messaging apps have erased the boundary between office hours and personal rest. Many junior employees feel unspoken pressure to answer work messages late at night to prove their dedication, preventing psychological recovery and disrupting sleep quality. Second, soaring urban housing costs and intense job competition compel young graduates to accept excessive workloads or take side jobs simply to maintain financial stability.

Addressing this crisis requires coordinated measures rather than telling individuals to relax on their own. At the company level, organizations should establish clear after-hours communication policies—often called the "right to disconnect"—and evaluate staff based on meaningful output rather than late-evening availability. Managers must also distribute project timelines realistically so overtime remains an exception rather than the norm. Complementing corporate reform, young professionals should enforce a personal digital curfew one hour before bedtime and prioritize regular physical exercise, which clinically lowers stress hormones and restores deep sleep.

In conclusion, always-on digital expectations and economic pressures are the chief drivers of youth burnout. Only when employers respect off-hours boundaries and workers protect restorative habits can urban careers remain healthy and sustainable.`,
      modelC1: `Occupational burnout and chronic sleep debt, once regarded as hazards of late-stage executive careers, now afflict an alarming share of urban professionals still in their twenties. This essay examines the structural forces fueling early-career exhaustion and outlines pragmatic interventions at both institutional and personal levels.

Two mutually reinforcing pressures lie behind this trend. Chief among them is the hyper-connected workplace culture enabled by instant enterprise messaging. When notifications follow employees onto their bedside tables, psychological detachment becomes nearly impossible; junior staff, eager to demonstrate commitment in precarious labor markets, remain perpetually on call at the expense of restorative sleep cycles. Compounding this digital tether is acute metropolitan cost-of-living strain. Stagnant entry-level wages relative to surging urban rents push many young graduates into prolonged overtime or secondary freelance gigs, leaving scant bandwidth for social connection or physical recuperation.

Mitigating a systemic problem requires more than superficial wellness slogans; accountability must begin with organizational design. Forward-thinking employers should codify "right-to-disconnect" norms—restricting non-emergency correspondence after working hours—and reorient performance appraisals from visible busyness toward sustainable output. Training middle managers to audit workload distribution early prevents chronic understaffing from masquerading as ambition. Parallel to corporate reform, individuals can reclaim agency by instituting evening screen curfews and anchoring morning routines around outdoor physical activity, while municipalities expand accessible neighborhood parks that offer low-cost mental decompression.

Ultimately, early-career burnout stems from blurred digital boundaries and economic precarity. Aligning humane management practices with disciplined personal recovery is vital to sustaining a resilient urban workforce.`,
      upgradeNotesVi: [
        'Nguyên tắc vàng của bài Causes & Solutions đạt 8.5+: Mỗi Giải pháp ở Thân bài 2 phải khớp đối xứng 1-1 với đúng Nguyên nhân đã nêu ở Thân bài 1 (Nguyên nhân 1: nhắn tin ngoài giờ → Giải pháp 1: quy chế Right-to-disconnect; Nguyên nhân 2: quá tải công việc & chi phí → Giải pháp 2: đánh giá theo hiệu suất + hạ tầng nghỉ ngơi công cộng).',
        'Cụm C1 cực sang: "preventing chronic understaffing from masquerading as ambition" (ngăn tình trạng thiếu nhân sự kinh niên đội lốt sự cầu tiến).'
      ]
    }
  ]
};
