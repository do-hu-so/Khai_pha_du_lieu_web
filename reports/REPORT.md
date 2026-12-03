# Báo cáo khai phá kho văn bản Phật giáo tiếng Việt
_Sinh tự động lúc 2026-12-03 13:52 bởi `python -m pipeline mine`_

## 1. Thống kê kho văn bản
| Chỉ số | Giá trị |
|---|---|
| Số văn bản | 384 |
| Số từ (token) | 591,672 |
| Kích thước từ vựng | 30,897 |
| Type/Token ratio | 0.0522 |
| Tỉ lệ từ ghép trong từ vựng | 0.8216 |
| Độ dốc Zipf | -1.192 |

### Theo nguồn
| Nguồn | Văn bản | Ký tự | Số từ TB |
|---|---|---|---|
| daophatngaynay | 94 | 1,837,209 | 1639.8 |
| langmai | 100 | 1,068,981 | 1379.6 |
| phatgiao | 99 | 976,090 | 1085.4 |
| vbeta | 91 | 2,124,084 | 2111.2 |

### Theo chủ đề
| Chủ đề | Văn bản | Ký tự |
|---|---|---|
| Kinh Nguyên thủy | 94 | 1,369,741 |
| Giáo lý căn bản | 46 | 550,035 |
| Lịch sử và văn hóa | 41 | 441,934 |
| Luận tạng | 40 | 1,634,011 |
| Kinh Đại thừa | 35 | 738,239 |
| Tụng niệm và nghi lễ | 31 | 117,167 |
| Đời sống | 28 | 261,136 |
| Luật tạng | 27 | 490,081 |
| Thiền và tu tập | 23 | 237,420 |
| Tin tức Phật sự | 10 | 63,876 |
| Đức Phật và chư Tổ | 9 | 102,724 |

![distribution](figures/stats_distribution.png)
![length](figures/stats_length_by_source.png)
![top_words](figures/stats_top_words.png)
![zipf](figures/stats_zipf.png)

**Từ ghép phổ biến:** đức phật, bồ tát, phật giáo, chúng sanh, thế giới, con người, giải thoát, bất khả thuyết, nhà vua, thực tập, trí tuệ, hạnh phúc, tu tập, khổ đau, thanh tịnh, tỳ khưu, khả năng, bạch thế tôn, câu chuyện, trở thành, việt nam, đệ tử, thế gian, vô thường, chánh niệm

**Cụm 2 từ phổ biến:** con đường, cúng dường, tu bậc, mọi người, người con, con trai, hơi thở, vị khất sĩ, chuyển hóa, quán chiếu, đảnh lễ, phật dạy, vị tỳ khưu, vị tu, bát nhã ba la mật, kinh phật, lời dạy, kể câu chuyện, người người, người tu

## 2. Trích xuất từ khóa (TF-IDF)
| Chủ đề | Từ khóa đặc trưng |
|---|---|
| Giáo lý căn bản | phật giáo, tài liệu, tâm, tứ, hiểu, trạo cử, truyền thống, giáo lý, cách, tu tập, giúp, thuật ngữ |
| Kinh Nguyên thủy | kinh, đức phật, dịch, sợ hãi, nuôi dưỡng, thức ăn, loại, khất sĩ, phổ môn, kinh bốn, video, hấp hối |
| Kinh Đại thừa | bồ tát, kinh, chúng sanh, phật, vô lượng, thế giới, chư phật, như lai, cõi, tướng, thanh tịnh, hoa |
| Luận tạng | ngài, tướng, luận, đáp, chúng sanh, phật, kệ, phá, phân biệt, vô, hỏi, thức |
| Luật tạng | phạm tội, tỳ khưu, ngươi, bèn, tội, bấy giờ, tăng, sự việc, pãcittiya, bảo, chế giới, phật |
| Lịch sử và văn hóa | đầu, phật giáo, chùa, đường, việt nam, thôi, thơ, thầy, nước, sáng tạo, chợt, mất |
| Thiền và tu tập | thở, thiền, hơi, chánh niệm, thực tập, quán, ý thức, tâm, phương pháp, khả năng, bước, ngồi thiền |
| Tin tức Phật sự | giáo hội, đại biểu, hội đồng trị sự, trung ương, phật giáo, việt nam, đại hội, toàn quốc, tổ chức, chùa, công tác, đề nghị |
| Tụng niệm và nghi lễ | nguyện, xin, bụt, nguyền, tam bảo, chiếu, lạy, bi, mọi, lòng, tịnh độ, nam mô |
| Đời sống | giúp, cách, nhìn, hạnh phúc, gia đình, lòng, cuộc sống, chuyện, khả năng, bảo vệ, nhận, gặp |
| Đức Phật và chư Tổ | phật, vua, ngài, đản sinh, đức phật, thầy, điên, giáo pháp, đức, tiếp tục, bệnh, ấn độ |

