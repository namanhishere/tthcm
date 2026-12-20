# Báo cáo lọc trùng câu hỏi TTHCM

## Kết quả

- **Nguồn:** 3 tệp CSV, **164** dòng câu hỏi.
- **Giữ lại:** **134** câu duy nhất.
- **Đã loại:** **30** dòng trùng thuộc **20** nhóm.
- **Dữ liệu cho web:** `data/questions.json` · **CSV đã lọc:** `data/questions.deduped.csv`

| Nguồn | Dòng gốc | Giữ lại | Loại |
|---|---:|---:|---:|
| `Quiz trên lớp của thầy PDA @ HK222.csv` | 60 | 45 | 15 |
| `Review_TT_HCM.csv` | 94 | 88 | 6 |
| `phan duy anh.csv` | 10 | 1 | 9 |
| **Tổng** | **164** | **134** | **30** |

## Phân bố theo chương / sub-chương

| Chương | Sub-chương | Tên sub-chương | Số câu |
|---|---|---|---:|
| 2 | 2.1 | Cơ sở hình thành TTHCM | 17 |
| 2 | 2.2 | Quá trình hình thành và phát triển TTHCM | 5 |
| 3 | 3.1 | TTHCM về độc lập dân tộc | 29 |
| 3 | 3.2 | TTHCM về CNXH và xây dựng CNXH ở Việt Nam | 27 |
| 3 | 3.3 | TTHCM về mối quan hệ giữa độc lập dân tộc và CNXH | 2 |
| 3 | 3.4 | Vận dụng TTHCM về độc lập dân tộc gắn liền với CNXH trong sự nghiệp cách mạng Việt Nam giai đoạn hiện nay | 1 |
| 4 | 4.1 | TTHCM về Đảng Cộng sản Việt Nam | 17 |
| 4 | 4.2 | TTHCM về Nhà nước của nhân dân, do nhân dân, vì nhân dân | 22 |
| 5 | 5.1 | TTHCM về đại đoàn kết toàn dân tộc | 13 |
| 6 | 6.1 | TTHCM về văn hóa | 1 |

Không có câu hỏi trong dữ liệu gốc cho: Chương 1, mục 2.3, mục 4.3, mục 5.2, mục 5.3, mục 6.2, mục 6.3, mục 6.4.

## Quy tắc lọc trùng

1. Chuẩn hoá khoảng trắng, dấu câu, hoa/thường và các lỗi gõ rõ ràng để so sánh nội dung câu hỏi.
2. Gộp một câu khi trùng nội dung câu hỏi **và** cùng bộ đáp án (kể cả khi đảo thứ tự đáp án hoặc khác vài từ/typo).
3. Mỗi nhóm giữ một bản đầy đủ, ít lỗi nhất; ưu tiên bản có sub-chương khớp outline môn học.
4. Giữ nguyên các câu chỉ gần nghĩa nhưng khác đề và/hoặc khác bộ đáp án (xem mục cuối).

## 20 nhóm câu trùng

