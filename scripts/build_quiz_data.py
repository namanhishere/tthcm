#!/usr/bin/env python3
"""Dựng dữ liệu quiz tĩnh từ 3 tệp CSV gốc.

Kết quả:
- data/questions.js          (dữ liệu cho web tĩnh)
- data/questions.deduped.csv (bộ câu hỏi đã lọc trùng, dễ mở bằng Excel)
- dedupe-report.md           (báo cáo lọc trùng)

Chạy: python3 scripts/build_quiz_data.py
"""
from __future__ import annotations

import csv
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

QUIZ_FILE = "Quiz trên lớp của thầy PDA @ HK222.csv"
REVIEW_FILE = "Review_TT_HCM.csv"
PDA_FILE = "phan duy anh.csv"

SOURCE_FILES = {
    "Q": QUIZ_FILE,
    "R": REVIEW_FILE,
    "P": PDA_FILE,
}
SOURCE_LABELS = {
    "Q": "Quiz trên lớp (PDA)",
    "R": "Review_TT_HCM",
    "P": "phan duy anh",
}
SOURCE_PRIORITY = {"Q": 0, "R": 1, "P": 2}

REQUIRED_COLUMNS = [
    "tên tài liệu",
    "chương",
    "câu hỏi",
    "đáp án 1",
    "đáp án 2",
    "đáp án 3",
    "đáp án 4",
    "số đáp án đúng",
]

# Outline môn học (theo danh mục người dùng cung cấp).
OUTLINE = {
    "1": {
        "title": "Khái niệm, đối tượng, phương pháp nghiên cứu và ý nghĩa học tập môn TTHCM",
        "subchapters": {
            "1.1": "Khái niệm TTHCM",
            "1.2": "Đối tượng nghiên cứu",
            "1.3": "Phương pháp nghiên cứu",
            "1.4": "Ý nghĩa của việc học tập môn học TTHCM",
        },
    },
    "2": {
        "title": "Cơ sở, quá trình hình thành và phát triển TTHCM",
        "subchapters": {
            "2.1": "Cơ sở hình thành TTHCM",
            "2.2": "Quá trình hình thành và phát triển TTHCM",
            "2.3": "Giá trị TTHCM",
        },
    },
    "3": {
        "title": "TTHCM về độc lập dân tộc và CNXH",
        "subchapters": {
            "3.1": "TTHCM về độc lập dân tộc",
            "3.2": "TTHCM về CNXH và xây dựng CNXH ở Việt Nam",
            "3.3": "TTHCM về mối quan hệ giữa độc lập dân tộc và CNXH",
            "3.4": "Vận dụng TTHCM về độc lập dân tộc gắn liền với CNXH trong sự nghiệp cách mạng Việt Nam giai đoạn hiện nay",
        },
    },
    "4": {
        "title": "TTHCM về Đảng CSVN và Nhà nước của nhân dân, do nhân dân, vì nhân dân",
        "subchapters": {
            "4.1": "TTHCM về Đảng Cộng sản Việt Nam",
            "4.2": "TTHCM về Nhà nước của nhân dân, do nhân dân, vì nhân dân",
            "4.3": "Vận dụng TTHCM vào công tác xây dựng Đảng và xây dựng Nhà nước",
        },
    },
    "5": {
        "title": "TTHCM về đại đoàn kết toàn dân tộc và đoàn kết quốc tế",
        "subchapters": {
            "5.1": "TTHCM về đại đoàn kết toàn dân tộc",
            "5.2": "TTHCM về đoàn kết quốc tế",
            "5.3": "Vận dụng TTHCM về đại đoàn kết (LMS gộp mục II & III)",
        },
    },
    "6": {
        "title": "TTHCM về văn hóa, đạo đức, con người",
        "subchapters": {
            "6.1": "TTHCM về văn hóa",
            "6.2": "TTHCM về đạo đức",
            "6.3": "TTHCM về con người",
            "6.4": "Vận dụng TTHCM về văn hóa, đạo đức, con người",
        },
    },
}

