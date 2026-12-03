# Kho văn bản Phật giáo tiếng Việt: số lượng, chủ đề và bộ câu hỏi
_Sinh tự động lúc 2026-12-03 14:18 bởi `python -m pipeline overview`_

## 1. Tổng quan
| Chỉ số | Giá trị |
|---|---|
| Số văn bản | 384 |
| Số đoạn (chunk) dùng cho RAG | 8,698 |
| Tổng số ký tự | 6,006,364 |
| Số nguồn (website) | 4 |
| Số chủ đề | 11 |
| Số câu hỏi mẫu | 88 |

## 2. Nguồn dữ liệu
| Nguồn | Văn bản | Ký tự |
|---|---|---|
| Làng Mai (langmai.org) | 100 | 1,068,981 |
| Cổng thông tin Phật giáo Việt Nam (phatgiao.org.vn) | 99 | 976,090 |
| Đạo Phật Ngày Nay (daophatngaynay.com) | 94 | 1,837,209 |
| Thư viện số hóa kinh sách Phật giáo (vbeta.vn) | 91 | 2,124,084 |

## 3. Các chủ đề
Mỗi văn bản thuộc đúng 1 trong 11 chủ đề (chia 3 nhóm). Chủ đề được gán bằng luật trong `config/categories.yaml`, xét lần lượt chuyên mục gốc/URL → tiêu đề → chuyên mục chung; sau đó toàn bộ kho được rà soát và hiệu chỉnh thủ công trong `config/category_overrides.yaml`. Kết quả: **330** văn bản gán bằng luật, **54** văn bản hiệu chỉnh thủ công.

| Nhóm | Chủ đề | Văn bản | % | langmai | phatgiao | daophatngaynay | vbeta | Đoạn |
|---|---|---|---|---|---|---|---|---|
| Kinh – Luật – Luận | Kinh Nguyên thủy | 94 | 24.5 | 22 | 20 | 33 | 19 | 2035 |
| Kinh – Luật – Luận | Kinh Đại thừa | 35 | 9.1 | 8 | 16 | 1 | 10 | 1056 |
| Kinh – Luật – Luận | Luật tạng | 27 | 7.0 | 0 | 0 | 0 | 27 | 695 |
| Kinh – Luật – Luận | Luận tạng | 40 | 10.4 | 0 | 0 | 15 | 25 | 2317 |
| Giáo lý và thực hành | Giáo lý căn bản | 46 | 12.0 | 11 | 25 | 6 | 4 | 791 |
| Giáo lý và thực hành | Thiền và tu tập | 23 | 6.0 | 9 | 3 | 7 | 4 | 352 |
| Giáo lý và thực hành | Tụng niệm và nghi lễ | 31 | 8.1 | 20 | 11 | 0 | 0 | 174 |
| Lịch sử – Văn hóa – Đời sống | Đức Phật và chư Tổ | 9 | 2.3 | 3 | 1 | 3 | 2 | 154 |
| Lịch sử – Văn hóa – Đời sống | Lịch sử và văn hóa | 41 | 10.7 | 14 | 4 | 23 | 0 | 648 |
| Lịch sử – Văn hóa – Đời sống | Đời sống | 28 | 7.3 | 12 | 12 | 4 | 0 | 385 |
| Lịch sử – Văn hóa – Đời sống | Tin tức Phật sự | 10 | 2.6 | 1 | 7 | 2 | 0 | 91 |
|  | **Tổng** | **384** | 100 | **100** | **99** | **94** | **91** | **8698** |

## 4. Mô tả từng chủ đề và bộ câu hỏi
Các câu hỏi ở mức cơ bản; mỗi câu được kiểm tra là có câu trả lời trong văn bản của kho. Cột *Hạng* là thứ hạng của văn bản chứa câu trả lời trong kết quả truy hồi lai Dense + BM25 (RRF) (1 = đứng đầu, – = không có trong top 10).

