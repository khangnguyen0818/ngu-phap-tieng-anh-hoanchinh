/* CẤP 1 — NỀN MÓNG (A1)
   Cách viết câu tiếng Anh có tô màu: {s:chủ ngữ} {v:động từ} {o:tân ngữ} {a:tính từ/bổ ngữ} {t:trạng ngữ} {x:từ chức năng}
   Chủ đề (k): d đón khách · p giới thiệu phòng · n phàn nàn · l du lịch · c decor · q quay chụp · v vợ chồng · k các con
   Bài luyện: mc (chọn), fill (điền), order (sắp xếp), err (tìm lỗi). Xem README.md. */
window.CAP = window.CAP || [];
window.CAP.push({
  level: 1, name: "Nền móng", code: "A1", color: "#E07B4F",
  desc: "Từ loại, đại từ, to be, a/an/the, số nhiều, thứ tự câu, câu hỏi và phủ định. Học xong là tự ghép được câu đơn giản.",
  lessons: [
    {
      id: "c1-tu-loai", g: "tu", icon: "🧱", title: "Từ loại", en: "Parts of speech",
      canDo: "Nhìn câu là biết từ nào làm việc gì",
      when: "Mỗi từ trong câu có một “nghề”: <b>gọi tên</b> (danh từ), <b>chỉ hành động</b> (động từ), <b>tả đặc điểm</b> (tính từ), <b>tả cách làm</b> (trạng từ). Biết nghề của từ thì đặt câu đúng chỗ.",
      formula: [
        { k: "Danh từ: tên người, vật, nơi chốn", parts: [["o", "guest"], ["o", "room"], ["o", "camera"]], ex: "The {s:guest} loves the {o:balcony}.", vi: "Vị khách rất thích cái ban công." },
        { k: "Động từ: hành động", parts: [["v", "clean"], ["v", "film"], ["v", "book"]], ex: "I {v:clean} the room and {v:take} photos.", vi: "Tôi dọn phòng và chụp ảnh." },
        { k: "Tính từ: tả người, vật (đứng trước danh từ)", parts: [["a", "cozy"], ["a", "big"], ["a", "clean"]], ex: "This is a {a:cozy} room with a {a:big} window.", vi: "Đây là căn phòng ấm cúng có cửa sổ lớn." },
        { k: "Trạng từ: tả cách làm (hay có đuôi -ly)", parts: [["t", "slowly"], ["t", "carefully"], ["t", "well"]], ex: "Please speak {t:slowly}.", vi: "Vui lòng nói chậm thôi." }
      ],
      pic: { e: "🧑‍💼 🧹 ✨ 🐢", cap: "người, vật = danh từ · làm = động từ · đẹp = tính từ · chậm rãi = trạng từ" },
      ex: [
        { en: "{s:My wife} {v:chooses} {a:warm} {o:lights} for the rooms.", vi: "Vợ tôi chọn đèn ánh sáng ấm cho các phòng.", k: "c" },
        { en: "{s:The guests} {v:arrived} {t:early}.", vi: "Khách đến sớm.", k: "d" },
        { en: "{s:I} {v:film} the {a:small} {o:kitchen} {t:carefully}.", vi: "Tôi quay căn bếp nhỏ thật cẩn thận.", k: "q" },
        { en: "{s:The kids} {v:play} {t:happily} in the garden.", vi: "Các con chơi vui vẻ trong vườn.", k: "k" }
      ],
      use: [
        { en: "This is a {a:quiet} and {a:clean} room.", vi: "Đây là một phòng yên tĩnh và sạch sẽ.", k: "p" },
        { en: "Please walk {t:carefully}. The floor is wet.", vi: "Xin đi cẩn thận, sàn đang ướt.", k: "d" },
        { en: "You look {a:beautiful} today, honey.", vi: "Hôm nay em đẹp lắm.", k: "v" }
      ],
      keys: [["decoration", "danh từ: đuôi -tion"], ["beautiful", "tính từ: đuôi -ful"], ["comfortable", "tính từ: đuôi -able"], ["decorate", "động từ: đuôi -ate"], ["quickly", "trạng từ: đuôi -ly"]],
      mistakes: [
        { bad: "The room is beautifully.", good: "The room is beautiful.", why: "Sau <b>is</b> dùng tính từ để tả phòng, không dùng trạng từ." },
        { bad: "She speaks English good.", good: "She speaks English well.", why: "Tả cách nói (động từ) phải dùng trạng từ <b>well</b>, không dùng good." },
        { bad: "I very like this room.", good: "I really like this room.", why: "<b>very</b> không đứng trước động từ. Nói <b>really like</b> hoặc <b>like … very much</b>." }
      ],
      tip: "Hỏi nhanh: <b>AI / CÁI GÌ?</b> → danh từ. <b>LÀM GÌ?</b> → động từ. <b>NHƯ THẾ NÀO?</b> (người, vật) → tính từ. <b>LÀM RA SAO?</b> → trạng từ (thường thêm -ly).",
      more: "Tiếng Anh đặt tính từ <b>trước</b> danh từ (a <b>big</b> room), ngược với tiếng Việt (phòng <b>to</b>). Trạng từ thường đứng cuối câu.",
      quiz: [
        { t: "mc", q: "This is a ___ homestay.", opts: ["beauty", "beautiful", "beautifully"], a: 1, why: "Đứng trước danh từ <b>homestay</b> → tính từ." },
        { t: "mc", q: "Please drive ___. The road is wet.", opts: ["careful", "carefully", "care"], a: 1, why: "Tả cách lái xe (động từ drive) → trạng từ đuôi -ly." },
        { t: "mc", q: "Từ nào là DANH TỪ?", opts: ["decorate", "decoration", "decorative"], a: 1, why: "Đuôi <b>-tion</b> thường là danh từ: sự trang trí." },
        { t: "fill", q: "My wife speaks English very ___ (good).", a: ["well"], why: "Tả cách nói → trạng từ <b>well</b>." },
        { t: "order", a: "We have a cozy room.", why: "Tính từ <b>cozy</b> đứng trước danh từ <b>room</b>." },
        { t: "err", s: "The view from the balcony is amazingly.", w: 6, fix: "amazing.", why: "Sau <b>is</b> dùng tính từ: amazing." }
      ],
      apply: { task: "Viết 3 câu tả căn phòng đẹp nhất của bạn, mỗi câu có 1 tính từ.", sample: ["The bedroom is bright and cozy.", "It has a big window and a soft bed.", "The bathroom is clean and modern."] },
      kids: {
        explain: "Mỗi từ có một “nghề”: từ chỉ đồ vật, từ chỉ hành động, từ tả đẹp xấu. Mình chơi đoán nghề của từ nhé!",
        ex: ["The cat runs fast.", "I have a red ball.", "My teacher is kind."],
        easy: "Bố mẹ nói tên đồ vật (ball, cat, apple), bé chạy lại chỉ vào đồ vật đó.",
        hard: "Bố mẹ đọc 1 từ, các con giơ tay: 1 ngón là danh từ, 2 ngón là động từ, 3 ngón là tính từ. Ai đúng nhiều nhất được chọn món tráng miệng."
      }
    },
    {
      id: "c1-dai-tu", g: "tu", icon: "🙋", title: "Đại từ", en: "Pronouns",
      canDo: "Nói về mình, khách, vợ con mà không lặp tên",
      when: "Dùng thay cho tên người, vật để khỏi lặp lại. Đại từ <b>đổi dạng</b> tùy nó đứng đầu câu, đứng sau động từ, hay đứng trước đồ vật.",
      formula: [
        { k: "Chủ ngữ: đứng đầu câu", parts: [["s", "I · you · he · she · it · we · they"]], ex: "{s:She} {v:is} my wife.", vi: "Cô ấy là vợ tôi." },
        { k: "Tân ngữ: sau động từ, giới từ", parts: [["o", "me · you · him · her · it · us · them"]], ex: "The guest {v:called} {o:me}.", vi: "Khách gọi cho tôi." },
        { k: "Sở hữu: đứng trước danh từ", parts: [["a", "my · your · his · her · its · our · their"]], ex: "This is {a:our} homestay.", vi: "Đây là homestay của chúng tôi." }
      ],
      pic: { e: "👨 👩 👧👦 🧳", cap: "I = tôi · she = vợ tôi · they = các con, các khách · it = cái vali" },
      ex: [
        { en: "{s:We} {v:have} four kids. {s:They} {v:love} {a:their} school.", vi: "Chúng tôi có 4 con. Các con yêu trường của mình.", k: "k" },
        { en: "{s:The guest} {v:lost} {a:his} key, so I {v:gave} {o:him} a new one.", vi: "Khách làm mất chìa khóa, nên tôi đưa anh ấy chìa mới.", k: "n" },
        { en: "{s:My wife} {v:takes} photos. {s:She} {v:loves} {o:it}.", vi: "Vợ tôi chụp ảnh. Cô ấy rất thích việc đó.", k: "q" },
        { en: "{s:This room} {v:is} big. {s:It} {v:has} two beds.", vi: "Phòng này rộng. Nó có hai giường.", k: "p" }
      ],
      use: [
        { en: "Let {o:me} help {o:you} with {a:your} luggage.", vi: "Để tôi giúp anh chị mang hành lý.", k: "d" },
        { en: "Please send {o:us} {a:your} arrival time.", vi: "Vui lòng gửi cho chúng tôi giờ bạn đến.", k: "d" },
        { en: "Can {s:you} pick {o:them} up today?", vi: "Hôm nay em đón các con được không?", k: "v" }
      ],
      keys: [["I, me, my", "tôi"], ["he, him, his", "anh ấy"], ["she, her, her", "cô ấy"], ["we, us, our", "chúng tôi"], ["they, them, their", "họ, các con"]],
      mistakes: [
        { bad: "Me and my wife run a homestay.", good: "My wife and I run a homestay.", why: "Đứng đầu câu làm chủ ngữ phải dùng <b>I</b>. Lịch sự thì nói người khác trước, mình sau." },
        { bad: "My wife, she is very kind.", good: "My wife is very kind.", why: "Đã có <b>My wife</b> làm chủ ngữ thì không thêm <b>she</b> (tiếng Việt hay nói “vợ tôi, cô ấy…”)." },
        { bad: "This is my wife bag.", good: "This is my wife's bag.", why: "Đồ của ai đó thì thêm <b>'s</b>: my wife's bag (túi của vợ tôi)." }
      ],
      tip: "Nhớ theo bộ ba: <b>I – me – my</b>, he – him – his, she – her – her, we – us – our, they – them – their. Đầu câu dùng cột 1, sau động từ dùng cột 2, trước đồ vật dùng cột 3.",
      quiz: [
        { t: "mc", q: "Can you help ___, please?", opts: ["I", "me", "my"], a: 1, why: "Sau động từ <b>help</b> → tân ngữ <b>me</b>." },
        { t: "mc", q: "___ kids go to school by bus.", opts: ["Our", "We", "Us"], a: 0, why: "Trước danh từ <b>kids</b> → sở hữu <b>Our</b>." },
        { t: "mc", q: "The guests are here. Please give ___ the keys.", opts: ["they", "their", "them"], a: 2, why: "Sau động từ <b>give</b> → tân ngữ <b>them</b>." },
        { t: "fill", q: "My wife loves flowers. ___ buys them every week.", a: ["She"], why: "Thay cho <b>my wife</b> ở đầu câu → <b>She</b>." },
        { t: "order", a: "Let me show you your room.", why: "Let + me + động từ, <b>your</b> đứng trước <b>room</b>." },
        { t: "err", s: "Him is our new guest.", w: 0, fix: "He", why: "Đầu câu làm chủ ngữ → <b>He</b>." }
      ],
      apply: { task: "Viết 3 câu giới thiệu gia đình bạn, dùng we, my, our, they.", sample: ["We have four children.", "My wife is a great cook.", "Our kids love the beach."] },
      kids: {
        explain: "Thay vì gọi tên mãi, mình dùng từ thay thế: con trai là “he”, con gái là “she”, cả nhà là “we”.",
        ex: ["He is my brother.", "She is my sister.", "We are a family."],
        easy: "Bố chỉ vào từng người: bé nói he (con trai), she (con gái), I (mình).",
        hard: "Mỗi con kể về 1 bạn trong lớp bằng 3 câu, câu nào cũng phải có he, she, his hoặc her."
      }
    },
    {
      id: "c1-to-be", g: "cau", icon: "🟰", title: "Động từ to be", en: "am / is / are",
      canDo: "Giới thiệu bản thân, phòng, giá, vị trí",
      when: "Nghĩa là <b>“là / thì / ở”</b>. Dùng để nói ai, cái gì <b>LÀ</b> gì, <b>NHƯ THẾ NÀO</b>, <b>Ở ĐÂU</b>. Hiện tại có 3 dạng: am, is, are.",
      formula: [
        { k: "Khẳng định", parts: [["s", "S"], ["v", "am / is / are"], ["a", "danh từ / tính từ / nơi chốn"]], ex: "{s:The room} {v:is} {a:ready}.", vi: "Phòng đã sẵn sàng." },
        { k: "Phủ định", parts: [["s", "S"], ["v", "am / is / are + not"], ["a", "…"]], ex: "{s:The pool} {v:is not} {a:open} {t:today}.", vi: "Hôm nay hồ bơi không mở." },
        { k: "Câu hỏi", parts: [["v", "Am / Is / Are"], ["s", "S"], ["a", "…?"]], ex: "{v:Are} {s:you} {a:ready} to check in?", vi: "Anh chị sẵn sàng nhận phòng chưa?" }
      ],
      pic: { e: "🙋‍♂️ ＝ 🏨", cap: "I am a host. “am” như dấu bằng nối người với nghề" },
      ex: [
        { en: "{s:I} {v:am} {a:the host} of this homestay.", vi: "Tôi là chủ homestay này.", k: "d" },
        { en: "{s:The rooms} {v:are} {a:on the second floor}.", vi: "Các phòng ở tầng hai.", k: "p" },
        { en: "{s:My wife} {v:is} {a:in the kitchen}.", vi: "Vợ tôi đang ở trong bếp.", k: "v" },
        { en: "{s:The kids} {v:are} {a:at school} {t:now}.", vi: "Các con đang ở trường.", k: "k" }
      ],
      use: [
        { en: "{s:Your room} {v:is} {a:ready}. Here {v:is} your key.", vi: "Phòng của bạn đã sẵn sàng. Đây là chìa khóa.", k: "d" },
        { en: "{s:Breakfast} {v:is} {a:free} for all guests.", vi: "Bữa sáng miễn phí cho mọi khách.", k: "p" },
        { en: "{v:Are} {s:you} {a:tired}, honey?", vi: "Em mệt không?", k: "v" }
      ],
      keys: [["am", "đi với I"], ["is", "1 người, 1 vật"], ["are", "you, nhiều người, vật"], ["isn't", "is not"], ["aren't", "are not"]],
      mistakes: [
        { bad: "I am live in Da Lat.", good: "I live in Da Lat.", why: "Đã có động từ thường (<b>live</b>) thì không thêm am, is, are." },
        { bad: "The room very clean.", good: "The room is very clean.", why: "Tiếng Việt nói “phòng rất sạch”, tiếng Anh bắt buộc có <b>is</b> trước tính từ." },
        { bad: "They is my kids.", good: "They are my kids.", why: "<b>They</b> (nhiều người) đi với <b>are</b>." }
      ],
      tip: "<b>I am – You are – He, She, It is</b>. Số nhiều đi với are. Quên “to be” trước tính từ là lỗi số 1 của người Việt.",
      more: "Viết tắt khi nói: I'm, you're, she's, it's, we're, they're, isn't, aren't.",
      quiz: [
        { t: "mc", q: "The bathroom ___ very clean.", opts: ["am", "is", "are"], a: 1, why: "Bathroom là 1 vật → <b>is</b>." },
        { t: "mc", q: "My kids ___ at school.", opts: ["is", "am", "are"], a: 2, why: "Kids là nhiều người → <b>are</b>." },
        { t: "mc", q: "Câu nào đúng?", opts: ["The view beautiful.", "The view is beautiful.", "The view are beautiful."], a: 1, why: "Cần <b>is</b> trước tính từ beautiful." },
        { t: "fill", q: "I ___ (not / be) busy now. Let's talk.", a: ["am not", "'m not"], why: "I đi với <b>am</b>, phủ định thêm <b>not</b>." },
        { t: "order", a: "Is the room ready?", why: "Câu hỏi: đưa <b>Is</b> lên đầu." },
        { t: "err", s: "The guests is very happy.", w: 2, fix: "are", why: "Guests số nhiều → <b>are</b>." }
      ],
      apply: { task: "Giới thiệu homestay của bạn bằng 3 câu có am, is, are.", sample: ["I am the owner of this homestay.", "It is near the beach.", "The rooms are big and bright."] },
      kids: {
        explain: "“Am, is, are” nghĩa là “là” hoặc “đang ở”. Con là… thì nói “I am…”.",
        ex: ["I am happy.", "She is my mom.", "We are at home."],
        easy: "Bé chỉ vào mình nói “I am” + tên bé, bố mẹ vỗ tay khen.",
        hard: "Trò “Tôi là ai?”: một người tả “It is big. It is grey. It has a long nose.”, các con đoán con vật."
      }
    },
    {
      id: "c1-mao-tu", g: "tu", icon: "🅰️", title: "Mạo từ a / an / the", en: "Articles",
      canDo: "Nói đúng “một phòng” và “cái phòng đó”",
      when: "<b>a / an</b> = một (cái chưa xác định, nói lần đầu). <b>the</b> = cái đó (cả hai người đều biết là cái nào).",
      formula: [
        { k: "a + âm phụ âm", parts: [["x", "a"], ["o", "room · bed · towel"]], ex: "We have {x:a} {o:room} with {x:a} {o:balcony}.", vi: "Chúng tôi có một phòng có ban công." },
        { k: "an + âm nguyên âm (a, e, i, o, u)", parts: [["x", "an"], ["o", "extra bed · hour · umbrella"]], ex: "Do you need {x:an} {o:extra towel}?", vi: "Bạn có cần thêm khăn không?" },
        { k: "the + cái đã biết", parts: [["x", "the"], ["o", "room · kids · beach"]], ex: "{x:The} {o:room} on the left is yours.", vi: "Phòng bên trái là của bạn." }
      ],
      pic: { e: "🛏️ ➜ 👉🛏️", cap: "a bed (một cái giường bất kỳ) → the bed (đúng cái giường này)" },
      ex: [
        { en: "I bought {x:a} {o:lamp}. {x:The} {o:lamp} is gold.", vi: "Tôi mua một cái đèn. Cái đèn đó màu vàng đồng.", k: "c" },
        { en: "It takes {x:an} {o:hour} to get to {x:the} {o:airport}.", vi: "Mất một tiếng để ra sân bay.", k: "l" },
        { en: "Can you pick up {x:the} {o:kids} {t:today}?", vi: "Hôm nay em đón các con được không?", k: "v" },
        { en: "I need {x:a} {o:tripod} to film {x:the} {o:lobby}.", vi: "Tôi cần một chân máy để quay sảnh.", k: "q" }
      ],
      use: [
        { en: "There is {x:a} {o:supermarket} near here.", vi: "Gần đây có một siêu thị.", k: "l" },
        { en: "{x:The} {o:Wi-Fi password} is on {x:the} {o:table}.", vi: "Mật khẩu Wi-Fi ở trên bàn.", k: "p" },
        { en: "Let's take {x:the} {o:kids} to {x:the} {o:beach}.", vi: "Mình đưa các con ra biển nhé.", k: "v" }
      ],
      keys: [["a room", "phụ âm → a"], ["an hour", "h câm → an"], ["a university", "u đọc “iu” → a"], ["the sea", "cái duy nhất"], ["the first floor", "số thứ tự"]],
      mistakes: [
        { bad: "I have a extra blanket.", good: "I have an extra blanket.", why: "<b>extra</b> bắt đầu bằng âm nguyên âm → <b>an</b>." },
        { bad: "She is teacher.", good: "She is a teacher.", why: "Nói nghề nghiệp phải có <b>a / an</b>." },
        { bad: "I go to the bed at 11.", good: "I go to bed at 11.", why: "Cụm cố định không dùng the: go to bed, go to school, at home." }
      ],
      tip: "<b>A / an</b> khi giới thiệu lần đầu, <b>the</b> từ lần thứ hai. Chọn a hay an theo <b>ÂM ĐỌC</b>, không theo chữ: an hour, a university.",
      quiz: [
        { t: "mc", q: "Do you have ___ umbrella?", opts: ["a", "an", "the"], a: 1, why: "umbrella bắt đầu bằng âm nguyên âm → <b>an</b>." },
        { t: "mc", q: "My wife is ___ interior designer.", opts: ["a", "an", "the"], a: 1, why: "Nói nghề, interior bắt đầu bằng nguyên âm → <b>an</b>." },
        { t: "mc", q: "Please close ___ door. It's cold.", opts: ["a", "an", "the"], a: 2, why: "Cái cửa ai cũng biết (cửa phòng này) → <b>the</b>." },
        { t: "fill", q: "We need ___ new camera for the videos.", a: ["a"], why: "new bắt đầu bằng phụ âm, chưa xác định → <b>a</b>." },
        { t: "order", a: "The key is on the table.", why: "Chìa khóa và cái bàn đều đã xác định → the." },
        { t: "err", s: "It takes a hour to get to the airport.", w: 2, fix: "an", why: "hour có h câm, đọc như “aua” → <b>an</b>." }
      ],
      apply: { task: "Tả sảnh hoặc phòng khách của bạn: 3 câu dùng a, an, the.", sample: ["There is a big plant in the lobby.", "The sofa is next to an old piano.", "The lamp on the desk is new."] },
      kids: {
        explain: "“A” là “một cái”, “the” là “cái đó đó”. Từ bắt đầu bằng a, e, i, o, u thì đổi a thành an.",
        ex: ["I have a dog.", "I eat an apple.", "The dog is big."],
        easy: "Bày quả táo, quả chuối, quả cam: bé cầm lên và nói “an apple”, “a banana”, “an orange”.",
        hard: "Bố mẹ nói một từ, các con thi giơ thẻ A hoặc AN (egg, cat, umbrella, hat, elephant…)."
      }
    },
    {
      id: "c1-so-nhieu", g: "tu", icon: "🔢", title: "Số ít – số nhiều", en: "Singular & plural",
      canDo: "Nói đúng số phòng, số khách, số đêm",
      when: "Từ hai cái trở lên thì danh từ thêm <b>-s / -es</b>. Tiếng Việt không đổi (“2 phòng”), tiếng Anh phải đổi: two room<b>s</b>.",
      formula: [
        { k: "Thường gặp: + s", parts: [["o", "room → rooms"], ["o", "night → nights"]], ex: "Three {o:nights} in two {o:rooms}.", vi: "Ba đêm ở hai phòng." },
        { k: "Đuôi s, x, ch, sh: + es", parts: [["o", "box → boxes"], ["o", "dish → dishes"]], ex: "Please put the {o:dishes} in the sink.", vi: "Vui lòng để bát đĩa vào bồn rửa." },
        { k: "Phụ âm + y: y → ies", parts: [["o", "family → families"], ["o", "city → cities"]], ex: "Many {o:families} stay here in summer.", vi: "Nhiều gia đình ở đây vào mùa hè." },
        { k: "Đặc biệt", parts: [["o", "child → children"], ["o", "person → people"]], ex: "We have four {o:children}.", vi: "Chúng tôi có bốn con." }
      ],
      pic: { e: "🛏️ ➜ 🛏️🛏️🛏️", cap: "one bed → three beds" },
      ex: [
        { en: "The room has two {o:beds} and three {o:pillows}.", vi: "Phòng có 2 giường và 3 gối.", k: "p" },
        { en: "Ten {o:people} booked for this weekend.", vi: "Mười người đặt phòng cuối tuần này.", k: "d" },
        { en: "I took fifty {o:photos} of the {o:bedrooms}.", vi: "Tôi chụp 50 tấm ảnh các phòng ngủ.", k: "q" },
        { en: "Our {o:children} love {o:stories} at bedtime.", vi: "Các con thích nghe truyện trước khi ngủ.", k: "k" }
      ],
      use: [
        { en: "How many {o:nights} would you like to stay?", vi: "Bạn muốn ở mấy đêm?", k: "d" },
        { en: "Each room has two {o:towels} per guest.", vi: "Mỗi phòng có 2 khăn cho mỗi khách.", k: "p" },
        { en: "Can you buy some {o:tomatoes} and two {o:boxes} of milk?", vi: "Em mua giúp ít cà chua và 2 hộp sữa nhé?", k: "v" }
      ],
      keys: [["two rooms", "có số đếm"], ["many guests", "nhiều"], ["some towels", "một vài"], ["a lot of photos", "rất nhiều"], ["children", "các con"]],
      mistakes: [
        { bad: "We have two room for you.", good: "We have two rooms for you.", why: "Có số từ 2 trở lên → thêm <b>s</b>." },
        { bad: "There are many peoples here.", good: "There are many people here.", why: "<b>people</b> đã là số nhiều, không thêm s." },
        { bad: "I need some informations.", good: "I need some information.", why: "information, luggage, furniture, advice là danh từ không đếm được → không thêm s." }
      ],
      tip: "Thấy số 2 trở lên, <b>many, some, a lot of</b> → nhớ gắn “đuôi s”. Nhóm không đếm được hay gặp ở khách sạn: <b>luggage, furniture, information, water, money</b>.",
      more: "Muốn đếm thứ không đếm được thì thêm đơn vị: two pieces of luggage (hai kiện hành lý), a bottle of water (một chai nước).",
      quiz: [
        { t: "mc", q: "We have three ___ for families.", opts: ["room", "rooms", "roomes"], a: 1, why: "three → số nhiều, thêm <b>s</b>." },
        { t: "mc", q: "How many ___ are staying with you?", opts: ["child", "childs", "children"], a: 2, why: "child → <b>children</b> (đặc biệt)." },
        { t: "mc", q: "Can I leave my ___ here?", opts: ["luggage", "luggages", "a luggages"], a: 0, why: "<b>luggage</b> không đếm được, không thêm s." },
        { t: "fill", q: "I bought two new ___ (sofa) for the lobby.", a: ["sofas"], why: "sofa → sofas." },
        { t: "fill", q: "Please wash the ___ (dish).", a: ["dishes"], why: "Đuôi <b>sh</b> → thêm <b>es</b>." },
        { t: "order", a: "We have four children.", why: "four + children." },
        { t: "err", s: "Five person are waiting at the reception.", w: 1, fix: "people", why: "person số nhiều là <b>people</b>." }
      ],
      apply: { task: "Viết 3 câu về số phòng, số khách, số đêm của một đơn đặt phòng gần đây.", sample: ["Two guests booked one room.", "They stayed for three nights.", "They had four suitcases."] },
      kids: {
        explain: "Một cái thì để yên, nhiều cái thì thêm “s” như cái đuôi.",
        ex: ["One cat, two cats.", "I have three toys.", "I see many birds."],
        easy: "Đếm đồ chơi cùng bé: one car, two cars, three cars…",
        hard: "Bố mẹ nói số ít (child, box, mouse), các con thi nói số nhiều (children, boxes, mice)."
      }
    },
    {
      id: "c1-cau-truc", g: "cau", icon: "🚂", title: "Thứ tự câu S + V + O", en: "Sentence order",
      canDo: "Tự ghép câu hoàn chỉnh, đúng thứ tự",
      when: "Câu tiếng Anh xếp như đoàn tàu: <b>AI → LÀM GÌ → CÁI GÌ → Ở ĐÂU → KHI NÀO</b>. Nơi chốn trước, thời gian để cuối.",
      formula: [
        { k: "Câu cơ bản", parts: [["s", "S: ai"], ["v", "V: làm gì"], ["o", "O: cái gì"]], ex: "{s:My wife} {v:decorates} {o:the rooms}.", vi: "Vợ tôi trang trí các phòng." },
        { k: "Câu đầy đủ", parts: [["s", "S"], ["v", "V"], ["o", "O"], ["t", "ở đâu"], ["t", "khi nào"]], ex: "{s:I} {v:film} {o:the rooms} {t:at the homestay} {t:every Monday}.", vi: "Tôi quay các phòng ở homestay mỗi thứ Hai." },
        { k: "S + V + tính từ", parts: [["s", "S"], ["v", "be / look / feel"], ["a", "tính từ"]], ex: "{s:The room} {v:looks} {a:great}.", vi: "Căn phòng trông tuyệt." }
      ],
      pic: { e: "👤 ➜ ⚡ ➜ 📦 ➜ 📍 ➜ ⏰", cap: "Ai → làm gì → cái gì → ở đâu → khi nào" },
      ex: [
        { en: "{s:The guests} {v:ordered} {o:breakfast} {t:in their room} {t:this morning}.", vi: "Khách gọi bữa sáng tại phòng sáng nay.", k: "d" },
        { en: "{s:I} {v:posted} {o:a new video} {t:on Facebook} {t:yesterday}.", vi: "Tôi đăng một video mới lên Facebook hôm qua.", k: "q" },
        { en: "{s:We} {v:painted} {o:the walls} {t:last week}.", vi: "Chúng tôi sơn tường tuần trước.", k: "c" },
        { en: "{s:The kids} {v:eat} {o:breakfast} {t:at home} {t:at 6:30}.", vi: "Các con ăn sáng ở nhà lúc 6 giờ 30.", k: "k" }
      ],
      use: [
        { en: "{s:We} {v:serve} {o:breakfast} {t:in the garden} {t:from 7 a.m.}", vi: "Chúng tôi phục vụ bữa sáng ở vườn từ 7 giờ.", k: "d" },
        { en: "{s:I} {v:will send} {o:you} {o:the map} {t:tonight}.", vi: "Tối nay tôi sẽ gửi bạn bản đồ.", k: "l" },
        { en: "{s:I} {v:love} {o:your cooking}, honey.", vi: "Anh mê món em nấu.", k: "v" }
      ],
      keys: [["every day", "thời gian, để cuối"], ["at home", "nơi chốn"], ["in the morning", "thời gian"], ["yesterday", "thời gian"]],
      mistakes: [
        { bad: "I every day clean the rooms.", good: "I clean the rooms every day.", why: "Thời gian (<b>every day</b>) để cuối câu." },
        { bad: "I bought yesterday a lamp.", good: "I bought a lamp yesterday.", why: "Không chen thời gian vào giữa động từ và cái được mua." },
        { bad: "Very beautiful this room.", good: "This room is very beautiful.", why: "Chủ ngữ đứng đầu, rồi đến động từ <b>is</b>." }
      ],
      tip: "Nhớ câu thần chú <b>“AI – LÀM – GÌ – ĐÂU – LÚC”</b>: như xếp toa tàu, toa nào đúng chỗ toa đó.",
      quiz: [
        { t: "order", a: "My wife cooks dinner every evening.", why: "Ai (My wife) → làm gì (cooks) → cái gì (dinner) → khi nào." },
        { t: "order", a: "We clean the rooms in the morning.", why: "Thời gian <b>in the morning</b> để cuối." },
        { t: "mc", q: "Câu nào đúng thứ tự?", opts: ["I bought yesterday new curtains.", "I bought new curtains yesterday.", "Yesterday bought I new curtains."], a: 1, why: "Thời gian để cuối câu." },
        { t: "mc", q: "Câu nào đúng?", opts: ["The guests at 2 p.m. arrived.", "The guests arrived at 2 p.m.", "Arrived the guests at 2 p.m."], a: 1, why: "Ai → làm gì → khi nào." },
        { t: "order", a: "The guests are in the garden now.", why: "Nơi chốn trước, thời gian sau." }
      ],
      apply: { task: "Viết 3 câu về việc bạn làm hôm nay theo thứ tự Ai – Làm gì – Cái gì – Ở đâu – Khi nào.", sample: ["I cleaned the balcony this morning.", "My wife bought flowers at the market.", "We filmed the new room in the afternoon."] },
      kids: {
        explain: "Câu tiếng Anh giống đoàn tàu: toa “ai” đi đầu, rồi toa “làm gì”, rồi toa “cái gì”.",
        ex: ["I eat rice.", "Mom reads a book.", "The dog plays with a ball."],
        easy: "Bé cầm 3 tấm hình (bé, ăn, quả táo), bố mẹ giúp bé xếp thành hàng rồi nói “I eat apples”.",
        hard: "Viết từng từ ra giấy rời, xáo trộn, các con thi xếp lại thành câu đúng nhanh nhất."
      }
    },
    {
      id: "c1-hoi-phu-dinh", g: "cau", icon: "❓", title: "Câu hỏi & phủ định", en: "Questions & negatives",
      canDo: "Hỏi khách và trả lời “không” lịch sự",
      when: "Muốn nói <b>KHÔNG</b> hoặc <b>HỎI</b>, tiếng Anh cần “người giúp”: có am / is / are thì dùng luôn nó; với động từ thường thì mượn <b>do / does</b>.",
      formula: [
        { k: "Phủ định với động từ thường", parts: [["s", "S"], ["v", "don't / doesn't"], ["v", "V nguyên mẫu"], ["o", "…"]], ex: "{s:We} {v:don't allow} {o:pets}.", vi: "Chúng tôi không nhận thú cưng." },
        { k: "Câu hỏi Có / Không", parts: [["v", "Do / Does"], ["s", "S"], ["v", "V"], ["o", "…?"]], ex: "{v:Do} {s:you} {v:need} {o:a taxi}?", vi: "Bạn có cần taxi không?" },
        { k: "Câu hỏi có từ để hỏi", parts: [["x", "What / Where / When / How"], ["v", "do / does"], ["s", "S"], ["v", "V?"]], ex: "{x:What time} {v:do} {s:you} {v:want} {o:breakfast}?", vi: "Bạn muốn ăn sáng lúc mấy giờ?" }
      ],
      pic: { e: "🙂❓ ➜ 👍 / 🙅", cap: "Do you…? → Yes, I do. / No, I don't." },
      ex: [
        { en: "{x:Where} {v:do} {s:you} {v:want} to go {t:tomorrow}?", vi: "Ngày mai bạn muốn đi đâu?", k: "l" },
        { en: "{s:The room} {v:doesn't have} {o:a bathtub}.", vi: "Phòng không có bồn tắm.", k: "p" },
        { en: "{v:Does} {s:the light} {v:look} {a:OK} on camera?", vi: "Ánh sáng lên hình ổn không?", k: "q" },
        { en: "{s:The kids} {v:don't like} {o:vegetables}.", vi: "Các con không thích ăn rau.", k: "k" }
      ],
      use: [
        { en: "{x:How many} nights {v:do} {s:you} {v:want} to stay?", vi: "Bạn muốn ở mấy đêm?", k: "d" },
        { en: "I'm sorry, {s:we} {v:don't have} {o:any rooms} {t:tonight}.", vi: "Xin lỗi, tối nay chúng tôi hết phòng.", k: "n" },
        { en: "{x:What} {v:do} {s:you} {v:want} for dinner, honey?", vi: "Tối nay em muốn ăn gì?", k: "v" }
      ],
      keys: [["do, does", "mượn để hỏi"], ["don't, doesn't", "không"], ["What", "gì"], ["Where", "ở đâu"], ["When", "khi nào"], ["How much", "bao nhiêu tiền"]],
      mistakes: [
        { bad: "You need a taxi?", good: "Do you need a taxi?", why: "Câu hỏi chuẩn cần <b>Do</b> đứng đầu (nói chuyện thân mật mới bỏ)." },
        { bad: "She don't like coffee.", good: "She doesn't like coffee.", why: "He, she, it đi với <b>doesn't</b>." },
        { bad: "Does he likes the room?", good: "Does he like the room?", why: "Đã có <b>does</b> thì động từ trở về nguyên mẫu (like)." }
      ],
      tip: "Có am / is / are → đảo nó lên đầu để hỏi. Không có → “mượn” <b>Do / Does</b>. Đã mượn does thì động từ bỏ s.",
      more: "Từ để hỏi: What (gì), Where (đâu), When (khi nào), Who (ai), Why (tại sao), How (thế nào), How much (bao nhiêu tiền), How many (bao nhiêu cái).",
      quiz: [
        { t: "mc", q: "___ you have a reservation?", opts: ["Are", "Do", "Does"], a: 1, why: "you + động từ thường have → <b>Do</b>." },
        { t: "mc", q: "The homestay ___ have a pool.", opts: ["don't", "doesn't", "isn't"], a: 1, why: "The homestay = it → <b>doesn't</b>." },
        { t: "mc", q: "___ time is check-out?", opts: ["What", "Where", "Who"], a: 0, why: "Hỏi giờ → <b>What time</b>." },
        { t: "fill", q: "___ much is the room per night?", a: ["How"], why: "Hỏi giá → <b>How much</b>." },
        { t: "order", a: "Do you need an extra bed?", why: "Do + you + need + …?" },
        { t: "err", s: "Does your wife likes flowers?", w: 3, fix: "like", why: "Có does → động từ nguyên mẫu <b>like</b>." }
      ],
      apply: { task: "Viết 3 câu hỏi bạn hay hỏi khách khi họ nhắn tin đặt phòng.", sample: ["How many people are coming?", "What time do you arrive?", "Do you need airport pickup?"] },
      kids: {
        explain: "Muốn hỏi thì đưa “Do” lên đầu câu, giống như giơ tay xin hỏi.",
        ex: ["Do you like cake?", "Yes, I do.", "No, I don't."],
        easy: "Bố mẹ hỏi “Do you like…?” kèm đồ thật (milk, candy), bé gật đầu nói “Yes” hoặc lắc đầu nói “No”.",
        hard: "Trò 20 câu hỏi: một người nghĩ một con vật, các con hỏi “Does it fly? Does it swim?” để đoán."
      }
    }
  ]
});