# 20 nhóm câu trùng đã rà soát thủ công (đối chiếu chuẩn hoá dấu câu + bộ đáp án).
# Khoá là (mã nguồn, số thứ tự dòng dữ liệu, không tính dòng tiêu đề CSV).
DUPLICATE_GROUPS = [
    {
        "records": [("Q", 21), ("R", 4)],
        "keep": ("Q", 21),
        "note": "Bản Review thiếu chữ “xã hội” ở cuối câu hỏi.",
    },
    {
        "records": [("Q", 22), ("R", 1)],
        "keep": ("R", 1),
        "note": "",
    },
    {
        "records": [("Q", 23), ("R", 3)],
        "keep": ("R", 3),
        "note": "Lệch chương: Quiz 3.2 / Review 4.2 → giữ 4.2 (Nhà nước của nhân dân).",
    },
    {
        "records": [("Q", 24), ("R", 2)],
        "keep": ("Q", 24),
        "note": "Bản Review ghi nhầm “các nhân”.",
    },
    {
        "records": [("Q", 25), ("R", 6)],
        "keep": ("R", 6),
        "note": "Bản Quiz ghi nhầm “alo động”.",
    },
    {
        "records": [("Q", 30), ("R", 5)],
        "keep": ("R", 5),
        "note": "Lệch chương: Quiz 3.2 / Review 3.3 → giữ 3.3 (quan hệ độc lập dân tộc – CNXH).",
    },
    {
        "records": [("Q", 36), ("R", 17)],
        "keep": ("Q", 36),
        "note": "Lệch chương: Quiz 3.1 / Review 4.1 → giữ 3.1; bản Review ghi nhầm “khoanh nhượng”.",
    },
    {
        "records": [("Q", 37), ("R", 20)],
        "keep": ("R", 20),
        "note": "Hai bản đảo thứ tự đáp án.",
    },
    {
        "records": [("Q", 39), ("R", 15)],
        "keep": ("Q", 39),
        "note": "Lệch chương: Quiz 3.1 / Review 4.1 → giữ 3.1; sửa “Tri thức” → “Trí thức”.",
    },
    {
        "records": [("Q", 40), ("R", 13)],
        "keep": ("Q", 40),
        "note": "Lệch chương: Quiz 3.1 / Review 4.1 → giữ 3.1; bản Review ghi nhầm “dông đảo”.",
    },
    {
        "records": [("Q", 51), ("R", 21), ("P", 1)],
        "keep": ("R", 21),
        "note": "",
    },
    {
        "records": [("Q", 52), ("R", 22), ("P", 2)],
        "keep": ("R", 22),
        "note": "Bản Quiz/PDA ghi nhầm “kiểu bào”, “tri thức”.",
    },
    {
        "records": [("Q", 53), ("R", 23), ("P", 3)],
        "keep": ("R", 23),
        "note": "",
    },
    {
        "records": [("Q", 54), ("R", 24), ("P", 4)],
        "keep": ("R", 24),
        "note": "Bản PDA ghi nhầm “đầu”, “đang phải”.",
    },
    {
        "records": [("Q", 55), ("R", 25), ("P", 5)],
        "keep": ("R", 25),
        "note": "Giữ bản Review đầy đủ; sửa “lòngg” → “lòng”.",
    },
    {
        "records": [("Q", 56), ("R", 26), ("P", 6)],
        "keep": ("R", 26),
        "note": "Bản Quiz dùng “Hồ Chủ Tịch” và khác đáp án 4; bản PDA sai dấu ngoặc và “chiu”.",
    },
    {
        "records": [("Q", 57), ("R", 27), ("P", 7)],
        "keep": ("R", 27),
        "note": "",
    },
    {
        "records": [("Q", 58), ("R", 28), ("P", 8)],
        "keep": ("R", 28),
        "note": "Bộ đáp án khác nhau giữa các bản; giữ bản Review đầy đủ (sửa “tốc” → “tố”, “Việt nam” → “Việt Nam”). Nên đối chiếu giáo trình.",
    },
    {
        "records": [("Q", 59), ("R", 29), ("P", 9)],
        "keep": ("P", 9),
        "note": "Bản Quiz ghi nhầm “giải phỏng”; bản Review ghi “tổ quốc” thường.",
    },
    {
        "records": [("Q", 60), ("R", 30), ("P", 10)],
        "keep": ("R", 30),
        "note": "Bản Quiz viết tắt ĐCSVN; bản PDA bị cắt “... ”.",
    },
]