### 4.1. Kinh Nguyên thủy — 94 văn bản
Kinh tạng Pāli (Nikāya) và A-hàm: Kinh Trung Bộ, Trường Bộ, Tăng Chi, Tương Ưng, Kinh Pháp Cú, truyện Bản Sanh (Jātaka), Kinh Bách Dụ và các bài kinh ngắn Làng Mai dịch từ Pāli/Hán tạng.

Văn bản theo nguồn: daophatngaynay 33, langmai 22, phatgiao 20, vbeta 19.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Kinh Pháp Cú là gì? | Kinh Pháp Cú: Nguồn gốc, ý nghĩa và cách trì tụng | 1 |
| 2 | Ví dụ chiếc bè trong Kinh Người Bắt Rắn dạy điều gì? | Kinh Người Bắt Rắn | 1 |
| 3 | Vì sao tổ chức kết tập kinh điển lần thứ nhất? | Kết tập Kinh điển lần thứ nhất | 1 |
| 4 | Phép quán niệm hơi thở mang lại lợi ích gì? | Kinh Quán Niệm Hơi Thở | 1 |
| 5 | Angulimala là ai? | Angulimala: từ kẻ sát nhân hàng loạt trờ thành vị thánh | 1 |
| 6 | Truyện Trộm trâu trong Kinh Bách Dụ muốn nói điều gì? | Kinh Bách Dụ: Trộm trâu | 1 |
| 7 | Hải đảo tự thân nghĩa là gì? | Kinh Hải Đảo Tự Thân | 1 |
| 8 | Chuyện tiền thân con voi hiếu thảo với mẹ kể về điều gì? | Bản Sanh: truyện 451 tới 460 / Jataka Tales: Stories 451–460 | 1 |

### 4.2. Kinh Đại thừa — 35 văn bản
Kinh A Di Đà, Kim Cương, Bát Nhã Tâm Kinh, Pháp Hoa, Hoa Nghiêm, Duy Ma Cật, Phổ Môn, Địa Tạng, Vu Lan, Lăng Già… cùng các bài lược giải những bộ kinh này.

Văn bản theo nguồn: phatgiao 16, vbeta 10, langmai 8, daophatngaynay 1.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Bát Nhã Ba La Mật Đa nghĩa là gì? | Kinh Bát Nhã (giải nghĩa tiếng Việt từng câu, dễ hiểu nhất) | 1 |
| 2 | Vì sao cõi nước của Phật A Di Đà gọi là Cực Lạc? | Kinh A Di Đà | 1 |
| 3 | Vì sao Bồ Tát có tên là Quán Thế Âm? | Kinh Phổ Môn (tiếng Việt, dễ đọc dễ hiểu) | 1 |
| 4 | Kinh Kim Cương dạy Bồ Tát nên bố thí như thế nào? | Kinh Kim Cương Gươm Báu Cắt Ðứt Phiền Não | 1 |
| 5 | Vì sao Đức Phật nói kinh Vu Lan Bồn? | Lược giải Phật thuyết kinh Vu Lan Bồn (Việt dịch: Ns. Liên Nghiêm) | 1 |
| 6 | Kinh Địa Tạng dạy những điều cốt lõi nào? | Tông chỉ kinh Địa Tạng là gì? | 2 |
| 7 | Dụ đứa con bỏ nhà đi ăn xin trong kinh Pháp Hoa nói gì? | Pháp hoa thất dụ - Dụ thứ hai: Đứa con bỏ nhà đi ăn xin | 1 |
| 8 | Mười hạnh nguyện của Bồ Tát Phổ Hiền gồm những gì? | Kinh Mười Nguyện Phổ Hiền | 1 |

### 4.3. Luật tạng — 27 văn bản
Giới luật của người xuất gia: Luật Ma Ha Tăng Kỳ, Phân tích giới Tỳ khưu, Cương yếu giới luật.

