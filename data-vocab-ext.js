/* ==========================================================================
   VSTEP LEXICAL UPGRADE LADDER — Mở rộng +60 Cụm Từ Vựng (ID 41–100)
   Tổng hợp đủ 100 cụm B1 -> B2 -> C1, phân loại thành 10 nhóm chủ đề (10 cụm/nhóm)
   ========================================================================== */

window.VSTEP_VOCAB_GROUPS = [
  {
    name: 'Giáo dục & Nhận thức',
    short: 'Giáo dục',
    tag: 'Essay & Reading',
    descVi: 'Tư duy phản biện, học tập suốt đời, đánh giá học thuật & tâm lý học nhận thức.'
  },
  {
    name: 'Công nghệ & Đổi mới số',
    short: 'Công nghệ',
    tag: 'Essay & Speaking',
    descVi: 'Trí tuệ nhân tạo, tự động hóa, quyền riêng tư số và văn hóa kết nối.'
  },
  {
    name: 'Môi trường & Khí hậu',
    short: 'Môi trường',
    tag: 'Essay & Lecture',
    descVi: 'Biến đổi khí hậu, kinh tế tuần hoàn, năng lượng sạch và đa dạng sinh học.'
  },
  {
    name: 'Công việc & Kinh tế',
    short: 'Công việc',
    tag: 'Essay & Part 2',
    descVi: 'Năng suất lao động, khởi nghiệp, kiệt sức nghề nghiệp & thị trường việc làm.'
  },
  {
    name: 'Sức khỏe & Đời sống',
    short: 'Sức khỏe',
    tag: 'Essay & Reading',
    descVi: 'Y tế dự phòng, giấc ngủ, sức khỏe tinh thần và già hóa dân số.'
  },
  {
    name: 'Đô thị & Giao thông',
    short: 'Đô thị',
    tag: 'Essay & Part 3',
    descVi: 'Quy hoạch bền vững, vận tải công cộng, không gian xanh và hạ tầng sống.'
  },
  {
    name: 'Văn hóa & Xã hội',
    short: 'Văn hóa',
    tag: 'Essay & Speaking',
    descVi: 'Di sản phi vật thể, gắn kết liên thế hệ, toàn cầu hóa và bản sắc địa phương.'
  },
  {
    name: 'Lập luận & Phản biện',
    short: 'Lập luận',
    tag: 'Khung viết C1',
    descVi: 'Cấu trúc nhượng bộ, phản biện sắc bén, đối lập và chốt luận điểm B2–C1.'
  },
  {
    name: 'Thư tín & Giao tiếp Công sở',
    short: 'Thư tín',
    tag: 'Writing Task 1',
    descVi: 'Mẫu diễn đạt chuẩn mực cho Thư trang trọng, khiếu nại tinh tế, đề cử & thư thân mật.'
  },
  {
    name: 'Khoa học, Truyền thông & Chính sách Công',
    short: 'Chính sách & KH',
    tag: 'Reading & C1',
    descVi: 'Bằng chứng thực nghiệm, kiểm chứng truyền thông, phân bổ ngân sách & quản trị công.'
  }
];

