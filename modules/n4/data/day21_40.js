// ==========================================
// KURIKULUM JLPT N4: HARI 21 - 40
// ==========================================

Object.assign(N4_DB, {
  day21: {
    hafalan: [
      { k: "食べています", r: "たべています", a: "sedang makan (keadaan sedang berlangsung)" },
      { k: "見ています", r: "みています", a: "sedang menonton / melihat" },
      { k: "降っていました", r: "ふっていました", a: "sedang turun hujan/salju (lampau)" },
      { k: "働いています", r: "はたらいています", a: "sedang bekerja / bekerja rutin di ..." },
      { k: "働いていました", r: "はたらいていました", a: "bekerja pada masa lalu (lampau)" },
      { k: "勉強しています", r: "べんきょうしています", a: "sedang belajar / belajar rutin di ..." },
      { k: "飲んでいます", r: "のんでいます", a: "sedang minum / rutin minum" },
      { k: "電話", r: "でんわ", a: "telepon" },
      { k: "一日中", r: "いちにちじゅう", a: "sepanjang hari" },
      { k: "インドネシア大学", r: "インドネシアだいがく", a: "Universitas Indonesia (UI)" },
      { k: "トヨタ", r: "トヨタ", a: "Toyota" },
      { k: "レストラン", r: "レストラン", a: "restoran" },
      { k: "主婦", r: "しゅふ", a: "ibu rumah tangga" },
      { k: "毎朝", r: "まいあさ", a: "setiap pagi" },
      { k: "バス", r: "バス", a: "bus" },
      { k: "通勤します", r: "つうきんします", a: "pergi ke tempat kerja / komuter" },
      { k: "毎日", r: "まいにち", a: "setiap hari" },
      { k: "サッカー", r: "サッカー", a: "sepak bola" },
      { k: "父", r: "ちち", a: "ayah (saya)" },
      { k: "十年前", r: "じゅうねんまえ", a: "sepuluh tahun yang lalu" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: アユさん、 今 部屋 で 何 を しています か。 アユ: 来客 の 準備 で 部屋 を 掃除しています よ。",
        ro: "ユミ: アユさん、 いま へや で なに を しています か。 アユ: らいきゃく の じゅんび で へや を そうじしています よ。",
        id: "Yumi: Ayu, sekarang kamu sedang melakukan apa di kamar? | Ayu: Untuk persiapan tamu, saya sedang membersihkan kamar lho.",
        slots: [
          { target: "しています", opts: ["します|します", "しています|しています", "しました|しました", "しよう|しよう"] },
          { target: "準備", opts: ["準備|じゅんび", "電話|でんわ", "事故|じこ", "報告|ほうこく"] },
          { target: "掃除しています", opts: ["掃除します|そうじします", "掃除しています|そうじしています", "掃除しました|そうじしました", "掃除してあります|そうじしてあります"] }
        ],
        u: "部屋 を 掃除しています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang membersihkan kamar lho."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 昼ごはん は もう 食べました か。 ブディ: 今 ちょうど 駅前 の 店 で ラーメン を 食べています。",
        ro: "ケンジ: ブディさん、 ひるごはん は もう たべました か。 ブディ: いま ちょうど えきまえ の みせ で ラーメン を たべています。",
        id: "Kenji: Budi, apakah kamu sudah makan siang? | Budi: Sekarang kebetulan saya sedang makan ramen di kedai depan stasiun.",
        slots: [
          { target: "食べました", opts: ["食べます|たべます", "食べました|たべました", "食べよう|たべよう", "食べない|たべない"] },
          { target: "店", opts: ["店|みせ", "部屋|へや", "バス|バス", "公園|こうえん"] },
          { target: "食べています", opts: ["食べています|たべています", "食べ始めます|たべはじめます", "食べ終わります|たべおわります", "食べてあります|たべてあります"] }
        ],
        u: "ラーメン を 食べています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang makan ramen"
      }),
      buildN4Item({
        jp: "さくら: たけしさん は さっき から 廊下 で 何 を しています か。 たけし: 今 実家 に いる 友達 と 電話 を しています。",
        ro: "さくら: たけしさん は さっき から ろうか で なに を しています か。 たけし: いま じっか に いる ともだち と でんわ を しています。",
        id: "Sakura: Takeshi sejak tadi sedang melakukan apa di koridor? | Takeshi: Sekarang saya sedang menelepon teman yang ada di kampung halaman.",
        slots: [
          { target: "廊下", opts: ["廊下|ろうか", "冷蔵庫|れいぞうこ", "レストラン|レストラン", "大学|だいがく"] },
          { target: "電話", opts: ["電話|でんわ", "手紙|てがみ", "写真|しゃしん", "メモ|メモ"] },
          { target: "しています", opts: ["しています|しています", "しました|しました", "しよう|しよう", "してあります|してあります"] }
        ],
        u: "友達 と 電話 を しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang menelepon teman"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今 何 を しています か。 ケンジ: 部屋 で ゆっくり 日本 の テレビ を 見ています。",
        ro: "ブディ: ケンジさん、 いま なに を しています か。 ケンジ: へや で ゆっくり にほん の テレビ を みています。",
        id: "Budi: Kenji, apa yang sedang Anda lakukan sekarang? | Kenji: Di kamar saya sedang santai menonton TV Jepang.",
        slots: [
          { target: "しています", opts: ["します|します", "しています|しています", "しました|しました", "しない|しない"] },
          { target: "ゆっくり", opts: ["ゆっくり|ゆっくり", "急に|きゅうに", "必ず|かならず", "まだ|まだ"] },
          { target: "見ています", opts: ["見ています|みています", "見ます|みます", "見ました|みました", "見終わります|みおわります"] }
        ],
        u: "テレビ を 見ています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menonton tv"
      }),
      buildN4Item({
        jp: "リナ: シタさん、 もうすぐ 外出 する 予定 です か。 シタ: いえ、 今 雨 が 降っています から、 止む まで 待ちます。",
        ro: "リナ: シタさん、 もうすぐ がいしゅつ する よてい です か。 シタ: いえ、 いま あめ が ふっています から、 やむ まで まちます。",
        id: "Rina: Sita, apakah sebentar lagi berencana keluar rumah? | Sita: Tidak, karena sekarang hujan sedang turun, saya menunggu sampai reda.",
        slots: [
          { target: "する", opts: ["する|する", "して|して", "した|した", "しよう|しよう"] },
          { target: "降っています", opts: ["降っています|ふっています", "降りました|ふりました", "降りだします|ふりだします", "降るところ|ふるところ"] },
          { target: "止む", opts: ["止む|やむ", "止んで|やんで", "止んだ|やんだ", "止まない|やまない"] }
        ],
        u: "今 雨 が 降っています",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang hujan sedang turun"
      }),
      buildN4Item({
        jp: "アユ: 昨日 は いい 天気 で 外出しやすかった です か。 ユミ: いいえ、 昨日 は 一日中 強い 雨 が 降っていました。",
        ro: "アユ: きのう は いい てんき で がいしゅつしやすかった です か。 ユミ: いいえ、 きのう は いちにちじゅう つよい あめ が ふっていました。",
        id: "Ayu: Kemarin apakah cuacanya bagus dan mudah keluar rumah? | Yumi: Tidak, kemarin hujan deras terus turun sepanjang hari.",
        slots: [
          { target: "天気", opts: ["天気|てんき", "意味|いみ", "電話|でんわ", "規則|きそく"] },
          { target: "一日中", opts: ["一日中|いちにちじゅう", "毎朝|まいあさ", "毎日|まいにち", "十年前|じゅうねんまえ"] },
          { target: "降っていました", opts: ["降っています|ふっています", "降っていました|ふっていました", "降り始めます|ふりはじめます", "降るはずです|ふるはずです"] }
        ],
        u: "昨日 は 一日中 強い 雨 が 降っていました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemarin hujan deras terus turun sepanjang hari."
      }),
      buildN4Item({
        jp: "ケンジ: 夕方 に 電話 した とき、 台所 に いました か。 さくら: はい、 ちょうど 家族 の 夕食 を 作っていました。",
        ro: "ケンジ: ゆうがた に でんわ した とき、 だいどころ に いました か。 さくら: はい、 ちょうど かぞく の ゆうしょく を つくっていました。",
        id: "Kenji: Saat saya menelepon sore tadi, apakah kamu ada di dapur? | Sakura: Ya, kebetulan saat itu saya sedang membuat makan malam keluarga.",
        slots: [
          { target: "電話", opts: ["電話|でんわ", "質問|しつもん", "掃除|そうじ", "約束|やくそく"] },
          { target: "家族", opts: ["家族|かぞく", "主婦|しゅふ", "父|ちち", "社長|しゃちょう"] },
          { target: "作っていました", opts: ["作っています|つくっています", "作っていました|つくっていました", "作ります|つくります", "作りました|つくりました"] }
        ],
        u: "夕食 を 作っていました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saat itu saya sedang membuat makan malam"
      }),
      buildN4Item({
        jp: "たけし: ブディさん は どこ の 大学 で 何 を 学んで います か。 ブディ: 私 は インドネシア大学 で 経済 を 勉強しています。",
        ro: "たけし: ブディさん は どこ の だいがく で なに を まなんで います か。 ブディ: わたし は インドネシアだいがく で けいざい を べんきょうしています。",
        id: "Takeshi: Budi belajar apa dan di universitas mana? | Budi: Saya belajar ekonomi di Universitas Indonesia.",
        slots: [
          { target: "インドネシア大学", opts: ["インドネシア大学|インドネシアだいがく", "東京大学|とうきょうだいがく", "大阪大学|おおさかだいがく", "京都大学|きょうとだいがく"] },
          { target: "経済", opts: ["経済|けいざい", "中国語|ちゅうごくご", "英語|えいご", "サッカー|サッカー"] },
          { target: "勉強しています", opts: ["勉強しています|べんきょうしています", "勉強しました|べんきょうしました", "勉強しよう|べんきょうしよう", "勉強し終わります|べんきょうしおわります"] }
        ],
        u: "インドネシア大学 で 経済 を 勉強しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belajar ekonomi di universitas indonesia."
      }),
      buildN4Item({
        jp: "リナ: ケンジさん の お兄さん は 今 どんな 仕事 を して います か。 ケンジ: 彼 は 大きな トヨタ で エンジニア として 働いています。",
        ro: "リナ: ケンジさん の おにいさん は いま どんな しごと を して います か。 ケンジ: かれ は おおきな トヨタ で エンジニア として はたらいています。",
        id: "Rina: Kakak laki-laki Kenji sekarang bekerja sebagai apa? | Kenji: Dia bekerja di perusahaan besar Toyota sebagai insinyur.",
        slots: [
          { target: "仕事", opts: ["仕事|しごと", "電話|でんわ", "掃除|そうじ", "食事|しょくじ"] },
          { target: "トヨタ", opts: ["トヨタ|トヨタ", "レストラン|レストラン", "バス|バス", "サッカー|サッカー"] },
          { target: "働いています", opts: ["働いています|はたらいています", "働きました|はたらきました", "働き始めます|はたらきはじめます", "働きだします|はたらきだします"] }
        ],
        u: "大きな トヨタ で エンジニア として 働いています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bekerja di perusahaan besar toyota sebagai insinyur."
      }),
      buildN4Item({
        jp: "ユミ: シタさん の お姉さん も 同じ 会社 に 勤めて います か。 シタ: いいえ、 彼女 は 駅前 の レストラン で 働いています。",
        ro: "ユミ: シタさん の おねえさん も おなじ かいしゃ に つとめて います か。 シタ: いいえ、 かのじょ は えきまえ の レストラン で はたらいています。",
        id: "Yumi: Apakah kakak perempuan Sita juga bekerja di perusahaan yang sama? | Sita: Tidak, dia bekerja di restoran depan stasiun.",
        slots: [
          { target: "同じ", opts: ["同じ|おなじ", "違う|ちがう", "新しい|あたらしい", "古い|ふるい"] },
          { target: "レストラン", opts: ["レストラン|レストラン", "トヨタ|トヨタ", "バス|バス", "サッカー|サッカー"] },
          { target: "働いています", opts: ["働いています|はたらいています", "働いていました|はたらいていました", "働きます|はたらきます", "働き終わります|はたらきおわります"] }
        ],
        u: "駅前 の レストラン で 働いています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bekerja di restoran depan stasiun."
      }),
      buildN4Item({
        jp: "アユ: さくらさん の お母さん は 外 で お仕事 を して います か。 さくら: いいえ、 母 は 毎日 家 で 主婦 を しています。",
        ro: "アユ: さくらさん の おかあさん は そと で おしごと を して います か。 さくら: いいえ、 はは は まいにち いえ で しゅふ を しています。",
        id: "Ayu: Apakah ibu Sakura bekerja di luar? | Sakura: Tidak, ibu setiap hari mengurus rumah sebagai ibu rumah tangga.",
        slots: [
          { target: "外", opts: ["外|そと", "中|なか", "前|まえ", "上|うえ"] },
          { target: "主婦", opts: ["主婦|しゅふ", "看護師|かんごし", "部長|ぶちょう", "弁護士|べんごし"] },
          { target: "しています", opts: ["しています|しています", "しました|しました", "します|します", "してあります|してあります"] }
        ],
        u: "主婦 を しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mengurus rumah sebagai ibu rumah tangga."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は いつも 電車 で 会社 へ 行きます か。 ケンジ: いえ、 私 は 毎朝 家 の 前 から バス で 通勤しています。",
        ro: "ブディ: ケンジさん は いつも でんしゃ で かいしゃ へ いきます か。 ケンジ: いえ、 わたし は まいあさ いえ の まえ から バス で つうきんしています。",
        id: "Budi: Kenji apakah selalu pergi ke kantor naik kereta? | Kenji: Tidak, saya setiap pagi pergi ke kantor naik bus dari depan rumah.",
        slots: [
          { target: "毎朝", opts: ["毎朝|まいあさ", "一日中|いちにちじゅう", "十年前|じゅうねんまえ", "先週|せんしゅう"] },
          { target: "バス", opts: ["バス|バス", "バイク|バイク", "トヨタ|トヨタ", "テレビ|テレビ"] },
          { target: "通勤しています", opts: ["通勤しています|つうきんしています", "通勤しました|つうきんしました", "通勤しましょう|つうきんしましょう", "通勤したい|つうきんしたい"] }
        ],
        u: "毎朝 家 の 前 から バス で 通勤しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap pagi pergi ke kantor naik bus dari depan rumah."
      }),
      buildN4Item({
        jp: "たけし: ケンさん は 放課後 も 元気 に 運動 します ね。 シタ: はい、 ケンさん は 健康 の ため に 毎日 サッカー を しています。",
        ro: "たけし: ケンさん は ほうかご も げんき に うんどう します ね。 シタ: はい、 ケンさん は けんこう の ため に まいにち サッカー を しています。",
        id: "Takeshi: Ken sepulang sekolah pun berolahraga dengan bersemangat ya. | Sita: Ya, demi kesehatan Ken bermain sepak bola setiap hari.",
        slots: [
          { target: "毎日", opts: ["毎日|まいにち", "一日中|いちにちじゅう", "十年前|じゅうねんまえ", "昨日|きのう"] },
          { target: "サッカー", opts: ["サッカー|サッカー", "バス|バス", "ラーメン|ラーメン", "ジュース|ジュース"] },
          { target: "しています", opts: ["しています|しています", "していました|していました", "しました|しました", "してあります|してあります"] }
        ],
        u: "毎日 サッカー を しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermain sepak bola setiap hari."
      }),
      buildN4Item({
        jp: "リナ: ブディさん の お父さん は 朝 起きて から 何 を 飲みます か。 ブディ: 私 の 父 は 毎朝 砂糖 なし の コーヒー を 飲んでいます。",
        ro: "リナ: ブディさん の おとうさん は あさ おきて から なに を のみます か。 ブディ: わたし の ちち は まいあさ さとう なし の コーヒー を のんでいます。",
        id: "Rina: Ayah Budi minum apa setelah bangun pagi? | Budi: Ayah saya setiap pagi minum kopi tanpa gula.",
        slots: [
          { target: "父", opts: ["父|ちち", "母|はは", "兄|あに", "姉|あね"] },
          { target: "コーヒー", opts: ["コーヒー|コーヒー", "ジュース|ジュース", "お酒|おさけ", "ラーメン|ラーメン"] },
          { target: "飲んでいます", opts: ["飲んでいます|のんでいます", "飲みました|のみました", "飲みすぎました|のみすぎました", "飲み終わりました|のみおわりました"] }
        ],
        u: "私 の 父 は 毎朝 砂糖 なし の コーヒー を 飲んでいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayah saya setiap pagi minum kopi tanpa gula."
      }),
      buildN4Item({
        jp: "アユ: ケンジさん は ずっと ジャカルタ に 住んで いる ん です か。 ケンジ: いえ、 十年前 は 日本 の 大阪 で 働いていました。",
        ro: "アユ: ケンジさん は ずっと ジャカルタ に すんで いる ん です か。 ケンジ: いえ、 じゅうねんまえ は にほん の おおさか で はたらいていました。",
        id: "Ayu: Apakah Kenji dari dulu tinggal di Jakarta? | Kenji: Tidak, sepuluh tahun yang lalu saya bekerja di Osaka, Jepang.",
        slots: [
          { target: "住んで いる", opts: ["住んでいる|すんでいる", "住んでいた|すんでいた", "住む|すむ", "住んだ|すんだ"] },
          { target: "十年前", opts: ["十年前|じゅうねんまえ", "毎朝|まいあさ", "毎日|まいにち", "一日中|いちにちじゅう"] },
          { target: "働いていました", opts: ["働いています|はたらいています", "働いていました|はたらいていました", "働きます|はたらきます", "働き始めました|はたらきはじめました"] }
        ],
        u: "十年前 は 日本 の 大阪 で 働いていました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sepuluh tahun yang lalu saya bekerja di osaka, jepang."
      }),
      buildN4Item({
        jp: "さくら: ユミさん は 子供 の ころ から 読書 が 好き でした か。 ユミ: はい、 学生 の ころ 毎晩 寝る 前 に 本 を 読んでいました。",
        ro: "さくら: ユミさん は こども の ころ から どくしょ が すき でした か。 ユミ: はい、 がくせい の ころ まいばん ねる まえ に ほん を よんでいました。",
        id: "Sakura: Yumi apakah sejak kecil suka membaca? | Yumi: Ya, sewaktu masih pelajar setiap malam sebelum tidur saya biasa membaca buku.",
        slots: [
          { target: "寝る", opts: ["寝る|ねる", "寝て|ねて", "寝た|ねた", "寝ない|ねない"] },
          { target: "本", opts: ["本|ほん", "新聞|しんぶん", "テレビ|テレビ", "メモ|メモ"] },
          { target: "読んでいました", opts: ["読んでいます|よんでいます", "読んでいました|よんでいました", "読み始めました|よみはじめました", "読み終わりました|よみおわりました"] }
        ],
        u: "毎晩 寝る 前 に 本 を 読んでいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap malam sebelum tidur saya biasa membaca buku."
      }),
      buildN4Item({
        jp: "ブディ: たけしさん は 休日 の 午前中 に よく 何 を します か。 たけし: 体力 を つける ため に 毎週 日曜日 に 泳いでいます。",
        ro: "ブディ: たけしさん は きゅうじつ の ごぜんちゅう に よく なに を します か。 たけし: たいりょく を つける ため に まいしゅう にちようび に およいでいます。",
        id: "Budi: Takeshi sering melakukan apa pada pagi hari libur? | Takeshi: Untuk melatih stamina, setiap hari Minggu saya rutin berenang.",
        slots: [
          { target: "休日", opts: ["休日|きゅうじつ", "毎日|まいにち", "毎朝|まいあさ", "今日から|きょうから"] },
          { target: "つける", opts: ["つける|つける", "つけて|つけて", "つけた|つけた", "つけない|つけない"] },
          { target: "泳いでいます", opts: ["泳いでいます|およいでいます", "泳ぎます|およぎます", "泳ぎました|およぎました", "泳ごう|およごう"] }
        ],
        u: "毎週 日曜日 に 泳いでいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap hari minggu saya rutin berenang."
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 来月 の 試験 に 向けて 最近 何 を 頑張って います か。 リナ: 今月 は 毎日 クラス で 日本語 を 練習しています。",
        ro: "ケンジ: リナさん、 らいげつ の しけん に むけて さいきん なに を がんばって います か。 リナ: こんげつ は まいにち クラス で にほんご を れんしゅうしています。",
        id: "Kenji: Rina, menjelang ujian bulan depan belakangan ini kamu sedang giat melakukan apa? | Rina: Bulan ini setiap hari saya rutin berlatih bahasa Jepang di kelas.",
        slots: [
          { target: "試験", opts: ["試験|しけん", "食事|しょくじ", "電話|でんわ", "掃除|そうじ"] },
          { target: "毎日", opts: ["毎日|まいにち", "一日中|いちにちじゅう", "十年前|じゅうねんまえ", "昨日|きのう"] },
          { target: "練習しています", opts: ["練習しています|れんしゅうしています", "練習しました|れんしゅうしました", "練習します|れんしゅうします", "練習しましょう|れんしゅうしましょう"] }
        ],
        u: "毎日 クラス で 日本語 を 練習しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap hari saya rutin berlatih bahasa jepang di kelas."
      }),
      buildN4Item({
        jp: "シタ: アユさん は 朝 何時 ごろ 電車 で 通勤します か。 アユ: 七時 に 家 を 出て、 今 高校 で 英語 を 教えています。",
        ro: "シタ: アユさん は あさ なんじ ごろ でんしゃ で つうきんします か。 アユ: しちじ に いえ を でて、 いま こうこう で えいご を おしえています。",
        id: "Sita: Ayu pagi sekitar jam berapa pergi ke tempat kerja naik kereta? | Ayu: Saya keluar rumah jam tujuh, dan sekarang saya mengajar bahasa Inggris di SMA.",
        slots: [
          { target: "通勤します", opts: ["通勤します|つうきんします", "掃除します|そうじします", "到着します|とうちゃくします", "運転します|うんてんします"] },
          { target: "出て", opts: ["出る|でる", "出て|でて", "出た|でた", "出ない|でない"] },
          { target: "教えています", opts: ["教えています|おしえています", "教えます|おしえます", "教えました|おしえました", "教えてあります|おしえてあります"] }
        ],
        u: "高校 で 英語 を 教えています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mengajar bahasa inggris di sma."
      }),
      buildN4Item({
        jp: "ユミ: ブディさん、 今 机 で 何 か レポート を 書いています か。 ブディ: はい、 そして 毎日 寝る 前 に 日本語 の 日記 も 書いています。",
        ro: "ユミ: ブディさん、 いま つくえ で なに か レポート を かいています か。 ブディ: はい、 そして まいにち ねる まえ に にほんご の にっき も かいています。",
        id: "Yumi: Budi, apakah sekarang kamu sedang menulis suatu laporan di meja? | Budi: Ya, lalu setiap hari sebelum tidur saya juga menulis buku harian bahasa Jepang.",
        slots: [
          { target: "書いています", opts: ["書いています|かいています", "書きました|かきました", "書きます|かきます", "書き終わりました|かきおわりました"] },
          { target: "毎日", opts: ["毎日|まいにち", "毎朝|まいあさ", "一日中|いちにちじゅう", "十年前|じゅうねんまえ"] },
          { target: "書いています", opts: ["書いています|かいています", "書いていました|かいていました", "書き始めます|かきはじめます", "書いてあります|かいてあります"] }
        ],
        u: "毎日 寝る 前 に 日本語 の 日記 も 書いています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap hari sebelum tidur saya juga menulis buku harian bahasa jepang."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ケンジ: アユさん、 今 冷蔵庫 で ジュース を 冷やしています か。 アユ: はい、 さっき 冷やし始めました から 今 ちょうど 冷やしています。",
        ro: "ケンジ: アユさん、 いま れいぞうこ で ジュース を ひやしています か。 アユ: はい、 さっき ひやしはじめました から いま ちょうど ひやしています。",
        id: "Kenji: Ayu, apakah sekarang kamu sedang mendinginkan jus di kulkas? | Ayu: Ya, karena baru mulai mendinginkan tadi, sekarang pas sedang mendinginkannya.",
        slots: [
          { target: "冷やしています", opts: ["冷やしています|ひやしています", "冷やすところです|ひやすところです", "冷やし終わりました|ひやしおわりました", "冷やしました|ひやしました"] },
          { target: "冷やし始めました", opts: ["冷やし始めました|ひやしはじめました", "冷やし終わりました|ひやしおわりました", "冷やすところです|ひやすところです", "冷やします|ひやします"] },
          { target: "冷やしています", opts: ["冷やしています|ひやしています", "冷やしていました|ひやしていました", "冷やします|ひやします", "冷やしましょう|ひやしましょう"] }
        ],
        u: "今 ちょうど 冷やしています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang pas sedang mendinginkannya."
      }),
      buildN4Item({
        jp: "さくら: 昨日 の 午後 は 公園 で サッカー が できました か。 たけし: いえ、 昨日 は 一日中 雨 が 降っていました から できませんでした。",
        ro: "さくら: きのう の ごご は こうえん で サッカー が できました か。 たけし: いえ、 きのう は いちにちじゅう あめ が ふっていました から できませんでした。",
        id: "Sakura: Kemarin sore apakah bisa bermain sepak bola di taman? | Takeshi: Tidak, karena kemarin hujan sedang turun sepanjang hari jadi tidak bisa.",
        slots: [
          { target: "サッカー", opts: ["サッカー|サッカー", "バス|バス", "テレビ|テレビ", "レストラン|レストラン"] },
          { target: "一日中", opts: ["一日中|いちにちじゅう", "毎朝|まいあさ", "毎日|まいにち", "十年前|じゅうねんまえ"] },
          { target: "降っていました", opts: ["降っていました|ふっていました", "降っています|ふっています", "降ります|ふります", "降りました|ふりました"] }
        ],
        u: "一日中 雨 が 降っていました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hujan sedang turun sepanjang hari"
      }),
      buildN4Item({
        jp: "リナ: ブディさん の お兄さん は 今 何 を して います か。 ブディ: インドネシア大学 で 法律 を 勉強しています。",
        ro: "リナ: ブディさん の おにいさん は いま なに を して います か。 ブディ: インドネシアだいがく で ほうりつ を べんきょうしています。",
        id: "Rina: Kakak laki-laki Budi sekarang sedang melakukan apa? | Budi: Belajar hukum di Universitas Indonesia.",
        slots: [
          { target: "インドネシア大学", opts: ["インドネシア大学|インドネシアだいがく", "トヨタ|トヨタ", "レストラン|レストラン", "バス|バス"] },
          { target: "法律", opts: ["法律|ほうりつ", "電話|でんわ", "サッカー|サッカー", "主婦|しゅふ"] },
          { target: "勉強しています", opts: ["勉強しています|べんきょうしています", "働いています|はたらいています", "飲んでいます|のんでいます", "見ています|みています"] }
        ],
        u: "インドネシア大学 で 法律 を 勉強しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belajar hukum di universitas indonesia."
      }),
      buildN4Item({
        jp: "ユミ: ケンジさん の ご家族 の 朝 の 習慣 を 教えて ください。 ケンジ: 父 は 毎朝 コーヒー を 飲んでいます し、 弟 は バス で 通学しています。",
        ro: "ユミ: ケンジさん の ごかぞく の あさ の しゅうかん を おしえて ください。 ケンジ: ちち は まいあさ コーヒー を のんでいます し、 おとうと は バス で つうがくしています。",
        id: "Yumi: Tolong ceritakan kebiasaan pagi keluarga Kenji. | Kenji: Ayah saya setiap pagi minum kopi, dan adik laki-laki saya pergi sekolah naik bus.",
        slots: [
          { target: "父", opts: ["父|ちち", "主婦|しゅふ", "母|はは", "姉|あね"] },
          { target: "飲んでいます", opts: ["飲んでいます|のんでいます", "食べています|たべています", "見ています|みています", "作っています|つくっています"] },
          { target: "通学しています", opts: ["通学しています|つうがくしています", "通勤しています|つうきんしています", "掃除しています|そうじしています", "勉強しています|べんきょうしています"] }
        ],
        u: "父 は 毎朝 コーヒー を 飲んでいます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayah saya setiap pagi minum kopi"
      }),
      buildN4Item({
        jp: "ブディ: 山田先生 は 以前 日本 の 病院 に いました か。 シタ: はい、 十年前 は 東京 の 大きな 病院 で 働いていました。",
        ro: "ブディ: やまだせんせい は いぜん にほん の びょういん に いました か。 シタ: はい、 じゅうねんまえ は とうきょう の おおきな びょういん で はたらいていました。",
        id: "Budi: Apakah Pak Guru Yamada sebelumnya ada di rumah sakit Jepang? | Sita: Ya, sepuluh tahun yang lalu beliau bekerja di rumah sakit besar di Tokyo.",
        slots: [
          { target: "十年前", opts: ["十年前|じゅうねんまえ", "毎朝|まいあさ", "毎日|まいにち", "一日中|いちにちじゅう"] },
          { target: "大きな", opts: ["大きな|おおきな", "大きい|おおきい", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "働いていました", opts: ["働いていました|はたらいていました", "働いています|はたらいています", "働きます|はたらきます", "働き始めました|はたらきはじめました"] }
        ],
        u: "十年前 は 東京 の 大きな 病院 で 働いていました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sepuluh tahun yang lalu beliau bekerja di rumah sakit besar di tokyo."
      })
    ],

    tips: [
      {
        title: "1. Fungsi 1: Keadaan Sedang Berlangsung (KK Bentuk Te + います)",
        content: "Menunjukkan perbuatan atau kejadian yang sedang berlangsung pada saat dibicarakan (aspek kelangsungan):\n\n• 部屋を掃除しています (Sedang membersihkan kamar).\n• テレビを見ています / ラーメンを食べています / 電話をしています。\n• Bentuk lampau (〜ていました) menunjukkan hal yang sedang berlangsung di titik waktu lampau:\n  昨日、一日中、雨が降っていました (Kemarin hujan terus turun sepanjang hari)."
      },
      {
        title: "2. Fungsi 2: Kegiatan Rutin & Status Pekerjaan/Pendidikan",
        content: "Menunjukkan kegiatan yang diulang-ulang sebagai kebiasaan rutin atau status pekerjaan/sekolah:\n\n• Status/profesi → インドネシア大学で経済を勉強しています / トヨタで働いています / 主婦をしています。\n• Kebiasaan berulang → 毎朝、バスで通勤しています / 毎日サッカーをしています / 父は毎朝コーヒーを飲んでいます。\n• Lampau → 十年前、日本で働いていました (Kebiasaan/status di masa lampau)."
      },
      {
        title: "3. Tips Membedakan 'Sedang Sekarang' vs 'Kebiasaan Rutin'",
        content: "Keduanya memakai pola sama KK(Bentuk Te) + います, bedanya dilihat dari kata keterangan waktu & konteks:\n\n• Penanda 'Sedang Berlangsung' → 今 (sekarang), ちょうど (kebetulan/pas), さっきから (sejak tadi).\n• Penanda 'Rutin / Status' → 毎朝 (setiap pagi), 毎日 (setiap hari), 毎週 (setiap minggu), nama tempat kerja/kampus (トヨタで / インドネシア大学で)."
      }
    ]
  },

  day22: {
    hafalan: [
      { k: "継続動詞", r: "けいぞくどうし", a: "kata kerja berlanjut / pergerakan (動作動詞)" },
      { k: "瞬間動詞", r: "しゅんかんどうし", a: "kata kerja sesaat / perubahan (変化動詞)" },
      { k: "朝食", r: "ちょうしょく", a: "sarapan" },
      { k: "台所", r: "だいどころ", a: "dapur" },
      { k: "グラス", r: "グラス", a: "gelas" },
      { k: "割れます", r: "われます", a: "pecah (KK sesaat intransitif)" },
      { k: "割っています", r: "わっています", a: "sedang memecahkan (KK berlanjut transitif)" },
      { k: "割れています", r: "われています", a: "keadaannya pecah (akibat perubahan)" },
      { k: "ネコ", r: "ネコ", a: "kucing" },
      { k: "死にます", r: "しにます", a: "mati / meninggal" },
      { k: "電気", r: "でんき", a: "lampu listrik / listrik" },
      { k: "ついています", r: "ついています", a: "(lampunya) menyala (keadaan)" },
      { k: "リンゴ", r: "リンゴ", a: "apel" },
      { k: "床", r: "ゆか", a: "lantai" },
      { k: "落ちています", r: "おちています", a: "jatuh / tergeletak di ... (keadaan)" },
      { k: "ドア", r: "ドア", a: "pintu" },
      { k: "開いています", r: "あいています", a: "terbuka (keadaan)" },
      { k: "いす", r: "いす", a: "kursi" },
      { k: "座っています", r: "すわっています", a: "sedang / berstatus duduk" },
      { k: "結婚しています", r: "けっこんしています", a: "sudah menikah (berstatus menikah)" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 継続動詞 という の は どんな 動詞 です か。 ケンジ: 動作 が 続く 動詞 で、 たとえば 毎朝 朝食 を 食べます など です。",
        ro: "ブディ: ケンジさん、 けいぞくどうし という の は どんな どうし です か。 ケンジ: どうさ が つづく どうし で、 たとえば まいあさ ちょうしょく を たべます など です。",
        id: "Budi: Kenji, yang disebut kata kerja berlanjut itu kata kerja yang bagaimana? | Kenji: Kata kerja yang gerakannya berlanjut, misalnya makan sarapan setiap pagi dan lain-lain.",
        slots: [
          { target: "継続動詞", opts: ["継続動詞|けいぞくどうし", "瞬間動詞|しゅんかんどうし", "自動詞|じどうし", "他動詞|たどうし"] },
          { target: "続く", opts: ["続く|つづく", "続いて|つづいて", "続いた|つづいた", "続かない|つづかない"] },
          { target: "朝食", opts: ["朝食|ちょうしょく", "夕食|ゆうしょく", "台所|だいどころ", "グラス|グラス"] }
        ],
        u: "毎朝 朝食 を 食べます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "makan sarapan setiap pagi"
      }),
      buildN4Item({
        jp: "アユ: ユミさん は 日曜日 に 家 で 何 を します か。 ユミ: 朝 は 台所 で 皿 を 洗って、 午後 は 本 を 読みます。",
        ro: "アユ: ユミさん は にちようび に いえ で なに を します か。 ユミ: あさ は だいどころ で さら を あらって、 ごご は ほん を よみます。",
        id: "Ayu: Yumi melakukan apa di rumah pada hari Minggu? | Yumi: Pagi mencuci piring di dapur, lalu siang membaca buku.",
        slots: [
          { target: "台所", opts: ["台所|だいどころ", "部屋|へや", "床|ゆか", "ドア|ドア"] },
          { target: "洗って", opts: ["洗う|あらう", "洗って|あらって", "洗った|あらった", "洗おう|あらおう"] },
          { target: "読みます", opts: ["読みます|よみます", "割れます|われます", "死にます|しにます", "つきます|つきます"] }
        ],
        u: "台所 で 皿 を 洗って",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mencuci piring di dapur"
      }),
      buildN4Item({
        jp: "たけし: あっ、 さっき 大きい 音 が しました ね！ さくら: 台所 で グラス が 割れました。 「割れる」 は 瞬間動詞 です ね。",
        ro: "たけし: あっ、 さっき おおきい おと が しました ね！ さくら: だいどころ で グラス が われました。 「われる」 は しゅんかんどうし です ね。",
        id: "Takeshi: Eh, tadi terdengar suara keras ya! | Sakura: Gelasnya pecah di dapur. 'Wareru' adalah kata kerja sesaat ya.",
        slots: [
          { target: "グラス", opts: ["グラス|グラス", "リンゴ|リンゴ", "ドア|ドア", "いす|いす"] },
          { target: "割れました", opts: ["割れました|われました", "割りました|わりました", "読めました|よめました", "洗いました|あらいました"] },
          { target: "瞬間動詞", opts: ["瞬間動詞|しゅんかんどうし", "継続動詞|けいぞくどうし", "形容詞|けいようし", "名詞|めいし"] }
        ],
        u: "グラス が 割れました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "gelasnya pecah"
      }),
      buildN4Item({
        jp: "リナ: シタさん の 近所 に いた 古い ネコ は どう でした か。 シタ: 昨日 死にました。 どんな 動物 も いつか 死にます ね。",
        ro: "リナ: シタさん の きんじょ に いた ふるい ネコ は どう でした か。 シタ: きのう しにました。 どんな どうぶつ も いつか しにます ね。",
        id: "Rina: Kucing tua yang ada di dekat rumah Sita bagaimana kabarnya? | Sita: Kemarin mati. Hewan apa pun suatu saat pasti mati ya.",
        slots: [
          { target: "ネコ", opts: ["ネコ|ネコ", "リンゴ|リンゴ", "グラス|グラス", "電気|でんき"] },
          { target: "死にました", opts: ["死にました|しにました", "起きました|おきました", "食べました|たべました", "遊びました|あそびました"] },
          { target: "死にます", opts: ["死にます|しにます", "読みます|よみます", "書きます|かきます", "洗います|あらいます"] }
        ],
        u: "昨日 死にました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemarin mati."
      }),
      buildN4Item({
        jp: "ブディ: 今 部屋 が とても 暗かった です ね。 ケンジ: ええ、 スイッチ を 押したら すぐ 電気 が つきました よ。",
        ro: "ブディ: いま へや が とても くらかった です ね。 ケンジ: ええ、 スイッチ を おしたら すぐ でんき が つきました よ。",
        id: "Budi: Tadi ruangannya sangat gelap ya. | Kenji: Ya, setelah menekan sakelar lampu listriknya langsung menyala lho.",
        slots: [
          { target: "暗かった", opts: ["暗い|くらい", "暗く|くらく", "暗かった|くらかった", "暗くて|くらくて"] },
          { target: "押したら", opts: ["押す|おす", "押して|おして", "押した|おした", "押したら|おしたら"] },
          { target: "つきました", opts: ["つきました|つきました", "消えました|きえました", "割れました|われました", "落ちました|おちました"] }
        ],
        u: "すぐ 電気 が つきました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lampu listriknya langsung menyala lho."
      }),
      buildN4Item({
        jp: "ユミ: 瞬間動詞 に 「て います」 を つける と どう なります か。 アユ: 動作 の あと の 変化 した 状態 を 表します。",
        ro: "ユミ: しゅんかんどうし に 「て います」 を つける と どう なります か。 アユ: どうさ の あと の へんか した じょうたい を あらわします。",
        id: "Yumi: Kalau kata kerja sesaat ditempeli '-te imasu' jadi bagaimana? | Ayu: Menyatakan keadaan yang telah berubah setelah aksi terjadi.",
        slots: [
          { target: "瞬間動詞", opts: ["瞬間動詞|しゅんかんどうし", "継続動詞|けいぞくどうし", "朝食|ちょうしょく", "台所|だいどころ"] },
          { target: "つける", opts: ["つける|つける", "つけて|つけて", "つけた|つけた", "つけない|つけない"] },
          { target: "表します", opts: ["表します|あらわします", "割れます|われます", "落ちます|おちます", "死にます|しにます"] }
        ],
        u: "変化 した 状態",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "keadaan yang telah berubah"
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 テーブル の 下 を 見て ください。 たけし: あっ、 赤い リンゴ が 床 に 落ちています よ。",
        ro: "さくら: たけしさん、 テーブル の した を みて ください。 たけし: あっ、 あかい リンゴ が ゆか に おちています よ。",
        id: "Sakura: Takeshi, tolong lihat ke bawah meja. | Takeshi: Wah, apel merah terjatuh di lantai lho.",
        slots: [
          { target: "リンゴ", opts: ["リンゴ|リンゴ", "グラス|グラス", "ネコ|ネコ", "ドア|ドア"] },
          { target: "床", opts: ["床|ゆか", "いす|いす", "台所|だいどころ", "冷蔵庫|れいぞうこ"] },
          { target: "落ちています", opts: ["落ちています|おちています", "落ちました|おちました", "落とします|おとします", "落ち始めます|おちはじめます"] }
        ],
        u: "リンゴ が 床 に 落ちています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "apel merah terjatuh di lantai lho."
      }),
      buildN4Item({
        jp: "リナ: ブディさん、 誰も いない 部屋 なのに 外 から 見て 明るい です ね。 ブディ: 本当 だ、 電気 が ついています ね。",
        ro: "リナ: ブディさん、 だれも いない へや なのに そと から みて あかるい です ね。 ブディ: ほんとう だ、 でんき が ついています ね。",
        id: "Rina: Budi, padahal ruangannya tidak ada siapa-siapa tetapi terlihat terang dari luar ya. | Budi: Benar juga, lampu listriknya menyala ya.",
        slots: [
          { target: "明るい", opts: ["明るい|あかるい", "暗い|くらい", "重い|おもい", "軽い|かるい"] },
          { target: "電気", opts: ["電気|でんき", "ドア|ドア", "床|ゆか", "いす|いす"] },
          { target: "ついています", opts: ["ついています|ついています", "つけています|つけています", "つきました|つきました", "つけました|つけました"] }
        ],
        u: "電気 が ついています ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lampu listriknya menyala ya."
      }),
      buildN4Item({
        jp: "ケンジ: 窓 の 近く を 歩く とき は 気をつけて ください。 シタ: わあ、 本当 だ。 窓 の ガラス が 割れています ね。",
        ro: "ケンジ: まど の ちかく を あるく とき は きをつけて ください。 シタ: わあ、 ほんとう だ。 まど の ガラス が われています ね。",
        id: "Kenji: Saat berjalan di dekat jendela tolong berhati-hatilah. | Sita: Wah, benar. Kaca jendelanya pecah ya.",
        slots: [
          { target: "歩く", opts: ["歩く|あるく", "歩いて|あるいて", "歩いた|あるいた", "歩こう|あるこう"] },
          { target: "ガラス", opts: ["ガラス|ガラス", "グラス|グラス", "リンゴ|リンゴ", "ネコ|ネコ"] },
          { target: "割れています", opts: ["割れています|われています", "割っています|わっています", "割りました|わりました", "割るところです|わるところです"] }
        ],
        u: "ガラス が 割れています ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kaca jendelanya pecah ya."
      }),
      buildN4Item({
        jp: "アユ: 外 から 涼しい 風 が 入って きます ね。 ユミ: ああ、 玄関 の ドア が 開いています から でしょう。",
        ro: "アユ: そと から すずしい かぜ が はいって きます ね。 ユミ: ああ、 げんかん の ドア が あいています から でしょう。",
        id: "Ayu: Dari luar masuk angin sejuk ya. | Yumi: Ah, mungkin karena pintu teras terbuka.",
        slots: [
          { target: "入って", opts: ["入る|はいる", "入って|はいって", "入った|はいった", "入らない|はいらない"] },
          { target: "ドア", opts: ["ドア|ドア", "いす|いす", "床|ゆか", "グラス|グラス"] },
          { target: "開いています", opts: ["開いています|あいています", "開けています|あけています", "開きました|あきました", "開けました|あけました"] }
        ],
        u: "玄関 の ドア が 開いています",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pintu teras terbuka"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 あそこ で 待って いる の は 山田さん です か。 ケンジ: はい、 山田さん が いす に 座っています よ。",
        ro: "ブディ: ケンジさん、 あそこ で まって いる の は やまださん です か。 ケンジ: はい、 やまださん が いす に すわっています よ。",
        id: "Budi: Kenji, yang sedang menunggu di sana itu apakah Pak Yamada? | Kenji: Ya, Pak Yamada duduk di kursi lho.",
        slots: [
          { target: "待って", opts: ["待つ|まつ", "待って|まって", "待った|まった", "待とう|まとう"] },
          { target: "いす", opts: ["いす|いす", "床|ゆか", "ドア|ドア", "台所|だいどころ"] },
          { target: "座っています", opts: ["座っています|すわっています", "座りました|すわりました", "座ります|すわります", "座ろう|すわろう"] }
        ],
        u: "山田さん が いす に 座っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pak yamada duduk di kursi lho."
      }),
      buildN4Item({
        jp: "たけし: リナさん の お姉さん は まだ 独身 です か。 リナ: いいえ、 彼女 は 二年前 から もう 結婚しています よ。",
        ro: "たけし: リナさん の おねえさん は まだ どくしん です か。 リナ: いいえ、 かのじょ は にねんまえ から もう けっこんしています よ。",
        id: "Takeshi: Kakak perempuan Rina apakah masih lajang? | Rina: Tidak, dia sudah menikah sejak dua tahun lalu lho.",
        slots: [
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "急に|きゅうに", "きっと|きっと"] },
          { target: "二年前", opts: ["二年前|にねんまえ", "一日中|いちにちじゅう", "毎朝|まいあさ", "毎日|まいにち"] },
          { target: "結婚しています", opts: ["結婚しています|けっこんしています", "結婚しました|けっこんしました", "結婚します|けっこんします", "結婚しよう|けっこんしよう"] }
        ],
        u: "彼女 は 二年前 から もう 結婚しています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia sudah menikah sejak dua tahun lalu lho."
      }),
      buildN4Item({
        jp: "さくら: 昨日 の 強い 台風 で 公園 の 道 は どう なりました か。 ケンジ: 大変 です、 大きい 木 が 倒れています。",
        ro: "さくら: きのう の つよい たいふう で こうえん の みち は どう なりました か。 ケンジ: たいへん です、 おおきい き が たおれています。",
        id: "Sakura: Karena topan kencang kemarin, jalanan di taman jadi bagaimana? | Kenji: Gawat, pohon besar roboh.",
        slots: [
          { target: "強い", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "なりました", opts: ["なります|なります", "なりました|なりました", "なって|なって", "なろう|なろう"] },
          { target: "倒れています", opts: ["倒れています|たおれています", "倒れました|たおれました", "倒しています|たおしています", "倒れます|たおれます"] }
        ],
        u: "大きい 木 が 倒れています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pohon besar roboh."
      }),
      buildN4Item({
        jp: "シタ: あの パン屋 は 今日 も 営業 して います か。 ブディ: いえ、 今 看板 が 消えて いて、 ドア も 閉まっています。",
        ro: "シタ: あの パンや は きょう も えいぎょう して います か。 ブディ: いえ、 いま かんばん が きえて いて、 ドア も しまっています。",
        id: "Sita: Toko roti itu hari ini juga buka? | Budi: Tidak, sekarang papan namanya padam dan pintunya juga tertutup.",
        slots: [
          { target: "消えて", opts: ["消える|きえる", "消えて|きえて", "消えた|きえた", "消します|けします"] },
          { target: "ドア", opts: ["ドア|ドア", "床|ゆか", "いす|いす", "電気|でんき"] },
          { target: "閉まっています", opts: ["閉まっています|しまっています", "閉めています|しめています", "閉まりました|しまりました", "閉めました|しめました"] }
        ],
        u: "ドア も 閉まっています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pintunya juga tertutup."
      }),
      buildN4Item({
        jp: "アユ: あの 作業員 の 人 は ハンマー を 持って 何 を して います か。 ユミ: 古い 建物 の ガラス を 割っています よ。",
        ro: "アユ: あの さぎょういん の ひと は ハンマー を もって なに を して います か。 ユミ: ふるい たてもの の ガラス を わっています よ。",
        id: "Ayu: Pekerja itu sambil membawa palu sedang melakukan apa? | Yumi: Dia sedang memecahkan kaca bangunan tua lho.",
        slots: [
          { target: "持って", opts: ["持つ|もつ", "持って|もって", "持った|もった", "持とう|もとう"] },
          { target: "古い", opts: ["古い|ふるい", "新しい|あたらしい", "広い|ひろい", "高い|たかい"] },
          { target: "割っています", opts: ["割っています|わっています", "割れています|われています", "割れました|われました", "割れます|われます"] }
        ],
        u: "ガラス を 割っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang memecahkan kaca bangunan tua lho."
      }),
      buildN4Item({
        jp: "ケンジ: 「ガラス を 割っています」 と 「ガラス が 割れています」 は 同じ です か。 リナ: いいえ、 「割っています」 は 動作中 で、 「割れています」 は 状態 です。",
        ro: "ケンジ: 「ガラス を わっています」 と 「ガラス が われています」 は おなじ です か。 リナ: いいえ、 「わっています」 は どうさちゅう で、 「われています」 は じょうたい です。",
        id: "Kenji: Apakah 'garasu o watte imasu' dan 'garasu ga warete imasu' sama? | Rina: Tidak, 'watte imasu' berarti sedang beraksi, sedangkan 'warete imasu' berarti keadaannya pecah.",
        slots: [
          { target: "同じ", opts: ["同じ|おなじ", "違う|ちがう", "簡単|かんたん", "複雑|ふくざつ"] },
          { target: "動作中", opts: ["動作中|どうさちゅう", "状態|じょうたい", "朝食|ちょうしょく", "台所|だいどころ"] },
          { target: "状態", opts: ["状態|じょうたい", "動作|どうさ", "瞬間|しゅんかん", "継続|けいぞく"] }
        ],
        u: "「割れています」 は 状態 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "'warete imasu' berarti keadaannya pecah."
      }),
      buildN4Item({
        jp: "たけし: ブディさん は 今 部屋 の 中 で 何 を して います か。 ブディ: 暑い ので ドア を 開けています。 ほら、 もう 開いています よ。",
        ro: "たけし: ブディさん は いま へや の なか で なに を して います か。 ブディ: あつい ので ドア を あけています。 ほら、 もう あいています よ。",
        id: "Takeshi: Budi sekarang sedang melakukan apa di dalam kamar? | Budi: Karena panas saya sedang membuka pintu. Lihat, sudah terbuka lho.",
        slots: [
          { target: "暑い", opts: ["暑い|あつい", "寒い|さむい", "暗い|くらい", "痛い|いたい"] },
          { target: "開けています", opts: ["開けています|あけています", "開いています|あいています", "開けました|あけました", "開きました|あきました"] },
          { target: "開いています", opts: ["開いています|あいています", "開けています|あけています", "閉めています|しめています", "閉まっています|しまっています"] }
        ],
        u: "ドア を 開けています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang membuka pintu."
      }),
      buildN4Item({
        jp: "さくら: 部屋 が 暗い です ね、 今 電気 を つけています か。 シタ: はい、 さっき つけた ので もう 電気 が ついています。",
        ro: "さくら: へや が くらい です ね、 いま でんき を つけています か。 シタ: はい、 さっき つけた ので もう でんき が ついています。",
        id: "Sakura: Ruangannya gelap ya, apakah sekarang kamu sedang menyalakan lampu listrik? | Sita: Ya, karena baru saya nyalakan tadi, lampu listriknya sudah menyala.",
        slots: [
          { target: "暗い", opts: ["暗い|くらい", "明るい|あかるい", "重い|おもい", "遠い|とおい"] },
          { target: "つけています", opts: ["つけています|つけています", "ついています|ついています", "消しています|けしています", "消えています|きえています"] },
          { target: "ついています", opts: ["ついています|ついています", "つけています|つけています", "つきました|つきました", "つけました|つけました"] }
        ],
        u: "もう 電気 が ついています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lampu listriknya sudah menyala."
      }),
      buildN4Item({
        jp: "ユミ: その 新しい グラス は とても 薄い です ね。 ケンジ: ええ、 硬い 床 に 落とす と すぐ 割れます から 気をつけて ください。",
        ro: "ユミ: その あたらしい グラス は とても うすい です ね。 ケンジ: ええ、 かたい ゆか に おとす と すぐ われます から きをつけて ください。",
        id: "Yumi: Gelas baru itu sangat tipis ya. | Kenji: Ya, kalau dijatuhkan ke lantai keras langsung pecah jadi tolong berhati-hati.",
        slots: [
          { target: "薄い", opts: ["薄い|うすい", "厚い|あつい", "甘い|あまい", "辛い|からい"] },
          { target: "落とす", opts: ["落とす|おとす", "落ちる|おちる", "落とした|おとした", "落ちた|おちた"] },
          { target: "割れます", opts: ["割れます|われます", "割ります|わります", "割れています|われています", "割っています|わっています"] }
        ],
        u: "すぐ 割れます から",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "langsung pecah jadi"
      }),
      buildN4Item({
        jp: "ブディ: ケンさん は さっき から あの 門 の 前 に 立っています ね。 アユ: ええ、 毎朝 あそこ で 友達 を 待っています よ。",
        ro: "ブディ: ケンさん は さっき から あの もん の まえ に たっています ね。 アユ: ええ、 まいあさ あそこ で ともだち を まっています よ。",
        id: "Budi: Ken sejak tadi berdiri di depan gerbang itu ya. | Ayu: Ya, setiap pagi dia menunggu temannya di sana lho.",
        slots: [
          { target: "門", opts: ["門|もん", "床|ゆか", "台所|だいどころ", "いす|いす"] },
          { target: "立っています", opts: ["立っています|たっています", "座っています|すわっています", "落ちています|おちています", "割れています|われています"] },
          { target: "待っています", opts: ["待っています|まっています", "立ちました|たちました", "待たれます|またれます", "待てます|まてます"] }
        ],
        u: "あの 門 の 前 に 立っています ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berdiri di depan gerbang itu ya."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "リナ: 「食べる」 と 「割れる」 は アスペクト で 分ける と どう 違います か。 ケンジ: 「食べる」 は 継続動詞 で、 「割れる」 は 瞬間動詞 です。",
        ro: "リナ: 「たべる」 と 「われる」 は アスペクト で わける と どう ちがいます か。 ケンジ: 「たべる」 は けいぞくどうし で、 「われる」 は しゅんかんどうし です。",
        id: "Rina: Kalau dibagi berdasarkan aspek, apa bedanya 'taberu' dan 'wareru'? | Kenji: 'Taberu' adalah kata kerja berlanjut, sedangkan 'wareru' adalah kata kerja sesaat.",
        slots: [
          { target: "分ける", opts: ["分ける|わける", "分けて|わけて", "分けた|わけた", "分けない|わけない"] },
          { target: "継続動詞", opts: ["継続動詞|けいぞくどうし", "瞬間動詞|しゅんかんどうし", "名詞|めいし", "形容詞|けいようし"] },
          { target: "瞬間動詞", opts: ["瞬間動詞|しゅんかんどうし", "継続動詞|けいぞくどうし", "自動詞|じどうし", "他動詞|たどうし"] }
        ],
        u: "「割れる」 は 瞬間動詞 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "'wareru' adalah kata kerja sesaat."
      }),
      buildN4Item({
        jp: "ユミ: 台所 の 床 が 濡れて いて 危ない です ね。 たけし: あっ、 冷蔵庫 の ドア が 開いています し、 氷 も 落ちています。",
        ro: "ユミ: だいどころ の ゆか が ぬれて いて あぶない です ね。 たけし: あっ、 れいぞうこ の ドア が あいています し、 こおり も おちています。",
        id: "Yumi: Lantai dapur basah dan berbahaya ya. | Takeshi: Wah, pintu kulkas terbuka dan esnya juga terjatuh.",
        slots: [
          { target: "台所", opts: ["台所|だいどころ", "朝食|ちょうしょく", "グラス|グラス", "ネコ|ネコ"] },
          { target: "開いています", opts: ["開いています|あいています", "開けています|あけています", "閉めています|しめています", "割っています|わっています"] },
          { target: "落ちています", opts: ["落ちています|おちています", "落としています|おとしています", "落ちました|おちました", "落ち始めます|おちはじめます"] }
        ],
        u: "ドア が 開いています",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pintu kulkas terbuka"
      }),
      buildN4Item({
        jp: "ブディ: あの いす に 女 の 人 が 座っています ね。 誰 です か。 アユ: 田中さん の 妹 で、 去年 結婚しています。",
        ro: "ブディ: あの いす に おんな の ひと が すわっています ね。 だれ です か。 アユ: たなかさん の いもうと で、 きょねん けっこんしています。",
        id: "Budi: Di kursi itu ada perempuan yang duduk ya. Siapa ya? | Ayu: Adik perempuan Pak Tanaka, dan sudah menikah tahun lalu.",
        slots: [
          { target: "いす", opts: ["いす|いす", "床|ゆか", "ドア|ドア", "リンゴ|リンゴ"] },
          { target: "座っています", opts: ["座っています|すわっています", "立っています|たっています", "落ちています|おちています", "割れています|われています"] },
          { target: "結婚しています", opts: ["結婚しています|けっこんしています", "結婚しました|けっこんしました", "結婚します|けっこんします", "結婚したい|けっこんしたい"] }
        ],
        u: "去年 結婚しています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah menikah tahun lalu."
      }),
      buildN4Item({
        jp: "さくら: もう 遅い ので 寝ます が、 廊下 の 電気 は どう です か。 シタ: あ、 まだ 廊下 の 電気 が ついています から 消します ね。",
        ro: "さくら: もう おそい ので ねます が、 ろうか の でんき は どう です か。 シタ: あ、 まだ ろうか の でんき が ついています から けします ね。",
        id: "Sakura: Karena sudah larut saya mau tidur, lampu koridor bagaimana? | Sita: Oh, karena lampu koridor masih menyala, saya matikan ya.",
        slots: [
          { target: "寝ます", opts: ["寝ます|ねます", "起きます|おきます", "座ります|すわります", "立ちます|たちます"] },
          { target: "ついています", opts: ["ついています|ついています", "つけています|つけています", "消えています|きえています", "閉まっています|しまっています"] },
          { target: "消します", opts: ["消します|けします", "消えます|きえます", "つけます|つけます", "つきます|つきます"] }
        ],
        u: "廊下 の 電気 が ついています",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lampu koridor masih menyala"
      }),
      buildN4Item({
        jp: "ケンジ: あの 部屋 の 中 で 何 か 作業 を して います か。 ブディ: はい、 今 ガラス を 割っています が、 隣 の 窓 は もう 割れています。",
        ro: "ケンジ: あの へや の なか で なに か さぎょう を して います か。 ブディ: はい、 いま ガラス を わっています が、 となり の まど は もう われています。",
        id: "Kenji: Di dalam ruangan itu apakah sedang ada pekerjaan? | Budi: Ya, sekarang sedang memecahkan kaca, sedangkan jendela sebelahnya sudah pecah.",
        slots: [
          { target: "作業", opts: ["作業|さぎょう", "朝食|ちょうしょく", "動物|どうぶつ", "報告|ほうこく"] },
          { target: "割っています", opts: ["割っています|わっています", "割れています|われています", "割ります|わります", "割れます|われます"] },
          { target: "割れています", opts: ["割れています|われています", "割っています|わっています", "ついています|ついています", "開いています|あいています"] }
        ],
        u: "隣 の 窓 は もう 割れています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jendela sebelahnya sudah pecah."
      })
    ],

    tips: [
      {
        title: "1. Dua Jenis Kata Kerja Aspek: 継続動詞 vs 瞬間動詞 (N4-032)",
        content: "• 継続動詞 (Keezoku-dooshi / KK Berlanjut / 動作動詞):\n  Menunjukkan aksi/kegiatan yang memakan rentang waktu berlangsung:\n  食べる, 読む, 洗う, 走る, 勉強する, 書く, 作る, 泣く, 笑う.\n• 瞬間動詞 (Shunkan-dooshi / KK Sesaat / 変化動詞):\n  Terjadi dalam sesaat dan menghasilkan PERUBAHAN KONDISI antara sebelum & sesudah aksi:\n  死ぬ, 割れる, 壊れる, 消える, つく(menyala), 落ちる, 開く, 閉まる, 座る, 結婚する."
      },
      {
        title: "2. Makna '〜ています' pada KK Sesaat vs KK Berlanjut (N4-033)",
        content: "• KK Berlanjut (Te) + います → SEDANG melakukan aksi tersebut:\n  部屋を掃除しています (Sedang membersihkan kamar) / 朝食を食べています.\n\n• KK Sesaat (Te) + います → KEADAAN AKIBAT perubahan yang sudah terjadi dan masih berlanjut hingga sekarang:\n  リンゴが床に落ちています (Apel terjatuh di lantai)\n  電気がついています (Lampu menyala) / ドアが開いています (Pintu terbuka)\n  いすに座っています (Duduk di kursi) / 彼女は結婚しています (Dia sudah menikah)."
      },
      {
        title: "3. POIN PENTING: ガラスを割っています vs ガラスが割れています",
        content: "Perbedaan transitif (KK Berlanjut) vs intransitif (KK Sesaat) sangat krusial:\n\n• ガラスを割っています (割る = KK Berlanjut):\n  Pelaku SEDANG melakukan aksi memecahkan kaca.\n• ガラスが割れています (割れる = KK Sesaat):\n  Kacanya dalam KEADAAN pecah (akibat peristiwa pecah sebelumnya)."
      }
    ]
  }
});