| # | Câu hỏi (bản giữ) | Các bản ghi trùng | Bản giữ | Ghi chú |
|---:|---|---|---|---|
| 1 | Theo Hồ Chí Minh, đâu là nguồn động lực giữ vai trò quyết định trong xây dựng chủ nghĩa xã hội. | Q21<br>R4 | Q21 | Bản Review thiếu chữ “xã hội” ở cuối câu hỏi. |
| 2 | Theo Hồ Chí Minh, điểm giống nhau của chủ nghĩa xã hội và chủ nghĩa cộng sản là? | Q22<br>R1 | R1 | — |
| 3 | Trong tư tưởng Hồ Chí Minh, ai có vị trí tối thượng trong mọi cấu tạo quyền lực? | Q23<br>R3 | R3 | Lệch chương: Quiz 3.2 / Review 4.2 → giữ 4.2 (Nhà nước của nhân dân). |
| 4 | Theo Hồ Chí Minh, chỉ có chủ nghĩa xã hội mới bảo đảm cho những lợi ích cá nhân được. | Q24<br>R2 | Q24 | Bản Review ghi nhầm “các nhân”. |
| 5 | Theo Hồ Chí Minh, đâu là hình thức sở hữu tập thể của nhân dân lao động trong chủ nghĩa xã hội? | Q25<br>R6 | R6 | Bản Quiz ghi nhầm “alo động”. |
| 6 | Trong tư tưởng Hồ Chí Minh, đâu là tiền đề, là điều kiện tiên quyết để xây dựng chủ nghĩa xã hội? | Q30<br>R5 | R5 | Lệch chương: Quiz 3.2 / Review 3.3 → giữ 3.3 (quan hệ độc lập dân tộc – CNXH). |
| 7 | Theo Hồ Chí Minh, muốn đấu tranh thắng lợi, quần chúng nhân dân phải? | Q36<br>R17 | Q36 | Lệch chương: Quiz 3.1 / Review 4.1 → giữ 3.1; bản Review ghi nhầm “khoanh nhượng”. |
| 8 | Chọn phương án đúng, trong tư tưởng Hồ Chí Minh: | Q37<br>R20 | R20 | Hai bản đảo thứ tự đáp án. |
| 9 | Trong tư tưởng Hồ Chí Minh, lực lượng nào được xem là “ngòi nổ” cho các phong trào yêu nước bùng lên chống thực dân và tay sai? | Q39<br>R15 | Q39 | Lệch chương: Quiz 3.1 / Review 4.1 → giữ 3.1; sửa “Tri thức” → “Trí thức”. |
| 10 | Theo Hồ Chí Minh, sở dĩ giai cấp công nhân giữ vai trò lãnh đạo cách mạng vì? | Q40<br>R13 | Q40 | Lệch chương: Quiz 3.1 / Review 4.1 → giữ 3.1; bản Review ghi nhầm “dông đảo”. |
| 11 | Trong tư tưởng Hồ Chí Minh, đoàn kết gắn liền với | Q51<br>R21<br>P1 | R21 | — |
| 12 | Khái niệm “dân” và “nhân dân” trong tư tưởng Hồ Chí Minh được hiểu là? | Q52<br>R22<br>P2 | R22 | Bản Quiz/PDA ghi nhầm “kiểu bào”, “tri thức”. |
| 13 | Chọn phương án đúng: Theo tư tưởng Hồ Chí Minh: Đoàn kết là | Q53<br>R23<br>P3 | R23 | — |
| 14 | Trong tư tưởng Hồ Chí Minh, đâu là mẫu số chung để quy tụ các tầng lớp, giai cấp, đảng phái, dân tộc, tôn giáo vào mặt trận? | Q54<br>R24<br>P4 | R24 | Bản PDA ghi nhầm “đầu”, “đang phải”. |
| 15 | Theo Hồ Chí Minh, khối đại đoàn kết dân tộc chỉ có thể thực hiện bền chặt và lâu dài khi? | Q55<br>R25<br>P5 | R25 | Giữ bản Review đầy đủ; sửa “lòngg” → “lòng”. |
| 16 | Chọn phương án đúng trong các phương án sau theo lời dạy của Chủ tịch Hồ Chí Minh? | Q56<br>R26<br>P6 | R26 | Bản Quiz dùng “Hồ Chủ Tịch” và khác đáp án 4; bản PDA sai dấu ngoặc và “chiu”. |
| 17 | Trong tư tưởng Hồ Chí Minh, trong quá trình xây dựng khối đại đoàn kết toàn dân, phải đứng vững trên lập trường của giai cấp nào? | Q57<br>R27<br>P7 | R27 | — |
| 18 | Chọn phương án đúng nhất trong các phương án sau: Theo tư tưởng Hồ Chí Minh, sức mạnh dân tộc Việt Nam là gì? | Q58<br>R28<br>P8 | R28 | Bộ đáp án khác nhau giữa các bản; giữ bản Review đầy đủ (sửa “tốc” → “tố”, “Việt nam” → “Việt Nam”). Nên đối chiếu giáo trình. |
| 19 | Tên gọi nào dưới đây không phải là tên gọi của Mặt trận dân tộc thống nhất qua các thời kỳ? | Q59<br>R29<br>P9 | P9 | Bản Quiz ghi nhầm “giải phỏng”; bản Review ghi “tổ quốc” thường. |
| 20 | Theo Hồ Chí Minh, vị trí của Đảng Cộng sản Việt Nam trong Mặt trận dân tộc thống nhất là gì? | Q60<br>R30<br>P10 | R30 | Bản Quiz viết tắt ĐCSVN; bản PDA bị cắt “... ”. |

Ký hiệu: `Q` = Quiz trên lớp (PDA), `R` = Review_TT_HCM, `P` = phan duy anh; số là dòng dữ liệu (không tính dòng tiêu đề CSV).

## Chỉnh sửa nhỏ khi chuẩn hoá bản giữ lại

| Bản ghi | Cột | Trước | Sau |
|---|---|---|---|
| Q11 | câu hỏi | của của | của |
| Q31 | đáp án 1 | Nhóm tri thức | Nhóm trí thức |
| Q39 | đáp án 3 | Tri thức. | Trí thức. |
| Q40 | đáp án 1 | nông dân, tri thức | nông dân, trí thức |
| Q43 | câu hỏi | thay thể | thay thế |
| R12 | câu hỏi | quần chúung | quần chúng |
| R12 | đáp án 2 | các mạng | cách mạng |
| R25 | đáp án 2 | lòngg | lòng |
| R28 | câu hỏi | Việt nam | Việt Nam |
| R28 | đáp án 3 | tốc vật chất | tố vật chất |
| R39 | đáp án 2 | phong trào tri thức | phong trào trí thức |
| R56 | đáp án 3 | nhân nhân | nhân dân |
| R94 | đáp án 3 | Hiệp trương | Hiệp thương |

Ngoài ra, các câu giữ lại từ tệp Quiz được viết đầy đủ `HCM` → `Hồ Chí Minh`, bỏ khoảng trắng thừa trước `?`/`!` và gộp khoảng trắng lặp.

## Các câu gần nghĩa nhưng cố ý giữ lại

- **Q27 / R48:** Cùng học thuyết “Dân tộc, khoa học, đại chúng” nhưng một câu hỏi về tính chất nền văn hoá, một câu về phương châm xây dựng nền văn hoá XHCN; bộ đáp án khác.
- **Q47 / R73:** Cùng chủ đề biểu hiện bệnh quan liêu nhưng câu hỏi và bộ đáp án khác nhau.
- **R45 / R88:** Một câu hỏi “mục tiêu cao nhất”, một câu “mục tiêu tổng quát” của CNXH; bộ đáp án khác nhau.

## Lưu ý dữ liệu

- Câu `Q6` giữ nguyên ghi chú nguồn “(Không nhớ rõ 4 đáp án)”.
- Nhóm câu về “sức mạnh dân tộc Việt Nam” (`Q58` / `R28` / `P8`) có bộ đáp án khác nhau giữa các bản; bản giữ là `R28` (đã sửa lỗi gõ). Nên đối chiếu giáo trình nếu dùng để thi.
- Một số câu hỏi không thuộc nhóm trùng vẫn có thể lệch sub-chương so với outline; dữ liệu giữ nguyên nhãn gốc của bản được chọn.
