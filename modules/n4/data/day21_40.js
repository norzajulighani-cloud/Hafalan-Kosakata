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
  },

  day23: {
    hafalan: [
      { k: "開けてあります", r: "あけてあります", a: "sengaja dibuka (untuk suatu tujuan)" },
      { k: "かけてあります", r: "かけてあります", a: "sengaja dikunci / digantungkan" },
      { k: "置いてあります", r: "おいてあります", a: "sengaja diletakkan / tersedia" },
      { k: "予約してあります", r: "よやくしてあります", a: "sudah dipesan / di-booking sebelumnya" },
      { k: "つけてあります", r: "つけてあります", a: "sengaja dinyalakan (lampu, AC, dll.)" },
      { k: "冷やしておきます", r: "ひやしておきます", a: "akan mendinginkan (persiapan masa depan)" },
      { k: "冷やしておきました", r: "ひやしておきました", a: "sudah mendinginkan sebagai persiapan" },
      { k: "開けておきます", r: "あけておきます", a: "akan membuka (persiapan untuk nanti)" },
      { k: "置いておきます", r: "おいておきます", a: "akan meletakkan (persiapan untuk nanti)" },
      { k: "作っておきます", r: "つくっておきます", a: "akan membuat (persiapan untuk nanti)" },
      { k: "戻しておいてください", r: "もどしておいてください", a: "tolong kembalikan ke tempatnya" },
      { k: "お菓子", r: "おかし", a: "kue / camilan" },
      { k: "机", r: "つくえ", a: "meja" },
      { k: "窓", r: "まど", a: "jendela" },
      { k: "予約します", r: "よやくします", a: "memesan / booking" },
      { k: "断食", r: "だんじき", a: "puasa" },
      { k: "水", r: "みず", a: "air" },
      { k: "元の場所", r: "もとのばしょ", a: "tempat semula" },
      { k: "去年から", r: "きょねんから", a: "sejak tahun lalu" },
      { k: "ために", r: "ために", a: "demi / untuk ..." }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 部屋 の タバコ の におい を 外 へ 逃がしたい です ね。 ケンジ: はい、 その ために もう ドア が 開けてあります よ。",
        ro: "ブディ: ケンジさん、 へや の タバコ の におい を そと へ にがしたい です ね。 ケンジ: はい、 その ために もう ドア が あけてあります よ。",
        id: "Budi: Kenji, kita ingin mengeluarkan bau rokok dari kamar ya. | Kenji: Ya, untuk itu pintunya sudah sengaja dibuka lho.",
        slots: [
          { target: "逃がしたい", opts: ["逃がす|にがす", "逃がしたい|にがしたい", "逃がして|にがして", "逃がした|にがした"] },
          { target: "ために", opts: ["ために|ために", "ところに|ところに", "みたいに|みたいに", "ように|ように"] },
          { target: "開けてあります", opts: ["開けてあります|あけてあります", "開いています|あいています", "開けています|あけています", "開けました|あけました"] }
        ],
        u: "ドア が 開けてあります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pintunya sudah sengaja dibuka lho."
      }),
      buildN4Item({
        jp: "アユ: ユミさん、 今日 は 会議室 に 誰 も 入れない の です か。 ユミ: ええ、 大切 な 資料 が ある ので 鍵 が かけてあります。",
        ro: "アユ: ユミさん、 きょう は かいぎしつ に だれ も はいれない の です か。 ユミ: ええ、 たいせつ な しりょう が ある ので かぎ が かけてあります。",
        id: "Ayu: Yumi, apakah hari ini tidak ada seorang pun yang bisa masuk ke ruang rapat? | Yumi: Ya, karena ada dokumen penting, ruangannya sengaja dikunci.",
        slots: [
          { target: "大切 な", opts: ["大切な|たいせつな", "大切だ|たいせつだ", "大切に|たいせつに", "大切の|たいせつの"] },
          { target: "鍵", opts: ["鍵|かぎ", "窓|まど", "机|つくえ", "水|みず"] },
          { target: "かけてあります", opts: ["かけてあります|かけてあります", "かかっています|かかっています", "かけています|かけています", "かけおきます|かけおきます"] }
        ],
        u: "鍵 が かけてあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ruangannya sengaja dikunci."
      }),
      buildN4Item({
        jp: "たけし: のど が 渇いて 冷たい 飲み物 が 飲みたく なりました。 さくら: 安心 して、 冷蔵庫 に ジュース が 冷やしてあります よ。",
        ro: "たけし: のど が かわいて つめたい のみもの が のみたく なりました。 さくら: あんしん して、 れいぞうこ に ジュース が ひやしてあります よ。",
        id: "Takeshi: Saya haus dan jadi ingin minum minuman dingin. | Sakura: Tenang saja, jus sudah sengaja didinginkan di kulkas lho.",
        slots: [
          { target: "冷たい", opts: ["冷たい|つめたい", "温かい|あたたかい", "甘い|あまい", "辛い|からい"] },
          { target: "冷蔵庫", opts: ["冷蔵庫|れいぞうこ", "台所|だいどころ", "会議室|かいぎしつ", "玄関|げんかん"] },
          { target: "冷やしてあります", opts: ["冷やしてあります|ひやしてあります", "冷やしています|ひやしています", "冷やすところです|ひやすところです", "冷えすぎました|ひえすぎました"] }
        ],
        u: "冷蔵庫 に ジュース が 冷やしてあります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jus sudah sengaja didinginkan di kulkas lho."
      }),
      buildN4Item({
        jp: "リナ: 家族 が 帰った とき の ため に 何 か 食べ物 は あります か。 シタ: ええ、 机 の 上 に おいしい お菓子 が 置いてあります。",
        ro: "リナ: かぞく が かえった とき の ため に なに か たべもの は あります か。 シタ: ええ、 つくえ の うえ に おいしい おかし が おいてあります。",
        id: "Rina: Apakah ada makanan untuk saat keluarga pulang nanti? | Sita: Ya, di atas meja sudah diletakkan kue yang enak.",
        slots: [
          { target: "机", opts: ["机|つくえ", "窓|まど", "冷蔵庫|れいぞうこ", "いす|いす"] },
          { target: "お菓子", opts: ["お菓子|おかし", "水|みず", "断食|だんじき", "鍵|かぎ"] },
          { target: "置いてあります", opts: ["置いてあります|おいてあります", "置いています|おいています", "置きました|おきました", "置くはずです|おくはずです"] }
        ],
        u: "机 の 上 に おいしい お菓子 が 置いてあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "di atas meja sudah diletakkan kue yang enak."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 ドア が 少し だけ 開いて います ね。 ケンジ: ああ、 ネコ が 自由 に 入れる ために ドア を 開けてあります。",
        ro: "ブディ: ケンジさん、 ドア が すこし だけ あいて います ね。 ケンジ: ああ、 ネコ が じゆう に はいれる ために ドア を あけてあります。",
        id: "Budi: Kenji, pintunya terbuka sedikit ya. | Kenji: Oh, pintu sengaja saya buka agar kucing bisa masuk dengan bebas.",
        slots: [
          { target: "開いて", opts: ["開く|あく", "開いて|あいて", "開ける|あける", "開けた|あけた"] },
          { target: "ために", opts: ["ために|ために", "ように|ように", "そうに|そうに", "みたい|みたい"] },
          { target: "開けてあります", opts: ["開けてあります|あけてあります", "開いています|あいています", "開けました|あけました", "開きました|あきました"] }
        ],
        u: "ネコ が 自由 に 入れる ために ドア を 開けてあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pintu sengaja saya buka agar kucing bisa masuk dengan bebas."
      }),
      buildN4Item({
        jp: "ユミ: 来月 の 京都 旅行、 もう すぐ ホテル を 予約します か。 アユ: 大丈夫 です よ。 去年から ホテル を 予約してあります。",
        ro: "ユミ: らいげつ の きょうと りょこう、 もう すぐ ホテル を よやくします か。 アユ: だいじょうぶ です よ。 きょねんから ホテル を よやくしてあります。",
        id: "Yumi: Untuk wisata Kyoto bulan depan, apakah sebentar lagi kamu memesan hotel? | Ayu: Tenang saja lho. Hotel sudah saya pesan sejak tahun lalu.",
        slots: [
          { target: "予約します", opts: ["予約します|よやくします", "掃除します|そうじします", "到着します|とうちゃくします", "通勤します|つうきんします"] },
          { target: "去年から", opts: ["去年から|きょねんから", "今日から|きょうから", "十年前|じゅうねんまえ", "毎朝|まいあさ"] },
          { target: "予約してあります", opts: ["予約してあります|よやくしてあります", "予約しています|よやくしています", "予約し終わりました|よやくしおわりました", "予約したところです|よやくしたところです"] }
        ],
        u: "去年から ホテル を 予約してあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hotel sudah saya pesan sejak tahun lalu."
      }),
      buildN4Item({
        jp: "さくら: 部屋 の 空気 を 入れ替える ため に 誰 か 開けた ん です か。 たけし: ええ、 部屋 の 窓 が しっかり 開けてあります よ。",
        ro: "さくら: へや の くうき を いれかえる ため に だれ か あけた ん です か。 たけし: ええ、 へや の まど が しっかり あけてあります よ。",
        id: "Sakura: Apakah ada yang membuka untuk mengganti udara kamar? | Takeshi: Ya, jendela kamar sudah sengaja dibuka lebar lho.",
        slots: [
          { target: "開けた", opts: ["開ける|あける", "開けて|あけて", "開けた|あけた", "開く|あく"] },
          { target: "窓", opts: ["窓|まど", "机|つくえ", "鍵|かぎ", "水|みず"] },
          { target: "開けてあります", opts: ["開けてあります|あけてあります", "開いています|あいています", "閉めてあります|しめてあります", "閉まっています|しまっています"] }
        ],
        u: "窓 が しっかり 開けてあります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jendela kamar sudah sengaja dibuka lebar lho."
      }),
      buildN4Item({
        jp: "リナ: 夕方 に なって 外 が 暗く なりました ね。 ブディ: お客さん が 迷わない ように、 玄関 の 電気 が つけてあります。",
        ro: "リナ: ゆうがた に なって そと が くらく なりました ね。 ブディ: おきゃくさん が まよわない ように、 げんかん の でんき が つけてあります。",
        id: "Rina: Sudah menjelang sore dan di luar jadi gelap ya. | Budi: Agar tamu tidak tersesat, lampu listrik teras sudah sengaja dinyalakan.",
        slots: [
          { target: "暗く", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗かった|くらかった"] },
          { target: "迷わない", opts: ["迷う|まよう", "迷って|まよって", "迷わない|まよわない", "迷った|まよった"] },
          { target: "つけてあります", opts: ["つけてあります|つけてあります", "ついています|ついています", "つけています|つけています", "消してあります|けしてあります"] }
        ],
        u: "玄関 の 電気 が つけてあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lampu listrik teras sudah sengaja dinyalakan."
      }),
      buildN4Item({
        jp: "ケンジ: 「窓 が 開けてあります」 と 「窓 が 開いています」 は 同じ 意味 です か。 シタ: いえ、 「開けてあります」 は 人 の 目的 が あります。",
        ro: "ケンジ: 「まど が あけてあります」 と 「まど が あいています」 は おなじ いみ です か。 シタ: いえ、 「あけてあります」 は ひと の もくてき が あります。",
        id: "Kenji: Apakah 'mado ga akete arimasu' dan 'mado ga aite imasu' artinya sama? | Sita: Tidak, 'akete arimasu' mengandung tujuan yang disengaja oleh seseorang.",
        slots: [
          { target: "同じ", opts: ["同じ|おなじ", "違う|ちがう", "簡単|かんたん", "重要|じゅうよう"] },
          { target: "意味", opts: ["意味|いみ", "漢字|かんじ", "名前|なまえ", "約束|やくそく"] },
          { target: "目的", opts: ["目的|もくてき", "事故|じこ", "噂|うわさ", "朝食|ちょうしょく"] }
        ],
        u: "人 の 目的 が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mengandung tujuan yang disengaja oleh seseorang."
      }),
      buildN4Item({
        jp: "アユ: 今日 の 午後、 お客さん が 家 に 来る 予定 です ね。 ユミ: はい、 お客さん が 来る 前 に ジュース を 冷やしておきます。",
        ro: "アユ: きょう の ごご、 おきゃくさん が いえ に くる よてい です ね。 ユミ: はい、 おきゃくさん が くる まえ に ジュース を ひやしておきます。",
        id: "Ayu: Siang ini tamu berencana datang ke rumah ya. | Yumi: Ya, sebelum tamu datang saya akan mendinginkan jus sebagai persiapan.",
        slots: [
          { target: "来る", opts: ["来る|くる", "来て|きて", "来た|きた", "来ない|こない"] },
          { target: "前 に", opts: ["前に|まえに", "あとで|あとで", "ために|ために", "ように|ように"] },
          { target: "冷やしておきます", opts: ["冷やしておきます|ひやしておきます", "冷やしてあります|ひやしてあります", "冷やし終わります|ひやしおわります", "冷やすところです|ひやすところです"] }
        ],
        u: "ジュース を 冷やしておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mendinginkan jus sebagai persiapan."
      }),
      buildN4Item({
        jp: "ブディ: これから 外出 する ので 猫 が 部屋 に 入れる か 心配 です。 ケンジ: 大丈夫、 猫 の ため に 少し ドア を 開けておきます ね。",
        ro: "ブディ: これから がいしゅつ する ので ねこ が へや に はいれる か しんぱい です。 ケンジ: だいじょうぶ、 ねこ の ため に すこし ドア を あけておきます ね。",
        id: "Budi: Karena saya akan keluar sekarang, saya khawatir apakah kucing bisa masuk kamar. | Kenji: Tenang, demi kucing nanti saya akan membuka pintu sedikit sebagai persiapan ya.",
        slots: [
          { target: "入れる", opts: ["入る|はいる", "入れる|はいれる", "入って|はいって", "入った|はいった"] },
          { target: "少し", opts: ["少し|すこし", "たくさん|たくさん", "急に|きゅうに", "必ず|かならず"] },
          { target: "開けておきます", opts: ["開けておきます|あけておきます", "開けてあります|あけてあります", "開いています|あいています", "閉めておきます|しめておきます"] }
        ],
        u: "少し ドア を 開けておきます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membuka pintu sedikit sebagai persiapan ya."
      }),
      buildN4Item({
        jp: "たけし: 弟 たち が 学校 から 帰った とき 食べる もの が 必要 です ね。 さくら: はい、 机 の 上 に お菓子 を 置いておきます。",
        ro: "たけし: おとうと たち が がっこう から かえった とき たべる もの が ひつよう です ね。 さくら: はい、 つくえ の うえ に おかし を おいておきます。",
        id: "Takeshi: Perlu makanan untuk adik-adik saat mereka pulang dari sekolah ya. | Sakura: Ya, saya akan meletakkan kue di atas meja sebagai persiapan.",
        slots: [
          { target: "机", opts: ["机|つくえ", "窓|まど", "冷蔵庫|れいぞうこ", "玄関|げんかん"] },
          { target: "お菓子", opts: ["お菓子|おかし", "水|みず", "鍵|かぎ", "ボールペン|ボールペン"] },
          { target: "置いておきます", opts: ["置いておきます|おいておきます", "置いてあります|おいてあります", "置いています|おいています", "置きます|おきます"] }
        ],
        u: "机 の 上 に お菓子 を 置いておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "meletakkan kue di atas meja sebagai persiapan."
      }),
      buildN4Item({
        jp: "リナ: 来年 の 休み に は ぜひ 海外 旅行 に 行きましょう。 シタ: ええ、 その ため に 早め に パスポート を 作っておきます。",
        ro: "リナ: らいねん の やすみ に は ぜひ かいがい りょこう に いきましょう。 シタ: ええ、 その ため に はやめ に パスポート を つくっておきます。",
        id: "Rina: Liburan tahun depan ayo pergi wisata ke luar negeri. | Sita: Ya, untuk itu saya akan membuat paspor lebih awal sebagai persiapan.",
        slots: [
          { target: "行きましょう", opts: ["行きます|いきます", "行きましょう|いきましょう", "行きたい|いきたい", "行った|いった"] },
          { target: "パスポート", opts: ["パスポート|パスポート", "お菓子|おかし", "ジュース|ジュース", "ホテル|ホテル"] },
          { target: "作っておきます", opts: ["作っておきます|つくっておきます", "作ってあります|つくってあります", "作っています|つくっています", "作りました|つくりました"] }
        ],
        u: "早め に パスポート を 作っておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membuat paspor lebih awal sebagai persiapan."
      }),
      buildN4Item({
        jp: "ブディ: 明日 から いよいよ 断食 が 始まります ね。 ケンジ: はい、 お昼 に お腹 が すく ので 断食 の 前 に たくさん 食べておきます。",
        ro: "ブディ: あした から いよいよ だんじき が はじまります ね。 ケンジ: はい、 おひる に おなか が すく ので だんじき の まえ に たくさん たべておきます。",
        id: "Budi: Mulai besok akhirnya puasa dimulai ya. | Kenji: Ya, karena siang hari nanti lapar, sebelum puasa saya akan makan banyak sebagai persiapan.",
        slots: [
          { target: "断食", opts: ["断食|だんじき", "朝食|ちょうしょく", "夕食|ゆうしょく", "会議|かいぎ"] },
          { target: "すく", opts: ["すく|すく", "すいて|すいて", "すいた|すいた", "すかない|すかない"] },
          { target: "食べておきます", opts: ["食べておきます|たべておきます", "食べています|たべています", "食べ終わります|たべおわります", "食べすぎます|たべすぎます"] }
        ],
        u: "断食 の 前 に たくさん 食べておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebelum puasa saya akan makan banyak sebagai persiapan."
      }),
      buildN4Item({
        jp: "ユミ: 長い 電車 の 旅 です から 車内 で のど が 渇きそう です ね。 アユ: ええ、 電車 に 乗る 前 に 売店 で 水 を 買っておきます。",
        ro: "ユミ: ながい でんしゃ の たび です から しゃない で のど が かわきそう です ね。 アユ: ええ、 でんしゃ に のる まえ に ばいてん で みず を かっておきます。",
        id: "Yumi: Karena perjalanan kereta yang panjang, sepertinya di dalam kereta bakal haus ya. | Ayu: Ya, sebelum naik kereta saya akan membeli air di kios sebagai persiapan.",
        slots: [
          { target: "乗る", opts: ["乗る|のる", "乗って|のって", "乗った|のった", "乗らない|のらない"] },
          { target: "水", opts: ["水|みず", "お酒|おさけ", "お菓子|おかし", "皿|さら"] },
          { target: "買っておきます", opts: ["買っておきます|かっておきます", "買ってあります|かってあります", "買っています|かっています", "買い始めます|かいはじめます"] }
        ],
        u: "電車 に 乗る 前 に 売店 で 水 を 買っておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebelum naik kereta saya akan membeli air di kios sebagai persiapan."
      }),
      buildN4Item({
        jp: "さくら: すみません、 その 赤い ボールペン を 少し 借りて も いい です か。 たけし: いい です よ。 使ったら 元の場所 に 戻しておいてください。",
        ro: "さくら: すみません、 その あかい ボールペン を すこし かりて も いい です か。 たけし: いい です よ。 つかったら もとのばしょ に もどしておいてください。",
        id: "Sakura: Permisi, bolehkah saya meminjam bolpoin merah itu sebentar? | Takeshi: Boleh saja. Kalau sudah dipakai, tolong kembalikan ke tempat semula.",
        slots: [
          { target: "借りて", opts: ["借りる|かりる", "借りて|かりて", "借りた|かりた", "貸して|かして"] },
          { target: "元の場所", opts: ["元の場所|もとのばしょ", "冷蔵庫|れいぞうこ", "台所|だいどころ", "玄関|げんかん"] },
          { target: "戻しておいてください", opts: ["戻しておいてください|もどしておいてください", "戻してあります|もどしてあります", "戻っています|もどっています", "戻さなかった|もどさなかった"] }
        ],
        u: "使ったら 元の場所 に 戻しておいてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kalau sudah dipakai, tolong kembalikan ke tempat semula."
      }),
      buildN4Item({
        jp: "リナ: 来週 の テスト に 備えて 今 から 何 を する と いい です か。 ケンジ: 大切 な 漢字 を ノート に 書いて おぼえておいて ください。",
        ro: "リナ: らいしゅう の テスト に そなえて いま から なに を する と いい です か。 ケンジ: たいせつ な かんじ を ノート に かいて おぼえておいて ください。",
        id: "Rina: Untuk bersiap menghadapi ujian minggu depan, mulai sekarang sebaiknya melakukan apa? | Kenji: Tolong tulis lalu hafalkan Kanji yang penting di buku catatan sebagai persiapan.",
        slots: [
          { target: "備えて", opts: ["備える|そなえる", "備えて|そなえて", "備えた|そなえた", "備えない|そなえない"] },
          { target: "書いて", opts: ["書く|かく", "書いて|かいて", "書いた|かいた", "書こう|かこう"] },
          { target: "おぼえておいて", opts: ["おぼえておいて|おぼえておいて", "おぼえてあります|おぼえてあります", "おぼえています|おぼえています", "おぼえだして|おぼえだして"] }
        ],
        u: "おぼえておいて ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hafalkan kanji yang penting di buku catatan sebagai persiapan."
      }),
      buildN4Item({
        jp: "シタ: お客さん 用 の ジュース は もう 冷やしてあります か。 アユ: いえ、 まだ です が、 今 から すぐ 冷やしておきます。",
        ro: "シタ: おきゃくさん よう の ジュース は もう ひやしてあります か。 アユ: いえ、 まだ です が、 いま から すぐ ひやしておきます。",
        id: "Sita: Jus untuk tamu apakah sudah didinginkan? | Ayu: Belum, tetapi mulai sekarang akan segera saya dinginkan sebagai persiapan.",
        slots: [
          { target: "冷やしてあります", opts: ["冷やしてあります|ひやしてあります", "冷やしておきます|ひやしておきます", "冷やしています|ひやしています", "冷やし終わります|ひやしおわります"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "急に|きゅうに", "きっと|きっと"] },
          { target: "冷やしておきます", opts: ["冷やしておきます|ひやしておきます", "冷やしてあります|ひやしてあります", "冷やしていました|ひやしていました", "冷やしたい|ひやしたい"] }
        ],
        u: "今 から すぐ 冷やしておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai sekarang akan segera saya dinginkan sebagai persiapan."
      }),
      buildN4Item({
        jp: "ブディ: パーティー の 飲み物 の 準備 は もう でき ました か。 ケンジ: はい、 朝 の うちに ジュース を 冷やしておきました から もう 冷やしてあります よ。",
        ro: "ブディ: パーティー の のみもの の じゅんび は もう でき ました か。 ケンジ: はい、 あさ の うちに ジュース を ひやしておきました から もう ひやしてあります よ。",
        id: "Budi: Persiapan minuman untuk pesta apakah sudah beres? | Kenji: Ya, karena sejak pagi sudah saya dinginkan jusnya sebagai persiapan, sekarang sudah didinginkan lho.",
        slots: [
          { target: "準備", opts: ["準備|じゅんび", "断食|だんじき", "予約|よやく", "報告|ほうこく"] },
          { target: "冷やしておきました", opts: ["冷やしておきました|ひやしておきました", "冷やしておきます|ひやしておきます", "冷やしています|ひやしています", "冷やすところです|ひやすところです"] },
          { target: "冷やしてあります", opts: ["冷やしてあります|ひやしてあります", "冷やしておきます|ひやしておきます", "冷やし始めます|ひやしはじめます", "冷やしましょう|ひやしましょう"] }
        ],
        u: "朝 の うちに ジュース を 冷やしておきました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sejak pagi sudah saya dinginkan jusnya sebagai persiapan"
      }),
      buildN4Item({
        jp: "ユミ: もう 遅い ので 寝ます が、 部屋 の 戸締まり は 大丈夫 です か。 さくら: はい、 窓 は 閉めておきます し、 玄関 の 鍵 も かけてあります。",
        ro: "ユミ: もう おそい ので ねます が、 へや の とじまり は だいじょうぶ です か。 さくら: はい、 まど は しめておきます し、 げんかん の かぎ も かけてあります。",
        id: "Yumi: Karena sudah larut saya mau tidur, apakah kunci pintu kamar aman? | Sakura: Ya, jendela akan saya tutup sebagai persiapan, dan pintu depan juga sudah dikunci.",
        slots: [
          { target: "窓", opts: ["窓|まど", "机|つくえ", "お菓子|おかし", "水|みず"] },
          { target: "閉めておきます", opts: ["閉めておきます|しめておきます", "閉まっています|しまっています", "開けておきます|あけておきます", "開いています|あいています"] },
          { target: "かけてあります", opts: ["かけてあります|かけてあります", "かかっています|かかっています", "つけてあります|つけてあります", "置いてあります|おいてあります"] }
        ],
        u: "玄関 の 鍵 も かけてあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pintu depan juga sudah dikunci."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: あの 部屋 の 電気 が まだ 消えて いません ね。 ケンジ: あと で 掃除 する ため に、 さっき 電気 が つけてあります よ。",
        ro: "ブディ: あの へや の でんき が まだ きえて いません ね。 ケンジ: あと で そうじ する ため に、 さっき でんき が つけてあります よ。",
        id: "Budi: Lampu kamar itu masih belum padam ya. | Kenji: Untuk dibersihkan nanti, tadi lampu sengaja dinyalakan lho.",
        slots: [
          { target: "消えて", opts: ["消える|きえる", "消えて|きえて", "消して|けして", "消した|けした"] },
          { target: "ために", opts: ["ために|ために", "ように|ように", "みたいに|みたいに", "ところに|ところに"] },
          { target: "つけてあります", opts: ["つけてあります|つけてあります", "ついています|ついています", "つけています|つけています", "消してあります|けしてあります"] }
        ],
        u: "電気 が つけてあります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lampu sengaja dinyalakan lho."
      }),
      buildN4Item({
        jp: "さくら: 来月 の 東京 出張 は ホテル が 混みそう です ね。 リナ: 安心 して ください、 去年から もう ホテル を 予約してあります。",
        ro: "さくら: らいげつ の とうきょう しゅっちょう は ホテル が こみそう です ね。 リナ: あんしん して ください、 きょねんから もう ホテル を よやくしてあります。",
        id: "Sakura: Dinas ke Tokyo bulan depan sepertinya hotel bakal penuh ya. | Rina: Tenang saja, hotel sudah dipesan sejak tahun lalu.",
        slots: [
          { target: "混みそう", opts: ["混みそう|こみそう", "混むそう|こむそう", "混んでそう|こんでそう", "混みやすい|こみやすい"] },
          { target: "去年から", opts: ["去年から|きょねんから", "今から|いまから", "今日から|きょうから", "十年前|じゅうねんまえ"] },
          { target: "予約してあります", opts: ["予約してあります|よやくしてあります", "予約しています|よやくしています", "予約しました|よやくしました", "予約したいです|よやくしたいです"] }
        ],
        u: "去年から もう ホテル を 予約してあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hotel sudah dipesan sejak tahun lalu."
      }),
      buildN4Item({
        jp: "アユ: 長時間 の バス 旅行 です が 準備 は 大丈夫 です か。 たけし: はい、 乗る 前 に お菓子 と 水 を しっかり 買っておきます。",
        ro: "アユ: ちょうじかん の バス りょこう です が じゅんび は だいじょうぶ です か。 たけし: はい、 のる まえ に おかし と みず を しっかり かっておきます。",
        id: "Ayu: Ini perjalanan bus yang lama, apakah persiapannya aman? | Takeshi: Ya, sebelum naik saya akan membeli kue dan air secukupnya sebagai persiapan.",
        slots: [
          { target: "乗る", opts: ["乗る|のる", "乗って|のって", "乗った|のった", "降りる|おりる"] },
          { target: "お菓子", opts: ["お菓子|おかし", "断食|だんじき", "鍵|かぎ", "窓|まど"] },
          { target: "買っておきます", opts: ["買っておきます|かっておきます", "買ってあります|かってあります", "買っています|かっています", "買い終わります|かいおわります"] }
        ],
        u: "お菓子 と 水 を しっかり 買っておきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membeli kue dan air secukupnya sebagai persiapan."
      }),
      buildN4Item({
        jp: "ユミ: 資料室 の ハサミ を 使った あと どう したら いい です か。 シタ: なくならない ように、 使ったら 必ず 元の場所 に 戻しておいてください。",
        ro: "ユミ: しりょうしつ の ハサミ を つかった あと どう したら いい です か。 シタ: なくならない ように、 つかったら かならず もとのばしょ に もどしておいてください。",
        id: "Yumi: Setelah memakai gunting ruang arsip sebaiknya bagaimana? | Sita: Supaya tidak hilang, kalau sudah dipakai pasti tolong kembalikan ke tempat semula.",
        slots: [
          { target: "なくならない", opts: ["なくなる|なくなる", "なくなって|なくなって", "なくならない|なくならない", "なくなった|なくなった"] },
          { target: "元の場所", opts: ["元の場所|もとのばしょ", "冷蔵庫|れいぞうこ", "机の上|つくえのうえ", "入口|いりぐち"] },
          { target: "戻しておいてください", opts: ["戻しておいてください|もどしておいてください", "戻してあります|もどしてあります", "戻ってきます|もどってきます", "戻しました|もどしました"] }
        ],
        u: "必ず 元の場所 に 戻しておいてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti tolong kembalikan ke tempat semula."
      }),
      buildN4Item({
        jp: "ケンジ: あっ、 お客さん 用 の ジュース を 忘れて いました か。 ブディ: いえ、 昨日 の 夜 もう 冷やしておきました から 安心 して ください。",
        ro: "ケンジ: あっ、 おきゃくさん よう の ジュース を わすれて いました か。 ブディ: いえ、 きのう の よる もう ひやしておきました から あんしん して ください。",
        id: "Kenji: Oh, apakah jus untuk tamu kelupaan? | Budi: Tidak, karena tadi malam sudah saya dinginkan sebagai persiapan, silakan tenang saja.",
        slots: [
          { target: "忘れて", opts: ["忘れる|わすれる", "忘れて|わすれて", "忘れた|わすれた", "忘れない|わすれない"] },
          { target: "冷やしておきました", opts: ["冷やしておきました|ひやしておきました", "冷やしておきます|ひやしておきます", "冷やすところです|ひやすところです", "冷やし始めます|ひやしはじめます"] },
          { target: "安心", opts: ["安心|あんしん", "注意|ちゅうい", "予約|よやく", "断食|だんじき"] }
        ],
        u: "昨日 の 夜 もう 冷やしておきました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tadi malam sudah saya dinginkan sebagai persiapan"
      })
    ],

    tips: [
      {
        title: "1. Keadaan Hasil Sengaja: KK Transitif (Te) + あります (N4-035)",
        content: "• Menyatakan keadaan yang SENGAJA dibuat oleh seseorang untuk tujuan tertentu dan masih berlangsung:\n  ドアが開けてあります (pintu sengaja dibuka) / 鍵がかけてあります (dikunci)\n  冷蔵庫にジュースが冷やしてあります / 机の上にお菓子が置いてあります.\n• Partikel が vs を:\n  - Pakai が bila fokus pada hasil visual: 窓が開けてあります。\n  - Pakai を bila fokus pada persiapan pelaku dengan tujuan jelas:\n    ネコのためにドアを開けてあります / 去年からホテルを予約してあります。"
      },
      {
        title: "2. Beda '〜ています' (Intransitif) vs '〜てあります' (Transitif)",
        content: "• KK Intransitif + ています → hanya status/keadaan spontan (tidak menekankan maksud orang):\n  窓が開いています (Jendela terbuka) / 電気がついています (Lampu menyala).\n• KK Transitif + てあります → sengaja dibuat pelaku untuk suatu tujuan:\n  窓が開けてあります (Jendela sengaja dibuka) / 電気がつけてあります (Lampu sengaja dinyalakan)."
      },
      {
        title: "3. Persiapan Masa Depan: KK (Te) + おきます vs てあります (N4-036)",
        content: "• KK + ておきます → aksi persiapan yang akan dilakukan ke MASA DEPAN (oleh pembicara, KK transitif maupun intransitif):\n  ジュースを冷やしておきます / 断食の前にたくさん食べておきます / 水を買っておきます。\n• Permintaan beres-beres: 使ったら元の場所に戻しておいてください (tolong kembalikan setelah pakai).\n• Lampau ておきました ≈ てあります (kejadian sudah selesai disiapkan pada masa lampau):\n  ジュースを冷やしておきました ≈ ジュースが冷やしてあります。"
      }
    ]
  },

  day24: {
    hafalan: [
      { k: "歩いてきました", r: "あるいてきました", a: "datang dengan berjalan kaki" },
      { k: "歩いていきます", r: "あるいていきます", a: "akan pergi dengan berjalan kaki" },
      { k: "飛んできました", r: "とんできました", a: "terbang datang menghampiri" },
      { k: "持っていきます", r: "もっていきます", a: "pergi membawa (benda)" },
      { k: "連れてきます", r: "つれてきます", a: "mengajak / membawa datang (orang/hewan)" },
      { k: "買ってきます", r: "かってきます", a: "pergi membeli lalu kembali lagi" },
      { k: "食べていきます", r: "たべていきます", a: "makan dulu lalu pergi melanjutkan perjalanan" },
      { k: "帰ってきます", r: "かえってきます", a: "pulang datang kembali (ke arah pembicara)" },
      { k: "送ってきました", r: "おくってきました", a: "mengirimkan (dan sudah diterima pembicara)" },
      { k: "育てていきます", r: "そだてていきます", a: "terus membesarkan / merawat ke depan" },
      { k: "鳥", r: "とり", a: "burung" },
      { k: "かご", r: "かご", a: "sangkar / keranjang" },
      { k: "帽子", r: "ぼうし", a: "topi" },
      { k: "かぶります", r: "かぶります", a: "memakai (topi / di kepala)" },
      { k: "お弁当", r: "おべんとう", a: "makanan bekal / bento" },
      { k: "階段", r: "かいだん", a: "tangga" },
      { k: "倉庫", r: "そうこ", a: "gudang" },
      { k: "運びます", r: "はこびます", a: "mengangkut / membawa" },
      { k: "人口", r: "じんこう", a: "jumlah penduduk" },
      { k: "増えます", r: "ふえます", a: "bertambah / meningkat" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 駅 から ここ まで バス で 来ました か。 ケンジ: いえ、 天気 が いい ので 駅 から 歩いてきました。 帰り も 歩いていきます。",
        ro: "ブディ: ケンジさん、 えき から ここ まで バス で きました か。 ケンジ: いえ、 てんき が いい ので えき から あるいてきました。 かえり も あるいていきます。",
        id: "Budi: Kenji, dari stasiun sampai ke sini apakah kamu datang naik bus? | Kenji: Tidak, karena cuacanya bagus saya datang berjalan kaki dari stasiun. Pulangnya juga akan pergi berjalan kaki.",
        slots: [
          { target: "来ました", opts: ["来ました|きました", "行きました|いきました", "帰りました|かえりました", "乗りました|のりました"] },
          { target: "歩いてきました", opts: ["歩いてきました|あるいてきました", "歩いていきます|あるいていきます", "走ってきました|はしってきました", "飛んできました|とんできました"] },
          { target: "歩いていきます", opts: ["歩いていきます|あるいていきます", "歩いてきました|あるいてきました", "乗っていきます|のっていきます", "連れていきます|つれていきます"] }
        ],
        u: "駅 から 歩いてきました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "datang berjalan kaki dari stasiun."
      }),
      buildN4Item({
        jp: "アユ: デポック から ジャカルタ まで どう 来ました か。 ユミ: バス に 乗ってきました。 週末 は スラバヤ まで 電車 に 乗っていきます。",
        ro: "アユ: デポック から ジャカルタ まで どう きました か。 ユミ: バス に のってきました。 しゅうまつ は スラバヤ まで でんしゃ に のっていきます。",
        id: "Ayu: Dari Depok sampai Jakarta datang naik apa? | Yumi: Saya datang naik bus. Akhir pekan saya akan pergi ke Surabaya naik kereta.",
        slots: [
          { target: "来ました", opts: ["来ました|きました", "行きました|いきました", "歩きました|あるきました", "飛んできました|とんできました"] },
          { target: "乗ってきました", opts: ["乗ってきました|のってきました", "乗っていきます|のっていきます", "降ってきました|ふってきました", "運んできました|はこんできました"] },
          { target: "乗っていきます", opts: ["乗っていきます|のっていきます", "乗ってきました|のってきました", "着ていきます|きていきます", "かぶっていきます|かぶっていきます"] }
        ],
        u: "バス に 乗ってきました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya datang naik bus."
      }),
      buildN4Item({
        jp: "たけし: さくらさん、 庭 の 木 に 青い 鳥 が 飛んできました よ。 さくら: あっ、 さっき かご から 鳥 が 飛んでいきました が、 その 鳥 です か。",
        ro: "たけし: さくらさん、 にわ の き に あおい とり が とんできました よ。 さくら: あっ、 さっき かご から とり が とんでいきました が、 その とり です か。",
        id: "Takeshi: Sakura, seekor burung biru terbang datang ke pohon di taman lho. | Sakura: Wah, tadi burung terbang pergi dari sangkar, apakah burung itu?",
        slots: [
          { target: "鳥", opts: ["鳥|とり", "ネコ|ネコ", "犬|いぬ", "魚|さかな"] },
          { target: "飛んできました", opts: ["飛んできました|とんできました", "飛んでいきました|とんでいきました", "歩いてきました|あるいてきました", "帰ってきました|かえってきました"] },
          { target: "かご", opts: ["かご|かご", "倉庫|そうこ", "冷蔵庫|れいぞうこ", "階段|かいだん"] }
        ],
        u: "かご から 鳥 が 飛んでいきました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "burung terbang pergi dari sangkar"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 今日 は かわいい 服 を 着てきました ね。 ユミ: ええ、 外 は 暑い ので よく 帽子 を かぶります。 今日 も 帽子 を かぶっていきます。",
        ro: "リナ: ユミさん、 きょう は かわいい ふく を きてきました ね。 ユミ: ええ、 そと は あつい ので よく ぼうし を かぶります。 きょう も ぼうし を かぶっていきます。",
        id: "Rina: Yumi, hari ini kamu datang memakai baju yang imut ya. | Yumi: Ya, karena di luar panas saya sering memakai topi. Hari ini juga saya akan pergi memakai topi.",
        slots: [
          { target: "着てきました", opts: ["着てきました|きてきました", "履いてきました|はいてきました", "かぶってきました|かぶってきました", "連れてきました|つれてきました"] },
          { target: "帽子", opts: ["帽子|ぼうし", "お弁当|おべんとう", "階段|かいだん", "倉庫|そうこ"] },
          { target: "かぶります", opts: ["かぶります|かぶります", "着ます|きます", "履きます|はきます", "運びます|はこびます"] }
        ],
        u: "かわいい 服 を 着てきました ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "datang memakai baju yang imut ya."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん は 毎日 学校 に お弁当 を 持っていきます か。 ブディ: はい、 今日 も 母 が 作った お弁当 を 持ってきました よ。",
        ro: "ケンジ: ブディさん は まいにち がっこう に おべんとう を もっていきます か。 ブディ: はい、 きょう も はは が つくった おべんとう を もってきました よ。",
        id: "Kenji: Apakah Budi setiap hari pergi membawa bento ke sekolah? | Budi: Ya, hari ini juga saya datang membawa bento yang dibuat ibu lho.",
        slots: [
          { target: "お弁当", opts: ["お弁当|おべんとう", "帽子|ぼうし", "鳥|とり", "人口|じんこう"] },
          { target: "持っていきます", opts: ["持っていきます|もっていきます", "連れていきます|つれていきます", "買ってきます|かってきます", "食べていきます|たべていきます"] },
          { target: "持ってきました", opts: ["持ってきました|もってきました", "連れてきました|つれてきました", "送ってきました|おくってきました", "運んできました|はこんできました"] }
        ],
        u: "毎日 学校 に お弁当 を 持っていきます か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap hari pergi membawa bento ke sekolah?"
      }),
      buildN4Item({
        jp: "シタ: アユさん、 昨日 の 午後 は 公園 に 弟 を 連れていきました か。 アユ: ええ、 今日 も このあと 公園 に 弟 を 連れてきます よ。",
        ro: "シタ: アユさん、 きのう の ごご は こうえん に おとうと を つれていきました か。 アユ: ええ、 きょう も このあと こうえん に おとうと を つれてきます よ。",
        id: "Sita: Ayu, apakah kemarin sore kamu membawa adik pergi ke taman? | Ayu: Ya, hari ini pun sebentar lagi saya akan membawa adik datang ke taman lho.",
        slots: [
          { target: "連れていきました", opts: ["連れていきました|つれていきました", "持っていきました|もっていきました", "歩いていきました|あるいていきました", "飛んでいきました|とんでいきました"] },
          { target: "このあと", opts: ["このあと|このあと", "さっき|さっき", "十年前|じゅうねんまえ", "昨日|きのう"] },
          { target: "連れてきます", opts: ["連れてきます|つれてきます", "持ってきます|もってきます", "買ってきます|かってきます", "送ってきます|おくってきます"] }
        ],
        u: "公園 に 弟 を 連れてきます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membawa adik datang ke taman lho."
      }),
      buildN4Item({
        jp: "ブディ: お母さん、 ちょっと となり の 店 で バッソ を 買ってきます ね。 ユミ: わかった わ。 学校 に 行く 途中で お茶 も 買っていきます か。",
        ro: "ブディ: おかあさん、 ちょっと となり の みせ で バッソ を かってきます ね。 ユミ: わかった わ。 がっこう に いく とちゅうで おちゃ も かっていきます か。",
        id: "Budi: Ibu, saya pergi beli bakso sebentar di warung sebelah lalu kembali ya. | Yumi: Mengerti. Apakah di tengah perjalanan pergi ke sekolah mau beli teh juga?",
        slots: [
          { target: "となり", opts: ["となり|となり", "かご|かご", "倉庫|そうこ", "階段|かいだん"] },
          { target: "買ってきます", opts: ["買ってきます|かってきます", "買っていきます|かっていきます", "食べてきます|たべてきます", "送ってきます|おくってきます"] },
          { target: "買っていきます", opts: ["買っていきます|かっていきます", "買ってきます|かってきます", "帰ってきます|かえってきます", "増えていきます|ふえていきます"] }
        ],
        u: "となり の 店 で バッソ を 買ってきます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pergi beli bakso sebentar di warung sebelah lalu kembali ya."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 今晩 の 夕食 は 家 で 食べます か。 ブディ: いえ、 もう ワルン で 食べてきました。 明日 は 会社 へ 行く 前 に 食べていきます。",
        ro: "ケンジ: ブディさん、 こんばん の ゆうしょく は いえ で たべます か。 ブディ: いえ、 もう ワルン で たべてきました。 あした は かいしゃ へ いく まえ に たべていきます。",
        id: "Kenji: Budi, apakah makan malam nanti makan di rumah? | Budi: Tidak, saya sudah makan di warung lalu pulang. Besok saya akan makan dulu sebelum berangkat ke kantor.",
        slots: [
          { target: "食べます", opts: ["食べます|たべます", "飲みます|のみます", "買います|かいます", "作ります|つくります"] },
          { target: "食べてきました", opts: ["食べてきました|たべてきました", "食べていきます|たべていきます", "食べ始めました|たべはじめました", "食べ終わりました|たべおわりました"] },
          { target: "食べていきます", opts: ["食べていきます|たべていきます", "食べてきました|たべてきました", "買っていきます|かっていきます", "持っていきます|もっていきます"] }
        ],
        u: "会社 へ 行く 前 に 食べていきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "akan makan dulu sebelum berangkat ke kantor."
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 授業 が 終わった ので すぐ 帰ります か。 たけし: いえ、 図書館 で 少し 勉強していきます。 昨日 も 勉強してきました。",
        ro: "さくら: たけしさん、 じゅぎょう が おわった ので すぐ かえります か。 たけし: いえ、 としょかん で すこし べんきょうしていきます。 きのう も べんきょうしてきました。",
        id: "Sakura: Takeshi, karena kelas sudah selesai apakah langsung pulang? | Takeshi: Tidak, saya akan belajar sebentar di perpustakaan dulu sebelum pulang. Kemarin juga saya sudah belajar di sana.",
        slots: [
          { target: "終わった", opts: ["終わる|おわる", "終わって|おわって", "終わった|おわった", "終わらない|おわらない"] },
          { target: "勉強していきます", opts: ["勉強していきます|べんきょうしていきます", "勉強してきました|べんきょうしてきました", "勉強します|べんきょうします", "勉強しましょう|べんきょうしましょう"] },
          { target: "勉強してきました", opts: ["勉強してきました|べんきょうしてきました", "勉強していきます|べんきょうしていきます", "勉強しました|べんきょうしました", "勉強しよう|べんきょうしよう"] }
        ],
        u: "図書館 で 少し 勉強していきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belajar sebentar di perpustakaan dulu"
      }),
      buildN4Item({
        jp: "リナ: 日本 に 留学 中 の シンタさん は 来月 インドネシア に 帰ってきます ね。 ケンジ: ええ、 私 は 反対 に 来年 日本 へ 帰っていきます。",
        ro: "リナ: にほん に りゅうがく ちゅう の シンタさん は らいげつ インドネシア に かえってきます ね。 ケンジ: ええ、 わたし は はんたい に らいねん にほん へ かえっていきます。",
        id: "Rina: Sinta yang sedang belajar di Jepang bulan depan pulang kembali ke Indonesia ya. | Kenji: Ya, sebaliknya tahun depan saya akan pulang pergi ke Jepang.",
        slots: [
          { target: "帰ってきます", opts: ["帰ってきます|かえってきます", "帰っていきます|かえっていきます", "連れてきます|つれてきます", "買ってきます|かってきます"] },
          { target: "反対", opts: ["反対|はんたい", "同じ|おなじ", "普通|ふつう", "一番|いちばん"] },
          { target: "帰っていきます", opts: ["帰っていきます|かえっていきます", "帰ってきます|かえってきます", "歩いていきます|あるいていきます", "乗っていきます|のっていきます"] }
        ],
        u: "来月 インドネシア に 帰ってきます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bulan depan pulang kembali ke indonesia ya."
      }),
      buildN4Item({
        jp: "アユ: さっき 一階 で 待って いた とき、 ケンさん が 階段 を 下りてきました よ。 ユミ: 二階 から 先生 も 階段 を 下りていきました か。",
        ro: "アユ: さっき いっかい で まって いた とき、 ケンさん が かいだん を おりてきました よ。 ユミ: にかい から せんせい も かいだん を おりていきました か。",
        id: "Ayu: Tadi saat saya menunggu di lantai satu, Ken turun tangga menghampiri ke bawah lho. | Yumi: Apakah dari lantai dua guru juga turun tangga menjauh ke bawah?",
        slots: [
          { target: "待って", opts: ["待つ|まつ", "待って|まって", "待った|まった", "待とう|まとう"] },
          { target: "階段", opts: ["階段|かいだん", "倉庫|そうこ", "かご|かご", "帽子|ぼうし"] },
          { target: "下りてきました", opts: ["下りてきました|おりてきました", "下りていきました|おりていきました", "上がってきました|あがってきました", "歩いてきました|あるいてきました"] }
        ],
        u: "ケンさん が 階段 を 下りてきました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ken turun tangga menghampiri ke bawah lho."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 田舎 の お母さん から 小包 が 届きました か。 ケンジ: はい、 母親 が 田舎 から たくさん 食べ物 を 送ってきました。",
        ro: "ブディ: ケンジさん、 いなか の おかあさん から こづつみ が とどきました か。 ケンジ: はい、 ははおや が いなか から たくさん たべもの を おくってきました。",
        id: "Budi: Kenji, apakah kiriman dari ibu di kampung sudah sampai? | Kenji: Ya, ibu mengirimkan banyak makanan dari kampung kepada saya.",
        slots: [
          { target: "届きました", opts: ["届きました|とどきました", "届けました|とどけました", "増えました|ふえました", "運びました|はこびました"] },
          { target: "たくさん", opts: ["たくさん|たくさん", "少し|すこし", "急に|きゅうに", "まだ|まだ"] },
          { target: "送ってきました", opts: ["送ってきました|おくってきました", "送っていきます|おくっていきます", "買ってきます|かってきます", "持ってきます|もってきます"] }
        ],
        u: "食べ物 を 送ってきました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mengirimkan banyak makanan"
      }),
      buildN4Item({
        jp: "たけし: この 重い ダンボール箱 は 誰 が 運びます か。 さくら: 安心 して、 さっき スタッフ が 倉庫 から 荷物 を 運んできました よ。",
        ro: "たけし: この おもい ダンボールばこ は だれ が はこびます か。 さくら: あんしん して、 さっき スタッフ が そうこ から にもつ を はこんできました よ。",
        id: "Takeshi: Kardus berat ini siapa yang mengangkut? | Sakura: Tenang saja, tadi staf sudah membawa datang barangnya dari gudang lho.",
        slots: [
          { target: "運びます", opts: ["運びます|はこびます", "増えます|ふえます", "かぶります|かぶります", "育てます|そだてます"] },
          { target: "倉庫", opts: ["倉庫|そうこ", "階段|かいだん", "かご|かご", "鳥|とり"] },
          { target: "運んできました", opts: ["運んできました|はこんできました", "運んでいきます|はこんでいきます", "飛んできました|とんできました", "送ってきました|おくってきました"] }
        ],
        u: "倉庫 から 荷物 を 運んできました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membawa datang barangnya dari gudang lho."
      }),
      buildN4Item({
        jp: "リナ: シタさん、 昨日 の 夜 は 誰 から 国際電話 が ありました か。 シタ: 昨日 の 夜、 ケンさん が 日本 から 電話 を かけてきました。",
        ro: "リナ: シタさん、 きのう の よる は だれ から こくさいでんわ が ありました か。 シタ: きのう の よる、 ケンさん が にほん から でんわ を かけてきました。",
        id: "Rina: Sita, tadi malam ada telepon internasional dari siapa? | Sita: Kemarin malam, Ken menelepon kepada saya dari Jepang.",
        slots: [
          { target: "誰", opts: ["誰|だれ", "何|なに", "どこ|どこ", "いつ|いつ"] },
          { target: "電話", opts: ["電話|でんわ", "荷物|にもつ", "帽子|ぼうし", "お弁当|おべんとう"] },
          { target: "かけてきました", opts: ["かけてきました|かけてきました", "かけていきます|かけていきます", "とどけました|とどけました", "はこびました|はこびました"] }
        ],
        u: "日本 から 電話 を かけてきました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menelepon kepada saya dari jepang."
      }),
      buildN4Item({
        jp: "ユミ: 母 は 今日 まで 一人 で 私たち 子供 を 育ててきました。 アユ: すごい です ね。 これ から も 大切 に 子供 を 育てていきます ね。",
        ro: "ユミ: はは は きょう まで ひとり で わたしたち こども を そだててきました。 アユ: すごい です ね。 これ から も たいせつ に こども を そだてていきます ね。",
        id: "Yumi: Ibu membesarkan kami anak-anaknya sendirian sampai hari ini. | Ayu: Hebat ya. Mulai saat ini juga akan terus membesarkan anak dengan penuh kasih ya.",
        slots: [
          { target: "育ててきました", opts: ["育ててきました|そだててきました", "育てていきます|そだてていきます", "暮らしてきました|くらしてきました", "増えてきました|ふえてきました"] },
          { target: "大切 に", opts: ["大切に|たいせつに", "大切だ|たいせつだ", "大切な|たいせつな", "大切の|たいせつの"] },
          { target: "育てていきます", opts: ["育てていきます|そだてていきます", "育ててきました|そだててきました", "暮らしていきます|くらしていきます", "増えていきます|ふえていきます"] }
        ],
        u: "今日 まで 一人 で 私たち 子供 を 育ててきました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membesarkan kami anak-anaknya sendirian sampai hari ini."
      }),
      buildN4Item({
        jp: "ケンジ: 今 まで ずっと アパート で 一人 で 暮らしてきました よ ね。 ブディ: はい、 でも 来月 の 結婚 後 は 二人 で 暮らしていきます。",
        ro: "ケンジ: いま まで ずっと アパート で ひとり で くらしてきました よ ね。 ブディ: はい、 でも らいげつ の けっこん ご は ふたり で くらしていきます。",
        id: "Kenji: Sampai sekarang kamu terus hidup sendirian di apartemen ya. | Budi: Ya, tetapi setelah menikah bulan depan kami akan terus hidup berdua.",
        slots: [
          { target: "ずっと", opts: ["ずっと|ずっと", "急に|きゅうに", "まだ|まだ", "ちょっと|ちょっと"] },
          { target: "暮らしてきました", opts: ["暮らしてきました|くらしてきました", "暮らしていきます|くらしていきます", "育ててきました|そだててきました", "増えてきました|ふえてきました"] },
          { target: "暮らしていきます", opts: ["暮らしていきます|くらしていきます", "暮らしてきました|くらしてきました", "育てていきます|そだてていきます", "増えていきます|ふえていきます"] }
        ],
        u: "二人 で 暮らしていきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kami akan terus hidup berdua."
      }),
      buildN4Item({
        jp: "さくら: この 町 は 昔 より とても 賑やか に なりました ね。 たけし: ええ、 十年前 から 人口 が 増えてきました し、 これ から も 増えます よ。",
        ro: "さくら: この まち は むかし より とても にぎやか に なりました ね。 たけし: ええ、 じゅうねんまえ から じんこう が ふえてきました し、 これ から も ふえます よ。",
        id: "Sakura: Kota ini menjadi jauh lebih ramai dibanding dulu ya. | Takeshi: Ya, sejak sepuluh tahun lalu jumlah penduduk terus bertambah dan mulai sekarang juga masih bertambah lho.",
        slots: [
          { target: "人口", opts: ["人口|じんこう", "階段|かいだん", "倉庫|そうこ", "帽子|ぼうし"] },
          { target: "増えてきました", opts: ["増えてきました|ふえてきました", "増えていきます|ふえていきます", "減ってきました|へってきました", "なってきました|なってきました"] },
          { target: "増えます", opts: ["増えます|ふえます", "運びます|はこびます", "かぶります|かぶります", "育てます|そだてます"] }
        ],
        u: "十年前 から 人口 が 増えてきました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sejak sepuluh tahun lalu jumlah penduduk terus bertambah"
      }),
      buildN4Item({
        jp: "リナ: 最近、 毎日 本当 に 暑くなってきました ね。 ブディ: ええ、 来月 は もっと 暑くなっていきます から、 水 を よく 飲みましょう。",
        ro: "リナ: さいきん、 まいにち ほんとう に あつくなってきました ね。 ブディ: ええ、 らいげつ は もっと あつくなっていきます から、 みず を よく のみましょう。",
        id: "Rina: Akhir-akhir ini, setiap hari sudah benar-benar menjadi semakin panas ya. | Budi: Ya, karena bulan depan akan menjadi semakin panas, mari sering minum air.",
        slots: [
          { target: "暑くなってきました", opts: ["暑くなってきました|あつくなってきました", "暑くなっていきます|あつくなっていきます", "寒くなってきました|さむくなってきました", "涼しくなりました|すずしくなりました"] },
          { target: "暑くなっていきます", opts: ["暑くなっていきます|あつくなっていきます", "暑くなってきました|あつくなってきました", "増えていきます|ふえていきます", "暮らしていきます|くらしていきます"] },
          { target: "飲みましょう", opts: ["飲みましょう|のみましょう", "飲みました|のみました", "飲んでいます|のんでいます", "飲めます|のめます"] }
        ],
        u: "もっと 暑くなっていきます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "akan menjadi semakin panas"
      }),
      buildN4Item({
        jp: "ケンジ: 「母 が 荷物 を 送ってきました」 と 「母 が 荷物 を 送りました」 は 違います か。 シタ: 「送ってきました」 は もう こちら に 届いた 意味 です。",
        ro: "ケンジ: 「はは が にもつ を おくってきました」 と 「はは が にもつ を おくりました」 は ちがいます か。 シタ: 「おくってきました」 は もう こちら に とどいた いみ です。",
        id: "Kenji: Apakah 'haha ga nimotsu o okutte kimashita' dan 'haha ga nimotsu o okurimashita' berbeda? | Sita: 'Okutte kimashita' berarti barangnya sudah sampai kepada kita.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "同じ|おなじ", "難しい|むずかしい", "増えます|ふえます"] },
          { target: "届いた", opts: ["届く|とどく", "届いて|とどいて", "届いた|とどいた", "届かない|とどかない"] },
          { target: "意味", opts: ["意味|いみ", "人口|じんこう", "階段|かいだん", "倉庫|そうこ"] }
        ],
        u: "もう こちら に 届いた 意味 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berarti barangnya sudah sampai kepada kita."
      }),
      buildN4Item({
        jp: "アユ: 新しい 駅 が できたら この 地域 も 便利 に なっていきます ね。 ユミ: はい、 若い 家族 の 人口 も さらに 増えていきます よ。",
        ro: "アユ: あたらしい えき が できたら この ちいき も べんり に なっていきます ね。 ユミ: はい、 わかい かぞく の じんこう も さらに ふえていきます よ。",
        id: "Ayu: Kalau stasiun baru jadi, daerah ini juga akan terus menjadi semakin praktis ya. | Yumi: Ya, jumlah penduduk keluarga muda juga akan makin bertambah terus lho.",
        slots: [
          { target: "便利 に", opts: ["便利に|べんりに", "便利な|べんりな", "便利だ|べんりだ", "便利の|べんりの"] },
          { target: "なっていきます", opts: ["なっていきます|なっていきます", "なってきました|なってきました", "なりました|なりました", "なるはずです|なるはずです"] },
          { target: "増えていきます", opts: ["増えていきます|ふえていきます", "増えてきました|ふえてきました", "増えました|ふえました", "増やしました|ふやしました"] }
        ],
        u: "人口 も さらに 増えていきます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jumlah penduduk keluarga muda juga akan makin bertambah terus lho."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ユミさん、 今日 は どうやって 学校 まで 来ました か。 ユミ: 天気 が よかった ので 駅 から 歩いてきました し、 帽子 も かぶってきました。",
        ro: "ブディ: ユミさん、 きょう は どうやって がっこう まで きました か。 ユミ: てんき が よかった ので えき から あるいてきました し、 ぼうし も かぶってきました。",
        id: "Budi: Yumi, hari ini bagaimana caramu datang sampai ke sekolah? | Yumi: Karena cuacanya cerah saya datang berjalan kaki dari stasiun dan juga datang memakai topi.",
        slots: [
          { target: "歩いてきました", opts: ["歩いてきました|あるいてきました", "歩いていきます|あるいていきます", "飛んできました|とんできました", "連れてきました|つれてきました"] },
          { target: "帽子", opts: ["帽子|ぼうし", "お弁当|おべんとう", "かご|かご", "階段|かいだん"] },
          { target: "かぶってきました", opts: ["かぶってきました|かぶってきました", "着てきました|きてきました", "履いてきました|はいてきました", "持ってきました|もってきました"] }
        ],
        u: "駅 から 歩いてきました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "datang berjalan kaki dari stasiun"
      }),
      buildN4Item({
        jp: "さくら: ケンジさん、 今 から ちょっと コンビニ へ 行く ん です か。 ケンジ: はい、 冷たい 水 を 買ってきます。 すぐ 戻ります ね。",
        ro: "さくら: ケンジさん、 いま から ちょっと コンビニ へ いく ん です か。 ケンジ: はい、 つめたい みず を かってきます。 すぐ もどります ね。",
        id: "Sakura: Kenji, apakah sekarang mau pergi sebentar ke minimarket? | Kenji: Ya, saya pergi membeli air dingin sebentar lalu kembali. Saya segera pulang ya.",
        slots: [
          { target: "行く", opts: ["行く|いく", "来る|くる", "帰る|かえる", "戻る|もどる"] },
          { target: "買ってきます", opts: ["買ってきます|かってきます", "買っていきます|かっていきます", "食べていきます|たべていきます", "持っていきます|もっていきます"] },
          { target: "戻ります", opts: ["戻ります|もどります", "出ます|でます", "運べます|はこべます", "増えます|ふえます"] }
        ],
        u: "冷たい 水 を 買ってきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membeli air dingin sebentar lalu kembali."
      }),
      buildN4Item({
        jp: "アユ: 来週 の 金曜日 に 田舎 の 姉 が ジャカルタ に 帰ってきます。 たけし: そう です か、 じゃあ 駅 まで 迎え に 行きましょう か。",
        ro: "アユ: らいしゅう の きんようび に いなか の あね が ジャカルタ に かえってきます。 たけし: そう です か、 じゃあ えき まで むかえ に いきましょう か。",
        id: "Ayu: Hari Jumat minggu depan kakak perempuan saya di kampung akan pulang datang ke Jakarta. | Takeshi: Begitu ya, kalau begitu ayo pergi menjemput ke stasiun?",
        slots: [
          { target: "田舎", opts: ["田舎|いなか", "倉庫|そうこ", "階段|かいだん", "かご|かご"] },
          { target: "帰ってきます", opts: ["帰ってきます|かえってきます", "帰っていきます|かえっていきます", "飛んでいきます|とんでいきます", "歩いていきます|あるいていきます"] },
          { target: "行きましょう", opts: ["行きましょう|いきましょう", "行きます|いきます", "行きました|いきました", "行った|いった"] }
        ],
        u: "ジャカルタ に 帰ってきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pulang datang ke jakarta."
      }),
      buildN4Item({
        jp: "リナ: 重い 商品 が 足りなく なりました ね。 ブディ: 今 さっき スタッフ が 倉庫 から 新しい 箱 を 運んできました から 大丈夫 です。",
        ro: "リナ: おもい しょうひん が たりなく なりました ね。 ブディ: いま さっき スタッフ が そうこ から あたらしい はこ を はこんできました から だいじょうぶ です。",
        id: "Rina: Barang yang berat sudah mulai kurang ya. | Budi: Baru saja staf membawa datang kotak baru dari gudang jadi aman.",
        slots: [
          { target: "足りなく", opts: ["足りない|たりない", "足りなく|たりなく", "足りなくて|たりなくて", "足りなかった|たりなかった"] },
          { target: "倉庫", opts: ["倉庫|そうこ", "階段|かいだん", "帽子|ぼうし", "人口|じんこう"] },
          { target: "運んできました", opts: ["運んできました|はこんできました", "運んでいきます|はこんでいきます", "送ります|おくります", "増えます|ふえます"] }
        ],
        u: "倉庫 から 新しい 箱 を 運んできました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membawa datang kotak baru dari gudang"
      }),
      buildN4Item({
        jp: "ケンジ: 日本語 の 勉強 を 始めて から もう 一年 に なります ね。 シタ: はい、 これ から も 毎日 楽しく 勉強 を 続けていきます。",
        ro: "ケンジ: にほんご の べんきょう を はじめて から もう いちねん に なります ね。 シタ: はい、 これ から も まいにち たのしく べんきょう を つづけていきます。",
        id: "Kenji: Sejak mulai belajar bahasa Jepang sudah menjadi satu tahun ya. | Sita: Ya, mulai sekarang pun setiap hari saya akan terus melanjutkan belajar dengan senang.",
        slots: [
          { target: "始めて", opts: ["始める|はじめる", "始めて|はじめて", "始めた|はじめた", "始まって|はじまって"] },
          { target: "楽しく", opts: ["楽しい|たのしい", "楽しく|たのしく", "楽しくて|たのしくて", "楽しかった|たのしかった"] },
          { target: "続けていきます", opts: ["続けていきます|つづけていきます", "続けてきました|つづけてきました", "送ってきました|おくってきました", "増えてきました|ふえてきました"] }
        ],
        u: "これ から も 毎日 楽しく 勉強 を 続けていきます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai sekarang pun setiap hari saya akan terus melanjutkan belajar dengan senang."
      })
    ],

    tips: [
      {
        title: "1. Makna Asal: Cara & Penyerta (〜てきます / ていきます)",
        content: "Dasar arahnya: きます = menghampiri tempat pembicara/lawan bicara; いきます = menjauhi.\n\n• Cara perpindahan:\n  ここまで歩いてきました (datang jalan kaki ke sini) / 電車に乗っていきます / 鳥が飛んできました。\n• Penyerta/pakaian saat berpindah:\n  かわいい服を着てきました / 帽子をかぶっていきます / お弁当を持っていきます / 弟を連れてきました。"
      },
      {
        title: "2. Urutan Kegiatan & Arah Pelaku/Objek (N4-037 Bagian 2)",
        content: "• Urutan kegiatan pelaku:\n  - バッソを買ってきます → pergi beli bakso, lalu KEMBALI ke tempat semula.\n  - 途中で買っていきます → beli di tengah jalan, lalu PERGI ke tempat tujuan.\n• Arah pelaku: 帰ってきます (kembali ke posisi pembicara) vs 帰っていきます (menjauh).\n• Arah objek ke PENERIMA (HANYA pakai きます): 母が食べ物を送ってきました = ibu mengirim dan barangnya SUDAH SAMPAI ke kita (berbeda dgn 送りました yang belum tentu sampai)."
      },
      {
        title: "3. Pergerakan Aspek dalam Waktu: Masa Lalu→Kini vs Kini→Depan",
        content: "• KK(Te) + きました → Kelangsungan atau perubahan DARI MASA LALU SAMPAI SEKARANG:\n  今日まで子供を育ててきました / 今まで一人で暮らしてきました。\n  10年前から人口が増えてきました / 最近暑くなってきました。\n\n• KK(Te) + いきます → Kelangsungan atau perubahan DARI SEKARANG KE MASA DEPAN:\n  これからも育てていきます / これからは二人で暮らしていきます / 暑くなっていきます。"
      }
    ]
  },

  day25: {
    hafalan: [
      { k: "しまいます", r: "しまいます", a: "menyelesaikan tuntas / nanti terlanjur ..." },
      { k: "しまいました", r: "しまいました", a: "sudah selesai / terlanjur ... (penyesalan)" },
      { k: "までに", r: "までに", a: "paling lambat sampai ..." },
      { k: "宿題", r: "しゅくだい", a: "pekerjaan rumah (PR)" },
      { k: "今日中に", r: "きょうじゅうに", a: "dalam hari ini" },
      { k: "レポート", r: "レポート", a: "laporan" },
      { k: "すぐに", r: "すぐに", a: "dengan segera" },
      { k: "昨晩", r: "さくばん", a: "kemarin malam" },
      { k: "全部", r: "ぜんぶ", a: "semua / seluruhnya" },
      { k: "論文", r: "ろんぶん", a: "skripsi / karya ilmiah" },
      { k: "仕上げます", r: "しあげます", a: "merampungkan / menyelesaikan hingga tuntas" },
      { k: "全て", r: "すべて", a: "semuanya / segala" },
      { k: "迷います", r: "まよいます", a: "tersesat / bingung" },
      { k: "財布", r: "さいふ", a: "dompet" },
      { k: "なくします", r: "なくします", a: "menghilangkan / kehilangan" },
      { k: "メガネ", r: "メガネ", a: "kacamata" },
      { k: "落とします", r: "おとします", a: "menjatuhkan" },
      { k: "コイ", r: "コイ", a: "ikan mas / koi" },
      { k: "エサ", r: "エサ", a: "umpan / pakan hewan" },
      { k: "あげます", r: "あげます", a: "memberi" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ブディさん、 午後 から 一緒 に 映画 を 見に 行きませんか。 ブディ: いい です ね！ 昼 までに 宿題 を してしまいます。",
        ro: "ユミ: ブディさん、 ごご から いっしょ に えいが を みに いきませんか。 ブディ: いい です ね！ ひる までに しゅくだい を してしまいます。",
        id: "Yumi: Budi, nanti siang mau pergi menonton film bersama? | Budi: Ide bagus! Sebelum masuk siang saya akan menyelesaikan PR.",
        slots: [
          { target: "までに", opts: ["までに|までに", "まで|まで", "から|から", "ために|ために"] },
          { target: "宿題", opts: ["宿題|しゅくだい", "財布|さいふ", "メガネ|メガネ", "エサ|エサ"] },
          { target: "してしまいます", opts: ["してしまいます|してしまいます", "しています|しています", "してあります|してあります", "し始めます|しはじめます"] }
        ],
        u: "昼 までに 宿題 を してしまいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebelum masuk siang saya akan menyelesaikan pr."
      }),
      buildN4Item({
        jp: "ケンジ: さくらさん、 あの 会議 の 資料 は いつ 提出 します か。 さくら: 明日 は 休み たい ので 今日中に レポート を 書いてしまいます。",
        ro: "ケンジ: さくらさん、 あの かいぎ の しりょう は いつ ていしゅつ します か。 さくら: あした は やすみ たい ので きょうじゅうに レポート を かいてしまいます。",
        id: "Kenji: Sakura, dokumen rapat itu kapan akan diserahkan? | Sakura: Karena besok ingin libur, saya akan menyelesaikan menulis laporan dalam hari ini.",
        slots: [
          { target: "今日中に", opts: ["今日中に|きょうじゅうに", "昨晩|さくばん", "十年前|じゅうねんまえ", "毎朝|まいあさ"] },
          { target: "レポート", opts: ["レポート|レポート", "コイ|コイ", "メガネ|メガネ", "ジュース|ジュース"] },
          { target: "書いてしまいます", opts: ["書いてしまいます|かいてしまいます", "書いています|かいています", "書いておきます|かいておきます", "書いてあります|かいてあります"] }
        ],
        u: "今日中に レポート を 書いてしまいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menyelesaikan menulis laporan dalam hari ini."
      }),
      buildN4Item({
        jp: "たけし: もうすぐ 出発 の 時間 です が、 ご飯 は まだ かかります か。 アユ: ちょっと 待ってください。 すぐに 食べてしまいます。",
        ro: "たけし: もうすぐ しゅっぱつ の じかん です が、 ごはん は まだ かかります か。 アユ: ちょっと まってください。 すぐに たべてしまいます。",
        id: "Takeshi: Sebentar lagi waktunya berangkat, apakah makannya masih lama? | Ayu: Tunggu sebentar. Saya akan segera selesai makan.",
        slots: [
          { target: "待ってください", opts: ["待ってください|まってください", "待っています|まっています", "待ちました|まちました", "待とう|まとう"] },
          { target: "すぐに", opts: ["すぐに|すぐに", "ゆっくり|ゆっくり", "まだ|まだ", "急に|きゅうに"] },
          { target: "食べてしまいます", opts: ["食べてしまいます|たべてしまいます", "食べています|たべています", "食べ始めます|たべはじめます", "食べていきます|たべていきます"] }
        ],
        u: "すぐに 食べてしまいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya akan segera selesai makan."
      }),
      buildN4Item({
        jp: "リナ: 昨日 貸した 分厚い 小説 は 読む の に 時間 が かかります か。 シタ: いえ、 おもしろくて 昨晩 全部 読んでしまいました。",
        ro: "リナ: きのう かした ぶあつい しょうせつ は よむ の に じかん が かかります か。 シタ: いえ、 おもしろくて さくばん ぜんぶ よんでしまいました。",
        id: "Rina: Novel tebal yang saya pinjamkan kemarin apakah butuh waktu lama membacanya? | Sita: Tidak, karena menarik kemarin malam saya sudah membaca semua.",
        slots: [
          { target: "昨晩", opts: ["昨晩|さくばん", "今晩|こんばん", "今日中に|きょうじゅうに", "明日|あした"] },
          { target: "全部", opts: ["全部|ぜんぶ", "少し|すこし", "半分|はんぶん", "一人|ひとり"] },
          { target: "読んでしまいました", opts: ["読んでしまいました|よんでしまいました", "読んでいます|よんでいます", "読み始めます|よみはじめます", "読んでみます|よんでみます"] }
        ],
        u: "昨晩 全部 読んでしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemarin malam saya sudah membaca semua."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は いつ 卒業 の 論文 を 仕上げます か。 ケンジ: 私 は 先週 もう 論文 を 仕上げてしまいました よ。",
        ro: "ブディ: ケンジさん は いつ そつぎょう の ろんぶん を しあげます か。 ケンジ: わたし は せんしゅう もう ろんぶん を しあげてしまいました よ。",
        id: "Budi: Kenji kapan akan merampungkan skripsi kelulusan? | Kenji: Saya sudah menyelesaikan skripsi minggu lalu lho.",
        slots: [
          { target: "論文", opts: ["論文|ろんぶん", "宿題|しゅくだい", "財布|さいふ", "エサ|エサ"] },
          { target: "仕上げます", opts: ["仕上げます|しあげます", "なくします|なくします", "落とします|おとします", "迷います|まよいます"] },
          { target: "仕上げてしまいました", opts: ["仕上げてしまいました|しあげてしまいました", "仕上げています|しあげています", "仕上げ始めます|しあげはじめます", "仕上げてあります|しあげてあります"] }
        ],
        u: "先週 もう 論文 を 仕上げてしまいました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah menyelesaikan skripsi minggu lalu lho."
      }),
      buildN4Item({
        jp: "アユ: たけしさん、 今日 頼まれた データ 入力 の 仕事 は まだ です か。 たけし: 大丈夫 です、 さっき 仕事 を 全て やってしまいました。",
        ro: "アユ: たけしさん、 きょう たのまれた データ にゅうりょく の しごと は まだ です か。 たけし: だいじょうぶ です、 さっき しごと を すべて やってしまいました。",
        id: "Ayu: Takeshi, pekerjaan input data yang diminta hari ini belum beres? | Takeshi: Tenang saja, tadi saya sudah menyelesaikan semua pekerjaan.",
        slots: [
          { target: "頼まれた", opts: ["頼む|たのむ", "頼んで|たのんで", "頼んだ|たのんだ", "頼まれた|たのまれた"] },
          { target: "全て", opts: ["全て|すべて", "少し|すこし", "ちょっと|ちょっと", "急に|きゅうに"] },
          { target: "やってしまいました", opts: ["やってしまいました|やってしまいました", "やっています|やっています", "やっておきます|やっておきます", "やりだしました|やりだしました"] }
        ],
        u: "仕事 を 全て やってしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah menyelesaikan semua pekerjaan."
      }),
      buildN4Item({
        jp: "さくら: ユミさん は 来月 の 夏休み までに 何 か 目標 が あります か。 ユミ: 夏休み までに この 日本語 の 本 を 全部 読んでしまいます。",
        ro: "さくら: ユミさん は らいげつ の なつやすみ までに なに か もくひょう が あります か。 ユミ: なつやすみ までに この にほんご の ほん を ぜんぶ よんでしまいます。",
        id: "Sakura: Yumi apakah punya target sampai libur musim panas bulan depan? | Yumi: Paling lambat sampai libur musim panas saya akan membaca habis seluruh buku bahasa Jepang ini.",
        slots: [
          { target: "までに", opts: ["までに|までに", "まで|まで", "から|から", "より|より"] },
          { target: "全部", opts: ["全部|ぜんぶ", "よく|よく", "たまに|たまに", "まだ|まだ"] },
          { target: "読んでしまいます", opts: ["読んでしまいます|よんでしまいます", "読んでいます|よんでいます", "読んでみます|よんでみます", "読みだします|よみだします"] }
        ],
        u: "夏休み までに この 日本語 の 本 を 全部 読んでしまいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "paling lambat sampai libur musim panas saya akan membaca habis seluruh buku bahasa jepang ini."
      }),
      buildN4Item({
        jp: "リナ: ブディさん、 ずいぶん 遅かった です ね。 何 か ありました か。 ブディ: すみません、 初めて の 町 で 道 に 迷ってしまいました。",
        ro: "リナ: ブディさん、 ずいぶん おそかった です ね。 なに か ありました か。 ブディ: すみません、 はじめて の まち で みち に まよってしまいました。",
        id: "Rina: Budi, cukup terlambat ya. Ada apa? | Budi: Maaf, di kota yang baru pertama kali saya datangi saya tersesat di jalan.",
        slots: [
          { target: "遅かった", opts: ["遅い|おそい", "遅く|おそく", "遅かった|おそかった", "遅くて|おそくて"] },
          { target: "道", opts: ["道|みち", "財布|さいふ", "論文|ろんぶん", "宿題|しゅくだい"] },
          { target: "迷ってしまいました", opts: ["迷ってしまいました|まよってしまいました", "迷っています|まよっています", "迷っておきます|まよっておきます", "迷い始めます|まよいはじめます"] }
        ],
        u: "道 に 迷ってしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tersesat di jalan."
      }),
      buildN4Item({
        jp: "ケンジ: さっき から 顔色 が とても 青白い です ね、 大丈夫 です か。 シタ: 大変 です、 電車 の 中 で 財布 を なくしてしまいました。",
        ro: "ケンジ: さっき から かおいろ が とても あおじろい です ね、 だいじょうぶ です か。 シタ: たいへん です、 でんしゃ の なか で さいふ を なくしてしまいました。",
        id: "Kenji: Sejak tadi wajahmu terlihat sangat pucat ya, tidak apa-apa? | Sita: Gawat, saya kehilangan dompet di dalam kereta.",
        slots: [
          { target: "青白い", opts: ["青白い|あおじろい", "暗い|くらい", "甘い|あまい", "高い|たかい"] },
          { target: "財布", opts: ["財布|さいふ", "メガネ|メガネ", "コイ|コイ", "レポート|レポート"] },
          { target: "なくしてしまいました", opts: ["なくしてしまいました|なくしてしまいました", "なくしています|なくしています", "なくしておきます|なくしておきます", "なくしてあります|なくしてあります"] }
        ],
        u: "財布 を なくしてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kehilangan dompet"
      }),
      buildN4Item({
        jp: "たけし: ユミさん、 さっき から 地面 を 探して どう した ん です か。 ユミ: 走った とき メガネ を 落としてしまいました。 よく 落とします ね。",
        ro: "たけし: ユミさん、 さっき から じめん を さがして どう した ん です か。 ユミ: はしった とき メガネ を おとしてしまいました。 よく おとします ね。",
        id: "Takeshi: Yumi, sejak tadi mencari-cari di tanah ada apa? | Yumi: Saat berlari kacamata saya terjatuh. Saya sering menjatuhkannya ya.",
        slots: [
          { target: "メガネ", opts: ["メガネ|メガネ", "財布|さいふ", "宿題|しゅくだい", "コイ|コイ"] },
          { target: "落としてしまいました", opts: ["落としてしまいました|おとしてしまいました", "落としています|おとしています", "落としました|おとしました", "落とすところです|おとすところです"] },
          { target: "落とします", opts: ["落とします|おとします", "あげます|あげます", "仕上げます|しあげます", "なくします|なくします"] }
        ],
        u: "メガネ を 落としてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kacamata saya terjatuh."
      }),
      buildN4Item({
        jp: "さくら: リナさん、 さっき から ため息 ばかり で どう した の です か。 リナ: 実は、 先輩 の ケンさん の こと を 好き に なってしまいました。",
        ro: "さくら: リナさん、 さっき から ためいき ばかり で どう した の です か。 リナ: じつは、 せんぱい の ケンさん の こと を すき に なってしまいました。",
        id: "Sakura: Rina, sejak tadi menghela napas terus ada apa? | Rina: Sebenarnya, saya terlanjur jatuh cinta kepada senior Ken.",
        slots: [
          { target: "どう した", opts: ["どうした|どうした", "どうする|どうする", "どうして|どうして", "どんな|どんな"] },
          { target: "好き に", opts: ["好きに|すきに", "嫌いに|きらいに", "大切に|たいせつに", "親切に|しんせつに"] },
          { target: "なってしまいました", opts: ["なってしまいました|なってしまいました", "なっています|なっています", "なっておきます|なっておきます", "なってあります|なってあります"] }
        ],
        u: "ケンさん の こと を 好き に なってしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlanjur jatuh cinta kepada senior ken."
      }),
      buildN4Item({
        jp: "アユ: ブディさん、 今朝 も 渋滞 に 巻き込まれました か。 ブディ: はい、 昨日 の テスト で 遅く まで 起きて いて 今日 も 遅刻してしまいました。",
        ro: "アユ: ブディさん、 けさ も じゅうたい に まきこまれました か。 ブディ: はい、 きのう の テスト で おそく まで おきて いて きょう も ちこくしてしまいました。",
        id: "Ayu: Budi, pagi ini juga terjebak macet? | Budi: Ya, karena ujian kemarin saya bangun sampai larut dan hari ini juga terlambat masuk.",
        slots: [
          { target: "遅く", opts: ["遅い|おそい", "遅く|おそく", "遅くて|おそくて", "遅かった|おそかった"] },
          { target: "起きて", opts: ["起きる|おきる", "起きて|おきて", "起きた|おきた", "起きない|おきない"] },
          { target: "遅刻してしまいました", opts: ["遅刻してしまいました|ちこくしてしまいました", "遅刻しています|ちこくしています", "遅刻しておきます|ちこくしておきます", "遅刻してあります|ちこくしてあります"] }
        ],
        u: "今日 も 遅刻してしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini juga terlambat masuk."
      }),
      buildN4Item({
        jp: "シタ: 今日 は 珍しい です ね、 バス で 通勤 した ん です か。 ケンジ: ええ、 昨日 の 雨 で バイク が 壊れてしまいました から。",
        ro: "シタ: きょう は めずらしい です ね、 バス で つうきん した ん です か。 ケンジ: ええ、 きのう の あめ で バイク が こわれてしまいました から。",
        id: "Sita: Hari ini tidak biasa ya, kamu pergi ke kantor naik bus? | Kenji: Ya, karena hujan kemarin motornya rusak.",
        slots: [
          { target: "珍しい", opts: ["珍しい|めずらしい", "楽しい|たのしい", "美味しい|おいしい", "涼しい|すずしい"] },
          { target: "バイク", opts: ["バイク|バイク", "メガネ|メガネ", "レポート|レポート", "エサ|エサ"] },
          { target: "壊れてしまいました", opts: ["壊れてしまいました|こわれてしまいました", "壊れています|こわれています", "壊しておきます|こわしておきます", "壊れました|こわれました"] }
        ],
        u: "バイク が 壊れてしまいました から。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "motornya rusak."
      }),
      buildN4Item({
        jp: "ユミ: アユさん、 さっき から 目 が 赤い です が どう した の です か。 アユ: 昨日 まで 元気 だった ネコ の 赤ちゃん が 死んでしまいました。",
        ro: "ユミ: アユさん、 さっき から め が あかい です が どう した の です か。 アユ: きのう まで げんき だった ネコ の あかちゃん が しんでしまいました。",
        id: "Yumi: Ayu, sejak tadi matamu merah, ada apa? | Ayu: Bayi kucing yang kemarin masih sehat telah mati.",
        slots: [
          { target: "赤い", opts: ["赤い|あかい", "白い|しろい", "黒い|くろい", "青い|あおい"] },
          { target: "元気", opts: ["元気|げんき", "親切|しんせつ", "真面目|まじめ", "複雑|ふくざつ"] },
          { target: "死んでしまいました", opts: ["死んでしまいました|しんでしまいました", "死んでいます|しんでいます", "死んでおきます|しんでおきます", "死に始めます|しにはじめます"] }
        ],
        u: "ネコ の 赤ちゃん が 死んでしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bayi kucing yang kemarin masih sehat telah mati."
      }),
      buildN4Item({
        jp: "たけし: この 限定 の お菓子 は 明日 買って も 大丈夫 です か。 さくら: いえ、 今 買ってください。 すぐ なくなってしまいます よ。",
        ro: "たけし: この げんてい の おかし は あした かって も だいじょうぶ です か。 さくら: いえ、 いま かってください。 すぐ なくなってしまいます よ。",
        id: "Takeshi: Kue edisi terbatas ini boleh dibeli besok saja? | Sakura: Tidak, belilah sekarang. Nanti akan segera habis lho.",
        slots: [
          { target: "お菓子", opts: ["お菓子|おかし", "財布|さいふ", "メガネ|メガネ", "宿題|しゅくだい"] },
          { target: "買ってください", opts: ["買ってください|かってください", "買っています|かっています", "買いました|かいました", "買いましょう|かいましょう"] },
          { target: "なくなってしまいます", opts: ["なくなってしまいます|なくなってしまいます", "なくしています|なくしています", "なくなっています|なくなっています", "なくなってあります|なくなってあります"] }
        ],
        u: "すぐ なくなってしまいます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "nanti akan segera habis lho."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 池 の コイ に は 毎日 エサ を あげます か。 ケンジ: ええ、 今 すぐ コイ に エサ を あげてください。 死んでしまいます よ。",
        ro: "ブディ: ケンジさん、 いけ の コイ に は まいにち エサ を あげます か。 ケンジ: ええ、 いま すぐ コイ に エサ を あげてください。 しんでしまいます よ。",
        id: "Budi: Kenji, apakah kamu memberi umpan kepada ikan mas di kolam setiap hari? | Kenji: Ya, tolong kasih umpan ke ikan mas sekarang juga. Nanti mati lho.",
        slots: [
          { target: "コイ", opts: ["コイ|コイ", "ネコ|ネコ", "鳥|とり", "メガネ|メガネ"] },
          { target: "あげます", opts: ["あげます|あげます", "落とします|おとします", "なくします|なくします", "迷います|まよいます"] },
          { target: "死んでしまいます", opts: ["死んでしまいます|しんでしまいます", "死んでいます|しんでいます", "死に始めます|しにはじめます", "死んでおきます|しんでおきます"] }
        ],
        u: "エサ を あげてください。 死んでしまいます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong kasih umpan ke ikan mas sekarang juga. nanti mati lho."
      }),
      buildN4Item({
        jp: "リナ: シタさん、 さっき から 慌てて どう した ん です か。 シタ: メモ を 見なくて、 部長 と の 大切 な 約束 を 忘れてしまいました。",
        ro: "リナ: シタさん、 さっき から あわてて どう した ん です か。 シタ: メモ を みなくて、 ぶちょう と の たいせつ な やくそく を わすれてしまいました。",
        id: "Rina: Sita, sejak tadi tampak panik ada apa? | Sita: Karena tidak melihat memo, saya kelupaan janji penting dengan kepala bagian.",
        slots: [
          { target: "見なくて", opts: ["見る|みる", "見て|みて", "見なくて|みなくて", "見よう|みよう"] },
          { target: "大切 な", opts: ["大切な|たいせつな", "大切だ|たいせつだ", "大切に|たいせつに", "大切の|たいせつの"] },
          { target: "忘れてしまいました", opts: ["忘れてしまいました|わすれてしまいました", "忘れています|わすれています", "忘れておきます|わすれておきます", "忘れてあります|わすれてあります"] }
        ],
        u: "大切 な 約束 を 忘れてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kelupaan janji penting"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 駅 から ずいぶん 遠い ところ に います ね。 ブディ: すみません、 急いで 反対 方面 の 電車 に 乗ってしまいました。",
        ro: "ケンジ: ブディさん、 えき から ずいぶん とおい ところ に います ね。 ブディ: すみません、 いそいで はんたい ほうめん の でんしゃ に のってしまいました。",
        id: "Kenji: Budi, kamu berada di tempat yang cukup jauh dari stasiun ya. | Budi: Maaf, karena terburu-buru saya salah naik kereta arah sebaliknya.",
        slots: [
          { target: "遠い", opts: ["遠い|とおい", "近い|ちかい", "高い|たかい", "安い|やすい"] },
          { target: "急いで", opts: ["急ぐ|いそぐ", "急いで|いそいで", "急いだ|いそいだ", "急ごう|いそごう"] },
          { target: "乗ってしまいました", opts: ["乗ってしまいました|のってしまいました", "乗っています|のっています", "乗っておきます|のっておきます", "乗ってあります|のってあります"] }
        ],
        u: "反対 方面 の 電車 に 乗ってしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "salah naik kereta arah sebaliknya."
      }),
      buildN4Item({
        jp: "アユ: この 辺り は 細い 道 が 多くて 初めて の 人 は よく 迷います ね。 ユミ: ええ、 私 も カバン の 中 で よく 鍵 を なくします。",
        ro: "アユ: この あたり は ほそい みち が おおくて はじめて の ひと は よく まよいます ね。 ユミ: ええ、 わたし も カバン の なか で よく かぎ を なくします。",
        id: "Ayu: Sekitar sini banyak jalan sempit jadi orang yang baru pertama kali sering tersesat ya. | Yumi: Ya, saya juga sering menghilangkan kunci di dalam tas.",
        slots: [
          { target: "多くて", opts: ["多い|おおい", "多くて|おおくて", "多く|おおく", "多かった|おおかった"] },
          { target: "迷います", opts: ["迷います|まよいます", "仕上げます|しあげます", "あげます|あげます", "落とします|おとします"] },
          { target: "なくします", opts: ["なくします|なくします", "なくしました|なくしました", "なくしたい|なくしたい", "なくさない|なくさない"] }
        ],
        u: "初めて の 人 は よく 迷います ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "orang yang baru pertama kali sering tersesat ya."
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 今日 の 仕事 を 全て やってしまいました ね！ たけし: はい、 でも 最後 に パソコン が 壊れてしまいました。",
        ro: "さくら: たけしさん、 きょう の しごと を すべて やってしまいました ね！ たけし: はい、 でも さいご に パソコン が こわれてしまいました。",
        id: "Sakura: Takeshi sudah menyelesaikan semua pekerjaan hari ini ya! | Takeshi: Ya, tetapi di akhir komputer saya malah rusak.",
        slots: [
          { target: "全て", opts: ["全て|すべて", "少し|すこし", "ちょっと|ちょっと", "あまり|あまり"] },
          { target: "やってしまいました", opts: ["やってしまいました|やってしまいました", "やっています|やっています", "やっておきます|やっておきます", "やりだしました|やりだしました"] },
          { target: "壊れてしまいました", opts: ["壊れてしまいました|こわれてしまいました", "壊れています|こわれています", "壊しておきます|こわしておきます", "壊してあります|こわしてあります"] }
        ],
        u: "パソコン が 壊れてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "komputer saya malah rusak."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 今週 の レポート は いつ 出します か。 ケンジ: 夜 に なると 眠い ので 今日中に 全部 書いてしまいます。",
        ro: "ブディ: ケンジさん、 こんしゅう の レポート は いつ だします か。 ケンジ: よる に なると ねむい ので きょうじゅうに ぜんぶ かいてしまいます。",
        id: "Budi: Kenji, laporan minggu ini kapan dikumpulkan? | Kenji: Karena kalau malam mengantuk, saya akan menyelesaikan menulis semuanya dalam hari ini.",
        slots: [
          { target: "レポート", opts: ["レポート|レポート", "メガネ|メガネ", "財布|さいふ", "コイ|コイ"] },
          { target: "今日中に", opts: ["今日中に|きょうじゅうに", "昨晩|さくばん", "十年前|じゅうねんまえ", "来月|らいげつ"] },
          { target: "書いてしまいます", opts: ["書いてしまいます|かいてしまいます", "書いています|かいています", "書いておきます|かいておきます", "書いてあります|かいてあります"] }
        ],
        u: "今日中に 全部 書いてしまいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menyelesaikan menulis semuanya dalam hari ini."
      }),
      buildN4Item({
        jp: "ユミ: たけしさん の 卒業 論文 は もう 進みました か。 たけし: はい、 昨日 の うち に 全部 仕上げてしまいました。",
        ro: "ユミ: たけしさん の そつぎょう ろんぶん は もう すすみました か。 たけし: はい、 きのう の うち に ぜんぶ しあげてしまいました。",
        id: "Yumi: Skripsi kelulusan Takeshi apakah sudah ada kemajuan? | Takeshi: Ya, kemarin saya sudah merampungkan semuanya hingga tuntas.",
        slots: [
          { target: "論文", opts: ["論文|ろんぶん", "宿題|しゅくだい", "エサ|エサ", "財布|さいふ"] },
          { target: "全部", opts: ["全部|ぜんぶ", "少し|すこし", "ちょっと|ちょっと", "あまり|あまり"] },
          { target: "仕上げてしまいました", opts: ["仕上げてしまいました|しあげてしまいました", "仕上げています|しあげています", "仕上げ始めます|しあげはじめます", "仕上げてあります|しあげてあります"] }
        ],
        u: "全部 仕上げてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "merampungkan semuanya hingga tuntas."
      }),
      buildN4Item({
        jp: "さくら: アユさん、 さっき から カバン の 中 を 探して います ね。 アユ: 駅 へ 来る 途中 で 財布 を なくしてしまいました。",
        ro: "さくら: アユさん、 さっき から カバン の なか を さがして います ね。 アユ: えき へ くる とちゅう で さいふ を なくしてしまいました。",
        id: "Sakura: Ayu sejak tadi mencari-cari di dalam tas ya. | Ayu: Di tengah jalan datang ke stasiun saya kehilangan dompet.",
        slots: [
          { target: "探して", opts: ["探す|さがす", "探して|さがして", "探した|さがした", "探そう|さがそう"] },
          { target: "財布", opts: ["財布|さいふ", "メガネ|メガネ", "論文|ろんぶん", "コイ|コイ"] },
          { target: "なくしてしまいました", opts: ["なくしてしまいました|なくしてしまいました", "なくしています|なくしています", "なくします|なくします", "なくしておきます|なくしておきます"] }
        ],
        u: "財布 を なくしてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kehilangan dompet."
      }),
      buildN4Item({
        jp: "リナ: シタさん の 新しい メガネ が 見えません ね。 シタ: すみません、 さっき 階段 で メガネ を 落としてしまいました。",
        ro: "リナ: シタさん の あたらしい メガネ が みえません ね。 シタ: すみません、 さっき かいだん で メガネ を おとしてしまいました。",
        id: "Rina: Kacamata baru Sita tidak terlihat ya. | Sita: Maaf, tadi kacamata saya terjatuh di tangga.",
        slots: [
          { target: "見えません", opts: ["見えます|みえます", "見えません|みえません", "見ます|みます", "見ました|みました"] },
          { target: "階段", opts: ["階段|かいだん", "倉庫|そうこ", "台所|だいどころ", "冷蔵庫|れいぞうこ"] },
          { target: "落としてしまいました", opts: ["落としてしまいました|おとしてしまいました", "落としています|おとしています", "落としました|おとしました", "落とします|おとします"] }
        ],
        u: "メガネ を 落としてしまいました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kacamata saya terjatuh"
      }),
      buildN4Item({
        jp: "ケンジ: あの 人気 の ケーキ は 夕方 に 買って も 残っています か。 ブディ: 今 すぐ 買ってください。 すぐ なくなってしまいます よ。",
        ro: "ケンジ: あの にんき の ケーキ は ゆうがた に かって も のこっています か。 ブディ: いま すぐ かってください。 すぐ なくなってしまいます よ。",
        id: "Kenji: Kue populer itu kalau dibeli sore apakah masih tersisa? | Budi: Belilah sekarang juga. Nanti akan segera habis lho.",
        slots: [
          { target: "残っています", opts: ["残っています|のこっています", "残りました|のこりました", "残ります|のこります", "残します|のこします"] },
          { target: "買ってください", opts: ["買ってください|かってください", "買っています|かっています", "買いました|かいました", "買ってきます|かってきます"] },
          { target: "なくなってしまいます", opts: ["なくなってしまいます|なくなってしまいます", "なくなっています|なくなっています", "なくしてしまいます|なくしてしまいます", "なくなりました|なくなりました"] }
        ],
        u: "すぐ なくなってしまいます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "nanti akan segera habis lho."
      })
    ],

    tips: [
      {
        title: "1. Fungsi 1: Menyelesaikan Aksi Secara Keseluruhan (〜てしまいます)",
        content: "Menunjukkan suatu perbuatan selesai tuntas secara keseluruhan. Sering memakai penanda batas waktu/jumlah (〜までに, すぐに, 全部, 全て, 今日中に):\n\n• 昼までに宿題をしてしまいます (Menyelesaikan PR paling lambat siang).\n• 今日中にレポートを書いてしまいます / すぐに食べてしまいます.\n• Lampau → 昨晩、全部読んでしまいました / 先週論文を仕上げてしまいました / 仕事を全てやってしまいました."
      },
      {
        title: "2. Fungsi 2: Perasaan Negatif / Penyesalan (〜てしまいました)",
        content: "Menyatakan penyesalan, kekecewaan, atau keterlanjuran atas kejadian yang tidak diinginkan atau tidak disengaja (sering bentuk lampau):\n\n• 道に迷ってしまいました (Tersesat di jalan)\n• 財布をなくしてしまいました (Kehilangan dompet)\n• メガネを落としてしまいました / 今日も遅刻してしまいました\n• バイクが壊れてしまいました / ネコの赤ちゃんが死んでしまいました\n• ケンさんのことを好きになってしまいました (Terlanjur jatuh cinta)."
      },
      {
        title: "3. Bentuk Non-Lampau '〜てしまいますよ' sebagai Peringatan",
        content: "Bentuk non-lampau 〜てしまいます bisa dipakai untuk memperingatkan hal buruk yang akan terjadi jika tidak segera bertindak:\n\n• 今、買ってください。なくなってしまいますよ！ (Nanti akan habis lho!)\n• コイにエサをあげてください。死んでしまいますよ！ (Kalau tidak, nanti mati lho!)"
      }
    ]
  },

  day26: {
    hafalan: [
      { k: "始まるところです", r: "はじまるところです", a: "baru mau dimulai (titik awal)" },
      { k: "帰るところです", r: "かえるところです", a: "baru saja mau pulang" },
      { k: "出発します", r: "しゅっぱつします", a: "berangkat" },
      { k: "しているところです", r: "しているところです", a: "sedang melakukan ... (titik waktu)" },
      { k: "帰ったところです", r: "かえったところです", a: "baru saja pulang" },
      { k: "終えます", r: "おえます", a: "menyelesaikan / mengakhiri" },
      { k: "着いたところです", r: "ついたところです", a: "baru saja tiba" },
      { k: "ちょうど", r: "ちょうど", a: "pas / kebetulan / tepat" },
      { k: "これから", r: "これから", a: "mulai saat ini / sebentar lagi" },
      { k: "誕生パーティー", r: "たんじょうパーティー", a: "pesta ulang tahun" },
      { k: "始まります", r: "はじまります", a: "dimulai (KK intransitif)" },
      { k: "見ているところです", r: "みているところです", a: "sedang menonton / melihat (titik waktu)" },
      { k: "食べるところです", r: "たべるところです", a: "baru mau makan (titik waktu)" },
      { k: "食べているところです", r: "たべているところです", a: "sedang makan (titik waktu)" },
      { k: "食べたところです", r: "たべたところです", a: "baru saja selesai makan" },
      { k: "たった今", r: "たったいま", a: "baru saja (tepat saat ini)" },
      { k: "今さっき", r: "いまさっき", a: "baru saja tadi" },
      { k: "食事", r: "しょくじ", a: "makan / santapan" },
      { k: "空港", r: "くうこう", a: "bandara" },
      { k: "料理", r: "りょうり", a: "masakan / memasak" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ブディさん、 誕生パーティー は 何時 に 始まります か。 ブディ: もう みんな 揃った ので、 今 から 始まる ところです よ。",
        ro: "ユミ: ブディさん、 たんじょうパーティー は なんじ に はじまります か。 ブディ: もう みんな そろった ので、 いま から はじまる ところです よ。",
        id: "Yumi: Budi, pesta ulang tahunnya mulai jam berapa? | Budi: Karena semuanya sudah berkumpul, sekarang baru mau dimulai lho.",
        slots: [
          { target: "誕生パーティー", opts: ["誕生パーティー|たんじょうパーティー", "空港|くうこう", "食事|しょくじ", "料理|りょうり"] },
          { target: "始まります", opts: ["始まります|はじまります", "終わります|おわります", "帰ります|かえります", "着きます|つきます"] },
          { target: "始まる", opts: ["始まる|はじまる", "始まっている|はじまっている", "始まった|はじまった", "始まろう|はじまろう"] }
        ],
        u: "今 から 始まる ところです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang baru mau dimulai lho."
      }),
      buildN4Item({
        jp: "ケンジ: アユさん、 今 まだ 会社 の デスク に います か。 アユ: いえ、 仕事 が 終わった ので ちょうど 家 に 帰る ところです。",
        ro: "ケンジ: アユさん、 いま まだ かいしゃ の デスク に います か。 アユ: いえ、 しごと が おわった ので ちょうど いえ に かえる ところです。",
        id: "Kenji: Ayu, apakah sekarang kamu masih di meja kantor? | Ayu: Tidak, karena pekerjaan sudah selesai saya baru saja mau pulang ke rumah.",
        slots: [
          { target: "終わった", opts: ["終わる|おわる", "終わって|おわって", "終わった|おわった", "終わらない|おわらない"] },
          { target: "ちょうど", opts: ["ちょうど|ちょうど", "たった今|たったいま", "今さっき|いまさっき", "さっき|さっき"] },
          { target: "帰る", opts: ["帰る|かえる", "帰っている|かえっている", "帰った|かえった", "帰ろう|かえろう"] }
        ],
        u: "ちょうど 家 に 帰る ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja mau pulang ke rumah."
      }),
      buildN4Item({
        jp: "たけし: さくらさん たち は いつ バリ へ 出発します か。 さくら: 今 荷物 を 持って これから 出発する ところです。",
        ro: "たけし: さくらさん たち は いつ バリ へ しゅっぱつします か。 さくら: いま にもつ を もって これから しゅっぱつする ところです。",
        id: "Takeshi: Sakura dan teman-teman kapan berangkat ke Bali? | Sakura: Sekarang sambil membawa barang bawaan, baru mau berangkat saat ini.",
        slots: [
          { target: "出発します", opts: ["出発します|しゅっぱつします", "到着します|とうちゃくします", "運転します|うんてんします", "掃除します|そうじします"] },
          { target: "これから", opts: ["これから|これから", "たった今|たったいま", "今さっき|いまさっき", "昨日|きのう"] },
          { target: "出発する", opts: ["出発する|しゅっぱつする", "出発している|しゅっぱつしている", "出発した|しゅっぱつした", "出発しよう|しゅっぱつしよう"] }
        ],
        u: "これから 出発する ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru mau berangkat saat ini."
      }),
      buildN4Item({
        jp: "リナ: もしもし シタさん、 今 電話 で 話せます か。 シタ: ああ、 ごめん、 今 台所 で 料理 を している ところです。",
        ro: "リナ: もしもし シタさん、 いま でんわ で はなせます か。 シタ: ああ、 ごめん、 いま だいどころ で りょうり を している ところです。",
        id: "Rina: Halo Sita, apakah sekarang bisa bicara di telepon? | Sita: Aduh, maaf, sekarang saya sedang memasak di dapur.",
        slots: [
          { target: "話せます", opts: ["話す|はなす", "話せます|はなせます", "話して|はなして", "話した|はなした"] },
          { target: "料理", opts: ["料理|りょうり", "食事|しょくじ", "空港|くうこう", "誕生パーティー|たんじょうパーティー"] },
          { target: "している", opts: ["する|する", "している|している", "した|した", "しよう|しよう"] }
        ],
        u: "今 台所 で 料理 を している ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya sedang memasak di dapur."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は 今 部屋 で 何 を しています か。 ケンジ: 今 ちょうど ニュース の テレビ を 見ている ところです。",
        ro: "ブディ: ケンジさん は いま へや で なに を しています か。 ケンジ: いま ちょうど ニュース の テレビ を みている ところです。",
        id: "Budi: Kenji sekarang sedang melakukan apa di kamar? | Kenji: Sekarang saya kebetulan sedang menonton TV berita.",
        slots: [
          { target: "部屋", opts: ["部屋|へや", "空港|くうこう", "台所|だいどころ", "学校|がっこう"] },
          { target: "ちょうど", opts: ["ちょうど|ちょうど", "たった今|たったいま", "これから|これから", "今さっき|いまさっき"] },
          { target: "見ている", opts: ["見る|みる", "見ている|みている", "見た|みた", "見よう|みよう"] }
        ],
        u: "テレビ を 見ている ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang menonton tv"
      }),
      buildN4Item({
        jp: "アユ: たけしさん、 今 駅 に 向かっている 途中 です か。 たけし: はい、 今 車 を 運転している ところです から あと で かけ直します。",
        ro: "アユ: たけしさん、 いま えき に むかっている とちゅう です か。 たけし: はい、 いま くるま を うんてんしている ところです から あと で かけなおします。",
        id: "Ayu: Takeshi, apakah sekarang sedang di perjalanan menuju stasiun? | Takeshi: Ya, karena sekarang saya sedang mengendarai mobil, nanti saya telepon balik.",
        slots: [
          { target: "向かっている", opts: ["向かう|むかう", "向かっている|むかっている", "向かった|むかった", "向かおう|むかおう"] },
          { target: "運転している", opts: ["運転する|うんてんする", "運転している|うんてんしている", "運転した|うんてんした", "運転しない|うんてんしない"] },
          { target: "ところです", opts: ["ところです|ところです", "つもりです|つもりです", "はずです|はずです", "らしいです|らしいです"] }
        ],
        u: "今 車 を 運転している ところです",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya sedang mengendarai mobil"
      }),
      buildN4Item({
        jp: "さくら: もしもし、 部長 は 今 お席 に いらっしゃいます か。 ブディ: 申し訳 ありません、 今 ちょうど 会議 を している ところです。",
        ro: "さくら: もしもし、 ぶちょう は いま おせき に いらっしゃいます か。 ブディ: もうしわけ ありません、 いま ちょうど かいぎ を している ところです。",
        id: "Sakura: Halo, apakah kepala bagian sekarang ada di tempat duduk beliau? | Budi: Mohon maaf, sekarang beliau kebetulan sedang rapat.",
        slots: [
          { target: "ちょうど", opts: ["ちょうど|ちょうど", "たった今|たったいま", "今さっき|いまさっき", "さっき|さっき"] },
          { target: "している", opts: ["する|する", "している|している", "した|した", "しよう|しよう"] },
          { target: "ところです", opts: ["ところです|ところです", "はずです|はずです", "ようです|ようです", "みたいです|みたいです"] }
        ],
        u: "今 ちょうど 会議 を している ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang beliau kebetulan sedang rapat."
      }),
      buildN4Item({
        jp: "ユミ: すみません、 ケンさん は まだ オフィス に います か。 リナ: ああ、 ケンさん なら さっき 家 に 帰った ところです よ。",
        ro: "ユミ: すみません、 ケンさん は まだ オフィス に います か。 リナ: ああ、 ケンさん なら さっき いえ に かえった ところです よ。",
        id: "Yumi: Permisi, apakah Ken masih ada di kantor? | Rina: Oh, kalau Ken baru saja pulang ke rumah tadi lho.",
        slots: [
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "これから|これから", "今から|いまから"] },
          { target: "さっき", opts: ["さっき|さっき", "これから|これから", "今から|いまから", "明日|あした"] },
          { target: "帰った", opts: ["帰る|かえる", "帰っている|かえっている", "帰った|かえった", "帰ろう|かえろう"] }
        ],
        u: "さっき 家 に 帰った ところです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja pulang ke rumah tadi lho."
      }),
      buildN4Item({
        jp: "ケンジ: もうすぐ 昼休み を 終えます が、 ブディさん は 昼ご飯 を 食べました か。 ブディ: はい、 ちょうど 食事 を 終えた ところです。",
        ro: "ケンジ: もうすぐ ひるやすみ を おえます が、 ブディさん は ひるごはん を たべました か。 ブディ: はい、 ちょうど しょくじ を おえた ところです。",
        id: "Kenji: Sebentar lagi jam istirahat siang berakhir, apakah Budi sudah makan siang? | Budi: Ya, saya baru saja selesai makan.",
        slots: [
          { target: "終えます", opts: ["終えます|おえます", "始まります|はじまります", "出発します|しゅっぱつします", "着きます|つきます"] },
          { target: "食事", opts: ["食事|しょくじ", "空港|くうこう", "誕生パーティー|たんじょうパーティー", "料理|りょうり"] },
          { target: "終えた", opts: ["終える|おえる", "終えている|おえている", "終えた|おえた", "終えよう|おえよう"] }
        ],
        u: "ちょうど 食事 を 終えた ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja selesai makan."
      }),
      buildN4Item({
        jp: "シタ: もしもし アユさん、 もう ジャカルタ に 到着 しました か。 アユ: はい、 たった今 スカルノ・ハッタ空港 に 着いた ところです。",
        ro: "シタ: もしもし アユさん、 もう ジャカルタ に とうちゃく しました か。 アユ: はい、 たったいま スカルノ・ハッタくうこう に ついた ところです。",
        id: "Sita: Halo Ayu, apakah sudah tiba di Jakarta? | Ayu: Ya, baru saja tiba di Bandara Soekarno-Hatta.",
        slots: [
          { target: "到着", opts: ["到着|とうちゃく", "出発|しゅっぱつ", "食事|しょくじ", "料理|りょうり"] },
          { target: "たった今", opts: ["たった今|たったいま", "これから|これから", "今から|いまから", "毎日|まいにち"] },
          { target: "着いた", opts: ["着く|つく", "着いている|ついている", "着いた|ついた", "着こう|つこう"] }
        ],
        u: "たった今 スカルノ・ハッタ空港 に 着いた ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja tiba di bandara soekarno-hatta."
      }),
      buildN4Item({
        jp: "たけし: もしもし さくらさん、 今 すぐ 出かけられます か。 さくら: 今さっき お風呂 から 出た ところです から、 十分 待って ね。",
        ro: "たけし: もしもし さくらさん、 いま すぐ でかけられます か。 さくら: いまさっき おふろ から でた ところです から、 じゅっぷん まって ね。",
        id: "Takeshi: Halo Sakura, apakah sekarang bisa langsung berangkat keluar? | Sakura: Karena baru saja tadi saya selesai keluar dari kamar mandi, tunggu sepuluh menit ya.",
        slots: [
          { target: "今さっき", opts: ["今さっき|いまさっき", "これから|これから", "今から|いまから", "いつも|いつも"] },
          { target: "出た", opts: ["出る|でる", "出ている|でている", "出た|でた", "出よう|でよう"] },
          { target: "ところです", opts: ["ところです|ところです", "つもりです|つもりです", "そうです|そうです", "らしいです|らしいです"] }
        ],
        u: "今さっき お風呂 から 出た ところです",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja tadi saya selesai keluar dari kamar mandi"
      }),
      buildN4Item({
        jp: "ユミ: ケンジさん、 今週 の レポート は もう 提出 しました か。 ケンジ: はい、 たった今 メール で 送った ところです よ。",
        ro: "ユミ: ケンジさん、 こんしゅう の レポート は もう ていしゅつ しました か。 ケンジ: はい、 たったいま メール で おくった ところです よ。",
        id: "Yumi: Kenji, apakah laporan minggu ini sudah diserahkan? | Kenji: Ya, baru saja saya kirim lewat email lho.",
        slots: [
          { target: "提出", opts: ["提出|ていしゅつ", "出発|しゅっぱつ", "食事|しょくじ", "料理|りょうり"] },
          { target: "たった今", opts: ["たった今|たったいま", "これから|これから", "今から|いまから", "毎朝|まいあさ"] },
          { target: "送った", opts: ["送る|おくる", "送っている|おくっている", "送った|おくった", "送ろう|おくろう"] }
        ],
        u: "たった今 メール で 送った ところです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja saya kirim lewat email lho."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 お店 に 入って 今 何 を して います か。 ケンジ: 注文 が 来た ので これから バッソ を 食べる ところです。",
        ro: "ブディ: ケンジさん、 おみせ に はいって いま なに を して います か。 ケンジ: ちゅうもん が きた ので これから バッソ を たべる ところです。",
        id: "Budi: Kenji, setelah masuk ke kedai sekarang kamu sedang melakukan apa? | Kenji: Karena pesanannya sudah datang, mulai saat ini saya baru mau makan bakso.",
        slots: [
          { target: "入って", opts: ["入る|はいる", "入って|はいって", "入った|はいった", "入ろう|はいろう"] },
          { target: "これから", opts: ["これから|これから", "たった今|たったいま", "今さっき|いまさっき", "さっき|さっき"] },
          { target: "食べる", opts: ["食べる|たべる", "食べている|たべている", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "これから バッソ を 食べる ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai saat ini saya baru mau makan bakso."
      }),
      buildN4Item({
        jp: "アユ: さくらさん、 もう お昼 の バッソ を 食べ終わりました か。 さくら: いえ、 まだ 熱くて 今 バッソ を 食べている ところです。",
        ro: "アユ: さくらさん、 もう おひる の バッソ を たべおわりました か。 さくら: いえ、 まだ あつくて いま バッソ を たべている ところです。",
        id: "Ayu: Sakura, apakah kamu sudah selesai makan bakso makan siangnya? | Sakura: Belum, karena masih panas sekarang saya sedang makan bakso.",
        slots: [
          { target: "食べ終わりました", opts: ["食べ終わりました|たべおわりました", "食べ始めました|たべはじめました", "食べすぎました|たべすぎました", "食べてしまいました|たべてしまいました"] },
          { target: "熱くて", opts: ["熱い|あつい", "熱くて|あつくて", "熱く|あつく", "熱かった|あつかった"] },
          { target: "食べている", opts: ["食べる|たべる", "食べている|たべている", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "今 バッソ を 食べている ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya sedang makan bakso."
      }),
      buildN4Item({
        jp: "リナ: たけしさん、 一緒 に 屋台 で バッソ を 食べませんか。 たけし: ああ、 ごめん！ 今さっき バッソ を 食べた ところです。",
        ro: "リナ: たけしさん、 いっしょ に やたい で バッソ を たべませんか。 たけし: ああ、 ごめん！ いまさっき バッソ を たべた ところです。",
        id: "Rina: Takeshi, mau makan bakso bersama di warung tenda? | Takeshi: Aduh, maaf! Baru saja tadi saya selesai makan bakso.",
        slots: [
          { target: "食べませんか", opts: ["食べます|たべます", "食べませんか|たべませんか", "食べましょう|たべましょう", "食べました|たべました"] },
          { target: "今さっき", opts: ["今さっき|いまさっき", "これから|これから", "今から|いまから", "毎日|まいにち"] },
          { target: "食べた", opts: ["食べる|たべる", "食べている|たべている", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "今さっき バッソ を 食べた ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja tadi saya selesai makan bakso."
      }),
      buildN4Item({
        jp: "シタ: 「バッソ を 食べる ところです」 と 「バッソ を 食べます」 は 違います か。 ブディ: 「ところです」 は 今 の 時点 の 状況 を 説明 します。",
        ro: "シタ: 「バッソ を たべる ところです」 と 「バッソ を たべます」 は ちがいます か。 ブディ: 「ところです」 は いま の じてん の じょうきょう を せつめい します。",
        id: "Sita: Apakah 'bakso o taberu tokoro desu' dan 'bakso o tabemasu' berbeda? | Budi: 'Tokoro desu' menjelaskan situasi pada titik waktu saat ini.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "同じ|おなじ", "簡単|かんたん", "重要|じゅうよう"] },
          { target: "状況", opts: ["状況|じょうきょう", "空港|くうこう", "食事|しょくじ", "料理|りょうり"] },
          { target: "説明", opts: ["説明|せつめい", "出発|しゅっぱつ", "質問|しつもん", "相談|そうだん"] }
        ],
        u: "今 の 時点 の 状況 を 説明",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "situasi pada titik waktu saat ini"
      }),
      buildN4Item({
        jp: "ケンジ: 電話 で 「今 何 を しています か」 と 聞かれたら どう 答えます か。 ユミ: 「料理 を している ところです」 と 詳しく 伝えます。",
        ro: "ケンジ: でんわ で 「いま なに を しています か」 と きかれたら どう こたえます か。 ユミ: 「りょうり を している ところです」 と くわしく つたえます。",
        id: "Kenji: Di telepon kalau ditanya 'sekarang sedang apa', bagaimana menjawabnya? | Yumi: Saya menyampaikan secara rinci bahwa 'sekarang sedang memasak'.",
        slots: [
          { target: "聞かれたら", opts: ["聞く|きく", "聞いて|きいて", "聞いた|きいた", "聞かれたら|きかれたら"] },
          { target: "している", opts: ["する|する", "している|している", "した|した", "しよう|しよう"] },
          { target: "伝えます", opts: ["伝えます|つたえます", "終えます|おえます", "始めます|はじめます", "戻します|もどします"] }
        ],
        u: "詳しく 伝えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menyampaikan secara rinci"
      }),
      buildN4Item({
        jp: "アユ: 日本 から 来る お客さん は もう 飛行機 を 降りました か。 さくら: はい、 今さっき 空港 に 着いて 荷物 を 受け取った ところです。",
        ro: "アユ: にほん から くる おきゃくさん は もう ひこうき を おりました か。 さくら: はい、 いまさっき くうこう に ついて にもつ を うけとった ところです。",
        id: "Ayu: Tamu yang datang dari Jepang apakah sudah turun dari pesawat? | Sakura: Ya, baru saja tadi beliau tiba di bandara dan selesai mengambil barang bawaan.",
        slots: [
          { target: "空港", opts: ["空港|くうこう", "誕生パーティー|たんじょうパーティー", "食事|しょくじ", "料理|りょうり"] },
          { target: "着いて", opts: ["着く|つく", "着いて|ついて", "着いた|ついた", "着こう|つこう"] },
          { target: "受け取った", opts: ["受け取る|うけとる", "受け取っている|うけとっている", "受け取った|うけとった", "受け取ろう|うけとろう"] }
        ],
        u: "荷物 を 受け取った ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "selesai mengambil barang bawaan."
      }),
      buildN4Item({
        jp: "たけし: もしもし ブディさん、 今 車 を 運転している ところです か。 ブディ: いえ、 たった今 会社 の 駐車場 に 着いた ところです。",
        ro: "たけし: もしもし ブディさん、 いま くるま を うんてんしている ところです か。 ブディ: いえ、 たったいま かいしゃ の ちゅうしゃじょう に ついた ところです。",
        id: "Takeshi: Halo Budi, apakah sekarang kamu sedang mengendarai mobil? | Budi: Tidak, baru saja saya tiba di tempat parkir kantor.",
        slots: [
          { target: "運転している", opts: ["運転する|うんてんする", "運転している|うんてんしている", "運転した|うんてんした", "運転しよう|うんてんしよう"] },
          { target: "たった今", opts: ["たった今|たったいま", "これから|これから", "今から|いまから", "毎日|まいにち"] },
          { target: "着いた", opts: ["着く|つく", "着いている|ついている", "着いた|ついた", "着こう|つこう"] }
        ],
        u: "たった今 会社 の 駐車場 に 着いた ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja saya tiba di tempat parkir kantor."
      }),
      buildN4Item({
        jp: "リナ: ケーキ も テーブル に 並んで、 いよいよ 誕生パーティー が 始まる ところです ね。 ケンジ: ええ、 楽しく お祝い しましょう！",
        ro: "リナ: ケーキ も テーブル に ならんで、 いよいよ たんじょうパーティー が はじまる ところです ね。 ケンジ: ええ、 たのしく おいわい しましょう！",
        id: "Rina: Kue juga sudah tertata di meja, akhirnya pesta ulang tahun baru mau dimulai ya. | Kenji: Ya, mari kita rayakan dengan gembira!",
        slots: [
          { target: "並んで", opts: ["並ぶ|ならぶ", "並んで|ならんで", "並んだ|ならんだ", "並ぼう|ならぼう"] },
          { target: "誕生パーティー", opts: ["誕生パーティー|たんじょうパーティー", "空港|くうこう", "食事|しょくじ", "料理|りょうり"] },
          { target: "始まる", opts: ["始まる|はじまる", "始まっている|はじまっている", "始まった|はじまった", "始まろう|はじまろう"] }
        ],
        u: "誕生パーティー が 始まる ところです ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pesta ulang tahun baru mau dimulai ya."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん たち は もう 空港 へ 向かいました か。 ケンジ: いえ、 これから スーツケース を 持って 出発する ところです。",
        ro: "ブディ: ケンジさん たち は もう くうこう へ むかいました か。 ケンジ: いえ、 これから スーツケース を もって しゅっぱつする ところです。",
        id: "Budi: Apakah Kenji dan kawan-kawan sudah menuju ke bandara? | Kenji: Belum, mulai saat ini kami baru mau berangkat membawa koper.",
        slots: [
          { target: "空港", opts: ["空港|くうこう", "食事|しょくじ", "料理|りょうり", "誕生パーティー|たんじょうパーティー"] },
          { target: "これから", opts: ["これから|これから", "たった今|たったいま", "今さっき|いまさっき", "さっき|さっき"] },
          { target: "出発する", opts: ["出発する|しゅっぱつする", "出発している|しゅっぱつしている", "出発した|しゅっぱつした", "出発しよう|しゅっぱつしよう"] }
        ],
        u: "これから スーツケース を 持って 出発する ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai saat ini kami baru mau berangkat membawa koper."
      }),
      buildN4Item({
        jp: "ユミ: もしもし アユさん、 今 夜ご飯 の 料理 を している ところです か。 アユ: いいえ、 今 は 部屋 で テレビ を 見ている ところです。",
        ro: "ユミ: もしもし アユさん、 いま よるごはん の りょうり を している ところです か。 アユ: いいえ、 いま は へや で テレビ を みている ところです。",
        id: "Yumi: Halo Ayu, apakah sekarang kamu sedang memasak makan malam? | Ayu: Tidak, sekarang saya sedang menonton TV di kamar.",
        slots: [
          { target: "料理", opts: ["料理|りょうり", "食事|しょくじ", "空港|くうこう", "誕生パーティー|たんじょうパーティー"] },
          { target: "している", opts: ["する|する", "している|している", "した|した", "しよう|しよう"] },
          { target: "見ている", opts: ["見る|みる", "見ている|みている", "見た|みた", "見よう|みよう"] }
        ],
        u: "テレビ を 見ている ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang menonton tv di kamar."
      }),
      buildN4Item({
        jp: "さくら: たけしさん は もう 事務所 に 戻って 来ました か。 たけし: はい、 たった今 駅 から 事務所 に 帰った ところです。",
        ro: "さくら: たけしさん は もう じむしょ に もどって きました か。 たけし: はい、 たったいま えき から じむしょ に かえった ところです。",
        id: "Sakura: Apakah Takeshi sudah kembali ke kantor? | Takeshi: Ya, baru saja saya pulang kembali ke kantor dari stasiun.",
        slots: [
          { target: "たった今", opts: ["たった今|たったいま", "これから|これから", "今から|いまから", "いつも|いつも"] },
          { target: "帰った", opts: ["帰る|かえる", "帰っている|かえっている", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "ところです", opts: ["ところです|ところです", "つもりです|つもりです", "はずです|はずです", "みたいです|みたいです"] }
        ],
        u: "たった今 駅 から 事務所 に 帰った ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja saya pulang kembali ke kantor dari stasiun."
      }),
      buildN4Item({
        jp: "シタ: お客さん が 乗った 飛行機 は もう 到着 しました か。 リナ: はい、 今さっき スカルノ・ハッタ空港 に 着いた ところです。",
        ro: "シタ: おきゃくさん が のった ひこうき は もう とうちゃく しました か。 リナ: はい、 いまさっき スカルノ・ハッタくうこう に ついた ところです。",
        id: "Sita: Pesawat yang dinaiki tamu apakah sudah tiba? | Rina: Ya, baru saja tadi pesawatnya tiba di Bandara Soekarno-Hatta.",
        slots: [
          { target: "乗った", opts: ["乗る|のる", "乗っている|のっている", "乗った|のった", "乗ろう|のろう"] },
          { target: "今さっき", opts: ["今さっき|いまさっき", "これから|これから", "今から|いまから", "明日|あした"] },
          { target: "着いた", opts: ["着く|つく", "着いている|ついている", "着いた|ついた", "着こう|つこう"] }
        ],
        u: "今さっき スカルノ・ハッタ空港 に 着いた ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja tadi pesawatnya tiba di bandara soekarno-hatta."
      }),
      buildN4Item({
        jp: "ケンジ: 今 ちょうど 食事 を 終えた ところです か。 ブディ: はい、 これ から 熱い コーヒー を 飲んで、 すぐ 宿題 を 始めます。",
        ro: "ケンジ: いま ちょうど しょくじ を おえた ところです か。 ブディ: はい、 これ から あつい コーヒー を のんで、 すぐ しゅくだい を はじめます。",
        id: "Kenji: Apakah sekarang kebetulan kamu baru saja selesai makan? | Budi: Ya, mulai sekarang saya minum kopi panas lalu segera mulai PR.",
        slots: [
          { target: "ちょうど", opts: ["ちょうど|ちょうど", "いつも|いつも", "毎朝|まいあさ", "十年前|じゅうねんまえ"] },
          { target: "食事", opts: ["食事|しょくじ", "空港|くうこう", "料理|りょうり", "誕生パーティー|たんじょうパーティー"] },
          { target: "終えた", opts: ["終える|おえる", "終えている|おえている", "終えた|おえた", "終えよう|おえよう"] }
        ],
        u: "ちょうど 食事 を 終えた ところです か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kebetulan kamu baru saja selesai makan?"
      })
    ],

    tips: [
      {
        title: "1. Tiga Titik Waktu dengan 'KK + ところです' (N4-039)",
        content: "Menjelaskan posisi aksi pelaku/kejadian tepat pada titik waktu saat itu:\n\n1) Baru mau mulai → KK(Bentuk Kamus) + ところです:\n   今から誕生パーティーが始まるところです / ちょうど家に帰るところです / これから出発するところです.\n2) Sedang berlangsung → KK(Bentuk Te + いる) + ところです:\n   今、料理をしているところです / テレビを見ているところです / 車を運転しているところです.\n3) Baru saja selesai → KK(Bentuk Biasa Lampau ~た) + ところです:\n   ケンさんはさっき帰ったところです / ちょうど食事を終えたところです / たった今空港に着いたところです。"
      },
      {
        title: "2. Kata Keterangan Waktu Pasangan 'ところです'",
        content: "Perhatikan petunjuk keterangan waktunya:\n\n• Kamus + ところです ('baru mau') → 今から (mulai sekarang), これから (mulai saat ini), ちょうど (pas).\n• Te iru + ところです ('sedang') → 今 (sekarang), ちょうど (kebetulan/pas).\n• Lampau ~た + ところです ('baru saja selesai') → さっき (tadi), 今さっき (baru saja tadi), たった今 (baru saja tepat saat ini), ちょうど."
      },
      {
        title: "3. Perbedaan 'KK + ところ' vs 'KK + ます / ています / ました'",
        content: "• KK + ところです fokus menjelaskan SITUASI pelaku/kejadian PADA TITIK WAKTU (sering menjawab pertanyaan di telepon seperti 'Sekarang sedang apa?'):\n  バッソを食べるところです / 食べているところです / 食べたところです.\n• KK + ます / ています / ました hanya menyatakan aksi atau fakta perbuatan biasa tanpa penekanan titik waktu."
      }
    ]
  },

  day27: {
    hafalan: [
      { k: "ばかりです", r: "ばかりです", a: "baru saja ... (perasaan subjektif belum lama)" },
      { k: "来たばかりです", r: "きたばかりです", a: "baru saja datang" },
      { k: "卒業したばかりです", r: "そつぎょうしたばかりです", a: "baru saja tamat / lulus" },
      { k: "食べたばかりです", r: "たべたばかりです", a: "baru saja selesai makan" },
      { k: "教えたばかりです", r: "おしえたばかりです", a: "baru saja mengajar / memberitahu" },
      { k: "始まったばかりです", r: "はじまったばかりです", a: "baru saja dimulai" },
      { k: "買ったばかりです", r: "かったばかりです", a: "baru saja beli" },
      { k: "始めたばかりです", r: "はじめたばかりです", a: "baru saja mulai (transitif)" },
      { k: "起きたばかりです", r: "おきたばかりです", a: "baru saja bangun tidur" },
      { k: "卒業します", r: "そつぎょうします", a: "lulus / tamat (sekolah/universitas)" },
      { k: "プロジェクト", r: "プロジェクト", a: "proyek" },
      { k: "教えます", r: "おしえます", a: "mengajar / memberitahu" },
      { k: "今年", r: "ことし", a: "tahun ini" },
      { k: "三年前", r: "さんねんまえ", a: "tiga tahun yang lalu" },
      { k: "インドネシア", r: "インドネシア", a: "Indonesia" },
      { k: "日本", r: "にほん", a: "Jepang" },
      { k: "先週", r: "せんしゅう", a: "minggu lalu" },
      { k: "先月", r: "せんげつ", a: "bulan lalu" },
      { k: "入社します", r: "にゅうしゃします", a: "masuk bergabung ke perusahaan" },
      { k: "慣れます", r: "なれます", a: "terbiasa / beradaptasi" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ブディさん の お友達 は もう インドネシア の 生活 に 慣れて います か。 ブディ: いえ、 先週 インドネシア に 来た ばかり です から。",
        ro: "ユミ: ブディさん の おともだち は もう インドネシア の せいかつ に なれて います か。 ブディ: いえ、 せんしゅう インドネシア に きた ばかり です から。",
        id: "Yumi: Teman Budi apakah sudah terbiasa dengan kehidupan Indonesia? | Budi: Tidak, karena dia baru saja datang ke Indonesia minggu lalu.",
        slots: [
          { target: "先週", opts: ["先週|せんしゅう", "三年前|さんねんまえ", "今年|ことし", "毎月|まいつき"] },
          { target: "来た", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "はずです|はずです"] }
        ],
        u: "インドネシア に 来た ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja datang ke indonesia"
      }),
      buildN4Item({
        jp: "ケンジ: アユさん、 弟さん は もうすぐ 大学 を 卒業します か。 アユ: いいえ、 先月 大学 を 卒業した ばかり です よ。",
        ro: "ケンジ: アユさん、 おとうとさん は もうすぐ だいがく を そつぎょうします か。 アユ: いいえ、 せんげつ だいがく を そつぎょうした ばかり です よ。",
        id: "Kenji: Ayu, apakah adik laki-lakimu sebentar lagi lulus universitas? | Ayu: Tidak, dia baru saja tamat universitas bulan lalu lho.",
        slots: [
          { target: "卒業します", opts: ["卒業します|そつぎょうします", "入社します|にゅうしゃします", "出発します|しゅっぱつします", "予約します|よやくします"] },
          { target: "先月", opts: ["先月|せんげつ", "先週|せんしゅう", "今年|ことし", "三年前|さんねんまえ"] },
          { target: "卒業した", opts: ["卒業する|そつぎょうする", "卒業して|そつぎょうして", "卒業した|そつぎょうした", "卒業しよう|そつぎょうしよう"] }
        ],
        u: "大学 を 卒業した ばかり です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja tamat universitas"
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 おいしい ケーキ が あります よ。 一緒 に 食べませんか。 たけし: ああ、 ごめん！ 今、 食べた ばかり です。",
        ro: "さくら: たけしさん、 おいしい ケーキ が あります よ。 いっしょ に たべませんか。 たけし: ああ、 ごめん！ いま、 たべた ばかり です。",
        id: "Sakura: Takeshi, ada kue enak lho. Mau makan bersama? | Takeshi: Aduh, maaf! Sekarang saya baru saja selesai makan.",
        slots: [
          { target: "食べませんか", opts: ["食べます|たべます", "食べませんか|たべませんか", "食べましょう|たべましょう", "食べました|たべました"] },
          { target: "食べた", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "つもりです|つもりです", "そうです|そうです", "らしいです|らしいです"] }
        ],
        u: "今、 食べた ばかり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya baru saja selesai makan."
      }),
      buildN4Item({
        jp: "リナ: ケンジさん、 この 文法 の 意味 を もう 一度 教えて ください。 ケンジ: さっき 教えた ばかり です が、 いい です よ、 教えます ね。",
        ro: "リナ: ケンジさん、 この ぶんぽう の いみ を もう いちど おしえて ください。 ケンジ: さっき おしえた ばかり です が、 いい です よ、 おしえます ね。",
        id: "Rina: Kenji, tolong ajarkan makna tata bahasa ini sekali lagi. | Kenji: Tadi baru saja saya ajarkan sih, tetapi boleh saja, saya ajarkan ya.",
        slots: [
          { target: "教えた", opts: ["教える|おしえる", "教えて|おしえて", "教えた|おしえた", "教えよう|おしえよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "はずです|はずです", "みたいです|みたいです"] },
          { target: "教えます", opts: ["教えます|おしえます", "慣れます|なれます", "仕上げます|しあげます", "運びます|はこびます"] }
        ],
        u: "さっき 教えた ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tadi baru saja saya ajarkan"
      }),
      buildN4Item({
        jp: "ブディ: 新しい 駅 の 工事 は もうすぐ 終わります か。 シタ: いえ、 この プロジェクト は 今年、 始まった ばかり です。",
        ro: "ブディ: あたらしい えき の こうじ は もうすぐ おわります か。 シタ: いえ、 この プロジェクト は ことし、 はじまった ばかり です。",
        id: "Budi: Pembangunan stasiun baru apakah sebentar lagi selesai? | Sita: Belum, proyek ini baru saja dimulai tahun ini.",
        slots: [
          { target: "プロジェクト", opts: ["プロジェクト|プロジェクト", "誕生パーティー|たんじょうパーティー", "レストラン|レストラン", "ポジション|ポジション"] },
          { target: "今年、", opts: ["今年|ことし", "先週|せんしゅう", "先月|せんげつ", "三年前|さんねんまえ"] },
          { target: "始まった", opts: ["始まる|はじまる", "始まって|はじまって", "始まった|はじまった", "始まろう|はじまろう"] }
        ],
        u: "今年、 始まった ばかり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja dimulai tahun ini."
      }),
      buildN4Item({
        jp: "ユミ: たけしさん、 その 新しい 自転車 が もう 壊れた ん です か。 たけし: ええ、 先月 買った ばかり です のに 困りました。",
        ro: "ユミ: たけしさん、 その あたらしい じてんしゃ が もう こわれた ん です か。 たけし: ええ、 せんげつ かった ばかり です のに こまりました。",
        id: "Yumi: Takeshi, sepeda baru itu sudah rusak? | Takeshi: Ya, padahal baru saja saya beli bulan lalu, saya kerepotan.",
        slots: [
          { target: "壊れた", opts: ["壊れる|こわれる", "壊れて|こわれて", "壊れた|こわれた", "壊れない|こわれない"] },
          { target: "先月", opts: ["先月|せんげつ", "先週|せんしゅう", "今年|ことし", "三年前|さんねんまえ"] },
          { target: "買った", opts: ["買う|かう", "買って|かって", "買った|かった", "買おう|かおう"] }
        ],
        u: "先月 買った ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja saya beli bulan lalu"
      }),
      buildN4Item({
        jp: "アユ: ブディさん は もう 中国語 が とても 上手 です ね。 ブディ: いえいえ、 先月 勉強 を 始めた ばかり です から まだ 下手 です。",
        ro: "アユ: ブディさん は もう ちゅうごくご が とても じょうず です ね。 ブディ: いえいえ、 せんげつ べんきょう を はじめた ばかり です から まだ へた です。",
        id: "Ayu: Budi bahasa Mandarinnya sudah sangat mahir ya. | Budi: Tidak kok, karena saya baru saja mulai belajar bulan lalu jadi masih payah.",
        slots: [
          { target: "先月", opts: ["先月|せんげつ", "先週|せんしゅう", "今年|ことし", "三年前|さんねんまえ"] },
          { target: "始めた", opts: ["始める|はじめる", "始めて|はじめて", "始めた|はじめた", "始めよう|はじめよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "ようです|ようです"] }
        ],
        u: "勉強 を 始めた ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja mulai belajar"
      }),
      buildN4Item({
        jp: "さくら: もしもし リナさん、 声 が 眠そう です ね。 リナ: ああ、 すみません、 実は 今 起きた ばかり です。",
        ro: "さくら: もしもし リナさん、 こえ が ねむそう です ね。 リナ: ああ、 すみません、 じつは いま おきた ばかり です。",
        id: "Sakura: Halo Rina, suaramu terdengar mengantuk ya. | Rina: Aduh, maaf, sebenarnya sekarang saya baru saja bangun tidur.",
        slots: [
          { target: "眠そう", opts: ["眠そう|ねむそう", "眠い|ねむい", "元気|げんき", "楽しい|たのしい"] },
          { target: "起きた", opts: ["起きる|おきる", "起きて|おきて", "起きた|おきた", "起きよう|おきよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "はずです|はずです", "らしいです|らしいです", "みたいです|みたいです"] }
        ],
        u: "今 起きた ばかり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya baru saja bangun tidur."
      }),
      buildN4Item({
        jp: "ケンジ: 今年 の 春 から 新しい 社員 が 会社 に 入社します か。 シタ: はい、 田中さん は 先週 入社した ばかり です。",
        ro: "ケンジ: ことし の はる から あたらしい しゃいん が かいしゃ に にゅうしゃします か。 シタ: はい、 たなかさん は せんしゅう にゅうしゃした ばかり です。",
        id: "Kenji: Mulai musim semi tahun ini apakah karyawan baru masuk bergabung ke perusahaan? | Sita: Ya, Pak Tanaka baru saja masuk perusahaan minggu lalu.",
        slots: [
          { target: "入社します", opts: ["入社します|にゅうしゃします", "卒業します|そつぎょうします", "到着します|とうちゃくします", "出発します|しゅっぱつします"] },
          { target: "入社した", opts: ["入社する|にゅうしゃする", "入社して|にゅうしゃして", "入社した|にゅうしゃした", "入社しよう|にゅうしゃしよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "そうです|そうです"] }
        ],
        u: "先週 入社した ばかり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja masuk perusahaan minggu lalu."
      }),
      buildN4Item({
        jp: "ブディ: 日本 の 寒い 冬 に は すぐ 慣れます か。 ユミ: まだ 来た ばかり です から 慣れる まで に 時間 が かかります。",
        ro: "ブディ: にほん の さむい ふゆ に は すぐ なれます か。 ユミ: まだ きた ばかり です から なれる まで に じかん が かかります。",
        id: "Budi: Apakah kamu segera terbiasa dengan musim dingin yang dingin di Jepang? | Yumi: Karena saya baru saja datang, butuh waktu sampai terbiasa.",
        slots: [
          { target: "慣れます", opts: ["慣れます|なれます", "教えます|おしえます", "終えます|おえます", "増えます|ふえます"] },
          { target: "来た", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "はずです|はずです", "みたいです|みたいです"] }
        ],
        u: "まだ 来た ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya baru saja datang"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん の お兄さん は 日本 の 生活 が 長い です か。 ケンジ: いえ、 三年前 に 日本 に 来た ばかり です から まだ 勉強 中 です。",
        ro: "アユ: ケンジさん の おにいさん は にほん の せいかつ が ながい です か。 ケンジ: いえ、 さんねんまえ に にほん に きた ばかり です から まだ べんきょう ちゅう です。",
        id: "Ayu: Kakak laki-laki Kenji apakah sudah lama hidup di Jepang? | Kenji: Tidak, karena dia baru saja datang ke Jepang tiga tahun yang lalu jadi masih belajar.",
        slots: [
          { target: "三年前", opts: ["三年前|さんねんまえ", "十年前|じゅうねんまえ", "一年前|いちねんまえ", "先週|せんしゅう"] },
          { target: "日本", opts: ["日本|にほん", "インドネシア|インドネシア", "シンガポール|シンガポール", "ジャカルタ|ジャカルタ"] },
          { target: "来た", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] }
        ],
        u: "三年前 に 日本 に 来た ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja datang ke jepang tiga tahun yang lalu"
      }),
      buildN4Item({
        jp: "リナ: 「三年前 に 日本 に 来た ところです」 と 言います か。 シタ: いいえ、 「ところです」 は 動作 の 直後 だけ です から おかしい です。",
        ro: "リナ: 「さんねんまえ に にほん に きた ところです」 と いいます か。 シタ: いいえ、 「ところです」 は どうさ の ちょくご だけ です から おかしい です。",
        id: "Rina: Apakah boleh berkata 'san-nen mae ni Nihon ni kita tokoro desu'? | Sita: Tidak, karena 'tokoro desu' hanya tepat setelah aksi berlangsung jadi terasa aneh.",
        slots: [
          { target: "日本", opts: ["日本|にほん", "インドネシア|インドネシア", "アメリカ|アメリカ", "ニュージーランド|ニュージーランド"] },
          { target: "来た", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "おかしい", opts: ["おかしい|おかしい", "正しい|ただしい", "楽しい|たのしい", "優しい|やさしい"] }
        ],
        u: "動作 の 直後 だけ です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hanya tepat setelah aksi berlangsung"
      }),
      buildN4Item({
        jp: "たけし: 「ところです」 と 「ばかりです」 は 何 が 違います か。 ケンジ: 「ばかりです」 は 話者 の 感覚 で 短い と 感じたら 使えます。",
        ro: "たけし: 「ところです」 と 「ばかりです」 は なに が ちがいます か。 ケンジ: 「ばかりです」 は わしゃ の かんかく で みじかい と かんじたら つかえます。",
        id: "Takeshi: Apa perbedaan 'tokoro desu' dan 'bakari desu'? | Kenji: 'Bakari desu' dapat dipakai jika menurut perasaan pembicara waktunya terasa belum lama.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "同じ|おなじ", "慣れます|なれます", "増えます|ふえます"] },
          { target: "短い", opts: ["短い|みじかい", "長い|ながい", "古い|ふるい", "高い|たかい"] },
          { target: "使えます", opts: ["使えます|つかえます", "使います|つかいます", "使った|つかった", "使おう|つかおう"] }
        ],
        u: "短い と 感じたら 使えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terasa belum lama."
      }),
      buildN4Item({
        jp: "さくら: わあ、 パン屋 から とても いい におい が して います ね。 ブディ: さあ、 今 できた ばかり の 温かい パン を 買いましょう！",
        ro: "さくら: わあ、 パンや から とても いい におい が して います ね。 ブディ: さあ、 いま できた ばかり の あたたかい パン を かいましょう！",
        id: "Sakura: Wah, dari toko roti tercium aroma yang sangat harum ya. | Budi: Ayo, kita beli roti hangat yang baru saja matang!",
        slots: [
          { target: "できた", opts: ["できる|できる", "できて|できて", "できた|できた", "できない|できない"] },
          { target: "ばかり の", opts: ["ばかりの|ばかりの", "ばかりだ|ばかりだ", "ところの|ところの", "はずの|はずの"] },
          { target: "買いましょう", opts: ["買いましょう|かいましょう", "買います|かいます", "買いました|かいました", "買った|かった"] }
        ],
        u: "今 できた ばかり の 温かい パン",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "roti hangat yang baru saja matang"
      }),
      buildN4Item({
        jp: "ユミ: アユさん の お姉さん ご夫婦 は とても 仲 が いい です ね。 アユ: ええ、 去年 の 秋 に 結婚した ばかり です から ね。",
        ro: "ユミ: アユさん の おねえさん ごふうふ は とても なか が いい です ね。 アユ: ええ、 きょねん の あき に けっこんした ばかり です から ね。",
        id: "Yumi: Pasangan kakak perempuan Ayu sangat akrab ya. | Ayu: Ya, soalnya mereka baru saja menikah musim gugur tahun lalu.",
        slots: [
          { target: "とても", opts: ["とても|とても", "あまり|あまり", "全然|ぜんぜん", "少し|すこし"] },
          { target: "結婚した", opts: ["結婚する|けっこんする", "結婚して|けっこんして", "結婚した|けっこんした", "結婚しよう|けっこんしよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "そうです|そうです"] }
        ],
        u: "去年 の 秋 に 結婚した ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja menikah musim gugur tahun lalu"
      }),
      buildN4Item({
        jp: "ケンジ: 先ほど 送った 企画書 は もう 部長 に 届きました か。 シタ: いえ、 今 メール を 送った ばかり です から まだ かも しれません。",
        ro: "ケンジ: さきほど おくった きかくしょ は もう ぶちょう に とどきました か。 シタ: いえ、 いま メール を おくった ばかり です から まだ かも しれません。",
        id: "Kenji: Proposal yang dikirim barusan apakah sudah sampai ke kepala bagian? | Sita: Belum, karena saya baru saja mengirim email sekarang jadi mungkin belum dibaca.",
        slots: [
          { target: "届きました", opts: ["届きました|とどきました", "届けました|とどけました", "書きました|かきました", "読みました|よみました"] },
          { target: "送った", opts: ["送る|おくる", "送って|おくって", "送った|おくった", "送ろう|おくろう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "はずです|はずです", "ようです|ようです"] }
        ],
        u: "今 メール を 送った ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja mengirim email sekarang"
      }),
      buildN4Item({
        jp: "リナ: ブディさん が 借りて いた 厚い 辞書 は まだ 部屋 に あります か。 ブディ: いえ、 さっき 図書室 に 返した ばかり です。",
        ro: "リナ: ブディさん が かりて いた あつい じしょ は まだ へや に あります か。 ブディ: いえ、 さっき としょしつ に かえした ばかり です。",
        id: "Rina: Kamus tebal yang dipinjam Budi apakah masih ada di kamar? | Budi: Tidak, tadi saya baru saja mengembalikannya ke ruang perpustakaan.",
        slots: [
          { target: "借りて", opts: ["借りる|かりる", "借りて|かりて", "借りた|かりた", "貸して|かして"] },
          { target: "返した", opts: ["返す|かえす", "返して|かえして", "返した|かえした", "返そう|かえそう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "みたいです|みたいです"] }
        ],
        u: "さっき 図書室 に 返した ばかり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tadi saya baru saja mengembalikannya ke ruang perpustakaan."
      }),
      buildN4Item({
        jp: "たけし: 外 の 公園 の 地面 が まだ 濡れて います ね。 さくら: ええ、 さっき まで 降って いた 雨 が 止んだ ばかり です から。",
        ro: "たけし: そと の こうえん の じめん が まだ ぬれて います ね。 さくら: ええ、 さっき まで ふって いた あめ が やんだ ばかり です から。",
        id: "Takeshi: Tanah taman di luar masih basah ya. | Sakura: Ya, karena hujan yang turun sampai tadi baru saja berhenti.",
        slots: [
          { target: "降って", opts: ["降る|ふる", "降って|ふって", "降った|ふった", "降ろう|ふろう"] },
          { target: "止んだ", opts: ["止む|やむ", "止んで|やんで", "止んだ|やんだ", "止もう|やもう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "はずです|はずです", "らしいです|らしいです"] }
        ],
        u: "雨 が 止んだ ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hujan yang turun sampai tadi baru saja berhenti."
      }),
      buildN4Item({
        jp: "アユ: 今年 の 新しい プロジェクト は どう して まだ 決まって いない こと が 多い です か。 ユミ: 今年、 始まった ばかり です から ね。",
        ro: "アユ: ことし の あたらしい プロジェクト は どう して まだ きまって いない こと が おおい です か。 ユミ: ことし、 はじまった ばかり です から ね。",
        id: "Ayu: Mengapa proyek baru tahun ini masih banyak hal yang belum diputuskan? | Yumi: Soalnya baru saja dimulai tahun ini ya.",
        slots: [
          { target: "プロジェクト", opts: ["プロジェクト|プロジェクト", "アスペクト|アスペクト", "ポジション|ポジション", "レポート|レポート"] },
          { target: "今年、", opts: ["今年|ことし", "先週|せんしゅう", "先月|せんげつ", "三年前|さんねんまえ"] },
          { target: "始まった", opts: ["始まる|はじまる", "始まって|はじまって", "始まった|はじまった", "始まろう|はじまろう"] }
        ],
        u: "今年、 始まった ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja dimulai tahun ini"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今 から 昼ご飯 を 食べに 行きませんか。 ケンジ: ごめん、 一時間 前 に 食べた ばかり です から お腹 が いっぱい です。",
        ro: "ブディ: ケンジさん、 いま から ひるごはん を たべに いきませんか。 ケンジ: ごめん、 いちじかん まえ に たべた ばかり です から おなか が いっぱい です。",
        id: "Budi: Kenji, mau pergi makan siang mulai sekarang? | Kenji: Maaf, karena saya baru saja makan satu jam yang lalu jadi perutnya penuh.",
        slots: [
          { target: "一時間", opts: ["一時間|いちじかん", "一日中|いちにちじゅう", "三年前|さんねんまえ", "十年前|じゅうねんまえ"] },
          { target: "食べた", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "そうです|そうです"] }
        ],
        u: "一時間 前 に 食べた ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja makan satu jam yang lalu"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ケンジ: あの 新入社員 の 人 は 大学 を 卒業した ばかり です か。 シタ: はい、 先月 卒業して 今月 入社した ばかり です。",
        ro: "ケンジ: あの しんにゅうしゃいん の ひと は だいがく を そつぎょうした ばかり です か。 シタ: はい、 せんげつ そつぎょうして こんげつ にゅうしゃした ばかり です。",
        id: "Kenji: Karyawan baru itu apakah baru saja tamat universitas? | Sita: Ya, bulan lalu lulus dan bulan ini baru saja masuk perusahaan.",
        slots: [
          { target: "卒業した", opts: ["卒業する|そつぎょうする", "卒業して|そつぎょうして", "卒業した|そつぎょうした", "卒業しよう|そつぎょうしよう"] },
          { target: "先月", opts: ["先月|せんげつ", "先週|せんしゅう", "今年|ことし", "三年前|さんねんまえ"] },
          { target: "入社した", opts: ["入社する|にゅうしゃする", "入社して|にゅうしゃして", "入社した|にゅうしゃした", "入社しよう|にゅうしゃしよう"] }
        ],
        u: "大学 を 卒業した ばかり です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja tamat universitas?"
      }),
      buildN4Item({
        jp: "ユミ: ブディさん が 担当 して いる 新しい プロジェクト は どう です か。 ブディ: 今年、 始まった ばかり です が 毎日 楽しい です。",
        ro: "ユミ: ブディさん が たんとう して いる あたらしい プロジェクト は どう です か。 ブディ: ことし、 はじまった ばかり です が まいにち たのしい です。",
        id: "Yumi: Bagaimana proyek baru yang ditangani Budi? | Budi: Baru saja dimulai tahun ini sih, tapi setiap hari menyenangkan.",
        slots: [
          { target: "プロジェクト", opts: ["プロジェクト|プロジェクト", "レポート|レポート", "パスポート|パスポート", "レストラン|レストラン"] },
          { target: "今年、", opts: ["今年|ことし", "先週|せんしゅう", "先月|せんげつ", "三年前|さんねんまえ"] },
          { target: "始まった", opts: ["始まる|はじまる", "始まって|はじまって", "始まった|はじまった", "始まろう|はじまろう"] }
        ],
        u: "今年、 始まった ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja dimulai tahun ini"
      }),
      buildN4Item({
        jp: "アユ: 三年前 に 日本 に 来た のに 「ところです」 と 言わない の は なぜ です か。 さくら: 三年前 は 昔 なので 「来た ばかり です」 が 自然 です。",
        ro: "アユ: さんねんまえ に にほん に きた のに 「ところです」 と いわない の は なぜ です か。 さくら: さんねんまえ は むかし なので 「きた ばかり です」 が しぜん です。",
        id: "Ayu: Mengapa kalau datang ke Jepang tiga tahun yang lalu tidak memakai 'tokoro desu'? | Sakura: Karena tiga tahun lalu sudah lampau, 'kita bakari desu' lebih alami.",
        slots: [
          { target: "三年前", opts: ["三年前|さんねんまえ", "十年前|じゅうねんまえ", "さっき|さっき", "たった今|たったいま"] },
          { target: "日本", opts: ["日本|にほん", "インドネシア|インドネシア", "シンガポール|シンガポール", "アメリカ|アメリカ"] },
          { target: "自然", opts: ["自然|しぜん", "重要|じゅうよう", "複雑|ふくざつ", "禁止|きんし"] }
        ],
        u: "「来た ばかり です」 が 自然 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "'kita bakari desu' lebih alami."
      }),
      buildN4Item({
        jp: "たけし: リナさん、 さっき 教えた ばかり の 漢字 の 読み方 を 覚えられました か。 リナ: すみません、 今 起きた ばかり です から 頭 が ぼんやり です。",
        ro: "たけし: リナさん、 さっき おしえた ばかり の かんじ の よみかた を おぼえられました か。 リナ: すみません、 いま おきた ばかり です から あたま が ぼんやり です。",
        id: "Takeshi: Rina, apakah kamu sudah ingat cara baca Kanji yang baru saja diajarkan tadi? | Rina: Maaf, karena sekarang saya baru saja bangun tidur, kepala masih agak linglung.",
        slots: [
          { target: "教えた", opts: ["教える|おしえる", "教えて|おしえて", "教えた|おしえた", "教えよう|おしえよう"] },
          { target: "起きた", opts: ["起きる|おきる", "起きて|おきて", "起きた|おきた", "起きよう|おきよう"] },
          { target: "ばかり です", opts: ["ばかりです|ばかりです", "ところです|ところです", "つもりです|つもりです", "そうです|そうです"] }
        ],
        u: "今 起きた ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya baru saja bangun tidur"
      }),
      buildN4Item({
        jp: "ブディ: 新しい カメラ は 使い心地 が いい です か。 ケンジ: まだ 先週 買った ばかり です から これから たくさん 使います よ。",
        ro: "ブディ: あたらしい カメラ は つかいごこち が いい です か。 ケンジ: まだ せんしゅう かった ばかり です から これから たくさん つかいます よ。",
        id: "Budi: Kamera barunya apakah nyaman dipakai? | Kenji: Karena masih baru saja dibeli minggu lalu, mulai sekarang akan sering saya pakai lho.",
        slots: [
          { target: "先週", opts: ["先週|せんしゅう", "先月|せんげつ", "今年|ことし", "三年前|さんねんまえ"] },
          { target: "買った", opts: ["買う|かう", "買って|かって", "買った|かった", "買おう|かおう"] },
          { target: "使います", opts: ["使います|つかいます", "慣れます|なれます", "教えます|おしえます", "終えます|おえます"] }
        ],
        u: "先週 買った ばかり です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru saja dibeli minggu lalu"
      })
    ],

    tips: [
      {
        title: "1. Makna & Pola 'KK(Biasa Lampau ~た) + ばかりです' (N4-041)",
        content: "Menyatakan suatu kejadian atau aksi baru saja dilakukan dan pembicara MERASA waktunya belum lama berlalu:\n\n• インドネシアに来たばかりです (Baru saja datang ke Indonesia)\n• 大学を卒業したばかりです (Baru saja tamat universitas)\n• 今、食べたばかりです / さっき教えたばかりです\n• このプロジェクトは今年、始まったばかりです (Proyek ini baru dimulai tahun ini)."
      },
      {
        title: "2. Perbedaan Subjektif '〜たばかりです' vs Titik Waktu '〜たところです'",
        content: "• KK(〜た) + ところです → fokus ke TITIK WAKTU nyata (kejadian barusan sekali / detik-menit ini):\n  ❓ 3年前に日本に来たところです → ANEH (karena 3 tahun lalu bukan titik 'baru saja selesai').\n• KK(〜た) + ばかりです → bersifat SUBJEKTIF pembicara (terasa belum lama meskipun sudah berminggu/bertahun lalu):\n  ✔️ 3年前に日本に来たばかりです → WAJAR (menurut pembicara, 3 tahun di Jepang masih terasa 'baru')."
      },
      {
        title: "3. Variasi Pewatas '〜たばかりの KB'",
        content: "Kata ばかり berfungsi seperti kata benda/KS-na (dengan の untuk menerangkan kata benda di belakangnya):\n\n• 今できたばかりのパン (Roti yang baru saja matang)\n• さっき教えたばかりの漢字 (Kanji yang baru saja diajarkan tadi)\n• 先月買ったばかりの自転車 (Sepeda yang baru saja dibeli bulan lalu)."
      }
    ]
  },

  day28: {
    hafalan: [
      { k: "ことにします", r: "ことにします", a: "memutuskan melakukan ... (keputusan sendiri)" },
      { k: "ことにしました", r: "ことにしました", a: "telah memutuskan melakukan ... (keputusan sendiri)" },
      { k: "ことになります", r: "ことになります", a: "diputuskan ... (oleh pihak lain / eksternal)" },
      { k: "ことになりました", r: "ことになりました", a: "telah diputuskan ... (eksternal / rendah hati)" },
      { k: "知事", r: "ちじ", a: "gubernur" },
      { k: "建てます", r: "たてます", a: "membangun (rumah, gedung)" },
      { k: "務めます", r: "つとめます", a: "bertugas sebagai / menjabat" },
      { k: "来年", r: "らいねん", a: "tahun depan" },
      { k: "来月", r: "らいげつ", a: "bulan depan" },
      { k: "仕事", r: "しごと", a: "pekerjaan" },
      { k: "家", r: "いえ", a: "rumah" },
      { k: "帰ることにしました", r: "かえることにしました", a: "memutuskan akan pulang (kemauan sendiri)" },
      { k: "帰ることになりました", r: "かえることになりました", a: "diputuskan akan pulang (tugas/kontrak selesai)" },
      { k: "結婚することになりました", r: "けっこんすることになりました", a: "akan menikah (ungkapan rendah hati)" },
      { k: "やめることにしました", r: "やめることにしました", a: "memutuskan untuk berhenti (keputusan sendiri)" },
      { k: "やめることになりました", r: "やめることになりました", a: "diputuskan berhenti (faktor eksternal)" },
      { k: "建てることになりました", r: "たてることになりました", a: "akan membangun (ungkapan rendah hati)" },
      { k: "務めることになりました", r: "つとめることになりました", a: "akan bertugas sebagai ... (jabatan)" },
      { k: "出張", r: "しゅっちょう", a: "perjalanan dinas" },
      { k: "飲まないことにします", r: "のまないことにします", a: "memutuskan untuk tidak minum (bentuk Nai)" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ケンジさん、 来年 も 日本 で 働き 続けます か。 ケンジ: いえ、 自分 の 夢 の ため に 今年 インドネシア に 帰る ことにしました。",
        ro: "ユミ: ケンジさん、 らいねん も にほん で はたらき つづけます か。 ケンジ: いえ、 じぶん の ゆめ の ため に ことし インドネシア に かえる ことにしました。",
        id: "Yumi: Kenji, tahun depan juga apakah kamu terus bekerja di Jepang? | Kenji: Tidak, demi mimpi saya sendiri saya memutuskan akan pulang ke Indonesia tahun ini.",
        slots: [
          { target: "来年", opts: ["来年|らいねん", "今年|ことし", "去年|きょねん", "来月|らいげつ"] },
          { target: "帰る", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "ところです|ところです", "ばかりです|ばかりです"] }
        ],
        u: "インドネシア に 帰る ことにしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan akan pulang ke indonesia"
      }),
      buildN4Item({
        jp: "アユ: ブディさん は 経営者 として 来月 の 予定 は どう します か。 ブディ: 来月、 仕事 で ジャカルタ に 行く ことにしました。",
        ro: "アユ: ブディさん は けいえいしゃ として らいげつ の よてい は どう します か。 ブディ: らいげつ、 しごと で ジャカルタ に いく ことにしました。",
        id: "Ayu: Budi sebagai pengusaha, bagaimana rencana bulan depan? | Budi: Saya memutuskan akan pergi dinas pekerjaan ke Jakarta bulan depan.",
        slots: [
          { target: "来月", opts: ["来月|らいげつ", "先月|せんげつ", "先週|せんしゅう", "昨日|きのう"] },
          { target: "仕事", opts: ["仕事|しごと", "家|いえ", "出張|しゅっちょう", "知事|ちじ"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "しまいました|しまいました", "おきました|おきました"] }
        ],
        u: "仕事 で ジャカルタ に 行く ことにしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan akan pergi dinas pekerjaan ke jakarta"
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 新しい 都市 計画 は 誰 と 相談 します か。 たけし: 直接 ジャカルタ の 知事 と 会う ことにしました。",
        ro: "さくら: たけしさん、 あたらしい とし けいかく は だれ と そうだん します か。 たけし: ちょくせつ ジャカルタ の ちじ と あう ことにしました。",
        id: "Sakura: Takeshi, rencana kota yang baru akan dibahas dengan siapa? | Takeshi: Saya memutuskan untuk bertemu langsung dengan gubernur Jakarta.",
        slots: [
          { target: "相談", opts: ["相談|そうだん", "出張|しゅっちょう", "予約|よやく", "報告|ほうこく"] },
          { target: "知事", opts: ["知事|ちじ", "部長|ぶちょう", "看護師|かんごし", "主婦|しゅふ"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "ところでした|ところでした", "はずでした|はずでした"] }
        ],
        u: "ジャカルタ の 知事 と 会う ことにしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk bertemu langsung dengan gubernur jakarta."
      }),
      buildN4Item({
        jp: "リナ: シタさん、 今後 の 進路 について もう 自分で 決めました か。 シタ: はい、 起業 する ため に 今年 仕事 を やめる ことにしました。",
        ro: "リナ: シタさん、 こんご の しんろ について もう じぶんで きめました か。 シタ: はい、 きぎょう する ため に ことし しごと を やめる ことにしました。",
        id: "Rina: Sita, soal jalan karier ke depan apakah sudah memutuskan sendiri? | Sita: Ya, demi merintis usaha saya memutuskan untuk berhenti kerja tahun ini.",
        slots: [
          { target: "決めました", opts: ["決めました|きめました", "決まりました|きまりました", "迷いました|まよいました", "慣れました|なれました"] },
          { target: "やめる", opts: ["やめる|やめる", "やめて|やめて", "やめた|やめた", "やめよう|やめよう"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "仕事 を やめる ことにしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk berhenti kerja"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 大学 卒業 後 の 進路 は どう なりました か。 ケンジ: 自分 の 意思 で 日本 で 勉強する ことにしました。",
        ro: "ブディ: ケンジさん、 だいがく そつぎょう ご の しんろ は どう なりました か。 ケンジ: じぶん の いし で にほん で べんきょうする ことにしました。",
        id: "Budi: Kenji, bagaimana rencana setelah lulus universitas? | Kenji: Atas kemauan sendiri saya memutuskan untuk belajar di Jepang.",
        slots: [
          { target: "意思", opts: ["意思|いし", "知事|ちじ", "出張|しゅっちょう", "仕事|しごと"] },
          { target: "勉強する", opts: ["勉強する|べんきょうする", "勉強して|べんきょうして", "勉強した|べんきょうした", "勉強しよう|べんきょうしよう"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "しまいました|しまいました", "ありました|ありました"] }
        ],
        u: "日本 で 勉強する ことにしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk belajar di jepang."
      }),
      buildN4Item({
        jp: "ユミ: あれ、 さくらさん の ご主人 は もうすぐ 帰国 です か。 さくら: はい、 契約 が 終わった ので 今年 インドネシア に 帰る ことになりました。",
        ro: "ユミ: あれ、 さくらさん の ごしゅじん は もうすぐ きこく です か。 さくら: はい、 けいやく が おわった ので ことし インドネシア に かえる ことになりました。",
        id: "Yumi: Eh, suami Sakura apakah sebentar lagi pulang ke negara asal? | Sakura: Ya, karena kontraknya sudah selesai, diputuskan bahwa tahun ini pulang ke Indonesia.",
        slots: [
          { target: "終わった", opts: ["終わる|おわる", "終わって|おわって", "終わった|おわった", "終わらない|おわらない"] },
          { target: "帰る", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "つもりです|つもりです", "ばかりです|ばかりです"] }
        ],
        u: "今年 インドネシア に 帰る ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan bahwa tahun ini pulang ke indonesia."
      }),
      buildN4Item({
        jp: "たけし: ブディさん、 急 に ジャカルタ 出張 が 決まった ん です か。 ブディ: ええ、 社長 の 命令 で 来月 仕事 で 行く ことになりました。",
        ro: "たけし: ブディさん、 きゅう に ジャカルタ しゅっちょう が きまった ん です か。 ブディ: ええ、 しゃちょう の めいれい で らいげつ しごと で いく ことになりました。",
        id: "Takeshi: Budi, mendadak diputuskan ada perjalanan dinas Jakarta? | Budi: Ya, atas perintah direktur utama, diputuskan bahwa bulan depan saya pergi untuk urusan kerja.",
        slots: [
          { target: "出張", opts: ["出張|しゅっちょう", "知事|ちじ", "家|いえ", "断食|だんじき"] },
          { target: "行く", opts: ["行く|いく", "行って|いって", "行った|いった", "行こう|いこう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ところです|ところです", "しまいます|しまいます"] }
        ],
        u: "来月 仕事 で 行く ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan bahwa bulan depan saya pergi untuk urusan kerja."
      }),
      buildN4Item({
        jp: "アユ: リナさん、 明日 の イベント の 会場 に は 誰 が 来ます か。 リナ: 先生 の おかげ で ジャカルタ の 知事 と 会う ことになりました。",
        ro: "アユ: リナさん、 あした の イベント の かいじょう に は だれ が きます か。 リナ: せんせい の おかげ で ジャカルタ の ちじ と あう ことになりました。",
        id: "Ayu: Rina, siapa yang akan datang ke lokasi acara besok? | Rina: Berkat bantuan guru, diputuskan bahwa saya akan bertemu dengan gubernur Jakarta.",
        slots: [
          { target: "知事", opts: ["知事|ちじ", "出張|しゅっちょう", "仕事|しごと", "家|いえ"] },
          { target: "会う", opts: ["会う|あう", "会って|あって", "会った|あった", "会おう|あおう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "おきました|おきました"] }
        ],
        u: "ジャカルタ の 知事 と 会う ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan bahwa saya akan bertemu dengan gubernur jakarta."
      }),
      buildN4Item({
        jp: "シタ: ユミさん は どうして 会社 を 退職 する ん です か。 ユミ: 夫 の 転勤 で 引っ越す ため、 今年 仕事 を やめる ことになりました。",
        ro: "シタ: ユミさん は どうして かいしゃ を たいしょく する ん です か。 ユミ: おっと の てんきん で ひっこす ため、 ことし しごと を やめる ことになりました。",
        id: "Sita: Mengapa Yumi mengundurkan diri dari perusahaan? | Yumi: Karena pindah rumah akibat mutasi suami, diputuskan tahun ini saya berhenti kerja.",
        slots: [
          { target: "引っ越す", opts: ["引っ越す|ひっこす", "引っ越して|ひっこして", "引っ越した|ひっこした", "引っ越そう|ひっこそう"] },
          { target: "やめる", opts: ["やめる|やめる", "やめて|やめて", "やめた|やめた", "やめよう|やめよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "しまいました|しまいました", "ところです|ところです"] }
        ],
        u: "今年 仕事 を やめる ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan tahun ini saya berhenti kerja."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん の 日本 留学 の 応募 は どう でした か。 ブディ: ありがたい こと に 奨学金 を もらって、 日本 で 勉強する ことになりました。",
        ro: "ケンジ: ブディさん の にほん りゅうがく の おうぼ は どう でした か。 ブディ: ありがたい こと に しょうがくきん を もらって、 にほん で べんきょうする ことになりました。",
        id: "Kenji: Pendaftaran kuliah ke Jepang untuk Budi bagaimana hasilnya? | Budi: Syukurlah mendapat beasiswa, diputuskan bahwa saya akan belajar di Jepang.",
        slots: [
          { target: "もらって", opts: ["もらう|もらう", "もらって|もらって", "もらった|もらった", "もらおう|もらおう"] },
          { target: "勉強する", opts: ["勉強する|べんきょうする", "勉強して|べんきょうして", "勉強した|べんきょうした", "勉強しよう|べんきょうしよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "ようです|ようです"] }
        ],
        u: "日本 で 勉強する ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan bahwa saya akan belajar di jepang."
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 健康 診断 の 結果 は どう でした か。 たけし: お医者さん に 注意 された ので、 今月 から お酒 を 飲まないことにします。",
        ro: "さくら: たけしさん、 けんこう しんだん の けっか は どう でした か。 たけし: おいしゃさん に ちゅうい された ので、 こんげつ から おさけ を のまないことにします。",
        id: "Sakura: Takeshi, hasil pemeriksaan kesehatannya bagaimana? | Takeshi: Karena diperingatkan dokter, mulai bulan ini saya memutuskan untuk tidak minum alkohol.",
        slots: [
          { target: "注意", opts: ["注意|ちゅうい", "出張|しゅっちょう", "予約|よやく", "紹介|しょうかい"] },
          { target: "お酒", opts: ["お酒|おさけ", "水|みず", "ジュース|ジュース", "コーヒー|コーヒー"] },
          { target: "飲まないことにします", opts: ["飲まないことにします|のまないことにします", "飲むことにします|のむことにします", "飲まないばかりです|のまないばかりです", "飲まないところです|のまないところです"] }
        ],
        u: "お酒 を 飲まないことにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk tidak minum alkohol."
      }),
      buildN4Item({
        jp: "リナ: 来週 の スポーツ 大会 に クラス みんな で 参加 します か。 アユ: 台風 の 予報 が 出た ので、 今回 は 参加しない ことになりました。",
        ro: "リナ: らいしゅう の スポーツ たいかい に クラス みんな で さんか します か。 アユ: たいふう の よほう が でた ので、 こんかい は さんかしない ことになりました。",
        id: "Rina: Apakah seluruh kelas ikut lomba olahraga minggu depan? | Ayu: Karena muncul perkiraan topan, diputuskan kali ini kita tidak ikut.",
        slots: [
          { target: "出た", opts: ["出る|でる", "出て|でて", "出た|でた", "出ない|でない"] },
          { target: "参加しない", opts: ["参加する|さんかする", "参加しない|さんかしない", "参加した|さんかした", "参加しよう|さんかしよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "はずです|はずです"] }
        ],
        u: "今回 は 参加しない ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan kali ini kita tidak ikut."
      }),
      buildN4Item({
        jp: "ブディ: 新しい 規則 が できたら この 部署 の ルール は 変わります か。 ケンジ: はい、 来月 から 毎朝 八時 に 朝礼 を する ことになります。",
        ro: "ブディ: あたらしい きそく が できたら この ぶしょ の ルール は かわります か。 ケンジ: はい、 らいげつ から まいあさ はちじ に ちょうれい を する ことになります。",
        id: "Budi: Kalau peraturan baru terbit, apakah aturan divisi ini berubah? | Kenji: Ya, mulai bulan depan diputuskan bahwa setiap pagi pukul delapan diadakan apel pagi.",
        slots: [
          { target: "来月", opts: ["来月|らいげつ", "来年|らいねん", "先月|せんげつ", "先週|せんしゅう"] },
          { target: "する", opts: ["する|する", "して|して", "した|した", "しよう|しよう"] },
          { target: "ことになります", opts: ["ことになります|ことになります", "ことにします|ことにします", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "朝礼 を する ことになります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan bahwa setiap pagi pukul delapan diadakan apel pagi."
      }),
      buildN4Item({
        jp: "ユミ: アユさん、 みんな に 大切 な ご報告 が ある と 聞きました よ。 アユ: ええ、 実は おかげさまで 来年 結婚する ことになりました。",
        ro: "ユミ: アユさん、 みんな に たいせつ な ごほうこく が ある と ききました よ。 アユ: ええ、 じつは おかげさまで らいねん けっこんする ことになりました。",
        id: "Yumi: Ayu, saya dengar ada pengumuman penting untuk semuanya lho. | Ayu: Ya, sebenarnya berkat doa semuanya saya akan menikah tahun depan.",
        slots: [
          { target: "来年", opts: ["来年|らいねん", "来月|らいげつ", "今年|ことし", "去年|きょねん"] },
          { target: "結婚する", opts: ["結婚する|けっこんする", "結婚して|けっこんして", "結婚した|けっこんした", "結婚しよう|けっこんしよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "来年 結婚する ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya akan menikah tahun depan."
      }),
      buildN4Item({
        jp: "たけし: ケンジさん は 近い うち に 新しい 家 を 建てます か。 ケンジ: はい、 家族 も 応援 して くれて 今年 家 を 建てる ことになりました。",
        ro: "たけし: ケンジさん は ちかい うち に あたらしい いえ を たてます か。 ケンジ: はい、 かぞく も おうえん して くれて ことし いえ を たてる ことになりました。",
        id: "Takeshi: Kenji apakah dalam waktu dekat akan membangun rumah baru? | Kenji: Ya, keluarga juga mendukung sehingga kami akan membangun rumah tahun ini.",
        slots: [
          { target: "建てます", opts: ["建てます|たてます", "務めます|つとめます", "慣れます|なれます", "終えます|おえます"] },
          { target: "家", opts: ["家|いえ", "知事|ちじ", "出張|しゅっちょう", "仕事|しごと"] },
          { target: "建てることになりました", opts: ["建てることになりました|たてることになりました", "建てることにしました|たてることにしました", "建てたばかりです|たてたばかりです", "建てるところです|たてるところです"] }
        ],
        u: "今年 家 を 建てることになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "akan membangun rumah tahun ini."
      }),
      buildN4Item({
        jp: "さくら: 来月 から ブディさん が この 会社 の 社長 を 務めます ね！ ブディ: はい、 みな さん の 助け で 社長 を 務める ことになりました。",
        ro: "さくら: らいげつ から ブディさん が この かいしゃ の しゃちょう を つとめます ね！ ブディ: はい、 みな さん の たすけ で しゃちょう を つとめる ことになりました。",
        id: "Sakura: Mulai bulan depan Budi akan bertugas sebagai Presiden Direktur perusahaan ini ya! | Budi: Ya, berkat bantuan semuanya saya akan bertugas sebagai Presiden Direktur.",
        slots: [
          { target: "務めます", opts: ["務めます|つとめます", "建てます|たてます", "増えます|ふえます", "教えます|おしえます"] },
          { target: "務める", opts: ["務める|つとめる", "務めて|つとめて", "務めた|つとめた", "務めよう|つとめよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "しまいました|しまいました"] }
        ],
        u: "社長 を 務める ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya akan bertugas sebagai presiden direktur."
      }),
      buildN4Item({
        jp: "リナ: なぜ 結婚 は 自分 で 決めた のに 「ことになりました」 と 言います か。 シタ: 自慢 に 見えない ように 控えめ に 表す ため です。",
        ro: "リナ: なぜ けっこん は じぶん で きめた のに 「ことになりました」 と いいます か。 シタ: じまん に みえない ように ひかえめ に あらわす ため です。",
        id: "Rina: Mengapa pernikahan padahal diputuskan sendiri tetapi diucapkan memakai 'koto ni narimashita'? | Sita: Agar tidak terkesan pamer sehingga diungkapkan secara rendah hati.",
        slots: [
          { target: "決めた", opts: ["決める|きめる", "決めて|きめて", "決めた|きめた", "決めよう|きめよう"] },
          { target: "見えない", opts: ["見える|みえる", "見えない|みえない", "見えた|みえた", "見る|みる"] },
          { target: "表す", opts: ["表す|あらわす", "表して|あらわして", "表した|あらわした", "表そう|あらわそう"] }
        ],
        u: "控えめ に 表す ため です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diungkapkan secara rendah hati."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 全然 タバコ を 吸って いません ね。 ケンジ: はい、 健康 と 家族 の ため に もう タバコ を 吸わない ことにしました。",
        ro: "ブディ: ケンジさん、 最近 ぜんぜん タバコ を すって いません ね。 ケンジ: はい、 けんこう と かぞく の ため に もう タバコ を すわない ことにしました。",
        id: "Budi: Kenji, belakangan ini kamu sama sekali tidak merokok ya. | Kenji: Ya, demi kesehatan dan keluarga saya sudah memutuskan untuk tidak merokok lagi.",
        slots: [
          { target: "吸って", opts: ["吸う|すう", "吸って|すって", "吸った|すった", "吸わない|すわない"] },
          { target: "吸わない", opts: ["吸う|すう", "吸わない|すわない", "吸った|すった", "吸おう|すおう"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "タバコ を 吸わない ことにしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk tidak merokok"
      }),
      buildN4Item({
        jp: "アユ: ユミさん の 来月 の 大阪 出張 は 自分 で 希望 した の です か。 ユミ: いいえ、 部長 が 決めた ので 急 に 行く ことになりました。",
        ro: "アユ: ユミさん の らいげつ の おおさか しゅっちょう は じぶん で きぼう した の です か。 ユミ: いいえ、 ぶちょう が きめた ので きゅう に いく ことになりました。",
        id: "Ayu: Perjalanan dinas Osaka untuk Yumi bulan depan apakah atas keinginan sendiri? | Yumi: Tidak, karena kepala bagian yang memutuskan jadi mendadak diputuskan saya pergi.",
        slots: [
          { target: "来月", opts: ["来月|らいげつ", "来年|らいねん", "先月|せんげつ", "去年|きょねん"] },
          { target: "出張", opts: ["出張|しゅっちょう", "仕事|しごと", "家|いえ", "知事|ちじ"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "おきました|おきました"] }
        ],
        u: "急 に 行く ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mendadak diputuskan saya pergi."
      }),
      buildN4Item({
        jp: "たけし: 毎日 元気 に 働く ため に 何 か 決めた こと は あります か。 さくら: はい、 今日 から 毎朝 三十分 公園 を 走る ことにします！",
        ro: "たけし: まいにち げんき に はたらく ため に なに か きめた こと は あります か。 さくら: はい、 きょう から まいあさ さんじゅっぷん こうえん を はしる ことにします！",
        id: "Takeshi: Demi bekerja sehat setiap hari, apakah ada hal yang sudah kamu putuskan? | Sakura: Ya, mulai hari ini saya memutuskan untuk berlari tiga puluh menit di taman setiap pagi!",
        slots: [
          { target: "働く", opts: ["働く|はたらく", "働いて|はたらいて", "働いた|はたらいた", "働こう|はたらこう"] },
          { target: "走る", opts: ["走る|はしる", "走って|はしって", "走った|はしった", "走ろう|はしろう"] },
          { target: "ことにします", opts: ["ことにします|ことにします", "ことになります|ことになります", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "毎朝 三十分 公園 を 走る ことにします！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk berlari tiga puluh menit di taman setiap pagi!"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ケンジ: ブディさん は 自分 の 将来 を 考えて 仕事 を やめる ことにしました か。 ブディ: はい、 新しい 勉強 に 集中 する ため です。",
        ro: "ケンジ: ブディさん は じぶん の しょうらい を かんがえて しごと を やめる ことにしました か。 ブディ: はい、 あたらしい べんきょう に しゅうちゅう する ため です。",
        id: "Kenji: Apakah Budi memikirkan masa depan sendiri lalu memutuskan untuk berhenti kerja? | Budi: Ya, demi fokus pada pelajaran baru.",
        slots: [
          { target: "仕事", opts: ["仕事|しごと", "家|いえ", "出張|しゅっちょう", "知事|ちじ"] },
          { target: "やめる", opts: ["やめる|やめる", "やめて|やめて", "やめた|やめた", "やめよう|やめよう"] },
          { target: "ことにしました", opts: ["ことにしました|ことにしました", "ことになりました|ことになりました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "仕事 を やめる ことにしました か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk berhenti kerja?"
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 夜 遅い とき の 健康 の ため に 何 を 決めました か。 たけし: 夜 八時 以降 は 甘い お菓子 を 食べない ことにします。",
        ro: "さくら: たけしさん、 よる おそい とき の けんこう の ため に なに を きめました か。 たけし: よる はちじ いこう は あまい おかし を たべない ことにします。",
        id: "Sakura: Takeshi, demi kesehatan di malam hari apa yang sudah kamu putuskan? | Takeshi: Setelah jam delapan malam saya memutuskan untuk tidak makan kue manis.",
        slots: [
          { target: "甘い", opts: ["甘い|あまい", "辛い|からい", "寒い|さむい", "重い|おもい"] },
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べた|たべた", "食べよう|たべよう"] },
          { target: "ことにします", opts: ["ことにします|ことにします", "ことになります|ことになります", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "甘い お菓子 を 食べない ことにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memutuskan untuk tidak makan kue manis."
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 来月 の 会議 で 誰 が 発表 する か 決まりました か。 ユミ: はい、 上司 の 指示 で 私 が ジャカルタ に 行く ことになりました。",
        ro: "リナ: ユミさん、 らいげつ の かいぎ で だれ が はっぴょう する か きまりました か。 ユミ: はい、 じょうし の しじ で わたし が ジャカルタ に いく ことになりました。",
        id: "Rina: Yumi, sudah diputuskan siapa yang presentasi di rapat bulan depan? | Yumi: Ya, atas instruksi atasan, diputuskan bahwa saya akan pergi ke Jakarta.",
        slots: [
          { target: "来月", opts: ["来月|らいげつ", "来年|らいねん", "先月|せんげつ", "去年|きょねん"] },
          { target: "行く", opts: ["行く|いく", "行って|いって", "行った|いった", "行こう|いこう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "おきました|おきました"] }
        ],
        u: "私 が ジャカルタ に 行く ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "diputuskan bahwa saya akan pergi ke jakarta."
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 昨日 の お祝い の 席 で 何 を 報告 しました か。 シタ: 家族 の 応援 を 受けて、 家 を 建てる ことになりました と 伝えました。",
        ro: "ブディ: シタさん、 きのう の おいわい の せき で なに を ほうこく しました か。 シタ: かぞく の おうえん を うけて、 いえ を たてる ことになりました と つたえました。",
        id: "Budi: Sita, di acara syukuran kemarin apa yang kamu laporkan? | Sita: Saya menyampaikan bahwa dengan dukungan keluarga, kami akan membangun rumah.",
        slots: [
          { target: "家", opts: ["家|いえ", "知事|ちじ", "出張|しゅっちょう", "仕事|しごと"] },
          { target: "建てる", opts: ["建てる|たてる", "建てて|たてて", "建てた|たてた", "建てよう|たてよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "家 を 建てる ことになりました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kami akan membangun rumah"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん が 新しい 工場 の 社長 を 務める の です か。 ケンジ: はい、 本社 の 決定 で 来年 から 社長 を 務める ことになりました。",
        ro: "アユ: ケンジさん が あたらしい こうじょう の しゃちょう を つとめる の です か。 ケンジ: はい、 ほんしゃ の けってい で らいねん から しゃちょう を つとめる ことになりました。",
        id: "Ayu: Apakah Kenji yang akan bertugas sebagai Presiden Direktur pabrik baru? | Kenji: Ya, atas keputusan kantor pusat, mulai tahun depan diputuskan saya akan bertugas sebagai Presiden Direktur.",
        slots: [
          { target: "来年", opts: ["来年|らいねん", "来月|らいげつ", "今年|ことし", "去年|きょねん"] },
          { target: "務める", opts: ["務める|つとめる", "務めて|つとめて", "務めた|つとめた", "務めよう|つとめよう"] },
          { target: "ことになりました", opts: ["ことになりました|ことになりました", "ことにしました|ことにしました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "来年 から 社長 を 務める ことになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai tahun depan diputuskan saya akan bertugas sebagai presiden direktur."
      })
    ],

    tips: [
      {
        title: "1. Keputusan Pribadi: KK(Kamus/Nai) + ことにします / しました (N4-042)",
        content: "Menunjukkan perbuatan yang DIPUTUSKAN OLEH PELAKU SENDIRI atas inisiatif atau wewenangnya (sering memakai bentuk lampau 〜ことにしました saat memberitahu orang lain):\n\n• 今年、インドネシアに帰ることにしました (Memutuskan pulang ke Indonesia)\n• 仕事をやめることにしました / 日本で勉強することにしました\n• Bentuk negatif (Nai) → お酒を飲まないことにします / タバコを吸わないことにしました."
      },
      {
        title: "2. Keputusan Pihak Lain / Eksternal: KK(Kamus/Nai) + ことになります / なりました",
        content: "Menunjukkan hal yang DIPUTUSKAN OLEH ORANG LAIN atau FAKTA EKSTERNAL (kontrak, atasan, peraturan, peluang) di luar kendali penuh pelaku:\n\n• 来月、仕事でジャカルタに行くことになりました (Ditugaskan kantor)\n• 今年、インドネシアに帰ることになりました (Karena kontrak habis / lulus)\n• 契約や規則 → 来月から毎朝八時に朝礼をすることになります."
      },
      {
        title: "3. Ekspresi Rendah Hati Khas Jepang: 〜ことになりました",
        content: "Untuk kabar bahagia atau kesuksesan (walaupun sebenarnya hasil keputusan/usaha pelaku sendiri), orang Jepang lebih memilih 〜ことになりました agar terlihat RENDAH HATI dan menghargai dukungan sekitar (tidak pamer/GR):\n\n• 来年、結婚することになりました (Akan menikah tahun depan)\n• 家を建てることになりました (Kami akan membangun rumah)\n• 社長を務めることになりました (Akan bertugas sebagai Presiden Direktur)."
      }
    ]
  },

  day29: {
    hafalan: [
      { k: "ようにします", r: "ようにします", a: "berusaha agar ... / membiasakan ..." },
      { k: "ようにしています", r: "ようにしています", a: "sedang berusaha membiasakan diri ..." },
      { k: "ようにしてください", r: "ようにしてください", a: "tolong usahakan agar ... (halus)" },
      { k: "ようになります", r: "ようになります", a: "lama-lama menjadi bisa / terbiasa ..." },
      { k: "ようになりました", r: "ようになりました", a: "sudah menjadi bisa / mulai terbiasa ..." },
      { k: "内容", r: "ないよう", a: "isi / materi" },
      { k: "毎週末", r: "まいしゅうまつ", a: "setiap akhir pekan" },
      { k: "運動します", r: "うんどうします", a: "berolahraga" },
      { k: "ちゃんと", r: "ちゃんと", a: "dengan baik / sungguh-sungguh" },
      { k: "揚げ物", r: "あげもの", a: "gorengan" },
      { k: "チェック", r: "チェック", a: "pengecekan / cek" },
      { k: "企業", r: "きぎょう", a: "perusahaan" },
      { k: "大学生", r: "だいがくせい", a: "mahasiswa" },
      { k: "テニス", r: "テニス", a: "tenis" },
      { k: "リハビリ", r: "リハビリ", a: "rehabilitasi" },
      { k: "おかげで", r: "おかげで", a: "berkat ..." },
      { k: "少しずつ", r: "すこしずつ", a: "sedikit demi sedikit" },
      { k: "話せる", r: "はなせる", a: "bisa berbicara (potensial 話す)" },
      { k: "乗れる", r: "のれる", a: "bisa naik / mengendarai (potensial 乗る)" },
      { k: "努力します", r: "どりょくします", a: "berusaha keras / berupaya" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ブディさん、 昨日 は 夜遅く まで 起きて いました ね。 ブディ: ええ、 明日 朝早い ので 今日 は 早く 寝る ようにします。",
        ro: "ユミ: ブディさん、 きのう は よるおそく まで おきて いました ね。 ブディ: ええ、 あした あさはやい ので きょう は はやく ねる ようにします。",
        id: "Yumi: Budi, kemarin kamu bangun sampai larut malam ya. | Budi: Ya, karena besok pagi harus berangkat awal, hari ini saya akan berusaha tidur cepat.",
        slots: [
          { target: "早く", opts: ["早く|はやく", "遅く|おそく", "高く|たかく", "強く|つよく"] },
          { target: "寝る", opts: ["寝る|ねる", "寝て|ねて", "寝た|ねた", "寝よう|ねよう"] },
          { target: "ようにします", opts: ["ようにします|ようにします", "ようになります|ようになります", "ことにします|ことにします", "ばかりです|ばかりです"] }
        ],
        u: "今日 は 早く 寝る ようにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini saya akan berusaha tidur cepat."
      }),
      buildN4Item({
        jp: "ケンジ: アユさん、 来週 の 小テスト の 準備 は 順調 です か。 アユ: はい、 今週 の 日曜日 は 日本語 を 勉強する ようにします。",
        ro: "ケンジ: アユさん、 らいしゅう の しょうテスト の じゅんび は じゅんちょう です か。 アユ: はい、 こんしゅう の にちようび は にほんご を べんきょうする ようにします。",
        id: "Kenji: Ayu, persiapan kuis minggu depan apakah berjalan lancar? | Ayu: Ya, hari Minggu minggu ini saya akan usahakan untuk belajar bahasa Jepang.",
        slots: [
          { target: "準備", opts: ["準備|じゅんび", "内容|ないよう", "企業|きぎょう", "出張|しゅっちょう"] },
          { target: "勉強する", opts: ["勉強する|べんきょうする", "勉強して|べんきょうして", "勉強した|べんきょうした", "勉強しよう|べんきょうしよう"] },
          { target: "ようにします", opts: ["ようにします|ようにします", "ようになります|ようになります", "ことになりました|ことになりました", "ところです|ところです"] }
        ],
        u: "日本語 を 勉強する ようにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "usahakan untuk belajar bahasa jepang."
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 今日 習った 文法 は とても 大切 だ そう です よ。 たけし: うん、 今日 の レッスン の 内容 を 忘れない ようにします。",
        ro: "さくら: たけしさん、 きょう ならった ぶんぽう は とても たいせつ だ そう です よ。 たけし: うん、 きょう の レッスン の ないよう を わすれない ようにします。",
        id: "Sakura: Takeshi, tata bahasa yang dipelajari hari ini katanya sangat penting lho. | Takeshi: Ya, saya akan berusaha agar tidak melupakan isi pelajaran hari ini.",
        slots: [
          { target: "内容", opts: ["内容|ないよう", "企業|きぎょう", "揚げ物|あげもの", "テニス|テニス"] },
          { target: "忘れない", opts: ["忘れる|わすれる", "忘れない|わすれない", "忘れた|わすれた", "忘れよう|わすれよう"] },
          { target: "ようにします", opts: ["ようにします|ようにします", "ようになります|ようになります", "ばかりです|ばかりです", "しまいます|しまいます"] }
        ],
        u: "内容 を 忘れない ようにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berusaha agar tidak melupakan isi pelajaran"
      }),
      buildN4Item({
        jp: "リナ: シタさん は 毎週 運動します か。 シタ: ええ、 健康 を 守る ため に 毎週末 運動する ようにしています。",
        ro: "リナ: シタさん は まいしゅう うんどうします か。 シタ: ええ、 けんこう を まもる ため に まいしゅうまつ うんどうする ようにしています。",
        id: "Rina: Apakah Sita berolahraga setiap minggu? | Sita: Ya, demi menjaga kesehatan setiap akhir pekan saya berusaha berolahraga.",
        slots: [
          { target: "運動します", opts: ["運動します|うんどうします", "努力します|どりょくします", "入社します|にゅうしゃします", "卒業します|そつぎょうします"] },
          { target: "毎週末", opts: ["毎週末|まいしゅうまつ", "毎年|まいとし", "昨晩|さくばん", "今日中に|きょうじゅうに"] },
          { target: "ようにしています", opts: ["ようにしています|ようにしています", "ようになっています|ようになっています", "ことにしています|ことにしています", "ばかりです|ばかりです"] }
        ],
        u: "毎週末 運動する ようにしています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap akhir pekan saya berusaha berolahraga."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今度 は 時間 を 遅れない ように 気をつけます ね。 ケンジ: はい、 これ から ちゃんと 約束 を 守る ようにします。",
        ro: "ブディ: ケンジさん、 こんど は じかん を おくれない ように きをつけます ね。 ケンジ: はい、 これ から ちゃんと やくそく を まもる ようにします。",
        id: "Budi: Kenji, kali ini saya akan berhati-hati agar tidak terlambat waktu ya. | Kenji: Ya, mulai sekarang saya akan berusaha memenuhi janji dengan baik.",
        slots: [
          { target: "ちゃんと", opts: ["ちゃんと|ちゃんと", "急に|きゅうに", "まだ|まだ", "たった今|たったいま"] },
          { target: "守る", opts: ["守る|まもる", "守って|まもって", "守った|まもった", "守ろう|まもろう"] },
          { target: "ようにします", opts: ["ようにします|ようにします", "ようになります|ようになります", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "ちゃんと 約束 を 守る ようにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berusaha memenuhi janji dengan baik."
      }),
      buildN4Item({
        jp: "アユ: たけしさん、 最近 朝 の 電車 に 間に合わない こと が あります ね。 たけし: すみません、 明日 から 遅刻 を しない ようにします。",
        ro: "アユ: たけしさん、 さいきん あさ の でんしゃ に まにあわない こと が あります ね。 たけし: すみません、 あした から ちこく を しない ようにします。",
        id: "Ayu: Takeshi, belakangan ini kamu ada kalanya tidak sempat naik kereta pagi ya. | Takeshi: Maaf, mulai besok saya akan berusaha agar tidak terlambat masuk.",
        slots: [
          { target: "間に合わない", opts: ["間に合う|まにあう", "間に合わない|まにあわない", "間に合った|まにあった", "間に合おう|まにあおう"] },
          { target: "しない", opts: ["する|する", "しない|しない", "した|した", "しよう|しよう"] },
          { target: "ようにします", opts: ["ようにします|ようにします", "ようになります|ようになります", "ばかりです|ばかりです", "しまいました|しまいました"] }
        ],
        u: "明日 から 遅刻 を しない ようにします。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai besok saya akan berusaha agar tidak terlambat masuk."
      }),
      buildN4Item({
        jp: "ユミ: ケンジさん は 昼ご飯 で お肉 の メニュー を 控えめ に しています ね。 ケンジ: 健康 の ため、 揚げ物 を あまり 食べない ようにしています。",
        ro: "ユミ: ケンジさん は ひるごはん で おにく の メニュー を ひかえめ に しています ね。 ケンジ: けんこう の ため、 あげもの を あまり たべない ようにしています。",
        id: "Yumi: Kenji di makan siang membatasi menu daging ya. | Kenji: Demi kesehatan, saya sedang berusaha tidak terlalu banyak makan gorengan.",
        slots: [
          { target: "揚げ物", opts: ["揚げ物|あげもの", "チェック|チェック", "テニス|テニス", "リハビリ|リハビリ"] },
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べた|たべた", "食べよう|たべよう"] },
          { target: "ようにしています", opts: ["ようにしています|ようにしています", "ようになっています|ようになっています", "ことにしています|ことにしています", "おいています|おいています"] }
        ],
        u: "揚げ物 を あまり 食べない ようにしています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang berusaha tidak terlalu banyak makan gorengan."
      }),
      buildN4Item({
        jp: "さくら: 明日 の 会議 は 何時 から 始まります か。 ブディ: 大切 な 打ち合わせ です から、 朝 九時 に 来る ようにしてください。",
        ro: "さくら: あした の かいぎ は なんじ から はじまります か。 ブディ: たいせつ な うちあわせ です から、 あさ くじ に くる ようにしてください。",
        id: "Sakura: Rapat besok mulai dari jam berapa? | Budi: Karena pertemuan penting, tolong usahakan datang pada jam sembilan pagi.",
        slots: [
          { target: "大切 な", opts: ["大切な|たいせつな", "大切だ|たいせつだ", "大切に|たいせつに", "大切の|たいせつの"] },
          { target: "来る", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ようにしてください", opts: ["ようにしてください|ようにしてください", "ようになりました|ようになりました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "朝 九時 に 来る ようにしてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong usahakan datang pada jam sembilan pagi."
      }),
      buildN4Item({
        jp: "リナ: 最近 朝 は 時間 が なくて 何 も 食べず に 出かけます。 シタ: 体 に よく ない です よ、 毎朝 朝食 を 取る ようにしてください。",
        ro: "リナ: さいきん あさ は じかん が なくて なに も たべず に でかけます。 シタ: からだ に よく ない です よ、 まいあさ ちょうしょく を とる ようにしてください。",
        id: "Rina: Belakangan pagi tidak ada waktu jadi saya keluar tanpa makan apa pun. | Sita: Tidak baik bagi tubuh lho, usahakan makan sarapan setiap pagi.",
        slots: [
          { target: "体", opts: ["体|からだ", "企業|きぎょう", "内容|ないよう", "部屋|へや"] },
          { target: "取る", opts: ["取る|とる", "取って|とって", "取った|とった", "取ろう|とろう"] },
          { target: "ようにしてください", opts: ["ようにしてください|ようにしてください", "ようにします|ようにします", "ようになります|ようになります", "ことにします|ことにします"] }
        ],
        u: "毎朝 朝食 を 取る ようにしてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "usahakan makan sarapan setiap pagi."
      }),
      buildN4Item({
        jp: "ケンジ: 書類 を 印刷 した あと すぐ お客さん へ 送って いい です か。 アユ: 送る 前 に 必ず チェック を 忘れない ようにしてください。",
        ro: "ケンジ: しょるい を いんさつ した あと すぐ おきゃくさん へ おくって いい です か。 アユ: おくる まえ に かならず チェック を わすれない ようにしてください。",
        id: "Kenji: Setelah mencetak dokumen apakah boleh langsung mengirimkannya ke tamu? | Ayu: Sebelum mengirim, tolong usahakan supaya tidak lupa mengecek.",
        slots: [
          { target: "チェック", opts: ["チェック|チェック", "テニス|テニス", "リハビリ|リハビリ", "プロジェクト|プロジェクト"] },
          { target: "忘れない", opts: ["忘れる|わすれる", "忘れない|わすれない", "忘れた|わすれた", "忘れよう|わすれよう"] },
          { target: "ようにしてください", opts: ["ようにしてください|ようにしてください", "ようになりました|ようになりました", "ことになります|ことになります", "ばかりです|ばかりです"] }
        ],
        u: "チェック を 忘れない ようにしてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong usahakan supaya tidak lupa mengecek."
      }),
      buildN4Item({
        jp: "たけし: 今日 は 初めて 一人 で プレゼン を するので 緊張 します。 さくら: 落ち着いて ゆっくり 話せば 失敗しない ようにしてください ね。",
        ro: "たけし: きょう は はじめて ひとり で プレゼン を するので きんちょう します。 さくら: おちついて ゆっくり はなせば しっぱいしない ようにしてください ね。",
        id: "Takeshi: Hari ini pertama kalinya presentasi sendirian jadi saya gugup. | Sakura: Jika tenang dan bicara pelan, tolong usahakan supaya tidak gagal ya.",
        slots: [
          { target: "落ち着いて", opts: ["落ち着く|おちつく", "落ち着いて|おちついて", "落ち着いた|おちついた", "落ち着こう|おちつこう"] },
          { target: "失敗しない", opts: ["失敗する|しっぱいする", "失敗しない|しっぱいしない", "失敗した|しっぱいした", "失敗しよう|しっぱいしよう"] },
          { target: "ようにしてください", opts: ["ようにしてください|ようにしてください", "ようになりました|ようになりました", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "失敗しない ようにしてください ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong usahakan supaya tidak gagal ya."
      }),
      buildN4Item({
        jp: "ユミ: ブディさん、 日本 の 生活 も もう 長く なりました ね。 ブディ: ええ、 でも 最近 インドネシア に 帰りたい と 思う ようになりました。",
        ro: "ユミ: ブディさん、 にほん の せいかつ も もう ながく なりました ね。 ブディ: ええ、 でも さいきん インドネシア に かえりたい と おもう ようになりました。",
        id: "Yumi: Budi, kehidupan di Jepang sudah menjadi lama ya. | Budi: Ya, tetapi akhir-akhir ini saya mulai berpikir ingin pulang ke Indonesia.",
        slots: [
          { target: "帰りたい", opts: ["帰る|かえる", "帰りたい|かえりたい", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "思う", opts: ["思う|おもう", "思って|おもって", "思った|おもった", "思おう|おもおう"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ことになりました|ことになりました", "ことにしました|ことにしました"] }
        ],
        u: "帰りたい と 思う ようになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai berpikir ingin pulang ke indonesia."
      }),
      buildN4Item({
        jp: "リナ: ケンジさん の お姉さん は 今 どんな 仕事 を して います か。 ケンジ: 去年 から 日本 企業 で 働く ようになりました。",
        ro: "リナ: ケンジさん の おねえさん は いま どんな しごと を して います か。 ケンジ: きょねん から にほん きぎょう で はたらく ようになりました。",
        id: "Rina: Kakak perempuan Kenji sekarang bekerja apa? | Kenji: Sejak tahun lalu beliau mulai bekerja di perusahaan Jepang.",
        slots: [
          { target: "企業", opts: ["企業|きぎょう", "内容|ないよう", "大学生|だいがくせい", "揚げ物|あげもの"] },
          { target: "働く", opts: ["働く|はたらく", "働いて|はたらいて", "働いた|はたらいた", "働こう|はたらこう"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ところです|ところです", "ばかりです|ばかりです"] }
        ],
        u: "日本 企業 で 働く ようになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai bekerja di perusahaan jepang."
      }),
      buildN4Item({
        jp: "アユ: ブディさん は 日本語 の 会話 が とても スムーズ です ね。 ブディ: おかげで 最近 日本語 について わかる ようになってきました。",
        ro: "アユ: ブディさん は にほんご の かいわ が とても スムーズ です ね。 ブディ: おかげで 最近 にほんご について わかる ようになってきました。",
        id: "Ayu: Percakapan bahasa Jepang Budi sangat lancar ya. | Budi: Berkat bantuannya belakangan ini saya mulai mengerti tentang bahasa Jepang.",
        slots: [
          { target: "おかげで", opts: ["おかげで|おかげで", "ために|ために", "ように|ように", "みたいに|みたいに"] },
          { target: "わかる", opts: ["わかる|わかる", "わかって|わかって", "わかった|わかった", "わからず|わからず"] },
          { target: "ようになってきました", opts: ["ようになってきました|ようになってきました", "ようにしてきました|ようにしてきました", "ことにしました|ことにしました", "ばかりです|ばかりです"] }
        ],
        u: "日本語 について わかる ようになってきました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai mengerti tentang bahasa jepang."
      }),
      buildN4Item({
        jp: "シタ: たけしさん は いつ から スポーツ を よく する ようになった ん です か。 たけし: 大学生 に なってから、 テニス を する ようになりました。",
        ro: "シタ: たけしさん は いつ から スポーツ を よく する ようになった ん です か。 たけし: だいがくせい に なってから、 テニス を する ようになりました。",
        id: "Sita: Takeshi sejak kapan mulai sering berolahraga? | Takeshi: Setelah menjadi mahasiswa, saya mulai bermain tenis.",
        slots: [
          { target: "大学生", opts: ["大学生|だいがくせい", "企業|きぎょう", "知事|ちじ", "主婦|しゅふ"] },
          { target: "テニス", opts: ["テニス|テニス", "リハビリ|リハビリ", "チェック|チェック", "揚げ物|あげもの"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ことにしました|ことにしました", "しまいました|しまいました"] }
        ],
        u: "テニス を する ようになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai bermain tenis."
      }),
      buildN4Item({
        jp: "さくら: 事故 で 入院 して いた おじいさん は 最近 どう です か。 ユミ: リハビリ の おかげで、 少しずつ 笑う ようになりました よ。",
        ro: "さくら: じこ で にゅういん して いた おじいさん は さいきん どう です か。 ユミ: リハビリ の おかげで、 すこしずつ わらう ようになりました よ。",
        id: "Sakura: Kakek yang dirawat di rumah sakit karena kecelakaan belakangan ini bagaimana? | Yumi: Berkat rehabilitasi, sedikit demi sedikit beliau mulai tertawa lho.",
        slots: [
          { target: "リハビリ", opts: ["リハビリ|リハビリ", "テニス|テニス", "チェック|チェック", "プロジェクト|プロジェクト"] },
          { target: "少しずつ", opts: ["少しずつ|すこしずつ", "ちゃんと|ちゃんと", "毎週末|まいしゅうまつ", "急に|きゅうに"] },
          { target: "笑う", opts: ["笑う|わらう", "笑って|わらって", "笑った|わらった", "笑おう|わらおう"] }
        ],
        u: "少しずつ 笑う ようになりました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedikit demi sedikit beliau mulai tertawa lho."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 最近 日本 の 友人 と の 会話 が とても 楽しそう です ね。 ブディ: はい、 やっと 日本語 が 話せる ようになりました！",
        ro: "ケンジ: ブディさん、 さいきん にほん の ゆうじん と の かいわ が とても たのしそう です ね。 ブディ: はい、 やっと にほんご が はなせる ようになりました！",
        id: "Kenji: Budi, belakangan ini percakapanmu dengan teman Jepang terlihat sangat seru ya. | Budi: Ya, akhirnya saya menjadi bisa berbicara dalam bahasa Jepang!",
        slots: [
          { target: "楽しそう", opts: ["楽しそう|たのしそう", "楽しい|たのしい", "楽しく|たのしく", "楽しかった|たのしかった"] },
          { target: "話せる", opts: ["話す|はなす", "話せる|はなせる", "話した|はなした", "話そう|はなそう"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ことにしました|ことにしました", "ばかりです|ばかりです"] }
        ],
        u: "やっと 日本語 が 話せる ようになりました！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "akhirnya saya menjadi bisa berbicara dalam bahasa jepang!"
      }),
      buildN4Item({
        jp: "リナ: アユさん は もう 通学 で バイク を 運転 できます か。 アユ: ええ、 練習 して やっと バイク に 乗れる ようになりました。",
        ro: "リナ: アユさん は もう つうがく で バイク を うんてん できます か。 アユ: ええ、 れんしゅう して やっと バイク に のれる ようになりました。",
        id: "Rina: Ayu apakah sudah bisa mengendarai motor untuk pergi ke kampus? | Ayu: Ya, setelah berlatih akhirnya saya menjadi bisa naik sepeda motor.",
        slots: [
          { target: "練習 して", opts: ["練習する|れんしゅうする", "練習して|れんしゅうして", "練習した|れんしゅうした", "練習しよう|れんしゅうしよう"] },
          { target: "乗れる", opts: ["乗る|のる", "乗れる|のれる", "乗った|のった", "乗ろう|のろう"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ことになりました|ことになりました", "ところです|ところです"] }
        ],
        u: "やっと バイク に 乗れる ようになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "akhirnya saya menjadi bisa naik sepeda motor."
      }),
      buildN4Item({
        jp: "たけし: 私 も 本当 に 日本語 が 上手 に なれます か。 ケンジ: 毎日 努力します か。 努力すれば 誰 でも できる ようになります。",
        ro: "たけし: わたし も ほんとう に にほんご が じょうず に なれます か。 ケンジ: まいにち どりょくします か。 どりょくすれば だれ でも できる ようになります。",
        id: "Takeshi: Apakah saya juga benar-benar bisa menjadi mahir berbahasa Jepang? | Kenji: Apakah kamu berusaha keras setiap hari? Jika berusaha maka siapa pun menjadi bisa.",
        slots: [
          { target: "努力します", opts: ["努力します|どりょくします", "運動します|うんどうします", "卒業します|そつぎょうします", "予約します|よやくします"] },
          { target: "できる", opts: ["する|する", "できる|できる", "した|した", "しよう|しよう"] },
          { target: "ようになります", opts: ["ようになります|ようになります", "ようにします|ようにします", "ことになります|ことになります", "ことにします|ことにします"] }
        ],
        u: "努力すれば 誰 でも できる ようになります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jika berusaha maka siapa pun menjadi bisa."
      }),
      buildN4Item({
        jp: "さくら: 来月 の 大会 に 向けて 毎日 公園 を 走って いる ん です ね。 ブディ: ええ、 毎日 練習すれば もっと 早く 走れる ようになります。",
        ro: "さくら: らいげつ の たいかい に むけて まいにち こうえん を はしって いる ん です ね。 ブディ: ええ、 まいにち れんしゅうすれば もっと はやく はしれる ようになります。",
        id: "Sakura: Menjelang lomba bulan depan kamu berlari di taman setiap hari ya. | Budi: Ya, kalau berlatih setiap hari akan menjadi bisa berlari lebih cepat.",
        slots: [
          { target: "練習すれば", opts: ["練習する|れんしゅうする", "練習して|れんしゅうして", "練習すれば|れんしゅうすれば", "練習した|れんしゅうした"] },
          { target: "走れる", opts: ["走る|はしる", "走れる|はしれる", "走った|はしった", "走ろう|はしろう"] },
          { target: "ようになります", opts: ["ようになります|ようになります", "ようにします|ようにします", "ことにします|ことにします", "ばかりです|ばかりです"] }
        ],
        u: "もっと 早く 走れる ようになります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menjadi bisa berlari lebih cepat."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ケンジ: 健康 を 保つ ため に 何 か 気をつけて いる こと は あります か。 ブディ: 毎週末 運動する し、 揚げ物 も 食べない ようにしています。",
        ro: "ケンジ: けんこう を たもつ ため に なに か きをつけて いる こと は あります か。 ブディ: まいしゅうまつ うんどうする し、 あげもの も たべない ようにしています。",
        id: "Kenji: Demi menjaga kesehatan apakah ada hal yang kamu perhatikan? | Budi: Setiap akhir pekan saya berolahraga dan sedang berusaha tidak makan gorengan.",
        slots: [
          { target: "毎週末", opts: ["毎週末|まいしゅうまつ", "昨晩|さくばん", "三年前|さんねんまえ", "十年前|じゅうねんまえ"] },
          { target: "揚げ物", opts: ["揚げ物|あげもの", "チェック|チェック", "内容|ないよう", "企業|きぎょう"] },
          { target: "ようにしています", opts: ["ようにしています|ようにしています", "ようになっています|ようになっています", "ことにしています|ことにしています", "ばかりです|ばかりです"] }
        ],
        u: "揚げ物 も 食べない ようにしています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang berusaha tidak makan gorengan."
      }),
      buildN4Item({
        jp: "さくら: 新しい アルバイト の 方 に 伝えたい 注意点 は あります か。 ユミ: はい、 遅刻 せず ちゃんと 挨拶 を する ようにしてください。",
        ro: "さくら: あたらしい アルバイト の かた に つたえたい ちゅういてん は あります か。 ユミ: はい、 ちこく せず ちゃんと あいさつ を する ようにしてください。",
        id: "Sakura: Apakah ada hal perhatian yang ingin disampaikan ke pekerja paruh waktu baru? | Yumi: Ya, jangan terlambat dan tolong usahakan menyapa dengan baik.",
        slots: [
          { target: "ちゃんと", opts: ["ちゃんと|ちゃんと", "急に|きゅうに", "あまり|あまり", "たった今|たったいま"] },
          { target: "する", opts: ["する|する", "して|して", "した|した", "しよう|しよう"] },
          { target: "ようにしてください", opts: ["ようにしてください|ようにしてください", "ようになりました|ようになりました", "ことになります|ことになります", "ばかりです|ばかりです"] }
        ],
        u: "ちゃんと 挨拶 を する ようにしてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong usahakan menyapa dengan baik."
      }),
      buildN4Item({
        jp: "リナ: 大学 に 入って から アユさん の 生活 は 変わりました か。 アユ: はい、 大学生 に なってから 毎日 自炊 を する ようになりました。",
        ro: "リナ: だいがく に はいって から アユさん の せいかつ は かわりました か。 アユ: はい、 だいがくせい に なってから まいにち じすい を する ようになりました。",
        id: "Rina: Sejak masuk universitas apakah hidup Ayu berubah? | Ayu: Ya, setelah menjadi mahasiswa saya mulai memasak sendiri setiap hari.",
        slots: [
          { target: "大学生", opts: ["大学生|だいがくせい", "企業|きぎょう", "知事|ちじ", "内容|ないよう"] },
          { target: "する", opts: ["する|する", "して|して", "した|した", "しよう|しよう"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ことになりました|ことになりました", "ところです|ところです"] }
        ],
        u: "毎日 自炊 を する ようになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai memasak sendiri setiap hari."
      }),
      buildN4Item({
        jp: "ブディ: シタさん は 漢字 の 読み書き が ずいぶん 速く なりました ね。 シタ: 毎日 少しずつ 書いた おかげで、 たくさん 読める ようになりました。",
        ro: "ブディ: シタさん は かんじ の よみかき が ずいぶん はやく なりました ね。 シタ: まいにち すこしずつ かいた おかげで、 たくさん よめる ようになりました。",
        id: "Budi: Membaca dan menulis Kanji Sita sudah menjadi sangat cepat ya. | Sita: Berkat menulis sedikit demi sedikit setiap hari, saya menjadi bisa membaca banyak.",
        slots: [
          { target: "少しずつ", opts: ["少しずつ|すこしずつ", "ちゃんと|ちゃんと", "毎週末|まいしゅうまつ", "たった今|たったいま"] },
          { target: "おかげで", opts: ["おかげで|おかげで", "ために|ために", "ばかりに|ばかりに", "ところに|ところに"] },
          { target: "ようになりました", opts: ["ようになりました|ようになりました", "ようにしました|ようにしました", "ことにしました|ことにしました", "ところです|ところです"] }
        ],
        u: "たくさん 読める ようになりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menjadi bisa membaca banyak."
      }),
      buildN4Item({
        jp: "たけし: 「早く 寝る ようにします」 と 「早く 寝る ようになります」 は 違います か。 ケンジ: 「します」 は 努力、 「なります」 は 変化 を 表します。",
        ro: "たけし: 「はやく ねる ようにします」 と 「はやく ねる ようになります」 は ちがいます か。 ケンジ: 「します」 は どりょく、 「なります」 は へんか を あらわします。",
        id: "Takeshi: Apakah 'hayaku neru yoo ni shimasu' dan 'hayaku neru yoo ni narimasu' berbeda? | Kenji: 'Shimasu' menyatakan usaha, sedangkan 'narimasu' menyatakan perubahan keadaan.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "同じ|おなじ", "慣れます|なれます", "増えます|ふえます"] },
          { target: "努力", opts: ["努力|どりょく", "内容|ないよう", "企業|きぎょう", "朝食|ちょうしょく"] },
          { target: "変化", opts: ["変化|へんか", "出張|しゅっちょう", "約束|やくそく", "宿題|しゅくだい"] }
        ],
        u: "変化 を 表します。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menyatakan perubahan keadaan."
      })
    ],

    tips: [
      {
        title: "1. Berusaha Mengubah Keadaan/Kebiasaan: KK(Kamus/Nai) + ようにします",
        content: "Menyatakan bahwa pelaku BERUSAHA atau memperhatikan agar keadaan/kebiasaan berubah sesuai niat:\n\n• Perubahan sementara → 今日は早く寝るようにします / 内容を忘れないようにします.\n• Kebiasaan berulang (〜ようにしています) → 毎週末運動するようにしています / 揚げ物をあまり食べないようにしています.\n• Negatif → 遅刻をしないようにします (berusaha agar tidak terlambat)."
      },
      {
        title: "2. Permintaan Halus: 'KK + ようにしてください' vs 'KK(Te) + ください'",
        content: "Meminta atau memerintah lawan bicara agar 'berusaha' melakukan/tidak melakukan sesuatu secara tidak langsung sehingga jauh lebih halus daripada 〜てください:\n\n• 朝9時に来てください (Datanglah jam 9 — langsung)\n• 朝9時に来るようにしてください (Tolong usahakan datang jam 9 — halus)\n• チェックを忘れないようにしてください / 失敗しないようにしてください."
      },
      {
        title: "3. Perubahan Bertahap & Potensial: KK + ようになります",
        content: "Aspek yang menunjukkan perubahan keadaan atau kemampuan yang lama-lama terwujud:\n\n• Perubahan kebiasaan/keadaan → 去年から日本企業で働くようになりました / 少しずつ笑うようになりました / わかるようになってきました.\n• Perubahan kemampuan (KK Potensial + ようになります) → 'menjadi bisa':\n  やっと日本語が話せるようになりました / バイクに乗れるようになりました / 努力すれば誰でもできるようになります."
      }
    ]
  },

  day30: {
    hafalan: [
      { k: "ことがあります", r: "ことがあります", a: "pernah ... (KK Ta) / terkadang ... (KK Kamus/Nai)" },
      { k: "ことがありません", r: "ことがありません", a: "belum pernah melakukan ... (KK Ta)" },
      { k: "行ったことがあります", r: "いったことがあります", a: "pernah pergi" },
      { k: "行ったことがありません", r: "いったことがありません", a: "belum pernah pergi" },
      { k: "食べたことがあります", r: "たべたことがあります", a: "pernah makan" },
      { k: "運転したことがあります", r: "うんてんしたことがあります", a: "pernah mengendarai" },
      { k: "会ったことがありません", r: "あったことがありません", a: "belum pernah bertemu" },
      { k: "泳いだことがありません", r: "およいだことがありません", a: "belum pernah berenang" },
      { k: "サーフィン", r: "サーフィン", a: "selancar / surfing" },
      { k: "たこ焼き", r: "たこやき", a: "takoyaki (bola gurita panggang)" },
      { k: "海", r: "うみ", a: "laut / pantai" },
      { k: "時々", r: "ときどき", a: "kadang-kadang" },
      { k: "象", r: "ぞう", a: "gajah" },
      { k: "襲います", r: "おそいます", a: "menyerang" },
      { k: "朝ご飯", r: "あさごはん", a: "sarapan pagi" },
      { k: "車", r: "くるま", a: "mobil" },
      { k: "あります", r: "あります", a: "ya, pernah / ada" },
      { k: "ありません", r: "ありません", a: "belum pernah / tidak ada" },
      { k: "食べないことがあります", r: "たべないことがあります", a: "terkadang tidak makan (KK Nai)" },
      { k: "休むことがあります", r: "やすむことがあります", a: "terkadang libur / tidak masuk (KK Kamus)" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: アユさん は インドネシア の 首都 の ジャカルタ に 行った こと が あります か。 アユ: はい、 先月 仕事 で ジャカルタ に 行った こと が あります。",
        ro: "ユミ: アユさん は インドネシア の しゅと の ジャカルタ に いった こと が あります か。 アユ: はい、 せんげつ しごと で ジャカルタ に いった こと が あります。",
        id: "Yumi: Ayu apakah kamu pernah pergi ke Jakarta ibu kota Indonesia? | Ayu: Ya, bulan lalu saya pernah pergi ke Jakarta untuk bekerja.",
        slots: [
          { target: "行った", opts: ["行く|いく", "行って|いって", "行った|いった", "行こう|いこう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ことにします|ことにします", "ばかりです|ばかりです"] },
          { target: "先月", opts: ["先月|せんげつ", "来月|らいげつ", "毎年|まいとし", "明日|あした"] }
        ],
        u: "ジャカルタ に 行った こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pernah pergi ke jakarta"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん は もう 長く 車 に 乗って います か。 ブディ: はい、 大学生 の ころ から 車 を 運転した こと が あります よ。",
        ro: "ケンジ: ブディさん は もう ながく くるま に のって います か。 ブディ: はい、 だいがくせい の ころ から くるま を うんてんした こと が あります よ。",
        id: "Kenji: Budi apakah sudah lama naik mobil? | Budi: Ya, sejak zaman mahasiswa saya sudah pernah mengendarai mobil lho.",
        slots: [
          { target: "車", opts: ["車|くるま", "海|うみ", "象|ぞう", "サーフィン|サーフィン"] },
          { target: "運転した", opts: ["運転する|うんてんする", "運転して|うんてんして", "運転した|うんてんした", "運転しよう|うんてんしよう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ところです|ところです", "つもりです|つもりです"] }
        ],
        u: "車 を 運転した こと が あります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pernah mengendarai mobil lho."
      }),
      buildN4Item({
        jp: "さくら: たけしさん は 海 の スポーツ が 好き です か。 たけし: ええ、 去年 の 夏 に バリ で サーフィン を した こと が あります。",
        ro: "さくら: たけしさん は うみ の スポーツ が すき です か。 たけし: ええ、 きょねん の なつ に バリ で サーフィン を した こと が あります。",
        id: "Sakura: Takeshi apakah suka olahraga laut? | Takeshi: Ya, musim panas tahun lalu saya pernah berselancar di Bali.",
        slots: [
          { target: "海", opts: ["海|うみ", "車|くるま", "象|ぞう", "朝ご飯|あさごはん"] },
          { target: "サーフィン", opts: ["サーフィン|サーフィン", "たこ焼き|たこやき", "テニス|テニス", "サッカー|サッカー"] },
          { target: "した", opts: ["する|する", "して|して", "した|した", "しよう|しよう"] }
        ],
        u: "バリ で サーフィン を した こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pernah berselancar di bali."
      }),
      buildN4Item({
        jp: "リナ: シタさん は 大阪 名物 の たこ焼き を 食べた こと が あります か。 シタ: いいえ、 ありません。 でも 今度 食べてみたいです。",
        ro: "リナ: シタさん は おおさか めいぶつ の たこやき を たべた こと が あります か。 シタ: いいえ、 ありません。 でも こんど たべてみたいです。",
        id: "Rina: Sita apakah kamu pernah makan takoyaki makanan khas Osaka? | Sita: Belum, belum pernah. Tapi lain kali ingin mencoba makan.",
        slots: [
          { target: "たこ焼き", opts: ["たこ焼き|たこやき", "揚げ物|あげもの", "お菓子|おかし", "刺身|さしみ"] },
          { target: "食べた", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べない|たべない"] },
          { target: "ありません", opts: ["ありません|ありません", "あります|あります", "います|います", "いません|いません"] }
        ],
        u: "たこ焼き を 食べた こと が あります か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "apakah kamu pernah makan takoyaki"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は 関西 の 料理 を 食べた こと が あります か。 ケンジ: はい、 あります。 大阪 で よく 食べました よ。",
        ro: "ブディ: ケンジさん は かんさい の りょうり を たべた こと が あります か。 ケンジ: はい、 あります。 おおさか で よく たべました よ。",
        id: "Budi: Kenji apakah pernah makan masakan daerah Kansai? | Kenji: Ya, pernah. Saya sering memakannya di Osaka lho.",
        slots: [
          { target: "食べた", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ところです|ところです", "ばかりです|ばかりです"] },
          { target: "あります", opts: ["あります|あります", "ありません|ありません", "います|います", "します|します"] }
        ],
        u: "はい、 あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ya, pernah."
      }),
      buildN4Item({
        jp: "アユ: ユミさん は もう 何回 か 海外 旅行 に 行きました か。 ユミ: シンガポール は あります が、 まだ 日本 に 行った こと が ありません。",
        ro: "アユ: ユミさん は もう なんかい か かいがい りょこう に いきました か。 ユミ: シンガポール は あります が、 まだ にほん に いった こと が ありません。",
        id: "Ayu: Yumi apakah sudah beberapa kali berwisata ke luar negeri? | Yumi: Singapura sih pernah, tetapi saya belum pernah pergi ke Jepang.",
        slots: [
          { target: "あります", opts: ["あります|あります", "ありません|ありません", "います|います", "します|します"] },
          { target: "行った", opts: ["行く|いく", "行って|いって", "行った|いった", "行かない|いかない"] },
          { target: "こと が ありません", opts: ["ことがありません|ことがありません", "ことがあります|ことがあります", "ことにします|ことにします", "ばかりです|ばかりです"] }
        ],
        u: "まだ 日本 に 行った こと が ありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum pernah pergi ke jepang."
      }),
      buildN4Item({
        jp: "たけし: さくらさん の 弟さん は 日本 の 友達 が います か。 さくら: いえ、 弟 は まだ 日本人 に 会った こと が ありません。",
        ro: "たけし: さくらさん の おとうとさん は にほん の ともだち が います か。 さくら: いえ、 おとうと は まだ にほんじん に あった こと が ありません。",
        id: "Takeshi: Adik laki-laki Sakura apakah punya teman orang Jepang? | Sakura: Tidak, adik belum pernah bertemu dengan orang Jepang.",
        slots: [
          { target: "友達", opts: ["友達|ともだち", "知事|ちじ", "主婦|しゅふ", "社長|しゃちょう"] },
          { target: "会った", opts: ["会う|あう", "会って|あって", "会った|あった", "会おう|あおう"] },
          { target: "こと が ありません", opts: ["ことがありません|ことがありません", "ことがあります|ことがあります", "ところです|ところです", "つもりです|つもりです"] }
        ],
        u: "日本人 に 会った こと が ありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum pernah bertemu dengan orang jepang."
      }),
      buildN4Item({
        jp: "リナ: 夏休み に みんな で きれいな ビーチ へ 行きませんか。 ブディ: いい です ね！ 実は まだ 海 で 泳いだ こと が ありません。",
        ro: "リナ: なつやすみ に みんな で きれいな ビーチ へ いきませんか。 ブディ: いい です ね！ じつは まだ うみ で およいだ こと が ありません。",
        id: "Rina: Libur musim panas nanti mau pergi ke pantai yang indah bersama semua? | Budi: Ide bagus! Sebenarnya saya belum pernah berenang di laut.",
        slots: [
          { target: "海", opts: ["海|うみ", "車|くるま", "倉庫|そうこ", "階段|かいだん"] },
          { target: "泳いだ", opts: ["泳ぐ|およぐ", "泳いで|およいで", "泳いだ|およいだ", "泳ごう|およごう"] },
          { target: "こと が ありません", opts: ["ことがありません|ことがありません", "ことがあります|ことがあります", "ばかりです|ばかりです", "ようです|ようです"] }
        ],
        u: "海 で 泳いだ こと が ありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum pernah berenang di laut."
      }),
      buildN4Item({
        jp: "ケンジ: シタさん は 冬 に 降る 本物 の 雪 に 触った こと が あります か。 シタ: いえ、 まだ 一度 も 雪 を 見た こと が ありません。",
        ro: "ケンジ: シタさん は ふゆ に ふる ほんもの の ゆき に さわった こと が あります か。 シタ: いえ、 まだ いちど も ゆき を みた こと が ありません。",
        id: "Kenji: Sita apakah pernah menyentuh salju asli yang turun di musim dingin? | Sita: Tidak, saya belum pernah sekali pun melihat salju.",
        slots: [
          { target: "触った", opts: ["触る|さわる", "触って|さわって", "触った|さわった", "触ろう|さわろう"] },
          { target: "見た", opts: ["見る|みる", "見て|みて", "見た|みた", "見よう|みよう"] },
          { target: "こと が ありません", opts: ["ことがありません|ことがありません", "ことがあります|ことがあります", "はずです|はずです", "らしいです|らしいです"] }
        ],
        u: "一度 も 雪 を 見た こと が ありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum pernah sekali pun melihat salju."
      }),
      buildN4Item({
        jp: "ユミ: ブディさん は 日本 へ 行ったら 何 に 乗りたい です か。 ブディ: 新幹線 に 乗った こと が ありません から、 ぜひ 乗りたい です。",
        ro: "ユミ: ブディさん は にほん へ いったら なに に のりたい です か。 ブディ: しんかんせん に のった こと が ありません から、 ぜひ のりたい です。",
        id: "Yumi: Budi kalau pergi ke Jepang ingin naik apa? | Budi: Karena belum pernah naik Shinkansen, saya ingin sekali menaikinya.",
        slots: [
          { target: "乗りたい", opts: ["乗る|のる", "乗りたい|のりたい", "乗った|のった", "乗ろう|のろう"] },
          { target: "乗った", opts: ["乗る|のる", "乗って|のって", "乗った|のった", "乗れる|のれる"] },
          { target: "こと が ありません", opts: ["ことがありません|ことがありません", "ことがあります|ことがあります", "ところです|ところです", "つもりです|つもりです"] }
        ],
        u: "新幹線 に 乗った こと が ありません",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum pernah naik shinkansen"
      }),
      buildN4Item({
        jp: "アユ: 「行った こと が あります」 と 「行く こと が あります」 は 同じ です か。 ケンジ: 「た」 は 経験、 「る」 は 時々 する 意味 です。",
        ro: "アユ: 「いった こと が あります」 と 「いく こと が あります」 は おなじ です か。 ケンジ: 「た」 は けいけん、 「る」 は ときどき する いみ です。",
        id: "Ayu: Apakah 'itta koto ga arimasu' dan 'iku koto ga arimasu' sama? | Kenji: Bentuk '-ta' bermakna pengalaman, sedangkan bentuk kamus '-ru' bermakna kadang-kadang terjadi.",
        slots: [
          { target: "同じ", opts: ["同じ|おなじ", "違う|ちがう", "簡単|かんたん", "複雑|ふくざつ"] },
          { target: "経験", opts: ["経験|けいけん", "予約|よやく", "運動|うんどう", "努力|どりょく"] },
          { target: "時々", opts: ["時々|ときどき", "いつも|いつも", "毎日|まいにち", "必ず|かならず"] }
        ],
        u: "時々 する 意味 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermakna kadang-kadang terjadi."
      }),
      buildN4Item({
        jp: "たけし: さくらさん は お昼ご飯 に よく あの 店 へ 行きます か。 さくら: いえ、 時々、 この レストラン で 食べること が あります。",
        ro: "たけし: さくらさん は おひるごはん に よく あの みせ へ いきます か。 さくら: いえ、 ときどき、 この レストラン で たべること が あります。",
        id: "Takeshi: Sakura apakah sering pergi ke kedai itu untuk makan siang? | Sakura: Tidak, kadang-kadang saya makan di restoran ini.",
        slots: [
          { target: "時々、", opts: ["時々|ときどき", "毎日|まいにち", "毎朝|まいあさ", "全部|ぜんぶ"] },
          { target: "食べること", opts: ["食べること|たべること", "食べたこと|たべたこと", "食べてこと|たべてこと", "食べようこと|たべようこと"] },
          { target: "あります", opts: ["あります|あります", "います|います", "します|します", "なります|なります"] }
        ],
        u: "時々、 この レストラン で 食べること が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kadang-kadang saya makan di restoran ini."
      }),
      buildN4Item({
        jp: "リナ: 動物園 や 森 の 中 の 象 は いつも おとなしい です か。 シタ: いえ、 怒る と 象 は 人 を 襲います し、 急に 襲う こと が あります。",
        ro: "リナ: どうぶつえん や もり の なか の ぞう は いつも おとなしい です か。 シタ: いえ、 おこる と ぞう は ひと を おそいます し、 きゅうに おそう こと が あります。",
        id: "Rina: Apakah gajah di kebun binatang atau di hutan selalu jinak? | Sita: Tidak, kalau marah gajah menyerang manusia, dan terkadang menyerang tiba-tiba.",
        slots: [
          { target: "象", opts: ["象|ぞう", "鳥|とり", "ネコ|ネコ", "コイ|コイ"] },
          { target: "襲います", opts: ["襲います|おそいます", "慣れます|なれます", "教えます|おしえます", "運びます|はこびます"] },
          { target: "襲う", opts: ["襲う|おそう", "襲って|おそって", "襲った|おそった", "襲おう|おそおう"] }
        ],
        u: "急に 襲う こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terkadang menyerang tiba-tiba."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は 毎日 欠かさず 朝ご飯 を 食べます か。 ケンジ: いえ、 朝 忙しい 日 は 朝ご飯 を 食べない こと が あります。",
        ro: "ブディ: ケンジさん は まいにち かかさず あさごはん を たべます か。 ケンジ: いえ、 あさ いそがしい ひ は あさごはん を たべない こと が あります。",
        id: "Budi: Kenji apakah setiap hari tidak pernah absen makan sarapan? | Kenji: Tidak, pada hari yang sibuk di pagi hari terkadang saya tidak makan sarapan.",
        slots: [
          { target: "忙しい", opts: ["忙しい|いそがしい", "楽しい|たのしい", "涼しい|すずしい", "優しい|やさしい"] },
          { target: "朝ご飯", opts: ["朝ご飯|あさごはん", "夕食|ゆうしょく", "たこ焼き|たこやき", "揚げ物|あげもの"] },
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "朝ご飯 を 食べない こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terkadang saya tidak makan sarapan."
      }),
      buildN4Item({
        jp: "ユミ: ケンさん は よく 会社 を 休みます か。 アユ: いいえ、 よく で は なくて、 彼 は 時々 会社 を 休む こと が あります。",
        ro: "ユミ: ケンさん は よく かいしゃ を やすみます か。 アユ: いいえ、 よく で は なくて、 かれ は ときどき かいしゃ を やすむ こと が あります。",
        id: "Yumi: Apakah Ken sering libur tidak masuk kantor? | Ayu: Tidak, bukan sering, melainkan dia kadang-kadang tidak masuk kerja.",
        slots: [
          { target: "よく", opts: ["よく|よく", "時々|ときどき", "ずっと|ずっと", "もう|もう"] },
          { target: "時々", opts: ["時々|ときどき", "よく|よく", "いつも|いつも", "必ず|かならず"] },
          { target: "休む", opts: ["休む|やすむ", "休んだ|やすんだ", "休んで|やすんで", "休もう|やすもう"] }
        ],
        u: "彼 は 時々 会社 を 休む こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia kadang-kadang tidak masuk kerja."
      }),
      buildN4Item({
        jp: "さくら: 「彼 は よく 会社 を 休む こと が あります」 は 変 です か。 ケンジ: はい、 よく 起こる こと に は 使いません。",
        ro: "さくら: 「かれ は よく かいしゃ を やすむ こと が あります」 は へん です か。 ケンジ: はい、 よく おこる こと に は つかいません。",
        id: "Sakura: Apakah kalimat 'kare wa yoku kaisha o yasumu koto ga arimasu' terdengar aneh? | Kenji: Ya, tidak dipakai untuk hal yang sering terjadi.",
        slots: [
          { target: "変", opts: ["変|へん", "普通|ふつう", "自然|しぜん", "大事|だいじ"] },
          { target: "起こる", opts: ["起こる|おこる", "起こって|おこって", "起こった|おこった", "起ころう|おころう"] },
          { target: "使いません", opts: ["使います|つかいます", "使いません|つかいません", "使った|つかった", "使える|つかえる"] }
        ],
        u: "よく 起こる こと に は 使いません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak dipakai untuk hal yang sering terjadi."
      }),
      buildN4Item({
        jp: "たけし: ブディさん は いつも 車 で 通勤 して います ね。 ブディ: ええ、 でも 天気 が いい 日 は 歩いて 行く こと が あります。",
        ro: "たけし: ブディさん は いつも くるま で つうきん して います ね。 ブディ: ええ、 でも てんき が いい ひ は あるいて いく こと が あります。",
        id: "Takeshi: Budi selalu pergi ke kantor naik mobil ya. | Budi: Ya, tetapi pada hari yang cuacanya cerah terkadang saya pergi berjalan kaki.",
        slots: [
          { target: "車", opts: ["車|くるま", "象|ぞう", "海|うみ", "サーフィン|サーフィン"] },
          { target: "行く", opts: ["行く|いく", "行った|いった", "行って|いって", "行こう|いこう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "つもりです|つもりです", "ところです|ところです"] }
        ],
        u: "歩いて 行く こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terkadang saya pergi berjalan kaki."
      }),
      buildN4Item({
        jp: "リナ: シタさん は テスト の 前日 も ぐっすり 眠れます か。 シタ: いいえ、 時々 緊張 して 夜 眠れない こと が あります よ。",
        ro: "リナ: シタさん は テスト の ぜんじつ も ぐっすり ねむれます か。 シタ: いいえ、 ときどき きんちょう して よる ねむれない こと が あります よ。",
        id: "Rina: Sita di hari sebelum ujian pun bisa tidur nyenyak? | Sita: Tidak, kadang-kadang karena gugup saya tidak bisa tidur malam lho.",
        slots: [
          { target: "時々", opts: ["時々|ときどき", "いつも|いつも", "必ず|かならず", "よく|よく"] },
          { target: "眠れない", opts: ["眠れる|ねむれる", "眠れない|ねむれない", "眠れた|ねむれた", "眠ろう|ねむろう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "夜 眠れない こと が あります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak bisa tidur malam lho."
      }),
      buildN4Item({
        jp: "アユ: ブディさん は 日本語 の 新聞 や 小説 を 読んだ こと が あります か。 ブディ: はい、 短い 物語 なら 読んだ こと が あります。",
        ro: "アユ: ブディさん は にほんご の しんぶん や しょうせつ を よんだ こと が あります か。 ブディ: はい、 みじかい ものがたり なら よんだ こと が あります。",
        id: "Ayu: Budi apakah pernah membaca koran atau novel bahasa Jepang? | Budi: Ya, kalau cerita pendek sih saya pernah membacanya.",
        slots: [
          { target: "読んだ", opts: ["読む|よむ", "読んで|よんで", "読んだ|よんだ", "読もう|よもう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ことにします|ことにします", "ばかりです|ばかりです"] },
          { target: "あります", opts: ["あります|あります", "ありません|ありません", "います|います", "します|します"] }
        ],
        u: "短い 物語 なら 読んだ こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kalau cerita pendek sih saya pernah membacanya."
      }),
      buildN4Item({
        jp: "ケンジ: みな さん は 日本 の 富士山 に 登った こと が あります か。 ユミ: いいえ、 まだ ありません が、 いつか 登ってみたいです！",
        ro: "ケンジ: みな さん は にほん の ふじさん に のぼった こと が あります か。 ユミ: いいえ、 まだ ありません が、 いつか のぼってみたいです！",
        id: "Kenji: Apakah kalian semua pernah mendaki Gunung Fuji di Jepang? | Yumi: Belum, belum pernah, tetapi suatu saat saya ingin mencoba mendaki!",
        slots: [
          { target: "登った", opts: ["登る|のぼる", "登って|のぼって", "登った|のぼった", "登ろう|のぼろう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ところです|ところです", "つもりです|つもりです"] },
          { target: "ありません", opts: ["ありません|ありません", "あります|あります", "いません|いません", "しません|しません"] }
        ],
        u: "富士山 に 登った こと が あります か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pernah mendaki gunung fuji di jepang?"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん は バリ へ 行った とき 何 を 体験 しました か。 ケンジ: きれい な 海 で サーフィン を した こと が あります。",
        ro: "ブディ: ケンジさん は バリ へ いった とき なに を たいけん しました か。 ケンジ: きれい な うみ で サーフィン を した こと が あります。",
        id: "Budi: Kenji waktu pergi ke Bali pengalaman apa yang kamu rasakan? | Kenji: Saya pernah berselancar di laut yang indah.",
        slots: [
          { target: "海", opts: ["海|うみ", "車|くるま", "象|ぞう", "朝ご飯|あさごはん"] },
          { target: "サーフィン", opts: ["サーフィン|サーフィン", "たこ焼き|たこやき", "テニス|テニス", "サッカー|サッカー"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ところです|ところです", "ばかりです|ばかりです"] }
        ],
        u: "海 で サーフィン を した こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pernah berselancar di laut yang indah."
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 本場 の 大阪 で たこ焼き を 食べた こと が あります か。 たけし: はい、 あります。 アツアツ で おいしかった です。",
        ro: "さくら: たけしさん、 ほんば の おおさか で たこやき を たべた こと が あります か。 たけし: はい、 あります。 アツアツ で おいしかった です。",
        id: "Sakura: Takeshi, apakah kamu pernah makan takoyaki di tempat asalnya Osaka? | Takeshi: Ya, pernah. Panas-panas dan enak lho.",
        slots: [
          { target: "たこ焼き", opts: ["たこ焼き|たこやき", "朝ご飯|あさごはん", "お菓子|おかし", "揚げ物|あげもの"] },
          { target: "食べた", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "あります", opts: ["あります|あります", "ありません|ありません", "います|います", "します|します"] }
        ],
        u: "はい、 あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ya, pernah."
      }),
      buildN4Item({
        jp: "リナ: アユさん、 ご両親 は 日本 に 行った こと が あります か。 アユ: いいえ、 まだ 日本 に 行った こと が ありません。",
        ro: "リナ: アユさん、 ごりょうしん は にほん に いった こと が あります か。 アユ: いいえ、 まだ にほん に いった こと が ありません。",
        id: "Rina: Ayu, apakah orang tuamu pernah pergi ke Jepang? | Ayu: Belum, beliau belum pernah pergi ke Jepang.",
        slots: [
          { target: "行った", opts: ["行く|いく", "行って|いって", "行った|いった", "行かない|いかない"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ところです|ところです", "つもりです|つもりです"] },
          { target: "こと が ありません", opts: ["ことがありません|ことがありません", "ことがあります|ことがあります", "ことにします|ことにします", "ばかりです|ばかりです"] }
        ],
        u: "まだ 日本 に 行った こと が ありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum pernah pergi ke jepang."
      }),
      buildN4Item({
        jp: "ケンジ: シタさん、 野生 の 象 は 危険 です か。 シタ: ええ、 驚かす と 人 を 襲う こと が あります から 気をつけて ください。",
        ro: "ケンジ: シタさん、 やせい の ぞう は きけん です か。 シタ: ええ、 おどろかす と ひと を おそう こと が あります から きをつけて ください。",
        id: "Kenji: Sita, apakah gajah liar berbahaya? | Sita: Ya, kalau dikejutkan terkadang menyerang manusia jadi tolong berhati-hati.",
        slots: [
          { target: "象", opts: ["象|ぞう", "鳥|とり", "ネコ|ネコ", "コイ|コイ"] },
          { target: "襲う", opts: ["襲う|おそう", "襲って|おそって", "襲った|おそった", "襲おう|おそおう"] },
          { target: "こと が あります", opts: ["ことがあります|ことがあります", "ことがありません|ことがありません", "ばかりです|ばかりです", "ところです|ところです"] }
        ],
        u: "人 を 襲う こと が あります",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terkadang menyerang manusia"
      }),
      buildN4Item({
        jp: "ユミ: ブディさん は 忙しい とき でも 朝ご飯 を 食べます か。 ブディ: 寝坊 した とき は、 時々 朝ご飯 を 食べない こと が あります。",
        ro: "ユミ: ブディさん は いそがしい とき でも あさごはん を たべます か。 ブディ: ねぼう した とき は、 ときどき あさごはん を たべない こと が あります。",
        id: "Yumi: Budi walau sedang sibuk pun tetap makan sarapan? | Budi: Kalau kesiangan, kadang-kadang saya tidak makan sarapan.",
        slots: [
          { target: "時々", opts: ["時々|ときどき", "よく|よく", "いつも|いつも", "必ず|かならず"] },
          { target: "朝ご飯", opts: ["朝ご飯|あさごはん", "夕食|ゆうしょく", "たこ焼き|たこやき", "サーフィン|サーフィン"] },
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "時々 朝ご飯 を 食べない こと が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kadang-kadang saya tidak makan sarapan."
      })
    ],

    tips: [
      {
        title: "1. Menyatakan Pengalaman: KK(Ta) + ことがあります / ことがありません (N4-044)",
        content: "Menyatakan pengalaman yang PERNAH atau BELUM PERNAH dilakukan (wajib pakai KK Bentuk Biasa Lampau / ~た):\n\n• Pernah → ジャカルタに行ったことがあります / 車を運転したことがあります / バリでサーフィンをしたことがあります。\n• Belum pernah → 日本に行ったことがありません / 日本人に会ったことがありません / 海で泳いだことがありません。"
      },
      {
        title: "2. Cara Menjawab Pertanyaan Pengalaman",
        content: "Jika ditanya 'KK(〜た) + ことがありますか':\n\n• A: たこ焼きを食べたことがありますか。\n• B: ✔️ はい、あります (Ya, pernah) / ✔️ いいえ、ありません (Belum, belum pernah)."
      },
      {
        title: "3. Pelajaran Tambahan (Level N3): KK(Kamus/Nai) + ことがあります = 'Terkadang'",
        content: "Jika memakai KK Bentuk KAMUS atau NAI (bukan ~た), maknanya berubah menjadi 'TERKADANG / sesekali terjadi':\n\n• 時々、このレストランで食べることがあります / 象は人を襲うことがあります / 朝ご飯を食べないことがあります。\n\n⚠️ TIDAK untuk hal yang SERING terjadi:\n❌ 彼はよく会社を休むことがあります。\n✔️ 彼は時々会社を休むことがあります。"
      }
    ]
  },

  day31: {
    hafalan: [
      { k: "もう食べました", r: "もうたべました", a: "sudah makan (もう + KK lampau)" },
      { k: "まだです", r: "まだです", a: "belum (jawaban singkat belum melakukan)" },
      { k: "暗い", r: "くらい", a: "gelap (KS-i)" },
      { k: "暗くありません", r: "くらくありません", a: "belum / tidak gelap" },
      { k: "暑くありません", r: "あつくありません", a: "belum / tidak panas" },
      { k: "初心者", r: "しょしんしゃ", a: "pemula" },
      { k: "学生", r: "がくせい", a: "siswa / pelajar" },
      { k: "大臣", r: "だいじん", a: "menteri" },
      { k: "好きではありません", r: "すきではありません", a: "belum / tidak suka" },
      { k: "ではありません", r: "ではありません", a: "bukan / belum menjadi ... (KB / KS-na)" },
      { k: "食べていません", r: "たべていません", a: "belum makan (KK Bentuk Te + いません)" },
      { k: "使っています", r: "つかっています", a: "sedang memakai" },
      { k: "使っていません", r: "つかっていません", a: "belum / tidak memakai" },
      { k: "来ていません", r: "きていません", a: "belum datang (KK Te + いません)" },
      { k: "日程", r: "にってい", a: "jadwal / agenda" },
      { k: "決まっていません", r: "きまっていません", a: "belum diputuskan / ditentukan" },
      { k: "決まります", r: "きまります", a: "diputuskan / ditetapkan (intransitif)" },
      { k: "映画", r: "えいが", a: "film" },
      { k: "副詞", r: "ふくし", a: "kata keterangan (adverbia)" },
      { k: "います", r: "います", a: "masih ada / berada (tanpa bentuk ています)" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: アユさん、 お昼 は もう 食べました か。 アユ: いいえ、 まだです。 ケンジさん は もう食べました よ。",
        ro: "ユミ: アユさん、 おひる は もう たべました か。 アユ: いいえ、 まだです。 ケンジさん は もうたべました よ。",
        id: "Yumi: Ayu apakah sudah makan siang? | Ayu: Belum, belum makan. Kenji sudah makan lho.",
        slots: [
          { target: "もう", opts: ["もう|もう", "まだ|まだ", "よく|よく", "時々|ときどき"] },
          { target: "まだです", opts: ["まだです|まだです", "もうです|もうです", "いません|いません", "あります|あります"] },
          { target: "もう食べました", opts: ["もう食べました|もうたべました", "まだ食べます|まだたべます", "もう食べます|もうたべます", "まだ食べました|まだたべました"] }
        ],
        u: "いいえ、 まだです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum, belum makan."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 もう あの 新しい 映画 を 見ました か。 ブディ: はい、 先週 見ました よ。 シタさん は まだです。",
        ro: "ケンジ: ブディさん、 もう あの あたらしい えいが を みました か。 ブディ: はい、 せんしゅう みました よ。 シタさん は まだです。",
        id: "Kenji: Budi apakah sudah menonton film baru itu? | Budi: Ya, saya sudah menontonnya minggu lalu lho. Sita belum.",
        slots: [
          { target: "もう", opts: ["もう|もう", "まだ|まだ", "ちょうど|ちょうど", "ずっと|ずっと"] },
          { target: "映画", opts: ["映画|えいが", "日程|にってい", "大臣|だいじん", "副詞|ふくし"] },
          { target: "見ました", opts: ["見ます|みます", "見ました|みました", "見ています|みています", "見ません|みません"] }
        ],
        u: "もう あの 新しい 映画 を 見ました か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah menonton film baru itu?"
      }),
      buildN4Item({
        jp: "さくら: 「食べました」 と 「もう 食べました」 は どう 違います か。 ケンジ: 「もう」 という 副詞 を つける と 完了 が はっきり します。",
        ro: "さくら: 「たべました」 と 「もう たべました」 は どう ちがいます か。 ケンジ: 「もう」 という ふくし を つける と かんりょう が はっきり します。",
        id: "Sakura: Apa bedanya 'tabemashita' dan 'moo tabemashita'? | Kenji: Jika menambahkan kata keterangan 'moo', penyelesaiannya menjadi jelas.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "決まります|きまります", "慣れます|なれます", "増えます|ふえます"] },
          { target: "副詞", opts: ["副詞|ふくし", "映画|えいが", "初心者|しょしんしゃ", "学生|がくせい"] },
          { target: "つける", opts: ["つける|つける", "つけて|つけて", "つけた|つけた", "つけない|つけない"] }
        ],
        u: "副詞 を つける と 完了 が はっきり します。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menambahkan kata keterangan 'moo', penyelesaiannya menjadi jelas."
      }),
      buildN4Item({
        jp: "たけし: 朝 の 五時 です が、 外 は もう 明るく なりました か。 リナ: いえ、 まだ 暗い です し、 部屋 も まだ 少し 暑い です。",
        ro: "たけし: あさ の ごじ です が、 そと は もう あかるく なりました か。 リナ: いえ、 まだ くらい です し、 へや も まだ すこし あつい です。",
        id: "Takeshi: Sudah pukul lima pagi, apakah di luar sudah menjadi terang? | Rina: Tidak, masih gelap dan kamarnya juga masih agak panas.",
        slots: [
          { target: "明るく", opts: ["明るい|あかるい", "明るく|あかるく", "暗く|くらく", "暑く|あつく"] },
          { target: "暗い", opts: ["暗い|くらい", "明るい|あかるい", "寒い|さむい", "遠い|とおい"] },
          { target: "暑い", opts: ["暑い|あつい", "寒い|さむい", "暗い|くらい", "痛い|いたい"] }
        ],
        u: "まだ 暗い です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "masih gelap"
      }),
      buildN4Item({
        jp: "アユ: ユミさん は 今 も その 古い アニメ が 好き です か。 ユミ: ええ、 今 でも まだ 好き です し、 見る と まだ 幸せ です。",
        ro: "アユ: ユミさん は いま も その ふるい アニメ が すき です か。 ユミ: ええ、 いま でも まだ すき です し、 みる と まだ しあわせ です。",
        id: "Ayu: Yumi apakah sekarang juga menyukai anime lama itu? | Yumi: Ya, sekarang pun masih suka dan kalau menontonnya masih bahagia.",
        slots: [
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "さっき|さっき", "ずっと|ずっと"] },
          { target: "好き", opts: ["好き|すき", "嫌い|きらい", "苦手|にがて", "大切|たいせつ"] },
          { target: "幸せ", opts: ["幸せ|しあわせ", "親切|しんせつ", "真面目|まじめ", "静か|しずか"] }
        ],
        u: "まだ 好き です し、 見る と まだ 幸せ です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "masih suka dan kalau menontonnya masih bahagia."
      }),
      buildN4Item({
        jp: "ブディ: シタさん の お兄さん は もう 会社員 に なりました か。 シタ: いえ、 兄 は まだ 学生 です。 私 も 日本語 は まだ 初心者 です。",
        ro: "ブディ: シタさん の おにいさん は もう かいしゃいん に なりました か。 シタ: いえ、 あに は まだ がくせい です。 わたし も にほんご は まだ しょしんしゃ です。",
        id: "Budi: Kakak laki-laki Sita apakah sudah menjadi pegawai perusahaan? | Sita: Tidak, kakak masih siswa. Saya juga masih pemula dalam bahasa Jepang.",
        slots: [
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "急に|きゅうに", "ちょうど|ちょうど"] },
          { target: "学生", opts: ["学生|がくせい", "大臣|だいじん", "社長|しゃちょう", "主婦|しゅふ"] },
          { target: "初心者", opts: ["初心者|しょしんしゃ", "弁護士|べんごし", "看護師|かんごし", "知事|ちじ"] }
        ],
        u: "日本語 は まだ 初心者 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "masih pemula dalam bahasa jepang."
      }),
      buildN4Item({
        jp: "さくら: 傘 を 持って 出かけた ほうがいい です か。 たけし: はい、 外 は まだ 強い 雨 が 降っています から 持って いってください。",
        ro: "さくら: かさ を もって でかけた ほうがいい です か。 たけし: はい、 そと は まだ つよい あめ が ふっています から もって いってください。",
        id: "Sakura: Sebaiknya keluar dengan membawa payung ya? | Takeshi: Ya, karena di luar hujan deras masih turun, tolong bawa pergi ya.",
        slots: [
          { target: "出かけた", opts: ["出かける|でかける", "出かけて|でかけて", "出かけた|でかけた", "出かけよう|でかけよう"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "たった今|たったいま", "さっき|さっき"] },
          { target: "降っています", opts: ["降っています|ふっています", "降っていました|ふっていました", "降りました|ふりました", "降っていません|ふっていません"] }
        ],
        u: "まだ 強い 雨 が 降っています",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hujan deras masih turun"
      }),
      buildN4Item({
        jp: "リナ: もう この お皿 を 台所 へ 持っていきます か。 ブディ: あっ、 まだ 食べています。 持っていかないで ください。",
        ro: "リナ: もう この おさら を だいどころ へ もっていきます か。 ブディ: あっ、 まだ たべています。 もっていかないで ください。",
        id: "Rina: Apakah piring ini sudah boleh saya bawa ke dapur? | Budi: Oh, saya masih makan. Jangan dibawa pergi.",
        slots: [
          { target: "もう", opts: ["もう|もう", "まだ|まだ", "よく|よく", "時々|ときどき"] },
          { target: "食べています", opts: ["食べています|たべています", "食べていません|たべていません", "食べました|たべました", "食べます|たべます"] },
          { target: "持っていかないで", opts: ["持っていく|もっていく", "持っていかないで|もっていかないで", "持ってきます|もってきます", "持っていきました|もっていきました"] }
        ],
        u: "まだ 食べています。 持っていかないで ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya masih makan. jangan dibawa pergi."
      }),
      buildN4Item({
        jp: "ケンジ: 机 の 上 の 古い ノート は ごみ箱 に 捨てて いい です か。 アユ: いいえ、 まだ 使っています。 捨てないで ください。",
        ro: "ケンジ: つくえ の うえ の ふるい ノート は ごみばこ に すてて いい です か。 アユ: いいえ、 まだ つかっています。 すてないで ください。",
        id: "Kenji: Buku catatan lama di atas meja boleh dibuang ke tempat sampah? | Ayu: Tidak, saya masih memakainya. Jangan buang.",
        slots: [
          { target: "捨てて", opts: ["捨てる|すてる", "捨てて|すてて", "捨てた|すてた", "捨てない|すてない"] },
          { target: "使っています", opts: ["使っています|つかっています", "使っていません|つかっていません", "使いました|つかいました", "使います|つかいます"] },
          { target: "捨てないで", opts: ["捨てる|すてる", "捨てて|すてて", "捨てないで|すてないで", "捨てた|すてた"] }
        ],
        u: "まだ 使っています。 捨てないで ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya masih memakainya. jangan buang."
      }),
      buildN4Item({
        jp: "ユミ: ブディさん の お兄さん は もう インドネシア へ 帰りました か。 ブディ: いえ、 彼 は まだ 東京 の 大学 に います。",
        ro: "ユミ: ブディさん の おにいさん は もう インドネシア へ かえりました か。 ブディ: いえ、 かれ は まだ とうきょう の だいがく に います。",
        id: "Yumi: Kakak laki-laki Budi apakah sudah pulang ke Indonesia? | Budi: Tidak, dia masih berada di universitas Tokyo.",
        slots: [
          { target: "帰りました", opts: ["帰ります|かえります", "帰りました|かえりました", "帰っています|かえっています", "帰りません|かえりません"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "さっき|さっき", "たった今|たったいま"] },
          { target: "います", opts: ["います|います", "いません|いません", "あります|あります", "いていました|いていました"] }
        ],
        u: "彼 は まだ 東京 の 大学 に います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia masih berada di universitas tokyo."
      }),
      buildN4Item({
        jp: "さくら: 六月 に なって 部屋 の 中 は もう 暑く なりました か。 ケンジ: いえ、 まだ 暑くありません。 外 も まだ 暗くありません。",
        ro: "さくら: ろくがつ に なって へや の なか は もう あつく なりました か。 ケンジ: いえ、 まだ あつくありません。 そと も まだ くらくありません。",
        id: "Sakura: Sudah masuk bulan Juni, apakah di dalam kamar sudah menjadi panas? | Kenji: Belum, belum panas. Di luar juga belum gelap.",
        slots: [
          { target: "暑く", opts: ["暑い|あつい", "暑く|あつく", "暑くて|あつくて", "暑かった|あつかった"] },
          { target: "暑くありません", opts: ["暑くありません|あつくありません", "暑いです|あついです", "暑くない|あつくない", "暑かった|あつかった"] },
          { target: "暗くありません", opts: ["暗くありません|くらくありません", "暗いです|くらいです", "明るいです|あかるいです", "寒くありません|さむくありません"] }
        ],
        u: "まだ 暑くありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum panas."
      }),
      buildN4Item({
        jp: "シタ: あの 新しい クラスメート と は もう 仲よく なりました か。 リナ: いいえ、 少し 話しづらくて まだ 好きではありません。",
        ro: "シタ: あの あたらしい クラスメート と は もう なかよく なりました か。 リナ: いいえ、 すこし はなしづらくて まだ すきではありません。",
        id: "Sita: Dengan teman sekelas yang baru itu apakah sudah menjadi akrab? | Rina: Belum, dia agak sulit diajak bicara jadi saya belum suka.",
        slots: [
          { target: "仲よく", opts: ["仲よい|なかよい", "仲よく|なかよく", "仲よくて|なかよくて", "仲よかった|なかよかった"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "いつも|いつも", "よく|よく"] },
          { target: "好きではありません", opts: ["好きではありません|すきではありません", "好きです|すきです", "大好きです|だいすきです", "好きでした|すきでした"] }
        ],
        u: "まだ 好きではありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum suka."
      }),
      buildN4Item({
        jp: "たけし: 田中さん は もう 国 の 大臣 に なりました か。 アユ: いえ、 まだ 大臣 ではありません。 弟 も まだ 学生 ではありません。",
        ro: "たけし: たなかさん は もう くに の だいじん に なりました か。 アユ: いえ、 まだ だいじん ではありません。 おとうと も まだ がくせい ではありません。",
        id: "Takeshi: Pak Tanaka apakah sudah menjadi menteri negara? | Ayu: Belum, beliau belum menjadi menteri. Adik juga belum menjadi siswa.",
        slots: [
          { target: "大臣", opts: ["大臣|だいじん", "学生|がくせい", "初心者|しょしんしゃ", "知事|ちじ"] },
          { target: "ではありません", opts: ["ではありません|ではありません", "です|です", "でした|でした", "になります|になります"] },
          { target: "学生", opts: ["学生|がくせい", "大臣|だいじん", "映画|えいが", "日程|にってい"] }
        ],
        u: "まだ 大臣 ではありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum menjadi menteri."
      }),
      buildN4Item({
        jp: "ブディ: もう 会議 が 始まる 時間 です が、 ケンさん は どう しました か。 ケンジ: 交通 渋滞 で ケンさん が まだ 会社 に 来ていません。",
        ro: "ブディ: もう かいぎ が はじまる じかん です が、 ケンさん は どう しました か。 ケンジ: こうつう じゅうたい で ケンさん が まだ かいしゃ に きていません。",
        id: "Budi: Sudah waktunya rapat dimulai, bagaimana dengan Ken? | Kenji: Karena kemacetan lalu lintas, Ken belum datang ke kantor.",
        slots: [
          { target: "始まる", opts: ["始まる|はじまる", "始まって|はじまって", "始まった|はじまった", "始まろう|はじまろう"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "さっき|さっき", "ちょうど|ちょうど"] },
          { target: "来ていません", opts: ["来ていません|きていません", "来ています|きています", "来ました|きました", "来ます|きます"] }
        ],
        u: "ケンさん が まだ 会社 に 来ていません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ken belum datang ke kantor."
      }),
      buildN4Item({
        jp: "ユミ: 来月 の 研修 の 日程 は もう 決まります か。 さくら: すみません、 大切 な 日程 が まだ 決まっていません。",
        ro: "ユミ: らいげつ の けんしゅう の にってい は もう きまります か。 さくら: すみません、 たいせつ な にってい が まだ きまっていません。",
        id: "Yumi: Jadwal pelatihan bulan depan apakah sudah ditetapkan? | Sakura: Maaf, jadwal pentingnya belum diputuskan.",
        slots: [
          { target: "日程", opts: ["日程|にってい", "映画|えいが", "副詞|ふくし", "大臣|だいじん"] },
          { target: "決まります", opts: ["決まります|きまります", "決めます|きめます", "変わります|かわります", "始まります|はじまります"] },
          { target: "決まっていません", opts: ["決まっていません|きまっていません", "決まっています|きまっています", "決まりました|きまりました", "決まりません|きまりません"] }
        ],
        u: "日程 が まだ 決まっていません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jadwal pentingnya belum diputuskan."
      }),
      buildN4Item({
        jp: "アユ: お皿 の ケーキ は もう 片付けて も いい です か。 たけし: あっ、 私 は まだ 食べていません。 持っていかないで ください。",
        ro: "アユ: おさら の ケーキ は もう かたづけて も いい です か。 たけし: あっ、 わたし は まだ たべていません。 もっていかないで ください。",
        id: "Ayu: Kue di piring sudah boleh saya bereskan? | Takeshi: Oh, saya belum makan. Jangan dibawa pergi.",
        slots: [
          { target: "片付けて", opts: ["片付ける|かたづける", "片付けて|かたづけて", "片付けた|かたづけた", "片付けない|かたづけない"] },
          { target: "食べていません", opts: ["食べていません|たべていません", "食べています|たべています", "食べました|たべました", "食べます|たべます"] },
          { target: "持っていかないで", opts: ["持っていく|もっていく", "持っていかないで|もっていかないで", "持ってきました|もってきました", "持っています|もっています"] }
        ],
        u: "まだ 食べていません。 持っていかないで ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum makan. jangan dibawa pergi."
      }),
      buildN4Item({
        jp: "リナ: この 新しい コピー用紙 は もう いりませんか。 シタ: 待って、 まだ 使っていません。 捨てないで ください。",
        ro: "リナ: この あたらしい コピーようし は もう いりませんか。 シタ: まって、 まだ つかっていません。 すてないで ください。",
        id: "Rina: Kertas fotokopi baru ini sudah tidak perlu? | Sita: Tunggu, saya belum memakainya. Jangan buang.",
        slots: [
          { target: "いりませんか", opts: ["いります|いります", "いりませんか|いりませんか", "いりました|いりました", "いらない|いらない"] },
          { target: "使っていません", opts: ["使っていません|つかっていません", "使っています|つかっています", "使いました|つかいました", "使います|つかいます"] },
          { target: "捨てないで", opts: ["捨てる|すてる", "捨てて|すてて", "捨てないで|すてないで", "捨てた|すてた"] }
        ],
        u: "まだ 使っていません。 捨てないで ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum memakainya. jangan buang."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん の お兄さん は もう 東京 に 到着 しました か。 ブディ: いいえ、 飛行機 が 遅れて 彼 は まだ 日本 に いません。",
        ro: "ケンジ: ブディさん の おにいさん は もう とうきょう に とうちゃく しました か。 ブディ: いいえ、 ひこうき が おくれて かれ は まだ にほん に いません。",
        id: "Kenji: Kakak laki-laki Budi apakah sudah tiba di Tokyo? | Budi: Tidak, karena pesawatnya terlambat dia belum berada di Jepang.",
        slots: [
          { target: "遅れて", opts: ["遅れる|おくれる", "遅れて|おくれて", "遅れた|おくれた", "遅れよう|おくれよう"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "さっき|さっき", "ちょうど|ちょうど"] },
          { target: "いません", opts: ["いません|いません", "います|います", "ありません|ありません", "いていません|いていません"] }
        ],
        u: "彼 は まだ 日本 に いません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia belum berada di jepang."
      }),
      buildN4Item({
        jp: "さくら: 「まだ 日本 に います」 と 「まだ 日本 に いません」 は どう 違います か。 ケンジ: 「います」 は 継続、 「いません」 は 未完了 を 表します。",
        ro: "さくら: 「まだ にほん に います」 と 「まだ にほん に いません」 は どう ちがいます か。 ケンジ: 「います」 は けいぞく、 「いません」 は みかんりょう を あらわします。",
        id: "Sakura: Apa perbedaan 'mada Nihon ni imasu' dan 'mada Nihon ni imasen'? | Kenji: 'Imasu' menyatakan masih berlangsung, sedangkan 'imasen' menyatakan belum terjadi.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "決まります|きまります", "慣れます|なれます", "終えます|おえます"] },
          { target: "継続", opts: ["継続|けいぞく", "未完了|みかんりょう", "日程|にってい", "副詞|ふくし"] },
          { target: "表します", opts: ["表します|あらわします", "決まります|きまります", "使います|つかいます", "食べます|たべます"] }
        ],
        u: "「いません」 は 未完了 を 表します。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "'imasen' menyatakan belum terjadi."
      }),
      buildN4Item({
        jp: "ユミ: ブディさん、 夏休み の 宿題 は もう 終わりました か。 ブディ: いいえ、 まだ 終わっていません。 夜 まで に 全部 終える つもり です。",
        ro: "ユミ: ブディさん、 なつやすみ の しゅくだい は もう おわりました か。 ブディ: いいえ、 まだ おわっていません。 よる まで に ぜんぶ おえる つもり です。",
        id: "Yumi: Budi, apakah PR liburan musim panas sudah selesai? | Budi: Belum, belum selesai. Saya bermaksud menyelesaikannya semua paling lambat malam nanti.",
        slots: [
          { target: "終わりました", opts: ["終わります|おわります", "終わりました|おわりました", "終わっていません|おわっていません", "終わろう|おわろう"] },
          { target: "終わっていません", opts: ["終わっていません|おわっていません", "終わっています|おわっています", "終わりました|おわりました", "終わりません|おわりません"] },
          { target: "終える", opts: ["終える|おえる", "終えて|おえて", "終えた|おえた", "終えよう|おえよう"] }
        ],
        u: "まだ 終わっていません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum selesai."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん は もう 今週 公開 の 映画 を 見ました か。 ケンジ: いいえ、 まだです。 週末 に 見に 行く つもり です。",
        ro: "ブディ: ケンジさん は もう こんしゅう こうかい の えいが を みました か。 ケンジ: いいえ、 まだです。 しゅうまつ に みに いく つもり です。",
        id: "Budi: Kenji apakah sudah menonton film yang tayang minggu ini? | Kenji: Belum, belum nonton. Saya bermaksud pergi menonton akhir pekan.",
        slots: [
          { target: "もう", opts: ["もう|もう", "まだ|まだ", "よく|よく", "時々|ときどき"] },
          { target: "映画", opts: ["映画|えいが", "日程|にってい", "大臣|だいじん", "初心者|しょしんしゃ"] },
          { target: "まだです", opts: ["まだです|まだです", "もうです|もうです", "いません|いません", "ありません|ありません"] }
        ],
        u: "いいえ、 まだです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum, belum nonton."
      }),
      buildN4Item({
        jp: "さくら: 外 は もう 暗く なりました か。 リナ: いいえ、 まだ 暗くありません よ。 空 は まだ 少し 明るい です。",
        ro: "さくら: そと は もう くらく なりました か。 リナ: いいえ、 まだ くらくありません よ。 そら は まだ すこし あかるい です。",
        id: "Sakura: Di luar apakah sudah menjadi gelap? | Rina: Belum, belum gelap lho. Langitnya masih agak terang.",
        slots: [
          { target: "暗く", opts: ["暗い|くらい", "暗く|くらく", "暑く|あつく", "寒く|さむく"] },
          { target: "暗くありません", opts: ["暗くありません|くらくありません", "暗いです|くらいです", "暑くありません|あつくありません", "明るいです|あかるいです"] },
          { target: "明るい", opts: ["明るい|あかるい", "暗い|くらい", "暑い|あつい", "寒い|さむい"] }
        ],
        u: "まだ 暗くありません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum gelap lho."
      }),
      buildN4Item({
        jp: "アユ: シタさん の 妹さん は もう 中学生 です か。 シタ: いいえ、 まだ 五歳 な の で まだ 学生 ではありません。",
        ro: "アユ: シタさん の いもうとさん は もう ちゅうがくせい です か。 シタ: いいえ、 まだ ごさい な の で まだ がくせい ではありません。",
        id: "Ayu: Adik perempuan Sita apakah sudah menjadi siswa SMP? | Sita: Belum, karena masih berumur lima tahun jadi belum menjadi siswa.",
        slots: [
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "さっき|さっき", "ずっと|ずっと"] },
          { target: "五歳", opts: ["五歳|ごさい", "十年前|じゅうねんまえ", "昨日|きのう", "来年|らいねん"] },
          { target: "ではありません", opts: ["ではありません|ではありません", "です|です", "になります|になります", "います|います"] }
        ],
        u: "まだ 学生 ではありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum menjadi siswa."
      }),
      buildN4Item({
        jp: "たけし: アユさん は もう パソコン を 使い 終わりました か。 アユ: いえ、 まだ 使っています。 夕方 まで に 終えます から 待って ね。",
        ro: "たけし: アユさん は もう パソコン を つかい おわりました か。 アユ: いえ、 まだ つかっています。 ゆうがた まで に おえます から まって ね。",
        id: "Takeshi: Ayu apakah sudah selesai memakai komputer? | Ayu: Belum, saya masih memakainya. Paling lambat sore saya selesaikan jadi tunggu ya.",
        slots: [
          { target: "もう", opts: ["もう|もう", "まだ|まだ", "急に|きゅうに", "時々|ときどき"] },
          { target: "使っています", opts: ["使っています|つかっています", "使っていません|つかっていません", "使いました|つかいました", "使います|つかいます"] },
          { target: "終えます", opts: ["終えます|おえます", "決まります|きまります", "慣れます|なれます", "増えます|ふえます"] }
        ],
        u: "まだ 使っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya masih memakainya."
      }),
      buildN4Item({
        jp: "ケンジ: 来週 の 出張 の 日程 は もう 出ました か。 ブディ: いいえ、 部長 が まだ 戻って いない ので 日程 が まだ 決まっていません。",
        ro: "ケンジ: らいしゅう の しゅっちょう の にってい は もう でました か。 ブディ: いいえ、 ぶちょう が まだ もどって いない ので にってい が まだ きまっていません。",
        id: "Kenji: Jadwal perjalanan dinas minggu depan apakah sudah keluar? | Budi: Belum, karena kepala bagian belum kembali, jadwalnya belum diputuskan.",
        slots: [
          { target: "日程", opts: ["日程|にってい", "映画|えいが", "副詞|ふくし", "大臣|だいじん"] },
          { target: "戻って", opts: ["戻る|もどる", "戻って|もどって", "戻った|もどった", "戻ろう|もどろう"] },
          { target: "決まっていません", opts: ["決まっていません|きまっていません", "決まっています|きまっています", "決まりました|きまりました", "決まりません|きまりません"] }
        ],
        u: "日程 が まだ 決まっていません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jadwalnya belum diputuskan."
      })
    ],

    tips: [
      {
        title: "1. Kata Keterangan 'もう' ('Sudah' + KK Lampau) (N4-045)",
        content: "Bentuk lampau KK(〜ました) saja hanya menyatakan kala lampau. Untuk menegaskan makna SUDAH SELESAI, perlu dibantu kata keterangan もう:\n\n• もう食べました (Sudah makan) / もう行きました.\n• Tanya-jawab: A: もうあの映画を見ましたか。→ B: ✔️ はい、見ました / ✔️ いいえ、まだです (Belum)."
      },
      {
        title: "2. 'まだ' + Kalimat Positif = 'Masih ~'",
        content: "Menunjukkan keadaan atau kegiatan yang masih berlangsung:\n\n• KS-i → まだ暑いです / まだ暗いです\n• KS-na / KB → まだ好きです / まだ幸せです / まだ初心者です / まだ学生です\n• KK(Te) + います → まだ雨が降っています / まだ食べています / まだ使っています\n• ⚠️ Pengecualian います → 彼はまだ日本にいます (BUKAN いてます!)."
      },
      {
        title: "3. 'まだ' + Kalimat Negatif = 'Belum ~'",
        content: "Dalam kalimat negatif, arti まだ berubah menjadi BELUM:\n\n• KS-i → まだ暑くありません / まだ暗くありません\n• KS-na / KB → まだ好きではありません / まだ大臣ではありません / まだ学生ではありません\n• KK(Te) + いません → ケンさんがまだ会社に来ていません / 日程がまだ決まっていません / まだ食べていません / まだ使っていません."
      }
    ]
  },

  day32: {
    hafalan: [
      { k: "可能形", r: "かのうけい", a: "bentuk potensial (kata kerja)" },
      { k: "行けます", r: "いけます", a: "bisa pergi (dari 行く)" },
      { k: "行ける", r: "いける", a: "bisa pergi (bentuk kamus potensial)" },
      { k: "行けない", r: "いけない", a: "tidak bisa pergi (bentuk Nai potensial)" },
      { k: "行けて", r: "いけて", a: "bisa pergi (bentuk Te potensial)" },
      { k: "泳げます", r: "およげます", a: "bisa berenang (dari 泳ぐ)" },
      { k: "座れる", r: "すわれる", a: "bisa duduk (dari 座る)" },
      { k: "聞ける", r: "きける", a: "bisa mendengar (dari 聞く)" },
      { k: "見られる", r: "みられる", a: "bisa melihat / menonton (dari 見る)" },
      { k: "食べられる", r: "たべられる", a: "bisa makan (dari 食べる)" },
      { k: "来られる", r: "こられる", a: "bisa datang (dari 来る)" },
      { k: "できます", r: "できます", a: "bisa / dapat melakukan (wajib が)" },
      { k: "できません", r: "できません", a: "tidak bisa melakukan" },
      { k: "書けます", r: "かけます", a: "bisa menulis (dari 書く)" },
      { k: "話せます", r: "はなせます", a: "bisa berbicara (dari 話す)" },
      { k: "運転できます", r: "うんてんできます", a: "bisa mengendarai" },
      { k: "ジャワ文字", r: "ジャワもじ", a: "aksara Jawa" },
      { k: "タイ料理", r: "タイりょうり", a: "masakan Thailand" },
      { k: "チェス", r: "チェス", a: "catur" },
      { k: "うれしかったです", r: "うれしかったです", a: "senang (bentuk lampau KS-i)" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ブディさん は もう 日本語 の 可能形 を 覚えました か。 ブディ: はい、 来年 は 仕事 で 日本 に 行けます！",
        ro: "ユミ: ブディさん は もう にほんご の かのうけい を おぼえました か。 ブディ: はい、 らいねん は しごと で にほん に いけます！",
        id: "Yumi: Budi apakah sudah menghafal bentuk potensial bahasa Jepang? | Budi: Ya, tahun depan saya bisa pergi ke Jepang untuk bekerja!",
        slots: [
          { target: "可能形", opts: ["可能形|かのうけい", "副詞|ふくし", "日程|にってい", "内容|ないよう"] },
          { target: "来年", opts: ["来年|らいねん", "去年|きょねん", "先月|せんげつ", "昨晩|さくばん"] },
          { target: "行けます", opts: ["行けます|いけます", "行きます|いきます", "行きました|いきました", "行こう|いこう"] }
        ],
        u: "来年 は 仕事 で 日本 に 行けます！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tahun depan saya bisa pergi ke jepang untuk bekerja!"
      }),
      buildN4Item({
        jp: "ケンジ: アユさん の お父さん は とても 若々しくて 元気 です ね。 アユ: ええ、 私 の 父 は 今 でも 海 で 泳げます よ。",
        ro: "ケンジ: アユさん の おとうさん は とても わかわかしくて げんき です ね。 アユ: ええ、 わたし の ちち は いま でも うみ で およげます よ。",
        id: "Kenji: Ayah Ayu terlihat sangat awet muda dan sehat ya. | Ayu: Ya, ayah saya sekarang pun masih bisa berenang di laut lho.",
        slots: [
          { target: "元気", opts: ["元気|げんき", "親切|しんせつ", "重要|じゅうよう", "複雑|ふくざつ"] },
          { target: "海", opts: ["海|うみ", "車|くるま", "机|つくえ", "階段|かいだん"] },
          { target: "泳げます", opts: ["泳げます|およげます", "泳ぎます|およぎます", "泳ぎました|およぎました", "泳ごう|およごう"] }
        ],
        u: "今 でも 海 で 泳げます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang pun masih bisa berenang di laut lho."
      }),
      buildN4Item({
        jp: "さくら: たけしさん の お友達 の デウィさん は 日本 に 住んで いました か。 たけし: はい、 デウィさん は 日本語 が とても 上手 に 話せます。",
        ro: "さくら: たけしさん の おともだち の デウィさん は にほん に すんで いました か。 たけし: はい、 デウィさん は にほんご が とても じょうず に はなせます。",
        id: "Sakura: Teman Takeshi yang bernama Dewi pernah tinggal di Jepang? | Takeshi: Ya, Dewi bisa berbicara bahasa Jepang dengan sangat lancar.",
        slots: [
          { target: "住んで いました", opts: ["住んでいました|すんでいました", "住みます|すみます", "住みましょう|すみましょう", "住めない|すめない"] },
          { target: "が", opts: ["が|が", "で|で", "へ|へ", "から|から"] },
          { target: "話せます", opts: ["話せます|はなせます", "話します|はなします", "話しました|はなしました", "話そう|はなそう"] }
        ],
        u: "日本語 が とても 上手 に 話せます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa berbicara bahasa jepang dengan sangat lancar."
      }),
      buildN4Item({
        jp: "リナ: 新しい 電車 は 席 が 多くて いつでも 座れる そう です ね。 シタ: ええ、 とても 静か で 音楽 も よく 聞ける そう です。",
        ro: "リナ: あたらしい でんしゃ は せき が おおくて いつでも すわれる そう です ね。 シタ: ええ、 とても しずか で おんがく も よく きける そう です。",
        id: "Rina: Kereta baru katanya kursinya banyak sehingga kapan saja bisa duduk ya. | Sita: Ya, sangat tenang dan katanya musik juga bisa terdengar jelas.",
        slots: [
          { target: "多くて", opts: ["多い|おおい", "多くて|おおくて", "多く|おおく", "多かった|おおかった"] },
          { target: "座れる", opts: ["座る|すわる", "座れる|すわれる", "座って|すわって", "座った|すわった"] },
          { target: "聞ける", opts: ["聞く|きく", "聞ける|きける", "聞いて|きいて", "聞いた|きいた"] }
        ],
        u: "音楽 も よく 聞ける そう です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya musik juga bisa terdengar jelas."
      }),
      buildN4Item({
        jp: "ブディ: あの 海辺 の ホテル から は きれい な 朝日 が 見られる ん です か。 ケンジ: はい、 新鮮 な 魚 も 食べられる よ。",
        ro: "ブディ: あの うみべ の ホテル から は きれい な あさひ が みられる ん です か。 ケンジ: はい、 しんせん な さかな も たべられる よ。",
        id: "Budi: Dari hotel tepi laut itu apakah bisa melihat matahari terbit yang indah? | Kenji: Ya, ikan segar juga bisa dimakan lho.",
        slots: [
          { target: "見られる", opts: ["見る|みる", "見られる|みられる", "見て|みて", "見た|みた"] },
          { target: "新鮮 な", opts: ["新鮮な|しんせんな", "新鮮だ|しんせんだ", "新鮮に|しんせんに", "新鮮の|しんせんの"] },
          { target: "食べられる", opts: ["食べる|たべる", "食べられる|たべられる", "食べて|たべて", "食べた|たべた"] }
        ],
        u: "新鮮 な 魚 も 食べられる よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ikan segar juga bisa dimakan lho."
      }),
      buildN4Item({
        jp: "アユ: ユミさん は 明日 の 誕生パーティー に 来られる そう です か。 ユミ: はい、 午前 の 仕事 が 終われば 来られます。",
        ro: "アユ: ユミさん は あした の たんじょうパーティー に こられる そう です か。 ユミ: はい、 ごぜん の しごと が おわれば こられます。",
        id: "Ayu: Katanya apakah Yumi bisa datang ke pesta ulang tahun besok? | Yumi: Ya, kalau pekerjaan pagi selesai saya bisa datang.",
        slots: [
          { target: "来られる", opts: ["来る|くる", "来られる|こられる", "来て|きて", "来た|きた"] },
          { target: "終われば", opts: ["終わる|おわる", "終われば|おわれば", "終わって|おわって", "終わった|おわった"] },
          { target: "来られます", opts: ["来られます|こられます", "来ます|きます", "来ました|きました", "来ない|こない"] }
        ],
        u: "誕生パーティー に 来られる そう です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya apakah yumi bisa datang ke pesta ulang tahun"
      }),
      buildN4Item({
        jp: "たけし: ブディさん も 今年 の 秋 に 東京 へ 行く ん です か。 さくら: はい、 彼 は 日本 に 行ける そう です よ。",
        ro: "たけし: ブディさん も ことし の あき に とうきょう へ いく ん です か。 さくら: はい、 かれ は にほん に いける そう です よ。",
        id: "Takeshi: Apakah Budi juga pergi ke Tokyo musim gugur tahun ini? | Sakura: Ya, katanya dia bisa pergi ke Jepang lho.",
        slots: [
          { target: "今年", opts: ["今年|ことし", "去年|きょねん", "先月|せんげつ", "昨晩|さくばん"] },
          { target: "行ける", opts: ["行く|いく", "行ける|いける", "行って|いって", "行った|いった"] },
          { target: "そう です", opts: ["そうです|そうです", "つもりです|つもりです", "はずです|はずです", "ばかりです|ばかりです"] }
        ],
        u: "日本 に 行ける そう です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dia bisa pergi ke jepang lho."
      }),
      buildN4Item({
        jp: "リナ: この 大きい 動物園 で は 珍しい パンダ が 見られます か。 ケンジ: はい、 すぐ 近く で 見られます し 料理 も 食べられます。",
        ro: "リナ: この おおきい どうぶつえん で は めずらしい パンダ が みられます か。 ケンジ: はい、 すぐ ちかく で みられます し りょうり も たべられます。",
        id: "Rina: Di kebun binatang besar ini apakah bisa melihat panda langka? | Kenji: Ya, bisa melihat tepat di dekatnya dan juga bisa makan masakan.",
        slots: [
          { target: "珍しい", opts: ["珍しい|めずらしい", "楽しい|たのしい", "暑い|あつい", "寒い|さむい"] },
          { target: "見られます", opts: ["見られます|みられます", "見ます|みます", "見ました|みました", "見よう|みよう"] },
          { target: "食べられます", opts: ["食べられます|たべられます", "食べます|たべます", "食べました|たべました", "食べよう|たべよう"] }
        ],
        u: "すぐ 近く で 見られます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa melihat tepat di dekatnya"
      }),
      buildN4Item({
        jp: "シタ: ケンさん は まだ パスポート の 手続き が 終わって いません ね。 ブディ: じゃあ、 来週 は まだ 日本 に 行けない でしょう。",
        ro: "シタ: ケンさん は まだ パスポート の てつづき が おわって いません ね。 ブディ: じゃあ、 らいしゅう は まだ にほん に いけない でしょう。",
        id: "Sita: Ken urusan paspornya belum selesai ya. | Budi: Kalau begitu, minggu depan dia belum akan bisa pergi ke Jepang ya.",
        slots: [
          { target: "終わって いません", opts: ["終わっていません|おわっていません", "終わっています|おわっています", "終わりました|おわりました", "終わります|おわります"] },
          { target: "行けない", opts: ["行ける|いける", "行けない|いけない", "行く|いく", "行った|いった"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "そうです|そうです", "つもりです|つもりです", "ばかりです|ばかりです"] }
        ],
        u: "日本 に 行けない でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "belum akan bisa pergi ke jepang"
      }),
      buildN4Item({
        jp: "ユミ: 今夜 の 会議 に 佐藤さん も 来られます か。 アユ: 急 な 仕事 が 入った ので 今夜 は 来られない かも しれません。",
        ro: "ユミ: こんや の かいぎ に さとうさん も こられます か。 アユ: きゅう な しごと が はいった ので こんや は こられない かも しれません。",
        id: "Yumi: Apakah Pak Sato juga bisa datang ke rapat malam ini? | Ayu: Karena ada pekerjaan mendadak, mungkin malam ini beliau tidak bisa datang.",
        slots: [
          { target: "来られます", opts: ["来られます|こられます", "来ます|きます", "来ました|きました", "来ない|こない"] },
          { target: "入った", opts: ["入る|はいる", "入って|はいって", "入った|はいった", "入れる|はいれる"] },
          { target: "来られない", opts: ["来られる|こられる", "来られない|こられない", "来る|くる", "来た|きた"] }
        ],
        u: "今夜 は 来られない かも しれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin malam ini beliau tidak bisa datang."
      }),
      buildN4Item({
        jp: "さくら: 初めて の 海外 旅行 は どう でした か。 たけし: ずっと 行きたかった 日本 に 行けて、 本当 に うれしかったです。",
        ro: "さくら: はじめて の かいがい りょこう は どう でした か。 たけし: ずっと いきたかった にほん に いけて、 ほんとう に うれしかったです。",
        id: "Sakura: Wisata ke luar negeri yang pertama kali bagaimana? | Takeshi: Saya benar-benar senang karena sudah bisa pergi ke Jepang yang sejak lama ingin saya kunjungi.",
        slots: [
          { target: "行きたかった", opts: ["行きたい|いきたい", "行きたかった|いきたかった", "行きます|いきます", "行った|いった"] },
          { target: "行けて、", opts: ["行けて|いけて", "行ける|いける", "行けない|いけない", "行って|いって"] },
          { target: "うれしかったです", opts: ["うれしかったです|うれしかったです", "うれしいです|うれしいです", "悲しかったです|かなしかったです", "大変でした|たいへんでした"] }
        ],
        u: "日本 に 行けて、 本当 に うれしかったです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "benar-benar senang karena sudah bisa pergi ke jepang"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は ひらがな 以外 に どんな 文字 が 書けます か。 ケンジ: 私 は インドネシア の ジャワ文字 が 書けます よ。",
        ro: "ブディ: ケンジさん は ひらがな いがい に どんな もじ が かけます か。 ケンジ: わたし は インドネシア の ジャワもじ が かけます よ。",
        id: "Budi: Kenji selain hiragana huruf apa saja yang bisa kamu tulis? | Kenji: Saya bisa menulis aksara Jawa Indonesia lho.",
        slots: [
          { target: "が", opts: ["が|が", "に|に", "で|で", "へ|へ"] },
          { target: "ジャワ文字", opts: ["ジャワ文字|ジャワもじ", "タイ料理|タイりょうり", "チェス|チェス", "可能形|かのうけい"] },
          { target: "書けます", opts: ["書けます|かけます", "書きます|かきます", "書きました|かきました", "書こう|かこう"] }
        ],
        u: "ジャワ文字 が 書けます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa menulis aksara jawa indonesia lho."
      }),
      buildN4Item({
        jp: "リナ: 駅前 の 新しい 店 に 行った こと が あります か。 シタ: ええ、 この レストラン では おいしい タイ料理 が 食べられます。",
        ro: "リナ: えきまえ の あたらしい みせ に いった こと が あります か。 シタ: ええ、 この レストラン では おいしい タイりょうり が たべられます。",
        id: "Rina: Apakah kamu pernah pergi ke toko baru depan stasiun? | Sita: Ya, di restoran ini bisa makan masakan Thailand yang enak.",
        slots: [
          { target: "レストラン", opts: ["レストラン|レストラン", "空港|くうこう", "倉庫|そうこ", "大学|だいがく"] },
          { target: "タイ料理", opts: ["タイ料理|タイりょうり", "ジャワ文字|ジャワもじ", "チェス|チェス", "たこ焼き|たこやき"] },
          { target: "食べられます", opts: ["食べられます|たべられます", "食べます|たべます", "食べました|たべました", "食べよう|たべよう"] }
        ],
        u: "おいしい タイ料理 が 食べられます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa makan masakan thailand yang enak."
      }),
      buildN4Item({
        jp: "アユ: たけしさん は いつ も バイク で 会社 へ 来ます か。 ユミ: いいえ、 彼 は まだ バイク が 運転できません。",
        ro: "アユ: たけしさん は いつ も バイク で かいしゃ へ きます か。 ユミ: いいえ、 かれ は まだ バイク が うんてんできません。",
        id: "Ayu: Takeshi apakah selalu datang ke kantor naik sepeda motor? | Yumi: Tidak, dia belum bisa mengendarai sepeda motor.",
        slots: [
          { target: "来ます", opts: ["来ます|きます", "来られます|こられます", "来ました|きました", "来ません|きません"] },
          { target: "まだ", opts: ["まだ|まだ", "もう|もう", "時々|ときどき", "よく|よく"] },
          { target: "運転できません", opts: ["運転できません|うんてんできません", "運転できます|うんてんできます", "運転します|うんてんします", "運転しません|うんてんしません"] }
        ],
        u: "彼 は まだ バイク が 運転できません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia belum bisa mengendarai sepeda motor."
      }),
      buildN4Item({
        jp: "ケンジ: すみません、 ここ では スパイシー な 料理 を 食べられます か。 さくら: はい、 おいしい タイ料理 を 食べられます よ。",
        ro: "ケンジ: すみません、 ここ では スパイシー な りょうり を たべられます か。 さくら: はい、 おいしい タイりょうり を たべられます よ。",
        id: "Kenji: Permisi, apakah di sini bisa makan masakan pedas? | Sakura: Ya, di sini bisa makan masakan Thailand yang enak lho.",
        slots: [
          { target: "を", opts: ["を|を", "で|で", "に|に", "へ|へ"] },
          { target: "タイ料理", opts: ["タイ料理|タイりょうり", "チェス|チェス", "ジャワ文字|ジャワもじ", "可能形|かのうけい"] },
          { target: "食べられます", opts: ["食べられます|たべられます", "食べます|たべます", "食べました|たべました", "食べない|たべない"] }
        ],
        u: "おいしい タイ料理 を 食べられます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa makan masakan thailand yang enak lho."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん は 外国語 の 中 で 何 が 話せます か。 ケンジ: 私 は 日本語 も 話せます し、 英語 が できます よ。",
        ro: "ブディ: ケンジさん は がいこくご の なか で なに が はなせます か。 ケンジ: わたし は にほんご も はなせます し、 えいご が できます よ。",
        id: "Budi: Kenji di antara bahasa asing apa yang bisa kamu bicarakan? | Kenji: Saya bisa berbicara bahasa Jepang dan juga bisa berbahasa Inggris lho.",
        slots: [
          { target: "話せます", opts: ["話せます|はなせます", "話します|はなします", "書けます|かけます", "泳げます|およげます"] },
          { target: "が", opts: ["が|が", "を|を", "で|で", "へ|へ"] },
          { target: "できます", opts: ["できます|できます", "しません|しません", "します|します", "しました|しました"] }
        ],
        u: "英語 が できます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa berbahasa inggris lho."
      }),
      buildN4Item({
        jp: "リナ: ケンさん は 一人暮らし が 長くて 家事 が 上手 だ そう です ね。 シタ: はい、 ケンさん は 和食 も 料理 が できます。",
        ro: "リナ: ケンさん は ひとりぐらし が ながくて かじ が じょうず だ そう です ね。 シタ: はい、 ケンさん は わしょく も りょうり が できます。",
        id: "Rina: Ken katanya sudah lama hidup sendiri dan mahir pekerjaan rumah ya. | Sita: Ya, Ken juga bisa memasak masakan Jepang.",
        slots: [
          { target: "長くて", opts: ["長い|ながい", "長くて|ながくて", "長く|ながく", "長かった|ながかった"] },
          { target: "が", opts: ["が|が", "を|を", "に|に", "へ|へ"] },
          { target: "できます", opts: ["できます|できます", "できません|できません", "します|します", "なります|なります"] }
        ],
        u: "料理 が できます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa memasak"
      }),
      buildN4Item({
        jp: "たけし: ブディさん の お兄さん は どんな 趣味 が あります か。 ブディ: 頭 を 使う の が 好き で、 彼 は チェス が できます。",
        ro: "たけし: ブディさん の おにいさん は どんな しゅみ が あります か。 ブディ: あたま を つかう の が すき で、 かれ は チェス が できます。",
        id: "Takeshi: Kakak laki-laki Budi punya hobi apa saja? | Budi: Dia suka yang memakai otak, dan dia bisa main catur.",
        slots: [
          { target: "好き", opts: ["好き|すき", "嫌い|きらい", "上手|じょうず", "苦手|にがて"] },
          { target: "チェス", opts: ["チェス|チェス", "サーフィン|サーフィン", "サッカー|サッカー", "テニス|テニス"] },
          { target: "できます", opts: ["できます|できます", "泳げます|およげます", "書けます|かけます", "行けます|いけます"] }
        ],
        u: "彼 は チェス が できます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia bisa main catur."
      }),
      buildN4Item({
        jp: "ユミ: 「英語 を できます」 と 「英語 が できます」 は どちら が 正しい です か。 アユ: 「できます」 の 前 は 必ず 「が」 を 使います。",
        ro: "ユミ: 「えいご を できます」 と 「えいご が できます」 は どちら が ただしい です か。 アユ: 「できます」 の まえ は かならず 「が」 を つかいます。",
        id: "Yumi: Antara 'eego o dekimasu' dan 'eego ga dekimasu' mana yang benar? | Ayu: Di depan 'dekimasu' selalu memakai partikel 'ga'.",
        slots: [
          { target: "どちら", opts: ["どちら|どちら", "だれ|だれ", "どこ|どこ", "いつ|いつ"] },
          { target: "正しい", opts: ["正しい|ただしい", "おかしい|おかしい", "暗い|くらい", "難しい|むずかしい"] },
          { target: "必ず", opts: ["必ず|かならず", "時々|ときどき", "あまり|あまり", "全然|ぜんぜん"] }
        ],
        u: "必ず 「が」 を 使います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "selalu memakai partikel 'ga'."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん は もう バイク の 運転ができます か。 ブディ: はい、 今 なら 一人 で も バイク が 運転できます よ。",
        ro: "ケンジ: ブディさん は もう バイク の うんてんができます か。 ブディ: はい、 いま なら ひとり で も バイク が うんてんできます よ。",
        id: "Kenji: Budi apakah sudah bisa menyetir sepeda motor? | Budi: Ya, kalau sekarang sendirian pun saya bisa mengendarai sepeda motor lho.",
        slots: [
          { target: "運転ができます", opts: ["運転ができます|うんてんができます", "運転をします|うんてんをします", "運転しました|うんてんしました", "運転します|うんてんします"] },
          { target: "が", opts: ["が|が", "に|に", "へ|へ", "から|から"] },
          { target: "運転できます", opts: ["運転できます|うんてんできます", "運転できません|うんてんできません", "運転します|うんてんします", "運転しよう|うんてんしよう"] }
        ],
        u: "一人 で も バイク が 運転できます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sendirian pun saya bisa mengendarai sepeda motor lho."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん の お父さん は 今 でも 長い 距離 を 泳げます か。 ケンジ: ええ、 海 で も プール で も 毎日 泳げます よ。",
        ro: "ブディ: ケンジさん の おとうさん は いま でも ながい きょり を およげます か。 ケンジ: ええ、 うみ で も プール で も まいにち およげます よ。",
        id: "Budi: Ayah Kenji sekarang pun masih bisa berenang jarak jauh? | Kenji: Ya, baik di laut maupun kolam renang setiap hari bisa berenang lho.",
        slots: [
          { target: "長い", opts: ["長い|ながい", "短い|みじかい", "古い|ふるい", "高い|たかい"] },
          { target: "泳げます", opts: ["泳げます|およげます", "泳ぎます|およぎます", "泳いだ|およいだ", "泳ごう|およごう"] },
          { target: "海", opts: ["海|うみ", "車|くるま", "机|つくえ", "窓|まど"] }
        ],
        u: "毎日 泳げます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap hari bisa berenang lho."
      }),
      buildN4Item({
        jp: "さくら: たけしさん、 この 高い 展望台 から は 街 全体 が 見られます か。 たけし: はい、 天気 が いい 日 は 遠く まで 見られます。",
        ro: "さくら: たけしさん、 この たかい てんぼうだい から は まち ぜんたい が みられます か。 たけし: はい、 てんき が いい ひ は とおく まで みられます。",
        id: "Sakura: Takeshi, dari menara pandang tinggi ini apakah seluruh kota bisa terlihat? | Takeshi: Ya, pada hari yang cerah bisa terlihat sampai jauh.",
        slots: [
          { target: "高い", opts: ["高い|たかい", "低い|ひくい", "暗い|くらい", "甘い|あまい"] },
          { target: "見られます", opts: ["見られます|みられます", "見ます|みます", "見た|みた", "見よう|みよう"] },
          { target: "見られます", opts: ["見られます|みられます", "食べられます|たべられます", "来られます|こられます", "行けます|いけます"] }
        ],
        u: "遠く まで 見られます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa terlihat sampai jauh."
      }),
      buildN4Item({
        jp: "リナ: アユさん、 ずっと 念願 だった 京都 に 行けて どう でした か。 アユ: 有名 な お寺 が 見られて 本当 に うれしかったです！",
        ro: "リナ: アユさん、 ずっと ねんがん だった きょうと に いけて どう でした か。 アユ: ゆうめい な おてら が みられて ほんとう に うれしかったです！",
        id: "Rina: Ayu, bagaimana rasanya bisa pergi ke Kyoto yang sejak lama diidam-idamkan? | Ayu: Saya benar-benar senang karena bisa melihat kuil terkenal!",
        slots: [
          { target: "行けて", opts: ["行ける|いける", "行けて|いけて", "行けない|いけない", "行って|いって"] },
          { target: "見られて", opts: ["見られる|みられる", "見られて|みられて", "見る|みる", "見て|みて"] },
          { target: "うれしかったです", opts: ["うれしかったです|うれしかったです", "悲しかったです|かなしかったです", "暑かったです|あつかったです", "暗かったです|くらかったです"] }
        ],
        u: "有名 な お寺 が 見られて 本当 に うれしかったです！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "benar-benar senang karena bisa melihat kuil terkenal!"
      }),
      buildN4Item({
        jp: "ユミ: ケンさん は スポーツ や ゲーム など 何 が 得意 です か。 シタ: 料理 が できます し、 チェス も とても 上手 に できます。",
        ro: "ユミ: ケンさん は スポーツ や ゲーム など なに が とくい です か。 シタ: りょうり が できます し、 チェス も とても じょうず に できます。",
        id: "Yumi: Ken mahir apa di bidang olahraga atau permainan? | Sita: Dia bisa memasak dan juga bisa bermain catur dengan sangat mahir.",
        slots: [
          { target: "得意", opts: ["得意|とくい", "初心者|しょしんしゃ", "大切|たいせつ", "複雑|ふくざつ"] },
          { target: "が", opts: ["が|が", "を|を", "に|に", "へ|へ"] },
          { target: "できます", opts: ["できます|できます", "できません|できません", "書けます|かけます", "泳げます|およげます"] }
        ],
        u: "料理 が できます し、 チェス も とても 上手 に できます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa memasak dan juga bisa bermain catur dengan sangat mahir."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん の 妹さん は 車 や バイク が 運転できます か。 ブディ: いえ、 まだ 年齢 が 足りなくて 運転できません。",
        ro: "ケンジ: ブディさん の いもうとさん は くるま や バイク が うんてんできます か。 ブディ: いえ、 まだ ねんれい が たりなくて うんてんできません。",
        id: "Kenji: Adik perempuan Budi apakah bisa mengendarai mobil atau motor? | Budi: Belum, karena umurnya masih kurang jadi tidak bisa mengendarai.",
        slots: [
          { target: "運転できます", opts: ["運転できます|うんてんできます", "運転します|うんてんします", "運転した|うんてんした", "運転しよう|うんてんしよう"] },
          { target: "足りなくて", opts: ["足りる|たりる", "足りなくて|たりなくて", "足りた|たりた", "足りよう|たりよう"] },
          { target: "運転できません", opts: ["運転できません|うんてんできません", "運転できます|うんてんできます", "運転しません|うんてんしません", "運転しました|うんてんしました"] }
        ],
        u: "まだ 年齢 が 足りなくて 運転できません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "umurnya masih kurang jadi tidak bisa mengendarai."
      })
    ],

    tips: [
      {
        title: "1. Pembentukan Kata Kerja Potensial (可能形) (N4-048)",
        content: "Diubah dari Bentuk Kamus:\n\n• Kelompok I (-u → -eru):\n  座る → 座れる / 聞く → 聞ける / 泳ぐ → 泳げる / 行く → 行ける / 書く → 書ける / 話す → 話せる.\n• Kelompok II (-ru → -rareru):\n  見る → 見られる / 食べる → 食べられる.\n• Kelompok III (Irregular):\n  来る → 来られる (korareru) / する → できる."
      },
      {
        title: "2. Konjugasi Potensial = Kata Kerja Kelompok II (-eru)",
        content: "Semua kata kerja potensial berubah seperti KK Kelompok II (tinggal ganti akhiran る):\n\n• Kamus: 行ける / 見られる / 来られる / できる\n• Masu: 行けます / 見られます / 来られます / できます\n• Nai: 行けない / 見られない / 来られない / できない\n• Te: 行けて (Contoh: 日本に行けて、うれしかったです) / 見られて / 来られて / できて."
      },
      {
        title: "3. Partikel 'が' vs 'を' & Aturan Wajib 'が' untuk 'できます' (N4-050)",
        content: "• Objek KK Potensial umumnya memakai が (atau boleh を di percakapan modern):\n  日本語が(を)話せます / ジャワ文字が(を)書けます / タイ料理が(を)食べられます / バイクが(を)運転できません.\n\n⚠️ WAJIB memakai が untuk 'KB + が + できます' (DILARANG pakai を!):\n✔️ 私は英語ができます / ケンさんは料理ができます / 彼はチェスができます.\n❌ 私は英語をできます → SALAH!"
      }
    ]
  },

  day33: {
    hafalan: [
      { k: "見えます", r: "みえます", a: "terlihat (secara spontan / alami)" },
      { k: "見えません", r: "みえません", a: "tidak terlihat" },
      { k: "聞こえます", r: "きこえます", a: "terdengar (secara spontan / alami)" },
      { k: "聞こえません", r: "きこえません", a: "tidak terdengar" },
      { k: "見られます", r: "みられます", a: "bisa melihat / menonton (potensial 見る)" },
      { k: "聞けます", r: "きけます", a: "bisa mendengarkan (potensial 聞く)" },
      { k: "月", r: "つき", a: "bulan (di langit)" },
      { k: "波", r: "なみ", a: "ombak" },
      { k: "音", r: "おと", a: "bunyi / suara benda" },
      { k: "コオロギ", r: "コオロギ", a: "jangkrik" },
      { k: "鳴き声", r: "なきごえ", a: "suara hewan / bunyi binatang" },
      { k: "山", r: "やま", a: "gunung" },
      { k: "富士山", r: "ふじさん", a: "Gunung Fuji" },
      { k: "近所", r: "きんじょ", a: "tetangga / lingkungan sekitar" },
      { k: "ピアノ", r: "ピアノ", a: "piano" },
      { k: "きれい", r: "きれい", a: "indah / cantik / bersih (KS-na)" },
      { k: "星", r: "ほし", a: "bintang" },
      { k: "花火", r: "はなび", a: "kembang api" },
      { k: "遠く", r: "とおく", a: "jauh / tempat yang jauh" },
      { k: "霧", r: "きり", a: "kabut" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: ブディさん の お部屋 は 眺め が とても いい です ね。 ブディ: はい、 窓 から 青い 海 が 見えます よ。",
        ro: "ユミ: ブディさん の おへや は ながめ が とても いい です ね。 ブディ: はい、 まど から あおい うみ が みえます よ。",
        id: "Yumi: Kamar Budi pemandangannya sangat bagus ya. | Budi: Ya, dari jendela terlihat laut biru lho.",
        slots: [
          { target: "窓", opts: ["窓|まど", "机|つくえ", "霧|きり", "波|なみ"] },
          { target: "青い", opts: ["青い|あおい", "赤い|あかい", "暗い|くらい", "白い|しろい"] },
          { target: "見えます", opts: ["見えます|みえます", "見られます|みられます", "聞こえます|きこえます", "見ます|みます"] }
        ],
        u: "窓 から 青い 海 が 見えます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dari jendela terlihat laut biru lho."
      }),
      buildN4Item({
        jp: "ケンジ: 今夜 は 空 に 雲 が なくて とても 澄んで います ね。 アユ: ええ、 とても きれい な 月 が 見えます。",
        ro: "ケンジ: こんや は そら に くも が なくて とても すんで います ね。 アユ: ええ、 とても きれい な つき が みえます。",
        id: "Kenji: Malam ini langit tidak berawan dan sangat cerah ya. | Ayu: Ya, terlihat bulan yang sangat indah.",
        slots: [
          { target: "きれい", opts: ["きれい|きれい", "静か|しずか", "大切|たいせつ", "親切|しんせつ"] },
          { target: "月", opts: ["月|つき", "星|ほし", "山|やま", "花火|はなび"] },
          { target: "見えます", opts: ["見えます|みえます", "聞こえます|きこえます", "見せます|みせます", "見ます|みます"] }
        ],
        u: "きれい な 月 が 見えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlihat bulan yang sangat indah."
      }),
      buildN4Item({
        jp: "さくら: 静か な 夜 に なる と 浜辺 から 何 か 音 が します ね。 たけし: はい、 やさしい 波 の 音 が 聞こえます。",
        ro: "さくら: しずか な よる に なる と はまべ から なに か おと が します ね。 たけし: はい、 やさしい なみ の おと が きこえます。",
        id: "Sakura: Kalau malam yang sunyi terdengar suatu bunyi dari tepi pantai ya. | Takeshi: Ya, terdengar bunyi ombak yang lembut.",
        slots: [
          { target: "波", opts: ["波|なみ", "霧|きり", "月|つき", "星|ほし"] },
          { target: "音", opts: ["音|おと", "鳴き声|なきごえ", "近所|きんじょ", "富士山|ふじさん"] },
          { target: "聞こえます", opts: ["聞こえます|きこえます", "見えます|みえます", "聞けます|きけます", "聞きます|ききます"] }
        ],
        u: "波 の 音 が 聞こえます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terdengar bunyi ombak"
      }),
      buildN4Item({
        jp: "リナ: 秋 の 夜 は 田舎 の 庭 が とても 情緒 が あります ね。 シタ: ええ、 草 の 中 から コオロギ の 鳴き声 が 聞こえます。",
        ro: "リナ: あき の よる は いなか の にわ が とても じょうちょ が あります ね。 シタ: ええ、 くさ の なか から コオロギ の なきごえ が きこえます。",
        id: "Rina: Malam musim gugur taman di kampung sangat syahdu ya. | Sita: Ya, dari dalam rumput terdengar suara jangkrik.",
        slots: [
          { target: "コオロギ", opts: ["コオロギ|コオロギ", "ピアノ|ピアノ", "ネコ|ネコ", "コイ|コイ"] },
          { target: "鳴き声", opts: ["鳴き声|なきごえ", "音|おと", "花火|はなび", "波|なみ"] },
          { target: "聞こえます", opts: ["聞こえます|きこえます", "見えます|みえます", "聞けます|きけます", "見られます|みられます"] }
        ],
        u: "コオロギ の 鳴き声 が 聞こえます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terdengar suara jangkrik."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 ここ から 大きな 山 が 見えます か。 ケンジ: いえ、 今朝 は 濃い 霧 が 出ている ので 山 が 見えません。",
        ro: "ブディ: ケンジさん、 ここ から おおきな やま が みえます か。 ケンジ: いえ、 けさ は こい きり が でている ので やま が みえません。",
        id: "Budi: Kenji, dari sini apakah terlihat gunung besar? | Kenji: Tidak, karena pagi ini muncul kabut tebal jadi gunungnya tidak terlihat.",
        slots: [
          { target: "山", opts: ["山|やま", "海|うみ", "月|つき", "星|ほし"] },
          { target: "霧", opts: ["霧|きり", "波|なみ", "花火|はなび", "ピアノ|ピアノ"] },
          { target: "見えません", opts: ["見えません|みえません", "見えます|みえます", "聞こえません|きこえません", "見られません|みられません"] }
        ],
        u: "山 が 見えません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "gunungnya tidak terlihat."
      }),
      buildN4Item({
        jp: "アユ: 遠く の 駅 の アナウンス は ここ まで 聞こえます か。 ユミ: いいえ、 風 が 強くて 遠く の 音 は 聞こえません。",
        ro: "アユ: とおく の えき の アナウンス は ここ まで きこえます か。 ユミ: いいえ、 かぜ が つよくて とおく の おと は きこえません。",
        id: "Ayu: Pengumuman stasiun yang jauh apakah terdengar sampai di sini? | Yumi: Tidak, karena angin kencang suara yang jauh tidak terdengar.",
        slots: [
          { target: "遠く", opts: ["遠く|とおく", "近く|ちかく", "近所|きんじょ", "富士山|ふじさん"] },
          { target: "音", opts: ["音|おと", "霧|きり", "月|つき", "星|ほし"] },
          { target: "聞こえません", opts: ["聞こえません|きこえません", "聞こえます|きこえます", "見えません|みえません", "聞けません|きけません"] }
        ],
        u: "遠く の 音 は 聞こえません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "suara yang jauh tidak terdengar."
      }),
      buildN4Item({
        jp: "たけし: この 教室 は 三階 に ある ので 眺め が いい です ね。 さくら: はい、 ここ から 美しい 山 が 毎日 見えます よ。",
        ro: "たけし: この きょうしつ は さんがい に ある ので ながめ が いい です ね。 さくら: はい、 ここ から うつくしい やま が まいにち みえます よ。",
        id: "Takeshi: Ruang kelas ini berada di lantai tiga jadi pemandangannya bagus ya. | Sakura: Ya, dari sini terlihat gunung yang indah setiap hari lho.",
        slots: [
          { target: "美しい", opts: ["美しい|うつくしい", "暗い|くらい", "寒い|さむい", "狭い|せまい"] },
          { target: "山", opts: ["山|やま", "海|うみ", "月|つき", "霧|きり"] },
          { target: "見えます", opts: ["見えます|みえます", "見られます|みられます", "聞こえます|きこえます", "聞けます|きけます"] }
        ],
        u: "ここ から 美しい 山 が 毎日 見えます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dari sini terlihat gunung yang indah setiap hari lho."
      }),
      buildN4Item({
        jp: "リナ: ブディさん は 日本 に 来て 一番 何 を 楽しみ に しています か。 ブディ: 日本 に 来ました、 やっと 富士山 が 見られます！",
        ro: "リナ: ブディさん は にほん に きて いちばん なに を たのしみ に しています か。 ブディ: にほん に きました、 やっと ふじさん が みられます！",
        id: "Rina: Budi setelah datang ke Jepang apa yang paling kamu nantikan? | Budi: Saya datang ke Jepang, akhirnya bisa melihat Gunung Fuji!",
        slots: [
          { target: "楽しみ に", opts: ["楽しみに|たのしみに", "大切に|たいせつに", "きれいに|きれいに", "静かに|しずかに"] },
          { target: "富士山", opts: ["富士山|ふじさん", "コオロギ|コオロギ", "ピアノ|ピアノ", "花火|はなび"] },
          { target: "見られます", opts: ["見られます|みられます", "見えます|みえます", "聞こえます|きこえます", "聞けます|きけます"] }
        ],
        u: "やっと 富士山 が 見られます！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "akhirnya bisa melihat gunung fuji!"
      }),
      buildN4Item({
        jp: "ケンジ: さっき から 素敵 な クラシック の 音楽 が 聞こえて きます ね。 シタ: ああ、 近所 から ピアノ の 音 が 聞こえます ね。",
        ro: "ケンジ: さっき から すてき な クラシック の おんがく が きこえて きます ね。 シタ: ああ、 きんじょ から ピアノ の おと が きこえます ね。",
        id: "Kenji: Sejak tadi terdengar musik klasik yang indah ya. | Sita: Oh, terdengar bunyi piano dari tetangga ya.",
        slots: [
          { target: "近所", opts: ["近所|きんじょ", "遠く|とおく", "富士山|ふじさん", "霧|きり"] },
          { target: "ピアノ", opts: ["ピアノ|ピアノ", "コオロギ|コオロギ", "チェス|チェス", "サーフィン|サーフィン"] },
          { target: "聞こえます", opts: ["聞こえます|きこえます", "聞けます|きけます", "見えます|みえます", "見られます|みられます"] }
        ],
        u: "近所 から ピアノ の 音 が 聞こえます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terdengar bunyi piano dari tetangga ya."
      }),
      buildN4Item({
        jp: "アユ: ユミさん、 大事 な 話 が ある ので 今 少し 時間 が ありますか。 私 の アドバイス が 聞けます か。 ユミ: はい、 聞きます。",
        ro: "アユ: ユミさん、 だいじ な はなし が ある ので いま すこし じかん が ありますか。 わたし の アドバイス が きけます か。 ユミ: はい、 ききます。",
        id: "Ayu: Yumi, ada pembicaraan penting jadi sekarang ada waktu sebentar? Apakah bisa dengar nasihat saya? | Yumi: Ya, saya dengarkan.",
        slots: [
          { target: "大事 な", opts: ["大事な|だいじな", "大事だ|だいじだ", "大事に|だいじに", "大事の|だいじの"] },
          { target: "アドバイス", opts: ["アドバイス|アドバイス", "ピアノ|ピアノ", "コオロギ|コオロギ", "レッスン|レッスン"] },
          { target: "聞けます", opts: ["聞けます|きけます", "聞こえます|きこえます", "見えます|みえます", "見られます|みられます"] }
        ],
        u: "私 の アドバイス が 聞けます か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "apakah bisa dengar nasihat saya?"
      }),
      buildN4Item({
        jp: "ブディ: 「山 が 見えます」 と 「山 が 見られます」 は 同じ 意味 です か。 ケンジ: 「見えます」 は 自然 に 目 に 入る こと です。",
        ro: "ブディ: 「やま が みえます」 と 「やま が みられます」 は おなじ いみ です か。 ケンジ: 「みえます」 は しぜん に め に はいる こと です。",
        id: "Budi: Apakah 'yama ga miemasu' dan 'yama ga miraremasu' bermakna sama? | Kenji: 'Miemasu' berarti masuk ke mata secara alami.",
        slots: [
          { target: "同じ", opts: ["同じ|おなじ", "違う|ちがう", "明るい|あかるい", "美しい|うつくしい"] },
          { target: "自然 に", opts: ["自然に|しぜんに", "自然な|しぜんな", "自然だ|しぜんだ", "自然の|しぜんの"] },
          { target: "入る", opts: ["入る|はいる", "入って|はいって", "入った|はいった", "入れる|はいれる"] }
        ],
        u: "自然 に 目 に 入る こと です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "masuk ke mata secara alami."
      }),
      buildN4Item({
        jp: "さくら: 「音楽 が 聞こえます」 と 「音楽 が 聞けます」 は どう 違います か。 たけし: 「聞けます」 は 意図的 に 聴く 能力 や 条件 です。",
        ro: "さくら: 「おんがく が きこえます」 と 「おんがく が きけます」 は どう ちがいます か。 たけし: 「きけます」 は いとてき に きく のうりょく や じょうけん です。",
        id: "Sakura: Apa perbedaan 'ongaku ga kikoemasu' dan 'ongaku ga kikemasu'? | Takeshi: 'Kikemasu' menyatakan kemampuan atau kondisi untuk mendengarkan secara sengaja.",
        slots: [
          { target: "違います", opts: ["違います|ちがいます", "見えます|みえます", "聞こえます|きこえます", "見られます|みられます"] },
          { target: "能力", opts: ["能力|のうりょく", "鳴き声|なきごえ", "富士山|ふじさん", "近所|きんじょ"] },
          { target: "条件", opts: ["条件|じょうけん", "霧|きり", "波|なみ", "星|ほし"] }
        ],
        u: "意図的 に 聴く 能力 や 条件 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemampuan atau kondisi untuk mendengarkan secara sengaja."
      }),
      buildN4Item({
        jp: "リナ: 高い 山 の 上 の 夜空 は とても 美しい でしょう ね。 シタ: はい、 たくさん の 星 が とても きれい に 見えます。",
        ro: "リナ: たかい やま の うえ の よぞら は とても うつくしい でしょう ね。 シタ: はい、 たくさん の ほし が とても きれい に みえます。",
        id: "Rina: Langit malam di atas gunung tinggi pasti sangat indah ya. | Sita: Ya, banyak bintang terlihat dengan sangat indah.",
        slots: [
          { target: "美しい", opts: ["美しい|うつくしい", "暗い|くらい", "涼しい|すずしい", "優しい|やさしい"] },
          { target: "星", opts: ["星|ほし", "月|つき", "霧|きり", "波|なみ"] },
          { target: "見えます", opts: ["見えます|みえます", "聞こえます|きこえます", "見ます|みます", "見られます|みられます"] }
        ],
        u: "たくさん の 星 が とても きれい に 見えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "banyak bintang terlihat dengan sangat indah."
      }),
      buildN4Item({
        jp: "ユミ: 今夜 は 大きな 夏祭り の 花火 大会 が あります ね！ アユ: 屋上 から きれい な 花火 が 見えます し 音 も 聞こえます。",
        ro: "ユミ: こんや は おおきな なつまつり の はなび たいかい が あります ね！ アユ: おくじょう から きれい な はなび が みえます し おと も きこえます。",
        id: "Yumi: Malam ini ada festival kembang api musim panas yang besar ya! | Ayu: Dari atap gedung terlihat kembang api yang indah dan bunyinya juga terdengar.",
        slots: [
          { target: "花火", opts: ["花火|はなび", "星|ほし", "月|つき", "霧|きり"] },
          { target: "見えます", opts: ["見えます|みえます", "見られます|みられます", "見ます|みます", "見せます|みせます"] },
          { target: "聞こえます", opts: ["聞こえます|きこえます", "聞けます|きけます", "聞きます|ききます", "見えます|みえます"] }
        ],
        u: "きれい な 花火 が 見えます し 音 も 聞こえます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlihat kembang api yang indah dan bunyinya juga terdengar."
      }),
      buildN4Item({
        jp: "ケンジ: 美術館 の 特別 チケット を 買う と 何 が でき ます か。 ブディ: 有名 な 日本 画家 の 絵 が 近く で ゆっくり 見られます よ。",
        ro: "ケンジ: びじゅつかん の とくべつ チケット を かう と なに が でき ます か。 ブディ: ゆうめい な にほん がか の え が ちかく で ゆっくり みられます よ。",
        id: "Kenji: Kalau membeli tiket khusus museum seni, apa yang bisa dilakukan? | Budi: Bisa melihat lukisan pelukis Jepang terkenal dari dekat dengan santai lho.",
        slots: [
          { target: "買う", opts: ["買う|かう", "買って|かって", "買った|かった", "買おう|かおう"] },
          { target: "近く", opts: ["近く|ちかく", "遠く|とおく", "近所|きんじょ", "部屋|へや"] },
          { target: "見られます", opts: ["見られます|みられます", "見えます|みえます", "聞こえます|きこえます", "聞けます|きけます"] }
        ],
        u: "絵 が 近く で ゆっくり 見られます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "melihat lukisan pelukis jepang terkenal dari dekat dengan santai lho."
      }),
      buildN4Item({
        jp: "たけし: 遠く に 住んで いる 学生 も 先生 の セミナー に 参加 できます か。 さくら: はい、 動画 で 先生 の 講義 が 聞けます よ。",
        ro: "たけし: とおく に すんで いる がくせい も せんせい の セミナー に さんか できます か。 さくら: はい、 どうが で せんせい の こうぎ が きけます よ。",
        id: "Takeshi: Siswa yang tinggal di tempat jauh pun apakah bisa ikut seminar guru? | Sakura: Ya, lewat video bisa mendengarkan kuliah guru lho.",
        slots: [
          { target: "遠く", opts: ["遠く|とおく", "近く|ちかく", "近所|きんじょ", "富士山|ふじさん"] },
          { target: "参加", opts: ["参加|さんか", "出席|しゅっせき", "予約|よやく", "出発|しゅっぱつ"] },
          { target: "聞けます", opts: ["聞けます|きけます", "聞こえます|きこえます", "見えます|みえます", "見られます|みられます"] }
        ],
        u: "先生 の 講義 が 聞けます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa mendengarkan kuliah guru lho."
      }),
      buildN4Item({
        jp: "リナ: 海辺 で 友達 と 電話 しよう と しました が どう でした か。 アユ: 波 の 音 が 大きくて 友達 の 声 が 聞こえませんでした。",
        ro: "リナ: うみべ で ともだち と でんわ しよう と しました が どう でした か。 アユ: なみ の おと が おおきくて ともだち の こえ が きこえませんでした。",
        id: "Rina: Di tepi pantai kamu mencoba menelepon teman, bagaimana hasilnya? | Ayu: Karena suara ombak besar, suara teman tidak terdengar.",
        slots: [
          { target: "波", opts: ["波|なみ", "霧|きり", "月|つき", "星|ほし"] },
          { target: "大きくて", opts: ["大きい|おおきい", "大きくて|おおきくて", "大きく|おおきく", "大きかった|おおきかった"] },
          { target: "聞こえませんでした", opts: ["聞こえませんでした|きこえませんでした", "聞こえます|きこえます", "見えませんでした|みえませんでした", "聞けませんでした|きけませんでした"] }
        ],
        u: "友達 の 声 が 聞こえませんでした。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "suara teman tidak terdengar."
      }),
      buildN4Item({
        jp: "シタ: 夕方 まで ずっと 曇って いました が 夜 は どう でした か。 ブディ: 霧 が 晴れて 窓 から きれい な 月 が 見えました。",
        ro: "シタ: ゆうがた まで ずっと くもって いました が よる は どう でした か。 ブディ: きり が はれて まど から きれい な つき が みえました。",
        id: "Sita: Sampai sore terus mendung, malamnya bagaimana? | Budi: Kabutnya cerah dan dari jendela terlihat bulan yang indah.",
        slots: [
          { target: "霧", opts: ["霧|きり", "波|なみ", "音|おと", "花火|はなび"] },
          { target: "月", opts: ["月|つき", "星|ほし", "山|やま", "海|うみ"] },
          { target: "見えました", opts: ["見えました|みえました", "見えません|みえません", "聞こえました|きこえました", "見られました|みられました"] }
        ],
        u: "窓 から きれい な 月 が 見えました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dari jendela terlihat bulan yang indah."
      }),
      buildN4Item({
        jp: "ユミ: さっき 外 で 何 か 楽しい こと が ありました か。 ケンジ: 近所 から 元気 な 子ども の 笑い声 が 聞こえました よ。",
        ro: "ユミ: さっき そと で なに か たのしい こと が ありました か。 ケンジ: きんじょ から げんき な こども の わらいごえ が きこえました よ。",
        id: "Yumi: Tadi di luar apakah ada hal yang menyenangkan? | Kenji: Dari tetangga terdengar suara tawa anak-anak yang bersemangat lho.",
        slots: [
          { target: "楽しい", opts: ["楽しい|たのしい", "悲しい|かなしい", "暗い|くらい", "痛い|いたい"] },
          { target: "近所", opts: ["近所|きんじょ", "遠く|とおく", "富士山|ふじさん", "海|うみ"] },
          { target: "聞こえました", opts: ["聞こえました|きこえました", "聞こえません|きこえません", "見えました|みえました", "聞けました|きけました"] }
        ],
        u: "子ども の 笑い声 が 聞こえました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terdengar suara tawa anak-anak yang bersemangat lho."
      }),
      buildN4Item({
        jp: "さくら: ほら、 遠く に 雪 を かぶった 富士山 が 見えます ね。 たけし: あっ、 庭 から コオロギ の 鳴き声 も 聞こえます よ。",
        ro: "さくら: ほら、 とおく に ゆき を かぶった ふじさん が みえます ね。 たけし: あっ、 にわ から コオロギ の なきごえ も きこえます よ。",
        id: "Sakura: Lihat, di kejauhan terlihat Gunung Fuji yang berselimut salju ya. | Takeshi: Wah, dari taman suara jangkrik juga terdengar lho.",
        slots: [
          { target: "遠く", opts: ["遠く|とおく", "近所|きんじょ", "近く|ちかく", "部屋|へや"] },
          { target: "富士山", opts: ["富士山|ふじさん", "月|つき", "星|ほし", "花火|はなび"] },
          { target: "鳴き声", opts: ["鳴き声|なきごえ", "音|おと", "ピアノ|ピアノ", "波|なみ"] }
        ],
        u: "遠く に 雪 を かぶった 富士山 が 見えます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "di kejauhan terlihat gunung fuji yang berselimut salju ya."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ケンジ: ブディさん の 別荘 は とても 気持ち が いい です ね。 ブディ: はい、 大きい 窓 から 星 も 海 も 見えます よ。",
        ro: "ケンジ: ブディさん の べっそう は とても きもち が いい です ね。 ブディ: はい、 おおきい まど から ほし も うみ も みえます よ。",
        id: "Kenji: Vila Budi sangat nyaman ya. | Budi: Ya, dari jendela besar terlihat bintang maupun laut lho.",
        slots: [
          { target: "窓", opts: ["窓|まど", "霧|きり", "波|なみ", "山|やま"] },
          { target: "星", opts: ["星|ほし", "花火|はなび", "月|つき", "コオロギ|コオロギ"] },
          { target: "見えます", opts: ["見えます|みえます", "聞こえます|きこえます", "見られます|みられます", "聞けます|きけます"] }
        ],
        u: "星 も 海 も 見えます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlihat bintang maupun laut lho."
      }),
      buildN4Item({
        jp: "アユ: 田舎 の 海辺 の 夜 は どんな 音 が します か。 ユミ: 波 の 音 と 草むら の コオロギ の 鳴き声 が 聞こえます。",
        ro: "アユ: いなか の うみべ の よる は どんな おと が します か。 ユミ: なみ の おと と くさむら の コオロギ の なきごえ が きこえます。",
        id: "Ayu: Malam di tepi pantai kampung halaman terdengar bunyi seperti apa? | Yumi: Terdengar bunyi ombak dan suara jangkrik di rerumputan.",
        slots: [
          { target: "波", opts: ["波|なみ", "霧|きり", "花火|はなび", "ピアノ|ピアノ"] },
          { target: "鳴き声", opts: ["鳴き声|なきごえ", "近所|きんじょ", "富士山|ふじさん", "月|つき"] },
          { target: "聞こえます", opts: ["聞こえます|きこえます", "見えます|みえます", "聞けます|きけます", "見られます|みられます"] }
        ],
        u: "コオロギ の 鳴き声 が 聞こえます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "suara jangkrik di rerumputan."
      }),
      buildN4Item({
        jp: "さくら: 今朝 は 天気 が 悪くて 山 の 上 の 花火 が 見えます か。 たけし: いいえ、 濃い 霧 で 山 も 花火 も 全然 見えません。",
        ro: "さくら: けさ は てんき が わるくて やま の うえ の はなび が みえます か。 たけし: いいえ、 こい きり で やま も はなび も ぜんぜん みえません。",
        id: "Sakura: Pagi ini cuacanya buruk, apakah kembang api di atas gunung terlihat? | Takeshi: Tidak, karena kabut tebal gunung maupun kembang api sama sekali tidak terlihat.",
        slots: [
          { target: "霧", opts: ["霧|きり", "波|なみ", "星|ほし", "月|つき"] },
          { target: "花火", opts: ["花火|はなび", "ピアノ|ピアノ", "コオロギ|コオロギ", "海|うみ"] },
          { target: "見えません", opts: ["見えません|みえません", "見えます|みえます", "聞こえません|きこえません", "見られません|みられません"] }
        ],
        u: "山 も 花火 も 全然 見えません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "gunung maupun kembang api sama sekali tidak terlihat."
      }),
      buildN4Item({
        jp: "リナ: シタさん の お部屋 の 窓 から は 何 が 見えます か。 シタ: 遠く に 山 が 見えます し、 日本 へ 行けば 富士山 も 見られます。",
        ro: "リナ: シタさん の おへや の まど から は なに が みえます か。 シタ: とおく に やま が みえます し、 にほん へ いけば ふじさん も みられます。",
        id: "Rina: Dari jendela kamar Sita apa yang terlihat? | Sita: Di kejauhan terlihat gunung, dan kalau pergi ke Jepang bisa melihat Gunung Fuji juga.",
        slots: [
          { target: "遠く", opts: ["遠く|とおく", "近所|きんじょ", "近く|ちかく", "部屋|へや"] },
          { target: "見えます", opts: ["見えます|みえます", "見られます|みられます", "聞こえます|きこえます", "聞けます|きけます"] },
          { target: "見られます", opts: ["見られます|みられます", "見えます|みえます", "聞こえます|きこえます", "聞けます|きけます"] }
        ],
        u: "富士山 も 見られます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa melihat gunung fuji juga."
      }),
      buildN4Item({
        jp: "ブディ: あっ、 近所 から きれいな ピアノ の 音 が 聞こえます ね。 ケンジ: ああ、 コンサート に 行けば もっと すごい 演奏 が 聞けます よ。",
        ro: "ブディ: あっ、 きんじょ から きれいな ピアノ の おと が きこえます ね。 ケンジ: ああ、 コンサート に いけば もっと すごい えんそう が きけます よ。",
        id: "Budi: Wah, terdengar bunyi piano yang indah dari tetangga ya. | Kenji: Oh, kalau pergi ke konser bisa mendengarkan pertunjukan yang lebih hebat lho.",
        slots: [
          { target: "近所", opts: ["近所|きんじょ", "遠く|とおく", "海|うみ", "富士山|ふじさん"] },
          { target: "聞こえます", opts: ["聞こえます|きこえます", "聞けます|きけます", "見えます|みえます", "見られます|みられます"] },
          { target: "聞けます", opts: ["聞けます|きけます", "聞こえます|きこえます", "見えます|みえます", "見られます|みられます"] }
        ],
        u: "もっと すごい 演奏 が 聞けます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisa mendengarkan pertunjukan yang lebih hebat lho."
      })
    ],

    tips: [
      {
        title: "1. Tangkapan Indera Spontan: KB が 見えます / 聞こえます (N4-051)",
        content: "Dipakai saat objek/bunyi tertangkap oleh mata/telinga secara SPONTAN atau ALAMI tanpa sengaja:\n\n• Terlihat → 窓から海が見えます / きれいな月が見えます / 霧で山が見えません.\n• Terdengar → 波の音が聞こえます / コオロギの鳴き声が聞こえます / 遠くの音は聞こえません."
      },
      {
        title: "2. Perbedaan: 見えます / 聞こえます vs 見られます / 聞けます",
        content: "• 見えます / 聞こえます → KK Intransitif (bukan bentuk potensial!): tangkapan indera alami yang masuk ke mata/telinga.\n  Contoh: ここから山が見えます / 近所からピアノの音が聞こえます.\n\n• 見られます / 聞けます → KK Transitif bentuk POTENSIAL (dari 見る / 聞く): menyatakan kemampuan atau kesempatan sengaja melihat/mendengar.\n  Contoh: 日本に来ました。やっと富士山が見られます / 私のアドバイスが聞けますか？"
      },
      {
        title: "3. Tips Cepat Memilih Partikel & Bentuk",
        content: "• Baik 見えます/聞こえます maupun 見られます/聞けます hampir selalu menggunakan partikel が di depan objeknya.\n• Jika subjeknya 'benda/suara yang secara alami muncul di hadapan kita' → pilih 見えます / 聞こえます.\n• Jika menekankan 'bisa/sempat/berkesempatan melihat atau mendengarkan dengan sengaja' → pilih 見られます / 聞けます."
      }
    ]
  }
});
