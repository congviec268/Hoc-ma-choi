const QUESTIONS = [
  {
    "id": 1,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 1",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 1 | HK1] Trong các số 4, 9, 7, 2, số lớn nhất có một chữ số là số nào?",
    "options": [
      "4",
      "9",
      "7",
      "2"
    ],
    "correctIndex": 1,
    "explanation": "Trong dãy 4, 9, 7, 2 thì số 9 là số lớn nhất."
  },
  {
    "id": 2,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 2",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 2 | HK1] Hình vuông có 2 đường chéo cắt nhau tạo thành mấy hình tam giác nhỏ?",
    "options": [
      "2 hình",
      "4 hình",
      "6 hình",
      "8 hình"
    ],
    "correctIndex": 1,
    "explanation": "Hai đường chéo cắt nhau chia hình vuông thành 4 phần tam giác nhỏ bằng nhau."
  },
  {
    "id": 3,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 3",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 3 | HK1] Tách số 10 thành 2 phần sao cho phần lớn hơn phần bé 2 đơn vị. Hai phần đó là:",
    "options": [
      "5 và 5",
      "6 và 4",
      "7 và 3",
      "8 và 2"
    ],
    "correctIndex": 1,
    "explanation": "6 + 4 = 10 và 6 hơn 4 đúng 2 đơn vị."
  },
  {
    "id": 4,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 4",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 4 | HK1] Kết quả của phép tính 8 - 0 + 2 là:",
    "options": [
      "6",
      "8",
      "10",
      "0"
    ],
    "correctIndex": 2,
    "explanation": "8 - 0 = 8, sau đó 8 + 2 = 10."
  },
  {
    "id": 5,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 5",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 5 | HK1] Bạn An đứng trước bạn Bình, bạn Bình đứng trước bạn Chi. Ai đứng xa An nhất?",
    "options": [
      "Bạn An",
      "Bạn Bình",
      "Bạn Chi",
      "An và Bình"
    ],
    "correctIndex": 2,
    "explanation": "Thứ tự từ trước ra sau là: An → Bình → Chi, nên bạn Chi đứng xa An nhất."
  },
  {
    "id": 6,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 6",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 6 | HK1] Số thích hợp điền vào chỗ chấm: 4 + ... = 9",
    "options": [
      "4",
      "5",
      "6",
      "3"
    ],
    "correctIndex": 1,
    "explanation": "4 + 5 = 9 nên số cần điền là 5."
  },
  {
    "id": 7,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 7",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 7 | HK1] Điền số vào ô trống để tổng 3 số liền nhau bằng 10: [ 2 ] [ ? ] [ 5 ]",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correctIndex": 1,
    "explanation": "2 + 3 + 5 = 10 nên số ở giữa là 3."
  },
  {
    "id": 8,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 8",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 8 | HK1] Có bao nhiêu số tự nhiên x thỏa mãn: 3 < x < 6?",
    "options": [
      "1 số",
      "2 số (4 và 5)",
      "3 số",
      "4 số"
    ],
    "correctIndex": 1,
    "explanation": "Các số tự nhiên lớn hơn 3 và bé hơn 6 là 4 và 5 (có 2 số)."
  },
  {
    "id": 9,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 9",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 9 | HK1] Chia 10 que tính thành 2 bó sao cho bó thứ nhất nhiều hơn bó thứ hai 4 que. Bó thứ nhất có:",
    "options": [
      "6 que",
      "7 que",
      "8 que",
      "5 que"
    ],
    "correctIndex": 1,
    "explanation": "7 + 3 = 10 và 7 nhiều hơn 3 đúng 4 que tính."
  },
  {
    "id": 10,
    "subject": "Toán",
    "term": "Học kỳ 1",
    "exam": "Đề 10",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 10 | HK1] Dấu thích hợp điền vào chỗ chấm: 10 - 3 ... 4 + 3",
    "options": [
      ">",
      "<",
      "=",
      "+"
    ],
    "correctIndex": 2,
    "explanation": "10 - 3 = 7 và 4 + 3 = 7 nên điền dấu =."
  },
  {
    "id": 11,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 11",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 11 | HK2] Số gồm 1 chục và 8 đơn vị lớn hơn số 15 bao nhiêu đơn vị?",
    "options": [
      "2 đơn vị",
      "3 đơn vị",
      "4 đơn vị",
      "5 đơn vị"
    ],
    "correctIndex": 1,
    "explanation": "Số gồm 1 chục và 8 đơn vị là 18. Ta có 18 - 15 = 3 đơn vị."
  },
  {
    "id": 12,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 12",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 12 | HK2] Có bao nhiêu số có hai chữ số bé hơn 15?",
    "options": [
      "4 số",
      "5 số (10, 11, 12, 13, 14)",
      "6 số",
      "14 số"
    ],
    "correctIndex": 1,
    "explanation": "Các số có hai chữ số bé hơn 15 là: 10, 11, 12, 13, 14 (tất cả 5 số)."
  },
  {
    "id": 13,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 13",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 13 | HK2] Bây giờ đồng hồ chỉ 8 giờ đúng. Hỏi 2 giờ nữa là mấy giờ đúng?",
    "options": [
      "9 giờ",
      "10 giờ",
      "11 giờ",
      "6 giờ"
    ],
    "correctIndex": 1,
    "explanation": "8 giờ thêm 2 giờ nữa là 10 giờ đúng."
  },
  {
    "id": 14,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 14",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 14 | HK2] Số tròn chục lớn nhất có hai chữ số là số nào?",
    "options": [
      "80",
      "90",
      "99",
      "100"
    ],
    "correctIndex": 1,
    "explanation": "100 có ba chữ số, nên số tròn chục lớn nhất có hai chữ số là 90."
  },
  {
    "id": 15,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 15",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 15 | HK2] Số gồm 5 chục và 2 đơn vị viết là:",
    "options": [
      "25",
      "52",
      "502",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "5 chục và 2 đơn vị ghép thành số 52."
  },
  {
    "id": 16,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 16",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 16 | HK2] Tìm số thích hợp: 65 - ... = 21",
    "options": [
      "44",
      "34",
      "46",
      "86"
    ],
    "correctIndex": 0,
    "explanation": "65 - 21 = 44 nên số cần tìm là 44."
  },
  {
    "id": 17,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 17",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 17 | HK2] Điền số thích hợp: 13 + ... = 18 - 1",
    "options": [
      "3",
      "4",
      "5",
      "6"
    ],
    "correctIndex": 1,
    "explanation": "18 - 1 = 17; mà 13 + 4 = 17 nên số cần điền là 4."
  },
  {
    "id": 18,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 18",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 18 | HK2] Một tuần lễ có 7 ngày. Sau thứ Tư 2 ngày là thứ mấy?",
    "options": [
      "Thứ Năm",
      "Thứ Sáu",
      "Thứ Bảy",
      "Chủ nhật"
    ],
    "correctIndex": 1,
    "explanation": "Sau thứ Tư 1 ngày là thứ Năm, sau 2 ngày là thứ Sáu."
  },
  {
    "id": 19,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 19",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 19 | HK2] Tổng của 20 và số lớn nhất có một chữ số là:",
    "options": [
      "21",
      "29",
      "30",
      "19"
    ],
    "correctIndex": 1,
    "explanation": "Số lớn nhất có 1 chữ số là 9. Ta có 20 + 9 = 29."
  },
  {
    "id": 20,
    "subject": "Toán",
    "term": "Học kỳ 2",
    "exam": "Đề 20",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 20 | HK2] Hùng có nhiều hơn Dũng 5 viên bi. Nếu Hùng cho Dũng 2 viên bi thì Hùng còn nhiều hơn Dũng mấy viên bi?",
    "options": [
      "3 viên bi",
      "1 viên bi",
      "2 viên bi",
      "5 viên bi"
    ],
    "correctIndex": 1,
    "explanation": "Hùng bớt 2 và Dũng thêm 2 nên khoảng cách giảm đi 2 + 2 = 4; Hùng còn hơn Dũng 5 - 4 = 1 viên bi."
  },
  {
    "id": 21,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 21",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 21 | Cả năm] Kết quả của phép tính 45 + 12 - 7 là:",
    "options": [
      "50",
      "57",
      "40",
      "64"
    ],
    "correctIndex": 0,
    "explanation": "45 + 12 = 57; sau đó 57 - 7 = 50."
  },
  {
    "id": 22,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 22",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 22 | Cả năm] Số lớn nhất có hai chữ số khác nhau là số nào?",
    "options": [
      "99",
      "98",
      "89",
      "90"
    ],
    "correctIndex": 1,
    "explanation": "99 có hai chữ số giống nhau, nên số lớn nhất có hai chữ số khác nhau là 98."
  },
  {
    "id": 23,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 23",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 23 | Cả năm] Từ 6 giờ sáng đến 9 giờ sáng đã trôi qua mấy giờ?",
    "options": [
      "2 giờ",
      "3 giờ",
      "4 giờ",
      "15 giờ"
    ],
    "correctIndex": 1,
    "explanation": "9 - 6 = 3 giờ."
  },
  {
    "id": 24,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 24",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 24 | Cả năm] Điền số để tổng 3 số liền nhau luôn bằng 12: [ 4 ] [ ? ] [ 3 ]",
    "options": [
      "4",
      "5",
      "6",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "4 + 5 + 3 = 12."
  },
  {
    "id": 25,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 25",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 25 | Cả năm] Lấy số bé nhất có hai chữ số cộng với 15 được kết quả là:",
    "options": [
      "16",
      "25",
      "26",
      "115"
    ],
    "correctIndex": 1,
    "explanation": "Số bé nhất có hai chữ số là 10. Ta có 10 + 15 = 25."
  },
  {
    "id": 26,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 26",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 26 | Cả năm] Biết a + 5 = 12. Hỏi a + 3 bằng bao nhiêu?",
    "options": [
      "9",
      "10",
      "11",
      "7"
    ],
    "correctIndex": 1,
    "explanation": "a = 12 - 5 = 7, do đó a + 3 = 7 + 3 = 10."
  },
  {
    "id": 27,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 27",
    "level": "Cơ bản",
    "prompt": "[Toán - Đề 27 | Cả năm] Băng giấy dài 12 cm, cắt bớt đi 4 cm. Băng giấy còn lại dài:",
    "options": [
      "16 cm",
      "8 cm",
      "7 cm",
      "9 cm"
    ],
    "correctIndex": 1,
    "explanation": "12 cm - 4 cm = 8 cm."
  },
  {
    "id": 28,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 28",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 28 | Cả năm] Có 3 bạn, mỗi bạn có 10 nhãn vở. Hỏi cả 3 bạn có tất cả mấy chục nhãn vở?",
    "options": [
      "30 chục",
      "3 chục",
      "13 chục",
      "10 chục"
    ],
    "correctIndex": 1,
    "explanation": "10 + 10 + 10 = 30 nhãn vở, tức là 3 chục nhãn vở."
  },
  {
    "id": 29,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 29",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 29 | Cả năm] Có bao nhiêu số tự nhiên x thỏa mãn: x + 10 < 15?",
    "options": [
      "4 số",
      "5 số (0, 1, 2, 3, 4)",
      "6 số",
      "3 số"
    ],
    "correctIndex": 1,
    "explanation": "Các giá trị của x là 0, 1, 2, 3, 4 (tất cả 5 số)."
  },
  {
    "id": 30,
    "subject": "Toán",
    "term": "Cả năm",
    "exam": "Đề 30",
    "level": "Nâng cao",
    "prompt": "[Toán - Đề 30 | Cả năm] Lan có 14 bông hoa, Mai có 10 bông hoa. Lan phải cho Mai mấy bông hoa để hai bạn có số hoa bằng nhau?",
    "options": [
      "4 bông",
      "2 bông",
      "1 bông",
      "3 bông"
    ],
    "correctIndex": 1,
    "explanation": "Lan hơn Mai 4 bông hoa, nên Lan cho Mai một nửa số hoa hơn (2 bông) thì cả hai cùng có 12 bông."
  },
  {
    "id": 31,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 1",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 1 | HK1] Tiếng nào dưới đây có chứa âm \"a\" và thanh sắc?",
    "options": [
      "cà",
      "cá",
      "cả",
      "cạ"
    ],
    "correctIndex": 1,
    "explanation": "Tiếng \"cá\" gồm âm c, âm a và dấu sắc."
  },
  {
    "id": 32,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 2",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 2 | HK1] Chọn chữ cái thích hợp điền vào chỗ trống: \"...im sẻ\"",
    "options": [
      "tr",
      "ch",
      "kh",
      "ph"
    ],
    "correctIndex": 1,
    "explanation": "Từ viết đúng chính tả là \"chim sẻ\"."
  },
  {
    "id": 33,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 3",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 3 | HK1] Từ nào dưới đây viết ĐÚNG chính tả?",
    "options": [
      "kái kéo",
      "cái kéo",
      "gế gỗ",
      "côn kiến"
    ],
    "correctIndex": 1,
    "explanation": "\"c\" đi với a (cái), \"k\" đi với e (kéo) → \"cái kéo\"."
  },
  {
    "id": 34,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 4",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 4 | HK1] Chọn \"ng\" hoặc \"ngh\" điền vào chỗ trống: \"...ỉ hè\"",
    "options": [
      "ng",
      "ngh",
      "g",
      "gh"
    ],
    "correctIndex": 1,
    "explanation": "\"ngh\" đứng trước e, ê, i → \"nghỉ hè\"."
  },
  {
    "id": 35,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 5",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 5 | HK1] Điền \"ai\" hoặc \"ay\" vào chỗ trống: \"máy b...\"",
    "options": [
      "ai",
      "ay",
      "ao",
      "au"
    ],
    "correctIndex": 1,
    "explanation": "Từ viết đúng là \"máy bay\"."
  },
  {
    "id": 36,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 6",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 6 | HK1] Điền vần thích hợp: \"mặt tr...\"",
    "options": [
      "oi",
      "ôi",
      "ơi",
      "ui"
    ],
    "correctIndex": 2,
    "explanation": "Từ viết đúng là \"mặt trời\" (vần ơi)."
  },
  {
    "id": 37,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 7",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 7 | HK1] Từ nào dưới đây chứa vần \"âu\"?",
    "options": [
      "quả cau",
      "cây cầu",
      "ngôi sao",
      "rau cải"
    ],
    "correctIndex": 1,
    "explanation": "Tiếng \"cầu\" trong \"cây cầu\" chứa vần \"âu\"."
  },
  {
    "id": 38,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 8",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 8 | HK1] Chọn từ thích hợp điền vào câu: \"Bé rất ... ông bà.\"",
    "options": [
      "yêu thương",
      "khéo léo",
      "tươi cười",
      "xanh biếc"
    ],
    "correctIndex": 0,
    "explanation": "\"Bé rất yêu thương ông bà\" tạo thành câu có nghĩa tự nhiên."
  },
  {
    "id": 39,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 9",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 9 | HK1] Từ nào chứa vần \"ươi\"?",
    "options": [
      "quả chuối",
      "buổi sáng",
      "quả bưởi",
      "con suối"
    ],
    "correctIndex": 2,
    "explanation": "Tiếng \"bưởi\" trong \"quả bưởi\" chứa vần \"ươi\"."
  },
  {
    "id": 40,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 1",
    "exam": "Đề 10",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 10 | HK1] Đọc câu: \"Sáng sớm, chim chích chòe hót líu lo trên cành cây.\"\nChim chích chòe làm gì?",
    "options": [
      "Ngủ say",
      "Hót líu lo",
      "Kiếm sâu",
      "Xây tổ"
    ],
    "correctIndex": 1,
    "explanation": "Câu văn nêu rõ hoạt động của chim chích chòe là \"hót líu lo\"."
  },
  {
    "id": 41,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 11",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 11 | HK2] Từ nào dưới đây viết đúng chính tả?",
    "options": [
      "hòa bình",
      "huà bình",
      "xòa tay",
      "huy hịu"
    ],
    "correctIndex": 0,
    "explanation": "\"hòa bình\" (vần oa) là từ viết đúng chính tả."
  },
  {
    "id": 42,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 12",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 12 | HK2] Điền \"an\" hoặc \"at\" vào chỗ trống: \"b... tay\"",
    "options": [
      "an",
      "at",
      "ac",
      "ap"
    ],
    "correctIndex": 0,
    "explanation": "Từ viết đúng là \"bàn tay\"."
  },
  {
    "id": 43,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 13",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 13 | HK2] Điền \"op\" hoặc \"ot\" vào chỗ trống: \"ng... ngào\"",
    "options": [
      "op",
      "ot",
      "oc",
      "on"
    ],
    "correctIndex": 1,
    "explanation": "Từ viết đúng là \"ngọt ngào\"."
  },
  {
    "id": 44,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 14",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 14 | HK2] Từ nào chứa vần \"anh\"?",
    "options": [
      "ánh trăng",
      "cành cây",
      "bức tranh",
      "Cả \"cành cây\" và \"bức tranh\""
    ],
    "correctIndex": 3,
    "explanation": "Cả hai tiếng \"cành\" và \"tranh\" đều có vần \"anh\"."
  },
  {
    "id": 45,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 15",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 15 | HK2] Nhóm từ nào dưới đây chỉ người thân trong gia đình?",
    "options": [
      "bàn, ghế, bảng",
      "ông, bà, bố, mẹ",
      "mèo, chó, gà",
      "nắng, mưa, gió"
    ],
    "correctIndex": 1,
    "explanation": "\"ông, bà, bố, mẹ\" là nhóm từ chỉ người thân trong gia đình."
  },
  {
    "id": 46,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 16",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 16 | HK2] Sắp xếp các từ sau thành câu đúng: \"chăm / học / Bạn Nam / chỉ\"",
    "options": [
      "Bạn Nam học chăm chỉ.",
      "Học chăm chỉ bạn Nam.",
      "Chăm chỉ bạn Nam học.",
      "Bạn Nam chỉ chăm học."
    ],
    "correctIndex": 0,
    "explanation": "Câu đúng ngữ pháp và tự nhiên nhất là: \"Bạn Nam học chăm chỉ.\""
  },
  {
    "id": 47,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 17",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 17 | HK2] Từ nào dưới đây chỉ hiện tượng thiên nhiên?",
    "options": [
      "quyển vở",
      "cơn mưa",
      "bút chì",
      "cái cặp"
    ],
    "correctIndex": 1,
    "explanation": "\"cơn mưa\" là hiện tượng thiên nhiên; các từ còn lại là đồ dùng học tập."
  },
  {
    "id": 48,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 18",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 18 | HK2] Từ nào KHÔNG cùng nhóm với các từ còn lại?",
    "options": [
      "bút mực",
      "thước kẻ",
      "tẩy chì",
      "con mèo"
    ],
    "correctIndex": 3,
    "explanation": "\"con mèo\" là con vật, còn lại là đồ dùng học tập."
  },
  {
    "id": 49,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 19",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 19 | HK2] Câu nào viết ĐÚNG quy tắc viết hoa đầu câu và dấu chấm cuối câu?",
    "options": [
      "cây bàng tỏa bóng mát.",
      "Cây bàng tỏa bóng mát.",
      "Cây bàng tỏa bóng mát",
      "cây bàng tỏa bóng mát"
    ],
    "correctIndex": 1,
    "explanation": "Đầu câu phải viết hoa chữ cái đầu (\"Cây\") và cuối câu kể có dấu chấm (.)."
  },
  {
    "id": 50,
    "subject": "Tiếng Việt",
    "term": "Học kỳ 2",
    "exam": "Đề 20",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 20 | HK2] Đọc đoạn: \"Giờ ra chơi, sân trường rộn rã tiếng cười. Các bạn nhỏ cùng nhau nhảy dây và đá cầu.\"\nCác bạn nhỏ chơi gì vào giờ ra chơi?",
    "options": [
      "Đọc sách",
      "Nhảy dây và đá cầu",
      "Vẽ tranh",
      "Tưới cây"
    ],
    "correctIndex": 1,
    "explanation": "Đoạn văn nêu rõ: \"Các bạn nhỏ cùng nhau nhảy dây và đá cầu.\""
  },
  {
    "id": 51,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 21",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 21 | Cả năm] Chọn chữ cái thích hợp: \"...ế đá\"",
    "options": [
      "g",
      "gh",
      "ng",
      "ngh"
    ],
    "correctIndex": 1,
    "explanation": "\"gh\" đi với e, ê, i → \"ghế đá\"."
  },
  {
    "id": 52,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 22",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 22 | Cả năm] Từ nào chứa vần \"uyên\"?",
    "options": [
      "con thuyền",
      "khu vườn",
      "bông hoa",
      "cái bàn"
    ],
    "correctIndex": 0,
    "explanation": "Tiếng \"thuyền\" trong \"con thuyền\" chứa vần \"uyên\"."
  },
  {
    "id": 53,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 23",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 23 | Cả năm] Từ nào gần nghĩa với từ \"chăm chỉ\"?",
    "options": [
      "siêng năng",
      "lười biếng",
      "vui vẻ",
      "nhanh nhẹn"
    ],
    "correctIndex": 0,
    "explanation": "\"siêng năng\" có nghĩa gần với \"chăm chỉ\"."
  },
  {
    "id": 54,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 24",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 24 | Cả năm] Điền từ thích hợp: \"Mùa xuân, trăm hoa đua ...\"",
    "options": [
      "nở",
      "rụng",
      "héo",
      "ngủ"
    ],
    "correctIndex": 0,
    "explanation": "\"Mùa xuân, trăm hoa đua nở.\""
  },
  {
    "id": 55,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 25",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 25 | Cả năm] Bộ phận nào trả lời cho câu hỏi \"Ở đâu?\" trong câu: \"Đàn gà con kiếm mồi quanh vườn.\"",
    "options": [
      "Đàn gà con",
      "kiếm mồi",
      "quanh vườn",
      "gà con"
    ],
    "correctIndex": 2,
    "explanation": "\"quanh vườn\" chỉ địa điểm nên trả lời cho câu hỏi \"Ở đâu?\"."
  },
  {
    "id": 56,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 26",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 26 | Cả năm] Cuối câu hỏi \"Em đi học lúc mấy giờ...\" cần đặt dấu câu nào?",
    "options": [
      "Dấu chấm (.)",
      "Dấu chấm hỏi (?)",
      "Dấu phẩy (,)",
      "Dấu hai chấm (:)"
    ],
    "correctIndex": 1,
    "explanation": "Đây là câu hỏi nên cuối câu phải đặt dấu chấm hỏi (?)."
  },
  {
    "id": 57,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 27",
    "level": "Cơ bản",
    "prompt": "[Tiếng Việt - Đề 27 | Cả năm] Từ nào chỉ vẻ đẹp của bầu trời?",
    "options": [
      "trong xanh",
      "ngọt lịm",
      "thơm ngát",
      "cứng cáp"
    ],
    "correctIndex": 0,
    "explanation": "\"trong xanh\" dùng để tả bầu trời."
  },
  {
    "id": 58,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 28",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 28 | Cả năm] Chọn từ viết đúng chính tả:",
    "options": [
      "nắng ấm",
      "lắng ấm",
      "nắng ắm",
      "lắng ắm"
    ],
    "correctIndex": 0,
    "explanation": "\"nắng ấm\" viết đúng chuẩn chính tả."
  },
  {
    "id": 59,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 29",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 29 | Cả năm] Câu nào dưới đây nói về việc tốt em làm ở nhà?",
    "options": [
      "Em giúp mẹ quét nhà.",
      "Em vứt rác bừa bãi.",
      "Em đi học muộn.",
      "Em quên làm bài tập."
    ],
    "correctIndex": 0,
    "explanation": "\"Em giúp mẹ quét nhà.\" là việc làm tốt ở nhà."
  },
  {
    "id": 60,
    "subject": "Tiếng Việt",
    "term": "Cả năm",
    "exam": "Đề 30",
    "level": "Nâng cao",
    "prompt": "[Tiếng Việt - Đề 30 | Cả năm] Đọc đoạn: \"Cây bàng sân trường em tỏa bóng mát rượi. Giờ ra chơi, chúng em thường ngồi dưới gốc bàng trò chuyện vui vẻ.\"\nĐoạn văn nói về điều gì?",
    "options": [
      "Ích lợi và niềm vui dưới bóng cây bàng sân trường",
      "Cách trồng cây bàng",
      "Mùa đông cây bàng rụng lá",
      "Giờ học môn Toán"
    ],
    "correctIndex": 0,
    "explanation": "Đoạn văn tả cây bàng tỏa bóng mát và các bạn học sinh ngồi trò chuyện vui vẻ dưới gốc cây."
  },
  {
    "id": 61,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 1",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 1 | HK1] Chọn lời chào buổi sáng đúng: \"Good ____, Minh.\"",
    "options": [
      "morning",
      "book",
      "apple",
      "red"
    ],
    "correctIndex": 0,
    "explanation": "\"Good morning\" nghĩa là chào buổi sáng."
  },
  {
    "id": 62,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 2",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 2 | HK1] Chọn từ đúng điền vào câu: \"My name ____ Linh.\"",
    "options": [
      "am",
      "is",
      "are",
      "a"
    ],
    "correctIndex": 1,
    "explanation": "Cấu trúc giới thiệu tên: \"My name is + tên\"."
  },
  {
    "id": 63,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 3",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 3 | HK1] Từ nào bắt đầu bằng chữ cái \"B\"?",
    "options": [
      "apple",
      "ball",
      "cat",
      "dog"
    ],
    "correctIndex": 1,
    "explanation": "\"ball\" (quả bóng) bắt đầu bằng chữ cái B."
  },
  {
    "id": 64,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 4",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 4 | HK1] Tìm từ khác loại (Odd one out): fish, goat, hat, dog",
    "options": [
      "fish",
      "goat",
      "hat",
      "dog"
    ],
    "correctIndex": 2,
    "explanation": "\"hat\" là cái mũ (đồ vật), còn lại đều là con vật."
  },
  {
    "id": 65,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 5",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 5 | HK1] Từ \"green\" chỉ màu gì?",
    "options": [
      "Màu đỏ",
      "Màu xanh lá",
      "Màu vàng",
      "Màu xanh dương"
    ],
    "correctIndex": 1,
    "explanation": "\"green\" là màu xanh lá cây."
  },
  {
    "id": 66,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 6",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 6 | HK1] Số 4 trong tiếng Anh viết là:",
    "options": [
      "three",
      "four",
      "five",
      "two"
    ],
    "correctIndex": 1,
    "explanation": "4 là \"four\"."
  },
  {
    "id": 67,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 7",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 7 | HK1] Số đếm \"seven\" là số mấy?",
    "options": [
      "5",
      "6",
      "7",
      "8"
    ],
    "correctIndex": 2,
    "explanation": "\"seven\" là số 7."
  },
  {
    "id": 68,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 8",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 8 | HK1] Chọn từ đúng: \"I have two ____.\" (Bé có 2 quyển sách)",
    "options": [
      "book",
      "books",
      "red",
      "hello"
    ],
    "correctIndex": 1,
    "explanation": "Số lượng từ 2 trở lên dùng danh từ số nhiều \"books\"."
  },
  {
    "id": 69,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 9",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 9 | HK1] Câu mệnh lệnh \"Stand up\" có nghĩa là gì?",
    "options": [
      "Ngồi xuống",
      "Đứng lên",
      "Mở sách ra",
      "Gấp sách lại"
    ],
    "correctIndex": 1,
    "explanation": "\"Stand up\" nghĩa là đứng lên."
  },
  {
    "id": 70,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 1",
    "exam": "Đề 10",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 10 | HK1] Trả lời câu hỏi: \"What color is it?\"",
    "options": [
      "It's blue.",
      "My name is Nam.",
      "I'm seven.",
      "Hello!"
    ],
    "correctIndex": 0,
    "explanation": "\"What color is it?\" hỏi về màu sắc nên trả lời \"It's blue.\""
  },
  {
    "id": 71,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 11",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 11 | HK2] Từ \"mother\" có nghĩa là gì?",
    "options": [
      "Bố",
      "Mẹ",
      "Anh trai",
      "Chị gái"
    ],
    "correctIndex": 1,
    "explanation": "\"mother\" nghĩa là mẹ."
  },
  {
    "id": 72,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 12",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 12 | HK2] Sắp xếp chữ cái thành từ đúng chỉ quả bóng: l / b / a / l",
    "options": [
      "ball",
      "doll",
      "kite",
      "bike"
    ],
    "correctIndex": 0,
    "explanation": "b-a-l-l ghép thành \"ball\" (quả bóng)."
  },
  {
    "id": 73,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 13",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 13 | HK2] Con chim trong tiếng Anh là gì?",
    "options": [
      "cat",
      "dog",
      "bird",
      "fish"
    ],
    "correctIndex": 2,
    "explanation": "\"bird\" nghĩa là con chim."
  },
  {
    "id": 74,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 14",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 14 | HK2] Sắp xếp các từ thành câu đúng: can / I / run.",
    "options": [
      "I can run.",
      "Run I can.",
      "Can I run.",
      "I run can."
    ],
    "correctIndex": 0,
    "explanation": "\"I can run.\" (Tớ có thể chạy)."
  },
  {
    "id": 75,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 15",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 15 | HK2] Hoàn thành câu: \"I have two ____.\" (Tớ có hai con mắt)",
    "options": [
      "eye",
      "eyes",
      "nose",
      "mouth"
    ],
    "correctIndex": 1,
    "explanation": "Hai con mắt dùng dạng số nhiều \"eyes\"."
  },
  {
    "id": 76,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 16",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 16 | HK2] Từ nào chỉ đồ uống?",
    "options": [
      "apple",
      "banana",
      "milk",
      "pen"
    ],
    "correctIndex": 2,
    "explanation": "\"milk\" nghĩa là sữa (đồ uống)."
  },
  {
    "id": 77,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 17",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 17 | HK2] \"Look at the ____.\" (Nhìn ngôi sao kìa)",
    "options": [
      "star",
      "bag",
      "shoe",
      "desk"
    ],
    "correctIndex": 0,
    "explanation": "\"star\" nghĩa là ngôi sao."
  },
  {
    "id": 78,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 18",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 18 | HK2] \"Put on your ____.\" (Đội mũ của con vào)",
    "options": [
      "hat",
      "fish",
      "tree",
      "ten"
    ],
    "correctIndex": 0,
    "explanation": "\"hat\" là cái mũ."
  },
  {
    "id": 79,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 19",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 19 | HK2] Từ trái nghĩa với \"happy\" (vui vẻ) là:",
    "options": [
      "fine",
      "sad",
      "red",
      "big"
    ],
    "correctIndex": 1,
    "explanation": "\"sad\" (buồn) trái nghĩa với \"happy\" (vui)."
  },
  {
    "id": 80,
    "subject": "Tiếng Anh",
    "term": "Học kỳ 2",
    "exam": "Đề 20",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 20 | HK2] Trả lời câu hỏi: \"How are you?\"",
    "options": [
      "I'm fine, thank you.",
      "It's a cat.",
      "My name is Mai.",
      "Five books."
    ],
    "correctIndex": 0,
    "explanation": "\"I'm fine, thank you.\" là cách đáp lời chuẩn cho câu hỏi \"How are you?\"."
  },
  {
    "id": 81,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 21",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 21 | Cả năm] Tìm từ khác loại: red, yellow, sister, green",
    "options": [
      "red",
      "yellow",
      "sister",
      "green"
    ],
    "correctIndex": 2,
    "explanation": "\"sister\" là chị/em gái, còn lại là màu sắc."
  },
  {
    "id": 82,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 22",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 22 | Cả năm] Điền từ thích hợp: \"I ____ a new bag.\"",
    "options": [
      "is",
      "have",
      "am",
      "are"
    ],
    "correctIndex": 1,
    "explanation": "\"I have a new bag.\" (Tớ có một chiếc cặp mới)."
  },
  {
    "id": 83,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 23",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 23 | Cả năm] Tìm từ khác loại: banana, apple, dog, milk",
    "options": [
      "banana",
      "apple",
      "dog",
      "milk"
    ],
    "correctIndex": 2,
    "explanation": "\"dog\" là con vật, còn lại là đồ ăn/thức uống."
  },
  {
    "id": 84,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 24",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 24 | Cả năm] Điền từ thích hợp: \"This ____ my sister.\"",
    "options": [
      "is",
      "have",
      "am",
      "two"
    ],
    "correctIndex": 0,
    "explanation": "\"This is my sister.\" (Đây là chị/em gái của tớ)."
  },
  {
    "id": 85,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 25",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 25 | Cả năm] Điền mạo từ thích hợp: \"It's ____ blue hat.\"",
    "options": [
      "a",
      "an",
      "two",
      "is"
    ],
    "correctIndex": 0,
    "explanation": "\"It's a blue hat.\" (Đó là một chiếc mũ màu xanh dương)."
  },
  {
    "id": 86,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 26",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 26 | Cả năm] Sắp xếp các từ thành câu đúng: like / I / milk.",
    "options": [
      "I like milk.",
      "Like I milk.",
      "Milk I like.",
      "I milk like."
    ],
    "correctIndex": 0,
    "explanation": "\"I like milk.\" (Tớ thích sữa)."
  },
  {
    "id": 87,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 27",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 27 | Cả năm] Answer: \"What color is the sun?\" (Mặt trời màu gì?)",
    "options": [
      "It's yellow.",
      "It's blue.",
      "It's black.",
      "It's a book."
    ],
    "correctIndex": 0,
    "explanation": "Mặt trời màu vàng → \"It's yellow.\""
  },
  {
    "id": 88,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 28",
    "level": "Cơ bản",
    "prompt": "[Tiếng Anh - Đề 28 | Cả năm] Chọn động từ đúng: \"I can ____.\" (Tớ có thể nhảy)",
    "options": [
      "jump",
      "pen",
      "red",
      "ten"
    ],
    "correctIndex": 0,
    "explanation": "\"jump\" nghĩa là nhảy."
  },
  {
    "id": 89,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 29",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 29 | Cả năm] Chọn câu giới thiệu tuổi đúng của học sinh lớp 1:",
    "options": [
      "I'm six years old.",
      "I'm a blue bag.",
      "My name is green.",
      "It's a dog."
    ],
    "correctIndex": 0,
    "explanation": "\"I'm six years old.\" (Tớ 6 tuổi)."
  },
  {
    "id": 90,
    "subject": "Tiếng Anh",
    "term": "Cả năm",
    "exam": "Đề 30",
    "level": "Nâng cao",
    "prompt": "[Tiếng Anh - Đề 30 | Cả năm] Hoàn thành đoạn giới thiệu: \"Hello! My name is Hoa. I'm seven. I ____ cats.\"",
    "options": [
      "like",
      "is",
      "a",
      "red"
    ],
    "correctIndex": 0,
    "explanation": "\"I like cats.\" (Tớ thích mèo)."
  }
];
