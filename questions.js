// Dữ liệu câu hỏi chương 1: n=số câu, p=nhóm, q=câu hỏi, o=4 đáp án A-D, a=vị trí đáp án đúng (0=A..3=D)
const QUESTIONS = [
 {
  "n": 1,
  "p": "Câu 1–50",
  "q": "Tuyên ngôn của Đảng Cộng sản được công bố vào năm nào?",
  "o": [
   "Năm 1848.",
   "Năm 1846.",
   "Năm 1847.",
   "Năm 1845."
  ],
  "a": 0
 },
 {
  "n": 2,
  "p": "Câu 1–50",
  "q": "Trong triết học Arixtốt, việc giải thích sự vật gắn với cặp khái niệm nào?",
  "o": [
   "Vật chất và hình thức.",
   "Nguyên tử và khoảng không.",
   "Cảm giác và tri giác.",
   "Ý niệm và bản sao."
  ],
  "a": 0
 },
 {
  "n": 3,
  "p": "Câu 1–50",
  "q": "Triết học Mác ra đời vào khoảng thời gian nào?",
  "o": [
   "Những năm 30 của thế kỷ XIX.",
   "Những năm 60 của thế kỷ XVIII.",
   "Những năm 40 của thế kỷ XIX.",
   "Những năm 20 của thế kỷ XX."
  ],
  "a": 2
 },
 {
  "n": 4,
  "p": "Câu 1–50",
  "q": "Khi thảo luận một vấn đề chuyên ngành, các thành viên đều chịu ảnh hưởng của một thế giới quan nhất định. Điều đó được lý giải như thế nào?",
  "o": [
   "Thế giới quan định hướng suy nghĩ và cách tiếp cận vấn đề.",
   "Thế giới quan thay thế kinh nghiệm và kiến thức khoa học cụ thể.",
   "Thế giới quan chỉ ảnh hưởng đến người đã học môn triết học.",
   "Thế giới quan cung cấp sẵn mọi kết quả nghiên cứu chuyên ngành."
  ],
  "a": 0
 },
 {
  "n": 5,
  "p": "Câu 1–50",
  "q": "Trong triết học Hy Lạp cổ đại, Talét coi bản nguyên của thế giới là gì?",
  "o": [
   "Lửa là bản nguyên của thế giới.",
   "Nước là bản nguyên của thế giới.",
   "Ý niệm là bản nguyên của thế giới.",
   "Số là bản nguyên của thế giới."
  ],
  "a": 1
 },
 {
  "n": 6,
  "p": "Câu 1–50",
  "q": "Học thuyết tế bào góp phần chứng minh nội dung nào?",
  "o": [
   "Sự đồng nhất về mọi đặc điểm của các sinh vật.",
   "Sự thống nhất về cấu tạo của cơ thể sống.",
   "Sự bất biến của các loài trong quá trình phát triển.",
   "Sự tách biệt về nguồn gốc của thực vật và động vật."
  ],
  "a": 1
 },
 {
  "n": 7,
  "p": "Câu 1–50",
  "q": "Trong triết học Pitago, yếu tố nào được đề cao khi giải thích cơ sở của thế giới?",
  "o": [
   "Cảm giác và sự tri giác.",
   "Ý niệm và sự hồi tưởng.",
   "Nguyên tử và khoảng không.",
   "Con số và quan hệ số."
  ],
  "a": 3
 },
 {
  "n": 8,
  "p": "Câu 1–50",
  "q": "Chủ nghĩa duy vật biện chứng do ai sáng lập?",
  "o": [
   "I. Cantơ và R. Đềcáctơ.",
   "G. Béccơli và D. Hium.",
   "G. Hêghen và L. Phoiơbắc.",
   "C Mác và Ph. Ăngghen."
  ],
  "a": 3
 },
 {
  "n": 9,
  "p": "Câu 1–50",
  "q": "Khái niệm thế giới quan chỉ hệ thống quan niệm của con người về điều gì?",
  "o": [
   "Thế giới và vị trí của con người trong thế giới.",
   "Đạo đức và các chuẩn mực ứng xử trong cộng đồng.",
   "Pháp luật và các quy tắc quản lý trong xã hội.",
   "Nghệ thuật và các tiêu chuẩn đánh giá cái đẹp."
  ],
  "a": 0
 },
 {
  "n": 10,
  "p": "Câu 1–50",
  "q": "Thế giới quan đúng đắn có ý nghĩa như thế nào đối với việc hình thành nhân sinh quan?",
  "o": [
   "Là điều kiện xóa bỏ các khác biệt giữa con người.",
   "Là tiền đề hình thành nhân sinh quan tích cực.",
   "Là yếu tố thay thế những mục tiêu sống cá nhân.",
   "Là căn cứ tách cá nhân khỏi các quan hệ xã hội."
  ],
  "a": 1
 },
 {
  "n": 11,
  "p": "Câu 1–50",
  "q": "Đặc trưng nhận thức luận của hoài nghi luận là gì?",
  "o": [
   "Coi mọi tín điều tôn giáo đều được chứng minh khoa học.",
   "Khẳng định mọi kết quả suy luận đều phản ánh đúng sự vật.",
   "Nâng sự hoài nghi thành nguyên tắc xem xét tri thức.",
   "Coi mọi tri thức kinh nghiệm đều là chân lý tuyệt đối."
  ],
  "a": 2
 },
 {
  "n": 12,
  "p": "Câu 1–50",
  "q": "Phép biện chứng duy vật được xác lập trên lập trường nào?",
  "o": [
   "Chủ nghĩa duy vật.",
   "Chủ nghĩa duy tâm.",
   "Thuyết đa nguyên.",
   "Thuyết nhị nguyên."
  ],
  "a": 0
 },
 {
  "n": 13,
  "p": "Câu 1–50",
  "q": "Định luật bảo toàn và chuyển hóa năng lượng có ý nghĩa nào đối với sự hình thành thế giới quan khoa học?",
  "o": [
   "Chứng minh cơ học là hình thức duy nhất của mọi vận động.",
   "Chứng minh các dạng vận động tồn tại cô lập với nhau.",
   "Chứng minh mọi dạng vận động chỉ bắt nguồn từ lực bên ngoài.",
   "Chứng minh sự liên hệ và chuyển hóa giữa các dạng vận động."
  ],
  "a": 3
 },
 {
  "n": 14,
  "p": "Câu 1–50",
  "q": "Khi nghiên cứu, một sinh viên chỉ thấy cây mà không thấy rừng, xem sự vật cô lập và tĩnh tại. Cách tư duy đó thuộc phương pháp nào?",
  "o": [
   "Phương pháp chiết trung.",
   "Phương pháp siêu hình.",
   "Phương pháp ngụy biện.",
   "Phương pháp biện chứng."
  ],
  "a": 1
 },
 {
  "n": 15,
  "p": "Câu 1–50",
  "q": "Luận điểm tồn tại là được tri giác gắn với triết gia nào?",
  "o": [
   "B. Xpinôda.",
   "Ph. Bêcơn.",
   "G. Béccơli.",
   "L. Phoiơbắc."
  ],
  "a": 2
 },
 {
  "n": 16,
  "p": "Câu 1–50",
  "q": "Đạo gia gắn với tư tưởng quản lý xã hội nào?",
  "o": [
   "Đề cao lễ nghi và đức trị.",
   "Áp dụng kiêm ái và hỗ lợi.",
   "Thuận tự nhiên và vô vi.",
   "Tăng hình phạt và pháp trị."
  ],
  "a": 2
 },
 {
  "n": 17,
  "p": "Câu 1–50",
  "q": "Phương pháp đỡ đẻ của Xôcrát chủ yếu được thực hiện như thế nào?",
  "o": [
   "Truyền đạt, yêu cầu người học chấp nhận ý kiến người dạy.",
   "Đối thoại, đặt câu hỏi để người học tự phát hiện vấn đề.",
   "Thuyết giảng, yêu cầu người học ghi nhớ kết luận có sẵn.",
   "Minh họa, yêu cầu người học mô tả lại hiện tượng đã thấy."
  ],
  "a": 1
 },
 {
  "n": 18,
  "p": "Câu 1–50",
  "q": "Mặc gia đề cao tư tưởng nào trong quan hệ giữa con người?",
  "o": [
   "Pháp trị và hình phạt.",
   "Đẳng cấp và huyết thống.",
   "Vô vi và tự nhiên.",
   "Kiêm ái và hỗ lợi."
  ],
  "a": 3
 },
 {
  "n": 19,
  "p": "Câu 1–50",
  "q": "Điểm đặc trưng của nhị nguyên luận trong việc giải thích thế giới là gì?",
  "o": [
   "Thừa nhận vật chất và tinh thần là hai bản nguyên độc lập.",
   "Thừa nhận vật chất là bản nguyên duy nhất của toàn thế giới.",
   "Thừa nhận tinh thần là bản nguyên duy nhất của toàn thế giới.",
   "Thừa nhận cảm giác cá nhân là nguồn gốc của mọi sự vật."
  ],
  "a": 0
 },
 {
  "n": 20,
  "p": "Câu 1–50",
  "q": "Xét trong đời sống tinh thần của xã hội, triết học được xác định là gì?",
  "o": [
   "Một hình thái ý thức xã hội.",
   "Một hình thức tổ chức sản xuất.",
   "Một thiết chế quyền lực nhà nước.",
   "Một quan hệ sở hữu kinh tế."
  ],
  "a": 0
 },
 {
  "n": 21,
  "p": "Câu 1–50",
  "q": "Việc xem nhẹ phương pháp luận triết học dễ dẫn đến hạn chế nào trong nhận thức và thực tiễn?",
  "o": [
   "Mò mẫm, thiếu định hướng và thiếu chủ động.",
   "Bất khả tri, phủ nhận khả năng nhận thức thế giới.",
   "Giáo điều, tuyệt đối hóa các nguyên lý triết học.",
   "Duy tâm, coi ý thức sản sinh giới tự nhiên."
  ],
  "a": 0
 },
 {
  "n": 22,
  "p": "Câu 1–50",
  "q": "Một chính sách được xây dựng bằng cách áp dụng máy móc nguyên lý chung, không tính đến hoàn cảnh địa phương. Người xây dựng chính sách mắc sai lầm nào?",
  "o": [
   "Vận dụng giáo điều, bỏ qua điều kiện lịch sử cụ thể.",
   "Phủ nhận lý luận, tuyệt đối hóa những kinh nghiệm riêng lẻ.",
   "Sử dụng ngụy biện, thay đổi căn cứ để bảo vệ kết luận.",
   "Sử dụng chiết trung, kết hợp quan điểm khác nhau vô nguyên tắc."
  ],
  "a": 0
 },
 {
  "n": 23,
  "p": "Câu 1–50",
  "q": "Trong triết học Samkhya, Prakriti và Purusha lần lượt chỉ những thực thể nào?",
  "o": [
   "Nguyên lý chính trị và nguyên lý đạo đức.",
   "Nguyên lý đạo đức và nguyên lý chính trị.",
   "Bản nguyên tinh thần và bản nguyên vật chất.",
   "Bản nguyên vật chất và bản nguyên tinh thần."
  ],
  "a": 3
 },
 {
  "n": 24,
  "p": "Câu 1–50",
  "q": "Một sinh viên cho rằng triết học cung cấp sẵn cách giải mọi bài toán chuyên ngành. Cần điều chỉnh nhận định đó như thế nào?",
  "o": [
   "Đồng nhất vai trò định hướng với việc cung cấp kết quả sẵn.",
   "Phân biệt triết học và khoa học bằng cách tách rời hoàn toàn.",
   "Đồng nhất các nguyên lý chung với mọi công thức chuyên ngành.",
   "Phân biệt định hướng chung với phương pháp nghiên cứu chuyên ngành."
  ],
  "a": 3
 },
 {
  "n": 25,
  "p": "Câu 1–50",
  "q": "Một căn cứ quan trọng để phân chia các trường phái triết học Ấn Độ thành chính thống và không chính thống là gì?",
  "o": [
   "Thái độ thừa nhận hay phủ nhận uy quyền của kinh Vêđa.",
   "Thừa nhận hay phủ nhận vai trò của tư duy trừu tượng.",
   "Lựa chọn nghiên cứu giới tự nhiên hay nghiên cứu xã hội.",
   "Lựa chọn nghiên cứu bản thể luận hay nghiên cứu nhận thức luận."
  ],
  "a": 0
 },
 {
  "n": 26,
  "p": "Câu 1–50",
  "q": "Nhận định nào KHÔNG ĐÚNG về triết học Mác với tư cách một hệ thống lý luận mở?",
  "o": [
   "Các kết luận phải được giữ nguyên trong mọi điều kiện lịch sử.",
   "Lý luận tiếp thu những thành tựu mới của các ngành khoa học.",
   "Lý luận được phát triển để đáp ứng những yêu cầu của thời đại.",
   "Lý luận được bổ sung qua tổng kết những kinh nghiệm thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 27,
  "p": "Câu 1–50",
  "q": "Quan điểm coi ý niệm độc lập với con người là nguồn gốc của thế giới thuộc trường phái nào?",
  "o": [
   "Chủ nghĩa duy tâm khách quan.",
   "Chủ nghĩa duy vật siêu hình.",
   "Chủ nghĩa duy vật biện chứng.",
   "Chủ nghĩa duy tâm chủ quan."
  ],
  "a": 0
 },
 {
  "n": 28,
  "p": "Câu 1–50",
  "q": "Thế giới quan nào yêu cầu xem xét thế giới trên cơ sở mối liên hệ phổ biến và sự phát triển?",
  "o": [
   "Thế giới quan duy vật siêu hình.",
   "Thế giới quan thần thoại cổ đại.",
   "Thế giới quan duy vật biện chứng.",
   "Thế giới quan duy tâm chủ quan."
  ],
  "a": 2
 },
 {
  "n": 29,
  "p": "Câu 1–50",
  "q": "Chọn nhận định đúng về lập trường của chủ nghĩa duy vật.",
  "o": [
   "Vật chất là phức hợp cảm giác cá nhân.",
   "Ý thức có trước và quyết định vật chất.",
   "Vật chất do ý niệm tuyệt đối sinh ra.",
   "Vật chất có trước và quyết định ý thức."
  ],
  "a": 3
 },
 {
  "n": 30,
  "p": "Câu 1–50",
  "q": "Trường phái nào thuộc hệ thống không chính thống của triết học Ấn Độ?",
  "o": [
   "Trường phái Vêđanta.",
   "Trường phái Nyaya.",
   "Trường phái Yoga.",
   "Trường phái Lôkayata."
  ],
  "a": 3
 },
 {
  "n": 31,
  "p": "Câu 1–50",
  "q": "Những chuẩn mực nào thuộc hệ thống đạo đức Nho giáo?",
  "o": [
   "Khổ, tập, diệt, đạo, định.",
   "Pháp, thuật, thế, đạo, khí.",
   "Sắc, thanh, hương, vị, xúc.",
   "Nhân, nghĩa, lễ, trí, tín."
  ],
  "a": 3
 },
 {
  "n": 32,
  "p": "Câu 1–50",
  "q": "Ph. Bêcơn đề cao cách thức nào trong việc xây dựng tri thức khoa học?",
  "o": [
   "Thực nghiệm kết hợp với phương pháp quy nạp.",
   "Hồi tưởng ý niệm có trước trong linh hồn con người.",
   "Suy luận thuần túy dựa trên các ý niệm bẩm sinh.",
   "Tiếp nhận tín điều theo uy quyền của giáo hội."
  ],
  "a": 0
 },
 {
  "n": 33,
  "p": "Câu 1–50",
  "q": "Bài học phương pháp luận nào được rút ra khi nghiên cứu sự sụp đổ mô hình Xô viết?",
  "o": [
   "Phân biệt giá trị lý luận với sai lầm trong quá trình vận dụng.",
   "Đánh giá giá trị lý luận tách khỏi những điều kiện thực hiện.",
   "Đồng nhất giá trị lý luận với kết quả của một mô hình cụ thể.",
   "Đánh giá giá trị lý luận chỉ bằng những mục tiêu đã đề ra."
  ],
  "a": 0
 },
 {
  "n": 34,
  "p": "Câu 1–50",
  "q": "Nội dung nổi bật của Bút ký triết học của V.I. Lênin là gì?",
  "o": [
   "Nghiên cứu và phát triển phép biện chứng duy vật.",
   "Bảo vệ và phát triển chủ nghĩa kinh nghiệm phê phán.",
   "Khôi phục và bảo vệ chủ nghĩa duy vật siêu hình.",
   "Tiếp nhận và giữ nguyên phép biện chứng duy tâm."
  ],
  "a": 0
 },
 {
  "n": 35,
  "p": "Câu 1–50",
  "q": "Hệ thống triết học Platôn thuộc trường phái nào?",
  "o": [
   "Chủ nghĩa duy vật chất phác.",
   "Chủ nghĩa duy tâm khách quan.",
   "Chủ nghĩa duy tâm chủ quan.",
   "Chủ nghĩa duy vật siêu hình."
  ],
  "a": 1
 },
 {
  "n": 36,
  "p": "Câu 1–50",
  "q": "Trường phái nào thuộc hệ thống chính thống của triết học Ấn Độ?",
  "o": [
   "Trường phái Phật giáo.",
   "Trường phái Jaina.",
   "Trường phái Vêđanta.",
   "Trường phái Lôkayata."
  ],
  "a": 2
 },
 {
  "n": 37,
  "p": "Câu 1–50",
  "q": "Nhận định nào phản ánh đúng đóng góp và hạn chế của triết học Phoiơbắc?",
  "o": [
   "Đề cao duy tâm và xây dựng hoàn chỉnh phép biện chứng duy tâm.",
   "Đề cao duy tâm nhưng xây dựng được quan niệm duy vật về lịch sử.",
   "Đề cao duy vật và xây dựng hoàn chỉnh phép biện chứng duy vật.",
   "Đề cao duy vật nhưng còn siêu hình và duy tâm về lịch sử."
  ],
  "a": 3
 },
 {
  "n": 38,
  "p": "Câu 1–50",
  "q": "Phương pháp tư duy nào xem xét đối tượng trong mối liên hệ, vận động và mâu thuẫn nội tại?",
  "o": [
   "Phương pháp chiết trung.",
   "Phương pháp ngụy biện.",
   "Phương pháp biện chứng.",
   "Phương pháp siêu hình."
  ],
  "a": 2
 },
 {
  "n": 39,
  "p": "Câu 1–50",
  "q": "Trước những phát hiện vật lý cuối thế kỷ XIX và đầu thế kỷ XX, yêu cầu nào phù hợp với lập trường duy vật biện chứng?",
  "o": [
   "Đồng nhất vật chất với nguyên tử bất biến của mô hình vật lý cũ.",
   "Giải thích phát hiện mới và phát triển quan niệm khoa học về vật chất.",
   "Dùng giới hạn của mô hình cũ để phủ nhận mọi phát hiện mới.",
   "Xem phát hiện mới là bằng chứng vật chất đã hoàn toàn tiêu tan."
  ],
  "a": 1
 },
 {
  "n": 40,
  "p": "Câu 1–50",
  "q": "Theo Lão Tử, nguồn gốc của vạn vật được gọi là gì?",
  "o": [
   "Lễ là nguồn gốc của vạn vật.",
   "Nhân là nguồn gốc của vạn vật.",
   "Đạo là nguồn gốc của vạn vật.",
   "Pháp là nguồn gốc của vạn vật."
  ],
  "a": 2
 },
 {
  "n": 41,
  "p": "Câu 1–50",
  "q": "Một sinh viên cho rằng thế giới vật chất do tinh thần sinh ra. Quan điểm đó thuộc trường phái nào?",
  "o": [
   "Thuyết nhị nguyên.",
   "Thuyết đa nguyên.",
   "Chủ nghĩa duy vật.",
   "Chủ nghĩa duy tâm."
  ],
  "a": 3
 },
 {
  "n": 42,
  "p": "Câu 1–50",
  "q": "Vai trò định hướng của thế giới quan được thể hiện như thế nào?",
  "o": [
   "Chi phối cách nhận thức, thái độ và hoạt động của con người.",
   "Cung cấp trực tiếp mọi công thức của các ngành khoa học.",
   "Thay thế việc lựa chọn các phương pháp nghiên cứu chuyên ngành.",
   "Quy định mọi người phải có những mục tiêu sống giống nhau."
  ],
  "a": 0
 },
 {
  "n": 43,
  "p": "Câu 1–50",
  "q": "Nguồn tư tưởng quan trọng của triết học Ấn Độ cổ đại là gì?",
  "o": [
   "Kinh Dịch và hệ thống sách Nho gia.",
   "Kinh Vêđa và hệ thống các Upanishad.",
   "Thần thoại và sử thi của Hy Lạp.",
   "Kinh Thánh và hệ thống sách kinh viện."
  ],
  "a": 1
 },
 {
  "n": 44,
  "p": "Câu 1–50",
  "q": "Nguồn gốc lý luận trực tiếp của triết học Mác là gì?",
  "o": [
   "Các học thuyết triết học cổ điển Đức.",
   "Chủ nghĩa duy vật cổ đại Hy Lạp.",
   "Kinh tế chính trị cổ điển Anh.",
   "Chủ nghĩa xã hội không tưởng Pháp."
  ],
  "a": 0
 },
 {
  "n": 45,
  "p": "Câu 1–50",
  "q": "Triết học nghiên cứu thế giới và con người ở cấp độ nào?",
  "o": [
   "Những hiện tượng riêng lẻ của một ngành sản xuất.",
   "Những quy trình kỹ thuật của một loại máy móc.",
   "Những thông số cụ thể của một phản ứng hóa học.",
   "Những vấn đề chung nhất của thế giới và con người."
  ],
  "a": 3
 },
 {
  "n": 46,
  "p": "Câu 1–50",
  "q": "Ba phát minh nào là tiền đề khoa học tự nhiên của sự ra đời triết học Mác?",
  "o": [
   "Định luật bảo toàn và chuyển hóa năng lượng, thuyết tương đối, cơ học lượng tử.",
   "Định luật bảo toàn và chuyển hóa năng lượng, học thuyết tế bào, thuyết tiến hóa.",
   "Định luật bảo toàn và chuyển hóa năng lượng, cơ học lượng tử, thuyết tiến hóa.",
   "Định luật bảo toàn và chuyển hóa năng lượng, học thuyết tế bào, thuyết tương đối."
  ],
  "a": 1
 },
 {
  "n": 47,
  "p": "Câu 1–50",
  "q": "Bước chuyển cách mạng do C. Mác và Ph. Ăngghen thực hiện trong quan hệ giữa duy vật và biện chứng là gì?",
  "o": [
   "Giữ nguyên sự tách rời chủ nghĩa duy vật và phép biện chứng.",
   "Đặt phép biện chứng trên nền tảng của chủ nghĩa duy tâm.",
   "Thống nhất hữu cơ chủ nghĩa duy vật và phép biện chứng.",
   "Đồng nhất chủ nghĩa duy vật với phương pháp tư duy siêu hình."
  ],
  "a": 2
 },
 {
  "n": 48,
  "p": "Câu 1–50",
  "q": "Để vận dụng triết học Mác – Lênin có hiệu quả, người học cần kết hợp những yếu tố nào?",
  "o": [
   "Kiến thức chuyên ngành, câu trích thuộc lòng và niềm tin tùy tiện.",
   "Kinh nghiệm cá nhân, suy đoán chủ quan và niềm tin tùy tiện.",
   "Tri thức triết học, kiến thức chuyên ngành và kinh nghiệm thực tiễn.",
   "Tri thức triết học, câu trích thuộc lòng và suy đoán chủ quan."
  ],
  "a": 2
 },
 {
  "n": 49,
  "p": "Câu 1–50",
  "q": "Quan niệm coi triết học là khoa học của các khoa học có hạn chế nào?",
  "o": [
   "Xem triết học là hình thái thuộc ý thức xã hội.",
   "Xem triết học là hệ thống bao trùm mọi khoa học.",
   "Xem triết học là cơ sở phương pháp luận chung nhất.",
   "Xem triết học là hạt nhân lý luận của thế giới quan."
  ],
  "a": 1
 },
 {
  "n": 50,
  "p": "Câu 1–50",
  "q": "Luận điểm của C. Mác trong Luận cương về Phoiơbắc nhấn mạnh nhiệm vụ nào của triết học?",
  "o": [
   "Chỉ giải thích thế giới thông qua suy luận thuần túy.",
   "Thay thế hoạt động thực tiễn bằng phê phán lý luận.",
   "Chỉ mô tả thế giới bằng quan sát thụ động.",
   "Cải tạo thế giới thông qua hoạt động thực tiễn."
  ],
  "a": 3
 },
 {
  "n": 51,
  "p": "Câu 51–100",
  "q": "Mối quan hệ giữa lý luận và thực tiễn trong triết học Mác được thể hiện như thế nào?",
  "o": [
   "Lý luận thống nhất hữu cơ với hoạt động thực tiễn cải tạo thế giới.",
   "Lý luận có thể thay thế các hoạt động thực tiễn của con người.",
   "Lý luận phát triển độc lập với những yêu cầu của hoạt động thực tiễn.",
   "Lý luận chỉ giải thích thế giới và không cần hoạt động thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 52,
  "p": "Câu 51–100",
  "q": "Quan niệm không ai tắm hai lần trên cùng một dòng sông của Hêraclít thể hiện tư tưởng nào?",
  "o": [
   "Thế giới luôn vận động và biến đổi.",
   "Thế giới chỉ là cảm giác cá nhân.",
   "Thế giới luôn cô lập và bất biến.",
   "Thế giới chỉ là những ý niệm bất biến."
  ],
  "a": 0
 },
 {
  "n": 53,
  "p": "Câu 51–100",
  "q": "V.I. Lênin bảo vệ và phát triển triết học Mác trong điều kiện lịch sử nào?",
  "o": [
   "Chủ nghĩa tư bản bắt đầu hình thành trong lòng xã hội phong kiến.",
   "Chủ nghĩa tư bản chuyển sang giai đoạn đế quốc chủ nghĩa.",
   "Giai cấp tư sản bắt đầu đấu tranh chống trật tự phong kiến.",
   "Giai cấp công nhân bắt đầu xuất hiện trong các công trường thủ công."
  ],
  "a": 1
 },
 {
  "n": 54,
  "p": "Câu 51–100",
  "q": "Nhân sinh quan thể hiện quan niệm của con người về vấn đề nào?",
  "o": [
   "Quy tắc suy luận và hình thức của tư duy lôgíc.",
   "Khả năng nhận thức và con đường đạt tới chân lý.",
   "Ý nghĩa cuộc sống và mục đích sống của con người.",
   "Nguồn gốc vũ trụ và cấu tạo của giới tự nhiên."
  ],
  "a": 2
 },
 {
  "n": 55,
  "p": "Câu 51–100",
  "q": "Một sinh viên cho rằng kết quả học tập do số phận định sẵn nên không cần cố gắng. Cách ứng xử nào phù hợp với thế giới quan duy vật biện chứng?",
  "o": [
   "Dựa vào may rủi cá nhân thay cho việc tổ chức hoạt động học.",
   "Phân tích điều kiện thực tế và chủ động cải thiện việc học.",
   "Dùng sự tự tin cá nhân thay cho việc phân tích nguyên nhân.",
   "Đặt kết quả mong muốn thay cho việc xác định khả năng thực tế."
  ],
  "a": 1
 },
 {
  "n": 56,
  "p": "Câu 51–100",
  "q": "Điều kiện chính trị xã hội nào trực tiếp thúc đẩy sự ra đời của triết học Mác?",
  "o": [
   "Giai cấp chủ nô thiết lập quyền lực trong xã hội cổ đại.",
   "Giai cấp tư sản bắt đầu đấu tranh chống chế độ phong kiến.",
   "Giai cấp vô sản trở thành lực lượng chính trị độc lập.",
   "Giai cấp nông dân bắt đầu đấu tranh chống chế độ địa chủ."
  ],
  "a": 2
 },
 {
  "n": 57,
  "p": "Câu 51–100",
  "q": "Điểm khác biệt chủ yếu giữa đối tượng của triết học Mác – Lênin và các khoa học cụ thể là gì?",
  "o": [
   "Triết học nghiên cứu các quy luật riêng của từng lĩnh vực tự nhiên, xã hội.",
   "Triết học nghiên cứu các hiện tượng đơn lẻ thay cho mọi ngành khoa học cụ thể.",
   "Triết học nghiên cứu các thao tác kỹ thuật của từng ngành khoa học chuyên biệt.",
   "Triết học nghiên cứu các quy luật chung nhất của tự nhiên, xã hội, tư duy."
  ],
  "a": 3
 },
 {
  "n": 58,
  "p": "Câu 51–100",
  "q": "Sự phát triển các trường phái triết học Trung Quốc thời Xuân Thu và Chiến Quốc gắn với bối cảnh nào?",
  "o": [
   "Trật tự xã hội ổn định, các trường phái có quan điểm giống nhau.",
   "Trật tự xã hội biến động, đặt ra yêu cầu tìm đường trị nước.",
   "Chế độ tư bản hình thành, đặt ra yêu cầu phát triển công nghiệp.",
   "Kinh tế công nghiệp phát triển, đặt ra yêu cầu cách mạng vô sản."
  ],
  "a": 1
 },
 {
  "n": 59,
  "p": "Câu 51–100",
  "q": "Sự xuất hiện của triết học đánh dấu sự hình thành loại hình tư duy nào?",
  "o": [
   "Tư duy huyền thoại trong lịch sử nhận thức.",
   "Tư duy lý luận trong lịch sử nhận thức.",
   "Tư duy tôn giáo trong lịch sử nhận thức.",
   "Tư duy tín ngưỡng trong lịch sử nhận thức."
  ],
  "a": 1
 },
 {
  "n": 60,
  "p": "Câu 51–100",
  "q": "Chọn nhận định đúng về lập trường của thuyết bất khả tri.",
  "o": [
   "Con người có thể nhận thức bản chất của thế giới.",
   "Mọi kết quả nhận thức đều là những chân lý tuyệt đối.",
   "Mọi kết quả nhận thức đều phản ánh đầy đủ sự vật.",
   "Con người không thể nhận thức bản chất của thế giới."
  ],
  "a": 3
 },
 {
  "n": 61,
  "p": "Câu 51–100",
  "q": "Quan hệ giữa thế giới quan và phương pháp luận trong triết học Mác – Lênin được xác định như thế nào?",
  "o": [
   "Đồng nhất hoàn toàn và không có sự khác biệt.",
   "Thống nhất hữu cơ nhưng không đồng nhất với nhau.",
   "Tách biệt hoàn toàn và không tác động đến nhau.",
   "Đối lập tuyệt đối và không thể kết hợp nhau."
  ],
  "a": 1
 },
 {
  "n": 62,
  "p": "Câu 51–100",
  "q": "Sự phát triển của đại công nghiệp tư bản chủ nghĩa làm bộc lộ mâu thuẫn giai cấp nào?",
  "o": [
   "Mâu thuẫn giữa giai cấp tư sản và giai cấp vô sản.",
   "Mâu thuẫn giữa giai cấp quý tộc và tầng lớp tăng lữ.",
   "Mâu thuẫn giữa giai cấp địa chủ và giai cấp nông dân.",
   "Mâu thuẫn giữa giai cấp chủ nô và giai cấp nô lệ."
  ],
  "a": 0
 },
 {
  "n": 63,
  "p": "Câu 51–100",
  "q": "Một cán bộ cho rằng học thuộc nguyên lý triết học là đủ giải quyết mọi vấn đề, không cần khảo sát thực tế. Sai lầm chủ yếu của người này là gì?",
  "o": [
   "Tuyệt đối hóa triết học, vận dụng lý luận một cách giáo điều.",
   "Phủ nhận nhận thức, không tin con người có thể hiểu thế giới.",
   "Xem nhẹ triết học, chỉ dựa vào những kinh nghiệm cá nhân.",
   "Phủ nhận lý luận, chỉ coi trọng các kết quả quan sát trực tiếp."
  ],
  "a": 0
 },
 {
  "n": 64,
  "p": "Câu 51–100",
  "q": "Một sinh viên khẳng định thế giới vật chất tồn tại độc lập và quyết định ý thức. Quan điểm đó thuộc trường phái nào?",
  "o": [
   "Thuyết đa nguyên.",
   "Thuyết nhị nguyên.",
   "Chủ nghĩa duy vật.",
   "Chủ nghĩa duy tâm."
  ],
  "a": 2
 },
 {
  "n": 65,
  "p": "Câu 51–100",
  "q": "Pháp gia chủ yếu đề cao yếu tố nào trong việc trị nước?",
  "o": [
   "Tự nhiên và việc thực hành vô vi.",
   "Pháp luật và sự thực thi nghiêm minh.",
   "Lễ nghi và việc giáo hóa bằng đức.",
   "Tình thương và việc thực hành kiêm ái."
  ],
  "a": 1
 },
 {
  "n": 66,
  "p": "Câu 51–100",
  "q": "Một sinh viên cho rằng triết học Mác chỉ là sự ghép nối biện chứng Hêghen với duy vật Phoiơbắc. Nhận định đó bỏ qua nội dung nào?",
  "o": [
   "Sự tiếp nhận nguyên vẹn hai hệ thống triết học trước đó.",
   "Sự giữ nguyên giới hạn của chủ nghĩa duy vật trước đó.",
   "Sự từ bỏ những thành tựu của các khoa học đương thời.",
   "Sự cải tạo sáng tạo, tạo ra bước chuyển cách mạng."
  ],
  "a": 3
 },
 {
  "n": 67,
  "p": "Câu 51–100",
  "q": "Phương pháp luận của triết học Mác – Lênin có phạm vi như thế nào?",
  "o": [
   "Phương pháp luận chung nhất cho nhận thức và thực tiễn.",
   "Phương pháp luận riêng cho một lĩnh vực khoa học cụ thể.",
   "Phương pháp luận chỉ dành cho các khoa học tự nhiên.",
   "Phương pháp luận chỉ dành cho các khoa học xã hội."
  ],
  "a": 0
 },
 {
  "n": 68,
  "p": "Câu 51–100",
  "q": "Tri thức trở thành niềm tin trong thế giới quan khi nào?",
  "o": [
   "Được chủ thể tiếp nhận như một giả thuyết chưa kiểm chứng.",
   "Được chủ thể ghi nhớ nhưng chưa xác định thái độ.",
   "Được chủ thể lưu giữ như thông tin chưa cần đánh giá.",
   "Được kiểm nghiệm, xác tín và trở thành định hướng hoạt động."
  ],
  "a": 3
 },
 {
  "n": 69,
  "p": "Câu 51–100",
  "q": "Trong quan hệ bổ sung với Vaisesika, trường phái Nyaya chủ yếu phát triển lĩnh vực nào?",
  "o": [
   "Bản thể luận và vũ trụ luận.",
   "Nghi lễ học và thần học.",
   "Luân lý học và chính trị học.",
   "Nhận thức luận và lôgíc học."
  ],
  "a": 3
 },
 {
  "n": 70,
  "p": "Câu 51–100",
  "q": "Thuật ngữ philosophia trong truyền thống Hy Lạp có nghĩa là gì?",
  "o": [
   "Tôn thờ các thần linh.",
   "Ghi chép các phong tục.",
   "Mô tả các cảm giác.",
   "Yêu mến sự thông thái."
  ],
  "a": 3
 },
 {
  "n": 71,
  "p": "Câu 51–100",
  "q": "Vị trí của triết học trong thế giới quan được xác định như thế nào?",
  "o": [
   "Là toàn bộ nội dung của mọi thế giới quan.",
   "Là yếu tố độc lập với mọi thế giới quan.",
   "Là hạt nhân lý luận của thế giới quan.",
   "Là bộ phận chỉ thuộc thế giới quan tôn giáo."
  ],
  "a": 2
 },
 {
  "n": 72,
  "p": "Câu 51–100",
  "q": "Luận điểm tôi tư duy nên tôi tồn tại gắn với triết gia nào?",
  "o": [
   "R. Đềcáctơ.",
   "L. Phoiơbắc.",
   "G. Béccơli.",
   "Ph. Bêcơn."
  ],
  "a": 0
 },
 {
  "n": 73,
  "p": "Câu 51–100",
  "q": "Điểm xuất phát của quan niệm duy vật về lịch sử trong Hệ tư tưởng Đức là gì?",
  "o": [
   "Con người trừu tượng và bản tính cố định bẩm sinh.",
   "Ý niệm tuyệt đối và quá trình phát triển tự thân.",
   "Tinh thần dân tộc và ý chí của các cá nhân.",
   "Con người hiện thực và hoạt động sản xuất vật chất."
  ],
  "a": 3
 },
 {
  "n": 74,
  "p": "Câu 51–100",
  "q": "Nho gia chủ yếu đề cao phương thức quản lý xã hội nào?",
  "o": [
   "Kiêm ái và hỗ lợi.",
   "Đức trị và lễ trị.",
   "Vô vi và tự nhiên.",
   "Pháp trị và hình phạt."
  ],
  "a": 1
 },
 {
  "n": 75,
  "p": "Câu 51–100",
  "q": "Giai đoạn 1917–1924 trong hoạt động của V.I. Lênin gắn với nhiệm vụ lý luận chủ yếu nào?",
  "o": [
   "Cải tạo hệ thống triết học cổ điển Đức trước Mác.",
   "Tổng kết cách mạng và xây dựng xã hội mới.",
   "Hình thành các tiền đề cho sự ra đời triết học Mác.",
   "Xây dựng quan niệm duy vật lịch sử lần đầu tiên."
  ],
  "a": 1
 },
 {
  "n": 76,
  "p": "Câu 51–100",
  "q": "Hai đại biểu tiêu biểu của thuyết bất khả tri được giáo trình nêu là ai?",
  "o": [
   "D. Hium và I. Cantơ.",
   "C. Mác và Ph. Ăngghen.",
   "L. Phoiơbắc và Ph. Bêcơn.",
   "Hêraclít và Đêmôcrít."
  ],
  "a": 0
 },
 {
  "n": 77,
  "p": "Câu 51–100",
  "q": "Điều kiện kinh tế cơ bản nào dẫn đến sự ra đời của triết học Mác?",
  "o": [
   "Sự củng cố của phương thức sản xuất phong kiến châu Âu.",
   "Sự phát triển của phương thức sản xuất tư bản chủ nghĩa.",
   "Sự hoàn thiện của phương thức sản xuất xã hội chủ nghĩa.",
   "Sự hình thành của phương thức sản xuất chiếm hữu nô lệ."
  ],
  "a": 1
 },
 {
  "n": 78,
  "p": "Câu 51–100",
  "q": "Theo Platôn, ý niệm có đặc điểm nào?",
  "o": [
   "Được tạo ra trực tiếp bởi các nguyên tử vật chất.",
   "Đồng nhất hoàn toàn với từng đồ vật cụ thể.",
   "Tồn tại khách quan và là cơ sở của sự vật.",
   "Chỉ tồn tại thoáng qua trong cảm giác mỗi người."
  ],
  "a": 2
 },
 {
  "n": 79,
  "p": "Câu 51–100",
  "q": "Chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan lần lượt coi yếu tố nào là cái có trước?",
  "o": [
   "Ý thức cá nhân và tinh thần độc lập với con người.",
   "Vật chất hữu cơ và vật chất vô cơ trong tự nhiên.",
   "Nhận thức cảm tính và nhận thức lý tính của con người.",
   "Tinh thần độc lập và ý thức riêng của từng cá nhân."
  ],
  "a": 0
 },
 {
  "n": 80,
  "p": "Câu 51–100",
  "q": "Nguồn gốc nhận thức của chủ nghĩa duy tâm gắn với khuynh hướng nào?",
  "o": [
   "Phân tích đối tượng nhận thức trong những quan hệ cụ thể.",
   "Khái quát các thuộc tính chung của đối tượng nhận thức.",
   "Kiểm nghiệm kết quả nhận thức bằng hoạt động thực tiễn.",
   "Tuyệt đối hóa một mặt của quá trình nhận thức."
  ],
  "a": 3
 },
 {
  "n": 81,
  "p": "Câu 51–100",
  "q": "Thế giới quan duy vật biện chứng bao gồm những yếu tố nào?",
  "o": [
   "Tri thức khoa học, niềm tin khoa học, lý tưởng cách mạng.",
   "Tri thức khoa học, niềm tin tôn giáo, lý tưởng cách mạng.",
   "Tri thức kinh nghiệm, niềm tin tôn giáo, lý tưởng siêu nhiên.",
   "Tri thức thần thoại, niềm tin khoa học, lý tưởng siêu nhiên."
  ],
  "a": 0
 },
 {
  "n": 82,
  "p": "Câu 51–100",
  "q": "Trong giai đoạn 1841–1844, C. Mác và Ph. Ăngghen thực hiện sự chuyển biến tư tưởng nào?",
  "o": [
   "Từ duy vật sang duy tâm, từ cộng sản sang dân chủ cách mạng.",
   "Từ duy tâm sang duy vật, từ dân chủ cách mạng sang cộng sản.",
   "Từ duy tâm sang duy vật, từ cộng sản sang dân chủ cách mạng.",
   "Từ duy vật sang duy tâm, từ dân chủ cách mạng sang cộng sản."
  ],
  "a": 1
 },
 {
  "n": 83,
  "p": "Câu 51–100",
  "q": "Nhân tố chủ quan nào góp phần quyết định sự hình thành triết học Mác?",
  "o": [
   "Phong trào công nhân và sự phát triển các mâu thuẫn giai cấp.",
   "Triết học cổ điển Đức và kinh tế chính trị cổ điển Anh.",
   "Thành tựu khoa học và sự phát triển đại công nghiệp tư bản.",
   "Tài năng, lập trường và hoạt động thực tiễn của Mác, Ăngghen."
  ],
  "a": 3
 },
 {
  "n": 84,
  "p": "Câu 51–100",
  "q": "Khi giải thích quan hệ giữa vật chất và tinh thần, Đềcáctơ thể hiện lập trường nào?",
  "o": [
   "Lập trường nhị nguyên luận.",
   "Lập trường duy tâm chủ quan.",
   "Lập trường nhất nguyên duy vật.",
   "Lập trường duy tâm khách quan."
  ],
  "a": 0
 },
 {
  "n": 85,
  "p": "Câu 51–100",
  "q": "Trong tư tưởng Tuân Tử, bản tính con người được quan niệm như thế nào?",
  "o": [
   "Bản tính con người vốn thiện.",
   "Bản tính con người không thiện không ác.",
   "Bản tính con người thiện ác pha trộn.",
   "Bản tính con người vốn ác."
  ],
  "a": 3
 },
 {
  "n": 86,
  "p": "Câu 51–100",
  "q": "Khi xuất hiện vấn đề thực tiễn mới, cách tiếp cận nào phù hợp với tính mở của triết học Mác – Lênin?",
  "o": [
   "Tách lý luận khỏi thực tiễn để bảo đảm tính ổn định.",
   "Tổng kết thực tiễn để bổ sung và phát triển lý luận.",
   "Áp dụng nguyên vẹn kết luận cũ cho mọi tình huống mới.",
   "Dùng nội dung đã học thay thế việc khảo sát thực tiễn."
  ],
  "a": 1
 },
 {
  "n": 87,
  "p": "Câu 51–100",
  "q": "Phong trào nào là biểu hiện tiêu biểu của đấu tranh công nhân Anh trong những năm 30 và 40 thế kỷ XIX?",
  "o": [
   "Phong trào Công xã ở Pari.",
   "Khởi nghĩa công nhân ở Xilêdi.",
   "Phong trào Hiến chương ở Anh.",
   "Khởi nghĩa công nhân ở Lyon."
  ],
  "a": 2
 },
 {
  "n": 88,
  "p": "Câu 51–100",
  "q": "Với tư cách là một hình thái ý thức xã hội, triết học ra đời từ những nguồn gốc cơ bản nào?",
  "o": [
   "Nguồn gốc nhận thức và nguồn gốc xã hội.",
   "Nguồn gốc tự nhiên và nguồn gốc xã hội.",
   "Nguồn gốc di truyền và nguồn gốc tự nhiên.",
   "Nguồn gốc sinh học và nguồn gốc nhận thức."
  ],
  "a": 0
 },
 {
  "n": 89,
  "p": "Câu 51–100",
  "q": "Hai chức năng cơ bản của triết học Mác – Lênin là gì?",
  "o": [
   "Chức năng thế giới quan và phương pháp luận.",
   "Chức năng nhận thức và chức năng phê phán.",
   "Chức năng giáo dục và chức năng phê phán.",
   "Chức năng giáo dục và chức năng dự báo."
  ],
  "a": 0
 },
 {
  "n": 90,
  "p": "Câu 51–100",
  "q": "Mặt thứ nhất của vấn đề cơ bản của triết học trả lời câu hỏi nào?",
  "o": [
   "Nhận thức cảm tính hay nhận thức lý tính xuất hiện trước tiên?",
   "Phương pháp quy nạp hay phương pháp diễn dịch phù hợp hơn?",
   "Con người có thể nhận thức được bản chất thế giới hay không?",
   "Vật chất hay ý thức có trước, cái nào quyết định cái nào?"
  ],
  "a": 3
 },
 {
  "n": 91,
  "p": "Câu 51–100",
  "q": "Những thành phần chủ yếu nào cấu thành thế giới quan?",
  "o": [
   "Nhu cầu, động cơ và mục đích.",
   "Cảm giác, tri giác và biểu tượng.",
   "Khái niệm, phán đoán và suy luận.",
   "Tri thức, niềm tin và lý tưởng."
  ],
  "a": 3
 },
 {
  "n": 92,
  "p": "Câu 51–100",
  "q": "Trong cấu trúc thế giới quan, tri thức giữ vai trò nào?",
  "o": [
   "Là thành phần không có quan hệ với niềm tin.",
   "Là cơ sở trực tiếp hình thành thế giới quan.",
   "Là yếu tố thay thế lý tưởng của con người.",
   "Là bộ phận chỉ thuộc thế giới quan tôn giáo."
  ],
  "a": 1
 },
 {
  "n": 93,
  "p": "Câu 51–100",
  "q": "Trong tư tưởng Mạnh Tử, bản tính con người được quan niệm như thế nào?",
  "o": [
   "Bản tính con người thiện ác pha trộn.",
   "Bản tính con người không thiện không ác.",
   "Bản tính con người vốn ác.",
   "Bản tính con người vốn thiện."
  ],
  "a": 3
 },
 {
  "n": 94,
  "p": "Câu 51–100",
  "q": "Đặc trưng nào phân biệt cách giải thích triết học với cách giải thích bằng huyền thoại?",
  "o": [
   "Khái quát thế giới bằng lý luận và lập luận lý tính.",
   "Khái quát thế giới bằng sự nhân cách hóa giới tự nhiên.",
   "Giải thích thế giới bằng hình tượng các vị thần linh.",
   "Giải thích thế giới bằng chuyện kể về nguồn gốc thần linh."
  ],
  "a": 0
 },
 {
  "n": 95,
  "p": "Câu 51–100",
  "q": "Ph. Ăngghen xác định vấn đề cơ bản lớn của mọi triết học là quan hệ nào?",
  "o": [
   "Quan hệ giữa tư duy với tồn tại.",
   "Quan hệ giữa con người với xã hội.",
   "Quan hệ giữa nội dung với hình thức.",
   "Quan hệ giữa lý luận với thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 96,
  "p": "Câu 51–100",
  "q": "Cuộc tranh luận giữa duy danh và duy thực thời trung cổ tập trung vào vấn đề nào?",
  "o": [
   "Quan hệ giữa cái phổ biến và sự vật riêng lẻ.",
   "Quan hệ giữa nhận thức cảm tính và nhận thức lý tính.",
   "Quan hệ giữa nguyên tử và khoảng không trong vũ trụ.",
   "Quan hệ giữa vật chất và hình thức của sự vật."
  ],
  "a": 0
 },
 {
  "n": 97,
  "p": "Câu 51–100",
  "q": "Chủ nghĩa duy vật siêu hình thế kỷ XVII và XVIII chịu ảnh hưởng mạnh của lĩnh vực nào?",
  "o": [
   "Vật lý lượng tử.",
   "Thuyết tiến hóa.",
   "Học thuyết tế bào.",
   "Cơ học cổ điển."
  ],
  "a": 3
 },
 {
  "n": 98,
  "p": "Câu 51–100",
  "q": "Việc V.I. Lênin đề xuất Chính sách kinh tế mới thể hiện cách vận dụng lý luận nào?",
  "o": [
   "Đồng nhất lý luận chung với một mô hình kinh tế cố định.",
   "Áp dụng nguyên vẹn các biện pháp kinh tế của thời kỳ trước.",
   "Dùng mục tiêu lâu dài thay thế việc phân tích điều kiện thực tế.",
   "Xuất phát từ thực tiễn, lựa chọn hình thức kinh tế phù hợp."
  ],
  "a": 3
 },
 {
  "n": 99,
  "p": "Câu 51–100",
  "q": "Tác phẩm nào của Mác và Ăngghen trình bày có hệ thống quan niệm duy vật về lịch sử?",
  "o": [
   "Bản chất của Kitô giáo.",
   "Hệ tư tưởng Đức.",
   "Phê phán lý tính thuần túy.",
   "Hiện tượng học tinh thần."
  ],
  "a": 1
 },
 {
  "n": 100,
  "p": "Câu 51–100",
  "q": "Trong tác phẩm Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán, V.I. Lênin tập trung thực hiện nhiệm vụ nào?",
  "o": [
   "Bảo vệ thuyết bất khả tri, phê phán khả năng nhận thức thế giới.",
   "Bảo vệ duy vật siêu hình, phê phán biện chứng trong nhận thức.",
   "Bảo vệ duy vật biện chứng, phê phán duy tâm trong nhận thức.",
   "Bảo vệ duy tâm chủ quan, phê phán duy vật trong nhận thức."
  ],
  "a": 2
 },
 {
  "n": 101,
  "p": "Câu 101–150",
  "q": "Điều kiện nào thuộc nguồn gốc xã hội của sự ra đời triết học?",
  "o": [
   "Nhận thức con người có thể xây dựng những khái niệm chung.",
   "Tư duy con người đạt trình độ trừu tượng hóa cao hơn.",
   "Khả năng khái quát của con người đạt trình độ nhất định.",
   "Lao động trí óc tách khỏi hoạt động lao động chân tay."
  ],
  "a": 3
 },
 {
  "n": 102,
  "p": "Câu 101–150",
  "q": "Quan điểm coi sự vật chỉ là phức hợp của những cảm giác thuộc trường phái nào?",
  "o": [
   "Chủ nghĩa duy vật chất phác.",
   "Chủ nghĩa duy tâm khách quan.",
   "Chủ nghĩa duy tâm chủ quan.",
   "Chủ nghĩa duy vật biện chứng."
  ],
  "a": 2
 },
 {
  "n": 103,
  "p": "Câu 101–150",
  "q": "Trường phái Êlê có quan niệm tiêu biểu nào về tồn tại?",
  "o": [
   "Tồn tại bắt nguồn từ các quan hệ số.",
   "Tồn tại do nguyên tử và khoảng không.",
   "Tồn tại chỉ là những cảm giác cá nhân.",
   "Tồn tại là thống nhất và bất biến."
  ],
  "a": 3
 },
 {
  "n": 104,
  "p": "Câu 101–150",
  "q": "Sự tiếp nhận Nho giáo, Phật giáo và Đạo giáo ở Việt Nam có đặc điểm nào?",
  "o": [
   "Giữ nguyên nội dung theo cách giải thích của các trường phái gốc.",
   "Tách nội dung tiếp nhận khỏi truyền thống văn hóa của dân tộc.",
   "Đồng nhất nội dung tiếp nhận với mọi hình thức tín ngưỡng dân gian.",
   "Cải biến nội dung theo yêu cầu xây dựng và bảo vệ đất nước."
  ],
  "a": 3
 },
 {
  "n": 105,
  "p": "Câu 101–150",
  "q": "Mặt thứ hai của vấn đề cơ bản của triết học trả lời câu hỏi nào?",
  "o": [
   "Vật chất hay ý thức có trước trong quan hệ giữa chúng?",
   "Con người có khả năng nhận thức được thế giới hay không?",
   "Sự vật được xem xét trong vận động hay trong tĩnh tại?",
   "Thế giới bắt nguồn từ một bản nguyên hay hai bản nguyên?"
  ],
  "a": 1
 },
 {
  "n": 106,
  "p": "Câu 101–150",
  "q": "Mục tiêu xã hội của triết học Mác – Lênin gắn với yêu cầu nào?",
  "o": [
   "Tách con người khỏi những quan hệ của đời sống xã hội.",
   "Duy trì các quan hệ áp bức để giữ ổn định.",
   "Giải phóng con người khỏi áp bức và bóc lột.",
   "Giới hạn triết học trong việc giải thích giới tự nhiên."
  ],
  "a": 2
 },
 {
  "n": 107,
  "p": "Câu 101–150",
  "q": "Căn cứ nào phân chia các trường phái triết học thành duy vật và duy tâm?",
  "o": [
   "Cách xác định phương pháp diễn dịch trong hoạt động nhận thức.",
   "Cách giải quyết mặt thứ nhất của vấn đề cơ bản.",
   "Cách xác định phương pháp quy nạp trong hoạt động nhận thức.",
   "Cách giải quyết mặt thứ hai của vấn đề cơ bản."
  ],
  "a": 1
 },
 {
  "n": 108,
  "p": "Câu 101–150",
  "q": "Khi nghiên cứu một vấn đề chuyên ngành, cách vận dụng triết học Mác – Lênin nào là phù hợp?",
  "o": [
   "Dùng nguyên tắc chung thay thế việc thu thập các dữ liệu nghiên cứu.",
   "Dùng kinh nghiệm cá nhân thay thế việc xác định các nguyên tắc phương pháp.",
   "Dùng nguyên tắc chung định hướng, kết hợp nghiên cứu đối tượng cụ thể.",
   "Dùng câu trích thuộc lòng thay thế việc kiểm nghiệm các kết quả nghiên cứu."
  ],
  "a": 2
 },
 {
  "n": 109,
  "p": "Câu 101–150",
  "q": "Hệ thống triết học Hêghen có đặc điểm chủ yếu nào?",
  "o": [
   "Chủ nghĩa duy tâm chủ quan gắn với phương pháp siêu hình.",
   "Chủ nghĩa duy vật chất phác gắn với biện chứng tự phát.",
   "Chủ nghĩa duy tâm khách quan gắn với phép biện chứng.",
   "Chủ nghĩa duy vật biện chứng gắn với quan điểm lịch sử."
  ],
  "a": 2
 },
 {
  "n": 110,
  "p": "Câu 101–150",
  "q": "Triết học xuất hiện ở phương Đông và phương Tây vào khoảng thời gian nào?",
  "o": [
   "Khoảng thế kỷ XVIII đến XVI trước Công nguyên.",
   "Khoảng thế kỷ XVIII đến XVI sau Công nguyên.",
   "Khoảng thế kỷ VIII đến VI sau Công nguyên.",
   "Khoảng thế kỷ VIII đến VI trước Công nguyên."
  ],
  "a": 3
 },
 {
  "n": 111,
  "p": "Câu 101–150",
  "q": "Chọn phát biểu KHÔNG ĐÚNG về phương pháp tư duy biện chứng.",
  "o": [
   "Xem xét sự vật trong quá trình vận động và biến đổi.",
   "Quy nguồn gốc biến đổi của sự vật về lực lượng siêu nhiên.",
   "Xem xét sự vật trong các mối liên hệ qua lại vốn có.",
   "Tìm nguồn gốc biến đổi trong mâu thuẫn nội tại của sự vật."
  ],
  "a": 1
 },
 {
  "n": 112,
  "p": "Câu 101–150",
  "q": "Hạn chế tiêu biểu của chủ nghĩa duy vật chất phác là gì?",
  "o": [
   "Đồng nhất vật chất với một hoặc vài chất cụ thể.",
   "Đồng nhất vật chất với ý niệm tồn tại vĩnh viễn.",
   "Đồng nhất vật chất với cảm giác của từng cá nhân.",
   "Đồng nhất vật chất với tinh thần tuyệt đối phổ quát."
  ],
  "a": 0
 },
 {
  "n": 113,
  "p": "Câu 101–150",
  "q": "Tư tưởng tri hành hợp nhất gắn với nhà tư tưởng nào?",
  "o": [
   "Mặc Địch.",
   "Vương Dương Minh.",
   "Hàn Phi Tử.",
   "Lão Đam."
  ],
  "a": 1
 },
 {
  "n": 114,
  "p": "Câu 101–150",
  "q": "Khi phân tích triết học phương Tây thời cận đại, sinh viên cần xác định yếu tố nào thúc đẩy duy vật đấu tranh chống duy tâm và tôn giáo?",
  "o": [
   "Sự xuất hiện các trường phái triết học Hy Lạp.",
   "Sự phát triển mạnh mẽ của khoa học thực nghiệm.",
   "Sự ra đời học thuyết duy vật lịch sử của Mác.",
   "Sự phục hồi quyền uy tuyệt đối của giáo hội."
  ],
  "a": 1
 },
 {
  "n": 115,
  "p": "Câu 101–150",
  "q": "Nội dung nào phản ánh đúng Tam học trong Phật giáo?",
  "o": [
   "Pháp, thuật và thế.",
   "Giới, định và tuệ.",
   "Nhân, nghĩa và lễ.",
   "Tâm, vật và khí."
  ],
  "a": 1
 },
 {
  "n": 116,
  "p": "Câu 101–150",
  "q": "Phương pháp luận được hiểu như thế nào?",
  "o": [
   "Hệ thống những kết quả đã được ghi nhận bằng quan sát trực tiếp.",
   "Tập hợp các dữ liệu thu được sau khi kết thúc nghiên cứu.",
   "Hệ thống quan điểm, nguyên tắc chỉ đạo việc sử dụng phương pháp.",
   "Tập hợp các thao tác cụ thể để thực hiện một công việc."
  ],
  "a": 2
 },
 {
  "n": 117,
  "p": "Câu 101–150",
  "q": "Ba nguồn gốc lý luận của chủ nghĩa Mác bao gồm những hệ thống nào?",
  "o": [
   "Triết học cổ điển Đức, kinh tế chính trị cổ điển Anh, chủ nghĩa xã hội không tưởng Pháp.",
   "Triết học cổ đại Hy Lạp, kinh tế chính trị cổ điển Anh, chủ nghĩa xã hội không tưởng Pháp.",
   "Triết học cổ điển Đức, kinh tế chính trị cổ điển Anh, chủ nghĩa xã hội khoa học hiện đại.",
   "Triết học cổ điển Đức, kinh tế chính trị trọng thương Anh, chủ nghĩa xã hội khoa học hiện đại."
  ],
  "a": 0
 },
 {
  "n": 118,
  "p": "Câu 101–150",
  "q": "Điều kiện nào thuộc nguồn gốc nhận thức của sự ra đời triết học?",
  "o": [
   "Một bộ phận xã hội có điều kiện chuyên hoạt động trí óc.",
   "Tư duy đạt trình độ trừu tượng hóa và khái quát hóa.",
   "Xã hội phân chia thành những giai cấp có lợi ích khác nhau.",
   "Lao động trí óc tách khỏi các hoạt động lao động chân tay."
  ],
  "a": 1
 },
 {
  "n": 119,
  "p": "Câu 101–150",
  "q": "Trong truyền thống Ấn Độ, Dar'sana gắn với cách hiểu nào?",
  "o": [
   "Thờ cúng và cầu nguyện để giải thích bằng thần thoại.",
   "Ghi chép và mô tả để thống kê bằng con số.",
   "Chiêm ngưỡng và suy ngẫm để nhận thức bằng lý trí.",
   "Đo lường và thử nghiệm để tính toán bằng công thức."
  ],
  "a": 2
 },
 {
  "n": 120,
  "p": "Câu 101–150",
  "q": "Theo Đêmôcrít, cơ sở cấu thành thế giới là gì?",
  "o": [
   "Cảm giác và tri giác.",
   "Nguyên tử và khoảng không.",
   "Con số và ký hiệu.",
   "Ý niệm và linh hồn."
  ],
  "a": 1
 },
 {
  "n": 121,
  "p": "Câu 101–150",
  "q": "Khi nghiên cứu sự sụp đổ mô hình xã hội chủ nghĩa ở Liên Xô và Đông Âu, sinh viên cần lựa chọn cách tiếp cận nào?",
  "o": [
   "Phân tích các nguyên nhân trong điều kiện lịch sử cụ thể.",
   "Khái quát từ một hiện tượng riêng thành kết luận cho mọi mô hình.",
   "Dùng kết quả cuối cùng thay thế việc phân tích các nguyên nhân.",
   "Đồng nhất thất bại mô hình với phủ định toàn bộ lý luận."
  ],
  "a": 0
 },
 {
  "n": 122,
  "p": "Câu 101–150",
  "q": "Chọn nhận định đúng về lập trường của chủ nghĩa duy tâm.",
  "o": [
   "Tự nhiên tồn tại độc lập với mọi dạng ý thức.",
   "Ý thức là sản phẩm của sự phát triển vật chất.",
   "Tự nhiên có trước và sản sinh ra ý thức.",
   "Ý thức có trước và sản sinh giới tự nhiên."
  ],
  "a": 3
 },
 {
  "n": 123,
  "p": "Câu 101–150",
  "q": "Thuyết tiến hóa của Đácuyn góp phần khắc phục quan niệm nào?",
  "o": [
   "Quan niệm sinh vật có lịch sử biến đổi lâu dài.",
   "Quan niệm sinh giới phát triển thông qua quá trình tiến hóa.",
   "Quan niệm các loài sinh vật có quan hệ nguồn gốc.",
   "Quan niệm các loài sinh vật tồn tại bất biến."
  ],
  "a": 3
 },
 {
  "n": 124,
  "p": "Câu 101–150",
  "q": "Học thuyết nào khẳng định con người về nguyên tắc có thể nhận thức bản chất thế giới?",
  "o": [
   "Thuyết hoài nghi.",
   "Thuyết bất khả tri.",
   "Thuyết nhị nguyên.",
   "Thuyết khả tri."
  ],
  "a": 3
 },
 {
  "n": 125,
  "p": "Câu 101–150",
  "q": "Trường phái Lôkayata trong triết học Ấn Độ thể hiện khuynh hướng nào?",
  "o": [
   "Khuynh hướng bất khả tri.",
   "Khuynh hướng duy tâm.",
   "Khuynh hướng nhị nguyên.",
   "Khuynh hướng duy vật."
  ],
  "a": 3
 },
 {
  "n": 126,
  "p": "Câu 101–150",
  "q": "Nhận định nào phản ánh đúng cách giải quyết quan hệ giữa đổi mới kinh tế và đổi mới chính trị ở Việt Nam?",
  "o": [
   "Đổi mới kinh tế không cần gắn với việc đổi mới lĩnh vực chính trị.",
   "Đổi mới kinh tế và đổi mới chính trị không có quan hệ với nhau.",
   "Giải quyết gắn kết giữa đổi mới kinh tế và đổi mới chính trị.",
   "Đổi mới chính trị có thể thay thế việc đổi mới lĩnh vực kinh tế."
  ],
  "a": 2
 },
 {
  "n": 127,
  "p": "Câu 101–150",
  "q": "Trong giai đoạn 1954–1975, cách mạng Việt Nam thực hiện đồng thời hai nhiệm vụ chiến lược nào?",
  "o": [
   "Phát triển tư bản chủ nghĩa ở miền Bắc, cải cách miền Nam.",
   "Phát triển tư bản chủ nghĩa ở miền Nam, cải cách miền Bắc.",
   "Xây dựng chủ nghĩa xã hội ở miền Bắc, giải phóng miền Nam.",
   "Xây dựng chủ nghĩa xã hội ở miền Nam, giải phóng miền Bắc."
  ],
  "a": 2
 },
 {
  "n": 128,
  "p": "Câu 101–150",
  "q": "Nhận định nào phân biệt đúng lập trường của Đêmôcrít và Platôn?",
  "o": [
   "Đêmôcrít và Platôn cùng giải thích thế giới bằng nguyên tử vật chất.",
   "Đêmôcrít giải thích bằng ý niệm, Platôn giải thích bằng nguyên tử.",
   "Đêmôcrít giải thích bằng nguyên tử, Platôn giải thích bằng ý niệm.",
   "Đêmôcrít và Platôn cùng giải thích thế giới bằng cảm giác cá nhân."
  ],
  "a": 2
 },
 {
  "n": 129,
  "p": "Câu 101–150",
  "q": "Hêraclít dùng yếu tố nào để giải thích bản nguyên của thế giới?",
  "o": [
   "Ý niệm là bản nguyên của thế giới.",
   "Số là bản nguyên của thế giới.",
   "Lửa là bản nguyên của thế giới.",
   "Nước là bản nguyên của thế giới."
  ],
  "a": 2
 },
 {
  "n": 130,
  "p": "Câu 101–150",
  "q": "Tư tưởng nào được xem là sợi chỉ đỏ xuyên suốt lịch sử tư tưởng triết học Việt Nam?",
  "o": [
   "Tư tưởng kiêm ái, yêu mọi người như nhau.",
   "Tư tưởng pháp trị, đề cao hình phạt nghiêm khắc.",
   "Tư tưởng vô vi, thuận theo quy luật tự nhiên.",
   "Tư tưởng yêu nước, bảo vệ độc lập dân tộc."
  ],
  "a": 3
 },
 {
  "n": 131,
  "p": "Câu 101–150",
  "q": "Tư tưởng vật cực tắc phản của Lão Tử thể hiện quan niệm nào?",
  "o": [
   "Sự vật phát triển đến cực điểm sẽ duy trì trạng thái bất biến.",
   "Sự vật biến đổi chỉ do ý muốn chủ quan của mỗi cá nhân.",
   "Sự vật biến đổi chỉ do các tác động cơ học từ bên ngoài.",
   "Sự vật phát triển đến cực điểm có thể chuyển sang mặt đối lập."
  ],
  "a": 3
 },
 {
  "n": 132,
  "p": "Câu 101–150",
  "q": "Chức năng thế giới quan của triết học Mác – Lênin chủ yếu giúp con người thực hiện điều gì?",
  "o": [
   "Hình thành cách nhìn khoa học về thế giới và con người.",
   "Nắm toàn bộ quy trình kỹ thuật của các ngành sản xuất.",
   "Tiếp nhận trực tiếp công thức của các ngành khoa học cụ thể.",
   "Thay thế kinh nghiệm thực tiễn bằng các suy luận thuần túy."
  ],
  "a": 0
 },
 {
  "n": 133,
  "p": "Câu 101–150",
  "q": "Tứ diệu đế của Phật giáo gồm những nội dung nào?",
  "o": [
   "Nhân, nghĩa, lễ, trí.",
   "Sắc, thanh, hương, vị.",
   "Thiên, địa, nhân, vật.",
   "Khổ, tập, diệt, đạo."
  ],
  "a": 3
 },
 {
  "n": 134,
  "p": "Câu 101–150",
  "q": "Nhất nguyên luận giải thích nguồn gốc thế giới trên cơ sở nào?",
  "o": [
   "Nhiều bản nguyên có vai trò ngang nhau trong thế giới.",
   "Một bản nguyên duy nhất là vật chất hoặc tinh thần.",
   "Hai bản nguyên độc lập là vật chất và tinh thần.",
   "Hai bản nguyên độc lập là không gian và thời gian."
  ],
  "a": 1
 },
 {
  "n": 135,
  "p": "Câu 101–150",
  "q": "Việc Nguyễn Trãi cải biến nội dung nhân nghĩa phản ánh đặc điểm nào của triết học Việt Nam?",
  "o": [
   "Giữ nguyên nội dung các học thuyết được tiếp nhận từ bên ngoài.",
   "Gắn tư tưởng triết học với xây dựng và bảo vệ đất nước.",
   "Tách tư tưởng triết học khỏi những yêu cầu của đời sống dân tộc.",
   "Đặt nghiên cứu vũ trụ lên trên các vấn đề về đời sống con người."
  ],
  "a": 1
 },
 {
  "n": 136,
  "p": "Câu 101–150",
  "q": "Ph. Ăngghen dựa vào cơ sở nào để bác bỏ quan niệm vật tự nó không thể nhận thức?",
  "o": [
   "Thực tiễn tạo ra hiện tượng và kiểm nghiệm nhận thức.",
   "Suy luận thuần túy không cần đối chiếu với hiện thực.",
   "Sự đồng thuận xã hội không cần khảo sát các hiện tượng.",
   "Sự xác tín cá nhân không cần kiểm nghiệm trong thực tiễn."
  ],
  "a": 0
 },
 {
  "n": 137,
  "p": "Câu 101–150",
  "q": "Ba hình thức cơ bản của chủ nghĩa duy vật trong lịch sử là gì?",
  "o": [
   "Duy vật chất phác, duy tâm khách quan, duy tâm chủ quan.",
   "Duy vật siêu hình, duy tâm khách quan, duy vật biện chứng.",
   "Duy vật chất phác, duy tâm chủ quan, duy vật biện chứng.",
   "Duy vật chất phác, duy vật siêu hình, duy vật biện chứng."
  ],
  "a": 3
 },
 {
  "n": 138,
  "p": "Câu 101–150",
  "q": "Chủ nghĩa duy vật lịch sử khắc phục hạn chế chủ yếu nào của chủ nghĩa duy vật trước Mác?",
  "o": [
   "Duy vật về tự nhiên nhưng duy tâm về xã hội.",
   "Duy tâm về tự nhiên nhưng duy vật về xã hội.",
   "Duy vật cả về tự nhiên và về lịch sử xã hội.",
   "Duy tâm cả về tự nhiên và về lịch sử xã hội."
  ],
  "a": 0
 },
 {
  "n": 139,
  "p": "Câu 101–150",
  "q": "Nhận định nào KHÔNG ĐÚNG về sự kế thừa triết học trước đó của C. Mác và Ph. Ăngghen?",
  "o": [
   "Khắc phục hạn chế siêu hình trong chủ nghĩa duy vật trước đó.",
   "Tiếp thu có phê phán những thành tựu triết học trước đó.",
   "Ghép nguyên vẹn phép biện chứng Hêghen với quan điểm duy vật Phoiơbắc.",
   "Cải tạo phép biện chứng trên nền tảng của chủ nghĩa duy vật."
  ],
  "a": 2
 },
 {
  "n": 140,
  "p": "Câu 101–150",
  "q": "Cuộc gặp tại Pari mở đầu sự cộng tác lâu dài giữa C. Mác và Ph. Ăngghen diễn ra khi nào?",
  "o": [
   "Tháng 8 năm 1843.",
   "Tháng 8 năm 1844.",
   "Tháng 8 năm 1845.",
   "Tháng 8 năm 1846."
  ],
  "a": 1
 },
 {
  "n": 141,
  "p": "Câu 101–150",
  "q": "Một nhà nghiên cứu xem hiện tượng xã hội ở trạng thái tĩnh tại, tách khỏi hoàn cảnh lịch sử và phủ nhận mâu thuẫn nội tại. Cách nghiên cứu này thể hiện phương pháp nào?",
  "o": [
   "Phương pháp ngụy biện.",
   "Phương pháp biện chứng.",
   "Phương pháp siêu hình.",
   "Phương pháp chiết trung."
  ],
  "a": 2
 },
 {
  "n": 142,
  "p": "Câu 101–150",
  "q": "Đặc điểm nổi bật của triết học Ấn Độ cổ đại được thể hiện ở nội dung nào?",
  "o": [
   "Gắn triết học với việc phục hồi trật tự lễ trị.",
   "Gắn triết học với tôn giáo và vấn đề giải thoát.",
   "Lấy quyền lực nhà nước làm đối tượng nghiên cứu trung tâm.",
   "Lấy pháp luật làm phương tiện chủ yếu để trị nước."
  ],
  "a": 1
 },
 {
  "n": 143,
  "p": "Câu 101–150",
  "q": "Trường phái Yoga dựa trên cơ sở triết học của trường phái nào?",
  "o": [
   "Trường phái Samkhya.",
   "Trường phái Mimansa.",
   "Trường phái Nyaya.",
   "Trường phái Vêđanta."
  ],
  "a": 0
 },
 {
  "n": 144,
  "p": "Câu 101–150",
  "q": "Hoạt động ở báo Sông Ranh giúp C. Mác nhận thấy vấn đề nào cần được nghiên cứu sâu hơn?",
  "o": [
   "Sự tách biệt của các quan hệ kinh tế với đời sống chính trị.",
   "Vai trò của lợi ích vật chất trong đời sống xã hội.",
   "Sự độc lập của nhà nước với những lợi ích vật chất.",
   "Vai trò quyết định của ý niệm tuyệt đối trong lịch sử."
  ],
  "a": 1
 },
 {
  "n": 145,
  "p": "Câu 101–150",
  "q": "C. Mác và Ph. Ăngghen đã kế thừa, cải tạo những yếu tố nào của triết học cổ điển Đức?",
  "o": [
   "Phương pháp siêu hình của Hêghen và quan điểm duy tâm trong triết học Phoiơbắc.",
   "Hạt nhân hợp lý trong phép biện chứng Hêghen và quan điểm duy vật Phoiơbắc.",
   "Hệ thống duy tâm của Hêghen và phương pháp siêu hình trong triết học Phoiơbắc.",
   "Quan điểm duy vật của Hêghen và phép biện chứng trong triết học Phoiơbắc."
  ],
  "a": 1
 },
 {
  "n": 146,
  "p": "Câu 101–150",
  "q": "Khi phân tích một phong trào xã hội, nhóm sinh viên chỉ liệt kê dữ kiện tĩnh tại, tách khỏi lịch sử và các quan hệ. Nhóm cần điều chỉnh tư duy như thế nào?",
  "o": [
   "Chuyển từ cách nhìn duy vật sang cách nhìn duy tâm.",
   "Chuyển từ cách nhìn siêu hình sang cách nhìn biện chứng.",
   "Chuyển từ cách nhìn khoa học sang cách nhìn thần thoại.",
   "Chuyển từ cách nhìn biện chứng sang cách nhìn siêu hình."
  ],
  "a": 1
 },
 {
  "n": 147,
  "p": "Câu 101–150",
  "q": "Sự thay đổi đối tượng nghiên cứu của triết học trong lịch sử gắn với yếu tố nào?",
  "o": [
   "Sự bất biến của tri thức qua những thời kỳ lịch sử.",
   "Sự tách biệt của triết học với các điều kiện lịch sử.",
   "Sự đồng nhất về đối tượng của mọi hệ thống triết học.",
   "Sự phát triển của nhận thức và các khoa học cụ thể."
  ],
  "a": 3
 },
 {
  "n": 148,
  "p": "Câu 101–150",
  "q": "Đặc trưng nào phản ánh vị trí của triết học châu Âu thời trung cổ?",
  "o": [
   "Triết học tách biệt và không chịu ảnh hưởng của thần học.",
   "Triết học phụ thuộc và phục vụ cho thần học.",
   "Triết học đối lập và phủ nhận quyền uy của giáo hội.",
   "Triết học thay thế và loại bỏ các học thuyết thần học."
  ],
  "a": 1
 },
 {
  "n": 149,
  "p": "Câu 101–150",
  "q": "Tính khoa học và tính cách mạng của triết học Mác có quan hệ nào?",
  "o": [
   "Thống nhất và gắn bó với nhau.",
   "Tách rời và không liên hệ nhau.",
   "Luân phiên và thay thế lẫn nhau.",
   "Đối lập và loại trừ lẫn nhau."
  ],
  "a": 0
 },
 {
  "n": 150,
  "p": "Câu 101–150",
  "q": "Tư tưởng nhân văn thời Phục hưng chủ yếu đề cao nội dung nào?",
  "o": [
   "Quyền uy giáo hội và đời sống ở thế giới bên kia.",
   "Trật tự đẳng cấp và sự phục tùng quyền lực phong kiến.",
   "Giá trị con người trần thế và đời sống hiện thực.",
   "Đức tin tôn giáo và sự hy sinh đời sống trần thế."
  ],
  "a": 2
 }
];