# Các lỗi gõ rõ ràng trong bản được giữ lại (nguồn, dòng dữ liệu, cột, cũ, mới).
TEXT_FIXES = [
    ("Q", 11, "câu hỏi", "của của", "của"),
    ("Q", 31, "đáp án 1", "Nhóm tri thức", "Nhóm trí thức"),
    ("Q", 39, "đáp án 3", "Tri thức.", "Trí thức."),
    ("Q", 40, "đáp án 1", "nông dân, tri thức", "nông dân, trí thức"),
    ("Q", 43, "câu hỏi", "thay thể", "thay thế"),
    ("R", 12, "câu hỏi", "quần chúung", "quần chúng"),
    ("R", 12, "đáp án 2", "các mạng", "cách mạng"),
    ("R", 25, "đáp án 2", "lòngg", "lòng"),
    ("R", 28, "câu hỏi", "Việt nam", "Việt Nam"),
    ("R", 28, "đáp án 3", "tốc vật chất", "tố vật chất"),
    ("R", 39, "đáp án 2", "phong trào tri thức", "phong trào trí thức"),
    ("R", 56, "đáp án 3", "nhân nhân", "nhân dân"),
    ("R", 94, "đáp án 3", "Hiệp trương", "Hiệp thương"),
]

# Các cặp gần nghĩa nhưng khác đề/đáp án — cố ý giữ lại.
KEPT_BORDERLINE = [
    (
        ("Q", 27),
        ("R", 48),
        "Cùng học thuyết “Dân tộc, khoa học, đại chúng” nhưng một câu hỏi về tính chất nền văn hoá, một câu về phương châm xây dựng nền văn hoá XHCN; bộ đáp án khác.",
    ),
    (
        ("Q", 47),
        ("R", 73),
        "Cùng chủ đề biểu hiện bệnh quan liêu nhưng câu hỏi và bộ đáp án khác nhau.",
    ),
    (
        ("R", 45),
        ("R", 88),
        "Một câu hỏi “mục tiêu cao nhất”, một câu “mục tiêu tổng quát” của CNXH; bộ đáp án khác nhau.",
    ),
]


def read_sources():
    rows = {}
    for code, filename in SOURCE_FILES.items():
        path = ROOT / filename
        with path.open(encoding="utf-8-sig", newline="") as fh:
            reader = csv.DictReader(fh)
            missing = [c for c in REQUIRED_COLUMNS if c not in (reader.fieldnames or [])]
            if missing:
                raise ValueError(f"{filename}: thiếu cột {missing}")
            rows[code] = list(reader)
    return rows


def ref_label(key):
    code, row = key
    return f"{SOURCE_FILES[code]}:dòng {row + 1}"


def short_label(key):
    code, row = key
    return f"{code}{row}"


def clean_text(value):
    value = (value or "").replace("\u00a0", " ")
    value = re.sub(r"\s+", " ", value).strip()
    # Viết đầy đủ HCM khi đứng riêng (không đụng tới TTHCM/ĐCSVN...).
    value = re.sub(r"(?<![A-Za-zÀ-ỹ])HCM\b", "Hồ Chí Minh", value)
    # Bỏ khoảng trắng thừa trước ? và !.
    value = re.sub(r"\s+([?!])", r"\1", value)
    return value


def subchapter_key(sub):
    return tuple(int(part) for part in sub.split("."))