Văn bản theo nguồn: vbeta 27.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Vì sao giới luật giúp Phật pháp tồn tại lâu dài? | Phân tích giới Tỳ khưu (Tập 1) - 1. CHƯƠNG VERAÑJĀ | 3 |
| 2 | Vì sao Đức Phật không chế giới ngay từ đầu? | Cương Yếu Giới Luật - Cương Yếu Giới Luật | 1 |
| 3 | Đức Phật chế giới nhằm những lợi ích gì? | Phân tích giới Tỳ khưu (Tập 1) - 2. CHƯƠNG PĀRĀJIKA | – |
| 4 | Tội Ba-la-di nghĩa là gì? | Luật Ma Ha Tăng Kỳ - Tập 1 - Quyển Thứ Ba : Phần Còn lại Của Giới Trộm Cắp | 1 |
| 5 | Vì sao Đức Phật chế giới không trộm cắp? | Luật Ma Ha Tăng Kỳ - Tập 1 - 2. Giới : Trộm Cắp | 1 |
| 6 | Vì sao Đức Phật chế giới cấm cố ý nói dối? | Phân Tích Giới Tỳ Khưu Tập 2 - 6. Chương Pàcittiya - 6.1. Phẩm Nói Dối | 3 |
| 7 | Vì sao người xuất gia không được nói lời mắng nhiếc? | Phân Tích Giới Tỳ Khưu Tập 2 - 6.1.2. Điều Học Về Nói Lời Mắng Nhiếc | 1 |
| 8 | Giới, Định, Tuệ liên quan với nhau như thế nào? | Cương Yếu Giới Luật - Lời Nói Đầu | 1 |

### 4.4. Luận tạng — 40 văn bản
Các bộ luận và tác giả luận: Thành Duy Thức, Đại Trí Độ, Trung Luận, Câu Xá, Tỳ Bà Sa, Thành Thật, Thắng Pháp (Abhidhamma), ngài Long Thọ, Thế Thân, Atisha.

Văn bản theo nguồn: vbeta 25, daophatngaynay 15.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | A-tỳ-đạt-ma (Abhidharma) nghĩa là gì? | Đại cương về Luận Câu Xá | 1 |
| 2 | Bồ Tát Long Thọ là ai? | Luận Tỳ Bà Sa | 1 |
| 3 | Trung Luận của ngài Long Thọ nói về điều gì? | Trung Luận - Phần 1: Dịch & Chú Thích 1. Lời Giới Thiệu | 1 |
| 4 | Ngài Thế Thân là ai? | Tác giả và tác phẩm Luận Câu Xá | 1 |
| 5 | Duy thức nghĩa là gì? | Luận Thành Duy Thức - 2. Nghĩa Chữ Thành Duy Thức | 1 |
| 6 | Ngài Atisha là ai? | Giác Ngộ Đạo Đăng Luận Của Atisha | 1 |
| 7 | Luận Đại Trí Độ giảng giải về điều gì? | Luận Đại Trí Độ Tập I - Lời Tựa - Lời Nói Đầu | 4 |
| 8 | Pháp môn Tịnh độ dựa trên những kinh luận nào? | Khảo cứu Tịnh Độ Luận của Thế Thân | 1 |

### 4.5. Giáo lý căn bản — 46 văn bản
Khái niệm Phật học nền tảng: Tam bảo và quy y, nghiệp và nhân quả, vô thường – vô ngã, Phật tánh, Trung đạo, năm giới; các bài hỏi – đáp kiến thức Phật học.

Văn bản theo nguồn: phatgiao 25, langmai 11, daophatngaynay 6, vbeta 4.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Đạo Phật là gì? | Phật học khái lược 1 - 1. Đạo Phật | 1 |
| 2 | Quy y Tam bảo là gì? | Phật học khái lược 1 - 4. Quy Y Tam Bảo | 1 |
| 3 | Nghiệp là gì? | Cầu an có thay đổi nghiệp không? | 4 |
| 4 | Tứ diệu đế gồm những gì? | Những lời dạy cốt lõi trong kinh Phước Đức (Maṅgala Sutta) | 7 |
| 5 | Bát chánh đạo gồm những gì? | Con đường thánh thiện | 2 |
| 6 | Năm giới của người Phật tử tại gia là gì? | Những lời dạy cốt lõi trong kinh Phước Đức (Maṅgala Sutta) | – |
| 7 | Phật tánh là gì? | Chúng sinh nào cũng có Phật tánh? | 1 |
| 8 | Phật giáo Nguyên thủy và Đại thừa khác nhau thế nào? | Phật tử sơ cơ nên biết: Sự khác nhau giữa Phật giáo Nguyên thủy và Phật giáo Đại thừa | 1 |

