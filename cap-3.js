/* CẤP 3 — TRUNG CẤP (B1). Cách viết xem đầu file cap-1.js */
window.CAP = window.CAP || [];
window.CAP.push({
  level: 3, name: "Trung cấp", code: "B1", color: "#3B6FC9",
  desc: "Hiện tại hoàn thành, bị động, câu điều kiện, mệnh đề quan hệ… Học xong là viết mô tả phòng và trả lời review chuyên nghiệp.",
  lessons: [
    {
      id: "c3-hien-tai-hoan-thanh", g: "thi", icon: "✅", title: "Hiện tại hoàn thành", en: "Present perfect",
      canDo: "Kể kinh nghiệm, việc đã làm xong tính tới giờ",
      when: "Việc đã xảy ra nhưng <b>không nói rõ lúc nào</b>, kết quả còn liên quan tới bây giờ; trải nghiệm (đã từng); hoặc kéo dài từ trước tới nay với <b>for / since</b>.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "have / has + V3"], ["o", "…"]], ex: "{s:My wife} {v:has decorated} {o:three rooms} {t:this month}.", vi: "Tháng này vợ tôi đã trang trí xong ba phòng." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "haven't / hasn't + V3"], ["o", "…"]], ex: "{s:We} {v:haven't received} {o:your payment} {t:yet}.", vi: "Chúng tôi chưa nhận được tiền thanh toán của bạn." },
        { k: "Câu hỏi", parts: [["v", "Have / Has"], ["s", "S"], ["v", "V3"], ["o", "…?"]], ex: "{v:Have} {s:you} {v:ever been} to Hoi An?", vi: "Bạn đã từng đến Hội An chưa?" }
      ],
      tl: { type: "pastnow", label: "Xảy ra hoặc bắt đầu từ trước, kết quả còn tới bây giờ" },
      ex: [
        { en: "{s:We} {v:have run} {o:this homestay} {t:since 2020}.", vi: "Chúng tôi điều hành homestay này từ năm 2020.", k: "p" },
        { en: "{s:I} {v:have just finished} {o:the room tour video}.", vi: "Tôi vừa làm xong video giới thiệu phòng.", k: "q" },
        { en: "{s:The kids} {v:have never seen} {o:snow}.", vi: "Các con chưa từng thấy tuyết.", k: "k" },
        { en: "{s:Over 500 guests} {v:have stayed} {t:with us}.", vi: "Hơn 500 khách đã ở chỗ chúng tôi.", k: "d" }
      ],
      use: [
        { en: "{s:I}{v:'ve sent} {o:you} {o:the address} {t:by WhatsApp}.", vi: "Tôi đã gửi địa chỉ cho bạn qua WhatsApp.", k: "d" },
        { en: "Thank you for your review! {s:We}{v:'ve fixed} {o:the shower} {t:already}.", vi: "Cảm ơn đánh giá của bạn! Chúng tôi đã sửa vòi sen rồi.", k: "n" },
        { en: "{v:Have} {s:you} {v:seen} {o:my keys}, honey?", vi: "Em có thấy chìa khóa của anh đâu không?", k: "v" }
      ],
      keys: [["already", "rồi"], ["just", "vừa mới"], ["yet", "chưa (cuối câu)"], ["ever", "đã từng"], ["never", "chưa bao giờ"], ["for five years", "được 5 năm"], ["since 2020", "từ năm 2020"]],
      mistakes: [
        { bad: "I have finished it yesterday.", good: "I finished it yesterday.", why: "Có thời điểm rõ (<b>yesterday</b>) thì dùng quá khứ đơn, không dùng have." },
        { bad: "We live here since 2020.", good: "We have lived here since 2020.", why: "Kéo dài từ trước tới giờ (<b>since</b>) → hiện tại hoàn thành." },
        { bad: "She has went to the market.", good: "She has gone to the market.", why: "Sau have / has dùng cột 3: go → went → <b>gone</b>." }
      ],
      tip: "Cầu nối quá khứ với hiện tại: <b>HAVE + V3</b>. Nói “đã… rồi / chưa / từng” mà không kèm thời điểm thì dùng thì này. Có yesterday, last, ago → quay về quá khứ đơn.",
      more: "<b>for</b> + khoảng thời gian (for 3 years), <b>since</b> + mốc (since Monday). V3 hay gặp: been, gone, done, seen, made, taken, bought, had, written, eaten.",
      quiz: [
        { t: "mc", q: "We ___ in this business for ten years.", opts: ["are", "have been", "were"], a: 1, why: "Kéo dài tới giờ + <b>for</b> → have been." },
        { t: "mc", q: "I ___ the photos to the guest yesterday.", opts: ["sent", "have sent", "have send"], a: 0, why: "Có <b>yesterday</b> → quá khứ đơn." },
        { t: "mc", q: "___ you ever stayed in a treehouse?", opts: ["Did", "Have", "Has"], a: 1, why: "Hỏi trải nghiệm với <b>ever</b> → Have." },
        { t: "fill", q: "My wife ___ the new curtains. (vừa làm xong: just / finish)", a: ["has just finished"], full: "My wife has just finished the new curtains.", why: "has + just + V3." },
        { t: "fill", q: "We haven't received your deposit ___.", a: ["yet"], why: "Phủ định “chưa” → <b>yet</b> cuối câu." },
        { t: "order", a: "Have you ever been to Da Lat?", why: "Have + you + ever + been …?" },
        { t: "err", s: "The kids have ate all the cake.", w: 3, fix: "eaten", why: "eat → ate → <b>eaten</b>." }
      ],
      apply: { task: "Viết 3 câu kể những gì homestay của bạn đã làm được tính tới giờ.", sample: ["We have welcomed guests from 20 countries.", "We have just opened a new garden room.", "My wife has redecorated every bedroom."] },
      kids: {
        explain: "“Have” + dạng đặc biệt của động từ dùng để kể việc con đã làm xong rồi, hoặc đã từng làm.",
        ex: ["I have finished my homework.", "I have seen a dolphin.", "Have you washed your hands?"],
        easy: "Bé rửa tay xong, hỏi “Have you washed your hands?” và giúp bé trả lời “Yes, I have!”.",
        hard: "Trò “Đã từng chưa?”: các con hỏi nhau “Have you ever…?” (eaten snails, flown on a plane…). Ai trả lời “Yes, I have” phải kể thêm 1 câu."
      }
    },
    {
      id: "c3-qua-khu-tiep-dien", g: "thi", icon: "⏸️", title: "Quá khứ tiếp diễn", en: "Past continuous",
      canDo: "Kể chuyện: đang làm gì thì việc khác xảy ra",
      when: "Việc <b>đang diễn ra</b> tại một lúc trong quá khứ. Thường có một việc ngắn xen vào (quá khứ đơn) với <b>when</b>, hoặc hai việc song song với <b>while</b>.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "was / were + V-ing"], ["o", "…"]], ex: "{s:I} {v:was filming} {o:the room} when the guests {v:arrived}.", vi: "Tôi đang quay phòng thì khách đến." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "wasn't / weren't + V-ing"]], ex: "{s:The air conditioner} {v:wasn't working} {t:last night}.", vi: "Tối qua máy lạnh không chạy." },
        { k: "Câu hỏi", parts: [["v", "Was / Were"], ["s", "S"], ["v", "V-ing?"]], ex: "{x:What} {v:were} {s:you} {v:doing} {t:at 8 p.m.}?", vi: "Lúc 8 giờ tối bạn đang làm gì?" }
      ],
      tl: { type: "pastint", label: "Việc dài đang diễn ra (vạch) thì việc ngắn xen vào (chấm)" },
      ex: [
        { en: "{s:My wife} {v:was cooking} while {s:I} {v:was cleaning} the rooms.", vi: "Vợ tôi nấu ăn trong lúc tôi dọn phòng.", k: "v" },
        { en: "{s:It} {v:was raining} when we {v:arrived} in Sa Pa.", vi: "Khi cả nhà tới Sa Pa thì trời đang mưa.", k: "l" },
        { en: "{s:The kids} {v:were sleeping} when the guests {v:knocked}.", vi: "Khách gõ cửa lúc các con đang ngủ.", k: "k" },
        { en: "{s:The drone} {v:was flying} over the beach when the battery {v:died}.", vi: "Flycam đang bay trên biển thì hết pin.", k: "q" }
      ],
      use: [
        { en: "Sorry I missed your call. {s:I} {v:was driving}.", vi: "Xin lỗi tôi lỡ cuộc gọi, lúc đó tôi đang lái xe.", k: "d" },
        { en: "{x:What} {v:were} {s:you} {v:doing} when the power went off?", vi: "Lúc cúp điện bạn đang làm gì?", k: "n" },
        { en: "{s:I} {v:was thinking} about you all day, honey.", vi: "Cả ngày anh cứ nghĩ về em.", k: "v" }
      ],
      keys: [["when", "khi (việc xen vào)"], ["while", "trong khi"], ["at 8 p.m. yesterday", "lúc 8 giờ tối qua"], ["all day yesterday", "cả ngày hôm qua"]],
      mistakes: [
        { bad: "I was film the room.", good: "I was filming the room.", why: "Thiếu đuôi <b>-ing</b>." },
        { bad: "They was waiting in the lobby.", good: "They were waiting in the lobby.", why: "They → <b>were</b>." },
        { bad: "While I cooked, the phone was ringing.", good: "While I was cooking, the phone rang.", why: "Việc dài (nấu ăn) dùng was + V-ing, việc ngắn xen vào (điện thoại reo) dùng quá khứ đơn." }
      ],
      tip: "Việc <b>DÀI</b> làm nền → <b>was / were + V-ing</b>. Việc <b>NGẮN</b> chen ngang → quá khứ đơn. “when” đứng trước việc ngắn, “while” đứng trước việc dài.",
      quiz: [
        { t: "mc", q: "I ___ the lobby when the guests arrived.", opts: ["cleaned", "was cleaning", "am cleaning"], a: 1, why: "Việc dài đang làm thì khách tới → <b>was cleaning</b>." },
        { t: "mc", q: "They ___ dinner at 7 p.m. yesterday.", opts: ["was having", "were having", "are having"], a: 1, why: "They + <b>were</b> + V-ing." },
        { t: "mc", q: "While my wife was shopping, I ___ the kids from school.", opts: ["was picking up", "am picking up", "pick up"], a: 0, why: "Hai việc song song với <b>while</b> → cả hai tiếp diễn." },
        { t: "fill", q: "The power went off while we ___ (watch) TV.", a: ["were watching"], why: "Việc dài → <b>were watching</b>." },
        { t: "fill", q: "The kids ___ (not / sleep) when I got home.", a: ["weren't sleeping", "were not sleeping"], why: "The kids → <b>weren't</b> + V-ing." },
        { t: "order", a: "What were you doing at nine last night?", why: "What + were + you + doing …?" },
        { t: "err", s: "I were taking photos when it started to rain.", w: 1, fix: "was", why: "I → <b>was</b>." }
      ],
      apply: { task: "Kể 3 câu về một sự cố đã xảy ra khi bạn đang làm việc ở homestay.", sample: ["I was filming the pool when it started to rain.", "My wife was checking in a guest when the power went off.", "We were cleaning the kitchen when a guest called."] },
      kids: {
        explain: "Con đang làm gì đó (đang chơi, đang ăn) thì có chuyện khác xảy ra. Việc “đang” dùng was hoặc were + ing.",
        ex: ["I was playing when Mom called me.", "We were eating when it rained.", "She was sleeping."],
        easy: "Chơi “đóng băng”: bé đang nhảy, bố hô “Stop!”, rồi nói “You were dancing!” để bé nhắc lại.",
        hard: "Mỗi con kể “Hôm qua lúc 7 giờ tối con đang làm gì?” bằng câu “At 7 p.m. I was…”. Ai nói đúng được chọn truyện tối nay."
      }
    },
    {
      id: "c3-bi-dong", g: "dac", icon: "🔄", title: "Câu bị động", en: "Passive voice",
      canDo: "Viết mô tả phòng, nội quy chuyên nghiệp",
      when: "Khi <b>việc được làm</b> quan trọng hơn ai làm: phòng được dọn, bữa sáng được phục vụ, ảnh được chụp. Hay dùng trong mô tả phòng, nội quy, quảng cáo.",
      formula: [
        { k: "Hiện tại", parts: [["s", "S"], ["v", "am / is / are + V3"], ["t", "(by …)"]], ex: "{s:The rooms} {v:are cleaned} {t:every day}.", vi: "Các phòng được dọn mỗi ngày." },
        { k: "Quá khứ", parts: [["s", "S"], ["v", "was / were + V3"], ["t", "(by …)"]], ex: "{s:This photo} {v:was taken} {t:by my wife}.", vi: "Bức ảnh này do vợ tôi chụp." },
        { k: "Tương lai, can, must", parts: [["s", "S"], ["v", "will / can / must + be + V3"]], ex: "{s:Breakfast} {v:can be served} {t:in your room}.", vi: "Bữa sáng có thể được phục vụ tại phòng." }
      ],
      pic: { e: "🧹 ➜ 🛏️✨", cap: "We clean the room → The room is cleaned (căn phòng được dọn)" },
      ex: [
        { en: "{s:Towels} {v:are changed} {t:every two days}.", vi: "Khăn được thay hai ngày một lần.", k: "p" },
        { en: "{s:The house} {v:was built} {t:in 1995} and {v:was renovated} {t:last year}.", vi: "Ngôi nhà được xây năm 1995 và cải tạo năm ngoái.", k: "c" },
        { en: "{s:All our videos} {v:are filmed} {t:with natural light}.", vi: "Mọi video của chúng tôi đều quay bằng ánh sáng tự nhiên.", k: "q" },
        { en: "{s:The kids} {v:were given} {o:prizes} {t:at school}.", vi: "Các con được nhận giải ở trường.", k: "k" }
      ],
      use: [
        { en: "{s:Breakfast} {v:is included} in the price.", vi: "Giá phòng đã bao gồm bữa sáng.", k: "p" },
        { en: "{s:Your room} {v:will be cleaned} {t:at 10 a.m.}", vi: "Phòng của bạn sẽ được dọn lúc 10 giờ.", k: "d" },
        { en: "{s:Smoking} {v:is not allowed} {t:inside}.", vi: "Không được hút thuốc trong nhà.", k: "p" },
        { en: "{s:The car} {v:was fixed} {t:this morning}, honey.", vi: "Xe sửa xong sáng nay rồi em.", k: "v" }
      ],
      keys: [["is included", "được bao gồm"], ["is provided", "được cung cấp"], ["was built", "được xây"], ["by", "bởi (ai)"], ["is not allowed", "không được phép"]],
      mistakes: [
        { bad: "Breakfast is include.", good: "Breakfast is included.", why: "Bị động cần cột 3: <b>included</b>." },
        { bad: "The room cleaned every day.", good: "The room is cleaned every day.", why: "Thiếu <b>is</b>. Tiếng Việt nói “phòng dọn mỗi ngày” không cần chữ “được”, tiếng Anh thì bắt buộc có be." },
        { bad: "This photo was took by me.", good: "This photo was taken by me.", why: "take → took → <b>taken</b>." }
      ],
      tip: "Công thức chung: <b>BE + V3</b>. Muốn đổi thì chỉ đổi “be” (is → was → will be), V3 giữ nguyên.",
      more: "Đổi câu: We clean the rooms → The rooms are cleaned (by us). Cái được làm lên đầu câu, động từ thành be + V3, người làm (nếu cần) đi sau <b>by</b>.",
      quiz: [
        { t: "mc", q: "Free Wi-Fi ___ in all rooms.", opts: ["provides", "is provided", "provided"], a: 1, why: "Wi-Fi “được cung cấp” → <b>is provided</b>." },
        { t: "mc", q: "This homestay ___ in 2019.", opts: ["was opened", "opened by", "is open"], a: 0, why: "Quá khứ bị động → <b>was opened</b>." },
        { t: "mc", q: "The sheets ___ every day.", opts: ["change", "are changed", "are change"], a: 1, why: "are + V3 <b>changed</b>." },
        { t: "fill", q: "Breakfast ___ (serve) from 7 to 10 a.m.", a: ["is served"], why: "Hiện tại bị động → <b>is served</b>." },
        { t: "fill", q: "The video ___ (film) by my wife last week.", a: ["was filmed"], why: "last week → <b>was filmed</b>." },
        { t: "order", a: "Pets are not allowed in the rooms.", why: "are not + allowed." },
        { t: "err", s: "Dinner is cook by my wife.", w: 2, fix: "cooked", why: "is + V3 <b>cooked</b>." }
      ],
      apply: { task: "Viết 3 câu mô tả homestay bằng bị động, như để đăng lên Booking hoặc Airbnb.", sample: ["Breakfast is included in the price.", "All rooms are cleaned daily.", "The house was renovated in 2025."] },
      kids: {
        explain: "Khi không cần biết ai làm, chỉ cần biết việc gì “được làm”, thì nói is hoặc was + dạng đặc biệt của động từ.",
        ex: ["The cake is made by Mom.", "The window was broken.", "The toys are put away."],
        easy: "Dọn đồ chơi xong, bố mẹ nói “The toys are put away!”, bé vỗ tay nhắc lại.",
        hard: "Đố vui: bố mẹ chỉ đồ vật trong nhà, các con nói “This phone is made in…”, “This picture was drawn by…”."
      }
    },
    {
      id: "c3-dieu-kien", g: "dac", icon: "🔀", title: "Câu điều kiện loại 0, 1, 2", en: "Conditionals",
      canDo: "Nói “nếu… thì…” với khách và với con",
      when: "Nói “nếu… thì…”. <b>Loại 0</b>: điều luôn đúng. <b>Loại 1</b>: có thể xảy ra ở tương lai. <b>Loại 2</b>: giả sử, không có thật ở hiện tại.",
      formula: [
        { k: "Loại 0: luôn đúng", parts: [["x", "If"], ["s", "S + V hiện tại"], ["s", "S + V hiện tại"]], ex: "If {s:you} {v:press} this button, {s:the light} {v:turns on}.", vi: "Bấm nút này thì đèn bật." },
        { k: "Loại 1: có thể xảy ra", parts: [["x", "If"], ["s", "S + V hiện tại"], ["s", "S + will + V"]], ex: "If it rains tomorrow, {s:we} {v:will take} {o:the kids} to the museum.", vi: "Nếu mai trời mưa, mình sẽ đưa các con đi bảo tàng." },
        { k: "Loại 2: giả sử", parts: [["x", "If"], ["s", "S + V quá khứ"], ["s", "S + would + V"]], ex: "If {s:I} {v:had} more money, {s:I} {v:would build} {o:a pool}.", vi: "Nếu có nhiều tiền hơn, tôi sẽ xây hồ bơi." }
      ],
      pic: { e: "☔ ➜ 🏛️", cap: "If it rains → we go to the museum. Nếu (điều kiện) → thì (kết quả)" },
      ex: [
        { en: "If {s:you} {v:book} for three nights, {s:we} {v:will give} {o:you} a 10% discount.", vi: "Nếu đặt 3 đêm, chúng tôi sẽ giảm 10%.", k: "d" },
        { en: "If {s:the light} {v:is} too strong, {s:I} {v:use} {o:a curtain}.", vi: "Nếu ánh sáng quá gắt, tôi dùng rèm (lần nào cũng vậy).", k: "q" },
        { en: "If {s:we} {v:had} a bigger garden, {s:my wife} {v:would plant} {o:more flowers}.", vi: "Nếu vườn rộng hơn, vợ tôi sẽ trồng thêm hoa.", k: "c" },
        { en: "If {s:you} {v:finish} your homework, {s:you} {v:can watch} {o:TV}.", vi: "Nếu làm xong bài tập, con được xem TV.", k: "k" }
      ],
      use: [
        { en: "If {s:you} {v:need} anything, just {v:call} me.", vi: "Nếu cần gì, cứ gọi tôi nhé.", k: "d" },
        { en: "If {s:you} {v:arrive} late, {s:I}{v:'ll leave} {o:the key} in the box.", vi: "Nếu bạn đến muộn, tôi sẽ để chìa khóa trong hộp.", k: "d" },
        { en: "If {s:I} {v:were} you, {s:I} {v:would visit} {o:the waterfall} early.", vi: "Nếu tôi là bạn, tôi sẽ đi thác thật sớm.", k: "l" },
        { en: "If {s:I} {v:won} the lottery, {s:I} {v:would take} {o:you} to Paris.", vi: "Nếu trúng số, anh sẽ đưa em đi Paris.", k: "v" }
      ],
      keys: [["If", "nếu"], ["will", "sẽ (loại 1)"], ["would", "sẽ (giả sử, loại 2)"], ["If I were you", "nếu tôi là bạn (lời khuyên)"], ["unless", "trừ khi"]],
      mistakes: [
        { bad: "If it will rain, we will stay home.", good: "If it rains, we will stay home.", why: "Vế có <b>If</b> không dùng will." },
        { bad: "If I have time, I would help you.", good: "If I have time, I will help you.", why: "Loại 1 dùng <b>will</b>. would đi với loại 2 (If I had…)." },
        { bad: "If I was you, I would rest.", good: "If I were you, I would rest.", why: "Câu khuyên chuẩn: <b>If I were you</b>." }
      ],
      tip: "Vế <b>IF</b> lùi một bước so với vế kết quả: <b>hiện tại → will</b> (có thể xảy ra), <b>quá khứ → would</b> (chỉ là tưởng tượng).",
      quiz: [
        { t: "mc", q: "If you ___ before 10 a.m., you can have breakfast.", opts: ["come", "will come", "came"], a: 0, why: "Vế If loại 1 dùng hiện tại → <b>come</b>." },
        { t: "mc", q: "If it ___ sunny tomorrow, we will go to the beach.", opts: ["is", "will be", "was"], a: 0, why: "Vế If không dùng will → <b>is</b>." },
        { t: "mc", q: "If I ___ a drone, I would film the whole village.", opts: ["have", "had", "will have"], a: 1, why: "Giả sử (loại 2) → quá khứ <b>had</b>." },
        { t: "fill", q: "If you need a taxi, I ___ (call) one for you.", a: ["will call", "'ll call"], why: "Loại 1 → <b>will call</b>." },
        { t: "fill", q: "If I were you, I ___ (take) a jacket.", a: ["would take", "'d take"], why: "Loại 2 → <b>would take</b>." },
        { t: "order", a: "If you have any questions, please call me.", why: "If + hiện tại, mệnh lệnh." },
        { t: "err", s: "If I was you, I would book early.", w: 2, fix: "were", why: "<b>If I were you</b>." }
      ],
      apply: { task: "Viết 3 câu “nếu… thì…” bạn có thể nhắn cho khách.", sample: ["If you arrive after 10 p.m., please call me.", "If you stay for a week, we will give you a discount.", "If you need a crib, we can prepare one."] },
      kids: {
        explain: "“If” là “nếu”. Nếu con làm A thì sẽ có B.",
        ex: ["If you are good, you will get a sticker.", "If it rains, we will stay home.", "If I were a bird, I would fly."],
        easy: "Hát và vỗ tay cùng bé: “If you're happy and you know it, clap your hands!”.",
        hard: "Trò tưởng tượng: mỗi con hoàn thành câu “If I were a superhero, I would…” và “If I had a dragon, I would…”."
      }
    },
    {
      id: "c3-menh-de-quan-he", g: "cau", icon: "🔗", title: "Mệnh đề quan hệ", en: "Relative clauses",
      canDo: "Mô tả người, phòng chi tiết trong một câu",
      when: "Nối hai câu thành một để <b>mô tả thêm</b> người hoặc vật: <b>who</b> (người), <b>which</b> (vật), <b>that</b> (cả hai), <b>where</b> (nơi chốn), <b>whose</b> (của ai).",
      formula: [
        { k: "Người", parts: [["o", "người"], ["x", "who"], ["v", "V …"]], ex: "This is {o:the guest} {x:who} {v:left} us a great review.", vi: "Đây là vị khách đã để lại đánh giá tuyệt vời." },
        { k: "Vật", parts: [["o", "vật"], ["x", "which / that"], ["v", "V …"]], ex: "We have {o:a room} {x:which} {v:faces} the sea.", vi: "Chúng tôi có một phòng nhìn ra biển." },
        { k: "Nơi chốn", parts: [["o", "nơi"], ["x", "where"], ["s", "S + V …"]], ex: "This is {o:the café} {x:where} {s:I} {v:met} my wife.", vi: "Đây là quán cà phê nơi tôi gặp vợ." }
      ],
      pic: { e: "🛏️ ＋ 🌊 ➜ 🛏️🔗🌊", cap: "a room + it faces the sea → a room which faces the sea" },
      ex: [
        { en: "The lamp {x:that} {s:my wife} {v:bought} is from Hoi An.", vi: "Cái đèn vợ tôi mua là từ Hội An.", k: "c" },
        { en: "I need {o:a camera} {x:which} {v:works} well in low light.", vi: "Tôi cần một máy ảnh chụp tốt trong thiếu sáng.", k: "q" },
        { en: "Our neighbor is {o:a man} {x:who} {v:runs} boat tours.", vi: "Hàng xóm chúng tôi là người làm tour thuyền.", k: "l" },
        { en: "Our son has {o:a teacher} {x:who} {v:loves} music.", vi: "Con trai tôi có một cô giáo rất yêu âm nhạc.", k: "k" }
      ],
      use: [
        { en: "The room {x:which} {v:has} a balcony is a bit more expensive.", vi: "Phòng có ban công đắt hơn một chút.", k: "p" },
        { en: "Guests {x:who} {v:arrive} after 10 p.m. should call us first.", vi: "Khách đến sau 10 giờ tối nên gọi trước.", k: "d" },
        { en: "This is the market {x:where} {s:you} {v:can buy} fresh seafood.", vi: "Đây là chợ nơi bạn có thể mua hải sản tươi.", k: "l" },
        { en: "Do you remember the restaurant {x:where} {s:we} {v:had} our first date?", vi: "Em còn nhớ nhà hàng nơi mình hẹn hò lần đầu không?", k: "v" }
      ],
      keys: [["who", "người"], ["which", "vật"], ["that", "người hoặc vật"], ["where", "nơi chốn"], ["whose", "của ai"]],
      mistakes: [
        { bad: "The guest which called me is from Japan.", good: "The guest who called me is from Japan.", why: "Người dùng <b>who</b>." },
        { bad: "This is the room where has a bathtub.", good: "This is the room which has a bathtub.", why: "Sau <b>where</b> phải có chủ ngữ (where we sleep). Động từ đứng ngay sau thì dùng <b>which</b>." },
        { bad: "The lamp that I bought it is gold.", good: "The lamp that I bought is gold.", why: "<b>that</b> đã thay cho the lamp, không thêm “it”." }
      ],
      tip: "Nhìn danh từ đứng trước: <b>NGƯỜI → who</b>, <b>VẬT → which</b>, <b>NƠI → where</b>. Không chắc thì dùng <b>that</b> cho người và vật.",
      quiz: [
        { t: "mc", q: "The woman ___ cleans our rooms is very kind.", opts: ["which", "who", "where"], a: 1, why: "Người → <b>who</b>." },
        { t: "mc", q: "This is the sofa ___ we bought last week.", opts: ["who", "where", "that"], a: 2, why: "Vật → <b>that</b> (hoặc which)." },
        { t: "mc", q: "Hoi An is the town ___ we spent our honeymoon.", opts: ["which", "where", "who"], a: 1, why: "Nơi chốn + có chủ ngữ “we” → <b>where</b>." },
        { t: "fill", q: "I have a friend ___ works at a big hotel.", a: ["who", "that"], why: "Người → <b>who</b>." },
        { t: "fill", q: "We need a lamp ___ gives warm light.", a: ["which", "that"], why: "Vật → <b>which</b>." },
        { t: "order", a: "This is the room which has the best view.", why: "the room + which + has …" },
        { t: "err", s: "The guest which booked Room 2 is late.", w: 2, fix: "who", why: "guest là người → <b>who</b>." }
      ],
      apply: { task: "Viết 3 câu giới thiệu phòng hoặc người trong homestay, mỗi câu có who, which hoặc where.", sample: ["We have a family room which has two big beds.", "My wife is the one who decorated all the rooms.", "The garden is the place where guests have breakfast."] },
      kids: {
        explain: "Dùng “who” để nói thêm về một người, “which” để nói thêm về một đồ vật.",
        ex: ["I have a friend who likes cats.", "This is the toy which I love.", "This is the park where we play."],
        easy: "Xem ảnh gia đình, bố mẹ nói “Show me the person who has glasses!”, bé chỉ đúng người.",
        hard: "Trò đố: “It is an animal which has a long neck.” Các con đoán, rồi tự ra câu đố bằng who hoặc which."
      }
    },
    {
      id: "c3-ving-to-v", g: "dac", icon: "🎯", title: "V-ing và to V", en: "Gerunds & infinitives",
      canDo: "Nói thích, muốn, định làm gì cho đúng dạng",
      when: "Hai động từ đi liền nhau thì động từ sau phải đổi dạng: có động từ đi với <b>V-ing</b> (enjoy, finish, mind, avoid…), có động từ đi với <b>to V</b> (want, need, plan, decide…).",
      formula: [
        { k: "Đi với V-ing", parts: [["v", "enjoy · finish · mind · avoid · keep"], ["v", "V-ing"]], ex: "{s:I} {v:enjoy taking} {o:photos} of the sunset.", vi: "Tôi thích chụp ảnh hoàng hôn." },
        { k: "Đi với to V", parts: [["v", "want · need · plan · decide · hope"], ["v", "to V"]], ex: "{s:We} {v:plan to open} {o:a new room} {t:next year}.", vi: "Chúng tôi dự định mở thêm phòng mới năm sau." },
        { k: "Sau giới từ: luôn V-ing", parts: [["x", "for · about · before · after"], ["v", "V-ing"]], ex: "Thank you {x:for} {v:choosing} our homestay.", vi: "Cảm ơn bạn đã chọn homestay của chúng tôi." }
      ],
      pic: { e: "❤️ ＋ ing · 🎯 ＋ to", cap: "Thích, đã xong, ngại → -ing. Muốn, cần, định → to" },
      ex: [
        { en: "{s:My wife} {v:loves decorating} {o:small spaces}.", vi: "Vợ tôi rất thích trang trí không gian nhỏ.", k: "c" },
        { en: "{s:I} {v:need to buy} {o:a new microphone}.", vi: "Tôi cần mua một chiếc micro mới.", k: "q" },
        { en: "{s:The guests} {v:decided to stay} {t:two more nights}.", vi: "Khách quyết định ở thêm hai đêm.", k: "d" },
        { en: "{s:The kids} {v:finished doing} {o:their homework} early.", vi: "Các con làm xong bài tập sớm.", k: "k" }
      ],
      use: [
        { en: "Would you {v:like to book} {o:a tour}?", vi: "Bạn có muốn đặt tour không?", k: "l" },
        { en: "Do you {v:mind waiting} {t:for ten minutes}?", vi: "Bạn có phiền đợi 10 phút không?", k: "n" },
        { en: "I {v:hope to see} {o:you} again soon.", vi: "Hy vọng sớm gặp lại bạn.", k: "d" },
        { en: "Let's {v:stop working} and go for a walk, honey.", vi: "Mình nghỉ làm rồi đi dạo đi em.", k: "v" }
      ],
      keys: [["enjoy + V-ing", "thích"], ["finish + V-ing", "làm xong"], ["mind + V-ing", "phiền"], ["want + to V", "muốn"], ["plan + to V", "dự định"], ["would like + to V", "muốn (lịch sự)"]],
      mistakes: [
        { bad: "I enjoy to film the sunset.", good: "I enjoy filming the sunset.", why: "<b>enjoy</b> + V-ing." },
        { bad: "We want opening a café.", good: "We want to open a café.", why: "<b>want</b> + to V." },
        { bad: "Thank you for choose us.", good: "Thank you for choosing us.", why: "Sau giới từ (<b>for</b>) dùng V-ing." }
      ],
      tip: "Việc <b>đang có, đã xong</b> (thích, xong, ngại) → <b>-ing</b>. Việc <b>hướng tới tương lai</b> (muốn, cần, định, hy vọng) → <b>to</b>. Sau giới từ luôn là -ing.",
      more: "Một số động từ đi được cả hai: like, love, start, begin (I like swimming = I like to swim). Riêng stop: stop smoking (bỏ hút thuốc), stop to smoke (dừng lại để hút).",
      quiz: [
        { t: "mc", q: "My wife enjoys ___ flowers.", opts: ["to arrange", "arranging", "arrange"], a: 1, why: "<b>enjoy</b> + V-ing." },
        { t: "mc", q: "We need ___ more towels.", opts: ["buying", "to buy", "buy"], a: 1, why: "<b>need</b> + to V." },
        { t: "mc", q: "Thank you for ___ with us.", opts: ["staying", "to stay", "stay"], a: 0, why: "Sau <b>for</b> → V-ing." },
        { t: "fill", q: "Would you like ___ (try) our homemade coffee?", a: ["to try"], why: "<b>would like</b> + to V." },
        { t: "fill", q: "I finished ___ (edit) the video last night.", a: ["editing"], why: "<b>finish</b> + V-ing." },
        { t: "order", a: "We are planning to visit Hoi An.", why: "plan + to V." },
        { t: "err", s: "I hope seeing you again soon.", w: 2, fix: "to see", why: "<b>hope</b> + to V." }
      ],
      apply: { task: "Viết 3 câu về sở thích và kế hoạch của bạn, dùng enjoy, want, plan.", sample: ["I enjoy filming beautiful rooms.", "We want to open a second homestay.", "My wife plans to learn interior design online."] },
      kids: {
        explain: "Sau “thích” (like, enjoy) thêm “ing”, sau “muốn” (want) thêm “to”.",
        ex: ["I like swimming.", "I want to eat pizza.", "I enjoy drawing."],
        easy: "Hỏi bé “Do you like dancing?”, bé nhảy và nói “I like dancing!”.",
        hard: "Mỗi con nói 3 câu “I enjoy…” và 3 câu “I want to…”. Ai sai dạng thì nhường lượt."
      }
    },
    {
      id: "c3-gian-tiep", g: "cau", icon: "🗣️", title: "Câu gián tiếp", en: "Reported speech",
      canDo: "Thuật lại lời khách cho vợ hoặc nhân viên",
      when: "Kể lại lời người khác nói. Thường <b>lùi thì một bậc</b> (is → was, will → would) và <b>đổi đại từ</b> cho đúng người kể.",
      formula: [
        { k: "Câu kể", parts: [["s", "S"], ["v", "said (that)"], ["s", "S + V lùi thì"]], ex: "{s:The guest} {v:said} that {s:the room} {v:was} very clean.", vi: "Khách nói rằng phòng rất sạch." },
        { k: "Câu hỏi", parts: [["s", "S"], ["v", "asked"], ["x", "if / where / when…"], ["s", "S + V"]], ex: "{s:She} {v:asked} if {s:we} {v:had} {o:a baby cot}.", vi: "Cô ấy hỏi mình có cũi em bé không." },
        { k: "Lời nhờ", parts: [["s", "S"], ["v", "asked / told"], ["o", "người"], ["v", "to V"]], ex: "{s:He} {v:asked} {o:me} {v:to call} {o:a taxi}.", vi: "Anh ấy nhờ tôi gọi taxi." }
      ],
      pic: { e: "🗣️ ➜ 👂 ➜ 💬", cap: "“The room is clean.” → He said the room was clean." },
      ex: [
        { en: "{s:The couple} {v:said} that {s:they} {v:loved} {o:the garden}.", vi: "Cặp đôi nói họ rất thích khu vườn.", k: "d" },
        { en: "{s:A guest} {v:told} {o:me} that {s:the shower} {v:wasn't working}.", vi: "Một khách báo với tôi là vòi sen bị hỏng.", k: "n" },
        { en: "{s:The photographer} {v:said} {s:he} {v:would come} {t:on Friday}.", vi: "Thợ chụp ảnh nói anh ấy sẽ đến thứ Sáu.", k: "q" },
        { en: "{s:Our daughter} {v:said} {s:she} {v:was} hungry.", vi: "Con gái nói con đói.", k: "k" }
      ],
      use: [
        { en: "Honey, {s:the guests} {v:said} {s:they} {v:would arrive} {t:at 9}.", vi: "Em ơi, khách nói 9 giờ họ sẽ tới.", k: "v" },
        { en: "{s:The guest in Room 3} {v:asked} if {s:we} {v:could clean} the room now.", vi: "Khách phòng 3 hỏi mình dọn phòng bây giờ được không.", k: "d" },
        { en: "{s:They} {v:asked} {o:us} {v:to book} {o:a boat tour}.", vi: "Họ nhờ mình đặt tour thuyền.", k: "l" }
      ],
      keys: [["said", "đã nói"], ["told me", "đã bảo tôi"], ["asked if", "hỏi có… không"], ["is → was", "lùi thì"], ["will → would", "lùi thì"], ["can → could", "lùi thì"]],
      mistakes: [
        { bad: "He said me that he was tired.", good: "He told me that he was tired.", why: "“Nói với ai” dùng <b>told</b> + người. said không có người đứng ngay sau." },
        { bad: "She asked where was the bathroom.", good: "She asked where the bathroom was.", why: "Câu hỏi gián tiếp không đảo: where + chủ ngữ + động từ." },
        { bad: "He said he will come tomorrow.", good: "He said he would come tomorrow.", why: "Lùi thì: will → <b>would</b>." }
      ],
      tip: "Kể lại = <b>lùi một bước về quá khứ</b>: am / is → was, are → were, will → would, can → could. “Nói VỚI ai” → told; chỉ “nói” → said.",
      quiz: [
        { t: "mc", q: "The guest ___ me that the Wi-Fi was slow.", opts: ["said", "told", "asked"], a: 1, why: "Có người (me) ngay sau → <b>told</b>." },
        { t: "mc", q: "“I am tired.” She said she ___ tired.", opts: ["is", "was", "were"], a: 1, full: "She said she was tired.", why: "am → <b>was</b>." },
        { t: "mc", q: "He asked me where the beach ___.", opts: ["is it", "was", "was it"], a: 1, why: "Không đảo: where the beach <b>was</b>." },
        { t: "fill", q: "“We will check out early.” They said they ___ check out early.", a: ["would"], full: "They said they would check out early.", why: "will → <b>would</b>." },
        { t: "fill", q: "“Can you help me?” She asked if I ___ help her.", a: ["could"], full: "She asked if I could help her.", why: "can → <b>could</b>." },
        { t: "order", a: "She asked if we had a parking lot.", why: "asked + if + S + V." },
        { t: "err", s: "He said me the room was too small.", w: 1, fix: "told", why: "said me → <b>told me</b>." }
      ],
      apply: { task: "Thuật lại cho vợ 3 điều khách vừa nhắn cho bạn.", sample: ["The guests said they would arrive at 8 p.m.", "They asked if we had a baby cot.", "They told me they were vegetarian."] },
      kids: {
        explain: "Khi kể lại lời ai đó, mình dùng “said” (đã nói).",
        ex: ["Mom said it was time for bed.", "My teacher said I was good.", "He said he was happy."],
        easy: "Trò truyền tin: bố thì thầm “I am a cat” cho bé, bé chạy nói với mẹ “Daddy said he is a cat!”.",
        hard: "Trò tam sao thất bản: các con ngồi thành hàng truyền 1 câu tiếng Anh, người cuối nói lại bằng “She said that…”."
      }
    }
  ]
});
