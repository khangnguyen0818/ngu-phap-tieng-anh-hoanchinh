/* CẤP 2 — CƠ BẢN (A2). Cách viết xem đầu file cap-1.js */
window.CAP = window.CAP || [];
window.CAP.push({
  level: 2, name: "Cơ bản", code: "A2", color: "#3F8F7A",
  desc: "Bốn thì quan trọng nhất, giới từ, so sánh, can / must / should, There is / are. Học xong là nhắn tin, nói chuyện với khách được.",
  lessons: [
    {
      id: "c2-hien-tai-don", g: "thi", icon: "🔁", title: "Hiện tại đơn", en: "Present simple",
      canDo: "Nói giờ giấc, nội quy, thói quen của homestay",
      when: "Việc <b>lặp đi lặp lại</b>, thói quen, lịch cố định, sự thật. Hay đi với “mỗi ngày, luôn luôn, thường”.",
      formula: [
        { k: "Khẳng định: I / you / we / they", parts: [["s", "I / you / we / they"], ["v", "V"], ["o", "…"]], ex: "{s:We} {v:serve} {o:breakfast} {t:at 7}.", vi: "Chúng tôi phục vụ bữa sáng lúc 7 giờ." },
        { k: "Khẳng định: he / she / it", parts: [["s", "He / she / it"], ["v", "V + s / es"], ["o", "…"]], ex: "{s:My wife} {v:checks} {o:the bookings} {t:every morning}.", vi: "Vợ tôi kiểm tra đơn đặt phòng mỗi sáng." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "don't / doesn't + V"], ["o", "…"]], ex: "{s:The kids} {v:don't go} to school {t:on Sunday}.", vi: "Các con không đi học ngày Chủ nhật." },
        { k: "Câu hỏi", parts: [["v", "Do / Does"], ["s", "S"], ["v", "V"], ["o", "…?"]], ex: "{v:Does} {s:the room} {v:have} {o:a balcony}?", vi: "Phòng có ban công không?" }
      ],
      tl: { type: "habit", label: "Lặp đi lặp lại: hôm qua, hôm nay, ngày mai đều vậy" },
      ex: [
        { en: "{s:Check-in} {v:starts} {t:at 2 p.m.}", vi: "Giờ nhận phòng bắt đầu lúc 2 giờ chiều.", k: "d" },
        { en: "{s:I} {t:always} {v:film} {o:the rooms} {t:in the morning}.", vi: "Tôi luôn quay phòng vào buổi sáng.", k: "q" },
        { en: "{s:My wife} {v:changes} {o:the flowers} {t:every Friday}.", vi: "Vợ tôi thay hoa mỗi thứ Sáu.", k: "c" },
        { en: "{s:Our son} {v:goes} to school {t:by bike}.", vi: "Con trai tôi đi học bằng xe đạp.", k: "k" }
      ],
      use: [
        { en: "{s:The shuttle bus} {v:leaves} {t:every hour}.", vi: "Xe đưa đón chạy mỗi tiếng một chuyến.", k: "l" },
        { en: "{s:We} {v:don't allow} {o:smoking} {t:inside the rooms}.", vi: "Chúng tôi không cho hút thuốc trong phòng.", k: "p" },
        { en: "{s:You} {v:cook} {t:so well}, honey.", vi: "Em nấu ăn ngon quá.", k: "v" }
      ],
      keys: [["always", "luôn luôn"], ["usually", "thường xuyên"], ["often", "hay"], ["sometimes", "thỉnh thoảng"], ["never", "không bao giờ"], ["every day", "mỗi ngày"]],
      mistakes: [
        { bad: "My wife cook very well.", good: "My wife cooks very well.", why: "He, she, it (một người) → động từ thêm <b>s</b>." },
        { bad: "The bus leave at 8.", good: "The bus leaves at 8.", why: "The bus = it → <b>leaves</b>." },
        { bad: "I am usually wake up at 6.", good: "I usually wake up at 6.", why: "Không thêm am, is, are trước động từ thường." }
      ],
      tip: "Thấy <b>he, she, it</b> (hoặc 1 người như my wife, the guest) → động từ “mọc đuôi s”. Đuôi o, s, x, ch, sh thì thêm es: go<b>es</b>, watch<b>es</b>. Riêng have → <b>has</b>.",
      more: "Từ chỉ tần suất (always, usually, often…) đứng <b>trước</b> động từ thường nhưng <b>sau</b> to be: I always clean… / The room is always clean.",
      quiz: [
        { t: "mc", q: "The kids ___ to bed at 9.", opts: ["go", "goes", "going"], a: 0, why: "The kids = they → <b>go</b>." },
        { t: "mc", q: "My wife ___ the rooms every day.", opts: ["decorate", "decorates", "decorating"], a: 1, why: "My wife = she → thêm <b>s</b>." },
        { t: "mc", q: "Breakfast ___ at 7 a.m.", opts: ["start", "starts", "is start"], a: 1, why: "Breakfast = it → <b>starts</b>." },
        { t: "fill", q: "He ___ (watch) TV after dinner.", a: ["watches"], why: "Đuôi <b>ch</b> → thêm <b>es</b>." },
        { t: "fill", q: "The room ___ (not / have) a TV.", a: ["doesn't have", "does not have"], why: "The room = it → <b>doesn't have</b>." },
        { t: "order", a: "We always clean the rooms before noon.", why: "<b>always</b> đứng trước động từ clean." },
        { t: "err", s: "She have two sons and two daughters.", w: 1, fix: "has", why: "She → <b>has</b>." }
      ],
      apply: { task: "Viết 3 câu tả lịch làm việc hằng ngày ở homestay của bạn.", sample: ["We open the gate at 6 a.m.", "My wife prepares breakfast at 6:30.", "I check the rooms every afternoon."] },
      kids: {
        explain: "Việc con làm mỗi ngày thì nói bằng câu đơn giản. Nói về bạn khác (he, she) thì thêm “s”.",
        ex: ["I brush my teeth every day.", "She goes to school.", "He plays football."],
        easy: "Làm động tác buổi sáng (brush, wash, eat), bé bắt chước và nói theo “I brush”.",
        hard: "Mỗi con kể 3 việc hằng ngày của một người trong nhà: “Mom cooks. Dad drives…”. Quên “s” thì mất lượt."
      }
    },
    {
      id: "c2-hien-tai-tiep-dien", g: "thi", icon: "🎬", title: "Hiện tại tiếp diễn", en: "Present continuous",
      canDo: "Báo khách việc mình đang làm ngay lúc này",
      when: "Việc <b>đang xảy ra ngay lúc nói</b>, hoặc tạm thời trong khoảng thời gian này.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "am / is / are"], ["v", "V-ing"], ["o", "…"]], ex: "{s:I} {v:am cleaning} {o:your room} {t:now}.", vi: "Tôi đang dọn phòng cho bạn." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "am / is / are + not"], ["v", "V-ing"]], ex: "{s:The elevator} {v:isn't working} {t:today}.", vi: "Hôm nay thang máy không chạy." },
        { k: "Câu hỏi", parts: [["v", "Am / Is / Are"], ["s", "S"], ["v", "V-ing?"]], ex: "{v:Are} {s:you} {v:coming} {t:now}?", vi: "Bạn đang tới phải không?" }
      ],
      tl: { type: "now", label: "Đang diễn ra ngay lúc này" },
      ex: [
        { en: "{s:I} {v:am filming} {o:the bedroom} {t:now} because the light is perfect.", vi: "Tôi đang quay phòng ngủ vì ánh sáng đang đẹp.", k: "q" },
        { en: "{s:My wife} {v:is hanging} {o:new curtains} {t:in Room 3}.", vi: "Vợ tôi đang treo rèm mới ở phòng 3.", k: "c" },
        { en: "{s:The guests} {v:are waiting} {t:in the lobby}.", vi: "Khách đang chờ ở sảnh.", k: "d" },
        { en: "{s:The kids} {v:are doing} {o:their homework}.", vi: "Các con đang làm bài tập.", k: "k" }
      ],
      use: [
        { en: "{s:We} {v:are preparing} {o:your room}. It will be ready in 20 minutes.", vi: "Chúng tôi đang chuẩn bị phòng, 20 phút nữa xong.", k: "d" },
        { en: "Sorry, {s:we} {v:are fixing} {o:the air conditioner} {t:right now}.", vi: "Xin lỗi, chúng tôi đang sửa máy lạnh.", k: "n" },
        { en: "{s:I}{v:'m cooking} {o:dinner}, honey. Can you call the kids?", vi: "Anh đang nấu cơm, em gọi các con giúp nhé.", k: "v" }
      ],
      keys: [["now", "bây giờ"], ["right now", "ngay bây giờ"], ["at the moment", "lúc này"], ["Look!", "Nhìn kìa!"], ["Listen!", "Nghe này!"]],
      mistakes: [
        { bad: "I cleaning the room.", good: "I am cleaning the room.", why: "Thiếu <b>am</b>." },
        { bad: "She is cook dinner.", good: "She is cooking dinner.", why: "Động từ phải thêm <b>-ing</b>." },
        { bad: "I am knowing the answer.", good: "I know the answer.", why: "Động từ chỉ suy nghĩ, cảm xúc (know, like, want, need) không dùng -ing." }
      ],
      tip: "<b>BE + ING</b> như máy quay đang bấm REC: có “be” là mở máy, có “-ing” là đang quay.",
      more: "Cách thêm -ing: make → making (bỏ e), sit → sitting, swim → swimming (gấp đôi phụ âm cuối), lie → lying.",
      quiz: [
        { t: "mc", q: "Look! The guests ___ in the pool.", opts: ["swim", "are swimming", "swims"], a: 1, why: "Có <b>Look!</b> → đang xảy ra." },
        { t: "mc", q: "My wife ___ the flowers now.", opts: ["is arranging", "arranging", "arranges"], a: 0, why: "<b>now</b> → is + V-ing." },
        { t: "mc", q: "Câu nào đúng?", opts: ["I am wanting a coffee.", "I want a coffee.", "I wanting a coffee."], a: 1, why: "<b>want</b> không dùng -ing." },
        { t: "fill", q: "We ___ (paint) the lobby this week.", a: ["are painting", "'re painting"], why: "Việc tạm thời tuần này → <b>are painting</b>." },
        { t: "fill", q: "The kids ___ (not / sleep) yet.", a: ["aren't sleeping", "are not sleeping"], why: "The kids = they → <b>aren't sleeping</b>." },
        { t: "order", a: "Are you filming the kitchen now?", why: "Câu hỏi: Are + you + V-ing." },
        { t: "err", s: "The baby is sleep in her room.", w: 3, fix: "sleeping", why: "is + <b>sleeping</b>." }
      ],
      apply: { task: "Nhắn tin cho khách: 3 câu báo việc bạn đang làm để chuẩn bị đón họ.", sample: ["We are cleaning your room now.", "My wife is putting fresh flowers on the table.", "I am waiting for you at the gate."] },
      kids: {
        explain: "Việc đang làm ngay bây giờ thì nói “am, is, are” + từ có đuôi “ing”.",
        ex: ["I am eating.", "She is dancing.", "We are playing."],
        easy: "Bố mẹ làm động tác (jumping, eating, sleeping), bé đoán và nói theo “Daddy is jumping!”.",
        hard: "Đóng kịch câm: một con diễn, các con khác đoán bằng câu đầy đủ “She is brushing her teeth.”"
      }
    },
    {
      id: "c2-qua-khu-don", g: "thi", icon: "⏪", title: "Quá khứ đơn", en: "Past simple",
      canDo: "Kể lại chuyện của khách, chuyến đi, việc đã làm",
      when: "Việc đã xảy ra và <b>kết thúc</b> trong quá khứ, có thời điểm rõ: hôm qua, tuần trước, năm 2020.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "V-ed / cột 2"], ["o", "…"]], ex: "{s:The guests} {v:checked in} {t:at 2 p.m. yesterday}.", vi: "Khách nhận phòng lúc 2 giờ chiều hôm qua." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "didn't + V"], ["o", "…"]], ex: "{s:They} {v:didn't use} {o:the minibar}.", vi: "Họ không dùng minibar." },
        { k: "Câu hỏi", parts: [["v", "Did"], ["s", "S"], ["v", "V"], ["o", "…?"]], ex: "{v:Did} {s:you} {v:sleep} {t:well}?", vi: "Bạn ngủ ngon không?" },
        { k: "To be ở quá khứ", parts: [["s", "I / he / she / it"], ["v", "was"], ["s", "you / we / they"], ["v", "were"]], ex: "{s:The room} {v:was} {a:clean} and {s:the guests} {v:were} {a:happy}.", vi: "Phòng sạch và khách rất vui." }
      ],
      tl: { type: "past", label: "Đã xong, ở một thời điểm trong quá khứ" },
      ex: [
        { en: "{s:We} {v:went} to Da Lat {t:last month}.", vi: "Tháng trước cả nhà đi Đà Lạt.", k: "v" },
        { en: "{s:My wife} {v:bought} {o:two new lamps} {t:yesterday}.", vi: "Hôm qua vợ tôi mua 2 cái đèn mới.", k: "c" },
        { en: "{s:I} {v:filmed} {o:the new room} {t:last weekend}.", vi: "Cuối tuần trước tôi quay phòng mới.", k: "q" },
        { en: "{s:A guest} {v:left} {o:a 5-star review} {t:this morning}.", vi: "Sáng nay một khách để lại đánh giá 5 sao.", k: "d" }
      ],
      use: [
        { en: "{v:Did} {s:you} {v:have} {o:a good trip}?", vi: "Chuyến đi của bạn ổn chứ?", k: "d" },
        { en: "We are so sorry. {s:The hot water} {v:didn't work} {t:last night}.", vi: "Rất xin lỗi, tối qua nước nóng không chạy.", k: "n" },
        { en: "{s:The kids} {v:loved} {o:the trip} {t:yesterday}.", vi: "Hôm qua các con rất thích chuyến đi.", k: "k" }
      ],
      keys: [["yesterday", "hôm qua"], ["last night", "tối qua"], ["last week", "tuần trước"], ["two days ago", "hai ngày trước"], ["in 2020", "năm 2020"]],
      mistakes: [
        { bad: "I go to the market yesterday.", good: "I went to the market yesterday.", why: "Có <b>yesterday</b> → động từ quá khứ: go → went." },
        { bad: "Did you saw the sunset?", good: "Did you see the sunset?", why: "Có <b>did</b> thì động từ về nguyên mẫu." },
        { bad: "The guests was happy.", good: "The guests were happy.", why: "Số nhiều → <b>were</b>." }
      ],
      tip: "Thấy <b>yesterday, last, ago</b> → động từ lùi về quá khứ. “Did” đã gánh quá khứ rồi thì động từ sau nó nhẹ nhõm về nguyên mẫu.",
      more: "Động từ bất quy tắc hay gặp: go → went, buy → bought, take → took, have → had, make → made, see → saw, leave → left, pay → paid, come → came, get → got, give → gave, tell → told.",
      quiz: [
        { t: "mc", q: "We ___ a big family from Korea last week.", opts: ["have", "had", "haved"], a: 1, why: "have → <b>had</b> (bất quy tắc)." },
        { t: "mc", q: "___ you take the photos yesterday?", opts: ["Do", "Did", "Were"], a: 1, why: "Hỏi về quá khứ → <b>Did</b>." },
        { t: "mc", q: "The guests ___ very happy with the room.", opts: ["was", "were", "did"], a: 1, why: "Guests số nhiều → <b>were</b>." },
        { t: "fill", q: "My wife ___ (buy) new curtains yesterday.", a: ["bought"], why: "buy → <b>bought</b>." },
        { t: "fill", q: "The kids ___ (not / go) to school last Monday.", a: ["didn't go", "did not go"], why: "<b>didn't</b> + nguyên mẫu go." },
        { t: "order", a: "Did you enjoy your stay?", why: "Did + you + enjoy …?" },
        { t: "err", s: "Yesterday I take the kids to the zoo.", w: 2, fix: "took", why: "take → <b>took</b>." }
      ],
      apply: { task: "Kể 3 câu về một vị khách đáng nhớ gần đây.", sample: ["A couple from Australia stayed with us last week.", "They loved the garden.", "They gave us a 5-star review."] },
      kids: {
        explain: "Chuyện đã xong rồi (hôm qua, tuần trước) thì động từ đổi sang dạng “đã”, thường thêm “ed”.",
        ex: ["I played with my sister.", "We went to the park.", "I ate a big cake."],
        easy: "Tối trước khi ngủ, hỏi bé “What did you eat today?” và gợi ý “I ate rice”.",
        hard: "Mỗi con kể 3 việc đã làm hôm nay, mỗi câu phải có một động từ quá khứ khác nhau."
      }
    },
    {
      id: "c2-tuong-lai", g: "thi", icon: "🔮", title: "Tương lai: will & going to", en: "Future",
      canDo: "Hứa với khách, báo kế hoạch của nhà mình",
      when: "<b>will</b> = quyết định ngay lúc nói, lời hứa, dự đoán. <b>be going to</b> = kế hoạch đã định sẵn từ trước, hoặc có dấu hiệu rõ.",
      formula: [
        { k: "will: khẳng định", parts: [["s", "S"], ["v", "will + V"], ["o", "…"]], ex: "{s:I}{v:'ll bring} {o:you} {o:some towels}.", vi: "Tôi sẽ mang khăn lên cho bạn." },
        { k: "will: phủ định", parts: [["s", "S"], ["v", "won't + V"]], ex: "Don't worry, {s:it} {v:won't happen} {t:again}.", vi: "Đừng lo, chuyện này sẽ không lặp lại." },
        { k: "going to: kế hoạch", parts: [["s", "S"], ["v", "am / is / are going to + V"], ["o", "…"]], ex: "{s:We} {v:are going to repaint} {o:the lobby} {t:next month}.", vi: "Tháng sau chúng tôi sẽ sơn lại sảnh." },
        { k: "Câu hỏi", parts: [["v", "Will"], ["s", "S"], ["v", "V?"]], ex: "{v:Will} {s:you} {v:need} {o:a taxi} {t:tomorrow}?", vi: "Ngày mai bạn có cần taxi không?" }
      ],
      tl: { type: "future", label: "Chưa xảy ra, sẽ xảy ra" },
      ex: [
        { en: "{s:I}{v:'ll call} {o:a taxi} for you {t:now}.", vi: "Tôi sẽ gọi taxi cho bạn ngay.", k: "l" },
        { en: "{s:We} {v:are going to film} {o:a room tour} {t:on Saturday}.", vi: "Thứ Bảy chúng tôi sẽ quay video giới thiệu phòng.", k: "q" },
        { en: "{s:My wife} {v:is going to buy} {o:new plants} for the garden.", vi: "Vợ tôi định mua cây mới cho khu vườn.", k: "c" },
        { en: "{s:The kids} {v:are going to visit} {o:their grandparents} {t:this summer}.", vi: "Hè này các con sẽ về thăm ông bà.", k: "k" }
      ],
      use: [
        { en: "Thank you! {s:We}{v:'ll fix} {o:it} {t:right away}.", vi: "Cảm ơn bạn! Chúng tôi sẽ sửa ngay.", k: "n" },
        { en: "{s:It}{v:'ll be} {a:sunny} {t:tomorrow}, perfect for the beach.", vi: "Mai trời nắng, rất hợp đi biển.", k: "l" },
        { en: "{s:I}{v:'m going to take} {o:the kids} to the park. Do you want to come?", vi: "Anh định đưa các con ra công viên, em đi cùng không?", k: "v" }
      ],
      keys: [["tomorrow", "ngày mai"], ["next week", "tuần sau"], ["soon", "sớm thôi"], ["tonight", "tối nay"], ["in two hours", "hai tiếng nữa"]],
      mistakes: [
        { bad: "I will to call you.", good: "I will call you.", why: "Sau <b>will</b> là động từ nguyên mẫu, không có “to”." },
        { bad: "We going to paint the room.", good: "We are going to paint the room.", why: "Thiếu <b>are</b>." },
        { bad: "She will cooks dinner.", good: "She will cook dinner.", why: "will + nguyên mẫu, không thêm s." }
      ],
      tip: "Quyết định “chớp nhoáng” → <b>WILL</b> (khách báo hết nước: “I'll bring some!”). Đã lên lịch, đã chuẩn bị → <b>GOING TO</b>.",
      quiz: [
        { t: "mc", q: "The phone is ringing. I ___ get it!", opts: ["will", "am going to", "going"], a: 0, why: "Quyết định ngay lúc nói → <b>will</b>." },
        { t: "mc", q: "We ___ renovate the kitchen next month. We already bought the tiles.", opts: ["will", "are going to", "go"], a: 1, why: "Đã chuẩn bị (mua gạch rồi) → <b>going to</b>." },
        { t: "mc", q: "I ___ forget your birthday, honey!", opts: ["won't", "don't", "am not"], a: 0, why: "Lời hứa → <b>won't</b>." },
        { t: "fill", q: "Don't worry, I ___ (help) you with your bags.", a: ["will help", "'ll help"], why: "Đề nghị giúp ngay → <b>will help</b>." },
        { t: "fill", q: "Look at those clouds! It ___ (rain).", a: ["is going to rain", "'s going to rain"], why: "Có dấu hiệu rõ (mây đen) → <b>going to</b>." },
        { t: "order", a: "We are going to film the new room tomorrow.", why: "S + are going to + V + … + thời gian." },
        { t: "err", s: "I will calling you later.", w: 2, fix: "call", why: "will + nguyên mẫu <b>call</b>." }
      ],
      apply: { task: "Viết 3 câu về kế hoạch tuần tới của homestay và gia đình bạn.", sample: ["We are going to decorate the rooms for Christmas.", "My wife is going to bake cookies with the kids.", "I will post a new video on Sunday."] },
      kids: {
        explain: "Việc sẽ làm (ngày mai, tuần sau) thì thêm “will” phía trước.",
        ex: ["I will eat ice cream.", "We will go to the beach.", "It will rain tomorrow."],
        easy: "Trước khi ngủ hỏi bé “Tomorrow, you will…?” và giúp bé nói “I will play”.",
        hard: "Mỗi con nói 3 kế hoạch cuối tuần bằng “I'm going to…”. Cả nhà bình chọn kế hoạch hay nhất để làm thật."
      }
    },
    {
      id: "c2-gioi-tu", g: "tu", icon: "📍", title: "Giới từ thời gian & nơi chốn", en: "in / on / at",
      canDo: "Chỉ đường, hẹn giờ, nói vị trí đồ trong phòng",
      when: "Từ nhỏ đứng trước giờ, ngày, nơi chốn: <b>in / on / at</b> (lúc nào, ở đâu) và <b>next to, between, under…</b> (vị trí).",
      formula: [
        { k: "AT: điểm nhỏ (giờ, một điểm)", parts: [["t", "at 7 p.m. · at night"], ["t", "at the gate · at home"]], ex: "I'll meet you {t:at the gate} {t:at 2 p.m.}", vi: "Tôi gặp bạn ở cổng lúc 2 giờ." },
        { k: "ON: ngày, bề mặt", parts: [["t", "on Monday · on 25 December"], ["t", "on the table · on the wall"]], ex: "The key is {t:on the table}.", vi: "Chìa khóa ở trên bàn." },
        { k: "IN: khoảng lớn, bên trong", parts: [["t", "in July · in 2027 · in the morning"], ["t", "in the room · in Da Nang"]], ex: "We are busy {t:in summer}.", vi: "Mùa hè chúng tôi bận." },
        { k: "Vị trí", parts: [["t", "next to · between · under · behind · in front of · opposite"]], ex: "The bathroom is {t:next to} the bedroom.", vi: "Phòng tắm ở cạnh phòng ngủ." }
      ],
      pic: { svg: "pyramid", cap: "Tam giác ngược: càng xuống dưới càng nhỏ, càng chính xác" },
      ex: [
        { en: "Check-out is {t:at 12 noon} {t:on Sunday}.", vi: "Trả phòng lúc 12 giờ trưa Chủ nhật.", k: "d" },
        { en: "Put the mirror {t:on the wall}, {t:opposite} the window.", vi: "Treo gương lên tường, đối diện cửa sổ.", k: "c" },
        { en: "I put the camera {t:behind} the plant for a wide shot.", vi: "Tôi đặt máy quay sau chậu cây để lấy góc rộng.", k: "q" },
        { en: "The kids have swimming class {t:on Saturday morning}.", vi: "Các con học bơi sáng thứ Bảy.", k: "k" }
      ],
      use: [
        { en: "The beach is near here, {t:next to} the night market.", vi: "Bãi biển ở gần đây, cạnh chợ đêm.", k: "l" },
        { en: "The towels are {t:in the cabinet} {t:under} the sink.", vi: "Khăn ở trong tủ dưới bồn rửa.", k: "p" },
        { en: "Let's have dinner together {t:on Friday night}.", vi: "Tối thứ Sáu mình đi ăn tối nhé.", k: "v" }
      ],
      keys: [["at 2 p.m.", "giờ"], ["on Monday", "thứ, ngày"], ["in May", "tháng"], ["next to", "bên cạnh"], ["between", "ở giữa"], ["opposite", "đối diện"]],
      mistakes: [
        { bad: "See you in Monday.", good: "See you on Monday.", why: "Thứ trong tuần → <b>on</b>." },
        { bad: "I was born on 1990.", good: "I was born in 1990.", why: "Năm → <b>in</b>." },
        { bad: "The kids are in home.", good: "The kids are at home.", why: "Cụm cố định: <b>at home</b>, at work, at school." }
      ],
      tip: "Tam giác ngược: <b>IN</b> to nhất (tháng, năm, mùa, thành phố) → <b>ON</b> vừa (ngày, thứ, mặt phẳng) → <b>AT</b> nhỏ nhất (giờ, một điểm).",
      quiz: [
        { t: "mc", q: "Breakfast starts ___ 7 a.m.", opts: ["in", "on", "at"], a: 2, why: "Giờ → <b>at</b>." },
        { t: "mc", q: "We are very busy ___ December.", opts: ["in", "on", "at"], a: 0, why: "Tháng → <b>in</b>." },
        { t: "mc", q: "The bathroom is ___ the two bedrooms.", opts: ["between", "under", "on"], a: 0, why: "Ở giữa hai thứ → <b>between</b>." },
        { t: "fill", q: "See you ___ Saturday!", a: ["on"], why: "Thứ → <b>on</b>." },
        { t: "fill", q: "My wife is ___ the kitchen.", a: ["in"], why: "Bên trong một phòng → <b>in</b>." },
        { t: "order", a: "The lamp is next to the bed.", why: "next to = bên cạnh." },
        { t: "err", s: "The guests arrive in 3 p.m.", w: 3, fix: "at", why: "Giờ → <b>at</b>." }
      ],
      apply: { task: "Chỉ đường cho khách từ homestay ra quán cà phê gần nhất (3 câu, dùng giới từ).", sample: ["Turn left at the gate.", "The café is on Tran Phu Street.", "It is next to a small bookstore."] },
      kids: {
        explain: "Đồ vật ở đâu: “in” là ở trong, “on” là ở trên, “under” là ở dưới.",
        ex: ["The cat is in the box.", "The book is on the table.", "The ball is under the bed."],
        easy: "Giấu gấu bông rồi hỏi “Where is Teddy?”, bé tìm và nói “On the chair!”.",
        hard: "Một con giấu đồ, các con khác hỏi “Is it under the sofa? Is it behind the door?” để tìm."
      }
    },
    {
      id: "c2-so-sanh", g: "tu", icon: "📊", title: "So sánh hơn & nhất", en: "Comparatives & superlatives",
      canDo: "So sánh các hạng phòng, gợi ý lựa chọn tốt nhất",
      when: "So <b>2</b> thứ: hơn (bigger, more beautiful). So <b>3</b> thứ trở lên: nhất (the biggest, the most beautiful).",
      formula: [
        { k: "Hơn: tính từ ngắn", parts: [["s", "A"], ["v", "is"], ["a", "adj + er"], ["x", "than"], ["o", "B"]], ex: "{s:The family room} {v:is} {a:bigger} {x:than} {o:the double room}.", vi: "Phòng gia đình rộng hơn phòng đôi." },
        { k: "Hơn: tính từ dài", parts: [["s", "A"], ["v", "is"], ["a", "more + adj"], ["x", "than"], ["o", "B"]], ex: "{s:This lamp} {v:is} {a:more expensive} {x:than} {o:that one}.", vi: "Cái đèn này đắt hơn cái kia." },
        { k: "Nhất", parts: [["s", "A"], ["v", "is"], ["a", "the + adj-est / the most + adj"]], ex: "{s:The penthouse} {v:is} {a:the most beautiful} room.", vi: "Căn penthouse là phòng đẹp nhất." }
      ],
      pic: { e: "🏠 ‹ 🏡 ‹ 🏰", cap: "big → bigger → the biggest" },
      ex: [
        { en: "Room 5 is {a:quieter} {x:than} Room 2.", vi: "Phòng 5 yên tĩnh hơn phòng 2.", k: "p" },
        { en: "Morning light is {a:softer} {x:than} afternoon light.", vi: "Ánh sáng buổi sáng dịu hơn buổi chiều.", k: "q" },
        { en: "This is {a:the best} beach in the area.", vi: "Đây là bãi biển đẹp nhất khu này.", k: "l" },
        { en: "Our oldest son is {a:taller} {x:than} me now!", vi: "Con trai lớn giờ cao hơn tôi rồi!", k: "k" }
      ],
      use: [
        { en: "The deluxe room is {a:more spacious} and has a {a:better} view.", vi: "Phòng deluxe rộng rãi hơn và view đẹp hơn.", k: "p" },
        { en: "The {a:cheapest} way to the airport is by bus.", vi: "Cách rẻ nhất ra sân bay là đi xe buýt.", k: "l" },
        { en: "You are {a:the most beautiful} woman in the world.", vi: "Em là người phụ nữ đẹp nhất thế giới.", k: "v" }
      ],
      keys: [["than", "hơn"], ["the most", "nhất"], ["bigger", "-er: hơn"], ["the biggest", "-est: nhất"], ["better, the best", "tốt hơn, tốt nhất"]],
      mistakes: [
        { bad: "This room is more big than that one.", good: "This room is bigger than that one.", why: "Tính từ ngắn (1 âm tiết) thêm <b>-er</b>, không dùng more." },
        { bad: "It is the most cheap room.", good: "It is the cheapest room.", why: "Ngắn → <b>the + -est</b>." },
        { bad: "Room 3 is gooder.", good: "Room 3 is better.", why: "good → <b>better</b> → the best (bất quy tắc)." }
      ],
      tip: "Ngắn thì thêm đuôi (-er, -est), dài thì thêm <b>more / the most</b> phía trước. Có “nhất” là có <b>the</b>.",
      more: "Đặc biệt: good → better → the best; bad → worse → the worst; far → farther → the farthest. Đuôi -y: easy → easier → the easiest. Một nguyên âm + một phụ âm: big → bigger.",
      quiz: [
        { t: "mc", q: "The sea view room is ___ than the garden room.", opts: ["expensive", "more expensive", "expensiver"], a: 1, why: "expensive dài → <b>more expensive</b>." },
        { t: "mc", q: "This is ___ café in town.", opts: ["the best", "the better", "the goodest"], a: 0, why: "Nhất → <b>the best</b>." },
        { t: "mc", q: "Our new sofa is ___ than the old one.", opts: ["comfortabler", "more comfortable", "most comfortable"], a: 1, why: "comfortable dài → <b>more comfortable</b>." },
        { t: "fill", q: "Hanoi is ___ (cold) than Saigon in winter.", a: ["colder"], why: "cold ngắn → <b>colder</b>." },
        { t: "fill", q: "Our daughter is the ___ (young) child in the family.", a: ["youngest"], why: "Nhất → <b>the youngest</b>." },
        { t: "order", a: "This is the biggest room in our homestay.", why: "the + biggest + room." },
        { t: "err", s: "This is the goodest view in town.", w: 3, fix: "best", why: "good → the <b>best</b>." }
      ],
      apply: { task: "Viết 3 câu so sánh các phòng của bạn để giúp khách chọn.", sample: ["The family room is bigger than the double room.", "The garden room is the quietest.", "The penthouse has the best view."] },
      kids: {
        explain: "So hai bạn thì thêm “er” (taller là cao hơn), ai nhất thì thêm “est” (tallest là cao nhất).",
        ex: ["An elephant is bigger than a dog.", "I am taller than my sister.", "Dad is the tallest."],
        easy: "Đặt 2 quả bóng to nhỏ, hỏi “Which is bigger?”, bé chỉ và nói “This one!”.",
        hard: "Cả nhà xếp hàng theo chiều cao, mỗi con nói một câu so sánh: “I am taller than you. Dad is the tallest.”"
      }
    },
    {
      id: "c2-can-must-should", g: "dac", icon: "🚦", title: "can / must / should", en: "Modal verbs",
      canDo: "Nói nội quy, khuyên khách, xin phép lịch sự",
      when: "<b>can</b> = có thể, được phép. <b>must</b> = bắt buộc. <b>should</b> = nên (lời khuyên). Sau chúng luôn là động từ nguyên mẫu.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "can / must / should"], ["v", "V nguyên mẫu"], ["o", "…"]], ex: "{s:You} {v:can park} {o:your car} {t:in front of the gate}.", vi: "Bạn có thể đỗ xe trước cổng." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "can't / mustn't / shouldn't"], ["v", "V"]], ex: "{s:Guests} {v:mustn't smoke} {t:in the rooms}.", vi: "Khách không được hút thuốc trong phòng." },
        { k: "Câu hỏi", parts: [["v", "Can / Should"], ["s", "S"], ["v", "V?"]], ex: "{v:Can} {s:I} {v:help} {o:you}?", vi: "Tôi giúp gì được cho bạn?" }
      ],
      pic: { e: "🟢 can · 🔴 must · 💡 should", cap: "được phép · bắt buộc · nên" },
      ex: [
        { en: "{s:You} {v:should visit} {o:the night market}. It's great!", vi: "Bạn nên ghé chợ đêm, hay lắm!", k: "l" },
        { en: "{s:We} {v:must clean} {o:the rooms} {t:before 2 p.m.}", vi: "Chúng tôi phải dọn phòng trước 2 giờ.", k: "p" },
        { en: "{s:I} {v:can't film} {t:today}. It's too cloudy.", vi: "Hôm nay tôi không quay được, trời nhiều mây quá.", k: "q" },
        { en: "{s:The kids} {v:should go} to bed early on school nights.", vi: "Các con nên đi ngủ sớm vào tối trước ngày đi học.", k: "k" }
      ],
      use: [
        { en: "{v:Can} {s:I} {v:see} {o:your passport}, please?", vi: "Cho tôi xem hộ chiếu của bạn được không?", k: "d" },
        { en: "{v:Could} {s:you} {v:send} {o:me} {o:your arrival time}, please?", vi: "Bạn có thể gửi tôi giờ bạn đến được không? (lịch sự hơn can)", k: "d" },
        { en: "{s:You} {v:should take} {o:a jacket}. It gets cold at night.", vi: "Bạn nên mang áo khoác, buổi tối trời lạnh.", k: "l" },
        { en: "{v:Can} {s:you} {v:help} {o:me} hang this picture, honey?", vi: "Em giúp anh treo bức tranh này được không?", k: "v" }
      ],
      keys: [["can", "có thể, được"], ["can't", "không thể"], ["must", "phải"], ["mustn't", "cấm"], ["should", "nên"], ["could", "xin phép lịch sự"]],
      mistakes: [
        { bad: "You can to use the kitchen.", good: "You can use the kitchen.", why: "Sau <b>can</b> là động từ nguyên mẫu, không có “to”." },
        { bad: "She cans speak English.", good: "She can speak English.", why: "can, must, should không bao giờ thêm s." },
        { bad: "You don't must smoke here.", good: "You mustn't smoke here.", why: "Phủ định của must là <b>mustn't</b>, không mượn don't." }
      ],
      tip: "Ba “người gác cổng”: <b>CAN</b> mở cửa (được), <b>MUST</b> khóa chặt (bắt buộc), <b>SHOULD</b> chỉ đường (nên). Đứng sau cả ba là động từ trần: không to, không s.",
      quiz: [
        { t: "mc", q: "Guests ___ bring pets. It's not allowed.", opts: ["can't", "should", "can"], a: 0, why: "Không được phép → <b>can't</b>." },
        { t: "mc", q: "You look tired. You ___ rest.", opts: ["mustn't", "should", "can't"], a: 1, why: "Lời khuyên → <b>should</b>." },
        { t: "mc", q: "___ I pay by card?", opts: ["Must", "Can", "Should"], a: 1, why: "Xin phép → <b>Can</b>." },
        { t: "fill", q: "Children ___ swim alone. (cấm)", a: ["mustn't", "must not"], full: "Children mustn't swim alone.", why: "Cấm → <b>mustn't</b>." },
        { t: "fill", q: "She ___ cook very well. (có thể)", a: ["can"], full: "She can cook very well.", why: "Có khả năng → <b>can</b>." },
        { t: "order", a: "You should try the local food.", why: "should + nguyên mẫu try." },
        { t: "err", s: "My wife cans speak three languages.", w: 2, fix: "can", why: "<b>can</b> không thêm s." }
      ],
      apply: { task: "Viết 3 nội quy homestay bằng can, must, should.", sample: ["You can use the kitchen from 6 a.m. to 10 p.m.", "You must keep quiet after 10 p.m.", "You should lock the door when you go out."] },
      kids: {
        explain: "“Can” là “con làm được”, “must” là “phải làm”, “should” là “nên làm”.",
        ex: ["I can swim.", "You must brush your teeth.", "You should eat vegetables."],
        easy: "Hỏi bé “Can you jump? Can you clap?”, bé làm và nói “I can jump!”.",
        hard: "Cùng các con viết “nội quy nhà mình” 5 điều bằng must và mustn't, dán lên tủ lạnh."
      }
    },
    {
      id: "c2-there-is", g: "cau", icon: "🏠", title: "There is / There are", en: "There is / are",
      canDo: "Giới thiệu tiện nghi trong phòng và quanh homestay",
      when: "Nói “<b>CÓ</b> một cái gì đó ở đâu đó”. Một cái hoặc không đếm được → <b>There is</b>. Nhiều cái → <b>There are</b>.",
      formula: [
        { k: "Có một cái", parts: [["x", "There is"], ["o", "a / an + danh từ"], ["t", "nơi chốn"]], ex: "{x:There is} {o:a bathtub} {t:in the bathroom}.", vi: "Có bồn tắm trong phòng tắm." },
        { k: "Có nhiều cái", parts: [["x", "There are"], ["o", "danh từ số nhiều"], ["t", "nơi chốn"]], ex: "{x:There are} {o:two beds} {t:in this room}.", vi: "Phòng này có hai giường." },
        { k: "Phủ định", parts: [["x", "There isn't / aren't"], ["o", "any + danh từ"]], ex: "{x:There aren't} {o:any shops} {t:near here}.", vi: "Gần đây không có cửa hàng nào." },
        { k: "Câu hỏi", parts: [["x", "Is there / Are there"], ["o", "…?"]], ex: "{x:Is there} {o:a pharmacy} {t:nearby}?", vi: "Gần đây có hiệu thuốc không?" }
      ],
      pic: { e: "🛏️🛏️ 🚿 📺 🌿", cap: "There are two beds. There is a shower. There is a TV." },
      ex: [
        { en: "{x:There is} {o:a coffee machine} {t:in every room}.", vi: "Mỗi phòng đều có máy pha cà phê.", k: "p" },
        { en: "{x:There are} {o:many good restaurants} {t:on this street}.", vi: "Trên phố này có nhiều nhà hàng ngon.", k: "l" },
        { en: "{x:There is} {o:too much light} {t:in this shot}.", vi: "Cảnh quay này bị dư sáng.", k: "q" },
        { en: "{x:There are} {o:six people} {t:in our family}.", vi: "Nhà tôi có sáu người.", k: "k" }
      ],
      use: [
        { en: "{x:There is} {o:free parking} and {o:Wi-Fi} {t:at the homestay}.", vi: "Homestay có chỗ đỗ xe và Wi-Fi miễn phí.", k: "p" },
        { en: "{x:Is there} {o:anything else} I can do for you?", vi: "Tôi có thể giúp gì thêm cho bạn không?", k: "d" },
        { en: "{x:There isn't} {o:any milk} {t:in the fridge}, honey.", vi: "Tủ lạnh hết sữa rồi em ơi.", k: "v" }
      ],
      keys: [["There is", "có (1 cái)"], ["There are", "có (nhiều)"], ["any", "nào (phủ định, câu hỏi)"], ["some", "một vài"]],
      mistakes: [
        { bad: "Have a pool in the homestay.", good: "There is a pool in the homestay.", why: "“Có hồ bơi” không dịch là have, mà dùng <b>There is</b>." },
        { bad: "There is two rooms available.", good: "There are two rooms available.", why: "two rooms số nhiều → <b>There are</b>." },
        { bad: "There are some milk.", good: "There is some milk.", why: "milk không đếm được → <b>is</b>." }
      ],
      tip: "Muốn nói “ở đâu đó <b>CÓ</b> cái gì” → bắt đầu bằng <b>There</b>. Nhìn danh từ ngay sau để chọn is (một) hay are (nhiều).",
      quiz: [
        { t: "mc", q: "___ a hair dryer in the bathroom.", opts: ["There is", "There are", "It has"], a: 0, why: "Một cái → <b>There is</b>." },
        { t: "mc", q: "___ two supermarkets near here.", opts: ["There is", "There are", "Have"], a: 1, why: "two supermarkets → <b>There are</b>." },
        { t: "mc", q: "___ any rooms for tonight?", opts: ["Is there", "Are there", "Do there"], a: 1, why: "rooms số nhiều → <b>Are there</b>." },
        { t: "fill", q: "There ___ some water in the fridge.", a: ["is"], why: "water không đếm được → <b>is</b>." },
        { t: "fill", q: "There ___ any towels in Room 4. (không có)", a: ["aren't", "are not"], full: "There aren't any towels in Room 4.", why: "towels số nhiều, phủ định → <b>aren't</b>." },
        { t: "order", a: "Is there a bus to the airport?", why: "Câu hỏi: Is there + …?" },
        { t: "err", s: "There are a big garden behind the house.", w: 1, fix: "is", why: "a big garden (một) → <b>is</b>." }
      ],
      apply: { task: "Viết 3 câu giới thiệu tiện nghi trong căn phòng đẹp nhất của bạn.", sample: ["There is a king-size bed.", "There are two big windows with a sea view.", "There is a small kitchen with a coffee machine."] },
      kids: {
        explain: "“There is” là “có một cái”, “There are” là “có nhiều cái”.",
        ex: ["There is a cat.", "There are three birds.", "There is a cake on the table."],
        easy: "Xem sách tranh, bố mẹ chỉ và nói “There is a dog!”, bé nhắc lại.",
        hard: "Trò nhìn 30 giây rồi nhớ: bày đồ trên bàn, che lại, các con kể “There are two pens. There is a cup…”."
      }
    }
  ]
});