### 4.6. Thiền và tu tập — 23 văn bản
Thiền định, chánh niệm, quán niệm hơi thở, công án thiền và cách đưa sự tu tập vào đời sống.

Văn bản theo nguồn: langmai 9, daophatngaynay 7, vbeta 4, phatgiao 3.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Chánh niệm là gì? | Bài học đầu tiên về thực tập chánh niệm | 1 |
| 2 | Người mới bắt đầu nên ngồi thiền với tư thế thế nào? | Hướng dẫn Thiền căn bản | 3 |
| 3 | Thiền hành là gì? | Phép lạ là đi trên mặt đất | 1 |
| 4 | Quán sổ tức là gì? | Phật học khái lược 2 - 1. Quán Sổ Tức | 1 |
| 5 | Vì sao nên tu tập quán từ bi? | Phật học khái lược 2 - 3. Quán Từ Bi | 1 |
| 6 | Công án thiền là gì? | Vì sao thiền sư sử dụng công án? | 1 |
| 7 | Có cần đợi tâm bình lặng rồi mới tu tập không? | Hãy thực hành chánh niệm ngay khi tâm đang bất an | 1 |
| 8 | Mới thức dậy buổi sáng nên thực tập chánh niệm thế nào? | Hạnh phúc mỗi ngày | 1 |

### 4.7. Tụng niệm và nghi lễ — 31 văn bản
Bài tụng, sám nguyện, kệ thực tập của Làng Mai; cách tụng kinh, trì chú, chép kinh, văn khấn, văn tác bạch và các nghi thức ở chùa, tại gia.

Văn bản theo nguồn: langmai 20, phatgiao 11.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Trì niệm là gì? | Trì niệm là gì? | 1 |
| 2 | Tụng kinh là gì? | Kinh Phật gồm những kinh, chú nào? | 1 |
| 3 | Cầu siêu là gì? | Cách tụng kinh cầu siêu tại nhà các Phật tử cần biết | 1 |
| 4 | Ngày thập trai là những ngày nào? | Ngày thập trai tụng kinh được phước | 1 |
| 5 | Kinh Phổ Môn thường được tụng vào những dịp nào? | Hướng dẫn cách tụng và tải Kinh Phổ Môn | 1 |
| 6 | Chép kinh Vu Lan tại nhà cần chuẩn bị những gì? | Cách chép kinh Vu lan báo hiếu tại nhà | 1 |
| 7 | Trì chú Dược Sư có lợi ích gì? | Những công năng khi trì niệm Chú Dược Sư | 1 |
| 8 | Khi cơn giận nổi lên, nên làm gì để điều phục? | Ðiều phục cơn giận | 1 |

### 4.8. Đức Phật và chư Tổ — 9 văn bản
Cuộc đời Đức Phật Thích Ca (đản sinh, xuất gia, thành đạo, nhập Niết-bàn), Bồ tát, các vị Tổ sư và cao tăng.

