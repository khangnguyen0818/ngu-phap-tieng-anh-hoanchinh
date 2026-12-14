/* CẤP 4 — NÂNG CAO (B2+). Cách viết xem đầu file cap-1.js */
window.CAP = window.CAP || [];
window.CAP.push({
  level: 4, name: "Nâng cao", code: "B2+", color: "#8A5CD1",
  desc: "Các cấu trúc giúp nói hay, viết sang: đảo ngữ, câu ước, rút gọn mệnh đề, lẽ ra nên… Dùng cho quảng cáo, thư trả lời review, nói chuyện tự nhiên.",
  lessons: [
    {
      id: "c4-hoan-thanh-tiep-dien", g: "thi", icon: "⏳", title: "Hoàn thành tiếp diễn", en: "Perfect continuous",
      canDo: "Nói việc kéo dài liên tục tới giờ",
      when: "Nhấn mạnh việc <b>kéo dài liên tục</b> từ trước tới bây giờ (và có thể còn tiếp), hoặc vừa mới dừng và còn để lại dấu vết.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "have / has been + V-ing"], ["t", "for / since …"]], ex: "{s:We} {v:have been running} {o:this homestay} {t:for five years}.", vi: "Chúng tôi đã điều hành homestay này được 5 năm." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "haven't / hasn't been + V-ing"]], ex: "{s:I} {v:haven't been sleeping} well {t:lately}.", vi: "Dạo này tôi ngủ không ngon." },
        { k: "Câu hỏi", parts: [["x", "How long"], ["v", "have / has"], ["s", "S"], ["v", "been + V-ing?"]], ex: "{x:How long} {v:have} {s:you} {v:been waiting}?", vi: "Bạn đợi lâu chưa?" },
        { k: "Ở quá khứ", parts: [["s", "S"], ["v", "had been + V-ing"]], ex: "{s:The guests} {v:had been waiting} {t:for an hour} when I arrived.", vi: "Khách đã đợi một tiếng khi tôi tới." }
      ],
      tl: { type: "pastnow", label: "Kéo dài liên tục từ trước tới bây giờ" },
      ex: [
        { en: "{s:My wife} {v:has been painting} {o:the walls} {t:all morning}.", vi: "Vợ tôi sơn tường suốt cả buổi sáng.", k: "c" },
        { en: "{s:I} {v:have been editing} {o:this video} {t:since Monday}.", vi: "Tôi dựng video này từ thứ Hai tới giờ.", k: "q" },
        { en: "{s:It} {v:has been raining} {t:for three days}.", vi: "Trời mưa suốt ba ngày nay.", k: "l" },
        { en: "{s:The kids} {v:have been playing} {t:outside}. Look at their clothes!", vi: "Các con chơi ngoài trời nãy giờ, nhìn quần áo kìa!", k: "k" }
      ],
      use: [
        { en: "I'm so sorry. {x:How long} {v:have} {s:you} {v:been waiting}?", vi: "Thành thật xin lỗi, bạn đợi lâu chưa?", k: "n" },
        { en: "{s:We}{v:'ve been hosting} {o:guests} {t:since 2020}.", vi: "Chúng tôi đón khách từ năm 2020.", k: "d" },
        { en: "{s:You}{v:'ve been working} {t:all day}, honey. Let's rest.", vi: "Em làm cả ngày rồi, mình nghỉ đi.", k: "v" }
      ],
      keys: [["for two hours", "for + khoảng thời gian"], ["since 8 a.m.", "since + mốc"], ["all day", "cả ngày"], ["How long…?", "bao lâu rồi"], ["lately", "dạo gần đây"]],
      mistakes: [
        { bad: "I am waiting for two hours.", good: "I have been waiting for two hours.", why: "Kéo dài từ trước tới giờ + <b>for</b> → have been + V-ing." },
        { bad: "She has been knowing him for years.", good: "She has known him for years.", why: "know, like, own không dùng -ing → dùng hiện tại hoàn thành." },
        { bad: "We have been live here since 2020.", good: "We have been living here since 2020.", why: "have been + <b>V-ing</b>." }
      ],
      tip: "Hiện tại hoàn thành nói <b>KẾT QUẢ</b> (đã sơn xong 3 phòng). Hoàn thành tiếp diễn nói <b>QUÁ TRÌNH</b> (sơn suốt cả sáng, người còn dính sơn).",
      quiz: [
        { t: "mc", q: "We ___ this homestay for six years.", opts: ["run", "have been running", "are running"], a: 1, why: "Kéo dài tới giờ + for → <b>have been running</b>." },
        { t: "mc", q: "How long ___ you been learning English?", opts: ["do", "are", "have"], a: 2, why: "How long + <b>have</b> + you + been…" },
        { t: "mc", q: "I ___ him since we were kids.", opts: ["have known", "have been knowing", "know"], a: 0, why: "know không dùng -ing → <b>have known</b>." },
        { t: "fill", q: "My wife ___ (cook) since 5 p.m.", a: ["has been cooking"], why: "My wife → <b>has been cooking</b>." },
        { t: "fill", q: "It ___ (rain) all day. The garden is a lake!", a: ["has been raining"], why: "Kéo dài cả ngày, còn dấu vết → <b>has been raining</b>." },
        { t: "order", a: "How long have you been waiting?", why: "How long + have + you + been + V-ing?" },
        { t: "err", s: "The guests have been wait for an hour.", w: 4, fix: "waiting", why: "have been + <b>waiting</b>." }
      ],
      apply: { task: "Viết 3 câu kể những việc bạn đã làm liên tục từ trước tới giờ.", sample: ["We have been running our homestay for five years.", "I have been learning English since December.", "My wife has been decorating the new room all week."] },
      kids: {
        explain: "Việc con làm mãi từ lúc nãy tới giờ thì nói “have been + ing”.",
        ex: ["I have been waiting for you!", "We have been playing all day.", "It has been raining."],
        easy: "Bé chạy nhiều xong, bố mẹ nói “You have been running! You are tired!”, bé nhắc lại “running”.",
        hard: "Hỏi từng con “How long have you been learning English?” hoặc “…playing football?”, các con trả lời bằng for hoặc since."
      }
    },
    {
      id: "c4-dieu-kien-3", g: "dac", icon: "🕰️", title: "Điều kiện loại 3 & hỗn hợp", en: "Third & mixed conditionals",
      canDo: "Nói tiếc nuối, rút kinh nghiệm",
      when: "<b>Loại 3</b>: tưởng tượng ngược với chuyện <b>đã xảy ra</b> (tiếc nuối, rút kinh nghiệm). <b>Hỗn hợp</b>: nếu quá khứ khác đi thì <b>bây giờ</b> đã khác.",
      formula: [
        { k: "Loại 3", parts: [["x", "If"], ["s", "S + had + V3"], ["s", "S + would have + V3"]], ex: "If {s:we} {v:had replied} earlier, {s:we} {v:would have got} {o:the booking}.", vi: "Nếu trả lời sớm hơn thì mình đã có đơn đặt phòng đó rồi." },
        { k: "Hỗn hợp: quá khứ → bây giờ", parts: [["x", "If"], ["s", "S + had + V3"], ["s", "S + would + V (now)"]], ex: "If {s:I} {v:had learned} English as a kid, {s:I} {v:would speak} fluently {t:now}.", vi: "Nếu hồi nhỏ học tiếng Anh, giờ tôi đã nói trôi chảy." },
        { k: "Phủ định", parts: [["x", "If"], ["s", "S + hadn't + V3"], ["s", "S + wouldn't have + V3"]], ex: "If {s:it} {v:hadn't rained}, {s:the photos} {v:would have been} perfect.", vi: "Nếu trời không mưa thì ảnh đã hoàn hảo." }
      ],
      tl: { type: "past", label: "Chuyện đã xảy ra rồi, mình chỉ tưởng tượng nó khác đi" },
      ex: [
        { en: "If {s:I} {v:had charged} the battery, {s:I} {v:would have filmed} the sunset.", vi: "Nếu sạc pin thì tôi đã quay được hoàng hôn.", k: "q" },
        { en: "If {s:we} {v:had bought} the bigger sofa, {s:the lobby} {v:would look} better {t:now}.", vi: "Nếu hồi đó mua sofa to hơn, giờ sảnh trông đẹp hơn.", k: "c" },
        { en: "If {s:the guests} {v:had told} us earlier, {s:we} {v:would have prepared} {o:an extra bed}.", vi: "Nếu khách báo sớm thì mình đã chuẩn bị giường phụ.", k: "n" },
        { en: "If {s:we} {v:had left} earlier, {s:the kids} {v:wouldn't have missed} {o:the show}.", vi: "Nếu đi sớm hơn thì các con đã không lỡ buổi diễn.", k: "k" }
      ],
      use: [
        { en: "I'm sorry. If {s:we} {v:had known}, {s:we} {v:would have fixed} {o:it} immediately.", vi: "Xin lỗi, nếu biết thì chúng tôi đã sửa ngay.", k: "n" },
        { en: "If {s:you} {v:had come} last week, {s:you} {v:would have seen} {o:the lantern festival}.", vi: "Nếu bạn đến tuần trước thì đã được xem lễ hội đèn lồng.", k: "l" },
        { en: "If {s:I} {v:hadn't met} you, {s:I} {v:wouldn't be} this happy.", vi: "Nếu không gặp em, anh đã không hạnh phúc thế này.", k: "v" }
      ],
      keys: [["If I had known", "giá mà biết"], ["had + V3", "vế If"], ["would have + V3", "kết quả trong quá khứ"], ["would + V … now", "kết quả bây giờ"]],
      mistakes: [
        { bad: "If I would have known, I would have come.", good: "If I had known, I would have come.", why: "Vế If không có would: dùng <b>had + V3</b>." },
        { bad: "If we had left early, we would catch the bus.", good: "If we had left early, we would have caught the bus.", why: "Kết quả trong quá khứ → <b>would have + V3</b>." },
        { bad: "If she had studied, she would have pass.", good: "If she had studied, she would have passed.", why: "Sau would have là <b>V3</b>." }
      ],
      tip: "Loại 3 = “giá mà… thì đã…”: <b>had V3 → would have V3</b>. Lùi về tận quá khứ nên cả hai vế đều có V3.",
      quiz: [
        { t: "mc", q: "If we ___ the ad earlier, we would have had more guests.", opts: ["posted", "had posted", "would post"], a: 1, why: "Vế If loại 3 → <b>had posted</b>." },
        { t: "mc", q: "If I had checked the weather, I ___ the trip.", opts: ["would cancel", "would have cancelled", "cancelled"], a: 1, why: "Kết quả quá khứ → <b>would have cancelled</b>." },
        { t: "mc", q: "If I had saved more money, I ___ a bigger house now.", opts: ["would have", "would have had", "had"], a: 0, why: "Có <b>now</b> → hỗn hợp: would + V." },
        { t: "fill", q: "If you had told me, I ___ (help) you.", a: ["would have helped"], why: "→ <b>would have helped</b>." },
        { t: "fill", q: "If it ___ (not / rain), we would have gone to the beach.", a: ["hadn't rained", "had not rained"], why: "Vế If → <b>hadn't rained</b>." },
        { t: "order", a: "If I had known, I would have called you.", why: "If + had V3, would have V3." },
        { t: "err", s: "If we had booked early, we would have get cheaper tickets.", w: 8, fix: "got", why: "would have + V3 <b>got</b>." }
      ],
      apply: { task: "Viết 3 câu “giá mà…” về một lần đón khách chưa suôn sẻ, để rút kinh nghiệm.", sample: ["If we had checked the air conditioner, the guest wouldn't have complained.", "If I had taken more photos, the listing would look better now.", "If we had answered faster, we would have got that booking."] },
      kids: {
        explain: "Chuyện đã qua rồi, mình tưởng tượng “giá mà…”: If + had…, would have….",
        ex: ["If I had listened, I would have known.", "If we had run, we would have caught the bus.", "If it had snowed, we would have built a snowman."],
        easy: "Bé chưa cần học phần này. Chỉ cần nghe bố mẹ kể vui “If the cat had wings, it would have flown away!” và làm động tác bay.",
        hard: "Cuối ngày, mỗi con kể một chuyện bằng “If I had…, I would have…” (ví dụ: If I had brought my umbrella, I wouldn't have got wet)."
      }
    },
    {
      id: "c4-dao-ngu", g: "cau", icon: "🔃", title: "Đảo ngữ", en: "Inversion",
      canDo: "Viết câu nhấn mạnh, sang trọng cho quảng cáo",
      when: "Đưa <b>trợ động từ lên trước chủ ngữ</b> sau những cụm như Not only, Never, Rarely, Should… để câu <b>nhấn mạnh, trang trọng</b>. Hợp với bài quảng cáo, thư trả lời khách.",
      formula: [
        { k: "Not only … but also", parts: [["x", "Not only"], ["v", "is / does / can"], ["s", "S"], ["x", "…, but … also …"]], ex: "Not only {v:is} {s:the room} spacious, but it also has a sea view.", vi: "Căn phòng không chỉ rộng mà còn có view biển." },
        { k: "Never / Rarely", parts: [["x", "Never / Rarely"], ["v", "have / do"], ["s", "S"], ["v", "V …"]], ex: "Never {v:have} {s:we} {v:seen} such happy guests.", vi: "Chưa bao giờ chúng tôi thấy khách vui như vậy." },
        { k: "Should (= If, trang trọng)", parts: [["x", "Should"], ["s", "S"], ["v", "V …"]], ex: "Should {s:you} {v:need} anything, please let us know.", vi: "Nếu bạn cần gì, xin cứ cho chúng tôi biết." }
      ],
      pic: { e: "S ＋ V ➜ V ＋ S", cap: "We have never seen… → Never have we seen…" },
      ex: [
        { en: "Rarely {v:do} {s:you} {v:find} such a quiet place near the city.", vi: "Hiếm khi tìm được chỗ yên tĩnh như vậy gần thành phố.", k: "l" },
        { en: "Not only {v:does} {s:my wife} {v:design} the rooms, but she also sews the curtains.", vi: "Vợ tôi không chỉ thiết kế phòng mà còn tự may rèm.", k: "c" },
        { en: "Never {v:have} {s:I} {v:filmed} such a beautiful sunrise.", vi: "Chưa bao giờ tôi quay được bình minh đẹp như vậy.", k: "q" },
        { en: "Only after dinner {v:can} {s:the kids} {v:watch} TV.", vi: "Chỉ sau bữa tối các con mới được xem TV.", k: "k" }
      ],
      use: [
        { en: "Should {s:you} {v:have} any questions, please do not hesitate to contact us.", vi: "Nếu có bất kỳ câu hỏi nào, xin đừng ngần ngại liên hệ.", k: "d" },
        { en: "Not only {v:is} {s:breakfast} free, but it is also homemade.", vi: "Bữa sáng không chỉ miễn phí mà còn tự làm tại nhà.", k: "p" },
        { en: "Never {v:have} {s:I} {v:loved} anyone like you.", vi: "Anh chưa từng yêu ai như yêu em.", k: "v" }
      ],
      keys: [["Not only… but also", "không những… mà còn"], ["Never have I…", "chưa bao giờ tôi"], ["Rarely do…", "hiếm khi"], ["Should you…", "nếu bạn (trang trọng)"], ["Only after…", "chỉ sau khi"]],
      mistakes: [
        { bad: "Never I have seen this.", good: "Never have I seen this.", why: "Sau Never phải đảo: <b>have I</b>." },
        { bad: "Not only the room is big, but it is also cheap.", good: "Not only is the room big, but it is also cheap.", why: "Đảo <b>is</b> lên trước the room." },
        { bad: "Rarely we have rain in May.", good: "Rarely do we have rain in May.", why: "Không có trợ động từ thì mượn <b>do / does / did</b>." }
      ],
      tip: "Đảo ngữ giống <b>câu hỏi</b>: trợ động từ đứng trước chủ ngữ (Never <b>have we</b>…, Rarely <b>do you</b>…). Chỉ dùng khi muốn trang trọng, nhấn mạnh.",
      quiz: [
        { t: "mc", q: "Never ___ such a friendly host.", opts: ["I have met", "have I met", "I met"], a: 1, why: "Never + <b>have I</b> + V3." },
        { t: "mc", q: "Not only ___ the view amazing, but the food is also great.", opts: ["is", "the", "does"], a: 0, why: "Not only + <b>is</b> + the view." },
        { t: "mc", q: "___ you need a late check-out, please tell us.", opts: ["Should", "Would", "Do"], a: 0, why: "<b>Should</b> you… = If you…" },
        { t: "fill", q: "Rarely ___ we get guests from Iceland.", a: ["do"], why: "Mượn <b>do</b>: Rarely do we get…" },
        { t: "fill", q: "Not only ___ my wife cook, but she also bakes bread.", a: ["does"], why: "my wife → mượn <b>does</b>." },
        { t: "order", a: "Never have we had so many bookings.", why: "Never + have + we + V3." },
        { t: "err", s: "Rarely we see such a beautiful sunset.", w: 1, fix: "do we", why: "Rarely + <b>do we</b> + V." }
      ],
      apply: { task: "Viết 3 câu quảng cáo homestay bằng đảo ngữ để đăng lên trang của bạn.", sample: ["Not only is our homestay close to the beach, but it is also very quiet.", "Rarely will you find such a cozy place.", "Should you need anything, we are always here."] },
      kids: {
        explain: "Câu “đảo” giống câu hỏi nhưng dùng để khen hoặc nhấn mạnh, ví dụ “Chưa bao giờ…”.",
        ex: ["Never have I seen such a big cake!", "Not only is he funny, but he is also kind."],
        easy: "Bé chưa cần học phần này. Chỉ cần nghe bố mẹ nói vui “Never have I seen such a cute baby!” và cười.",
        hard: "Các con lớn thử khen nhau bằng “Not only are you…, but you are also…”."
      }
    },
    {
      id: "c4-cau-uoc", g: "dac", icon: "🌠", title: "Câu ước: wish / if only", en: "Wishes",
      canDo: "Nói mong ước, tiếc nuối, gửi lời chúc",
      when: "Nói <b>điều ước</b> hoặc <b>tiếc nuối</b>. Ước ở hiện tại → lùi về quá khứ. Tiếc chuyện đã qua → had + V3. Mong người khác thay đổi → would. Còn <b>wish + người + điều tốt</b> là lời chúc.",
      formula: [
        { k: "Ước ở hiện tại", parts: [["s", "S"], ["v", "wish"], ["s", "S + V2 / were"]], ex: "{s:I} {v:wish} I {v:had} more time with my kids.", vi: "Ước gì tôi có nhiều thời gian bên các con hơn." },
        { k: "Tiếc quá khứ", parts: [["s", "S"], ["v", "wish"], ["s", "S + had + V3"]], ex: "{s:I} {v:wish} I {v:had taken} more photos.", vi: "Ước gì tôi đã chụp nhiều ảnh hơn." },
        { k: "Mong người khác", parts: [["s", "S"], ["v", "wish"], ["s", "S + would + V"]], ex: "{s:I} {v:wish} the neighbors {v:would turn down} the music.", vi: "Ước gì hàng xóm vặn nhỏ nhạc lại." }
      ],
      pic: { e: "🌠 ✨", cap: "Điều ước luôn “lùi một bước”: have → had, is → were" },
      ex: [
        { en: "{s:My wife} {v:wishes} our garden {v:were} bigger.", vi: "Vợ tôi ước khu vườn rộng hơn.", k: "c" },
        { en: "If only {s:it} {v:would stop} raining!", vi: "Giá mà trời tạnh mưa!", k: "l" },
        { en: "{s:I} {v:wish} I {v:had bought} a better camera last year.", vi: "Ước gì năm ngoái tôi mua máy ảnh tốt hơn.", k: "q" },
        { en: "{s:The kids} {v:wish} they {v:could stay} up late.", vi: "Các con ước được thức khuya.", k: "k" }
      ],
      use: [
        { en: "{s:We} {v:wish} you a wonderful stay!", vi: "Chúc bạn có kỳ nghỉ tuyệt vời!", k: "d" },
        { en: "{s:I} {v:wish} we {v:had} a free room for you, but we are fully booked.", vi: "Ước gì còn phòng trống cho bạn, nhưng chúng tôi đã kín phòng.", k: "n" },
        { en: "{s:I} {v:wish} I {v:had met} you earlier.", vi: "Ước gì anh gặp em sớm hơn.", k: "v" }
      ],
      keys: [["I wish", "tôi ước"], ["If only", "giá mà"], ["wish + were", "ước ở hiện tại"], ["wish + had V3", "tiếc quá khứ"], ["We wish you…", "chúc bạn…"]],
      mistakes: [
        { bad: "I wish I have a pool.", good: "I wish I had a pool.", why: "Ước ở hiện tại → lùi về quá khứ: have → <b>had</b>." },
        { bad: "I wish I can speak English well.", good: "I wish I could speak English well.", why: "can → <b>could</b>." },
        { bad: "I wish I didn't eat so much yesterday.", good: "I wish I hadn't eaten so much yesterday.", why: "Tiếc chuyện đã qua → <b>had + V3</b>." }
      ],
      tip: "Ước là <b>lùi một bậc</b>: hiện tại → quá khứ (have → had, can → could), quá khứ → quá khứ hoàn thành (did → had done). “Wish you + điều tốt” là lời chúc.",
      more: "Văn chuẩn dùng <b>were</b> cho mọi ngôi: I wish I were taller. Nói chuyện hằng ngày nhiều người vẫn nói “I wish I was…”.",
      quiz: [
        { t: "mc", q: "I wish I ___ more English words.", opts: ["know", "knew", "have known"], a: 1, why: "Ước hiện tại → <b>knew</b>." },
        { t: "mc", q: "I wish we ___ that old sofa. It was beautiful.", opts: ["didn't sell", "hadn't sold", "don't sell"], a: 1, why: "Tiếc quá khứ → <b>hadn't sold</b>." },
        { t: "mc", q: "We ___ you a happy new year!", opts: ["wish", "hope", "want"], a: 0, why: "Lời chúc → <b>wish</b> + người + điều tốt." },
        { t: "fill", q: "I wish my wife ___ (be) here now.", a: ["were", "was"], why: "Ước hiện tại → <b>were</b>." },
        { t: "fill", q: "If only I ___ (charge) the camera last night!", a: ["had charged"], why: "last night → <b>had charged</b>." },
        { t: "order", a: "I wish I had more free time.", why: "wish + S + V quá khứ." },
        { t: "err", s: "I wish I can fly to Paris with you.", w: 3, fix: "could", why: "can → <b>could</b>." }
      ],
      apply: { task: "Viết 3 câu: 1 câu ước về công việc, 1 câu ước về gia đình, 1 câu chúc khách.", sample: ["I wish our homestay had a swimming pool.", "I wish I had spent more time with my kids last year.", "We wish you a safe trip home!"] },
      kids: {
        explain: "“I wish” là “con ước”. Ước điều chưa có thì động từ lùi lại một chút.",
        ex: ["I wish I had a puppy.", "I wish I could fly.", "We wish you a merry Christmas."],
        easy: "Hát cùng bé bài “We wish you a merry Christmas”.",
        hard: "Thổi nến sinh nhật giả: mỗi con nói 3 điều ước “I wish I had…”, “I wish I could…”."
      }
    },
    {
      id: "c4-rut-gon", g: "cau", icon: "✂️", title: "Rút gọn mệnh đề", en: "Reduced clauses",
      canDo: "Viết mô tả phòng gọn, chuyên nghiệp",
      when: "Bỏ bớt chủ ngữ và to be để câu <b>gọn, chuyên nghiệp</b>: dùng <b>V-ing</b> khi chủ ngữ tự làm, <b>V3</b> khi chủ ngữ được làm. Rất hợp viết mô tả phòng.",
      formula: [
        { k: "Chủ động → V-ing", parts: [["o", "danh từ"], ["v", "V-ing …"]], ex: "The guests {v:staying} in Room 5 are from Korea.", vi: "Khách ở phòng 5 đến từ Hàn Quốc (= who are staying)." },
        { k: "Bị động → V3", parts: [["v", "V3 …"], ["s", "S + V"]], ex: "{v:Located} near the beach, {s:our homestay} {v:is} perfect for families.", vi: "Nằm gần biển, homestay của chúng tôi rất hợp cho gia đình." },
        { k: "Cùng chủ ngữ → V-ing", parts: [["v", "V-ing …"], ["s", "S + V"]], ex: "{v:Walking} along the river, {s:you} {v:will see} {o:many cafés}.", vi: "Đi dọc bờ sông, bạn sẽ thấy nhiều quán cà phê." }
      ],
      pic: { e: "✂️", cap: "Our homestay, which is located near the beach… → Located near the beach, our homestay…" },
      ex: [
        { en: "The room {v:decorated} by my wife is the most popular.", vi: "Căn phòng do vợ tôi trang trí được đặt nhiều nhất.", k: "c" },
        { en: "{v:Filmed} at sunrise, the video looks magical.", vi: "Quay lúc bình minh nên video trông huyền ảo.", k: "q" },
        { en: "Guests {v:arriving} after 10 p.m. should call us.", vi: "Khách đến sau 10 giờ tối nên gọi cho chúng tôi.", k: "d" },
        { en: "{v:Having finished} their homework, {s:the kids} {v:went} out to play.", vi: "Làm xong bài tập, các con ra ngoài chơi.", k: "k" }
      ],
      use: [
        { en: "{v:Surrounded} by rice fields, the homestay is very peaceful.", vi: "Được bao quanh bởi ruộng lúa, homestay rất yên bình.", k: "p" },
        { en: "All rooms {v:facing} the sea have a balcony.", vi: "Tất cả phòng nhìn ra biển đều có ban công.", k: "p" },
        { en: "{v:Built} in 1990, the house has a classic style.", vi: "Được xây năm 1990, ngôi nhà mang phong cách cổ điển.", k: "c" }
      ],
      keys: [["Located…", "nằm ở"], ["Surrounded by…", "bao quanh bởi"], ["Built in…", "được xây năm"], ["Decorated in…", "trang trí theo"], ["V-ing / V3", "chủ động / bị động"]],
      mistakes: [
        { bad: "Locating near the beach, our homestay is quiet.", good: "Located near the beach, our homestay is quiet.", why: "Homestay “được đặt” ở đó (bị động) → V3 <b>located</b>." },
        { bad: "The guests stayed in Room 2 are lovely.", good: "The guests staying in Room 2 are lovely.", why: "Khách tự ở (chủ động) → V-ing <b>staying</b>." },
        { bad: "Walking to the market, the rain started.", good: "Walking to the market, I got caught in the rain.", why: "Người đi bộ phải là chủ ngữ ngay sau dấu phẩy (I), không phải “the rain”." }
      ],
      tip: "Hỏi: chủ ngữ <b>TỰ LÀM</b> → V-ing. Chủ ngữ <b>ĐƯỢC / BỊ</b> làm → V3. Và chủ ngữ sau dấu phẩy phải là người, vật làm việc ở đầu câu.",
      quiz: [
        { t: "mc", q: "___ in the old town, the café is always busy.", opts: ["Locating", "Located", "Locate"], a: 1, why: "Quán “được đặt” ở phố cổ → <b>Located</b>." },
        { t: "mc", q: "The man ___ the camera is my brother.", opts: ["holding", "held", "holds"], a: 0, why: "Anh ấy tự cầm (chủ động) → <b>holding</b>." },
        { t: "mc", q: "___ by my wife, the curtains look perfect.", opts: ["Sewing", "Sewn", "Sew"], a: 1, why: "Rèm “được may” → V3 <b>Sewn</b>." },
        { t: "fill", q: "Guests ___ (stay) more than five nights get a free dinner.", a: ["staying"], why: "Khách tự ở → <b>staying</b>." },
        { t: "fill", q: "___ (build) in 1995, the house was renovated last year.", a: ["Built"], why: "Nhà “được xây” → <b>Built</b>." },
        { t: "order", a: "Located near the beach, our homestay is very quiet.", why: "Located … , + chủ ngữ + V." },
        { t: "err", s: "The photos taking by my wife are beautiful.", w: 2, fix: "taken", why: "Ảnh “được chụp” → <b>taken</b>." }
      ],
      apply: { task: "Viết lại mô tả homestay của bạn bằng 3 câu rút gọn (Located…, Surrounded by…, Decorated in…).", sample: ["Located in the center of Da Lat, our homestay is close to everything.", "Surrounded by pine trees, it is cool all year round.", "Decorated in a vintage style, every room is unique."] },
      kids: {
        explain: "Phần này dành cho người lớn viết văn hay. Với các con chỉ cần biết đuôi “ing” là “đang làm”.",
        ex: ["The girl singing is my sister.", "The boy running is my brother."],
        easy: "Bé chưa cần học phần này. Xem tranh, bố mẹ nói “Where is the dog sleeping?”, bé chỉ đúng con vật.",
        hard: "Xem ảnh gia đình, các con tả: “The boy wearing a red shirt is…”, “The girl holding a cake is…”."
      }
    },
    {
      id: "c4-modal-perfect", g: "dac", icon: "🤔", title: "Lẽ ra nên, chắc hẳn đã", en: "Modal perfect",
      canDo: "Rút kinh nghiệm, đoán chuyện đã xảy ra",
      when: "Nói về <b>quá khứ</b> với nhiều sắc thái: <b>should have</b> (lẽ ra nên, tiếc), <b>must have</b> (chắc hẳn đã), <b>could have</b> (lẽ ra đã có thể), <b>might have</b> (có lẽ đã).",
      formula: [
        { k: "Lẽ ra nên", parts: [["s", "S"], ["v", "should / shouldn't + have + V3"]], ex: "{s:We} {v:should have checked} {o:the air conditioner} before the guests arrived.", vi: "Lẽ ra mình nên kiểm tra máy lạnh trước khi khách đến." },
        { k: "Chắc hẳn đã", parts: [["s", "S"], ["v", "must + have + V3"]], ex: "{s:The guests} {v:must have left} early. The room is empty.", vi: "Chắc khách đã đi sớm, phòng trống rồi." },
        { k: "Lẽ ra đã có thể / có lẽ đã", parts: [["s", "S"], ["v", "could / might + have + V3"]], ex: "{s:You} {v:could have called} me!", vi: "Lẽ ra bạn đã có thể gọi tôi mà!" }
      ],
      pic: { e: "🤔 ⏪", cap: "should have = lẽ ra nên · must have = chắc hẳn đã · might have = có lẽ đã" },
      ex: [
        { en: "{s:I} {v:should have used} {o:a tripod}. The video is shaky.", vi: "Lẽ ra tôi nên dùng chân máy, video bị rung.", k: "q" },
        { en: "{s:My wife} {v:must have worked} {t:all night}. The room looks amazing!", vi: "Chắc vợ tôi làm cả đêm, phòng đẹp quá!", k: "c" },
        { en: "{s:The kids} {v:might have taken} {o:my charger}.", vi: "Có lẽ các con đã lấy sạc của tôi.", k: "k" },
        { en: "{s:We} {v:could have gone} to Phu Quoc, but we chose Da Lat.", vi: "Lẽ ra đã có thể đi Phú Quốc, nhưng mình chọn Đà Lạt.", k: "l" }
      ],
      use: [
        { en: "{s:We} {v:should have informed} {o:you} earlier. We are very sorry.", vi: "Lẽ ra chúng tôi nên báo bạn sớm hơn. Rất xin lỗi.", k: "n" },
        { en: "{s:You} {v:must have been} tired after the long flight.", vi: "Chắc bạn mệt lắm sau chuyến bay dài.", k: "d" },
        { en: "{s:I} {v:shouldn't have said} that, honey. I'm sorry.", vi: "Lẽ ra anh không nên nói vậy. Anh xin lỗi em.", k: "v" }
      ],
      keys: [["should have", "lẽ ra nên"], ["shouldn't have", "lẽ ra không nên"], ["must have", "chắc hẳn đã"], ["might have", "có lẽ đã"], ["could have", "lẽ ra đã có thể"]],
      mistakes: [
        { bad: "I should check it yesterday.", good: "I should have checked it yesterday.", why: "Nói về quá khứ → <b>should have + V3</b>." },
        { bad: "She must has left.", good: "She must have left.", why: "Sau must luôn là <b>have</b>, không dùng has." },
        { bad: "You should have came earlier.", good: "You should have come earlier.", why: "come → came → <b>come</b> (V3)." }
      ],
      tip: "Công thức chung: <b>should / must / could / might + HAVE + V3</b> = nhìn lại quá khứ. Should have = tiếc, must have = đoán chắc, might have = đoán hờ.",
      quiz: [
        { t: "mc", q: "The guests got lost. They ___ the map.", opts: ["should have checked", "must have checked", "might check"], a: 0, why: "Lẽ ra nên xem bản đồ → <b>should have checked</b>." },
        { t: "mc", q: "The floor is wet. It ___ rained last night.", opts: ["should have", "must have", "could"], a: 1, why: "Đoán chắc từ dấu hiệu → <b>must have</b>." },
        { t: "mc", q: "I ___ booked the tickets earlier. Now they are sold out.", opts: ["should have", "must have", "can have"], a: 0, why: "Tiếc → <b>should have</b>." },
        { t: "fill", q: "You ___ me about the problem! (lẽ ra nên: should / tell)", a: ["should have told"], full: "You should have told me about the problem!", why: "should have + V3 <b>told</b>." },
        { t: "fill", q: "She ___ her phone. It is on the table. (chắc hẳn: must / forget)", a: ["must have forgotten"], full: "She must have forgotten her phone. It is on the table.", why: "must have + V3 <b>forgotten</b>." },
        { t: "order", a: "We should have checked the weather.", why: "should + have + V3." },
        { t: "err", s: "I should have went to bed earlier.", w: 3, fix: "gone", why: "go → went → <b>gone</b>." }
      ],
      apply: { task: "Viết 3 câu rút kinh nghiệm sau một lần đón khách, dùng should have.", sample: ["We should have prepared more towels.", "I should have sent the directions earlier.", "We should have checked the hot water before they arrived."] },
      kids: {
        explain: "“Should have” là “lẽ ra con nên…”, dùng để rút kinh nghiệm, không phải để mắng.",
        ex: ["I should have brushed my teeth.", "We should have taken an umbrella.", "You should have asked me."],
        easy: "Bé chưa cần học phần này. Khi bé làm đổ nước, bố mẹ nói nhẹ nhàng “Oops! We should have been careful.” rồi cùng lau.",
        hard: "Cuối ngày cả nhà chơi “rút kinh nghiệm”: mỗi người nói 1 câu “Today I should have…” và 1 câu “Tomorrow I will…”."
      }
    }
  ]
});