### Ví dụ từ khóa của từng văn bản
| Văn bản | Từ khóa |
|---|---|
| Bátnhã bala mậtđa | loa, sa, tự tính, hoại diệt, loạn, thực lục, zh, trần thái tông |
| Luận Tỳ Bà Sa | phật hiệu, quy mạng, hà sa, lui sụt, chiên đàn, cõi phật, hoa đức, bất thối |
| Con đường thánh thiện | vô sinh, tự tính, chánh kiến, tương tức, tờ, thèm khát, giấy, bùn |
| Tinh thần cứu thế của thanh niên tăng | anan, thanh niên, thiện tài, bi nguyện, vận động, chính nghĩa, nhân quần, đức văn thù |
| Sơ Tổ Thiền tông Việt Nam – Thiền sư Khương Tăng Hội | giao châu, kinh đô, tăng sĩ, đông ngô, trung tâm, pháp vân, thiền phái, lạc dương |
| Kinh Bát Nhã (giải nghĩa tiếng Việt từng câu, dễ hiểu nhất) | ba la, bát nhã, mật đa, yết đế, y bát nhã, diệc, đa cố, bồ đề tát |
| Niềm tin của một sinh viên và một buổi chiều ấm lòng ở chùa Phước Long | sư cô, sinh viên, tượng, phước long, cầu nối, thỉnh, lựa chọn, nắng |
| Luận Đại Trí Độ Tập II - Quyển 21. Phẩm thứ nhất Tiếp theo - 8 Bối Xả  | ngoại sắc, tưởng định, quán sắc, nhiếp tâm, bất tịnh, tứ thiền, sắc tướng, xương |

![Giáo lý căn bản](figures/wordcloud_Giáo_lý_căn_bản.png)
![Kinh Nguyên thủy](figures/wordcloud_Kinh_Nguyên_thủy.png)
![Kinh Đại thừa](figures/wordcloud_Kinh_Đại_thừa.png)
![Luận tạng](figures/wordcloud_Luận_tạng.png)
![Luật tạng](figures/wordcloud_Luật_tạng.png)
![Lịch sử và văn hóa](figures/wordcloud_Lịch_sử_và_văn_hóa.png)
![Thiền và tu tập](figures/wordcloud_Thiền_và_tu_tập.png)
![Tin tức Phật sự](figures/wordcloud_Tin_tức_Phật_sự.png)
![Tụng niệm và nghi lễ](figures/wordcloud_Tụng_niệm_và_nghi_lễ.png)
![Đời sống](figures/wordcloud_Đời_sống.png)
![Đức Phật và chư Tổ](figures/wordcloud_Đức_Phật_và_chư_Tổ.png)