Văn bản theo nguồn: daophatngaynay 3, langmai 3, vbeta 2, phatgiao 1.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Đức Phật Thích Ca đản sinh ở đâu? | Phật học khái lược 1 - 2. Lược Sử Đức Phật Thích-Ca-Mâu-Ni (Từ Đản Sinh Đến Thành Đạo) | 1 |
| 2 | Cha mẹ của Đức Phật là ai? | Phật học khái lược 1 - 2. Lược Sử Đức Phật Thích-Ca-Mâu-Ni (Từ Đản Sinh Đến Thành Đạo) | – |
| 3 | Vì sao Thái tử Tất-đạt-đa quyết định xuất gia? | Phật học khái lược 1 - 2. Lược Sử Đức Phật Thích-Ca-Mâu-Ni (Từ Đản Sinh Đến Thành Đạo) | 1 |
| 4 | Vì sao Đức Phật từ bỏ tu khổ hạnh và chọn con đường trung đạo? | Câu chuyện về cuộc đời Đức Phật | 1 |
| 5 | Đức Phật thành đạo dưới gốc cây gì? | Phật học khái lược 1 - 2. Lược Sử Đức Phật Thích-Ca-Mâu-Ni (Từ Đản Sinh Đến Thành Đạo) | 3 |
| 6 | Bài pháp đầu tiên của Đức Phật được giảng cho ai? | Phật học khái lược 1 - 3. Lược Sử Đức Phật Thích-Ca-Mâu-Ni (Từ ThànhĐạo Đến Niết-Bàn) | 1 |
| 7 | Đức Phật nhập Niết-bàn ở đâu? | Phật học khái lược 1 - 3. Lược Sử Đức Phật Thích-Ca-Mâu-Ni (Từ ThànhĐạo Đến Niết-Bàn) | 1 |
| 8 | Thiền sư Khương Tăng Hội là ai? | Sơ Tổ Thiền tông Việt Nam – Thiền sư Khương Tăng Hội | 1 |

### 4.9. Lịch sử và văn hóa — 41 văn bản
Lịch sử Phật giáo Việt Nam và thế giới, chùa chiền, lễ hội, nghệ thuật; văn học Phật giáo (thơ, truyện, điểm sách).

Văn bản theo nguồn: daophatngaynay 23, langmai 14, phatgiao 4.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Ai có công phục hưng Thiền phái Trúc Lâm vào thế kỷ XX? | Sự phát triển của Thiền phái Trúc Lâm từ thời Hậu Lê đến nửa cuối thế kỷ XX | 1 |
| 2 | Chùa làng có vai trò gì đối với người dân? | Chùa làng chùa thị | 1 |
| 3 | Phật giáo có những ngày lễ lớn nào trong năm? | Những ngày lễ Phật giáo bạn nên nhớ | 1 |
| 4 | Trà có vai trò gì trong nghi lễ của chùa Thiền tông? | Văn hóa trà trong sinh hoạt thiền môn qua tác phẩm Sắc tu Bách Trượng thanh quy | 1 |
| 5 | Năm giọt mật trong truyện cổ Phật giáo tượng trưng cho gì? | Năm giọt Mật | 1 |
| 6 | Trong truyện Nắm Hạt Trai, vì sao đạo sĩ A La im lặng chịu đòn? | Nắm Hạt Trai | 1 |
| 7 | Truyện Quỷ La Sát muốn nhắn nhủ điều gì? | Quỷ La Sát | 1 |
| 8 | Vì sao người Việt tổ chức giỗ Tổ Hùng Vương? | Giỗ tổ Hùng Vương | 1 |

### 4.10. Đời sống — 28 văn bản
Ứng dụng lời Phật dạy vào gia đình, công việc, xã hội: hiếu hạnh, hôn nhân, nuôi dạy con, bảo vệ sự sống và môi trường.

Văn bản theo nguồn: langmai 12, phatgiao 12, daophatngaynay 4.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Hai chữ "hằng thuận" trong lễ cưới ở chùa nghĩa là gì? | Lễ Hằng thuận: Khi tình yêu được soi sáng bởi trí tuệ và từ bi | 1 |
| 2 | Có nên giết gà, heo để cúng cầu an không? | Nghịch lý: Cầu an cho mình bằng... mạng chúng sinh khác! | 1 |
| 3 | Con cái chưa ngoan, cầu Phật gia hộ có giúp được không? | Con cái chưa ngoan, cầu Phật gia hộ có giúp ích gì không? | 1 |
| 4 | Làm sao bớt trạo cử khi dùng điện thoại, mạng xã hội? | Trạo cử trong đời sống số | 2 |
| 5 | Giới không sát sinh liên quan gì đến bảo vệ môi trường? | Tôn trọng sự sống | 1 |
| 6 | Cha mẹ già cần gì nhất ở con cái? | Vu lan nghĩ về tình mẫu tử | 1 |
| 7 | Vì sao Đức Phật khuyên đệ tử chấm dứt tranh cãi? | Lời khuyên đừng tranh cãi | 1 |
| 8 | Đức Phật dạy gì về việc đánh giá người qua vẻ bề ngoài? | Khi vẻ ngoài đánh lừa chúng ta | 1 |

