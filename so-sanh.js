/* Bảng so sánh những cặp hay nhầm (mục Ôn tập). */
window.COMPARE = [
  {
    icon: "🔁🎬", title: "Hiện tại đơn và hiện tại tiếp diễn", cols: ["Hiện tại đơn", "Hiện tại tiếp diễn"],
    rows: [["Dùng khi", "Thói quen, lịch cố định, sự thật", "Đang xảy ra ngay lúc nói, tạm thời"], ["Công thức", "S + V(s)", "S + am / is / are + V-ing"], ["Dấu hiệu", "always, usually, every day", "now, right now, Look!"]],
    ex: [["I {v:film} rooms {t:every week}.", "Tôi quay phòng mỗi tuần (thói quen)."], ["I {v:am filming} a room {t:now}.", "Tôi đang quay một phòng (ngay lúc này)."]],
    tip: "Hỏi: việc này <b>lặp lại</b> hay <b>đang diễn ra</b>? Lặp lại → hiện tại đơn. Đang diễn ra → tiếp diễn."
  },
  {
    icon: "⏪✅", title: "Quá khứ đơn và hiện tại hoàn thành", cols: ["Quá khứ đơn", "Hiện tại hoàn thành"],
    rows: [["Dùng khi", "Đã xong, có thời điểm rõ", "Không nói rõ lúc nào, kết quả còn tới giờ"], ["Công thức", "S + V2 / V-ed", "S + have / has + V3"], ["Dấu hiệu", "yesterday, last week, ago", "already, just, ever, since, for"]],
    ex: [["We {v:painted} the lobby {t:last month}.", "Tháng trước chúng tôi sơn sảnh."], ["We {v:have painted} the lobby.", "Chúng tôi đã sơn xong sảnh (giờ nó mới tinh)."]],
    tip: "Có <b>thời điểm cụ thể</b> trong quá khứ → quá khứ đơn. Không có, mà muốn nói kết quả bây giờ → hiện tại hoàn thành."
  },
  {
    icon: "🔮", title: "will và be going to", cols: ["will", "be going to"],
    rows: [["Dùng khi", "Quyết định ngay lúc nói, lời hứa, đoán", "Kế hoạch có sẵn, có dấu hiệu rõ"], ["Công thức", "S + will + V", "S + am / is / are going to + V"], ["Ví dụ tình huống", "Khách báo hết nước, mình nói ngay", "Đã mua gạch, tháng sau lát nền"]],
    ex: [["I{v:'ll bring} you a towel.", "Tôi sẽ mang khăn cho bạn (vừa quyết định)."], ["We{v:'re going to open} a new room {t:in March}.", "Tháng Ba chúng tôi sẽ mở thêm phòng mới (đã lên kế hoạch)."]],
    tip: "Chớp nhoáng → <b>will</b>. Đã chuẩn bị → <b>going to</b>."
  },
  {
    icon: "🅰️", title: "a / an và the", cols: ["a / an", "the"],
    rows: [["Dùng khi", "Một cái bất kỳ, nói lần đầu", "Cái cả hai đã biết, cái duy nhất"], ["Ví dụ", "a room, an hour", "the room, the sea"]],
    ex: [["We have {x:a} room with {x:a} balcony.", "Chúng tôi có một phòng có ban công."], ["{x:The} balcony faces {x:the} sea.", "Cái ban công đó nhìn ra biển."]],
    tip: "Lần đầu nhắc tới → a / an. Từ lần thứ hai → the."
  },
  {
    icon: "🚦", title: "must, should và can", cols: ["must / mustn't", "should / can"],
    rows: [["Nghĩa", "Bắt buộc / cấm", "Nên (khuyên) / được phép"], ["Mức độ", "Mạnh, như nội quy", "Nhẹ, như lời khuyên, cho phép"]],
    ex: [["Guests {v:mustn't smoke} in the rooms.", "Khách không được hút thuốc trong phòng."], ["You {v:should try} the seafood here.", "Bạn nên thử hải sản ở đây."]],
    tip: "Nội quy dùng <b>must</b>, gợi ý cho khách dùng <b>should</b>, cho phép dùng <b>can</b>."
  }
];