window.VSTEP_VOCAB_EXT = [
  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 1: Giáo dục & Nhận thức (ID 41–45)
  // =========================================================================
  {
    id: 41,
    topic: 'Giáo dục & Nhận thức',
    meaningVi: 'Thu hẹp khoảng cách giữa lý thuyết giảng đường và thực tiễn nghề nghiệp',
    b1: 'connect school lessons with real work',
    b2: 'bridge the gap between theory and practice',
    c1: 'align academic instruction with real-world clinical and industry realities',
    ipa: '/əˈlaɪn ˌækəˈdemɪk ɪnˈstrʌkʃn wɪð ˈrɪəl wɜːld rɪˈælətiz/',
    exampleEn: 'Project-based internships align academic instruction with real-world industry realities.',
    exampleVi: 'Các kỳ thực tập theo dự án giúp gắn kết bài giảng học thuật với thực tiễn doanh nghiệp.',
    noteVi: 'Rất hữu ích cho đề Writing Task 2 về Giáo dục Đại học và Kỹ năng sinh viên mới ra trường.'
  },
  {
    id: 42,
    topic: 'Giáo dục & Nhận thức',
    meaningVi: 'Tạo điều kiện để học tập theo tốc độ cá nhân hóa',
    b1: 'let each student learn at their own speed',
    b2: 'tailor learning pace to individual students',
    c1: 'facilitate individualized, self-paced mastery',
    ipa: '/fəˈsɪlɪteɪt ˌɪndɪˈvɪdʒuəlaɪzd self peɪst ˈmɑːstəri/',
    exampleEn: 'Adaptive software facilitates individualized, self-paced mastery in mixed-ability classrooms.',
    exampleVi: 'Phần mềm thích ứng tạo điều kiện làm chủ kiến thức theo nhịp độ cá nhân trong các lớp đa trình độ.',
    noteVi: '"Facilitate" + cụm danh từ là cấu trúc ưa thích của giám khảo VSTEP C1.'
  },
  {
    id: 43,
    topic: 'Giáo dục & Nhận thức',
    meaningVi: 'Bồi đắp năng lực tự học và tự điều chỉnh kỷ luật',
    b1: 'help learners study by themselves',
    b2: 'encourage independent study habits',
    c1: 'instill autonomous self-regulation in learners',
    ipa: '/ɪnˈstɪl ɔːˈtɒnəməs self ˌreɡjuˈleɪʃn/',
    exampleEn: 'Blended courses instill autonomous self-regulation in learners well before graduation.',
    exampleVi: 'Các khóa học kết hợp thấm nhuần năng lực tự điều chỉnh độc lập cho người học ngay từ trước khi tốt nghiệp.',
    noteVi: 'Động từ "instill" (thấm nhuần, gieo mầm bền vững) tinh tế hơn nhiều so với "teach".'
  },
  {
    id: 44,
    topic: 'Giáo dục & Nhận thức',
    meaningVi: 'Phát hiện sớm lỗ hổng nhận thức để hỗ trợ kịp thời',
    b1: 'find weak points early and help',
    b2: 'identify learning gaps for early support',
    c1: 'diagnose conceptual deficits for targeted remediation',
    ipa: '/ˈdaɪəɡnəʊz kənˈseptʃuəl ˈdefɪsɪts fɔː ˈtɑːɡɪtɪd rɪˌmiːdiˈeɪʃn/',
    exampleEn: 'Formative quizzes allow instructors to diagnose conceptual deficits for targeted remediation.',
    exampleVi: 'Các bài kiểm tra quá trình giúp giảng viên chẩn đoán lỗ hổng khái niệm để bồi dưỡng trúng đích.',
    noteVi: 'Cụm cực đắt cho bài luận về Cải cách thi cử và Đánh giá giáo dục.'
  },
  {
    id: 45,
    topic: 'Giáo dục & Nhận thức',
    meaningVi: 'Đánh đổi chiều sâu tư duy lấy thành tích điểm số ngắn hạn',
    b1: 'care only about exam scores, not real learning',
    b2: 'prioritize test scores over true understanding',
    c1: 'sacrifice deep intellectual curiosity at the altar of standardized metrics',
    ipa: '/ˈsækrɪfaɪs diːp ˌɪntəˈlektʃuəl ˌkjʊəriˈɒsəti/',
    exampleEn: 'Test-driven curricula risk sacrificing deep intellectual curiosity at the altar of standardized metrics.',
    exampleVi: 'Chương trình học chạy theo thi cử có nguy cơ đánh đổi niềm tò mò trí tuệ sâu sắc lấy các chỉ số chuẩn hóa.',
    noteVi: 'Cách diễn đạt hình ảnh giàu sức nặng cho Writing Task 2 mục tiêu 8.5–9.5.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 2: Công nghệ & Đổi mới số (ID 46–50)
  // =========================================================================
  {
    id: 46,
    topic: 'Công nghệ & Đổi mới số',
    meaningVi: 'Bảo vệ dữ liệu cá nhân và chủ quyền thông tin',
    b1: 'keep users’ private details safe online',
    b2: 'protect personal data from misuse',
    c1: 'safeguard personal data integrity and digital privacy',
    ipa: '/ˈseɪfɡɑːd ˈpɜːsənl ˈdeɪtə ɪnˈteɡrəti/',
    exampleEn: 'Strict encryption laws are vital to safeguard personal data integrity across fintech apps.',
    exampleVi: 'Luật mã hóa chặt chẽ là thiết yếu để bảo vệ tính toàn vẹn dữ liệu cá nhân trên các ứng dụng tài chính số.',
    noteVi: 'Dùng chuẩn cho cả Speaking Part 1 (Privacy) và Reading/Writing về Công nghệ.'
  },
  {
    id: 47,
    topic: 'Công nghệ & Đổi mới số',
    meaningVi: 'Khuếch đại các thiên kiến ẩn giấu trong dữ liệu huấn luyện',
    b1: 'make computer mistakes and unfairness worse',
    b2: 'repeat human bias inside software',
    c1: 'amplify entrenched algorithmic bias at scale',
    ipa: '/ˈæmplɪfaɪ ɪnˈtrentʃt ˌælɡəˈrɪðmɪk ˈbaɪəs æt skeɪl/',
    exampleEn: 'Without transparent audits, automated hiring platforms can amplify entrenched algorithmic bias at scale.',
    exampleVi: 'Nếu thiếu kiểm toán minh bạch, nền tảng tuyển dụng tự động có thể khuếch đại thiên kiến thuật toán cố hữu trên diện rộng.',
    noteVi: 'Cụm chìa khóa cho đề C1 về Trí tuệ nhân tạo & Đạo đức số.'
  },
  {
    id: 48,
    topic: 'Công nghệ & Đổi mới số',
    meaningVi: 'Thu hẹp khoảng cách số giữa các thế hệ và vùng miền',
    b1: 'help older and rural people use technology',
    b2: 'narrow the digital divide across regions',
    c1: 'bridge intergenerational and regional digital disparities',
    ipa: '/brɪdʒ ˌɪntəˌdʒenəˈreɪʃənl ˈdɪdʒɪtl dɪˈspærətiz/',
    exampleEn: 'Community training hubs help bridge intergenerational digital disparities as public services move online.',
    exampleVi: 'Các điểm hướng dẫn cộng đồng giúp thu hẹp chênh lệch số giữa các thế hệ khi dịch vụ công chuyển lên trực tuyến.',
    noteVi: '"Disparities" (sự chênh lệch mang tính cấu trúc) học thuật hơn "differences".'
  },
  {
    id: 49,
    topic: 'Công nghệ & Đổi mới số',
    meaningVi: 'Giảm tải công việc lặp lại để con người tập trung vào phán đoán bậc cao',
    b1: 'let machines do boring tasks so humans think more',
    b2: 'automate routine tasks to focus on creative work',
    c1: 'offload repetitive drudgery to prioritize higher-order judgment',
    ipa: '/ˌɒfˈləʊd rɪˈpetətɪv ˈdrʌdʒəri tə praɪˈɒrətaɪz ˈhaɪər ˈɔːdə ˈdʒʌdʒmənt/',
    exampleEn: 'Clinical AI tools offload repetitive drudgery, enabling doctors to prioritize higher-order diagnostic judgment.',
    exampleVi: 'Công cụ AI lâm sàng gánh bớt công việc lặp lại nhàm chán, giúp bác sĩ tập trung vào phán đoán chẩn đoán bậc cao.',
    noteVi: '"Drudgery" (/ˈdrʌdʒəri/ = việc nặng nhọc lặp lại đơn điệu) là từ C1 cực sắc nét.'
  },
  {
    id: 50,
    topic: 'Công nghệ & Đổi mới số',
    meaningVi: 'Nhanh chóng trở nên lỗi thời trước chu kỳ đổi mới công nghệ',
    b1: 'become old and useless very fast',
    b2: 'quickly become outdated due to new tech',
    c1: 'face rapid obsolescence amid accelerating innovation cycles',
    ipa: '/feɪs ˈræpɪd ˌɒbsəˈlesns əˈmɪd ɪnəˈveɪʃn ˈsaɪklz/',
    exampleEn: 'Single-purpose technical skills face rapid obsolescence amid accelerating innovation cycles.',
    exampleVi: 'Những kỹ năng kỹ thuật đơn lẻ sớm đối mặt nguy cơ lỗi thời nhanh chóng giữa các chu kỳ đổi mới tăng tốc.',
    noteVi: 'Danh từ "obsolescence" rất thường xuất hiện trong cả VSTEP Reading và Listening Part 3.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 3: Môi trường & Khí hậu (ID 51–55)
  // =========================================================================
  {
    id: 51,
    topic: 'Môi trường & Khí hậu',
    meaningVi: 'Chuyển dịch sang mô hình kinh tế tuần hoàn khép kín',
    b1: 'reuse and recycle products instead of throwing them away',
    b2: 'adopt a circular economy to cut waste',
    c1: 'transition toward a regenerative circular economy',
    ipa: '/trænˈzɪʃn təˈwɔːd ə rɪˈdʒenərətɪv ˈsɜːkjələr ɪˈkɒnəmi/',
    exampleEn: 'Extended producer responsibility laws accelerate the transition toward a regenerative circular economy.',
    exampleVi: 'Luật trách nhiệm mở rộng của nhà sản xuất thúc đẩy quá trình chuyển dịch sang nền kinh tế tuần hoàn tái tạo.',
    noteVi: 'Khái niệm cốt lõi cho đề Writing & Speaking C1 chủ đề Rác thải và Sản xuất xanh.'
  },
  {
    id: 52,
    topic: 'Môi trường & Khí hậu',
    meaningVi: 'Giảm dần sự phụ thuộc vào nhiên liệu hóa thạch phát thải cao',
    b1: 'use less coal and oil for power',
    b2: 'reduce dependence on fossil fuels',
    c1: 'wean national grids off carbon-intensive fossil fuels',
    ipa: '/wiːn ˈnæʃənl ɡrɪdz ɒf ˈkɑːbən ɪnˈtensɪv ˈfɒsl fjuːəlz/',
    exampleEn: 'Grid-scale battery storage is indispensable to wean national grids off carbon-intensive fossil fuels.',
    exampleVi: 'Hệ thống pin lưu trữ quy mô lưới điện là không thể thiếu để cai nghiện nhiên liệu hóa thạch phát thải cao.',
    noteVi: 'Động từ ẩn dụ "wean ... off" (tách dần sự lệ thuộc) ghi điểm từ vựng C1 cực mạnh.'
  },
  {
    id: 53,
    topic: 'Môi trường & Khí hậu',
    meaningVi: 'Tính toán đầy đủ chi phí môi trường vào giá thành sản phẩm',
    b1: 'make polluting companies pay for nature damage',
    b2: 'include environmental costs in product prices',
    c1: 'internalize environmental externalities through carbon pricing',
    ipa: '/ɪnˈtɜːnəlaɪz ɪnˌvaɪrənˈmentl ˌekstɜːˈnælətiz/',
    exampleEn: 'Economists argue that carbon levies internalize environmental externalities rather than letting society absorb pollution costs.',
    exampleVi: 'Các nhà kinh tế lập luận rằng thuế carbon đưa chi phí ngoại ứng môi trường vào đúng giá thành thay vì để xã hội gánh chịu.',
    noteVi: 'Thuật ngữ kinh tế môi trường C1 hoàn hảo cho đề Thuế Carbon / Chính sách Khí hậu.'
  },
  {
    id: 54,
    topic: 'Môi trường & Khí hậu',
    meaningVi: 'Bảo vệ an ninh nguồn nước và phục hồi lưu vực sông',
    b1: 'keep rivers clean and save fresh water',
    b2: 'protect freshwater supplies and river basins',
    c1: 'safeguard long-term water security and watershed integrity',
    ipa: '/ˈseɪfɡɑːd ˈwɔːtə sɪˈkjʊərəti ænd ˈwɔːtəʃed ɪnˈteɡrəti/',
    exampleEn: 'Cross-border treaties are critical to safeguard long-term water security and watershed integrity.',
    exampleVi: 'Các hiệp ước xuyên biên giới có ý nghĩa sống còn nhằm bảo vệ an ninh nguồn nước lâu dài và tính toàn vẹn lưu vực.',
    noteVi: 'Phối hợp ăn ý với chủ đề Passage 3 & Đề thi C1-02.'
  },
  {
    id: 55,
    topic: 'Môi trường & Khí hậu',
    meaningVi: 'Tiếp thị xanh giả tạo nhằm đánh bóng hình ảnh doanh nghiệp',
    b1: 'pretend to be eco-friendly just for ads',
    b2: 'make misleading green marketing claims',
    c1: 'engage in superficial corporate greenwashing',
    ipa: '/ɪnˈɡeɪdʒ ɪn ˌsuːpəˈfɪʃl ˈkɔːpərət ˈɡriːnwɒʃɪŋ/',
    exampleEn: 'Mandatory lifecycle audits deter brands from engaging in superficial corporate greenwashing.',
    exampleVi: 'Kiểm định vòng đời sản phẩm bắt buộc ngăn các thương hiệu thực hiện hành vi "tẩy xanh" bề nổi.',
    noteVi: '"Greenwashing" là từ vựng thời sự học thuật rất hay xuất hiện trong đề B2+ và C1.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 4: Công việc & Kinh tế (ID 56–60)
  // =========================================================================
  {
    id: 56,
    topic: 'Công việc & Kinh tế',
    meaningVi: 'Thúc đẩy tinh thần đổi mới sáng tạo và chấp nhận rủi ro có tính toán',
    b1: 'try new business ideas carefully',
    b2: 'encourage innovation and calculated risk-taking',
    c1: 'foster an agile culture of experimentation and calculated risk',
    ipa: '/ˈfɒstər ən ˈædʒaɪl ˈkʌltʃər əv ɪkˌsperɪmenˈteɪʃn/',
    exampleEn: 'Startups attract ambitious graduates because they foster an agile culture of experimentation.',
    exampleVi: 'Doanh nghiệp khởi nghiệp thu hút sinh viên giàu khát vọng nhờ nuôi dưỡng văn hóa thử nghiệm linh hoạt.',
    noteVi: 'Cực kỳ đắt giá cho đề Discussion: Tập đoàn lớn vs Startup.'
  },
  {
    id: 57,
    topic: 'Công việc & Kinh tế',
    meaningVi: 'Sự bấp bênh về phúc lợi trong nền kinh tế việc làm tự do',
    b1: 'freelance workers lack steady pay and insurance',
    b2: 'gig workers face unstable income and weak benefits',
    c1: 'income volatility and fragile social safety nets in the gig economy',
    ipa: '/ˈɪnkʌm ˌvɒləˈtɪləti ænd ˈfrædʒaɪl ˈsəʊʃl ˈseɪfti nets/',
    exampleEn: 'Platform flexibility often conceals income volatility and fragile social safety nets.',
    exampleVi: 'Sự linh hoạt trên các nền tảng số thường che giấu nỗi bất ổn thu nhập và lưới an sinh xã hội mong manh.',
    noteVi: '"Volatility" (biến động thất thường) là danh từ chuẩn C1 trong phân tích kinh tế.'
  },
  {
    id: 58,
    topic: 'Công việc & Kinh tế',
    meaningVi: 'Cơ cấu lại quy trình để nâng cao năng suất thực chất theo giờ',
    b1: 'change work steps to finish faster',
    b2: 'reorganize workflows to boost hourly productivity',
    c1: 'eliminate low-value administrative friction to elevate hourly output',
    ipa: '/ɪˈlɪmɪneɪt ləʊ ˈvæljuː ədˈmɪnɪstrətɪv ˈfrɪkʃn/',
    exampleEn: 'Firms piloting a four-day week succeeded by eliminating low-value administrative friction such as redundant meetings.',
    exampleVi: 'Các doanh nghiệp thử nghiệm tuần làm việc 4 ngày thành công nhờ cắt bỏ những rườm rà hành chính giá trị thấp như họp hành trùng lặp.',
    noteVi: 'Ý tưởng sắc bén cho đề C1 về Tuần làm việc 4 ngày & Quản trị năng suất.'
  },
  {
    id: 59,
    topic: 'Công việc & Kinh tế',
    meaningVi: 'Mất cân đối giữa bằng cấp đào tạo và nhu cầu thị trường lao động',
    b1: 'school degrees do not match what companies need',
    b2: 'a mismatch between university degrees and job market needs',
    c1: 'a structural misalignment between formal credentials and labor-market demand',
    ipa: '/ə ˈstrʌktʃərəl ˌmɪsəˈlaɪnmənt bɪˈtwiːn ˈfɔːml krəˈdenʃlz/',
    exampleEn: 'Youth underemployment stems largely from a structural misalignment between formal credentials and labor-market demand.',
    exampleVi: 'Tình trạng làm việc dưới năng lực ở giới trẻ bắt nguồn chủ yếu từ sự lệch pha cấu trúc giữa bằng cấp và cầu lao động.',
    noteVi: '"Credentials" (văn bằng, chứng nhận năng lực) nâng cấp hoàn hảo cho "degrees/certificates".'
  },
  {
    id: 60,
    topic: 'Công việc & Kinh tế',
    meaningVi: 'Gắn kết tinh thần đồng đội và niềm tin xuyên phòng ban',
    b1: 'help workers from different teams trust each other',
    b2: 'strengthen teamwork and cross-department trust',
    c1: 'cultivate cross-functional synergy and psychological safety',
    ipa: '/ˈkʌltɪveɪt krɒs ˈfʌŋkʃənl ˈsɪnədʒi ænd ˌsaɪkəˈlɒdʒɪkl ˈseɪfti/',
    exampleEn: 'Transparent leadership cultivates cross-functional synergy and psychological safety across diverse teams.',
    exampleVi: 'Phong cách lãnh đạo minh bạch nuôi dưỡng sức mạnh cộng hưởng liên phòng ban và sự an toàn tâm lý.',
    noteVi: '"Psychological safety" (an toàn tâm lý — dám góp ý, dám nhận sai) là khái niệm quản trị hiện đại ăn điểm mạnh.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 5: Sức khỏe & Đời sống (ID 61–65)
  // =========================================================================
  {
    id: 61,
    topic: 'Sức khỏe & Đời sống',
    meaningVi: 'Áp lực lên hệ thống chăm sóc sức khỏe do già hóa dân số nhanh',
    b1: 'more old people put pressure on hospitals',
    b2: 'rapid population aging strains healthcare systems',
    c1: 'demographic aging places unprecedented strain on clinical infrastructure',
    ipa: '/ˌdeməˈɡræfɪk ˈeɪdʒɪŋ ˈpleɪsɪz ʌnˈpresɪdentɪd streɪn/',
    exampleEn: 'Rapid demographic aging places unprecedented strain on geriatric care and pension funds.',
    exampleVi: 'Già hóa dân số nhanh chóng đặt áp lực chưa từng có lên hệ thống lão khoa và quỹ hưu trí.',
    noteVi: 'Cụm mở bài cực chuẩn cho đề C1 về Già hóa dân số và Y tế công cộng.'
  },
  {
    id: 62,
    topic: 'Sức khỏe & Đời sống',
    meaningVi: 'Xây dựng quỹ dự trữ nhận thức nhờ rèn luyện trí não suốt đời',
    b1: 'keep the brain active when getting older',
    b2: 'protect brain health through lifelong mental activity',
    c1: 'build cognitive reserve through sustained intellectual and social engagement',
    ipa: '/bɪld ˈkɒɡnətɪv rɪˈzɜːv θruː səˈsteɪnd ɪnˈɡeɪdʒmənt/',
    exampleEn: 'Learning languages and mentoring youth help older adults build cognitive reserve against decline.',
    exampleVi: 'Học ngoại ngữ và kèm cặp người trẻ giúp người cao tuổi tích lũy dự trữ nhận thức chống suy giảm trí nhớ.',
    noteVi: 'Rất đắt giá cho cả Speaking Part 3 (Lifelong Learning / Elderly) và Reading C1.'
  },
  {
    id: 63,
    topic: 'Sức khỏe & Đời sống',
    meaningVi: 'Tiêu thụ thực phẩm siêu chế biến giàu đường và muối',
    b1: 'eat too much unhealthy fast food',
    b2: 'consume excessive ultra-processed convenience foods',
    c1: 'habitual reliance on nutrient-poor, ultra-processed diets',
    ipa: '/həˈbɪtʃuəl rɪˈlaɪəns ɒn ˈʌltrə ˈprəʊsest ˈdaɪəts/',
    exampleEn: 'Habitual reliance on nutrient-poor, ultra-processed diets drives rising rates of early metabolic disease.',
    exampleVi: 'Thói quen phụ thuộc vào thực phẩm siêu chế biến nghèo dinh dưỡng thúc đẩy tỷ lệ bệnh chuyển hóa sớm.',
    noteVi: 'Chính xác hơn hẳn cụm "fast food" đã quá cũ kỹ.'
  },
  {
    id: 64,
    topic: 'Sức khỏe & Đời sống',
    meaningVi: 'Sự cô lập xã hội âm thầm làm suy kiệt sức khỏe tinh thần',
    b1: 'feeling lonely hurts mental and physical health',
    b2: 'chronic social isolation harms mental well-being',
    c1: 'prolonged social isolation exerts a measurable toll on psychological resilience',
    ipa: '/prəˈlɒŋd ˈsəʊʃl ˌaɪsəˈleɪʃn ɪɡˈzɜːts ə ˈmeʒərəbl təʊl/',
    exampleEn: 'Epidemiologists warn that prolonged social isolation exerts a measurable toll on cardiovascular and mental health.',
    exampleVi: 'Các nhà dịch tễ học cảnh báo sự cô lập xã hội kéo dài gây tổn hại đo lường được lên sức khỏe tim mạch và tinh thần.',
    noteVi: 'Collocation chuẩn mực: "exert a heavy/measurable toll on" (gây ra cái giá nặng nề lên).'
  },
  {
    id: 65,
    topic: 'Sức khỏe & Đời sống',
    meaningVi: 'Nuôi dưỡng thói quen vận động nhẹ nhàng bền bỉ mỗi ngày',
    b1: 'do simple exercise every day',
    b2: 'maintain consistent daily physical movement',
    c1: 'embed sustainable daily physical activity into urban routines',
    ipa: '/ɪmˈbed səˈsteɪnəbl ˈdeɪli ˈfɪzɪkl ækˈtɪvəti/',
    exampleEn: 'Walkable neighborhoods embed sustainable daily physical activity into urban routines without gym memberships.',
    exampleVi: 'Các khu dân cư thuận tiện đi bộ lồng ghép vận động thể chất bền bỉ vào nhịp sống hằng ngày mà không cần thẻ phòng tập.',
    noteVi: 'Động từ "embed ... into" (lồng ghép tự nhiên vào cấu trúc sống) rất tinh tế.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 6: Đô thị & Giao thông (ID 66–70)
  // =========================================================================
  {
    id: 66,
    topic: 'Đô thị & Giao thông',
    meaningVi: 'Giành lại không gian đường phố an toàn cho người đi bộ',
    b1: 'make city streets safer for walking',
    b2: 'design pedestrian-friendly urban streets',
    c1: 'reclaim streetscapes for safe, shaded pedestrian mobility',
    ipa: '/rɪˈkleɪm ˈstriːtskeɪps fɔː pəˈdestriən məʊˈbɪləti/',
    exampleEn: 'Expanding tree-lined plazas helps municipalities reclaim streetscapes for safe pedestrian mobility.',
    exampleVi: 'Mở rộng quảng trường rợp bóng cây giúp chính quyền giành lại cảnh quan đường phố cho việc đi bộ an toàn.',
    noteVi: '"Streetscapes" (cảnh quan đường phố) thể hiện vốn từ quy hoạch đô thị cực sâu.'
  },
  {
    id: 67,
    topic: 'Đô thị & Giao thông',
    meaningVi: 'Phát triển đô thị đa chức năng trong bán kính 15 phút',
    b1: 'build schools, shops, and parks close to homes',
    b2: 'plan mixed-use neighborhoods with nearby services',
    c1: 'champion compact, mixed-use urban design minimizing forced commutes',
    ipa: '/ˈtʃæmpiən ˈkɒmpækt mɪkst juːs ˈɜːbən dɪˈzaɪn/',
    exampleEn: 'Planners increasingly champion compact, mixed-use urban design to cut unnecessary cross-city trips.',
    exampleVi: 'Giới quy hoạch ngày càng ủng hộ thiết kế đô thị nén đa chức năng để giảm các chuyến đi xuyên thành phố không cần thiết.',
    noteVi: 'Động từ "champion" (= tích cực tiên phong ủng hộ một giải pháp) rất hay dùng ở B2+ và C1.'
  },
  {
    id: 68,
    topic: 'Đô thị & Giao thông',
    meaningVi: 'Hệ lụy đẩy cư dân bản địa thu nhập thấp rời khu phố cổ (Gentrification)',
    b1: 'higher rents force original residents to leave',
    b2: 'rising property prices displace long-term residents',
    c1: 'unregulated gentrification displaces longstanding working-class communities',
    ipa: '/ʌnˈreɡjuleɪtɪd ˌdʒentrɪfɪˈkeɪʃn dɪsˈpleɪsɪz kəˈmjuːnətiz/',
    exampleEn: 'Without rent safeguards, heritage renovations can trigger unregulated gentrification that displaces longstanding communities.',
    exampleVi: 'Nếu thiếu cơ chế bảo vệ giá thuê, chỉnh trang khu di sản có thể kích hoạt làn sóng đẩy cư dân gắn bó lâu đời rời đi.',
    noteVi: 'Từ khóa đắt giá cho bài đọc và bài luận C1 về Bảo tồn phố cổ & Đô thị hóa.'
  },
  {
    id: 69,
    topic: 'Đô thị & Giao thông',
    meaningVi: 'Thu phí chống ùn tắc khu vực lõi trung tâm',
    b1: 'charge cars money to drive downtown',
    b2: 'introduce congestion charges in city centers',
    c1: 'implement targeted congestion pricing in historic downtown cores',
    ipa: '/ˈɪmplɪment ˈtɑːɡɪtɪd kənˈdʒestʃən ˈpraɪsɪŋ/',
    exampleEn: 'London and Stockholm demonstrated that targeted congestion pricing cuts inner-city delays while funding cleaner buses.',
    exampleVi: 'London và Stockholm đã chứng minh thu phí ùn tắc có mục tiêu giúp giảm tắc đường nội đô đồng thời tạo vốn cho xe buýt sạch.',
    noteVi: 'Dẫn chứng thực tế cực thuyết phục cho Writing Task 2 về Giao thông.'
  },
  {
    id: 70,
    topic: 'Đô thị & Giao thông',
    meaningVi: 'Áp lực quá tải lên hạ tầng cấp thoát nước và điện lưới',
    b1: 'too many buildings overload roads and water pipes',
    b2: 'rapid urban growth overburdens public utilities',
    c1: 'unbridled urban sprawl overtaxes municipal utilities and drainage networks',
    ipa: '/ʌnˈbraɪdld ˈɜːbən sprɔːl ˌəʊvəˈtæksɪz mjuːˈnɪsɪpl juːˈtɪlətiz/',
    exampleEn: 'Unbridled urban sprawl overtaxes municipal utilities while encroaching on vital agricultural wetlands.',
    exampleVi: 'Sự phình to đô thị thiếu kiểm soát làm quá tải tiện ích công cộng đồng thời lấn chiếm vùng đất ngập nước nông nghiệp.',
    noteVi: '"Urban sprawl" (đô thị lan rộng tự phát) và "overtax" (làm quá sức chịu đựng) đạt chuẩn C1.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 7: Văn hóa & Xã hội (ID 71–75)
  // =========================================================================
  {
    id: 71,
    topic: 'Văn hóa & Xã hội',
    meaningVi: 'Nguy cơ đồng hóa văn hóa và mất bản sắc địa phương',
    b1: 'cities everywhere start looking the same',
    b2: 'globalization makes local cultures look identical',
    c1: 'cultural homogenization threatens vernacular distinctiveness',
    ipa: '/ˈkʌltʃərəl həˌmɒdʒənaɪˈzeɪʃn ˈθretnz vɜːˈnækjələ dɪˈstɪŋktɪvnəs/',
    exampleEn: 'Chain franchises accelerate cultural homogenization, eroding the vernacular distinctiveness of historic streets.',
    exampleVi: 'Các chuỗi thương hiệu toàn cầu thúc đẩy sự đồng nhất văn hóa, bào mòn nét đặc trưng bản địa của những con phố cổ.',
    noteVi: 'Cụm thuật ngữ nhân học - xã hội học tuyệt đẹp cho đề Toàn cầu hóa & Bản sắc.'
  },
  {
    id: 72,
    topic: 'Văn hóa & Xã hội',
    meaningVi: 'Xây dựng sự đồng cảm và thấu hiểu đa văn hóa',
    b1: 'help people understand other cultures better',
    b2: 'promote mutual respect between different cultures',
    c1: 'cultivate cross-cultural empathy and pluralistic dialogue',
    ipa: '/ˈkʌltɪveɪt krɒs ˈkʌltʃərəl ˈempəθi/',
    exampleEn: 'International student exchanges cultivate cross-cultural empathy far more effectively than brief holiday tours.',
    exampleVi: 'Chương trình trao đổi sinh viên quốc tế nuôi dưỡng sự thấu cảm đa văn hóa hiệu quả hơn hẳn các chuyến du lịch ngắn ngày.',
    noteVi: 'Dùng tốt cho cả Speaking Part 2–3 và Writing Task 2.'
  },
  {
    id: 73,
    topic: 'Văn hóa & Xã hội',
    meaningVi: 'Tạo sức hút mềm về văn hóa và vị thế quốc gia',
    b1: 'make a country admired through art and culture',
    b2: 'enhance a nation’s international cultural appeal',
    c1: 'project enduring cultural soft power on the global stage',
    ipa: '/prəˈdʒekt ɪnˈdjʊərɪŋ ˈkʌltʃərəl sɒft ˈpaʊə/',
    exampleEn: 'Investing in contemporary cinema, cuisine, and architecture projects enduring cultural soft power.',
    exampleVi: 'Đầu tư vào điện ảnh đương đại, ẩm thực và kiến trúc lan tỏa quyền lực mềm văn hóa bền vững.',
    noteVi: 'Ý tưởng nâng cấp ngay lập tức cho câu hỏi "Tại sao Nhà nước nên tài trợ nghệ thuật?".'
  },
  {
    id: 74,
    topic: 'Văn hóa & Xã hội',
    meaningVi: 'Trải nghiệm du lịch chiều sâu tôn trọng cộng đồng bản địa',
    b1: 'travel politely and learn local customs',
    b2: 'practice responsible, community-based tourism',
    c1: 'foster regenerative, community-led cultural tourism',
    ipa: '/ˈfɒstə rɪˈdʒenərətɪv kəˈmjuːnəti led ˈkʌltʃərəl ˈtʊərɪzəm/',
    exampleEn: 'Homestay cooperatives foster community-led cultural tourism where profits remain directly with village families.',
    exampleVi: 'Hợp tác xã lưu trú tại nhà thúc đẩy du lịch văn hóa do cộng đồng làm chủ, giữ trọn nguồn thu cho người dân bản địa.',
    noteVi: 'Ý tưởng phản biện sắc bén trước mặt trái của du lịch đại trà (mass tourism).'
  },
  {
    id: 75,
    topic: 'Văn hóa & Xã hội',
    meaningVi: 'Gìn giữ ký ức tập thể qua không gian kiến trúc lịch sử',
    b1: 'old buildings help people remember city history',
    b2: 'historic architecture preserves local memory',
    c1: 'architectural landmarks anchor collective civic memory',
    ipa: '/ˌɑːkɪˈtektʃərəl ˈlændmɑːks ˈæŋkə kəˈlektɪv ˈsɪvɪk ˈmeməri/',
    exampleEn: 'Demolishing century-old theaters severs architectural landmarks that anchor collective civic memory.',
    exampleVi: 'Phá bỏ những nhà hát trăm năm tuổi làm đứt gãy các biểu tượng kiến trúc neo giữ ký ức cộng đồng đô thị.',
    noteVi: 'Động từ "anchor" (neo giữ vững chắc) rất giàu sức biểu đạt ở trình độ C1.'
  },

  // =========================================================================
  // Bổ sung 5 cụm cho Nhóm 8: Lập luận & Phản biện (ID 76–80)
  // =========================================================================
  {
    id: 76,
    topic: 'Lập luận & Phản biện',
    meaningVi: 'Thoạt nhìn có vẻ hợp lý, nhưng lộ rõ giới hạn khi xét dài hạn',
    b1: 'looks good at first, but causes trouble later',
    b2: 'seems attractive initially, yet proves flawed long term',
    c1: 'plausible as it appears on the surface, this approach proves shortsighted over time',
    ipa: '/ˈplɔːzəbl æz ɪt əˈpɪəz ɒn ðə ˈsɜːfɪs/',
    exampleEn: 'Plausible as road widening appears on the surface, it proves shortsighted once induced car traffic fills every lane.',
    exampleVi: 'Thoạt nhìn mở rộng đường có vẻ hợp lý, nhưng cách làm này tỏ ra thiển cận ngay khi lượng xe tăng thêm lấp kín mọi làn.',
    noteVi: 'Cấu trúc đảo tính từ nhượng bộ "Adjective + as + S + V" cực kỳ ăn điểm Ngữ pháp C1!'
  },
  {
    id: 77,
    topic: 'Lập luận & Phản biện',
    meaningVi: 'Không phải là lựa chọn triệt tiêu lẫn nhau (mà có thể kết hợp)',
    b1: 'we do not have to pick only one side',
    b2: 'these two options are not mutually exclusive',
    c1: 'framing X and Y as a binary choice creates a false dichotomy',
    ipa: '/krɪˈeɪts ə fɔːls daɪˈkɒtəmi/',
    exampleEn: 'Framing economic growth and ecological stewardship as enemies creates a false dichotomy.',
    exampleVi: 'Đặt tăng trưởng kinh tế và bảo vệ sinh thái ở thế đối lập nhau tạo ra một thế lưỡng phân giả tạo.',
    noteVi: '"False dichotomy" (/daɪˈkɒtəmi/) là đòn phản biện đỉnh cao cho dạng bài Discussion Essay.'
  },
  {
    id: 78,
    topic: 'Lập luận & Phản biện',
    meaningVi: 'Giải quyết phần ngọn thay vì chạm tới nguyên nhân gốc rễ',
    b1: 'only fix the surface, not the real cause',
    b2: 'treat the symptoms rather than the root cause',
    c1: 'merely palliate visible symptoms while leaving structural causes intact',
    ipa: '/ˈmɪəli ˈpælieɪt ˈvɪzəbl ˈsɪmptəmz/',
    exampleEn: 'Short wellness retreats merely palliate visible symptoms of burnout while leaving excessive workloads intact.',
    exampleVi: 'Những kỳ nghỉ chữa lành ngắn ngày chỉ xoa dịu triệu chứng bề ngoài của kiệt sức mà giữ nguyên gốc rễ quá tải công việc.',
    noteVi: 'Câu phản biện sắc sảo dùng được trong hầu hết các bài Causes & Solutions.'
  },
  {
    id: 79,
    topic: 'Lập luận & Phản biện',
    meaningVi: 'Sẽ là phiến diện / giản lược quá mức nếu quy kết cho một nguyên nhân duy nhất',
    b1: 'it is too simple to blame just one thing',
    b2: 'it would be oversimplified to blame a single factor',
    c1: 'it would be reductive to attribute this complex shift to a sole catalyst',
    ipa: '/ɪt wʊd bi rɪˈdʌktɪv tu əˈtrɪbjuːt ðɪs tə ə səʊl ˈkætəlɪst/',
    exampleEn: 'It would be reductive to attribute declining youth reading habits to smartphones as a sole catalyst.',
    exampleVi: 'Sẽ là phiến diện nếu quy kết sự suy giảm thói quen đọc sách của giới trẻ chỉ do điện thoại thông minh.',
    noteVi: 'Giúp bạn mở đầu đoạn phân tích đa nguyên nhân cực kỳ chững chạc, chuẩn học thuật.'
  },
  {
    id: 80,
    topic: 'Lập luận & Phản biện',
    meaningVi: 'Tạo nên vòng xoáy tự khuếch đại (tích cực hoặc tiêu cực)',
    b1: 'one bad thing makes another bad thing worse',
    b2: 'create a vicious cycle that reinforces itself',
    c1: 'perpetuate a self-reinforcing cycle of escalating pressure',
    ipa: '/pəˈpetʃueɪt ə self ˌriːɪnˈfɔːsɪŋ ˈsaɪkl/',
    exampleEn: 'Poor public transit pushes residents toward cars, perpetuating a self-reinforcing cycle of congestion.',
    exampleVi: 'Giao thông công cộng yếu kém đẩy người dân mua ô tô, duy trì vòng xoáy tự củng cố của nạn ùn tắc.',
    noteVi: 'Động từ "perpetuate" (/pəˈpetʃueɪt/ = kéo dài dai dẳng một vòng lặp xấu) chuẩn C1.'
  },

  // =========================================================================
  // Nhóm 9 (MỚI): Thư tín & Giao tiếp Công sở — 10 Cụm (ID 81–90)
  // =========================================================================
  {
    id: 81,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Mở đầu thư trang trọng: Viết liên quan đến thông báo / lời mời',
    b1: 'I am writing because I saw your notice about...',
    b2: 'I am writing to inquire about the announcement regarding...',
    c1: 'I am writing with reference to your recent call for proposals concerning...',
    ipa: '/aɪ æm ˈraɪtɪŋ wɪð ˈrefrəns tə jɔː ˈriːsnt kɔːl/',
    exampleEn: 'I am writing with reference to your recent call for proposals concerning the ASEAN Health Symposium.',
    exampleVi: 'Tôi viết thư này liên quan đến thông báo mời gửi đề xuất gần đây của quý vị về Hội nghị Y tế ASEAN.',
    noteVi: 'Câu mở đầu Formal Letter/Email chuẩn 100% tiêu chí văn phong (Register) Task 1.'
  },
  {
    id: 82,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Đưa ra góp ý / phàn nàn lịch thiệp, mang tính xây dựng',
    b1: 'I want to complain about a bad problem...',
    b2: 'I am writing to express my disappointment regarding...',
    c1: 'I wish to draw your attention to a concerning oversight that warrants prompt review',
    ipa: '/drɔː jɔːr əˈtenʃn tu ə kənˈsɜːnɪŋ ˈəʊvəsaɪt/',
    exampleEn: 'I wish to draw your attention to a concerning oversight in my recent order that warrants prompt review.',
    exampleVi: 'Tôi xin lưu ý quý vị về một sai sót đáng quan ngại trong đơn hàng gần đây cần được xem xét sớm.',
    noteVi: 'Trong thư khiếu nại trang trọng VSTEP, giọng chừng mực chuyên nghiệp luôn được chấm điểm cao hơn giọng giận dữ.'
  },
  {
    id: 83,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Từ chối lời mời một cách trân trọng vì xung đột lịch bất khả kháng',
    b1: 'Sorry I cannot come because I am busy then',
    b2: 'Unfortunately, I have to decline due to an urgent work commitment',
    c1: 'Much as I would be honored to attend, an unavoidable scheduling conflict prevents me from joining in person',
    ipa: '/mʌtʃ æz aɪ wʊd bi ˈɒnəd tu əˈtend/',
    exampleEn: 'Much as I would be honored to join the panel, an unavoidable scheduling conflict prevents me from traveling that week.',
    exampleVi: 'Dẫu rất vinh dự được tham dự phiên thảo luận, một xung đột lịch trình bất khả kháng khiến tôi không thể đi công tác tuần đó.',
    noteVi: 'Cấu trúc "Much as + S + V" vừa lịch thiệp vừa nâng điểm Ngữ pháp ngay lập tức.'
  },
  {
    id: 84,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Đề nghị làm rõ thông tin hoặc quy định một cách nhã nhặn',
    b1: 'Please tell me if this is allowed or not',
    b2: 'Could you please clarify whether this option is available?',
    c1: 'I would be most grateful for clarification on whether our proposal meets the eligibility threshold',
    ipa: '/ˈɡreɪtfl fɔː ˌklærəfɪˈkeɪʃn ɒn ˈweðə/',
    exampleEn: 'I would be most grateful for clarification on whether domestic CEFR certificates satisfy the entry threshold.',
    exampleVi: 'Tôi sẽ rất biết ơn nếu quý vị làm rõ liệu chứng chỉ khung CEFR trong nước có đáp ứng ngưỡng đầu vào hay không.',
    noteVi: 'Tránh dùng câu hỏi trực tiếp cộc lốc trong thư trang trọng gửi giáo sư/ban tổ chức.'
  },
  {
    id: 85,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Đề cử đồng nghiệp hoặc giới thiệu ứng viên đầy thuyết phục',
    b1: 'My coworker is very good and can go for me',
    b2: 'I would like to recommend my senior colleague to attend in my place',
    c1: 'I have every confidence in nominating my deputy, who possesses thorough command of the dossier',
    ipa: '/ˈnɒmɪneɪtɪŋ maɪ ˈdepjuti huː pəˈzesɪz ˈθʌrə kəˈmɑːnd/',
    exampleEn: 'I have every confidence in nominating Dr. An, who possesses thorough command of our clinical quality dossier.',
    exampleVi: 'Tôi hoàn toàn tin tưởng đề cử TS. An, người nắm vững toàn diện hồ sơ chất lượng lâm sàng của chúng tôi.',
    noteVi: '"Possess thorough command of" = làm chủ sâu sắc lĩnh vực/hồ sơ.'
  },
  {
    id: 86,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Yêu cầu khắc phục sự cố / hoàn tiền một cách kiên quyết nhưng lịch sự',
    b1: 'Please fix this or give my money back soon',
    b2: 'I would appreciate a prompt replacement or a partial refund',
    c1: 'I trust you will arrange an expedited replacement or appropriate reimbursement at your earliest convenience',
    ipa: '/əˈreɪndʒ ən ˈekspədaɪtɪd rɪˈpleɪsmənt ɔː ˌriːɪmˈbɜːsmənt/',
    exampleEn: 'I trust you will arrange an expedited replacement for the missing components at your earliest convenience.',
    exampleVi: 'Tôi tin tưởng quý công ty sẽ thu xếp gửi bù nhanh các linh kiện còn thiếu trong thời gian sớm nhất.',
    noteVi: '"Reimbursement" (bồi hoàn) và "expedited" (xúc tiến nhanh) chuẩn văn phong thương mại C1.'
  },
  {
    id: 87,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Đề xuất cải thiện thiết thực trong thư góp ý gửi cơ quan/tổ chức',
    b1: 'I think you should do this to make it better',
    b2: 'To improve future services, I would suggest introducing...',
    c1: 'To forestall recurring bottlenecks, I would respectfully propose instituting...',
    ipa: '/tə fɔːˈstɔːl rɪˈkɜːrɪŋ ˈbɒtlneks/',
    exampleEn: 'To forestall recurring bottlenecks, I would respectfully propose instituting online pre-registration.',
    exampleVi: 'Để ngăn ngừa các điểm nghẽn tái diễn, tôi xin trân trọng đề xuất thiết lập quy trình đăng ký trực tuyến trước.',
    noteVi: '"Forestall" (ngăn chặn từ sớm) cực kỳ sang trọng trong thư kiến nghị.'
  },
  {
    id: 88,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Mở đầu thư thân mật (Informal) ấm áp, tự nhiên chuẩn bản xứ',
    b1: 'I am very happy to hear your good news!',
    b2: 'What wonderful news! I’m thrilled to hear about your promotion!',
    c1: 'I was absolutely over the moon to hear you landed the fellowship—huge congratulations!',
    ipa: '/ˈæbsəluːtli ˈəʊvə ðə muːn tə hɪə/',
    exampleEn: 'I was absolutely over the moon to hear you landed the teaching post in Da Nang—dinner is on me!',
    exampleVi: 'Mình thực sự vui sướng vỡ òa khi nghe tin cậu nhận vị trí giảng dạy ở Đà Nẵng—bữa tối đón cậu để mình mời nhé!',
    noteVi: 'Lưu ý quan trọng: Thư Informal đạt C1 nhờ thành ngữ tự nhiên ("over the moon", "landed the post"), TUYỆT ĐỐI không dùng ngôn ngữ hành chính khô cứng.'
  },
  {
    id: 89,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Đưa lời khuyên gần gũi cho bạn bè / người thân (Informal Email)',
    b1: 'One thing you should remember before coming is...',
    b2: 'Something worth keeping in mind before you pack is...',
    c1: 'One quirk that catches almost every newcomer off guard is...',
    ipa: '/wʌn kwɜːk ðæt ˈkætʃɪz ˈnjuːkʌməz ɒf ɡɑːd/',
    exampleEn: 'One quirk that catches almost every newcomer off guard is how chilly northern winters feel indoors.',
    exampleVi: 'Một nét lạ thường khiến hầu hết người mới đến bất ngờ là cảm giác lạnh buốt trong nhà vào mùa đông miền Bắc.',
    noteVi: '"Catch someone off guard" (khiến ai đó bất ngờ không kịp trở tay) tự nhiên như người bản xứ.'
  },
  {
    id: 90,
    topic: 'Thư tín & Giao tiếp Công sở',
    meaningVi: 'Kết thư trang trọng & chủ động sẵn sàng trao đổi thêm',
    b1: 'Call me if you need more info. Thanks!',
    b2: 'Please feel free to contact me if you require any further details.',
    c1: 'Should you require any supplementary documentation, I remain entirely at your disposal.',
    ipa: '/ʃʊd ju rɪˈkwaɪə ˌsʌplɪˈmentri ˌdɒkjumenˈteɪʃn/',
    exampleEn: 'Should you require any supplementary documentation or wish to schedule a brief call, I remain entirely at your disposal.',
    exampleVi: 'Nếu quý vị cần thêm hồ sơ bổ sung hoặc muốn hẹn cuộc gọi ngắn, tôi luôn sẵn sàng hỗ trợ.',
    noteVi: 'Đảo ngữ câu điều kiện loại 1 ("Should you require...") giúp kết thư Formal cực kỳ chuyên nghiệp.'
  },

  // =========================================================================
  // Nhóm 10 (MỚI): Khoa học, Truyền thông & Chính sách Công — 10 Cụm (ID 91–100)
  // =========================================================================
  {
    id: 91,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Các thử nghiệm thực nghiệm có kiểm soát chứng minh rằng...',
    b1: 'studies show very clearly that...',
    b2: 'scientific research consistently demonstrates that...',
    c1: 'longitudinal empirical trials consistently corroborate that...',
    ipa: '/ˌlɒndʒɪˈtjuːdɪnl ɪmˈpɪrɪkl ˈtraɪəlz kəˈrɒbəreɪt/',
    exampleEn: 'Longitudinal empirical trials consistently corroborate that early childhood reading boosts lifelong vocabulary.',
    exampleVi: 'Các thử nghiệm thực nghiệm theo dõi dài hạn đều củng cố bằng chứng rằng đọc sách sớm tăng vốn từ suốt đời.',
    noteVi: '"Longitudinal" (theo dõi dọc theo thời gian) và "corroborate" (củng cố xác thực) chuẩn bài giảng Reading/Listening C1.'
  },
  {
    id: 92,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Phân bổ ngân sách công một cách minh bạch và công bằng',
    b1: 'spend government money fairly on useful things',
    b2: 'allocate public budgets fairly and transparently',
    c1: 'channel finite fiscal resources toward high-return public goods',
    ipa: '/ˈtʃænl ˈfaɪnaɪt ˈfɪskl rɪˈsɔːsɪz təˈwɔːd ˈpʌblɪk ɡʊdz/',
    exampleEn: 'Municipalities must channel finite fiscal resources toward high-return public goods like transit and clinics.',
    exampleVi: 'Chính quyền đô thị cần hướng nguồn ngân sách hữu hạn vào các hàng hóa công sinh lợi xã hội cao như giao thông và y tế.',
    noteVi: '"Finite fiscal resources" (nguồn lực tài khóa hữu hạn) là cụm C1 vàng cho đề Chi tiêu Chính phủ.'
  },
  {
    id: 93,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Lan truyền tin giả và làm phân cực dư luận trên mạng xã hội',
    b1: 'fake news spreads fast and makes people argue',
    b2: 'misinformation spreads rapidly and divides the public',
    c1: 'algorithmic sensationalism fuels viral misinformation and civic polarization',
    ipa: '/ˌælɡəˈrɪðmɪk senˈseɪʃənəlɪzəm ˈfjuːəlz ˈsɪvɪk ˌpəʊləraɪˈzeɪʃn/',
    exampleEn: 'Engagement-driven feeds reward algorithmic sensationalism, fueling viral misinformation and civic polarization.',
    exampleVi: 'Bảng tin chạy theo tương tác ưu ái sự giật gân, tiếp sức cho tin sai lệch lan truyền và phân cực xã hội.',
    noteVi: 'Tổ hợp từ cực sắc cho đề Mạng xã hội, Truyền thông và Báo chí.'
  },
  {
    id: 94,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Xây dựng khung pháp lý rõ ràng đi kèm cơ chế thực thi nghiêm minh',
    b1: 'make clear laws and check that people follow them',
    b2: 'establish clear regulations with strict enforcement',
    c1: 'enact coherent regulatory frameworks backed by accountable enforcement',
    ipa: '/ɪˈnækt kəʊˈhɪərənt ˈreɡjələtəri ˈfreɪmwɜːks/',
    exampleEn: 'Curtailing industrial pollution requires enacting coherent regulatory frameworks backed by accountable enforcement.',
    exampleVi: 'Kiềm chế ô nhiễm công nghiệp đòi hỏi ban hành khung pháp lý nhất quán đi kèm thực thi có trách nhiệm giải trình.',
    noteVi: 'Dùng chuẩn cho đoạn Giải pháp cấp Chính phủ trong mọi bài luận.'
  },
  {
    id: 95,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Nhầm lẫn giữa mối tương quan thống kê và quan hệ nhân quả',
    b1: 'think two things cause each other just because they happen together',
    b2: 'confuse statistical correlation with direct causation',
    c1: 'conflate mere statistical correlation with demonstrable causation',
    ipa: '/kənˈfleɪt ˌkɒrəˈleɪʃn wɪð dɪˈmɒnstrəbl kɔːˈzeɪʃn/',
    exampleEn: 'Sensational health headlines frequently conflate mere statistical correlation with demonstrable causation.',
    exampleVi: 'Các tít báo sức khỏe giật gân thường đánh đồng tương quan thống kê đơn thuần với quan hệ nhân quả được chứng minh.',
    noteVi: 'Động từ "conflate" (đánh đồng hai khái niệm khác nhau) cực hay gặp trong VSTEP Reading Passage 4.'
  },
  {
    id: 96,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Hợp tác công – tư nhằm huy động nguồn lực hạ tầng quy mô lớn',
    b1: 'government and private companies work together on big projects',
    b2: 'use public-private partnerships to fund infrastructure',
    c1: 'leverage transparent public-private partnerships to mobilize capital',
    ipa: '/ˈlevərɪdʒ ˈpʌblɪk ˈpraɪvət ˈpɑːtnəʃɪps tə ˈməʊbəlaɪz ˈkæpɪtl/',
    exampleEn: 'Emerging cities can leverage transparent public-private partnerships to modernize clean-water networks.',
    exampleVi: 'Các đô thị mới nổi có thể tận dụng hợp tác công – tư minh bạch để hiện đại hóa mạng lưới nước sạch.',
    noteVi: 'Giải pháp thực tiễn cao giúp bài viết chính sách công không bị sáo rỗng.'
  },
  {
    id: 97,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Đạt được sự đồng thuận xã hội thông qua tham vấn cộng đồng',
    b1: 'ask citizens before making big city decisions',
    b2: 'consult local residents to build public agreement',
    c1: 'forge durable civic consensus through participatory consultation',
    ipa: '/fɔːdʒ ˈdjʊərəbl ˈsɪvɪk kənˈsensəs/',
    exampleEn: 'Relocating flood embankments requires forging durable civic consensus through participatory consultation with farmers.',
    exampleVi: 'Dời tuyến đê phòng lũ đòi hỏi tạo dựng đồng thuận công dân bền vững thông qua tham vấn có sự tham gia của nông dân.',
    noteVi: '"Forge consensus" (rèn giũa sự đồng thuận) mang âm hưởng chính sách chuẩn xác.'
  },
  {
    id: 98,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Chuyển hóa nghiên cứu khoa học cơ bản thành ứng dụng thiết thực',
    b1: 'turn lab discoveries into useful daily products',
    b2: 'translate scientific findings into practical applications',
    c1: 'bridge fundamental inquiry and scalable real-world deployment',
    ipa: '/brɪdʒ ˌfʌndəˈmentl ɪnˈkwaɪəri ænd ˈskeɪləbl dɪˈplɔɪmənt/',
    exampleEn: 'University innovation grants bridge fundamental inquiry and scalable real-world deployment in diagnostics.',
    exampleVi: 'Quỹ đổi mới đại học nối liền nghiên cứu cơ bản với khả năng triển khai quy mô thực tế trong chẩn đoán y khoa.',
    noteVi: 'Tốt cho chủ đề Tài trợ Khoa học (Pure Research vs Applied Science).'
  },
  {
    id: 99,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Xói mòn niềm tin công chúng vào thể chế và báo chí chính thống',
    b1: 'make people stop trusting leaders and news',
    b2: 'weaken public trust in institutions and media',
    c1: 'erode institutional credibility and civic trust',
    ipa: '/ɪˈrəʊd ˌɪnstɪˈtjuːʃənl ˌkredəˈbɪləti ænd ˈsɪvɪk trʌst/',
    exampleEn: 'Opaque decision-making and unchecked clickbait rapidly erode institutional credibility and civic trust.',
    exampleVi: 'Quy trình ra quyết định thiếu minh bạch và tin câu view tràn lan nhanh chóng bào mòn uy tín thể chế và niềm tin công chúng.',
    noteVi: 'Cụm danh từ học thuật ngắn gọn, sức nặng cao cho kết bài C1.'
  },
  {
    id: 100,
    topic: 'Khoa học, Truyền thông & Chính sách Công',
    meaningVi: 'Chính sách dựa trên bằng chứng khoa học thay vì cảm tính ngắn hạn',
    b1: 'make rules based on real facts, not guesses',
    b2: 'design evidence-based public policies',
    c1: 'anchor governance in rigorous evidence-based policymaking rather than populism',
    ipa: '/ˈæŋkə ˈɡʌvənəns ɪn ˈrɪɡərəs ˈevɪdəns beɪst ˈpɒləsiˌmeɪkɪŋ/',
    exampleEn: 'Tackling climate and healthcare crises requires anchoring governance in rigorous evidence-based policymaking.',
    exampleVi: 'Giải quyết khủng hoảng khí hậu và y tế đòi hỏi neo giữ quản trị trên nền hoạch định chính sách dựa trên bằng chứng chặt chẽ.',
    noteVi: 'Cụm kết luận đắt giá khép lại trọn bộ 100 bậc thang từ vựng B2–C1!'
  }
];

if (Array.isArray(window.VSTEP_VOCAB)) {
  window.VSTEP_VOCAB = window.VSTEP_VOCAB.concat(window.VSTEP_VOCAB_EXT);
} else {
  window.VSTEP_VOCAB = window.VSTEP_VOCAB_EXT.slice();
}