### 4.11. Tin tức Phật sự — 10 văn bản
Tin hoạt động của Giáo hội Phật giáo Việt Nam, đại hội, sự kiện, thông báo, nhân vật.

Văn bản theo nguồn: phatgiao 7, daophatngaynay 2, langmai 1.

| # | Câu hỏi | Văn bản chứa câu trả lời | Hạng |
|---|---|---|---|
| 1 | Đại hội Phật giáo toàn quốc lần thứ X tổ chức ở đâu? | Đại hội Phật giáo toàn quốc lần thứ X có những hoạt động gì? | 1 |
| 2 | Giáo hội đề nghị tổ chức lễ Vu Lan như thế nào? | Giáo hội đề nghị tổ chức lễ Vu Lan trang nghiêm, tiết kiệm | 1 |
| 3 | Hòa thượng Thích Thị Quả là ai? | Hòa thượng Thích Thị Quả viên tịch | 1 |
| 4 | Living Gems của Làng Mai là gì? | Living Gems – Kho tàng pháp thoại Sư Ông Làng Mai | 1 |
| 5 | Tượng Phật của Tuấn Andrew Nguyễn ở New York tưởng nhớ điều gì? | Tượng Đức Phật cao gần 8 mét của Tuấn Nguyễn ra mắt giữa New York. | 1 |
| 6 | Các nữ tu Công giáo đến Pháp viện Minh Đăng Quang để làm gì? | Gần 100 nữ tu Học viện Thần học Liên dòng Mến Thánh Giá trải nghiệm thiền Phật giáo | 1 |
| 7 | Phật tử nên làm gì khi gặp tin sai lệch về Phật giáo trên mạng? | Phật tử Sơn Nam: Bảo vệ chính pháp là bảo vệ sự thật | 1 |
| 8 | Ai là Chủ tịch Hội đồng Trị sự Giáo hội Phật giáo Việt Nam? | Trung ương Giáo hội họp triển khai công tác tổ chức Đại hội Phật giáo Toàn quốc | 1 |

## 5. Đánh giá truy hồi trên bộ câu hỏi (88 câu)
Một câu được tính là tìm đúng nếu văn bản chứa câu trả lời nằm trong top-k văn bản truy hồi được.

### Theo phương pháp
| Phương pháp | Hit@1 | Hit@3 | Hit@5 | MRR@10 |
|---|---|---|---|---|
| BM25 | 0.67 | 0.864 | 0.909 | 0.773 |
| Dense | 0.841 | 0.943 | 0.955 | 0.892 |
| Hybrid (RRF) | 0.852 | 0.932 | 0.955 | 0.892 |

### Theo chủ đề (Hybrid (RRF))
| Chủ đề | Số câu | Hit@1 | Hit@3 | Hit@5 | MRR@10 |
|---|---|---|---|---|---|
| Kinh Nguyên thủy | 8 | 1.0 | 1.0 | 1.0 | 1.0 |
| Kinh Đại thừa | 8 | 0.875 | 1.0 | 1.0 | 0.938 |
| Luật tạng | 8 | 0.625 | 0.875 | 0.875 | 0.708 |
| Luận tạng | 8 | 0.875 | 0.875 | 1.0 | 0.906 |
| Giáo lý căn bản | 8 | 0.5 | 0.625 | 0.75 | 0.612 |
| Thiền và tu tập | 8 | 0.875 | 1.0 | 1.0 | 0.917 |
| Tụng niệm và nghi lễ | 8 | 1.0 | 1.0 | 1.0 | 1.0 |
| Đức Phật và chư Tổ | 8 | 0.75 | 0.875 | 0.875 | 0.792 |
| Lịch sử và văn hóa | 8 | 1.0 | 1.0 | 1.0 | 1.0 |
| Đời sống | 8 | 0.875 | 1.0 | 1.0 | 0.938 |
| Tin tức Phật sự | 8 | 1.0 | 1.0 | 1.0 | 1.0 |