def main():
    sources = read_sources()
    total_source = sum(len(v) for v in sources.values())

    # Kiểm tra các nhóm trùng.
    seen = {}
    drop_keys = set()
    groups_by_key = {}
    for group in DUPLICATE_GROUPS:
        records = [tuple(r) for r in group["records"]]
        keep = tuple(group["keep"])
        if keep not in records:
            raise ValueError(f"keep {keep} không nằm trong records {records}")
        for key in records:
            if key in seen:
                raise ValueError(f"Bản ghi {key} xuất hiện ở 2 nhóm: {seen[key]} và {records}")
            seen[key] = records
        for key in records:
            if key != keep:
                drop_keys.add(key)
        for key in records:
            groups_by_key[key] = {"records": records, "keep": keep, "note": group["note"]}

    fixes_by_key = defaultdict(list)
    for code, row, col, old, new in TEXT_FIXES:
        fixes_by_key[(code, row)].append((col, old, new))

    kept = []
    fix_log = []
    for code in ("Q", "R", "P"):
        for row_num, raw in enumerate(sources[code], start=1):
            key = (code, row_num)
            if key in drop_keys:
                continue
            data = {k: raw[k] for k in REQUIRED_COLUMNS}
            for col, old, new in fixes_by_key.get(key, []):
                if old not in data[col]:
                    raise ValueError(f"Không tìm thấy '{old}' trong {ref_label(key)} [{col}]")
                data[col] = data[col].replace(old, new)
                fix_log.append((key, col, old, new))

            chapter = data["chương"].strip()
            if chapter not in OUTLINE[chapter.split(".")[0]]["subchapters"]:
                raise ValueError(f"{ref_label(key)}: chương/sub-chương lạ: {chapter}")
            main_chapter = chapter.split(".")[0]

            answer_raw = data["số đáp án đúng"].strip()
            if answer_raw not in {"1", "2", "3", "4"}:
                raise ValueError(f"{ref_label(key)}: số đáp án đúng lạ: {answer_raw}")
            answer = int(answer_raw) - 1

            question = clean_text(data["câu hỏi"])
            options = [clean_text(data[f"đáp án {k}"]) for k in range(1, 5)]
            if not question or any(not o for o in options):
                raise ValueError(f"{ref_label(key)}: câu hỏi/đáp án rỗng")
            if len({o.casefold() for o in options}) != 4:
                raise ValueError(f"{ref_label(key)}: đáp án trùng nhau: {options}")

            group = groups_by_key.get(key)
            refs = [ref_label(k) for k in group["records"]] if group else [ref_label(key)]
            kept.append(
                {
                    "source_code": code,
                    "row_num": row_num,
                    "chapter": main_chapter,
                    "subchapter": chapter,
                    "question": question,
                    "options": options,
                    "answer": answer,
                    "refs": refs,
                }
            )

    # Sắp xếp ổn định: theo sub-chương, rồi nguồn, rồi dòng gốc.
    kept.sort(
        key=lambda r: (
            subchapter_key(r["subchapter"]),
            SOURCE_PRIORITY[r["source_code"]],
            r["row_num"],
        )
    )

    if len(kept) + len(drop_keys) != total_source:
        raise ValueError(
            f"Không khớp tổng số dòng: giữ {len(kept)} + loại {len(drop_keys)} != {total_source}"
        )
    if len(kept) != 134:
        raise ValueError(f"Số câu giữ lại phải là 134, đang là {len(kept)}")
    if len({r["question"].casefold() for r in kept}) != len(kept):
        dupes = [q for q, n in Counter(r["question"].casefold() for r in kept).items() if n > 1]
        raise ValueError(f"Còn câu trùng sau khi lọc: {dupes[:5]}")

    # Gán id và dữ liệu chương.
    counts_by_sub = Counter(r["subchapter"] for r in kept)
    counts_by_chapter = Counter(r["chapter"] for r in kept)
    questions = []
    for idx, r in enumerate(kept, start=1):
        questions.append(
            {
                "id": f"q{idx:03d}",
                "chapter": r["chapter"],
                "subchapter": r["subchapter"],
                "question": r["question"],
                "options": r["options"],
                "answer": r["answer"],
                "sources": r["refs"],
            }
        )
        r["id"] = f"q{idx:03d}"

    active_chapters = []
    for chapter_num in sorted({r["chapter"] for r in kept}, key=int):
        chapter_info = OUTLINE[chapter_num]
        subs = []
        for sub_id, sub_title in chapter_info["subchapters"].items():
            if sub_id in counts_by_sub:
                subs.append(
                    {
                        "id": sub_id,
                        "title": sub_title,
                        "count": counts_by_sub[sub_id],
                    }
                )
        active_chapters.append(
            {
                "id": chapter_num,
                "title": chapter_info["title"],
                "count": counts_by_chapter[chapter_num],
                "subchapters": subs,
            }
        )

    source_stats = {
        code: {
            "file": filename,
            "label": SOURCE_LABELS[code],
            "total": len(sources[code]),
            "kept": sum(1 for r in kept if r["source_code"] == code),
            "removed": sum(1 for k in drop_keys if k[0] == code),
        }
        for code, filename in SOURCE_FILES.items()
    }

    empty_parts = []
    for chapter_id, info in OUTLINE.items():
        empty_subs = [s for s in info["subchapters"] if s not in counts_by_sub]
        if len(empty_subs) == len(info["subchapters"]):
            empty_parts.append(f"Chương {chapter_id}")
        else:
            empty_parts.extend(f"mục {s}" for s in empty_subs)

    data_payload = {
        "meta": {
            "title": "Ôn tập Tư tưởng Hồ Chí Minh",
            "totalSource": total_source,
            "totalUnique": len(kept),
            "removedDuplicates": len(drop_keys),
            "duplicateGroups": len(DUPLICATE_GROUPS),
            "chapterCount": len(active_chapters),
            "subchapterCount": len(counts_by_sub),
            "emptyTopics": empty_parts,
            "sources": source_stats,
        },
        "chapters": active_chapters,
        "questions": questions,
    }

    data_dir = ROOT / "data"
    data_dir.mkdir(exist_ok=True)

    # 1) JSON cho web (Vite bundle trực tiếp vào app React + MUI).
    json_path = data_dir / "questions.json"
    json_path.write_text(
        json.dumps(data_payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    # 2) CSV đã lọc trùng (giữ cột quen thuộc + id + nguồn).
    csv_path = data_dir / "questions.deduped.csv"
    with csv_path.open("w", encoding="utf-8-sig", newline="") as fh:
        writer = csv.writer(fh)
        writer.writerow(
            [
                "id",
                "chương",
                "câu hỏi",
                "đáp án 1",
                "đáp án 2",
                "đáp án 3",
                "đáp án 4",
                "số đáp án đúng",
                "nguồn",
            ]
        )
        for r in kept:
            writer.writerow(
                [
                    r["id"],
                    r["subchapter"],
                    r["question"],
                    *r["options"],
                    r["answer"] + 1,
                    "; ".join(r["refs"]),
                ]
            )

    # 3) Báo cáo lọc trùng.
    report_path = ROOT / "dedupe-report.md"
    lines = []
    lines.append("# Báo cáo lọc trùng câu hỏi TTHCM")
    lines.append("")
    lines.append("## Kết quả")
    lines.append("")
    lines.append(f"- **Nguồn:** {len(SOURCE_FILES)} tệp CSV, **{total_source}** dòng câu hỏi.")
    lines.append(f"- **Giữ lại:** **{len(kept)}** câu duy nhất.")
    lines.append(
        f"- **Đã loại:** **{len(drop_keys)}** dòng trùng thuộc **{len(DUPLICATE_GROUPS)}** nhóm."
    )
    lines.append("- **Dữ liệu cho web:** `data/questions.json` · **CSV đã lọc:** `data/questions.deduped.csv`")
    lines.append("")
    lines.append("| Nguồn | Dòng gốc | Giữ lại | Loại |")
    lines.append("|---|---:|---:|---:|")
    for code in ("Q", "R", "P"):
        st = source_stats[code]
        lines.append(f"| `{st['file']}` | {st['total']} | {st['kept']} | {st['removed']} |")
    lines.append(f"| **Tổng** | **{total_source}** | **{len(kept)}** | **{len(drop_keys)}** |")
    lines.append("")

    lines.append("## Phân bố theo chương / sub-chương")
    lines.append("")
    lines.append("| Chương | Sub-chương | Tên sub-chương | Số câu |")
    lines.append("|---|---|---|---:|")
    for ch in active_chapters:
        for sub in ch["subchapters"]:
            lines.append(f"| {ch['id']} | {sub['id']} | {sub['title']} | {sub['count']} |")
    lines.append("")
    if empty_parts:
        lines.append(
            "Không có câu hỏi trong dữ liệu gốc cho: " + ", ".join(empty_parts) + "."
        )
    lines.append("")

    lines.append("## Quy tắc lọc trùng")
    lines.append("")
    lines.append(
        "1. Chuẩn hoá khoảng trắng, dấu câu, hoa/thường và các lỗi gõ rõ ràng để so sánh nội dung câu hỏi."
    )
    lines.append(
        "2. Gộp một câu khi trùng nội dung câu hỏi **và** cùng bộ đáp án (kể cả khi đảo thứ tự đáp án hoặc khác vài từ/typo)."
    )
    lines.append(
        "3. Mỗi nhóm giữ một bản đầy đủ, ít lỗi nhất; ưu tiên bản có sub-chương khớp outline môn học."
    )
    lines.append(
        "4. Giữ nguyên các câu chỉ gần nghĩa nhưng khác đề và/hoặc khác bộ đáp án (xem mục cuối)."
    )
    lines.append("")

    lines.append("## 20 nhóm câu trùng")
    lines.append("")
    lines.append("| # | Câu hỏi (bản giữ) | Các bản ghi trùng | Bản giữ | Ghi chú |")
    lines.append("|---:|---|---|---|---|")
    kept_by_key = {(r["source_code"], r["row_num"]): r for r in kept}
    for i, group in enumerate(DUPLICATE_GROUPS, start=1):
        records = [tuple(x) for x in group["records"]]
        keep = tuple(group["keep"])
        q_text = kept_by_key[keep]["question"].replace("|", "\\|")
        rec_text = "<br>".join(short_label(k) for k in records)
        note = group["note"].replace("|", "\\|") or "—"
        lines.append(f"| {i} | {q_text} | {rec_text} | {short_label(keep)} | {note} |")
    lines.append("")
    lines.append(
        "Ký hiệu: `Q` = Quiz trên lớp (PDA), `R` = Review_TT_HCM, `P` = phan duy anh; số là dòng dữ liệu (không tính dòng tiêu đề CSV)."
    )
    lines.append("")

    lines.append("## Chỉnh sửa nhỏ khi chuẩn hoá bản giữ lại")
    lines.append("")
    lines.append("| Bản ghi | Cột | Trước | Sau |")
    lines.append("|---|---|---|---|")
    for key, col, old, new in fix_log:
        lines.append(
            f"| {short_label(key)} | {col} | {old.replace('|', '\\|')} | {new.replace('|', '\\|')} |"
        )
    lines.append("")
    lines.append(
        "Ngoài ra, các câu giữ lại từ tệp Quiz được viết đầy đủ `HCM` → `Hồ Chí Minh`, bỏ khoảng trắng thừa trước `?`/`!` và gộp khoảng trắng lặp."
    )
    lines.append("")

    lines.append("## Các câu gần nghĩa nhưng cố ý giữ lại")
    lines.append("")
    for a, b, reason in KEPT_BORDERLINE:
        ra = next((r for r in kept if (r["source_code"], r["row_num"]) == a), None)
        rb = next((r for r in kept if (r["source_code"], r["row_num"]) == b), None)
        if ra and rb:
            lines.append(f"- **{short_label(a)} / {short_label(b)}:** {reason}")
    lines.append("")

    lines.append("## Lưu ý dữ liệu")
    lines.append("")
    lines.append(
        "- Câu `Q6` giữ nguyên ghi chú nguồn “(Không nhớ rõ 4 đáp án)”."
    )
    lines.append(
        "- Nhóm câu về “sức mạnh dân tộc Việt Nam” (`Q58` / `R28` / `P8`) có bộ đáp án khác nhau giữa các bản; bản giữ là `R28` (đã sửa lỗi gõ). Nên đối chiếu giáo trình nếu dùng để thi."
    )
    lines.append(
        "- Một số câu hỏi không thuộc nhóm trùng vẫn có thể lệch sub-chương so với outline; dữ liệu giữ nguyên nhãn gốc của bản được chọn."
    )
    lines.append("")
    report_path.write_text("\n".join(lines), encoding="utf-8")

    print(
        f"OK: {total_source} dòng gốc → {len(kept)} câu unique "
        f"(loại {len(drop_keys)} dòng trong {len(DUPLICATE_GROUPS)} nhóm)."
    )
    for code in ("Q", "R", "P"):
        st = source_stats[code]
        print(f"  {st['label']}: {st['total']} → {st['kept']} (loại {st['removed']})")
    print("Đã ghi: data/questions.json, data/questions.deduped.csv, dedupe-report.md")


if __name__ == "__main__":
    main()