## 3. Mô hình chủ đề LDA (10 topic, perplexity = 2122.15)
| Topic | Tỉ trọng | Từ tiêu biểu | Văn bản tiêu biểu |
|---|---|---|---|
| T0 | 0.0637 | sợ hãi, thức ăn, nuôi dưỡng, phổ môn, yếu tố, nhận thức, trưởng, cha mẹ, giả, mở | Kinh Bách Dụ: Trộm trâu; Kinh Bách Dụ: Thay mũi cho vợ |
| T1 | 0.0917 | ngài, bất khả thuyết, dịch, bộ, đức phật, bản, thời, hoa, câu, kệ | Ưng vô sở trụ nhi sinh kỳ tâm; Đại Tỳ-bà-sa luận (大毗婆沙论 Abhidharma-maha |
| T2 | 0.0953 | tầm, tứ, phật giáo, gặp, tu tập, ngồi, suy nghĩ, thanh niên, thực hành, tài liệu | Những công năng khi trì niệm Chú Dược Sư; Những ngày lễ Phật giáo bạn nên nhớ |
| T3 | 0.1052 | nước, sư, trà, viết, thầy, nhà, cây, chùa, đọc, chuyện | Sư cố Thanh Quý Chân Thật; Kinh Tăng Chi Bộ 1 - Chương I Một Pháp I |
| T4 | 0.1095 | bồ tát, chúng sanh, ngài, tu, rõ, ba la mật, vô, vô lượng, dẫn, tướng | Kinh Lương Hoàng Sám (Quyển 9); Luận Đại Trí Độ Tập II - Quyển 25. Phẩm  |
| T5 | 0.0477 | tỳ khưu, quán, phạm tội, tu, bậc, bỏ, ngươi, sanh, ngã, lìa | Phân tích giới Tỳ khưu (Tập 1) - Điều Pā; Phân Tích Giới Tỳ Khưu Tập 2 - 6.1.2. Đi |
| T6 | 0.0959 | đức phật, ngài, nhà vua, vua, câu chuyện, nhận, kể, bà, lòng, trở | Bản Sanh: truyện 501 tới 510 / Jataka Ta; Bản Sanh: truyện 471 tới 480 / Jataka Ta |
| T7 | 0.0915 | bạch thế tôn, thầy, thế tôn, vua, loại, hỏi, chỗ, bậc, liền, đại đức | Kinh Trường Bộ 2 - 17. Kinh Đại Thiện Ki; Kinh Tương Ưng 5 Đại Phẩm - Chương I Tươ |
| T8 | 0.0927 | phật giáo, đức phật, chùa, con người, việt nam, học, xã hội, đạo phật, giáo hội, ngài | Chùa Làng, Chùa Thị; Phật giáo trong biến đổi xã hội ở Trung  |
| T9 | 0.2067 | thầy, thực tập, mẹ, thở, bụt, giúp, hạnh phúc, chánh niệm, bước, ý thức | Chánh niệm là nền tảng cho những hành độ; Bài học đầu tiên về thực tập chánh niệm |

![lda](figures/lda_topics_vs_category.png)

## 4. Phân cụm văn bản (K-Means trên LSA, k=11)
Silhouette = **0.0802**, ARI so với nhãn chủ đề = **0.1619**, NMI = **0.3859**

| Cụm | Số VB | Chủ đề chính | Từ đặc trưng |
|---|---|---|---|
| 0 | 43 | Kinh Nguyên thủy | bụt, khất sĩ, thầy, kinh, ccc, tạng, xin, mọi |
| 1 | 30 | Lịch sử và văn hóa | chi, mẹ, ngô tằng giao, đầu, thôi, tâm minh, chàng, thay |
| 2 | 29 | Luận tạng | chúng sanh, tướng, sanh, sắc, đáp, thế gian, bồ tát, phật |
| 3 | 33 | Giáo lý căn bản | phật giáo, tài liệu, việt nam, giáo hội, truyền thống, hỗ trợ, giáo dục, cung cấp |
| 4 | 12 | Kinh Nguyên thủy | nhà vua, benares, câu chuyện, vua, vương quốc, tóm tắt, trai, đức hạnh |
| 5 | 28 | Kinh Nguyên thủy | phổ môn, kinh bốn, hấp hối, kinh độ người, khiếp, sợ hãi, thức ăn, nuôi dưỡng |
| 6 | 46 | Giáo lý căn bản | thực tập, bụt, có mặt, hạnh phúc, thở, giúp, niềm, chánh niệm |
| 7 | 41 | Kinh Nguyên thủy | video, đức phật, tỳ khưu, ngươi, nhà sư, in, kệ, bản |
| 8 | 72 | Luận tạng | phật, ngài, thành, tăng, đức phật, dùng, thầy, tự |
| 9 | 30 | Giáo lý căn bản | tứ, tầm, thuật ngữ, kiến thức, trạo cử, phong điều, vũ thuận, phật giáo |
| 10 | 20 | Kinh Nguyên thủy | thế tôn, sanh khởi, sung mãn, chánh, bất lợi, như tâm, phạm hạnh, sàvatthi |

![tsne](figures/clustering_tsne.png)
![sil](figures/clustering_silhouette.png)

## 5. Phân loại văn bản
### Bài toán: dự đoán `category` (375 văn bản, 10 lớp)
| Mô hình | CV macro-F1 | Test macro-F1 |
|---|---|---|
| Naive Bayes | 0.5684 ± 0.1064 | 0.6206 |
| Logistic Regression | 0.6359 ± 0.0622 | 0.6939 |
| Linear SVM | 0.6574 ± 0.0419 | 0.7324 |

Mô hình tốt nhất: **Linear SVM**

| Lớp | Precision | Recall | F1 | Support |
|---|---|---|---|---|
| Giáo lý căn bản | 0.636 | 0.778 | 0.7 | 9 |
| Kinh Nguyên thủy | 0.826 | 1.0 | 0.905 | 19 |
| Kinh Đại thừa | 0.75 | 0.857 | 0.8 | 7 |
| Luận tạng | 1.0 | 0.75 | 0.857 | 8 |
| Luật tạng | 1.0 | 0.8 | 0.889 | 5 |
| Lịch sử và văn hóa | 0.778 | 0.875 | 0.824 | 8 |
| Thiền và tu tập | 1.0 | 0.6 | 0.75 | 5 |
| Tin tức Phật sự | 0.667 | 1.0 | 0.8 | 2 |
| Tụng niệm và nghi lễ | 0.5 | 0.333 | 0.4 | 6 |
| Đời sống | 0.5 | 0.333 | 0.4 | 6 |

- **Giáo lý căn bản**: giáo lý, trạo cử, hiện tượng, vô ngã, sử, quy y, thượng đế, chủ nhật, bản chất, kiết
- **Kinh Nguyên thủy**: khất sĩ, vị + khất sĩ, video, kinh, vị, phạm hạnh, nhà sư, thế tôn, đức phật, thích minh châu
- **Kinh Đại thừa**: bồ tát, dơ + sạch, liên hoa, chư phật, dơ, sạch, thế giới + cõi, quán niệm, pháp hoa, pháp + hoa
- **Luận tạng**: luận, duy thức, tướng, bộ luận, đáp, ngài, phá, kệ, thuyết, hết thảy
- **Luật tạng**: phạm tội, tỳ khưu, tu + bậc, chế giới, vị + tỳ khưu, tội, pãcittiya, phạm tội + pãcittiya, sự việc, bèn
- **Lịch sử và văn hóa**: sáng tạo, thơ, trăng, bút, tuyết hoa, miền, trà, lượt, khách, phật giáo + trung quốc
- **Thiền và tu tập**: thiền, thở, phương pháp, ngồi thiền, bước + bước, phép + quán, ý thức, xã hội, khái niệm, con + chó
- **Tin tức Phật sự**: đại biểu, hội đồng trị sự, chương trình, lưu trữ, học viên, living, trung ương, phật giáo + việt nam, giáo hội, giáo hội + phật giáo
- **Tụng niệm và nghi lễ**: nguyền, nguyện, con + xin, xin, bụt, con + nguyền, tam bảo, an lành, ngày đêm, mọi + loài
- **Đời sống**: bảo vệ, tìm + nguyên nhân, phật pháp + cuộc sống, gia trì, trẻ, mẹ + mẹ, động vật, tự sát, hàng + triệu, giữ

![cm](figures/classification_category_confusion.png)

### Bài toán: dự đoán `source` (384 văn bản, 4 lớp)
| Mô hình | CV macro-F1 | Test macro-F1 |
|---|---|---|
| Naive Bayes | 0.9213 ± 0.0305 | 0.9084 |
| Logistic Regression | 0.9345 ± 0.0178 | 0.9228 |
| Linear SVM | 0.9411 ± 0.0303 | 0.9228 |

Mô hình tốt nhất: **Logistic Regression**

| Lớp | Precision | Recall | F1 | Support |
|---|---|---|---|---|
| daophatngaynay | 1.0 | 0.895 | 0.944 | 19 |
| langmai | 0.864 | 0.95 | 0.905 | 20 |
| phatgiao | 1.0 | 0.9 | 0.947 | 20 |
| vbeta | 0.85 | 0.944 | 0.895 | 18 |

- **daophatngaynay**: đức phật, video, mục, bản, ngài, nhà sư, chàng, tâm minh, tương tự, dịch
- **langmai**: bụt, thực tập, khất sĩ, có mặt, vị + khất sĩ, làng mai, chiếu, ccc, thương yêu, quán + chiếu
- **phatgiao**: tài liệu, phật giáo, hỗ trợ, phật giáo + cung cấp, phật giáo phi + lợi nhuận, ngân hàng + công thương, phật giáo phi, duy trì + mở rộng, xiển dương đạo phật + tuân, stk
- **vbeta**: phạm tội, bạch thế tôn, lợi ích, ví như, sanh, tỳ khưu, nhân duyên, bấy giờ, chỗ, nay

![cm](figures/classification_source_confusion.png)

## 6. Nhận dạng thực thể (mẫu 150 văn bản)
| Loại | Thực thể phổ biến |
|---|---|
| PER | Đức Phật (161), Phật (158), Ngài (134), Bồ Tát (75), Bụt (61), Tỳ-kheo (54), Xá Lợi Phất (50), Kinh (45), Tỷ-kheo (44), Tuân (34), Bát Nhã Ba La Mật (31), Sudinna Kalandaputta (30), Bạch Thế Tôn (29), Như Lai (27), Bồ Tát Quan Thế Âm (26) |
| LOC | Pháp (85), các Tỷ-kheo (71), Việt Nam (63), NHAU XIỂN DƯƠNG ĐẠO PHẬT (35), Bồ Tát (35), tài thí Xiển dương Đạo Pháp (31), Phật (29), Việt (25), tiếng Việt (24), Thánh đạo Tám (18), Trung Quốc (17), chư Phật (15), sức mạnh Quan Âm (12), Buông (11), đại đức Xá Lợi Phất (11) |
| ORG | A Nan (11), Ngài (3), Phật (3), GHPGVNTN (2), A Hàm (2), Nan-đà (2), Bồ Tát (2), Vacchagotta (1), Đức (1), Nước Chúa (1), Mục-kiền-liên (1), Nepal (1), Dulvā Vinaya (1), Tây Tạng (1), Dharmagupta (1) |

![ner](figures/ner_top_entities.png)
