// ==========================================
// KURIKULUM JLPT N4: HARI 1 - 20
// ==========================================

Object.assign(N4_DB, {
  day1: {
    hafalan: [
      { k: "かもしれません", r: "かもしれません", a: "mungkin (mood perkiraan)" },
      { k: "はずです", r: "はずです", a: "pasti / seharusnya (mood keyakinan)" },
      { k: "らしいです", r: "らしいです", a: "kabarnya / katanya (mood kabar angin)" },
      { k: "でしょう", r: "でしょう", a: "kemungkinan / bukan begitu (mood dugaan)" },
      { k: "思います", r: "おもいます", a: "berpikir / berniat (keputusan baru)" },
      { k: "思っています", r: "おもっています", a: "berniat (sudah dipikirkan sejak dulu)" },
      { k: "頑張ろう", r: "がんばろう", a: "ayo bersemangat / akan berusaha (maksud)" },
      { k: "寝よう", r: "ねよう", a: "ayo tidur / berniat tidur (maksud)" },
      { k: "食べよう", r: "たべよう", a: "ayo makan (maksud)" },
      { k: "行こう", r: "いこう", a: "ayo pergi (maksud)" },
      { k: "座ろう", r: "すわろう", a: "ayo duduk (maksud)" },
      { k: "泳ごう", r: "およごう", a: "ayo berenang / berniat berenang (maksud)" },
      { k: "買おう", r: "かおう", a: "ayo beli / berniat membeli (maksud)" },
      { k: "見よう", r: "みよう", a: "ayo lihat / mari menonton (maksud)" },
      { k: "来よう", r: "こよう", a: "ayo datang / berniat datang (maksud)" },
      { k: "しよう", r: "しよう", a: "ayo lakukan / mari (maksud dari する)" },
      { k: "復習", r: "ふくしゅう", a: "mengulang pelajaran / review" },
      { k: "将来", r: "しょうらい", a: "masa depan" },
      { k: "予定", r: "よてい", a: "rencana / jadwal" },
      { k: "卒業", r: "そつぎょう", a: "kelulusan / lulus" }
    ],

    materi: [
      buildN4Item({
        jp: "ケンジ: ブディ、 電車 が 来た よ。 もう 八時 前 だ から、 急いで 駅 へ 行こう！ ブディ: わかった。 今日 は 大事 な テスト が ある ね。 ケンジ: うん、 試験 の 前 に 少し ノート を 見よう。 一緒 に 頑張ろう！",
        ro: "ケンジ: ブディ、 でんしゃ が きた よ。 もう はちじ まえ だ から、 いそいで えき へ いこう！ ブディ: わかった。 きょう は だいじ な テスト が ある ね。 ケンジ: うん、 しけん の まえ に すこし ノート を みよう。 いっしょ に がんばろう！",
        id: "Kenji: Budi, keretanya sudah datang lho. Karena sudah hampir jam delapan, ayo cepat pergi ke stasiun! | Budi: Oke. Hari ini ada ujian penting ya. | Kenji: Ya, sebelum ujian ayo lihat catatan sebentar. Ayo berjuang bersama!",
        slots: [
          { target: "行こう", opts: ["行く|いく", "行った|いった", "行こう|いこう", "行きます|いきます"] },
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "頑張ろう", opts: ["頑張る|がんばる", "頑張っている|がんばっている", "頑張ろう|がんばろう", "頑張りましょう|がんばりましょう"] }
        ],
        u: "一緒 に 頑張ろう！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Ayo berjuang bersama!"
      }),
      buildN4Item({
        jp: "シタ: アユさん、 まだ ノート を 書いています か。 もう 十二時 に なりました よ。 アユ: うん、 さっき まで 漢字 の 復習 を していた よ。 でも、 とても 眠く なった から、 今日 は もう 寝よう。 シタ: そう です ね。 電気 を 消して 休みましょう。",
        ro: "シタ: アユさん、 まだ ノート を かいています か。 もう じゅうにじ に なりました よ。 アユ: うん、 さっき まで かんじ の ふくしゅう を していた よ。 でも、 とても ねむく なった から、 きょう は もう ねよう。 シタ: そう です ね。 でんき を けして やすみましょう。",
        id: "Sita: Ayu, apakah kamu masih menulis catatan? Sudah jam dua belas lho. | Ayu: Ya, sampai barusan aku me-review Kanji. Tapi karena sudah sangat mengantuk, hari ini aku tidur saja ah. | Sita: Benar juga. Ayo matikan lampu dan beristirahat.",
        slots: [
          { target: "していた", opts: ["する|する", "している|している", "していた|していた", "しよう|しよう"] },
          { target: "眠く", opts: ["眠い|ねむい", "眠く|ねむく", "眠くて|ねむくて", "眠かった|ねむかった"] },
          { target: "寝よう", opts: ["寝る|ねる", "寝た|ねた", "寝よう|ねよう", "寝ている|ねている"] }
        ],
        u: "今日 は もう 寝よう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini aku tidur saja ah"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 午前 の 授業 が 終わった ね。 おなか が すいた？ ケンジ: うん、 すごく すいた よ。 でも、 駅 の 前 の 店 は 今 いっぱい かもしれない ね。 タロウ: じゃ、 大学 の 近く に 新しい 店 が できた から、 そこ で 食べよう！ ケンジ: 賛成。 安くて おいしい らしい よ。",
        ro: "タロウ: ケンジ、 ごぜん の じゅぎょう が おわった ね。 おなか が すいた？ ケンジ: うん、 すごく すいた よ。 でも、 えき の まえ の みせ は いま いっぱい かもしれない ね。 タロウ: じゃ、 だいがく の ちかく に あたらしい みせ が できた から、 そこ で たべよう！ ケンジ: さんせい。 やすくて おいしい らしい よ。",
        id: "Taro: Kenji, pelajaran pagi sudah selesai ya. Apakah kamu lapar? | Kenji: Ya, lapar sekali lho. Tapi, toko di depan stasiun sekarang mungkin penuh ya. | Taro: Kalau begitu, karena ada toko baru di dekat universitas, ayo makan di sana! | Kenji: Setuju. Kabarnya murah dan enak lho.",
        slots: [
          { target: "いっぱい", opts: ["いっぱい|いっぱい", "いっぱいな|いっぱいな", "いっぱいの|いっぱいの", "いっぱいだ|いっぱいだ"] },
          { target: "食べよう", opts: ["食べる|たべる", "食べた|たべた", "食べよう|たべよう", "食べている|たべている"] },
          { target: "おいしい", opts: ["おいしい|おいしい", "おいしくて|おいしくて", "おいしく|おいしく", "おいしいだ|おいしいだ"] }
        ],
        u: "そこ で 食べよう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayo makan di sana!"
      }),
      buildN4Item({
        jp: "ブディ: タロウ、 二時間 も 電車 に 乗っていた から、 足 が 痛く なった よ。 タロウ: あっ、 ちょうど あの 席 が 空いた ね。 荷物 を 棚 に 置いて、 あそこ に 座ろう。 ブディ: 助かる よ。 次 の 駅 まで まだ 三十分 ある から ね。",
        ro: "ブディ: タロウ、 にじかん も でんしゃ に のっていた から、 あし が いたく なった よ。 タロウ: あっ、 ちょうど あの せき が あいた ね。 にもつ を たな に おいて、 あそこ に すわろう。 ブディ: たすかる よ。 つぎ の えき まで まだ さんじゅっぷん ある から ね。",
        id: "Budi: Taro, karena naik kereta sampai dua jam, kakiku jadi pegal lho. | Taro: Eh, pas sekali kursi itu baru kosong ya. Ayo taruh barang di rak, lalu duduk di sana. | Budi: Tertolong sekali. Soalnya sampai stasiun berikutnya masih ada tiga puluh menit lagi.",
        slots: [
          { target: "乗っていた", opts: ["乗る|のる", "乗っている|のっている", "乗っていた|のっていた", "乗ろう|のろう"] },
          { target: "痛く", opts: ["痛い|いたい", "痛く|いたく", "痛くて|いたくて", "痛かった|いたかった"] },
          { target: "座ろう", opts: ["座る|すわる", "座った|すわった", "座ろう|すわろう", "座って|すわって"] }
        ],
        u: "あそこ に 座ろう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "duduk di sana"
      }),
      buildN4Item({
        jp: "さくら: リナさん は 大学 を 卒業 した後、 すぐ 国 へ 帰ります か。 リナ: いいえ、 去年 から 日本 の 会社 で 働こう と 思っています。 さくら: すごい 予定 です ね。 ご両親 も 喜んでいる はず です よ。 リナ: ありがとう ございます。 妹 も 来年、 日本 の 大学 へ 留学 に 来よう と 思っています。",
        ro: "さくら: リナさん は だいがく を そつぎょう したあと、 すぐ くに へ かえります か。 リナ: いいえ、 きょねん から にほん の かいしゃ で はたらこう と おもっています。 さくら: すごい よてい です ね。 ごりょうしん も よろこんでいる はず です よ。 リナ: ありがとう ございます。 いもうと も らいねん、 にほん の だいがく へ りゅうがく に こよう と おもっています。",
        id: "Sakura: Rina, setelah lulus dari universitas, apakah langsung pulang ke negara asal? | Rina: Tidak, sejak tahun lalu saya berniat bekerja di perusahaan Jepang. | Sakura: Rencana yang hebat ya. Orang tua Anda pasti juga ikut senang lho. | Rina: Terima kasih. Adik perempuan saya juga berniat datang ke universitas Jepang tahun depan untuk studi ke luar negeri.",
        slots: [
          { target: "働こう", opts: ["働く|はたらく", "働いた|はたらいた", "働こう|はたらこう", "働いている|はたらいている"] },
          { target: "喜んでいる", opts: ["喜ぶ|よろこぶ", "喜んでいる|よろこんでいる", "喜ぼう|よろこぼう", "喜んで|よろこんで"] },
          { target: "来よう", opts: ["来る|くる", "来た|きた", "来よう|こよう", "来ている|きている"] }
        ],
        u: "日本 の 会社 で 働こう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya berniat bekerja di perusahaan Jepang"
      }),
      buildN4Item({
        jp: "アユ: ブディさん、 今朝 の 天気予報 を 見ました か。 ブディ: いいえ、 見ません でした。 今日 は 午後 から 雨 です か。 アユ: はい、 三時 ごろ から 強く 降る かもしれません。 傘 を 忘れない で ください。 ブディ: わかりました。 それ なら、 今日 は 授業 の 後、 まっすぐ 家 へ 帰ろう と 思います。",
        ro: "アユ: ブディさん、 けさ の てんきよほう を みました か。 ブディ: いいえ、 みません でした。 きょう は ごご から あめ です か。 アユ: はい、 さんじ ごろ から つよく ふる かもしれません。 かさ を わすれない で ください。 ブディ: わかりました。 それ なら、 きょう は じゅぎょう の あと、 まっすぐ いえ へ かえろう と おもいます。",
        id: "Ayu: Budi, apakah tadi pagi melihat prakiraan cuaca? | Budi: Tidak, saya tidak melihatnya. Hari ini apakah mulai siang hujan? | Ayu: Ya, sekitar jam tiga mungkin akan turun hujan deras. Tolong jangan lupa payung. | Budi: Mengerti. Kalau begitu, hari ini setelah kelas selesai saya berniat langsung pulang ke rumah.",
        slots: [
          { target: "強く", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "降る", opts: ["降る|ふる", "降って|ふって", "降った|ふった", "降ろう|ふろう"] },
          { target: "帰ろう と 思います", opts: ["帰る|かえる", "帰った|かえった", "帰ろうと思います|かえろうとおもいます", "帰ろうと思っています|かえろうとおもっています"] }
        ],
        u: "まっすぐ 家 へ 帰ろう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya berniat langsung pulang ke rumah"
      }),
      buildN4Item({
        jp: "リナ: ケンジさん、 今朝 の ニュース で 聞きました か。 来週 から 一週間、 ずっと 雨 が 降る らしい です よ。 ケンジ: 本当 です か。 私 の 傘 は とても 古く なりました から、 今日 の 帰り に 新しい 傘 を 買おう と 思います。 リナ: デパート の 地下 に 軽くて 丈夫 な 傘 が たくさん あります よ。",
        ro: "リナ: ケンジさん、 けさ の ニュース で ききました か。 らいしゅう から いっしゅうかん、 ずっと あめ が ふる らしい です よ。 ケンジ: ほんとう です か。 わたし の かさ は とても ふるく なりました から、 きょう の かえり に あたらしい かさ を かおう と おもいます。 リナ: デパート の ちか に かるくて じょうぶ な かさ が たくさん あります よ。",
        id: "Rina: Kenji, apakah kamu dengar di berita tadi pagi? Kabarnya mulai minggu depan selama satu minggu akan terus turun hujan lho. | Kenji: Benarkah? Karena payung saya sudah menjadi sangat tua, sepulang hari ini saya berniat membeli payung baru. | Rina: Di lantai bawah tanah mal ada banyak payung yang ringan dan kokoh lho.",
        slots: [
          { target: "降る", opts: ["降る|ふる", "降って|ふって", "降った|ふった", "降ろう|ふろう"] },
          { target: "買おう", opts: ["買う|かう", "買った|かった", "買おう|かおう", "買っている|かっている"] },
          { target: "軽くて", opts: ["軽い|かるい", "軽く|かるく", "軽くて|かるくて", "軽かった|かるかった"] }
        ],
        u: "新しい 傘 を 買おう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya berniat membeli payung baru"
      }),
      buildN4Item({
        jp: "アユ: タロウ、 今週 の 日曜日 は 暖かく なる でしょう。 タロウ: うん、 天気 も よさそう だ ね。 最近 ぜんぜん 運動 していない から、 朝 から プール で 泳ごう！ アユ: いい ね！ たくさん 泳いで、 お昼 は 近く の 店 で パスタ を 食べよう。",
        ro: "アユ: タロウ、 こんしゅう の にちようび は あたたかく なる でしょう。 タロウ: うん、 てんき も よさそう だ ね。 さいきん ぜんぜん うんどう していない から、 あさ から プール で およごう！ アユ: いい ね！ たくさん およいで、 おひる は ちかく の みせ で パスタ を たべよう。",
        id: "Ayu: Taro, hari Minggu minggu ini kelihatannya akan menjadi hangat ya. | Taro: Ya, cuacanya juga terlihat bagus ya. Karena akhir-akhir ini sama sekali tidak berolahraga, ayo berenang di kolam renang sejak pagi! | Ayu: Boleh juga! Setelah banyak berenang, makan siangnya ayo makan pasta di toko dekat sana.",
        slots: [
          { target: "暖かく", opts: ["暖かい|あたたかい", "暖かく|あたたかく", "暖かくて|あたたかくて", "暖かかった|あたたかかった"] },
          { target: "していない", opts: ["しない|しない", "している|している", "していない|していない", "しよう|しよう"] },
          { target: "泳ごう", opts: ["泳ぐ|およぐ", "泳いだ|およいだ", "泳ごう|およごう", "泳ぎます|およぎます"] }
        ],
        u: "プール で 泳ごう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayo berenang di kolam renang"
      }),
      buildN4Item({
        jp: "ユミ: シタ、 明日 の 午後 の 予定 は もう 決まった？ シタ: うん、 三時 まで 図書館 で 勉強 する よ。 その後 は 暇 だ よ。 ユミ: じゃ、 四時 に 駅 の 前 で 会う 約束 を しよう！ 母 の 誕生日 の プレゼント を 選びたい の。",
        ro: "ユミ: シタ、 あした の ごご の よてい は もう きまった？ シタ: うん、 さんじ まで としょかん で べんきょう する よ。 そのご は ひま だ よ。 ユミ: じゃ、 よじ に えき の まえ で あう やくそく を しよう！ はは の たんじょうび の プレゼント を えらびたい の。",
        id: "Yumi: Sita, apakah jadwal besok siang sudah diputuskan? | Sita: Ya, sampai jam tiga aku belajar di perpustakaan. Setelah itu senggang kok. | Yumi: Kalau begitu, ayo buat janji bertemu di depan stasiun jam empat! Aku ingin memilih hadiah ulang tahun ibu.",
        slots: [
          { target: "決まった", opts: ["決まる|きまる", "決まった|きまった", "決まろう|きまろう", "決まっている|きまっている"] },
          { target: "暇 だ", opts: ["暇|ひま", "暇な|ひまな", "暇で|ひまで", "暇だ|ひまだ"] },
          { target: "しよう", opts: ["する|する", "した|した", "しよう|しよう", "しています|しています"] }
        ],
        u: "会う 約束 を しよう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayo buat janji bertemu"
      }),
      buildN4Item({
        jp: "ケンジ: タロウ、 今週 の 土曜日 に 面白い 映画 が 始まる よ。 タロウ: へえ、 どんな 映画 な の？ ケンジ: 日本 の 歴史 の 映画 で、 とても 有名 らしい よ。 夕方 から 一緒 に 映画館 で 見よう！ タロウ: いい ね！ 私 は 将来、 映画 の 仕事 を したい から、 ぜひ 見たい よ。",
        ro: "ケンジ: タロウ、 こんしゅう の どようび に おもしろい えいが が はじまる よ。 タロウ: へえ、 どんな えいが な の？ ケンジ: にほん の れきし の えいが で、 とても ゆうめい らしい よ。 ゆうがた から いっしょ に えいがかん で みよう！ タロウ: いい ね！ わたし は しょうらい、 えいが の しごと を したい から、 ぜひ みたい よ。",
        id: "Kenji: Taro, hari Sabtu minggu ini ada film menarik yang mulai tayang lho. | Taro: Wah, film yang seperti apa? | Kenji: Film sejarah Jepang, dan kabarnya sangat terkenal lho. Ayo tonton bersama di bioskop mulai sore! | Taro: Bagus juga! Karena di masa depan aku ingin bekerja di bidang film, aku pasti ingin menontonnya.",
        slots: [
          { target: "有名", opts: ["有名|ゆうめい", "有名な|ゆうめいな", "有名で|ゆうめいで", "有名だ|ゆうめいだ"] },
          { target: "見よう", opts: ["見る|みる", "見た|みた", "見よう|みよう", "見ます|みます"] },
          { target: "見たい", opts: ["見る|みる", "見よう|みよう", "見たい|みたい", "見た|みた"] }
        ],
        u: "一緒 に 映画館 で 見よう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Ayo tonton bersama di bioskop"
      }),
      buildN4Item({
        jp: "さくら: ブディさん、 来年 の 夏休み の 予定 は ありますか。 ブディ: はい、 去年 から 北海道 へ 旅行 に 行こう と 思っています。 今、 一生懸命 アルバイト を しています。 さくら: そう です か！ 夏 の 北海道 は 涼しくて、 食べ物 も おいしい はず です よ。",
        ro: "さくら: ブディさん、 らいねん の なつやすみ の よてい は ありますか。 ブディ: はい、 きょねん から ほっかいどう へ りょこう に いこう と おもっています。 いま、 いっしょうけんめい アルバイト を しています。 さくら: そう です か！ なつ の ほっかいどう は すずしくて、 たべもの も おいしい はず です よ。",
        id: "Sakura: Budi, apakah kamu punya rencana untuk liburan musim panas tahun depan? | Budi: Ya, sejak tahun lalu saya berniat pergi berwisata ke Hokkaido. Sekarang saya sedang bekerja paruh waktu dengan giat. | Sakura: Begitu ya! Hokkaido di musim panas seharusnya sejuk dan makanannya juga enak lho.",
        slots: [
          { target: "思っています", opts: ["思います|おもいます", "思っています|おもっています", "思いました|おもいました", "思おう|おもおう"] },
          { target: "涼しくて", opts: ["涼しい|すずしい", "涼しく|すずしく", "涼しくて|すずしくて", "涼しかった|すずしかった"] },
          { target: "おいしい", opts: ["おいしい|おいしい", "おいしく|おいしく", "おいしくて|おいしくて", "おいしかった|おいしかった"] }
        ],
        u: "北海道 へ 旅行 に 行こう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya berniat pergi berwisata ke Hokkaido"
      }),
      buildN4Item({
        jp: "ユミ: アユさん、 この 日本語 の 辞書 は 説明 が わかりやすくて、 例文 も 多い です よ。 アユ: 本当 です ね！ 私 の 辞書 は 古くて 字 が 小さい です から、 今日 これ を 買おう と 思います。 ユミ: ええ、 これから の 勉強 に とても 役 に 立つ でしょう。",
        ro: "ユミ: アユさん、 この にほんご の じしょ は せつめい が わかりやすくて、 れいぶん も おおい です よ。 アユ: ほんとう です ね！ わたし の じしょ は ふるくて じ が ちいさい です から、 きょう これ を かおう と おもいます。 ユミ: ええ、 これから の べんきょう に とても やく に たつ でしょう。",
        id: "Yumi: Ayu, kamus bahasa Jepang ini penjelasannya mudah dimengerti dan contoh kalimatnya juga banyak lho. | Ayu: Benar juga ya! Karena kamus saya sudah tua dan hurufnya kecil, hari ini saya berniat membeli yang ini. | Yumi: Ya, ini kemungkinan akan sangat bermanfaat untuk belajar ke depannya.",
        slots: [
          { target: "わかりやすくて", opts: ["わかりやすい|わかりやすい", "わかりやすく|わかりやすく", "わかりやすくて|わかりやすくて", "わかりやすかった|わかりやすかった"] },
          { target: "買おう と 思います", opts: ["買います|かいます", "買ったと思います|かったとおもいます", "買おうと思います|かおうとおもいます", "買おうと思っています|かおうとおもっています"] },
          { target: "立つ", opts: ["立つ|たつ", "立って|たって", "立った|たった", "立とう|たとう"] }
        ],
        u: "今日 これ を 買おう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini saya berniat membeli yang ini"
      }),
      buildN4Item({
        jp: "リナ: タロウさん、 来月 の 大学 の お祭り に 妹さん も 来ます か。 タロウ: ええ、 妹 は 前 から 「ぜひ 来たい」 と 言っていました。 来月 の 二十日 に 一人 で 東京 へ 来よう と 思っています。 リナ: そう です か。 にぎやか で 楽しい お祭り に なる でしょう ね。",
        ro: "リナ: タロウさん、 らいげつ の だいがく の おまつり に いもうとさん も きます か。 タロウ: ええ、 いもうと は まえ から 「ぜひ きたい」 と いっていました。 らいげつ の はつか に ひとり で とうきょう へ こよう と おもっています。 リナ: そう です か。 にぎやか で たのしい おまつり に なる でしょう ね。",
        id: "Rina: Taro, pada festival universitas bulan depan apakah adik perempuanmu juga akan datang? | Taro: Ya, adik saya sejak dulu bilang ingin sekali datang. Pada tanggal dua puluh bulan depan dia berniat datang sendirian ke Tokyo. | Rina: Begitu ya. Kemungkinan akan menjadi festival yang ramai dan menyenangkan ya.",
        slots: [
          { target: "言っていました", opts: ["言います|いいます", "言いました|いいました", "言っていました|いっていました", "言おう|いおう"] },
          { target: "来よう", opts: ["来る|くる", "来た|きた", "来よう|こよう", "来ている|きている"] },
          { target: "にぎやか で", opts: ["にぎやか|にぎやか", "にぎやかな|にぎやかな", "にぎやかで|にぎやかで", "にぎやかだ|にぎやかだ"] }
        ],
        u: "東京 へ 来よう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berniat datang sendirian ke Tokyo"
      }),
      buildN4Item({
        jp: "先生: 皆さん、 来月 の 日本語 の テスト まで あと 三週間 です よ。 ブディ: はい、 毎日 少しずつ 復習 を しています。 でも、 漢字 が まだ 難しい です。 先生: 毎日 十個 ずつ 丁寧 に 書く こと が 大切 です よ。 ブディ: わかりました。 今日 から もっと 頑張ろう と 思います。",
        ro: "せんせい: みなさん、 らいげつ の にほんご の テスト まで あと さんしゅうかん です よ。 ブディ: はい、 まいにち すこしずつ ふくしゅう を しています。 でも、 かんじ が まだ むずかしい です。 せんせい: まいにち じゅっこ ずつ ていねい に かく こと が たいせつ です よ。 ブディ: わかりました。 きょう から もっと がんばろう と おもいます。",
        id: "Guru: Semuanya, sampai ujian bahasa Jepang bulan depan tersisa tiga minggu lagi lho. | Budi: Ya, setiap hari saya me-review sedikit demi sedikit. Tapi Kanji masih sulit. | Guru: Menulis sepuluh buah dengan rapi setiap hari adalah hal yang penting lho. | Budi: Mengerti. Mulai hari ini saya berniat berjuang lebih keras lagi.",
        slots: [
          { target: "しています", opts: ["します|します", "しました|しました", "しています|しています", "しよう|しよう"] },
          { target: "丁寧 に", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧に|ていねいに", "丁寧で|ていねいで"] },
          { target: "頑張ろう", opts: ["頑張る|がんばる", "頑張った|がんばった", "頑張ろう|がんばろう", "頑張っている|がんばっている"] }
        ],
        u: "今日 から もっと 頑張ろう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Mulai hari ini saya berniat berjuang lebih keras lagi"
      }),
      buildN4Item({
        jp: "ケンジ: アユさん、 実は 来年 の 春 に 大きな 予定 が あります。 アユ: えっ、 何 です か。 教えて ください。 ケンジ: 前 から 付き合っている 彼女 と 結婚 しよう と 思っています。 アユ: わあ、 おめでとう ございます！ 素敵 な 式 に なる はず です ね。",
        ro: "ケンジ: アユさん、 じつは らいねん の はる に おおきな よてい が あります。 アユ: えっ、 なに です か。 おしえて ください。 ケンジ: まえ から つきあっている かのじょ と けっこん しよう と おもっています。 アユ: わあ、 おめでとう ございます！ すてき な しき に なる はず です ね。",
        id: "Kenji: Ayu, sebenarnya musim semi tahun depan ada rencana besar. | Ayu: Eh, apa itu? Tolong beri tahu saya. | Kenji: Saya sudah lama berniat menikah dengan pacar yang selama ini berhubungan dengan saya. | Ayu: Wah, selamat! Pasti akan menjadi upacara yang menawan ya.",
        slots: [
          { target: "結婚 しよう", opts: ["結婚する|けっこんする", "結婚した|けっこんした", "結婚しよう|けっこんしよう", "結婚している|けっこんしている"] },
          { target: "思っています", opts: ["思います|おもいます", "思っています|おもっています", "思いました|おもいました", "思おう|おもおう"] },
          { target: "素敵 な", opts: ["素敵|すてき", "素敵な|すてきな", "素敵で|すてきで", "素敵だ|すてきだ"] }
        ],
        u: "彼女 と 結婚 しよう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berniat menikah dengan pacar"
      }),
      buildN4Item({
        jp: "タロウ: 外 は 雨 が 強く なって きました ね。 駅 まで 歩く の は 大変 でしょう。 さくら: ええ、 バス も 少し 遅れる かもしれません よ。 タロウ: わかりました。 それ では、 今日 は 急がない で、 近く の 喫茶店 で 少し 休もう と 思います。",
        ro: "タロウ: そと は あめ が つよく なって きました ね。 えき まで あるく の は たいへん でしょう。 さくら: ええ、 バス も すこし おくれる かもしれません よ。 タロウ: わかりました。 それ では、 きょう は いそがない で、 ちかく の きっさてん で すこし やすもう と おもいます。",
        id: "Taro: Di luar hujannya menjadi deras ya. Berjalan sampai stasiun pasti berat. | Sakura: Ya, bus juga mungkin agak terlambat lho. | Taro: Mengerti. Kalau begitu, hari ini tanpa terburu-buru saya berniat beristirahat sebentar di kafe dekat sini.",
        slots: [
          { target: "強く", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "遅れる", opts: ["遅れる|おくれる", "遅れて|おくれて", "遅れた|おくれた", "遅れよう|おくれよう"] },
          { target: "休もう", opts: ["休む|やすむ", "休んだ|やすんだ", "休もう|やすもう", "休んでいる|やすんでいる"] }
        ],
        u: "喫茶店 で 少し 休もう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berniat beristirahat sebentar di kafe"
      }),
      buildN4Item({
        jp: "シタ: リナ、 駅前 に 新しい うどん の 店 が できた らしい よ。 リナ: へえ、 どんな お店 な の？ シタ: 安くて 量 が 多い から、 学生 に とても 人気 が ある らしい よ。 授業 が 終わって から、 二人 で 食べよう！",
        ro: "シタ: リナ、 えきまえ に あたらしい うどん の みせ が できた らしい よ。 リナ: へえ、 どんな おみせ な の？ シタ: やすくて りょう が おおい から、 がくせい に とても にんき が ある らしい よ。 じゅぎょう が おわって から、 ふたり で たべよう！",
        id: "Sita: Rina, kabarnya di depan stasiun buka toko udon baru lho. | Rina: Wah, toko yang seperti apa? | Sita: Karena murah dan porsinya banyak, kabarnya sangat populer di kalangan mahasiswa. Setelah kelas selesai, ayo kita makan berdua!",
        slots: [
          { target: "できた", opts: ["できる|できる", "できて|できて", "できた|できた", "できよう|できよう"] },
          { target: "安くて", opts: ["安い|やすい", "安く|やすく", "安くて|やすくて", "安かった|やすかった"] },
          { target: "食べよう", opts: ["食べる|たべる", "食べた|たべた", "食べよう|たべよう", "食べます|たべます"] }
        ],
        u: "二人 で 食べよう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayo kita makan berdua!"
      }),
      buildN4Item({
        jp: "ブディ: ユミさん は いつも 元気 で、 ぜんぜん 疲れません ね。 ユミ: 実は 毎日 三十分 ぐらい 歩いています。 それ から、 来月 から は 毎週 土曜日 に 泳ごう と 思っています。 ブディ: いい です ね！ 私 も 体 の ため に 何 か 運動 を 始めよう と 思います。",
        ro: "ブディ: ユミさん は いつも げんき で、 ぜんぜん つかれません ね。 ユミ: じつは まいにち さんじゅっぷん ぐらい あるいています。 それ から、 らいげつ から は まいしゅう どようび に およごう と おもっています。 ブディ: いい です ね！ わたし も からだ の ため に なに か うんどう を はじめよう と おもいます。",
        id: "Budi: Yumi selalu bugar dan tidak pernah kelelahan sama sekali ya. | Yumi: Sebenarnya setiap hari saya berjalan kaki sekitar tiga puluh menit. Selain itu, mulai bulan depan saya berencana berenang setiap hari Sabtu. | Budi: Bagus ya! Saya juga demi kesehatan berniat memulai suatu olahraga.",
        slots: [
          { target: "歩いています", opts: ["歩きます|あるきます", "歩きました|あるきました", "歩いています|あるいています", "歩こう|あるこう"] },
          { target: "泳ごう", opts: ["泳ぐ|およぐ", "泳いだ|およいだ", "泳ごう|およごう", "泳いでいる|およいでいる"] },
          { target: "始めよう", opts: ["始める|はじめる", "始めた|はじめた", "始めよう|はじめよう", "始めている|はじめている"] }
        ],
        u: "何 か 運動 を 始めよう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berniat memulai suatu olahraga"
      }),
      buildN4Item({
        jp: "アユ: 来週 は お父さん の 五十歳 の 誕生日 です ね。 何 を あげます か。 ケンジ: お父さん は コーヒー が 大好き です から、 いい コーヒーカップ を 買おう と 思っています。 先月 から デパート で 探しています。 アユ: 素敵 な プレゼント です ね。 お父さん も 必ず 喜ぶ はず です よ。",
        ro: "アユ: らいしゅう は おとうさん の ごじゅっさい の たんじょうび です ね。 なに を あげます か。 ケンジ: おとうさん は コーヒー が だいすき です から、 いい コーヒーカップ を かおう と おもっています。 せんげつ から デパート で さがしています。 アユ: すてき な プレゼント です ね。 おとうさん も かならず よろこぶ はず です よ。",
        id: "Ayu: Minggu depan adalah ulang tahun ayah yang kelima puluh ya. Mau memberi apa? | Kenji: Karena ayah sangat suka kopi, saya berniat membeli cangkir kopi yang bagus. Sejak bulan lalu saya mencarinya di mal. | Ayu: Hadiah yang menawan ya. Ayah pasti juga senang lho.",
        slots: [
          { target: "大好き", opts: ["大好き|だいすき", "大好きな|だいすきな", "大好きで|だいすきで", "大好きに|だいすきに"] },
          { target: "買おう", opts: ["買う|かう", "買った|かった", "買おう|かおう", "買います|かいます"] },
          { target: "喜ぶ", opts: ["喜ぶ|よろこぶ", "喜んで|よろこんで", "喜んだ|よろこんだ", "喜ぼう|よろこぼう"] }
        ],
        u: "いい コーヒーカップ を 買おう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya berniat membeli cangkir kopi yang bagus"
      }),
      buildN4Item({
        jp: "さくら: タロウ、 明日 は 朝 六時 に 出発 する よ。 荷物 の 準備 は もう 終わった？ タロウ: うん、 パスポート も 切符 も かばん に 入れた よ。 最後 に スケジュール を 確認 しよう。 さくら: うん、 準備 が 終わった から、 今夜 は 早め に 寝よう！",
        ro: "さくら: タロウ、 あした は あさ ろくじ に しゅっぱつ する よ。 にもつ の じゅんび は もう おわった？ タロウ: うん、 パスポート も きっぷ も かばん に いれた よ。 さいご に スケジュール を かくにん しよう。 さくら: うん、 じゅんび が おわった から、 こんや は はやめ に ねよう！",
        id: "Sakura: Taro, besok kita berangkat jam enam pagi lho. Persiapan barangnya sudah selesai? | Taro: Ya, paspor maupun tiket sudah kumasukkan ke tas. Terakhir, ayo periksa jadwalnya. | Sakura: Ya, karena persiapan sudah selesai, malam ini ayo tidur lebih awal!",
        slots: [
          { target: "終わった", opts: ["終わる|おわる", "終わった|おわった", "終わろう|おわろう", "終わっている|おわっている"] },
          { target: "確認 しよう", opts: ["確認する|かくにんする", "確認した|かくにんした", "確認しよう|かくにんしよう", "確認している|かくにんしている"] },
          { target: "寝よう", opts: ["寝る|ねる", "寝た|ねた", "寝よう|ねよう", "寝ます|ねます"] }
        ],
        u: "今夜 は 早め に 寝よう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "malam ini ayo tidur lebih awal!"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "課長: ブディさん、 今日 の 夕方 は 台風 で 電車 が 止まる かもしれません よ。 ブディ: そう です か。 今日 の 仕事 は もう 終わりました から、 五時 に 帰ろう と 思います。 課長: ええ、 安全 の ため に すぐ 帰って ください。",
        ro: "かちょう: ブディさん、 きょう の ゆうがた は たいふう で でんしゃ が とまる かもしれません よ。 ブディ: そう です か。 きょう の しごと は もう おわりました から、 ごじ に かえろう と おもいます。 かちょう: ええ、 あんぜん の ため に すぐ かえって ください。",
        id: "Kepala Bagian: Budi, sore ini karena topan keretanya mungkin akan berhenti lho. | Budi: Begitu ya. Karena pekerjaan hari ini sudah selesai, saya berniat pulang jam lima. | Kepala Bagian: Ya, demi keamanan silakan segera pulang.",
        slots: [
          { target: "止まる", opts: ["止まる|とまる", "止まって|とまって", "止まった|とまった", "止まろう|とまろう"] },
          { target: "帰ろう", opts: ["帰る|かえる", "帰った|かえった", "帰ろう|かえろう", "帰っている|かえっている"] },
          { target: "帰って", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] }
        ],
        u: "電車 が 止まる かもしれません よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "keretanya mungkin akan berhenti lho"
      }),
      buildN4Item({
        jp: "リナ: タロウさん、 来月 結婚 します か。 おめでとう ございます！ タロウ: ありがとう ございます。 大学 を 卒業 した 時 から、 ずっと 彼女 と 結婚 しよう と 思っていました。 リナ: 素敵 な ご夫婦 に なる はず です ね。",
        ro: "リナ: タロウさん、 らいげつ けっこん します か。 おめでとう ございます！ タロウ: ありがとう ございます。 だいがく を そつぎょう した とき から、 ずっと かのじょ と けっこん しよう と おもっていました。 リナ: すてき な ごふうふ に なる はず です ね。",
        id: "Rina: Taro, apakah bulan depan menikah? Selamat ya! | Taro: Terima kasih. Sejak lulus dari universitas, saya selalu berniat menikah dengannya. | Rina: Pasti akan menjadi pasangan suami istri yang menawan ya.",
        slots: [
          { target: "卒業 した", opts: ["卒業する|そつぎょうする", "卒業した|そつぎょうした", "卒業して|そつぎょうして", "卒業しよう|そつぎょうしよう"] },
          { target: "結婚 しよう", opts: ["結婚する|けっこんする", "結婚した|けっこんした", "結婚しよう|けっこんしよう", "結婚します|けっこんします"] },
          { target: "素敵 な", opts: ["素敵|すてき", "素敵な|すてきな", "素敵で|すてきで", "素敵だ|すてきだ"] }
        ],
        u: "素敵 な ご夫婦 に なる はず です ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Pasti akan menjadi pasangan suami istri yang menawan ya"
      }),
      buildN4Item({
        jp: "ケンジ: あの 新しい 店 の パン は とても おいしい らしい よ。 ブディ: 本当 に？ 昼 ごはん の 後 で 買い に 行こう！ ケンジ: うん、 夕方 は 売り切れる かもしれない から、 早く 行こう！",
        ro: "ケンジ: あの あたらしい みせ の パン は とても おいしい らしい よ。 ブディ: ほんとう に？ ひる ごはん の あと で かい に いこう！ ケンジ: うん、 ゆうがた は うりきれる かもしれない から、 はやく いこう！",
        id: "Kenji: Roti di toko baru itu kabarnya sangat enak lho. | Budi: Benarkah? Ayo pergi membelinya setelah makan siang! | Kenji: Ya, karena sore hari mungkin habis terjual, ayo cepat pergi!",
        slots: [
          { target: "おいしい", opts: ["おいしい|おいしい", "おいしく|おいしく", "おいしくて|おいしくて", "おいしいだ|おいしいだ"] },
          { target: "行こう", opts: ["行く|いく", "行った|いった", "行こう|いこう", "行きます|いきます"] },
          { target: "売り切れる", opts: ["売り切れる|うりきれる", "売り切れて|うりきれて", "売り切れた|うりきれた", "売り切れよう|うりきれよう"] }
        ],
        u: "昼 ごはん の 後 で 買い に 行こう！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Ayo pergi membelinya setelah makan siang!"
      }),
      buildN4Item({
        jp: "さくら: リナさん、 来月 の 旅行 に アユさん も 一緒 に 来ます か。 リナ: はい、 アユさん も ぜひ 来よう と 思っています よ。 さくら: よかった！ みんな で 行きます から、 とても 楽しい 旅行 に なる でしょう。",
        ro: "さくら: リナさん、 らいげつ の りょこう に アユさん も いっしょ に きます か。 リナ: はい、 アユさん も ぜひ こよう と おもっています よ。 さくら: よかった！ みんな で いきます から、 とても たのしい りょこう に なる でしょう。",
        id: "Sakura: Rina, pada wisata bulan depan apakah Ayu juga ikut datang bersama? | Rina: Ya, Ayu juga sangat berniat untuk datang lho. | Sakura: Syukurlah! Karena kita pergi beramai-ramai, kemungkinan akan menjadi wisata yang sangat menyenangkan.",
        slots: [
          { target: "来よう", opts: ["来る|くる", "来た|きた", "来よう|こよう", "来ます|きます"] },
          { target: "思っています", opts: ["思います|おもいます", "思っています|おもっています", "思いました|おもいました", "思おう|おもおう"] },
          { target: "楽しい", opts: ["楽しい|たのしい", "楽しく|たのしく", "楽しくて|たのしくて", "楽しかった|たのしかった"] }
        ],
        u: "とても 楽しい 旅行 に なる でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemungkinan akan menjadi wisata yang sangat menyenangkan"
      }),
      buildN4Item({
        jp: "ユミ: 来週 の 日曜日、 部屋 の 掃除 が 終わって から 何 を する？ シタ: 天気 が いい から、 公園 で テニス を しよう！ ユミ: 賛成！ 久しぶりに たくさん 運動 しよう。",
        ro: "ユミ: らいしゅう の にちようび、 へや の そうじ が おわって から なに を する？ シタ: てんき が いい から、 こうえん で テニス を しよう！ ユミ: さんせい！ ひさしぶりに たくさん うんどう しよう。",
        id: "Yumi: Hari Minggu minggu depan, setelah bersih-bersih kamar selesai kamu mau ngapain? | Sita: Karena cuacanya bagus, ayo bermain tenis di taman! | Yumi: Setuju! Ayo banyak berolahraga setelah sekian lama.",
        slots: [
          { target: "終わって", opts: ["終わる|おわる", "終わって|おわって", "終わった|おわった", "終わろう|おわろう"] },
          { target: "いい", opts: ["いい|いい", "よく|よく", "よくて|よくて", "よかった|よかった"] },
          { target: "しよう", opts: ["する|する", "した|した", "しよう|しよう", "します|します"] }
        ],
        u: "公園 で テニス を しよう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayo bermain tenis di taman!"
      })
    ],

    tips: [
      {
        title: "1. Konsep Mood dalam Bahasa Jepang (N4-001)",
        content: "Di bahasa Indonesia, perasaan/maksud pembicara diletakkan di DEPAN predikat ('Mau makan', 'Mari makan', 'Mungkin makan'). Dalam bahasa Jepang, unsur itu diletakkan di BELAKANG predikat:\n\n• Struktur: [Hal / Kenyataan] + [Kata Mood]\n• Ibarat tubuh (fakta netral) yang dibungkus pakaian perasaan/maksud sesuai situasi & kondisi.\n\nDua jenis Mood:\n1. Terhadap 'Hal' (pandangan pembicara):\n   • 〜かもしれません (mungkin)\n   • 〜はずです (pasti / seharusnya)\n   • 〜らしいです (kabarnya / katanya)\n   • 〜でしょう (kemungkinan)\n2. Kepada 'Lawan Bicara' (menggerakkan pendengar):\n   • 〜ませんか / 〜よう (ajakan), 〜てください (permintaan), 〜てもいいです (izin), 〜てはいけません (larangan)."
      },
      {
        title: "2. Pembentukan KK Bentuk Maksud / Ikoukei (N4-002)",
        content: "Bentuk Maksud (Bentuk Biasa Ajakan) dibentuk langsung dari Bentuk Kamus kata kerja:\n\n• Kelompok 1: akhiran -u diganti menjadi -oo\n  買う (kau) → 買おう (kaoo)\n  座る (suwaru) → 座ろう (suwaroo)\n  泳ぐ (oyogu) → 泳ごう (oyogoo)\n  頑張る (ganbaru) → 頑張ろう (ganbaroo)\n\n• Kelompok 2: akhiran -ru diganti menjadi -yoo\n  見る (miru) → 見よう (miyoo)\n  食べる (taberu) → 食べよう (tabeyoo)\n  寝る (neru) → 寝よう (neyoo)\n\n• Kelompok 3 (Tak Beraturan):\n  来る (kuru) → 来よう (koyoo)\n  する (suru) → しよう (shiyoo)"
      },
      {
        title: "3. Tiga Penggunaan Bentuk Maksud (よう vs と思います vs と思っています)",
        content: "1. Ajakan Kasual: さあ、食べよう / 一緒に頑張ろう\n   Dipakai ke teman sebaya atau bawahan (= bentuk biasa dari 〜ましょう).\n\n2. Bicara Sendiri (Monolog): 今日は早く寝よう\n   Dipakai saat berbicara kepada diri sendiri tanpa lawan bicara.\n\n3. Menyampaikan Maksud ke Lawan Bicara:\n   • KK(Maksud) + と思います → niat baru saja diputuskan saat itu juga (spontan).\n   • KK(Maksud) + と思っています → niat sudah dipikirkan sejak lama dan masih dipertahankan sampai sekarang."
      }
    ]
  },

  day2: {
    hafalan: [
      { k: "つもりです", r: "つもりです", a: "bermaksud untuk (KK kamus/nai)" },
      { k: "出席します", r: "しゅっせきします", a: "menghadiri" },
      { k: "会議", r: "かいぎ", a: "rapat" },
      { k: "セミナー", r: "セミナー", a: "seminar" },
      { k: "休暇", r: "きゅうか", a: "cuti / liburan panjang" },
      { k: "吸います", r: "すいます", a: "menghisap / merokok" },
      { k: "タバコ", r: "タバコ", a: "rokok" },
      { k: "質問", r: "しつもん", a: "pertanyaan" },
      { k: "答え", r: "こたえ", a: "jawaban" },
      { k: "ゆっくり", r: "ゆっくり", a: "dengan santai / perlahan" },
      { k: "バリ", r: "バリ", a: "Bali" },
      { k: "ラジャアンパット", r: "ラジャアンパット", a: "Raja Ampat" },
      { k: "レバラン", r: "レバラン", a: "Lebaran" },
      { k: "欠席します", r: "けっせきします", a: "absen / tidak hadir" },
      { k: "参加します", r: "さんかします", a: "berpartisipasi / ikut serta" },
      { k: "続けます", r: "つづけます", a: "melanjutkan" },
      { k: "やめます", r: "やめます", a: "berhenti" },
      { k: "留学します", r: "りゅうがくします", a: "belajar di luar negeri" },
      { k: "引っ越します", r: "ひっこします", a: "pindah rumah" },
      { k: "貯金します", r: "ちょきんします", a: "menabung" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: 課長、 明日 の 午後、 大事 な 会議 が あります ね。 課長: ええ、 三時 から 新しい 計画 について 話します。 ブディさん も 出席 します か。 ブディ: はい、 資料 を 準備 して、 必ず 出席 する つもり です。",
        ro: "ブディ: かちょう、 あした の ごご、 だいじ な かいぎ が あります ね。 かちょう: ええ、 さんじ から あたらしい けいかく について はなします。 ブディさん も しゅっせき します か。 ブディ: はい、 しりょう を じゅんび して、 かならず しゅっせき する つもり です。",
        id: "Budi: Pak Kepala Bagian, besok siang ada rapat penting ya. | Kepala Bagian: Ya, mulai jam tiga kita membahas rencana baru. Budi apakah juga hadir? | Budi: Ya, setelah menyiapkan materi, saya bermaksud untuk pasti hadir.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "話します", opts: ["話す|はなす", "話します|はなします", "話した|はなした", "話そう|はなそう"] },
          { target: "出席 する", opts: ["出席する|しゅっせきする", "出席した|しゅっせきした", "出席して|しゅっせきして", "出席します|しゅっせきします"] }
        ],
        u: "必ず 出席 する つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk pasti hadir"
      }),
      buildN4Item({
        jp: "さくら: ケンジさん、 明日 の ビジネス の セミナー に 行きます か。 ケンジ: いいえ、 明日 の セミナー に は 行かない つもり です。 来週 大きな 試験 が あります から、 図書館 で 静か に 勉強 する つもり です。",
        ro: "さくら: ケンジさん、 あした の ビジネス の セミナー に いきます か。 ケンジ: いいえ、 あした の セミナー に は いかない つもり です。 らいしゅう おおきな しけん が あります から、 としょかん で しずか に べんきょう する つもり です。",
        id: "Sakura: Kenji, apakah besok pergi ke seminar bisnis? | Kenji: Tidak, saya bermaksud untuk tidak pergi ke seminar besok. Karena minggu depan ada ujian besar, saya bermaksud belajar dengan tenang di perpustakaan.",
        slots: [
          { target: "行かない", opts: ["行く|いく", "行かない|いかない", "行った|いった", "行こう|いこう"] },
          { target: "静か に", opts: ["静か|しずか", "静かな|しずかな", "静かに|しずかに", "静かで|しずかで"] },
          { target: "勉強 する", opts: ["勉強する|べんきょうする", "勉強しない|べんきょうしない", "勉強した|べんきょうした", "勉強します|べんきょうします"] }
        ],
        u: "明日 の セミナー に は 行かない つもり です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk tidak pergi ke seminar besok"
      }),
      buildN4Item({
        jp: "タロウ: もうすぐ レバラン の 長い 休暇 です ね。 アユさん は どこ へ 行きます か。 アユ: 私 は 家族 に 会いたい です から、 レバラン 休暇 は 田舎 に 帰る つもり です。 タロウ: いい です ね！ 田舎 は 空気 が きれいで 涼しい はず です ね。",
        ro: "タロウ: もうすぐ レバラン の ながい きゅうか です ね。 アユさん は どこ へ いきます か。 アユ: わたし は かぞく に あいたい です から、 レバラン きゅうか は いなか に かえる つもり です。 タロウ: いい です ね！ いなか は くうき が きれいで すずしい はず です ね。",
        id: "Taro: Sebentar lagi liburan panjang Lebaran ya. Ayu mau pergi ke mana? | Ayu: Karena ingin bertemu keluarga, saat cuti Lebaran saya bermaksud pulang ke kampung. | Taro: Bagus ya! Kampung halaman pasti udaranya bersih dan sejuk ya.",
        slots: [
          { target: "長い", opts: ["長い|ながい", "長く|ながく", "長くて|ながくて", "長かった|ながかった"] },
          { target: "帰る", opts: ["帰る|かえる", "帰らない|かえらない", "帰った|かえった", "帰ります|かえります"] },
          { target: "きれいで", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] }
        ],
        u: "レバラン 休暇 は 田舎 に 帰る つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saat cuti Lebaran saya bermaksud pulang ke kampung"
      }),
      buildN4Item({
        jp: "ユミ: ブディさん、 最近 タバコ を 吸って いません ね。 ブディ: はい、 体 を 丈夫 に したい です から、 もう タバコ は 吸わない つもり です。 ユミ: 素晴らしい 決心 です ね！ きっと 前 より 元気 に なります よ。",
        ro: "ユミ: ブディさん、 最近 タバコ を すって いません ね。 ブディ: はい、 からだ を じょうぶ に したい です から、 もう タバコ は すわない つもり です。 ユミ: すばらしい けっしん です ね！ きっと まえ より げんき に なります よ。",
        id: "Yumi: Budi, akhir-akhir ini kamu tidak merokok ya. | Budi: Ya, karena ingin membuat tubuh sehat, saya bermaksud untuk tidak merokok lagi. | Yumi: Tekad yang luar biasa ya! Pasti akan menjadi lebih bugar daripada sebelumnya lho.",
        slots: [
          { target: "丈夫 に", opts: ["丈夫|じょうぶ", "丈夫な|じょうぶな", "丈夫に|じょうぶに", "丈夫で|じょうぶで"] },
          { target: "吸わない", opts: ["吸う|すう", "吸わない|すわない", "吸った|すった", "吸おう|すおう"] },
          { target: "元気 に", opts: ["元気|げんき", "元気な|げんきな", "元気に|げんきに", "元気で|げんきで"] }
        ],
        u: "もう タバコ は 吸わない つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk tidak merokok lagi"
      }),
      buildN4Item({
        jp: "リナ: シタさん、 テスト の 問題 は どう でした か。 シタ: 質問 が とても 長くて 難しかった です が、 最後 まで 答え を 書きました。 リナ: すごい です ね。 私 は 今日 から 毎日 漢字 の 練習 を 続ける つもり です。",
        ro: "リナ: シタさん、 テスト の もんだい は どう でした か。 シタ: しつもん が とても ながくて むずかしかった です が、 さいご まで こたえ を かきました。 リナ: すごい です ね。 わたし は きょう から まいにち かんじ の れんしゅう を つづける つもり です。",
        id: "Rina: Sita, bagaimana soal ujiannya? | Sita: Pertanyaannya sangat panjang dan sulit, tapi saya menulis jawaban sampai akhir. | Rina: Hebat ya. Mulai hari ini saya bermaksud melanjutkan latihan Kanji setiap hari.",
        slots: [
          { target: "長くて", opts: ["長い|ながい", "長く|ながく", "長くて|ながくて", "長かった|ながかった"] },
          { target: "書きました", opts: ["書く|かく", "書きました|かきました", "書かない|かかない", "書こう|かこう"] },
          { target: "続ける", opts: ["続ける|つづける", "続けない|つづけない", "続けた|つづけた", "続けます|つづけます"] }
        ],
        u: "毎日 漢字 の 練習 を 続ける つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud melanjutkan latihan Kanji setiap hari"
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 来週 の 日曜日 は どう します か。 リナ: 先週 まで ずっと 忙しかった です から、 来週 は 家 で ゆっくり 休む つもり です。 ケンジ: そう です か。 しっかり 休んで、 体 を 楽 に して ください。",
        ro: "ケンジ: リナさん、 らいしゅう の にちようび は どう します か。 リナ: せんしゅう まで ずっと いそがしかった です から、 らいしゅう は いえ で ゆっくり やすむ つもり です。 ケンジ: そう です か。 しっかり やすんで、 からだ を らく に して ください。",
        id: "Kenji: Rina, bagaimana rencanamu pada hari Minggu minggu depan? | Rina: Karena sampai minggu lalu terus sibuk, minggu depan saya bermaksud beristirahat dengan santai di rumah. | Kenji: Begitu ya. Istirahatlah dengan baik dan buatlah tubuh nyaman.",
        slots: [
          { target: "忙しかった", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しかった|いそがしかった"] },
          { target: "休む", opts: ["休む|やすむ", "休まない|やすまない", "休んだ|やすんだ", "休んで|やすんで"] },
          { target: "楽 に", opts: ["楽|らく", "楽な|らくな", "楽に|らくに", "楽で|らくで"] }
        ],
        u: "家 で ゆっくり 休む つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud beristirahat dengan santai di rumah"
      }),
      buildN4Item({
        jp: "アユ: タロウさん、 来月 の 連休 に 旅行 します か。 タロウ: はい、 美しい 海 が 見たい です から、 友達 と バリ に 行こう と 思っています。 アユ: バリ の ホテル は とても 素敵 らしい です よ。 楽しそう です ね！",
        ro: "アユ: タロウさん、 らいげつ の れんきゅう に りょこう します か。 タロウ: はい、 うつくしい うみ が みたい です から、 ともだち と バリ に いこう と おもっています。 アユ: バリ の ホテル は とても すてき らしい です よ。 たのしそう です ね！",
        id: "Ayu: Taro, pada libur berurutan bulan depan apakah mau berwisata? | Taro: Ya, karena ingin melihat laut yang indah, saya bermaksud pergi ke Bali bersama teman. | Ayu: Hotel di Bali kabarnya sangat menawan lho. Terlihat menyenangkan ya!",
        slots: [
          { target: "見たい", opts: ["見る|みる", "見よう|みよう", "見たい|みたい", "見ます|みます"] },
          { target: "行こう", opts: ["行く|いく", "行こう|いこう", "行った|いった", "行きます|いきます"] },
          { target: "素敵", opts: ["素敵|すてき", "素敵な|すてきな", "素敵で|すてきで", "素敵だ|すてきだ"] }
        ],
        u: "友達 と バリ に 行こう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud pergi ke Bali bersama teman"
      }),
      buildN4Item({
        jp: "さくら: ブディさん は インドネシア で 一番 行ってみたい 所 が ありますか。 ブディ: はい、 海 が とても きれい な ラジャアンパット に 行きたい と 思っています。 さくら: わあ、 素敵 な 場所 です ね。 来年 の 休暇 に 行ける と いい です ね。",
        ro: "さくら: ブディさん は インドネシア で いちばん いってみたい ところ が ありますか。 ブディ: はい、 うみ が とても きれい な ラジャアンパット に いきたい と おもっています。 さくら: わあ、 すてき な ばしょ です ね。 らいねん の きゅうか に いける と いい です ね。",
        id: "Sakura: Budi, di Indonesia apakah ada tempat yang paling ingin dikunjungi? | Budi: Ya, sejak lama saya bermaksud ingin pergi ke Raja Ampat yang lautnya sangat indah. | Sakura: Wah, tempat yang menawan ya. Semoga bisa pergi saat cuti tahun depan ya.",
        slots: [
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "行きたい", opts: ["行く|いく", "行きたい|いきたい", "行こう|いこう", "行きます|いきます"] },
          { target: "素敵 な", opts: ["素敵|すてき", "素敵な|すてきな", "素敵で|すてきで", "素敵だ|すてきだ"] }
        ],
        u: "ラジャアンパット に 行きたい と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud ingin pergi ke Raja Ampat"
      }),
      buildN4Item({
        jp: "課長: シタさん、 今週 の 土曜日 は どう します か。 シタ: 午前 は 会社 の パソコン を 直して、 午後 も 少し 仕事 を する 予定 です。 課長: そう です か。 あまり 無理 を しない で ください ね。",
        ro: "かちょう: シタさん、 こんしゅう の どようび は どう します か。 シタ: ごぜん は かいしゃ の パソコン を なおして、 ごご も すこし しごと を する よてい です。 かちょう: そう です か。 あまり むり を しない で ください ね。",
        id: "Kepala Bagian: Sita, hari Sabtu minggu ini rencananya bagaimana? | Sita: Pagi hari saya memperbaiki komputer kantor, dan siangnya rencananya juga bekerja sebentar. | Kepala Bagian: Begitu ya. Tolong jangan terlalu memaksakan diri ya.",
        slots: [
          { target: "直して", opts: ["直す|なおす", "直して|なおして", "直した|なおした", "直そう|なおそう"] },
          { target: "する", opts: ["する|する", "しない|しない", "した|した", "します|します"] },
          { target: "しない", opts: ["する|する", "しない|しない", "して|して", "しよう|しよう"] }
        ],
        u: "少し 仕事 を する 予定 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rencananya juga bekerja sebentar"
      }),
      buildN4Item({
        jp: "ユミ: タロウさん、 来週 の 水曜日 に ある 交流会 に 出席 します か。 タロウ: すみません。 家族 と 約束 が あります から、 来週 の 交流会 は 欠席 する つもり です。 ユミ: わかりました。 先生 に 伝えます。",
        ro: "ユミ: タロウさん、 らいしゅう の すいようび に ある こうりゅうかい に しゅっせき します か。 タロウ: すみません。 かぞく と やくそく が あります から、 らいしゅう の こうりゅうかい は けっせき する つもり です。 ユミ: わかりました。 せんせい に つたえます。",
        id: "Yumi: Taro, apakah hadir di acara pertemuan minggu depan hari Rabu? | Taro: Maaf. Karena ada janji dengan keluarga, pada pertemuan minggu depan saya bermaksud tidak hadir. | Yumi: Mengerti. Saya sampaikan juga ke guru.",
        slots: [
          { target: "出席 します", opts: ["出席する|しゅっせきする", "出席します|しゅっせきします", "出席した|しゅっせきした", "出席しよう|しゅっせきしよう"] },
          { target: "欠席 する", opts: ["欠席する|けっせきする", "欠席しない|けっせきしない", "欠席した|けっせきした", "欠席します|けっせきします"] },
          { target: "伝えます", opts: ["伝える|つたえる", "伝えます|つたえます", "伝えた|つたえた", "伝えよう|つたえよう"] }
        ],
        u: "来週 の 交流会 は 欠席 する つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pada pertemuan minggu depan saya bermaksud tidak hadir"
      }),
      buildN4Item({
        jp: "ケンジ: アユさん、 来月 の スピーチ大会 に 参加 します か。 アユ: はい、 日本語 を もっと 上手 に 話したい です から、 参加 する つもり です。 ケンジ: すごい です ね！ 毎日 丁寧 に 練習 しています から、 きっと いい 発表 が できる はず です。",
        ro: "ケンジ: アユさん、 らいげつ の スピーチたいかい に さんか します か。 アユ: はい、 にほんご を もっと じょうず に はなしたい です から、 さんか する つもり です。 ケンジ: すごい です ね！ まいにち ていねい に れんしゅう しています から、 きっと いい はっぴょう が できる はず です。",
        id: "Kenji: Ayu, apakah kamu berpartisipasi dalam lomba pidato bulan depan? | Ayu: Ya, karena ingin berbicara bahasa Jepang dengan lebih mahir, saya bermaksud ikut serta. | Kenji: Hebat ya! Karena setiap hari berlatih dengan teliti, pasti bisa memberi presentasi yang bagus.",
        slots: [
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "参加 する", opts: ["参加する|さんかする", "参加しない|さんかしない", "参加した|さんかした", "参加します|さんかします"] },
          { target: "丁寧 に", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧に|ていねいに", "丁寧で|ていねいで"] }
        ],
        u: "参加 する つもり です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud ikut serta"
      }),
      buildN4Item({
        jp: "リナ: ブディさん、 夜 の アルバイト は 今 も 続けています か。 ブディ: いいえ、 来月 から 試験 の 勉強 が 忙しく なります から、 今月 で アルバイト を やめる つもり です。 リナ: そう です か。 勉強 の 時間 を 大切 に する こと は いい こと です ね。",
        ro: "リナ: ブディさん、 よる の アルバイト は いま も つづけています か。 ブディ: いいえ、 らいげつ から しけん の べんきょう が いそがしく なります から、 こんげつ で アルバイト を やめる つもり です。 リナ: そう です か。 べんきょう の じかん を たいせつ に する こと は いい こと です ね。",
        id: "Rina: Budi, apakah kerja paruh waktu malamnya sekarang masih dilanjutkan? | Budi: Tidak, karena mulai bulan depan belajar ujian menjadi sibuk, saya bermaksud berhenti kerja paruh waktu bulan ini. | Rina: Begitu ya. Menghargai waktu belajar adalah hal yang baik ya.",
        slots: [
          { target: "忙しく", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しかった|いそがしかった"] },
          { target: "やめる", opts: ["やめる|やめる", "やめない|やめない", "やめた|やめた", "やめます|やめます"] },
          { target: "大切 に", opts: ["大切|たいせつ", "大切な|たいせつな", "大切に|たいせつに", "大切で|たいせつで"] }
        ],
        u: "今月 で アルバイト を やめる つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud berhenti kerja paruh waktu bulan ini"
      }),
      buildN4Item({
        jp: "タロウ: さくらさん は 大学 を 卒業 した後、 すぐ 働きます か。 さくら: いいえ、 もう 一年 日本語 と 文化 を 学びたい です から、 東京 へ 留学 する つもり です。 タロウ: 素晴らしい です ね！ 新しい 経験 が たくさん できる でしょう。",
        ro: "タロウ: さくらさん は だいがく を そつぎょう したあと、 すぐ はたらきます か。 さくら: いいえ、 もう いちねん にほんご と ぶんか を まなびたい です から、 とうきょう へ りゅうがく する つもり です。 タロウ: すばらしい です ね！ あたらしい けいけん が たくさん できる でしょう。",
        id: "Taro: Sakura, setelah lulus universitas apakah langsung bekerja? | Sakura: Tidak, karena ingin mempelajari bahasa Jepang dan budayanya satu tahun lagi, saya bermaksud belajar di luar negeri ke Tokyo. | Taro: Luar biasa ya! Kemungkinan bisa mendapat banyak pengalaman baru.",
        slots: [
          { target: "学びたい", opts: ["学ぶ|まなぶ", "学びたい|まなびたい", "学ぼう|まなぼう", "学びます|まなびます"] },
          { target: "留学 する", opts: ["留学する|りゅうがくする", "留学しない|りゅうがくしない", "留学した|りゅうがくした", "留学します|りゅうがくします"] },
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] }
        ],
        u: "東京 へ 留学 する つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud belajar di luar negeri ke Tokyo"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん の 部屋 は 会社 から 遠い です か。 ケンジ: ええ、 毎朝 電車 で 一時間 かかります。 です から、 来月 駅 に 近くて 便利 な 所 へ 引っ越す つもり です。 アユ: 駅 の 近く は 毎朝 楽 で いい です ね。",
        ro: "アユ: ケンジさん の へや は かいしゃ から とおい です か。 ケンジ: ええ、 まいあさ でんしゃ で いちじかん かかります。 です から、 らいげつ えき に ちかくて べんり な ところ へ ひっこす つもり です。 アユ: えき の ちかく は まいあさ らく で いい です ね。",
        id: "Ayu: Kenji, apakah kamarmu jauh dari kantor? | Kenji: Ya, tiap pagi memakan waktu satu jam dengan kereta. Oleh karena itu, bulan depan saya bermaksud pindah ke tempat yang dekat dengan stasiun dan praktis. | Ayu: Dekat stasiun memang nyaman dan enak setiap pagi ya.",
        slots: [
          { target: "近くて", opts: ["近い|ちかい", "近く|ちかく", "近くて|ちかくて", "近かった|ちかかった"] },
          { target: "便利 な", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利だ|べんりだ"] },
          { target: "引っ越す", opts: ["引っ越す|ひっこす", "引っ越さない|ひっこさない", "引っ越した|ひっこした", "引っ越します|ひっこします"] }
        ],
        u: "便利 な 所 へ 引っ越す つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud pindah ke tempat yang dekat dengan stasiun dan praktis"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 いつも お弁当 を 作って きて います ね。 シタ: ええ、 来年 カメラ を 買いたい です から、 外 で 高い 昼ごはん を 食べない で、 毎月 少しずつ 貯金 する つもり です。 ブディ: いい 方法 です ね。 私 も 貯金 を 始めよう と 思います。",
        ro: "ブディ: シタさん、 いつも おべんとう を つくって きて います ね。 シタ: ええ、 らいねん カメラ を かいたい です から、 そと で たかい ひるごはん を たべない で、 まいつき すこしずつ ちょきん する つもり です。 ブディ: いい ほうほう です ね。 わたし も ちょきん を はじめよう と おもいます。",
        id: "Budi: Sita, kamu selalu membawa bekal buatan sendiri ya. | Sita: Ya, karena tahun depan ingin membeli kamera, tanpa makan siang mahal di luar, setiap bulan saya bermaksud menabung sedikit demi sedikit. | Budi: Cara yang bagus ya. Saya juga berniat mulai menabung.",
        slots: [
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べた|たべた", "食べよう|たべよう"] },
          { target: "貯金 する", opts: ["貯金する|ちょきんする", "貯金しない|ちょきんしない", "貯金した|ちょきんした", "貯金します|ちょきんします"] },
          { target: "始めよう", opts: ["始める|はじめる", "始めない|はじめない", "始めた|はじめた", "始めよう|はじめよう"] }
        ],
        u: "毎月 少しずつ 貯金 する つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap bulan saya bermaksud menabung sedikit demi sedikit"
      }),
      buildN4Item({
        jp: "ユミ: リナさん、 今度 の 忘年会 に 来ます か。 リナ: いいえ、 風邪 で まだ のど が 痛い です から、 今夜 の パーティー に は 参加 しない つもり です。 ユミ: そう です か。 残念 です が、 温かい お茶 を 飲んで 早く 元気 に なって ください。",
        ro: "ユミ: リナさん、 こんど の ぼうねんかい に きます か。 リナ: いいえ、 かぜ で まだ のど が いたい です から、 こんや の パーティー に は さんか しない つもり です。 ユミ: そう です か。 ざんねん です が、 あたたかい おちゃ を のんで はやく げんき に なって ください。",
        id: "Yumi: Rina, apakah datang ke pesta akhir tahun nanti? | Rina: Tidak, karena masih sakit tenggorokan akibat flu, saya bermaksud untuk tidak ikut pesta malam ini. | Yumi: Begitu ya. Sayang sekali, tapi minumlah teh hangat dan lekas sembuh ya.",
        slots: [
          { target: "参加 しない", opts: ["参加する|さんかする", "参加しない|さんかしない", "参加した|さんかした", "参加しません|さんかしません"] },
          { target: "温かい", opts: ["温かい|あたたかい", "温かく|あたたかく", "温かくて|あたたかくて", "温かかった|あたたかかった"] },
          { target: "元気 に", opts: ["元気|げんき", "元気な|げんきな", "元気に|げんきに", "元気で|げんきで"] }
        ],
        u: "今夜 の パーティー に は 参加 しない つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk tidak ikut pesta malam ini"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 最近 スマホ で ゲーム を よく しています ね。 ケンジ: ええ、 でも 夜 遅く まで します から、 明日 から 寝る 前 に スマホ を 見ない つもり です。 タロウ: それ は とても いい こと です よ。",
        ro: "タロウ: ケンジさん、 さいきん スマホ で ゲーム を よく しています ね。 ケンジ: ええ、 でも よる おそく まで します から、 あした から ねる まえ に スマホ を みない つもり です。 タロウ: それ は とても いい こと です よ。",
        id: "Taro: Kenji, akhir-akhir ini kamu sering main game di ponsel ya. | Kenji: Ya, tapi karena main sampai larut malam, mulai besok sebelum tidur saya bermaksud tidak melihat ponsel. | Taro: Itu hal yang sangat bagus lho.",
        slots: [
          { target: "遅く", opts: ["遅い|おそい", "遅く|おそく", "遅くて|おそくて", "遅かった|おそかった"] },
          { target: "寝る", opts: ["寝る|ねる", "寝ない|ねない", "寝た|ねた", "寝よう|ねよう"] },
          { target: "見ない", opts: ["見る|みる", "見ない|みない", "見た|みた", "見よう|みよう"] }
        ],
        u: "スマホ を 見ない つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud tidak melihat ponsel"
      }),
      buildN4Item({
        jp: "さくら: ブディさん、 日本 へ 帰った 後 も 日本語 の 勉強 を 続けます か。 ブディ: はい、 国 へ 帰って から も ずっと 日本語 を 続ける つもり です。 さくら: よかった！ 難しい 文法 が あります から、 いつでも 質問 を 送って ください。",
        ro: "さくら: ブディさん、 にほん へ かえった あと も にほんご の べんきょう を つづけます か。 ブディ: はい、 くに へ かえって から も ずっと にほんご を つづける つもり です。 さくら: よかった！ むずかしい ぶんぽう が あります から、 いつでも しつもん を おくって ください。",
        id: "Sakura: Budi, setelah pulang ke negara asal apakah tetap melanjutkan belajar bahasa Jepang? | Budi: Ya, setelah pulang ke negara asal pun saya bermaksud terus melanjutkan bahasa Jepang. | Sakura: Syukurlah! Karena ada tata bahasa yang sulit, kapan pun silakan kirim pertanyaan.",
        slots: [
          { target: "帰って", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "続ける", opts: ["続ける|つづける", "続けない|つづけない", "続けた|つづけた", "続けます|つづけます"] },
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] }
        ],
        u: "ずっと 日本語 を 続ける つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud terus melanjutkan bahasa Jepang"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 昨日 借りた 本 は もう 読み終わりました か。 シタ: いえ、 まだ 半分 です。 今日 は どこ へ も 出かけない で、 部屋 で 静か に 読む つもり です。 アユ: とても 面白い 本 です から、 ゆっくり 楽しんで ください。",
        ro: "アユ: シタさん、 きのう かりた ほん は もう よみおわりました か。 シタ: いえ、 まだ はんぶん です。 きょう は どこ へ も でかけない で、 へや で しずか に よむ つもり です。 アユ: とても おもしろい ほん です から、 ゆっくり たのしんで ください。",
        id: "Ayu: Sita, apakah buku yang dipinjam kemarin sudah selesai dibaca? | Sita: Belum, masih setengah. Hari ini tanpa pergi ke mana pun, saya bermaksud membacanya dengan tenang di kamar. | Ayu: Karena buku yang sangat menarik, silakan nikmati perlahan.",
        slots: [
          { target: "出かけない", opts: ["出かける|でかける", "出かけない|でかけない", "出かけた|でかけた", "出かけよう|でかけよう"] },
          { target: "静か に", opts: ["静か|しずか", "静かな|しずかな", "静かに|しずかに", "静かで|しずかで"] },
          { target: "読む", opts: ["読む|よむ", "読まない|よまない", "読んだ|よんだ", "読みます|よみます"] }
        ],
        u: "部屋 で 静か に 読む つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud membacanya dengan tenang di kamar"
      }),
      buildN4Item({
        jp: "先生: 皆さん、 来月 の 見学 に ついて 質問 が ありますか。 ケンジ: はい、 雨 の 日 は 工場 に 行きます か。 先生: ええ、 雨 の 日 も バス で 行く つもり です。 皆さん に 詳しい 答え を 紙 で 配ります。",
        ro: "せんせい: みなさん、 らいげつ の けんがく に ついて しつもん が ありますか。 ケンジ: はい、 あめ の ひ は こうじょう に いきます か。 せんせい: ええ、 あめ の ひ も バス で いく つもり です。 みなさん に くわしい こたえ を かみ で くばります。",
        id: "Guru: Semuanya, tentang kunjungan bulan depan apakah ada pertanyaan? | Kenji: Ya, pada hari hujan apakah tetap pergi ke pabrik? | Guru: Ya, meski hari hujan pun kita bermaksud tetap pergi dengan bus. Saya akan bagikan jawaban terperinci lewat kertas kepada kalian semua.",
        slots: [
          { target: "質問", opts: ["質問|しつもん", "答え|こたえ", "予定|よてい", "会議|かいぎ"] },
          { target: "行く", opts: ["行く|いく", "行かない|いかない", "行った|いった", "行きます|いきます"] },
          { target: "詳しい", opts: ["詳しい|くわしい", "詳しく|くわしく", "詳しくて|くわしくて", "詳しかった|くわしかった"] }
        ],
        u: "バス で 行く つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud tetap pergi dengan bus"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "課長: ブディさん、 明後日 の 会社 の 旅行 に 参加 します か。 ブディ: はい、 大事 な 仕事 が 終わりました から、 必ず 参加 する つもり です。 課長: よかった。 みんなで 楽しい 時間 を 過ごしましょう。",
        ro: "かちょう: ブディさん、 あさって の かいしゃ の りょこう に さんか します か。 ブディ: はい、 だいじ な しごと が おわりました から、 かならず さんか する つもり です。 かちょう: よかった。 みんなで たのしい じかん を すごしましょう。",
        id: "Kepala Bagian: Budi, apakah kamu ikut serta dalam perjalanan perusahaan lusa? | Budi: Ya, karena pekerjaan penting sudah selesai, saya bermaksud untuk pasti ikut serta. | Kepala Bagian: Syukurlah. Ayo kita habiskan waktu yang menyenangkan bersama.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事に|だいじに"] },
          { target: "参加 する", opts: ["参加する|さんかする", "参加しない|さんかしない", "参加した|さんかした", "参加します|さんかします"] },
          { target: "楽しい", opts: ["楽しい|たのしい", "楽しく|たのしく", "楽しくて|たのしくて", "楽しかった|たのしかった"] }
        ],
        u: "必ず 参加 する つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk pasti ikut serta"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 来年 の 春 に 引っ越す らしい です ね。 ユミ: ええ、 部屋 が 狭くて 不便 です から、 もっと 広い マンション に 引っ越す つもり です。 リナ: いい 部屋 が 見つかる と いい です ね。",
        ro: "リナ: ユミさん、 らいねん の はる に ひっこす らしい です ね。 ユミ: ええ、 へや が せまくて ふべん です から、 もっと ひろい マンション に ひっこす つもり です。 リナ: いい へや が みつかる と いい です ね。",
        id: "Rina: Yumi, kabarnya musim semi tahun depan mau pindah rumah ya. | Yumi: Ya, karena kamarnya sempit dan tidak praktis, saya bermaksud pindah ke apartemen yang lebih luas. | Rina: Semoga menemukan kamar yang bagus ya.",
        slots: [
          { target: "狭くて", opts: ["狭い|せまい", "狭く|せまく", "狭くて|せまくて", "狭かった|せまかった"] },
          { target: "広い", opts: ["広い|ひろい", "広く|ひろく", "広くて|ひろくて", "広かった|ひろかった"] },
          { target: "引っ越す", opts: ["引っ越す|ひっこす", "引っ越さない|ひっこさない", "引っ越した|ひっこした", "引っ越します|ひっこします"] }
        ],
        u: "もっと 広い マンション に 引っ越す つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud pindah ke apartemen yang lebih luas"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 明日 の 朝 は 寒い かもしれない よ。 ケンジ: そう だ ね。 外 へ 出かける の は やめて、 家 で ゆっくり 映画 を 見る つもり だ よ。 タロウ: いいね！ 私 も そう しよう か な。",
        ro: "タロウ: ケンジ、 あした の あさ は さむい かもしれない よ。 ケンジ: そう だ ね。 そと へ でかける の は やめて、 いえ で ゆっくり えいが を みる つもり だ よ。 タロウ: いいね！ わたし も そう しよう か な。",
        id: "Taro: Kenji, besok pagi mungkin dingin lho. | Kenji: Benar ya. Aku bermaksud berhenti pergi keluar dan menonton film dengan santai di rumah lho. | Taro: Boleh juga! Aku juga lakukan begitu ah.",
        slots: [
          { target: "寒い", opts: ["寒い|さむい", "寒く|さむく", "寒くて|さむくて", "寒いだ|さむいだ"] },
          { target: "見る", opts: ["見る|みる", "見ない|みない", "見た|みた", "見よう|みよう"] },
          { target: "しよう", opts: ["する|する", "しない|しない", "した|した", "しよう|しよう"] }
        ],
        u: "家 で ゆっくり 映画 を 見る つもり だ よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud berhenti pergi keluar dan menonton film dengan santai di rumah"
      }),
      buildN4Item({
        jp: "シタ: アユさん、 おいしい 店 の 予約 は もう しました か。 アユ: いいえ、 お正月 は とても 混む はず です から、 レストラン に は 行かない で 家 で 料理 を 作る つもり です。 シタ: なるほど、 家 の 方 が 静か で 安心 です ね。",
        ro: "シタ: アユさん、 おいしい みせ の よやく は もう しました か。 アユ: いいえ、 おしょうがつ は とても こむ はず です から、 レストラン に は いかない で いえ で りょうり を つくる つもり です。 シタ: なるほど、 いえ の ほう が しずか で あんしん です ね。",
        id: "Sita: Ayu, apakah sudah memesan restoran enak? | Ayu: Belum, karena Tahun Baru pasti sangat ramai, tanpa pergi ke restoran saya bermaksud memasak makanan di rumah. | Sita: Oh begitu, di rumah memang lebih tenang dan aman ya.",
        slots: [
          { target: "混む", opts: ["混む|こむ", "混まない|こまない", "混んだ|こんだ", "混もう|こもう"] },
          { target: "行かない", opts: ["行く|いく", "行かない|いかない", "行った|いった", "行こう|いこう"] },
          { target: "静か で", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かだ|しずかだ"] }
        ],
        u: "家 で 料理 を 作る つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud memasak makanan di rumah"
      }),
      buildN4Item({
        jp: "ブディ: ユミさん、 日本 へ 留学 したい と 思っています か。 ユミ: はい、 二年 後 に 東京 へ 留学 する つもり です。 今 から 貯金 を たくさん しています。 ブディ: 応援 しています よ。 夢 が かなう はず です。",
        ro: "ブディ: ユミさん、 にほん へ りゅうがく したい と おもっています か。 ユミ: はい、 にねん ご に とうきょう へ りゅうがく する つもり です。 いま から ちょきん を たくさん しています。 ブディ: おうえん しています よ。 ゆめ が かなう はず です。",
        id: "Budi: Yumi, apakah kamu bermaksud ingin kuliah ke luar negeri di Jepang? | Yumi: Ya, dua tahun lagi saya bermaksud belajar di luar negeri ke Tokyo. Mulai sekarang saya banyak menabung. | Budi: Saya dukung lho. Impianmu pasti terwujud.",
        slots: [
          { target: "留学 したい", opts: ["留学する|りゅうがくする", "留学したい|りゅうがくしたい", "留学しよう|りゅうがくしよう", "留学します|りゅうがくします"] },
          { target: "留学 する", opts: ["留学する|りゅうがくする", "留学しない|りゅうがくしない", "留学した|りゅうがくした", "留学します|りゅうがくします"] },
          { target: "かなう", opts: ["かなう|かなう", "かなって|かなって", "かなった|かなった", "かなおう|かなおう"] }
        ],
        u: "二年 後 に 東京 へ 留学 する つもり です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dua tahun lagi saya bermaksud belajar di luar negeri ke Tokyo"
      })
    ],

    tips: [
      {
        title: "1. Pola KK(Bentuk Kamus / Nai) + つもりです (N4-003)",
        content: "Dipakai untuk menyampaikan maksud/niat yang sudah dipikirkan sebelumnya dan dipertahankan sampai sekarang.\n\n• Positif (bermaksud melakukan): KK(Kamus) + つもりです\n  Contoh: 来年結婚するつもりです (Saya bermaksud menikah tahun depan).\n• Negatif (bermaksud TIDAK melakukan): KK(Nai) + つもりです\n  Contoh: 明日のセミナーには行かないつもりです (Saya bermaksud untuk tidak pergi ke seminar besok).\n  *Catatan: タバコは吸わないつもりです (bermaksud tidak merokok lagi)."
      },
      {
        title: "2. Beda 'つもりです' vs '〜ようと思っています'",
        content: "• Keduanya sama-sama menyatakan niat yang sudah dipikirkan sebelumnya kepada lawan bicara.\n• Kelebihan utama 'つもりです': bisa langsung memakai bentuk negatif 'KK(Nai) + つもりです' untuk menyatakan bermaksud TIDAK melakukan sesuatu (出席しないつもりです = bermaksud tidak hadir), sedangkan pola Bentuk Maksud (〜よう) tidak dipakai dalam bentuk negatif semacam ini.\n• Hindari memakai '〜つもりです' kepada atasan saat membicarakan rencana diri yang terlalu menuntut, atau pakai bentuk rencana netral '〜予定です'."
      },
      {
        title: "3. Ragam Cara Menyatakan Maksud / Keinginan (Pelajaran Tambahan)",
        content: "Menjawab pertanyaan seperti '来週の日曜日はどうしますか？' (Minggu depan mau ngapain?):\n\n1. KK(Masu): 田舎に帰ります (Saya akan pulang ke kampung — rencana pasti)\n2. KK(Maksud) + と思っています: バリに行こうと思っています (Saya bermaksud pergi ke Bali)\n3. KK(Kamus) + つもりです: 家でゆっくり休むつもりです (Saya bermaksud santai istirahat di rumah)\n4. KK(Masu) + たいです: 日本に行きたいです (Saya ingin pergi ke Jepang)\n5. KK(Masu) + たいと思っています: ラジャアンパットに行きたいと思っています (Sudah lama bermaksud ingin pergi)\n6. KK(Kamus) + 予定です: 仕事をする予定です (Rencananya saya kerja)."
      }
    ]
  },

  day3: {
    hafalan: [
      { k: "みます", r: "みます", a: "mencoba melakukan (KK bentuk -te + みます)" },
      { k: "みました", r: "みました", a: "sudah mencoba melakukan (lampau)" },
      { k: "みたいです", r: "みたいです", a: "ingin mencoba melakukan" },
      { k: "みてください", r: "みてください", a: "silakan coba melakukan" },
      { k: "みましょう", r: "みましょう", a: "mari kita coba melakukan" },
      { k: "刺身", r: "さしみ", a: "sashimi (daging ikan mentah khas Jepang)" },
      { k: "味", r: "あじ", a: "rasa" },
      { k: "発音", r: "はつおん", a: "pelafalan / pengucapan" },
      { k: "アプリ", r: "アプリ", a: "aplikasi" },
      { k: "サービス", r: "サービス", a: "layanan" },
      { k: "注文します", r: "ちゅうもんします", a: "memesan (makanan/barang)" },
      { k: "調べます", r: "しらべます", a: "memeriksa / mencari tahu" },
      { k: "相談します", r: "そうだんします", a: "berkonsultasi / berdiskusi" },
      { k: "説明します", r: "せつめいします", a: "menjelaskan" },
      { k: "連絡します", r: "れんらくします", a: "menghubungi" },
      { k: "挑戦します", r: "ちょうせんします", a: "mencoba tantangan / menantang" },
      { k: "試します", r: "ためします", a: "menguji / menjajal" },
      { k: "着ます", r: "きます", a: "memakai (baju atasan)" },
      { k: "履きます", r: "はきます", a: "memakai (sepatu/celana)" },
      { k: "触ります", r: "さわります", a: "menyentuh" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 この 小さい お皿 の 料理 は 何 です か。 ケンジ: 日本 の 有名 な 刺身 です よ。 とても 新鮮 で おいしい です から、 ぜひ 食べて みてください。 ブディ: ありがとう ございます。 初めて です が、 食べて みます。",
        ro: "ブディ: ケンジさん、 この ちいさい おさら の りょうり は なに です か。 ケンジ: にほん の ゆうめい な さしみ です よ。 とても しんせん で おいしい です から、 ぜひ たべて みてください。 ブディ: ありがとう ございます。 はじめて です が、 たべて みます。",
        id: "Budi: Kenji, masakan di piring kecil ini apa? | Kenji: Ini sashimi Jepang yang terkenal lho. Karena sangat segar dan enak, silakan pasti coba makan. | Budi: Terima kasih. Ini pertama kalinya, tapi saya coba makan.",
        slots: [
          { target: "新鮮 で", opts: ["新鮮|しんせん", "新鮮な|しんせんな", "新鮮で|しんせんで", "新鮮だ|しんせんだ"] },
          { target: "食べて", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "みてください", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] }
        ],
        u: "ぜひ 食べて みてください。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "silakan pasti coba makan"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 さっき 作った スープ の 味 は どう です か。 シタ: うーん、 ちょっと 薄い かもしれません。 少し 塩 を 入れて みましょう か。 アユ: ええ、 入れて みます。",
        ro: "アユ: シタさん、 さっき つくった スープ の あじ は どう です か。 シタ: うーん、 ちょっと うすい かもしれません。 すこし しお を いれて みましょう か。 アユ: ええ、 いれて みます。",
        id: "Ayu: Sita, bagaimana rasa sup yang baru saja kubuat tadi? | Sita: Hmm, mungkin agak hambar. Bagaimana kalau kita coba masukkan sedikit garam? | Ayu: Ya, aku coba masukkan.",
        slots: [
          { target: "薄い", opts: ["薄い|うすい", "薄く|うすく", "薄くて|うすくて", "薄かった|うすかった"] },
          { target: "入れて", opts: ["入れる|いれる", "入れて|いれて", "入れた|いれた", "入れよう|いれよう"] },
          { target: "みましょう", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みましょう|みましょう"] }
        ],
        u: "少し 塩 を 入れて みましょう か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Bagaimana kalau kita coba masukkan sedikit garam?"
      }),
      buildN4Item({
        jp: "タロウ: バス は まだ 来ません ね。 もう 十五分 待ちました よ。 リナ: 五時 ごろ は 道 が 混む はず です。 タロウ: 急いで います から、 アプリ で バイクタクシー を 呼んで みます。",
        ro: "タロウ: バス は まだ きません ね。 もう じゅうごふん まちました よ。 リナ: ごじ ごろ は みち が こむ はず です。 タロウ: いそいで います から、 アプリ で バイクタクシー を よんで みます。",
        id: "Taro: Busnya belum datang juga ya. Sudah menunggu lima belas menit lho. | Rina: Sekitar jam lima jalannya pasti macet. | Taro: Karena sedang terburu-buru, saya coba panggil ojek lewat aplikasi.",
        slots: [
          { target: "来ません", opts: ["来る|くる", "来ます|きます", "来ません|きません", "来よう|こよう"] },
          { target: "混む", opts: ["混む|こむ", "混まない|こまない", "混んだ|こんだ", "混んで|こんで"] },
          { target: "呼んで", opts: ["呼ぶ|よぶ", "呼んで|よんで", "呼んだ|よんだ", "呼ぼう|よぼう"] }
        ],
        u: "アプリ で バイクタクシー を 呼んで みます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya coba panggil ojek lewat aplikasi"
      }),
      buildN4Item({
        jp: "さくら: ブディさん、 先週 の 旅行 は どう でした か。 ブディ: とても 楽しかったです！ 電車 だけ じゃなくて、 初めて 特別 な サービス の バス に 乗って みました。 さくら: へえ、 乗り心地 は よかった です か。",
        ro: "さくら: ブディさん、 せんしゅう の りょこう は どう でした か。 ブディ: とても たのしかったです！ でんしゃ だけ じゃなくて、 はじめて とくべつ な サービス の バス に のって みました。 さくら: へえ、 のりごこち は よかった です か。",
        id: "Sakura: Budi, bagaimana perjalanan minggu lalu? | Budi: Sangat menyenangkan! Bukan hanya kereta, untuk pertama kalinya saya sudah mencoba naik bus dengan layanan spesial. | Sakura: Wah, apakah nyaman dinaiki?",
        slots: [
          { target: "楽しかったです", opts: ["楽しい|たのしい", "楽しくて|たのしくて", "楽しかった|たのしかった", "楽しかったです|たのしかったです"] },
          { target: "特別 な", opts: ["特別|とくべつ", "特別な|とくべつな", "特別で|とくべつで", "特別に|とくべつに"] },
          { target: "みました", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みましょう|みましょう"] }
        ],
        u: "バス に 乗って みました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mencoba naik bus"
      }),
      buildN4Item({
        jp: "ユミ: ケンジさん、 バリ に 行きたい です か。 ケンジ: はい、 来年 ぜひ ラジャアンパット に 行って みたいです。 海 が とても きれい らしい です よ。 ユミ: いい です ね！ 私 も 行って みたい です。",
        ro: "ユミ: ケンジさん、 バリ に いきたい です か。 ケンジ: はい、 らいねん ぜひ ラジャアンパット に いって みたいです。 うみ が とても きれい らしい です よ。 ユミ: いい です ね！ わたし も いって みたい です。",
        id: "Yumi: Kenji, apakah kamu ingin pergi ke Bali? | Kenji: Ya, tahun depan saya ingin sekali mencoba pergi ke Raja Ampat. Lautnya kabarnya sangat indah lho. | Yumi: Bagus ya! Saya juga ingin mencoba pergi.",
        slots: [
          { target: "行って", opts: ["行く|いく", "行って|いって", "行った|いった", "行こう|いこう"] },
          { target: "みたいです", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] },
          { target: "きれい", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] }
        ],
        u: "ラジャアンパット に 行って みたいです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ingin sekali mencoba pergi ke Raja Ampat"
      }),
      buildN4Item({
        jp: "先生: ユミさん、 この 言葉 の 発音 は 少し 難しい です が、 声 を 出して 言って みてください。 ユミ: はい、 やって みます。 どう です か。 先生: とても 上手 です よ！ この 文 も 漢字 で 書いて みましょう。",
        ro: "せんせい: ユミさん、 この ことば の はつおん は すこし むずかしい です が、 こえ を だして いって みてください。 ユミ: はい、 やって みます。 どう です か。 せんせい: とても じょうず です よ！ この ぶん も かんじ で かいて みましょう。",
        id: "Guru: Yumi, pelafalan kata ini agak sulit, tapi silakan coba mengucapkannya dengan suara keras. | Yumi: Baik, saya coba lakukan. Bagaimana? | Guru: Sangat mahir lho! Mari kita coba menulis kalimat ini dengan Kanji juga.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "言って", opts: ["言う|いう", "言って|いって", "言った|いった", "言おう|いおう"] },
          { target: "書いて", opts: ["書く|かく", "書いて|かいて", "書いた|かいた", "書こう|かこう"] }
        ],
        u: "漢字 で 書いて みましょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Mari kita coba menulis kalimat ini dengan Kanji"
      }),
      buildN4Item({
        jp: "リナ: 店員さん、 この 青い シャツ は おしゃれ で 素敵 です ね。 着て みて も いい です か。 店員: はい、 どうぞ 着て みてください。 小さい 場合 は 大きい サイズ も あります よ。",
        ro: "リナ: てんいんさん、 この あおい シャツ は おしゃれ で すてき です ね。 きて みて も いい です か。 てんいん: はい、 どうぞ きて みてください。 ちいさい ばあい は おおきい サイズ も あります よ。",
        id: "Rina: Pelayan, kemeja biru ini modis dan bagus sekali ya. Bolehkah saya mencoba memakainya? | Pelayan: Ya, silakan coba dipakai. Kalau kecil, ada ukuran yang lebih besar juga lho.",
        slots: [
          { target: "おしゃれ で", opts: ["おしゃれ|おしゃれ", "おしゃれな|おしゃれな", "おしゃれで|おしゃれで", "おしゃれだ|おしゃれだ"] },
          { target: "着て", opts: ["着る|きる", "着て|きて", "着た|きた", "着よう|きよう"] },
          { target: "みてください", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] }
        ],
        u: "どうぞ 着て みてください。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "silakan coba dipakai"
      }),
      buildN4Item({
        jp: "シタ: ケンジさん、 その 白い 靴 は 軽くて 丈夫 そう です ね。 ケンジ: ええ、 昨日 お店 で 履いて みました が、 とても 歩きやすかった です。 シタ: いい です ね！ 今度 私 も 同じ 靴 を 履いて みたいです。",
        ro: "シタ: ケンジさん、 その しろい くつ は かるくて じょうぶ そう です ね。 ケンジ: ええ、 きのう おみせ で はいて みました が、 とても あるきやすかった です。 シタ: いい です ね！ こんど わたし も おなじ くつ を はいて みたいです。",
        id: "Sita: Kenji, sepatu putih itu kelihatan ringan dan kokoh ya. | Kenji: Ya, kemarin saya sudah mencoba memakainya di toko, dan sangat nyaman dipakai jalan. | Sita: Bagus ya! Lain kali saya juga ingin mencoba memakai sepatu yang sama.",
        slots: [
          { target: "軽くて", opts: ["軽い|かるい", "軽く|かるく", "軽くて|かるくて", "軽かった|かるかった"] },
          { target: "履いて", opts: ["履く|はく", "履いて|はいて", "履いた|はいた", "履こう|はこう"] },
          { target: "みたいです", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] }
        ],
        u: "昨日 お店 で 履いて みました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemarin saya sudah mencoba memakainya di toko"
      }),
      buildN4Item({
        jp: "アユ: ブディさん、 この 日本料理 の 店 の メニュー は 漢字 が 多い です ね。 ブディ: 本当 だ。 何 を 食べる か 迷います ね。 アユ: 写真 の おいしそう な 定食 を 注文 して みましょう か。",
        ro: "アユ: ブディさん、 この にほんりょうり の みせ の メニュー は かんじ が おおい です ね。 ブディ: ほんとう だ。 なに を たべる か まよいます ね。 アユ: しゃしん の おいしそう な ていしょく を ちゅうもん して みましょう か。",
        id: "Ayu: Budi, menu di restoran masakan Jepang ini banyak Kanjinya ya. | Budi: Benar juga. Bingung mau makan apa ya. | Ayu: Bagaimana kalau kita coba pesan paket menu di foto yang kelihatan enak itu?",
        slots: [
          { target: "多い", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "注文 して", opts: ["注文する|ちゅうもんする", "注文して|ちゅうもんして", "注文した|ちゅうもんした", "注文しよう|ちゅうもんしよう"] },
          { target: "みましょう", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みましょう|みましょう"] }
        ],
        u: "定食 を 注文 して みましょう か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba pesan paket menu"
      }),
      buildN4Item({
        jp: "タロウ: さくらさん、 来週 の レポート の テーマ は もう 決めました か。 さくら: いいえ、 まだ わからない こと が あります。 今日 図書館 の 本 で 調べて みます。 タロウ: いい 方法 です ね。 必要 な 資料 が 見つかる はず です。",
        ro: "タロウ: さくらさん、 らいしゅう の レポート の テーマ は もう きめました か。 さくら: いいえ、 まだ わからない こと が あります。 きょう としょかん の ほん で しらべて みます。 タロウ: いい ほうほう です ね。 ひつよう な しりょう が みつかる はず です。",
        id: "Taro: Sakura, apakah sudah menentukan tema laporan minggu depan? | Sakura: Belum, masih ada hal yang belum kupahami. Hari ini saya coba cari tahu lewat buku di perpustakaan. | Taro: Cara yang bagus ya. Bahan yang diperlukan pasti ketemu.",
        slots: [
          { target: "決めました", opts: ["決める|きめる", "決めました|きめました", "決めて|きめて", "決めよう|きめよう"] },
          { target: "調べて", opts: ["調べる|しらべる", "調べて|しらべて", "調べた|しらべた", "調べよう|しらべよう"] },
          { target: "必要 な", opts: ["必要|ひつよう", "必要な|ひつような", "必要で|ひつようで", "必要に|ひつように"] }
        ],
        u: "図書館 の 本 で 調べて みます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba cari tahu lewat buku di perpustakaan"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 将来 の 仕事 に ついて ちょっと 迷っています。 リナ: そう です か。 一人 で 悩まない で、 先生 に 相談 して みてください。 ブディ: はい、 明日 の 午後 先生 の 部屋 へ 行って みます。",
        ro: "ブディ: リナさん、 しょうらい の しごと に ついて ちょっと まよっています。 リナ: そう です か。 ひとり で なやまない で、 せんせい に そうだん して みてください。 ブディ: はい、 あした の ごご せんせい の へや へ いって みます。",
        id: "Budi: Rina, tentang pekerjaan masa depan saya agak bimbang. | Rina: Begitu ya. Tanpa gelisah sendirian, silakan coba berkonsultasi dengan guru. | Budi: Baik, besok siang saya coba pergi ke ruang guru.",
        slots: [
          { target: "迷っています", opts: ["迷う|まよう", "迷って|まよって", "迷っています|まよっています", "迷おう|まよおう"] },
          { target: "相談 して", opts: ["相談する|そうだんする", "相談して|そうだんして", "相談した|そうだんした", "相談しよう|そうだんしよう"] },
          { target: "みてください", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] }
        ],
        u: "先生 に 相談 して みてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "silakan coba berkonsultasi dengan guru"
      }),
      buildN4Item({
        jp: "ケンジ: ユミさん、 この 新しい 機械 の 使い方 が よく わかりません。 ユミ: 私 も 詳しく ありません が、 この マニュアル を 読んで 丁寧 に 説明 して みます ね。 ケンジ: 助かります！ ありがとう ございます。",
        ro: "ケンジ: ユミさん、 この あたらしい きかい の つかいかた が よく わかりません。 ユミ: わたし も くわしく ありません が、 この マニュアル を よんで ていねい に せつめい して みます ね。 ケンジ: たすかります！ ありがとう ございます。",
        id: "Kenji: Yumi, saya kurang paham cara pakai mesin baru ini. | Yumi: Saya juga tidak terlalu paham secara detail, tapi saya baca buku manual ini dan coba jelaskan dengan pelan ya. | Kenji: Tertolong sekali! Terima kasih.",
        slots: [
          { target: "詳しく", opts: ["詳しい|くわしい", "詳しく|くわしく", "詳しくて|くわしくて", "詳しかった|くわしかった"] },
          { target: "丁寧 に", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧に|ていねいに", "丁寧で|ていねいで"] },
          { target: "説明 して", opts: ["説明する|せつめいする", "説明して|せつめいして", "説明した|せつめいした", "説明しよう|せつめいしよう"] }
        ],
        u: "丁寧 に 説明 して みます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba jelaskan dengan pelan ya"
      }),
      buildN4Item({
        jp: "さくら: アユさん、 昨日 電話 に 出なかった です ね。 急 な 用事 です か。 アユ: はい、 ごめんなさい。 今日 の 昼休み に もう 一度 連絡 して みます。 さくら: わかりました。 忙しい 時 は メール でも 大丈夫 です よ。",
        ro: "さくら: アユさん、 きのう でんわ に でなかった です ね。 きゅう な ようじ です か。 アユ: はい、 ごめんなさい。 きょう の ひるやすみ に もう いちど れんらく して みます。 さくら: わかりました。 いそがしい とき は メール でも だいじょうぶ です よ。",
        id: "Sakura: Ayu, kemarin tidak mengangkat telepon ya. Ada urusan mendadak? | Ayu: Ya, maaf. Pada jam istirahat siang hari ini saya coba hubungi sekali lagi. | Sakura: Mengerti. Saat sibuk lewat email pun tidak apa-apa lho.",
        slots: [
          { target: "急 な", opts: ["急|きゅう", "急な|きゅうな", "急で|きゅうで", "急に|きゅうに"] },
          { target: "連絡 して", opts: ["連絡する|れんらくする", "連絡して|れんらくして", "連絡した|れんらくした", "連絡しよう|れんらくしよう"] },
          { target: "忙しい", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しかった|いそがしかった"] }
        ],
        u: "もう 一度 連絡 して みます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba hubungi sekali lagi"
      }),
      buildN4Item({
        jp: "ブディ: 来月、 四級 の 試験 に 挑戦 する つもり です！ タロウ: すごい です ね！ まだ 難しい 文法 も 多い です が、 一緒 に 頑張りましょう。 ブディ: はい、 今夜 家 で 模擬テスト を やって みます。",
        ro: "ブディ: らいげつ、 よんきゅう の しけん に ちょうせん する つもり です！ タロウ: すごい です ね！ まだ むずかしい ぶんぽう も おおい です が、 いっしょ に がんばりましょう。 ブディ: はい、 こんや いえ で もぎテスト を やって みます。",
        id: "Budi: Bulan depan, saya bermaksud menantang ujian N4! | Taro: Hebat ya! Tata bahasa yang sulit juga masih banyak, tapi ayo berjuang bersama. | Budi: Ya, malam ini di rumah saya coba mengerjakan latihan ujian.",
        slots: [
          { target: "挑戦 する", opts: ["挑戦する|ちょうせんする", "挑戦しない|ちょうせんしない", "挑戦した|ちょうせんした", "挑戦して|ちょうせんして"] },
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "やって", opts: ["やる|やる", "やって|やって", "やった|やった", "やろう|やろう"] }
        ],
        u: "模擬テスト を やって みます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba mengerjakan latihan ujian"
      }),
      buildN4Item({
        jp: "リナ: この 日本語 学習 の アプリ は とても 便利 らしい です よ。 ケンジ: 本当 です か。 どんな 問題 が あります か。 リナ: 毎日 十分 だけ 試して みました が、 漢字 が 覚えやすくて よかった です。",
        ro: "リナ: この にほんご がくしゅう の アプリ は とても べんり らしい です よ。 ケンジ: ほんとう です か。 どんな もんだい が あります か。 リナ: まいにち じゅっぷん だけ ためして みました が、 かんじ が おぼえやすくて よかった です。",
        id: "Rina: Aplikasi belajar bahasa Jepang ini kabarnya sangat praktis lho. | Kenji: Benarkah? Ada soal seperti apa? | Rina: Saya sudah mencoba mengujinya sepuluh menit saja setiap hari, dan Kanjinya mudah dihafal sehingga bagus.",
        slots: [
          { target: "便利", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利だ|べんりだ"] },
          { target: "試して", opts: ["試す|ためす", "試して|ためして", "試した|ためした", "試そう|ためそう"] },
          { target: "覚えやすくて", opts: ["覚えやすい|おぼえやすい", "覚えやすく|おぼえやすく", "覚えやすくて|おぼえやすくて", "覚えやすかった|おぼえやすかった"] }
        ],
        u: "十分 だけ 試して みました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah mencoba mengujinya sepuluh menit saja"
      }),
      buildN4Item({
        jp: "シタ: あの 猫、 毛 が とても 柔らかそう です ね。 ユミ: ええ、 でも 急 に 触らない で、 まず 名前 を 呼んで みて ください。 シタ: わあ、 本当 に 柔らかくて 温かい です ね。",
        ro: "シタ: あの ねこ、 け が とても やわらかそう です ね。 ユミ: ええ、 でも きゅう に さわらない で、 まず なまえ を よんで みて ください。 シタ: わあ、 ほんとう に やわらかくて あたたかい です ね。",
        id: "Sita: Kucing itu bulunya kelihatan lembut sekali ya. | Yumi: Ya, jangan disentuh mendadak, coba panggil namanya dulu. | Sita: Wah, benar-benar lembut dan hangat ya.",
        slots: [
          { target: "急 に", opts: ["急|きゅう", "急な|きゅうな", "急に|きゅうに", "急で|きゅうで"] },
          { target: "触らない", opts: ["触る|さわる", "触らない|さわらない", "触った|さわった", "触ろう|さわろう"] },
          { target: "柔らかくて", opts: ["柔らかい|やわらかい", "柔らかく|やわらかく", "柔らかくて|やわらかくて", "柔らかかった|やわらかかった"] }
        ],
        u: "まず 名前 を 呼んで みて ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba panggil namanya dulu"
      }),
      buildN4Item({
        jp: "タロウ: 明日 の 午後 は インドネシア語 の スピーチ が あります ね。 アユ: はい、 ドキドキ します が、 まず 挨拶 だけ インドネシア語 で 話して みます。 タロウ: 素敵 です ね！ みんな 喜ぶ はず です よ。",
        ro: "タロウ: あした の ごご は インドネシアご の スピーチ が あります ね。 アユ: はい、 ドキドキ します が、 まず あいさつ だけ インドネシアご で はなして みます。 タロウ: すてき です ね！ みんな よろこぶ はず です よ。",
        id: "Taro: Besok siang ada pidato bahasa Indonesia ya. | Ayu: Ya, deg-degan sih, tapi pertama saya coba berbicara sapaan saja dalam bahasa Indonesia. | Taro: Menawan ya! Semua orang pasti senang lho.",
        slots: [
          { target: "話して", opts: ["話す|はなす", "話して|はなして", "話した|はなした", "話そう|はなそう"] },
          { target: "みます", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] },
          { target: "喜ぶ", opts: ["喜ぶ|よろこぶ", "喜んで|よろこんで", "喜んだ|よろこんだ", "喜ぼう|よろこぼう"] }
        ],
        u: "インドネシア語 で 話して みます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba berbicara sapaan saja dalam bahasa Indonesia"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 この 茶色い クッキー は 甘い です か。 ケンジ: さあ、 私 も まだ 食べて いません。 一つ 食べて みてください。 ブディ: いただきます。 うん、 甘く なくて、 少し 苦くて おいしい です！",
        ro: "ブディ: ケンジさん、 この ちゃいろい クッキー は あまい です か。 ケンジ: さあ、 わたし も まだ たべて いません。 ひとつ たべて みてください。 ブディ: いただきます。 うん、 あまく なくて、 すこし にがくて おいしい です！",
        id: "Budi: Kenji, apakah kue kering cokelat ini manis? | Kenji: Entahlah, saya juga belum memakannya. Silakan coba makan satu. | Budi: Selamat makan. Hmm, tidak manis, agak pahit dan enak!",
        slots: [
          { target: "甘い", opts: ["甘い|あまい", "甘く|あまく", "甘くて|あまくて", "甘かった|あまかった"] },
          { target: "食べて", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "苦くて", opts: ["苦い|にがい", "苦く|にがく", "苦くて|にがくて", "苦かった|にがかった"] }
        ],
        u: "一つ 食べて みてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Silakan coba makan satu"
      }),
      buildN4Item({
        jp: "さくら: リナさん、 パダン料理 を 食べた こと が ありますか。 リナ: いいえ、 まだ ありません。 辛い らしい です が、 ぜひ 食べて みたいです。 さくら: じゃ、 今度 日曜日 に 有名 な 店 へ 行って みましょう！",
        ro: "さくら: リナさん、 パダンりょうり を たべた こと が ありますか。 リナ: いいえ、 まだ ありません。 からい らしい です が、 ぜひ たべて みたいです。 さくら: じゃ、 こんど にちようび に ゆうめい な みせ へ いって みましょう！",
        id: "Sakura: Rina, apakah kamu pernah makan masakan Padang? | Rina: Belum pernah. Kabarnya pedas, tapi saya sangat ingin mencoba memakannya. | Sakura: Kalau begitu, hari Minggu nanti mari kita coba pergi ke toko yang terkenal!",
        slots: [
          { target: "辛い", opts: ["辛い|からい", "辛く|からく", "辛くて|からくて", "辛かった|からかった"] },
          { target: "みたいです", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] },
          { target: "有名 な", opts: ["有名|ゆうめい", "有名な|ゆうめいな", "有名で|ゆうめいで", "有名だ|ゆうめいだ"] }
        ],
        u: "ぜひ 食べて みたいです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya sangat ingin mencoba memakannya"
      }),
      buildN4Item({
        jp: "ユミ: ケンジさん、 最近 作っている 料理 は 上手 に できました か。 ケンジ: まだ です が、 明日 は 初めて 自分 で カレー を 作って みよう と 思います。 ユミ: いいですね！ できたら 写真 を 見せて ください。",
        ro: "ユミ: ケンジさん、 さいきん つくっている りょうり は じょうず に できました か。 ケンジ: まだ です が、 あした は はじめて じぶん で カレー を つくって みよう と おもいます。 ユミ: いいですね！ できたら しゃしん を みせて ください。",
        id: "Yumi: Kenji, masakan yang belakangan ini kamu buat apakah berhasil dengan baik? | Kenji: Belum sih, tapi besok untuk pertama kalinya saya berniat mencoba memasak kari sendiri. | Yumi: Bagus ya! Nanti perlihatkan fotonya ya.",
        slots: [
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "作って", opts: ["作る|つくる", "作って|つくって", "作った|つくった", "作ろう|つくろう"] },
          { target: "見せて", opts: ["見せる|みせる", "見せて|みせて", "見せた|みせた", "見せよう|みせよう"] }
        ],
        u: "カレー を 作って みよう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mencoba memasak kari"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "課長: ブディさん、 この 新しい アプリ を 会社 で 使って みます か。 ブディ: はい、 使いやすくて 便利 らしい です から、 今週 テスト で 使って みます。 課長: わかりました。 よかったら 来月 から 導入 しましょう。",
        ro: "かちょう: ブディさん、 この あたらしい アプリ を かいしゃ で つかって みます か。 ブディ: はい、 つかいやすくて べんり らしい です から、 こんしゅう テスト で つかって みます。 かちょう: わかりました。 よかったら らいげつ から どうにゅう しましょう。",
        id: "Kepala Bagian: Budi, apakah mau mencoba memakai aplikasi baru ini di kantor? | Budi: Ya, karena kabarnya mudah dipakai dan praktis, minggu ini saya coba pakai dalam uji coba. | Kepala Bagian: Mengerti. Jika bagus, mari kita terapkan mulai bulan depan.",
        slots: [
          { target: "使いやすくて", opts: ["使いやすい|つかいやすい", "使いやすく|つかいやすく", "使いやすくて|つかいやすくて", "使いやすかった|つかいやすかった"] },
          { target: "便利", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利だ|べんりだ"] },
          { target: "使って", opts: ["使う|つかう", "使って|つかって", "使った|つかった", "使おう|つかおう"] }
        ],
        u: "今週 テスト で 使って みます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "minggu ini saya coba pakai dalam uji coba"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 昨日 行った 日本 の レストラン は どう でした か。 シタ: 静か で いい 雰囲気 でした よ。 今度 は お茶 を 注文 して みたいです。 アユ: 私 も 一緒 に 行って みたいです！",
        ro: "アユ: シタさん、 きのう いった にほん の レストラン は どう でした か。 シタ: しずか で いい ふんいき でした よ。 こんど は おちゃ を ちゅうもん して みたいです。 アユ: わたし も いっしょ に いって みたいです！",
        id: "Ayu: Sita, bagaimana restoran Jepang yang kamu datangi kemarin? | Sita: Tenang dan suasananya bagus lho. Lain kali saya ingin mencoba memesan teh. | Ayu: Saya juga ingin mencoba pergi bersama!",
        slots: [
          { target: "静か で", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かだ|しずかだ"] },
          { target: "注文 して", opts: ["注文する|ちゅうもんする", "注文して|ちゅうもんして", "注文した|ちゅうもんした", "注文しよう|ちゅうもんしよう"] },
          { target: "みたいです", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] }
        ],
        u: "一緒 に 行って みたいです！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ingin mencoba pergi bersama!"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 この 漢字 の 意味 が わかりません。 リナ: 難しい 漢字 です ね。 まず 電子辞書 で 調べて みてください。 タロウ: はい、 すぐ 調べて みます。",
        ro: "タロウ: リナさん、 この かんじ の いみ が わかりません。 リナ: むずかしい かんじ です ね。 まず でんしじしょ で しらべて みてください。 タロウ: はい、 すぐ しらべて みます。",
        id: "Taro: Rina, saya tidak tahu arti Kanji ini. | Rina: Kanji yang sulit ya. Silakan coba cari tahu dulu di kamus elektronik. | Taro: Baik, saya segera coba cari tahu.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "調べて", opts: ["調べる|しらべる", "調べて|しらべて", "調べた|しらべた", "調べよう|しらべよう"] },
          { target: "みてください", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みてください|みてください"] }
        ],
        u: "電子辞書 で 調べて みてください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "coba cari tahu dulu di kamus elektronik"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 バリ へ 行った 時、 海 で 泳ぎました か。 ブディ: はい、 初めて 泳いで みました！ 水 が きれいで とても 気持ちよかった です。 ケンジ: すごい です ね。 私 も 来年 の 休み に 挑戦 したい です。",
        ro: "ケンジ: ブディさん、 バリ へ いった とき、 うみ で およぎました か。 ブディ: はい、 はじめて およいで みました！ みず が きれいで とても きもちよかった です。 ケンジ: すごい です ね。 わたし も らいねん の やすみ に ちょうせん したい です。",
        id: "Kenji: Budi, waktu pergi ke Bali apakah kamu berenang di laut? | Budi: Ya, untuk pertama kalinya saya mencoba berenang! Airnya jernih dan sangat nyaman. | Kenji: Hebat ya. Saya juga ingin menantang mencobanya saat liburan tahun depan.",
        slots: [
          { target: "泳いで", opts: ["泳ぐ|およぐ", "泳いで|およいで", "泳いだ|およいだ", "泳ごう|およごう"] },
          { target: "きれいで", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "挑戦 したい", opts: ["挑戦する|ちょうせんする", "挑戦したい|ちょうせんしたい", "挑戦しよう|ちょうせんしよう", "挑戦します|ちょうせんします"] }
        ],
        u: "初めて 泳いで みました！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "untuk pertama kalinya saya mencoba berenang!"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 日本語 の 会話 が とても 上手 に なりました ね。 ユミ: ありがとう ございます。 毎日 勇気 を 出して 話して みました。 さくら: これ から も 一緒 に 練習 しましょう。",
        ro: "さくら: ユミさん、 にほんご の かいわ が とても じょうず に なりました ね。 ユミ: ありがとう ございます。 まいにち ゆうき を だして はなして みました。 さくら: これ から も いっしょ に れんしゅう しましょう。",
        id: "Sakura: Yumi, percakapan bahasa Jepangmu sudah menjadi sangat mahir ya. | Yumi: Terima kasih. Setiap hari saya memberanikan diri mencoba berbicara. | Sakura: Mulai sekarang juga ayo berlatih bersama.",
        slots: [
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "話して", opts: ["話す|はなす", "話して|はなして", "話した|はなした", "話そう|はなそう"] },
          { target: "みました", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みましょう|みましょう"] }
        ],
        u: "毎日 勇気 を 出して 話して みました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Setiap hari saya memberanikan diri mencoba berbicara"
      })
    ],

    tips: [
      {
        title: "1. Pola KK(Bentuk Te) + みます (N4-004)",
        content: "Digunakan saat pembicara ingin MENCOBA melakukan suatu tindakan untuk melihat atau merasakan hasilnya (bisa atau tidak, enak atau tidak, cocok atau tidak).\n\n• Rumus: KK(Bentuk Te) + みます / みました\n• Contoh:\n  - この料理を食べてみます (Mencoba makan masakan ini).\n  - 日本で刺身を食べてみました (Sudah mencoba makan sashimi di Jepang).\n  - Go-Jekに乗ってみました (Sudah mencoba naik Go-Jek).\n\n*Catatan penting: '〜てみます' mengekspresikan perasaan mencoba milik pembicara, sehingga kalimat pernyataan umumnya dipakai untuk subjek 'saya'."
      },
      {
        title: "2. Kombinasi dengan Pola Lain (~tai, ~kudasai, ~mashoo)",
        content: "Kata kerja 'みます (みる)' di belakang KK bentuk -te ikut berubah sesuai pola berikutnya:\n\n1) みます + たいです → 〜てみたいです (ingin mencoba KK)\n   Contoh: ラジャアンパットに行ってみたいです。\n2) みます + ください → 〜てみてください (silakan/tolong coba KK)\n   Contoh: 日本語で言ってみてください。\n3) みます + ましょう → 〜てみましょう (mari kita coba KK)\n   Contoh: 漢字で書いてみましょう。"
      },
      {
        title: "3. Jangan Tertukar dengan '見ます' (Melihat)",
        content: "• '見ます' (tanpa kata kerja -te di depannya) = melihat dengan mata (テレビを見ます = menonton TV).\n• 'KK(Te) + みます' (ditulis hiragana みます) = mencoba melakukan KK untuk mengecek hasilnya.\n• Bisa juga dipadukan dengan N4-001 s.d. N4-003:\n  - 作ってみようと思います (berniat mencoba memasak)\n  - 挑戦してみるつもりです (bermaksud mencoba tantangan)"
      }
    ]
  },

  day4: {
    hafalan: [
      { k: "ほしいです", r: "ほしいです", a: "ingin (agar orang lain melakukan / keadaan terjadi)" },
      { k: "もらいたいです", r: "もらいたいです", a: "ingin (agar orang lain melakukan sesuatu untuk kita)" },
      { k: "手伝います", r: "てつだいます", a: "membantu" },
      { k: "返します", r: "かえします", a: "mengembalikan" },
      { k: "降ります", r: "ふります", a: "turun (hujan / salju)" },
      { k: "終わります", r: "おわります", a: "selesai" },
      { k: "世界", r: "せかい", a: "dunia" },
      { k: "平和", r: "へいわ", a: "damai / perdamaian" },
      { k: "早く", r: "はやく", a: "dengan cepat / lebih awal" },
      { k: "お金", r: "おかね", a: "uang" },
      { k: "バッソ", r: "バッソ", a: "bakso" },
      { k: "治ります", r: "なおります", a: "sembuh / membaik" },
      { k: "届きます", r: "とどきます", a: "sampai / terkirim" },
      { k: "直します", r: "なおします", a: "memperbaiki / mengoreksi" },
      { k: "片付けます", r: "かたづけます", a: "membereskan / merapikan" },
      { k: "守ります", r: "まもります", a: "mematuhi / menjaga" },
      { k: "伝えます", r: "つたえます", a: "menyampaikan (pesan)" },
      { k: "気をつけます", r: "きをつけます", a: "berhati-hati" },
      { k: "天気", r: "てんき", a: "cuaca" },
      { k: "ルール", r: "ルール", a: "aturan / tata tertib" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 今度 の 土曜日 に パーティー を します ね。 ケンさん は 来ます か。 ケンジ: さあ、 忙しい らしい です が、 私 は ぜひ 彼 に 来て ほしい です。 ブディ: ええ、 一緒 に 楽しい 時間 を 過ごしましょう！",
        ro: "ブディ: ケンジさん、 こんど の どようび に パーティー を します ね。 ケンさん は きます か。 ケンジ: さあ、 いそがしい らしい です が、 わたし は ぜひ かれ に きて ほしい です。 ブディ: ええ、 いっしょ に たのしい じかん を すごしましょう！",
        id: "Budi: Kenji, hari Sabtu depan kita mengadakan pesta ya. Apakah Ken akan datang? | Kenji: Entahlah, kabarnya dia sibuk, tetapi saya sangat ingin dia datang. | Budi: Ya, mari kita habiskan waktu yang menyenangkan bersama!",
        slots: [
          { target: "忙しい", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しかった|いそがしかった"] },
          { target: "来て", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "ぜひ 彼 に 来て ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sangat ingin dia datang"
      }),
      buildN4Item({
        jp: "課長: ブディさん、 明後日 の 会議 の 資料 は もう できました か。 ブディ: いいえ、 まだ 量 が 多くて 大変 です。 ケンさん に この 仕事 を 手伝って ほしい です。 課長: わかりました。 ケンさん に 頼んで みましょう。",
        ro: "かちょう: ブディさん、 あさって の かいぎ の しりょう は もう できました か。 ブディ: いいえ、 まだ りょう が おおくて たいへん です。 ケンさん に この しごと を てつだって ほしい です。 かちょう: わかりました。 ケンさん に たのんで みましょう。",
        id: "Kepala Bagian: Budi, apakah bahan rapat lusa sudah selesai? | Budi: Belum, jumlahnya masih banyak dan berat. Saya ingin Ken membantu pekerjaan ini. | Kepala Bagian: Mengerti. Mari kita coba minta tolong kepada Ken.",
        slots: [
          { target: "多くて", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "手伝って", opts: ["手伝う|てつだう", "手伝って|てつだって", "手伝った|てつだった", "手伝おう|てつだおう"] },
          { target: "みましょう", opts: ["みます|みます", "みました|みました", "みたいです|みたいです", "みましょう|みましょう"] }
        ],
        u: "ケンさん に この 仕事 を 手伝って ほしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Saya ingin Ken membantu pekerjaan ini"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 先月 貸した お金 は まだ 使います か。 ケンジ: いや、 もう 大丈夫 です よ。 今日 の 夕方 までに お金 を 返して ほしい です か。 タロウ: はい、 来週 の 旅行 で 必要 です から、 今日 返して ほしい です。",
        ro: "タロウ: ケンジさん、 せんげつ かした おかね は まだ つかいます か。 ケンジ: いや、 もう だいじょうぶ です よ。 きょう の ゆうがた までに おかね を かえして ほしい です か。 タロウ: はい、 らいしゅう の りょこう で ひつよう です から、 きょう かえして ほしい です。",
        id: "Taro: Kenji, uang yang kupinjamkan bulan lalu apakah masih kamu pakai? | Kenji: Tidak, sudah beres kok. Apakah kamu ingin saya mengembalikan uangnya sebelum sore hari ini? | Taro: Ya, karena diperlukan untuk perjalanan minggu depan, saya ingin dikembalikan hari ini.",
        slots: [
          { target: "必要 です", opts: ["必要|ひつよう", "必要な|ひつような", "必要で|ひつようで", "必要です|ひつようです"] },
          { target: "返して", opts: ["返す|かえす", "返して|かえして", "返した|かえした", "返そう|かえそう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "お金 を 返して ほしい です",
        qA: "Apa makna pola kalimat yang digaris bawah pada konteks di atas?",
        ansA: "mengembalikan uang"
      }),
      buildN4Item({
        jp: "アユ: 先生、 日本語 の スピーチ の 作文 を 書きました。 まだ 自信 が ありません。 先生: 上手 に 書けて います よ。 どこ を チェック します か。 アユ: 文法 が 正しい か どう か、 先生 に 直して ほしい です。",
        ro: "アユ: せんせい、 にほんご の スピーチ の さくぶん を かきました。 まだ じしん が ありません。 せんせい: じょうず に かけて います よ。 どこ を チェック します か。 アユ: ぶんぽう が ただしい か どう か、 せんせい に なおして ほしい です。",
        id: "Ayu: Guru, saya sudah menulis karangan pidato bahasa Jepang. Masih belum percaya diri. | Guru: Sudah tertulis dengan mahir kok. Bagian mana yang diperiksa? | Ayu: Apakah tata bahasanya benar atau tidak, saya ingin Guru mengoreksinya.",
        slots: [
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "正しい", opts: ["正しい|ただしい", "正しく|ただしく", "正しくて|ただしくて", "正しかった|ただしかった"] },
          { target: "直して", opts: ["直す|なおす", "直して|なおして", "直した|なおした", "直そう|なおそう"] }
        ],
        u: "先生 に 直して ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin Guru mengoreksinya"
      }),
      buildN4Item({
        jp: "母: ケンジ、 もう すぐ お客さん が 来る 予定 です よ。 リビング が とても 汚い です ね。 ケンジ: あっ、 本当 だ。 すぐ ゴミ を 捨てます。 母: それに、 自分 の 部屋 も きれい に 片付けて ほしい です。",
        ro: "はは: ケンジ、 もう すぐ おきゃくさん が くる よてい です よ。 リビング が とても きたない です ね。 ケンジ: あっ、 ほんとう だ。 すぐ ゴミ を すてます。 はは: それに、 じぶん の へや も きれい に かたづけて ほしい です。",
        id: "Ibu: Kenji, sebentar lagi tamu dijadwalkan akan datang lho. Ruang tamu sangat kotor ya. | Kenji: Oh, benar juga. Segera saya buang sampahnya. | Ibu: Selain itu, saya juga ingin kamu membereskan kamarmu sendiri dengan rapi.",
        slots: [
          { target: "汚い", opts: ["汚い|きたない", "汚く|きたなく", "汚くて|きたなくて", "汚かった|きたなかった"] },
          { target: "きれい に", opts: ["きれい|きれい", "きれいな|きれいな", "きれいに|きれいに", "きれいで|きれいで"] },
          { target: "片付けて", opts: ["片付ける|かたづける", "片付けて|かたづけて", "片付けた|かたづけた", "片付けよう|かたづけよう"] }
        ],
        u: "自分 の 部屋 も きれい に 片付けて ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya juga ingin kamu membereskan kamarmu sendiri dengan rapi"
      }),
      buildN4Item({
        jp: "シタ: 最近 ずっと 暑い 天気 が 続いて います ね。 田んぼ の 水 も 少ない らしい です。 ブディ: そうですね。 植物 が 元気 に なる よう に、 早く 雨 が 降って ほしい です。 シタ: 今晩 は 少し 涼しく なる かも しれません。",
        ro: "シタ: さいきん ずっと あつい てんき が つづいて います ね。 たんぼ の みず も すくない らしい です。 ブディ: そうですね。 しょくぶつ が げんき に なる よう に、 はやく あめ が ふって ほしい です。 シタ: こんばん は すこし すずしく なる かも しれません。",
        id: "Sita: Akhir-akhir ini cuaca panas terus berlanjut ya. Air di sawah juga kabarnya sedikit. | Budi: Betul juga. Supaya tanaman menjadi segar, saya ingin hujan turun dengan cepat. | Sita: Malam ini mungkin akan menjadi agak sejuk.",
        slots: [
          { target: "暑い", opts: ["暑い|あつい", "暑く|あつく", "暑くて|あつくて", "暑かった|あつかった"] },
          { target: "元気 に", opts: ["元気|げんき", "元気な|げんきな", "元気に|げんきに", "元気で|げんきで"] },
          { target: "降って", opts: ["降る|ふる", "降って|ふって", "降った|ふった", "降ろう|ふろう"] }
        ],
        u: "早く 雨 が 降って ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin hujan turun dengan cepat"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 ニュース で 遠い 国 の 難しい 問題 を 見ました か。 ユミ: はい、 見ました。 子供 たち が 悲しそうで 心配 です ね。 さくら: 本当 に、 いつ か 世界 が 平和 に なって ほしい です。",
        ro: "さくら: ユミさん、 ニュース で とおい くに の むずかしい もんだい を みました か。 ユミ: はい、 みました。 こども たち が かなしそうで しんぱい です ね。 さくら: ほんとう に、 いつ か せかい が へいわ に なって ほしい です。",
        id: "Sakura: Yumi, apakah kamu melihat masalah sulit di negara jauh dalam berita? | Yumi: Ya, saya melihatnya. Anak-anaknya tampak sedih dan mengkhawatirkan ya. | Sakura: Sungguh, suatu hari nanti saya ingin dunia menjadi damai.",
        slots: [
          { target: "遠い", opts: ["遠い|とおい", "遠く|とおく", "遠くて|とおくて", "遠かった|とおかった"] },
          { target: "平和 に", opts: ["平和|へいわ", "平和な|へいわな", "平和に|へいわに", "平和で|へいわで"] },
          { target: "なって", opts: ["なる|なる", "なって|なって", "なった|なった", "なろう|なろう"] }
        ],
        u: "世界 が 平和 に なって ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin dunia menjadi damai"
      }),
      buildN4Item({
        jp: "タロウ: 明日 から いよいよ 期末 テスト です ね。 ケンジ: 毎日 遅く まで 復習 して いて、 もう 眠い です。 タロウ: 私 も です。 早く テスト が 終わって ほしい です。 終わったら 一緒 に 遊びましょう！",
        ro: "タロウ: あした から いよいよ きまつ テスト です ね。 ケンジ: まいにち おそく まで ふくしゅう して いて、 もう ねむい です。 タロウ: わたし も です。 はやく テスト が おわって ほしい です。 おわったら いっしょ に あそびましょう！",
        id: "Taro: Mulai besok akhirnya ujian akhir semester ya. | Kenji: Karena mengulang pelajaran sampai larut setiap hari, saya sudah mengantuk. | Taro: Saya juga. Saya ingin ujian cepat selesai. Kalau sudah selesai mari kita bermain bersama!",
        slots: [
          { target: "眠い", opts: ["眠い|ねむい", "眠く|ねむく", "眠くて|ねむくて", "眠かった|ねむかった"] },
          { target: "終わって", opts: ["終わる|おわる", "終わって|おわって", "終わった|おわった", "終わろう|おわろう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "早く テスト が 終わって ほしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Saya ingin ujian cepat selesai"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 顔色 が 悪くて つらそう です ね。 大丈夫 です か。 アユ: 昨日 から 少し 熱 が ある んです。 リナ: そう です か。 薬 を 飲んで ゆっくり 休んで、 早く 風邪 が 治って ほしい です。",
        ro: "リナ: アユさん、 かおいろ が わるくて つらそう です ね。 だいじょうぶ です か。 アユ: きのう から すこし ねつ が ある んです。 リナ: そう です か。 くすり を のんで ゆっくり やすんで、 はやく かぜ が なおって ほしい です。",
        id: "Rina: Ayu, wajahmu pucat dan tampak lemas ya. Apakah baik-baik saja? | Ayu: Sejak kemarin ada sedikit demam. | Rina: Begitu ya. Minumlah obat dan istirahatlah dengan santai, saya ingin flu mu cepat sembuh.",
        slots: [
          { target: "悪くて", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪かった|わるかった"] },
          { target: "休んで", opts: ["休む|やすむ", "休んで|やすんで", "休んだ|やすんだ", "休もう|やすもう"] },
          { target: "治って", opts: ["治る|なおる", "治って|なおって", "治った|なおった", "治ろう|なおろう"] }
        ],
        u: "早く 風邪 が 治って ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin flu mu cepat sembuh"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 先週 注文 した 新しい パソコン は もう 来ました か。 リナ: いいえ、 まだ です。 昨日 店 から 出発 した はず です が、 まだ です。 ブディ: 明日 の 仕事 で 必要 です から、 今日 中 に 届いて ほしい です ね。",
        ro: "ブディ: リナさん、 せんしゅう ちゅうもん した あたらしい パソコン は もう きました か。 リナ: いいえ、 まだ です。 きのう みせ から しゅっぱつ した はず です が、 まだ です。 ブディ: あした の しごと で ひつよう です から、 きょう じゅう に とどいて ほしい です ね。",
        id: "Budi: Rina, apakah komputer baru yang kamu pesan minggu lalu sudah datang? | Rina: Belum, belum datang. Seharusnya sudah berangkat dari toko kemarin, tapi belum sampai. | Budi: Karena diperlukan untuk pekerjaan besok, inginnya sampai hari ini ya.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "必要 です", opts: ["必要|ひつよう", "必要な|ひつような", "必要で|ひつようで", "必要です|ひつようです"] },
          { target: "届いて", opts: ["届く|とどく", "届いて|とどいて", "届いた|とどいた", "届こう|とどこう"] }
        ],
        u: "今日 中 に 届いて ほしい です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "inginnya sampai hari ini ya"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 お昼ご飯 は 何 を 食べます か。 ブディ: 私 は 温かい バッソ を 食べたい です。 ケンジさん に も この 店 の バッソ を 食べて ほしい です。 ケンジ: ありがとう。 じゃあ、 私も 食べて みます。",
        ro: "ケンジ: ブディさん、 おひるごはん は なに を たべます か。 ブディ: わたし は あたたかい バッソ を たべたい です。 ケンジさん に も この みせ の バッソ を たべて ほしい です。 ケンジ: ありがとう。 じゃあ、 わたしも たべて みます。",
        id: "Kenji: Budi, makan siang mau makan apa? | Budi: Saya sendiri ingin makan bakso hangat. Saya juga ingin Kenji mencoba makan bakso toko ini. | Kenji: Terima kasih. Kalau begitu, saya juga coba makan.",
        slots: [
          { target: "温かい", opts: ["温かい|あたたかい", "温かく|あたたかく", "温かくて|あたたかくて", "温かかった|あたたかかった"] },
          { target: "食べたい", opts: ["食べたい|たべたい", "食べて|たべて", "食べよう|たべよう", "食べます|たべます"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "ケンジさん に も この 店 の バッソ を 食べて ほしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Saya juga ingin Kenji mencoba makan bakso toko ini"
      }),
      buildN4Item({
        jp: "さくら: アユさん、 日本語 の 発音 が 本当 に きれい です ね。 アユ: ありがとう ございます。 私 は もっと 自然 に 日本語 を 話したい です。 友達 に も 毎日 日本語 で 話して ほしい です。",
        ro: "さくら: アユさん、 にほんご の はつおん が ほんとう に きれい です ね。 アユ: ありがとう ございます。 わたし は もっと しぜん に にほんご を はなしたい です。 ともだち に も まいにち にほんご で はなして ほしい です。",
        id: "Sakura: Ayu, pelafalan bahasa Jepangmu benar-benar indah ya. | Ayu: Terima kasih. Saya ingin berbicara bahasa Jepang dengan lebih alami. Saya ingin teman-teman juga berbicara bahasa Jepang setiap hari.",
        slots: [
          { target: "きれい です", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいです|きれいです"] },
          { target: "自然 に", opts: ["自然|しぜん", "自然な|しぜんな", "自然に|しぜんに", "自然で|しぜんで"] },
          { target: "話して", opts: ["話す|はなす", "話して|はなして", "話した|はなした", "話そう|はなそう"] }
        ],
        u: "友達 に も 毎日 日本語 で 話して ほしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Saya ingin teman-teman juga berbicara bahasa Jepang setiap hari"
      }),
      buildN4Item({
        jp: "先生: みなさん、 明日 は 大切 な 見学 です。 事故 が ない よう に、 みんな に しっかり ルール を 守って ほしい です。 学生: はい！ 私 も 安全 の ため に ルール を 守りたい と 思います。",
        ro: "せんせい: みなさん、 あした は たいせつ な けんがく です。 じこ が ない よう に、 みんな に しっかり ルール を まもって ほしい です。 がくせい: はい！ わたし も あんぜん の ため に ルール を まもりたい と おもいます。",
        id: "Guru: Semuanya, besok adalah kunjungan lapangan yang penting. Supaya tidak ada kecelakaan, saya ingin semuanya mematuhi aturan dengan baik. | Murid: Baik! Saya juga ingin mematuhi aturan demi keselamatan.",
        slots: [
          { target: "大切 な", opts: ["大切|たいせつ", "大切な|たいせつな", "大切で|たいせつで", "大切だ|たいせつだ"] },
          { target: "守って", opts: ["守る|まもる", "守って|まもって", "守った|まもった", "守ろう|まもろう"] },
          { target: "守りたい", opts: ["守りたい|まもりたい", "守って|まもって", "守る|まもる", "守ろう|まもろう"] }
        ],
        u: "みんな に しっかり ルール を 守って ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin semuanya mematuhi aturan dengan baik"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 部長 は 今 会議室 に います か。 シタ: いいえ、 先ほど 外 へ 出かけました。 ブディ: そう です か。 大事 な 連絡 が あります から、 戻ったら すぐ 私 に 伝えて ほしい です。",
        ro: "ブディ: シタさん、 ぶちょう は いま かいぎしつ に います か。 シタ: いいえ、 さきほど そと へ でかけました。 ブディ: そう です か。 だいじ な れんらく が あります から、 もどったら すぐ わたし に つたえて ほしい です。",
        id: "Budi: Sita, apakah kepala departemen sekarang ada di ruang rapat? | Sita: Tidak, baru saja keluar. | Budi: Begitu ya. Karena ada kabar penting, kalau beliau sudah kembali saya ingin kamu segera menyampaikannya kepadaku.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "伝えて", opts: ["伝える|つたえる", "伝えて|つたえて", "伝えた|つたえた", "伝えよう|つたえよう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "すぐ 私 に 伝えて ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin kamu segera menyampaikannya kepadaku"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 今週 の 日曜日 に 駅 の 前 で ボランティア を します ね。 さくら: はい、 でも 人数 が 少し 少ない らしい です。 ユミ: じゃあ、 ケンさん に も 来て もらいたい です。 連絡 して みましょう。",
        ro: "ユミ: さくらさん、 こんしゅう の にちようび に えき の まえ で ボランティア を します ね。 さくら: はい、 でも にんずう が すこし すくない らしい です。 ユミ: じゃあ、 ケンさん に も きて もらいたい です。 れんらく して みましょう。",
        id: "Yumi: Sakura, hari Minggu minggu ini kita melakukan kegiatan sukarelawan di depan stasiun ya. | Sakura: Ya, tapi kabarnya jumlah orangnya agak sedikit. | Yumi: Kalau begitu, saya ingin Ken juga datang. Mari kita coba hubungi.",
        slots: [
          { target: "少ない", opts: ["少ない|すくない", "少なく|すくなく", "少なくて|すくなくて", "少なかった|すくなかった"] },
          { target: "来て", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "もらいたい です", opts: ["たいです|たいです", "もらいたいです|もらいたいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "ケンさん に も 来て もらいたい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin Ken juga datang"
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 明後日 の 発表 の 準備 が 一人 では 終わりそうに ありません。 リナ: 本当 に 忙しそう です ね。 ケンジ: ええ、 ケンさん に この 仕事 を 手伝って もらいたい です。 相談 して みます。",
        ro: "ケンジ: リナさん、 あさって の はっぴょう の じゅんび が ひとり では おわりそうに ありません。 リナ: ほんとう に いそがしそう です ね。 ケンジ: ええ、 ケンさん に この しごと を てつだって もらいたい です。 そうだん して みます。",
        id: "Kenji: Rina, persiapan presentasi lusa tampaknya tidak akan selesai sendirian. | Rina: Benar-benar terlihat sibuk ya. | Kenji: Ya, saya ingin Ken membantu pekerjaan ini. Saya coba berdiskusi dengannya.",
        slots: [
          { target: "忙しそう です", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しそうです|いそがしそうです", "忙しかった|いそがしかった"] },
          { target: "手伝って", opts: ["手伝う|てつだう", "手伝って|てつだって", "手伝った|てつだった", "手伝おう|てつだおう"] },
          { target: "もらいたい です", opts: ["たいです|たいです", "もらいたいです|もらいたいです", "みました|みました", "つもりです|つもりです"] }
        ],
        u: "ケンさん に この 仕事 を 手伝って もらいたい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin Ken membantu pekerjaan ini"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 先月 カメラ を 買った 時 に 貸した お金、 まだ 必要 です か。 タロウ: いいえ、 アルバイト の 給料 が 出ました よ。 ブディ: よかった。 急ぎ です から、 今週 中 に お金 を 返して もらいたい です。",
        ro: "ブディ: タロウさん、 せんげつ カメラ を かった とき に かした おかね、 まだ ひつよう です か。 タロウ: いいえ、 アルバイト の きゅうりょう が でました よ。 ブディ: よかった。 いそぎ です から、 こんしゅう じゅう に おかね を かえして もらいたい です。",
        id: "Budi: Taro, uang yang kupinjamkan waktu kamu beli kamera bulan lalu apakah masih diperlukan? | Taro: Tidak, gaji kerja paruh waktu sudah keluar kok. | Budi: Syukurlah. Karena mendesak, saya ingin uangnya dikembalikan dalam minggu ini.",
        slots: [
          { target: "必要 です", opts: ["必要|ひつよう", "必要な|ひつような", "必要で|ひつようで", "必要です|ひつようです"] },
          { target: "返して", opts: ["返す|かえす", "返して|かえして", "返した|かえした", "返そう|かえそう"] },
          { target: "もらいたい です", opts: ["たいです|たいです", "もらいたいです|もらいたいです", "みたいです|みたいです", "つもりです|つもりです"] }
        ],
        u: "お金 を 返して もらいたい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "uangnya dikembalikan"
      }),
      buildN4Item({
        jp: "シタ: ブディさん、 新しい サービス の ルール が ちょっと 複雑 で わかりにくい です ね。 ブディ: はい、 間違えたら 大変 です から、 気をつけましょう。 シタ: ええ、 部長 に もう 一度 詳しい 説明 を して もらいたい です。",
        ro: "シタ: ブディさん、 あたらしい サービス の ルール が ちょっと ふくざつ で わかりにくい です ね。 ブディ: はい、 まちがえたら たいへん です から、 きをつけましょう。 シタ: ええ、 ぶちょう に もう いちど くわしい せつめい を して もらいたい です。",
        id: "Sita: Budi, aturan layanan baru agak rumit dan sulit dipahami ya. | Budi: Ya, karena kalau salah bisa gawat, mari kita berhati-hati. | Sita: Ya, saya ingin kepala departemen memberi penjelasan rinci sekali lagi.",
        slots: [
          { target: "複雑 で", opts: ["複雑|ふくざつ", "複雑な|ふくざつな", "複雑で|ふくざつで", "複雑だ|ふくざつだ"] },
          { target: "詳しい", opts: ["詳しい|くわしい", "詳しく|くわしく", "詳しくて|くわしくて", "詳しかった|くわしかった"] },
          { target: "もらいたい です", opts: ["たいです|たいです", "もらいたいです|もらいたいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "部長 に もう 一度 詳しい 説明 を して もらいたい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin kepala departemen memberi penjelasan rinci sekali lagi"
      }),
      buildN4Item({
        jp: "父: ブディ、 来月 から バイク で 通勤 する つもり です か。 ブディ: はい、 道 が 混む 時 は 便利 です から。 父: 朝 は 車 が 多くて 危ない らしい です よ。 毎日 気をつけて 運転 して ほしい です。",
        ro: "ちち: ブディ、 らいげつ から バイク で つうきん する つもり です か。 ブディ: はい、 みち が こむ とき は べんり です から。 ちち: あさ は くるま が おおくて あぶない らしい です よ。 まいにち きをつけて うんてん して ほしい です。",
        id: "Ayah: Budi, mulai bulan depan kamu bermaksud pulang-pergi kerja naik motor? | Budi: Ya, karena saat jalan macet itu praktis. | Ayah: Pagi hari kabarnya banyak mobil dan berbahaya lho. Saya ingin kamu menyetir dengan berhati-hati setiap hari.",
        slots: [
          { target: "便利 です", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利です|べんりです"] },
          { target: "危ない", opts: ["危ない|あぶない", "危なく|あぶなく", "危なくて|あぶなくて", "危なかった|あぶなかった"] },
          { target: "気をつけて", opts: ["気をつける|きをつける", "気をつけて|きをつけて", "気をつけた|きをつけた", "気をつけよう|きをつけよう"] }
        ],
        u: "毎日 気をつけて 運転 して ほしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Saya ingin kamu menyetir dengan berhati-hati setiap hari"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 この 難しい 漢字 の 意味 が わかりません。 ケンジ: まず 自分 で 調べて みて、 わからなかったら 先生 に 教えて もらいたい です ね。 アユ: はい、 そう して みます。",
        ro: "アユ: ケンジさん、 この むずかしい かんじ の いみ が わかりません。 ケンジ: まず じぶん で しらべて みて、 わからなかったら せんせい に おしえて もらいたい です ね。 アユ: はい、 そう して みます。",
        id: "Ayu: Kenji, saya tidak mengerti arti Kanji yang sulit ini. | Kenji: Pertama coba cari tahu sendiri, kalau tidak mengerti inginnya minta diajari Guru ya. | Ayu: Baik, saya coba lakukan begitu.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "調べて", opts: ["調べる|しらべる", "調べて|しらべて", "調べた|しらべた", "調べよう|しらべよう"] },
          { target: "教えて", opts: ["教える|おしえる", "教えて|おしえて", "教えた|おしえた", "教えよう|おしえよう"] }
        ],
        u: "先生 に 教えて もらいたい です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "inginnya minta diajari Guru ya"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ユミ: リナさん、 今度 の 発表 で 一緒 に 歌いましょう よ！ リナ: ええ、 でも 私 は 下手 です から、 ユミさん に 先 に 歌って ほしい です。 ユミ: わかりました、 じゃあ 私 が 先 に 歌って みます。",
        ro: "ユミ: リナさん、 こんど の はっぴょう で いっしょ に うたいましょう よ！ リナ: ええ、 でも わたし は へた です から、 ユミさん に さき に うたって ほしい です。 ユミ: わかりました、 じゃあ わたし が さき に うたって みます。",
        id: "Yumi: Rina, di presentasi nanti ayo bernyanyi bersama! | Rina: Ya, tapi karena saya kurang pandai, saya ingin Yumi bernyanyi duluan. | Yumi: Mengerti, kalau begitu saya coba bernyanyi duluan.",
        slots: [
          { target: "下手 です", opts: ["下手|へた", "下手な|へたな", "下手で|へたで", "下手です|へたです"] },
          { target: "歌って", opts: ["歌う|うたう", "歌って|うたって", "歌った|うたった", "歌おう|うたおう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "ユミさん に 先 に 歌って ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin Yumi bernyanyi duluan"
      }),
      buildN4Item({
        jp: "タロウ: 電車 が 遅れて いて、 駅 が とても 静か です ね。 ケンジ: いや、 これから 人 が 増える はず です。 早く 電車 が 来て ほしい です ね。 タロウ: 本当 に そう 思います。",
        ro: "タロウ: でんしゃ が おくれて いて、 えき が とても しずか です ね。 ケンジ: いや、 これから ひと が ふえる はず です。 はやく でんしゃ が きて ほしい です ね。 タロウ: ほんとう に そう おもいます。",
        id: "Taro: Keretanya sedang terlambat dan stasiun sangat sepi ya. | Kenji: Tidak, sebentar lagi orang-orang pasti bertambah. Inginnya kereta cepat datang ya. | Taro: Benar-benar saya berpikir begitu.",
        slots: [
          { target: "静か です", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かです|しずかです"] },
          { target: "来て", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "早く 電車 が 来て ほしい です ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Inginnya kereta cepat datang ya"
      }),
      buildN4Item({
        jp: "さくら: ケンジさん、 昨日 作った 日本 カレー の 味 は どう でした か。 ケンジ: とても 辛くて おいしかった です！ 今度 は みんな に も 食べて ほしい です。 さくら: 嬉しい です！ また 作ります ね。",
        ro: "さくら: ケンジさん、 きのう つくった にほん カレー の あじ は どう でした か。 ケンジ: とても からくて おいしかった です！ こんど は みんな に も たべて ほしい です。 さくら: うれしい です！ また つくります ね。",
        id: "Sakura: Kenji, bagaimana rasa kari Jepang yang kamu buat kemarin? | Kenji: Sangat pedas dan enak! Lain kali saya ingin semuanya juga memakannya. | Sakura: Senang sekali! Nanti kubuat lagi ya.",
        slots: [
          { target: "辛くて", opts: ["辛い|からい", "辛く|からく", "辛くて|からくて", "辛かった|からかった"] },
          { target: "食べて", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "ほしい です", opts: ["たいです|たいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "みんな に も 食べて ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya ingin semuanya juga memakannya"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 この 新しい アプリ の 使い方 が よく わかりません。 シタ: わかりました。 画面 が 簡単 です から、 まず 触って みてください。 わからなければ 説明 します。 ブディ: はい、 後 で 詳しく 教えて もらいたい です。",
        ro: "ブディ: シタさん、 この あたらしい アプリ の つかいかた が よく わかりません。 シタ: わかりました。 がめん が かんたん です から、 まず さわって みてください。 わからなければ せつめい します。 ブディ: はい、 あと で くわしく おしえて もらいたい です。",
        id: "Budi: Sita, saya kurang paham cara memakai aplikasi baru ini. | Sita: Mengerti. Karena layarnya mudah, silakan coba sentuh dulu. Kalau tidak paham akan kujelaskan. | Budi: Ya, nanti saya ingin diajari dengan rinci.",
        slots: [
          { target: "簡単 です", opts: ["簡単|かんたん", "簡単な|かんたんな", "簡単で|かんたんで", "簡単です|かんたんです"] },
          { target: "触って", opts: ["触る|さわる", "触って|さわって", "触った|さわった", "触ろう|さわろう"] },
          { target: "もらいたい です", opts: ["たいです|たいです", "もらいたいです|もらいたいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "後 で 詳しく 教えて もらいたい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "nanti saya ingin diajari dengan rinci"
      }),
      buildN4Item({
        jp: "アユ: リナさん、 将来 は どこ で 働きたい です か。 リナ: 私 は 便利 な 東京 で 働きたい です。 両親 に も 健康 に 気をつけて 長く 元気 で いて ほしい です。",
        ro: "アユ: リナさん、 しょうらい は どこ で はたらきたい です か。 リナ: わたし は べんり な とうきょう で はたらきたい です。 りょうしん に も けんこう に きをつけて ながく げんき で いて ほしい です。",
        id: "Ayu: Rina, di masa depan kamu ingin bekerja di mana? | Rina: Saya ingin bekerja di Tokyo yang praktis. Saya juga ingin kedua orang tua menjaga kesehatan dan sehat selalu untuk waktu yang lama.",
        slots: [
          { target: "便利 な", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利だ|べんりだ"] },
          { target: "働きたい", opts: ["働きたい|はたらきたい", "働いて|はたらいて", "働こう|はたらこう", "働きます|はたらきます"] },
          { target: "いて", opts: ["いる|いる", "いて|いて", "いた|いた", "いよう|いよう"] }
        ],
        u: "長く 元気 で いて ほしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sehat selalu untuk waktu yang lama"
      })
    ],

    tips: [
      {
        title: "1. Pola KK(Bentuk Te) + ほしいです (N4-005)",
        content: "Digunakan oleh pembicara untuk menyatakan keinginan agar orang lain melakukan sesuatu atau agar suatu keadaan terjadi:\n\n1) Orang lain melakukan KK: KB(orang) に KK(Te) ほしいです\n   • 彼に来てほしいです (Saya ingin dia datang).\n   • お金を返してほしいです (Partikel 'KB に' sering dihilangkan).\n2) Keadaan menjadi KK: KB が KK(Te) ほしいです\n   • 雨が降ってほしいです (Saya ingin hujan turun).\n   • 世界が平和になってほしいです (Saya ingin dunia menjadi damai).\n\n*Catatan: Umumnya dipakai oleh pembicara (saya) saja karena menyatakan perasaan pembicara."
      },
      {
        title: "2. Bedanya KK(Masu) たいです vs KK(Te) ほしいです",
        content: "Jangan sampai tertukar antara keinginan diri sendiri dengan keinginan kepada orang lain:\n\n• KK(Bentuk Masu) + たいです → pembicara ingin MELAKUKAN sendiri.\n  Contoh: バッソを食べたいです (Saya ingin makan bakso).\n• KK(Bentuk Te) + ほしいです → pembicara ingin ORANG LAIN melakukan / keadaan terjadi.\n  Contoh: バッソを食べてほしいです (Saya ingin kamu/orang lain makan bakso)."
      },
      {
        title: "3. Pola Tambahan: KK(Bentuk Te) + もらいたいです",
        content: "Untuk menyatakan 'ingin orang lain melakukan sesuatu (untuk kita)', kita juga bisa memakai:\n\n• KB(orang) に KK(Te) もらいたいです\n• Contoh:\n  - 彼に来てもらいたいです (Saya ingin dia datang).\n  - ケンさんにこの仕事を手伝ってもらいたいです (Saya ingin Ken membantu pekerjaan ini).\n  - お金を返してもらいたいです (Saya ingin uang saya dikembalikan)."
      }
    ]
  },

  day5: {
    hafalan: [
      { k: "ほうがいいです", r: "ほうがいいです", a: "lebih baik (memberi saran melakukan / tidak melakukan)" },
      { k: "たらいいですか", r: "たらいいですか", a: "sebaiknya harus ...? (meminta saran)" },
      { k: "たらいいですよ", r: "たらいいですよ", a: "sebaiknya ... saja (memberi saran)" },
      { k: "薬", r: "くすり", a: "obat" },
      { k: "お酒", r: "おさけ", a: "minuman keras / sake" },
      { k: "ローマ字", r: "ローマじ", a: "huruf Romaji / alfabet" },
      { k: "つきあいます", r: "つきあいます", a: "bergaul / menemani / berpacaran" },
      { k: "ゴミ", r: "ゴミ", a: "sampah" },
      { k: "ゴミ箱", r: "ゴミばこ", a: "tempat sampah" },
      { k: "捨てます", r: "すてます", a: "membuang" },
      { k: "電車を降ります", r: "でんしゃをおります", a: "turun dari kereta" },
      { k: "留学制度", r: "りゅうがくせいど", a: "sistem belajar di luar negeri / beasiswa" },
      { k: "利用します", r: "りようします", a: "memanfaatkan / menggunakan" },
      { k: "デポック", r: "デポック", a: "Depok" },
      { k: "どちら", r: "どちら", a: "yang mana (kata tanya)" },
      { k: "どうしたら", r: "どうしたら", a: "sebaiknya bagaimana" },
      { k: "アドバイス", r: "アドバイス", a: "nasihat / saran" },
      { k: "方法", r: "ほうほう", a: "cara / metode" },
      { k: "選びます", r: "えらびます", a: "memilih" },
      { k: "決めます", r: "きめます", a: "memutuskan" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 さっき から 頭 が 痛くて つらい です。 ケンジ: 大丈夫 です か。 無理 を しないで、 早く 薬 を 飲んだ ほうがいい です よ。 ブディ: はい、 今 すぐ 飲んで みよう と 思います。",
        ro: "ブディ: ケンジさん、 さっき から あたま が いたくて つらい です。 ケンジ: だいじょうぶ です か。 むり を しないで、 はやく くすり を のんだ ほうがいい です よ。 ブディ: はい、 いま すぐ のんで みよう と おもいます。",
        id: "Budi: Kenji, sejak tadi kepalaku sakit dan terasa berat. | Kenji: Apakah baik-baik saja? Jangan memaksakan diri, sebaiknya segera minum obat lho. | Budi: Ya, saya berniat langsung mencoba meminumnya sekarang.",
        slots: [
          { target: "痛くて", opts: ["痛い|いたい", "痛く|いたく", "痛くて|いたくて", "痛かった|いたかった"] },
          { target: "飲んだ", opts: ["飲む|のむ", "飲んで|のんで", "飲んだ|のんだ", "飲まない|のまない"] },
          { target: "みよう と", opts: ["みると|みると", "みようと|みようと", "みてと|みてと", "みたと|みたと"] }
        ],
        u: "早く 薬 を 飲んだ ほうがいい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya segera minum obat lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 顔色 が 悪くて 寒そう です ね。 熱 が ある の かもしれません。 ユミ: ええ、 少し 休み たい です。 さくら: 今日 は 授業 を 休んで、 すぐ 家 に 帰った ほうがいい です よ。",
        ro: "さくら: ユミさん、 かおいろ が わるくて さむそう です ね。 ねつ が ある の かもしれません。 ユミ: ええ、 すこし やすみ たい です。 さくら: きょう は じゅぎょう を やすんで、 すぐ いえ に かえった ほうがいい です よ。",
        id: "Sakura: Yumi, wajahmu pucat dan terlihat kedinginan ya. Mungkin kamu demam. | Yumi: Ya, saya ingin istirahat sebentar. | Sakura: Hari ini sebaiknya kamu libur kuliah dan langsung pulang ke rumah lho.",
        slots: [
          { target: "悪くて", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪かった|わるかった"] },
          { target: "帰った", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰らない|かえらない"] },
          { target: "ほうがいい です", opts: ["ほうがいいです|ほうがいいです", "たらいいですか|たらいいですか", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "すぐ 家 に 帰った ほうがいい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "langsung pulang ke rumah lho"
      }),
      buildN4Item({
        jp: "リナ: タロウさん、 日本 の 会社 に 送る 書類 が できました よ。 タロウ: きれい な 字 です ね。 でも、 名前 の 所 は 漢字 で 書いた ほうがいい です。 リナ: わかりました。 ローマ字 で 書かない ほうがいい です ね。",
        ro: "リナ: タロウさん、 にほん の かいしゃ に おくる しょるい が できました よ。 タロウ: きれい な じ です ね。 でも、 なまえ の ところ は かんじ で かいた ほうがいい です。 リナ: わかりました。 ローマじ で かかない ほうがいい です ね。",
        id: "Rina: Taro, dokumen yang akan dikirim ke perusahaan Jepang sudah selesai lho. | Taro: Tulisan yang rapi ya. Tetapi, bagian nama sebaiknya ditulis dengan Kanji. | Rina: Mengerti. Lebih baik tidak menulisnya dengan huruf Romaji ya.",
        slots: [
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "書いた", opts: ["書く|かく", "書いて|かいて", "書いた|かいた", "書かない|かかない"] },
          { target: "書かない", opts: ["書く|かく", "書いて|かいて", "書いた|かいた", "書かない|かかない"] }
        ],
        u: "ローマ字 で 書かない ほうがいい です ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Lebih baik tidak menulisnya dengan huruf Romaji ya"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 金曜日 の 夜 に みんな と 飲み に 行きません か。 タロウ: うーん、 最近 胃 の 調子 が 悪くて、 病院 に 行った ばかり です。 ブディ: それ なら、 今週 は お酒 を 飲まない ほうがいい です ね。",
        ro: "ブディ: タロウさん、 きんようび の よる に みんな と のみ に いきません か。 タロウ: うーん、 さいきん い の ちょうし が わるくて、 びょういん に いった ばかり です。 ブディ: それ なら、 こんしゅう は おさけ を のまない ほうがいい です ね。",
        id: "Budi: Taro, Jumat malam mau pergi minum bersama teman-teman? | Taro: Hmm, akhir-akhir ini kondisi lambungku kurang baik dan baru saja ke rumah sakit. | Budi: Kalau begitu, minggu ini lebih baik tidak minum minuman keras ya.",
        slots: [
          { target: "悪くて", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪かった|わるかった"] },
          { target: "行った", opts: ["行く|いく", "行って|いって", "行った|いった", "行かない|いかない"] },
          { target: "飲まない", opts: ["飲む|のむ", "飲んで|のんで", "飲んだ|のんだ", "飲まない|のまない"] }
        ],
        u: "今週 は お酒 を 飲まない ほうがいい です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "minggu ini lebih baik tidak minum minuman keras ya"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 昨日 駅 で 会った 変 な 人 から、 また メッセージ が 来ました。 シタ: えっ、 危ない 人 かもしれません よ。 あまり 彼 と つきあわない ほうがいい です。 アユ: そうです ね、 連絡 しない つもり です。",
        ro: "アユ: シタさん、 きのう えき で あった へん な ひと から、 また メッセージ が きました。 シタ: えっ、 あぶない ひと かもしれません よ。 あまり かれ と つきあわない ほうがいい です。 アユ: そうです ね、 れんらく しない つもり です。",
        id: "Ayu: Sita, dari orang aneh yang kutemui di stasiun kemarin, datang pesan lagi. | Sita: Eh, mungkin itu orang berbahaya lho. Lebih baik kamu tidak terlalu bergaul dengannya. | Ayu: Benar juga ya, saya bermaksud untuk tidak menghubunginya.",
        slots: [
          { target: "変 な", opts: ["変|へん", "変な|へんな", "変で|へんで", "変だ|へんだ"] },
          { target: "危ない", opts: ["危ない|あぶない", "危なく|あぶなく", "危なくて|あぶなくて", "危なかった|あぶなかった"] },
          { target: "つきあわない", opts: ["つきあう|つきあう", "つきあわない|つきあわない", "つきあった|つきあった", "つきあおう|つきあおう"] }
        ],
        u: "あまり 彼 と つきあわない ほうがいい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Lebih baik kamu tidak terlalu bergaul dengannya"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 明後日 の 試験 に 合格 する ため に、 いい 方法 は ありません か。 ブディ: 毎日 少し ずつ 練習 する 方法 が いちばん です。 ケンジ: ありがとう。 いい アドバイス を もらいました から、 復習 した ほうがいい です ね。",
        ro: "ケンジ: ブディさん、 あさって の しけん に ごうかく する ため に、 いい ほうほう は ありません か。 ブディ: まいにち すこし ずつ れんしゅう する ほうほう が いちばん です。 ケンジ: ありがとう。 いい アドバイス を もらいました から、 ふくしゅう した ほうがいい です ね。",
        id: "Kenji: Budi, demi lulus ujian lusa, apakah ada cara yang bagus? | Budi: Cara berlatih sedikit demi sedikit setiap hari adalah yang terbaik. | Kenji: Terima kasih. Karena sudah mendapat saran yang bagus, sebaiknya saya mengulang pelajaran ya.",
        slots: [
          { target: "いい", opts: ["いい|いい", "よく|よく", "よくて|よくて", "よかった|よかった"] },
          { target: "もらいました", opts: ["もらう|もらう", "もらって|もらって", "もらいました|もらいました", "もらおう|もらおう"] },
          { target: "した", opts: ["する|する", "して|して", "した|した", "しない|しない"] }
        ],
        u: "いい アドバイス を もらいました から、 復習 した ほうがいい です ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Karena sudah mendapat saran yang bagus, sebaiknya saya mengulang pelajaran ya"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 この 新しい 部屋 は 広い です が、 少し 暗い です ね。 どちら を 選びます か。 ケンジ: よく 考えて から 決めます。 高い 買い物 です から、 急いで 決めない ほうがいい です よ。",
        ro: "タロウ: ケンジさん、 この あたらしい へや は ひろい です が、 すこし くらい です ね。 どちら を えらびます か。 ケンジ: よく かんがえて から きめます。 たかい かいもの です から、 いそいで きめない ほうがいい です よ。",
        id: "Taro: Kenji, kamar baru ini luas tetapi agak gelap ya. Kamu memilih yang mana? | Kenji: Saya memutuskan setelah memikirkannya baik-baik. Karena ini belanja yang mahal, lebih baik tidak memutuskan dengan terburu-buru lho.",
        slots: [
          { target: "広い", opts: ["広い|ひろい", "広く|ひろく", "広くて|ひろくて", "広かった|ひろかった"] },
          { target: "暗い", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗かった|くらかった"] },
          { target: "決めない", opts: ["決める|きめる", "決めて|きめて", "決めた|きめた", "決めない|きめない"] }
        ],
        u: "急いで 決めない ほうがいい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lebih baik tidak memutuskan dengan terburu-buru lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 部長 に 仕事 の アドバイス を 言いたい です が、 「したほうがいい」 を 使って も いい です か。 ケンジ: うーん、 目上 の 人 に 直接 使う の は 失礼 らしい です よ。 ブディ: そうです か！ じゃあ、 丁寧 な 言い方 を 選んだ ほうがいい です ね。",
        ro: "ブディ: ケンジさん、 ぶちょう に しごと の アドバイス を いいたい です が、 「したほうがいい」 を つかって も いい です か。 ケンジ: うーん、 めうえ の ひと に ちょくせつ つかう の は しつれい らしい です よ。 ブディ: そうです か！ じゃあ、 ていねい な いいかた を えらんだ ほうがいい です ね。",
        id: "Budi: Kenji, saya ingin memberi saran pekerjaan kepada kepala departemen, apakah boleh memakai 'shita hou ga ii'? | Kenji: Hmm, kabarnya memakai secara langsung ke orang yang lebih tinggi jabatannya itu tidak sopan lho. | Budi: Begitu ya! Kalau begitu, sebaiknya memilih cara bicara yang sopan ya.",
        slots: [
          { target: "失礼", opts: ["失礼|しつれい", "失礼な|しつれいな", "失礼で|しつれいで", "失礼だ|しつれいだ"] },
          { target: "丁寧 な", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧で|ていねいで", "丁寧だ|ていねいだ"] },
          { target: "選んだ", opts: ["選ぶ|えらぶ", "選んで|えらんで", "選んだ|えらんだ", "選ばない|えらばない"] }
        ],
        u: "丁寧 な 言い方 を 選んだ ほうがいい です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya memilih cara bicara yang sopan ya"
      }),
      buildN4Item({
        jp: "母: ブディ、 机 の 上 に 飲み物 の ゴミ が そのまま 置いて あります よ。 ブディ: あっ、 ごめんなさい。 すぐ 片付けます。 母: 虫 が 来ます から、 食べ終わった ゴミ は すぐ ゴミ箱 に 捨てた ほうがいい です よ。",
        ro: "はは: ブディ、 つくえ の うえ に のみもの の ゴミ が そのまま おいて あります よ。 ブディ: あっ、 ごめんなさい。 すぐ かたづけます。 はは: むし が きます から、 たべおわった ゴミ は すぐ ゴミばこ に すてた ほうがいい です よ。",
        id: "Ibu: Budi, di atas meja ada sampah minuman yang dibiarkan begitu saja lho. | Budi: Oh, maaf. Segera kubereskan. | Ibu: Karena serangga akan datang, sampah yang sudah selesai dimakan sebaiknya langsung dibuang ke tempat sampah lho.",
        slots: [
          { target: "置いて", opts: ["置く|おく", "置いて|おいて", "置いた|おいた", "置かない|おかない"] },
          { target: "捨てた", opts: ["捨てる|すてる", "捨てて|すてて", "捨てた|すてた", "捨てない|すてない"] },
          { target: "ほうがいい です", opts: ["ほうがいいです|ほうがいいです", "たらいいですか|たらいいですか", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "すぐ ゴミ箱 に 捨てた ほうがいい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya langsung dibuang ke tempat sampah lho"
      }),
      buildN4Item({
        jp: "シタ: アユさん、 もう 夜 の 十時 です が、 今 から コーヒー を 飲みます か。 アユ: ええ、 眠い です から、 一杯 だけ 飲もう と 思います。 シタ: 夜 眠れなく なる かもしれません から、 今 は 飲まない ほうがいい です よ。",
        ro: "シタ: アユさん、 もう よる の じゅうじ です が、 いま から コーヒー を のみます か。 アユ: ええ、 ねむい です から、 いっぱい だけ のもう と おもいます。 シタ: よる ねむれなく なる かもしれません から、 いま は のまない ほうがいい です よ。",
        id: "Sita: Ayu, sekarang sudah jam sepuluh malam, apakah kamu mau minum kopi sekarang? | Ayu: Ya, karena mengantuk, saya berniat minum satu cangkir saja. | Sita: Karena mungkin nanti malam jadi tidak bisa tidur, sebaiknya sekarang tidak minum lho.",
        slots: [
          { target: "眠い", opts: ["眠い|ねむい", "眠く|ねむく", "眠くて|ねむくて", "眠かった|ねむかった"] },
          { target: "飲もう と", opts: ["飲むと|のむと", "飲もうと|のもうと", "飲んでと|のんでと", "飲んだと|のんだと"] },
          { target: "飲まない", opts: ["飲む|のむ", "飲んで|のんで", "飲んだ|のんだ", "飲まない|のまない"] }
        ],
        u: "今 は 飲まない ほうがいい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya sekarang tidak minum lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 ここ の 部屋 は ゴミ箱 が いくつ か あります ね。 どこ に ゴミ を 捨てたら いい です か。 ケンジ: 分別 が 必要 です から、 燃える ゴミ は 緑 の ゴミ箱 に 捨てて ください。",
        ro: "ブディ: ケンジさん、 ここ の へや は ゴミばこ が いくつ か あります ね。 どこ に ゴミ を すてたら いい です か。 ケンジ: ぶんべつ が ひつよう です から、 もえる ゴミ は みどり の ゴミばこ に すてて ください。",
        id: "Budi: Kenji, ruangan di sini ada beberapa tempat sampah ya. Sebaiknya saya membuang sampah di mana? | Kenji: Karena perlu pemilahan, tolong buang sampah yang bisa dibakar di tempat sampah hijau.",
        slots: [
          { target: "捨てたら", opts: ["捨てる|すてる", "捨てて|すてて", "捨てた|すてた", "捨てたら|すてたら"] },
          { target: "いい です か", opts: ["いいですか|いいですか", "いいですよ|いいですよ", "ほうがいいです|ほうがいいです", "ほしいです|ほしいです"] },
          { target: "捨てて", opts: ["捨てる|すてる", "捨てて|すてて", "捨てた|すてた", "捨てたら|すてたら"] }
        ],
        u: "どこ に ゴミ を 捨てたら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebaiknya saya membuang sampah di mana?"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 来週 インドネシア 大学 へ 行く 予定 です。 どこ で 電車 を 降りたら いい です か。 ケンジ: そう です ね、 デポック 駅 で 降りて ください。 駅 から 近い です よ。",
        ro: "アユ: ケンジさん、 らいしゅう インドネシア だいがく へ いく よてい です。 どこ で でんしゃ を おりたら いい です か。 ケンジ: そう です ね、 デポック えき で おりて ください。 えき から ちかい です よ。",
        id: "Ayu: Kenji, minggu depan saya dijadwalkan pergi ke Universitas Indonesia. Sebaiknya saya turun dari kereta di mana? | Kenji: Sebentar ya, tolong turun di stasiun Depok. Dekat dari stasiun lho.",
        slots: [
          { target: "降りたら", opts: ["降りる|おりる", "降りて|おりて", "降りた|おりた", "降りたら|おりたら"] },
          { target: "降りて", opts: ["降りる|おりる", "降りて|おりて", "降りた|おりた", "降りたら|おりたら"] },
          { target: "近い", opts: ["近い|ちかい", "近く|ちかく", "近くて|ちかくて", "近かった|ちかかった"] }
        ],
        u: "どこ で 電車 を 降りたら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebaiknya saya turun dari kereta di mana?"
      }),
      buildN4Item({
        jp: "ブディ: 課長、 今 の 資料 の 整理 は 全部 終わりました。 次 は 何 を したら いい です か。 課長: 仕事 が 早い です ね！ じゃあ、 デウィさん を 手伝って ください。 彼女 は まだ 忙しそう です。",
        ro: "ブディ: かちょう、 いま の しりょう の せいり は ぜんぶ おわりました。 つぎ は なに を したら いい です か。 かちょう: しごと が はやい です ね！ じゃあ、 デウィさん を てつだって ください。 かのじょ は まだ いそがしそう です。",
        id: "Budi: Kepala Bagian, perapian dokumen yang tadi sudah selesai semua. Berikutnya sebaiknya saya melakukan apa? | Kepala Bagian: Kerjamu cepat ya! Kalau begitu, tolong bantu Dewi. Dia masih terlihat sibuk.",
        slots: [
          { target: "したら", opts: ["する|する", "して|して", "した|した", "したら|したら"] },
          { target: "早い", opts: ["早い|はやい", "早く|はやく", "早くて|はやくて", "早かった|はやかった"] },
          { target: "手伝って", opts: ["手伝う|てつだう", "手伝って|てつだって", "手伝った|てつだった", "手伝ったら|てつだったら"] }
        ],
        u: "何 を したら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya saya melakukan apa?"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 今度 新しい お客さん の 会社 へ 挨拶 に 行く 予定 です。 誰 と 行ったら いい です か。 ケンジ: そう です ね、 経験 が 多い ケンさん と 行ったら いい です よ。",
        ro: "たろう: ケンジさん、 こんど あたらしい おきゃくさん の かいしゃ へ あいさつ に いく よてい です。 だれ と いったら いい です か。 ケンジ: そう です ね、 けいけん が おおい ケンさん と いったら いい です よ。",
        id: "Taro: Kenji, nanti saya dijadwalkan pergi memberi salam ke perusahaan klien baru. Sebaiknya saya pergi dengan siapa? | Kenji: Sebentar ya, saya sarankan kamu pergi dengan Ken yang berpengalaman banyak.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "行ったら", opts: ["行く|いく", "行って|いって", "行った|いった", "行ったら|いったら"] },
          { target: "いい です よ", opts: ["いいですよ|いいですよ", "いいですか|いいですか", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "誰 と 行ったら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebaiknya saya pergi dengan siapa?"
      }),
      buildN4Item({
        jp: "リナ: 先生、 明日 の 午後 に 書類 を 出したい です。 いつ そちら に 行ったら いい です か。 先生: 午前 中 は 会議 が あります から、 十二時 に 来たら いい です よ。",
        ro: "リナ: せんせい、 あした の ごご に しょるい を だしたい です。 いつ そちら に いったら いい です か。 せんせい: ごぜん ちゅう は かいぎ が あります から、 じゅうにじ に きたら いい です よ。",
        id: "Rina: Guru, besok siang saya ingin menyerahkan dokumen. Sebaiknya kapan saya pergi ke situ? | Guru: Karena pagi hari ada rapat, saya menyarankan kamu datang jam dua belas saja.",
        slots: [
          { target: "行ったら", opts: ["行く|いく", "行って|いって", "行った|いった", "行ったら|いったら"] },
          { target: "来たら", opts: ["来る|くる", "来て|きて", "来た|きた", "来たら|きたら"] },
          { target: "いい です よ", opts: ["いいですよ|いいですよ", "いいですか|いいですか", "ほしいです|ほしいです", "みます|みます"] }
        ],
        u: "十二時 に 来たら いい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya menyarankan kamu datang jam dua belas saja"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 来週 デポック の 新しい 美術館 へ 行きます ね。 何 で そこ に 行ったら いい です か。 ケンジ: 車 は 道 が 混んで いて 大変 です から、 電車 で 行ったら いい です よ。",
        ro: "ブディ: ケンジさん、 らいしゅう デポック の あたらしい びじゅつかん へ いきます ね。 なに で そこ に いったら いい です か。 ケンジ: くるま は みち が こんで いて たいへん です から、 でんしゃ で いったら いい です よ。",
        id: "Budi: Kenji, minggu depan kita pergi ke museum seni baru di Depok ya. Sebaiknya pergi ke sana dengan apa? | Kenji: Karena naik mobil jalannya macet dan merepotkan, saya menyarankan pergi dengan kereta saja.",
        slots: [
          { target: "行ったら", opts: ["行く|いく", "行って|いって", "行った|いった", "行ったら|いったら"] },
          { target: "大変 です", opts: ["大変|たいへん", "大変な|たいへんな", "大変で|たいへんで", "大変です|たいへんです"] },
          { target: "いい です よ", opts: ["いいですよ|いいですよ", "いいですか|いいですか", "ほうがいいです|ほうがいいです", "つもりです|つもりです"] }
        ],
        u: "電車 で 行ったら いい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya menyarankan pergi dengan kereta saja"
      }),
      buildN4Item({
        jp: "シタ: 先生、 私 は 卒業 したら ぜひ 日本 に 行きたい です。 どうしたら いい です か。 先生: 大学 に いい 留学制度 が あります よ。 まず 留学制度 を 利用 したら いい です よ。",
        ro: "シタ: せんせい、 わたし は そつぎょう したら ぜひ にほん に いきたい です。 どうしたら いい です か。 せんせい: だいがく に いい りゅうがくせいど が あります よ。 まず りゅうがくせいど を りよう したら いい です よ。",
        id: "Sita: Guru, setelah lulus nanti saya sangat ingin pergi ke Jepang. Sebaiknya harus bagaimana? | Guru: Di universitas ada sistem beasiswa yang bagus lho. Pertama coba manfaatkan sistem beasiswa itu saja.",
        slots: [
          { target: "行きたい", opts: ["行く|いく", "行って|いって", "行きたい|いきたい", "行こう|いこう"] },
          { target: "どうしたら", opts: ["どうしたら|どうしたら", "どうして|どうして", "どうした|どうした", "どうする|どうする"] },
          { target: "利用 したら", opts: ["利用する|りようする", "利用して|りようして", "利用した|りようした", "利用したら|りようしたら"] }
        ],
        u: "まず 留学制度 を 利用 したら いい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Pertama coba manfaatkan sistem beasiswa itu saja"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 この 赤い カバン と 青い カバン、 どちら を 選んだら いい です か。 さくら: 毎日 学校 で 使う なら、 丈夫 で 軽い 青い ほう を 選んだ ほうがいい です よ。",
        ro: "ユミ: さくらさん、 この あかい カバン と あおい カバン、 どちら を えらんだら いい です か。 さくら: まいにち がっこう で つかう なら、 じょうぶ で かるい あおい ほう を えらんだ ほうがいい です よ。",
        id: "Yumi: Sakura, tas merah ini dan tas biru ini, sebaiknya saya memilih yang mana? | Sakura: Kalau dipakai di sekolah setiap hari, lebih baik memilih yang biru yang kuat dan ringan lho.",
        slots: [
          { target: "選んだら", opts: ["選ぶ|えらぶ", "選んで|えらんで", "選んだ|えらんだ", "選んだら|えらんだら"] },
          { target: "丈夫 で", opts: ["丈夫|じょうぶ", "丈夫な|じょうぶな", "丈夫で|じょうぶで", "丈夫だ|じょうぶだ"] },
          { target: "軽い", opts: ["軽い|かるい", "軽く|かるく", "軽くて|かるくて", "軽かった|かるかった"] }
        ],
        u: "どちら を 選んだら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya saya memilih yang mana?"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 来月 引っ越す つもり です が、 一人 で 決められません。 どうしたら いい です か。 タロウ: まず 不動産屋 に 相談 して、 いろいろ な アドバイス を 聞いて から 決めたら いい です よ。",
        ro: "ブディ: タロウさん、 らいげつ ひっこす つもり です が、 ひとり で きめられません。 どうしたら いい です か。 タロウ: まず ふどうさんや に そうだん して、 いろいろ な アドバイス を きいて から きめたら いい です よ。",
        id: "Budi: Taro, bulan depan saya bermaksud pindah rumah, tetapi tidak bisa memutuskan sendirian. Sebaiknya harus bagaimana? | Taro: Pertama konsultasikan ke agen properti, lalu setelah mendengar berbagai saran barulah diputuskan saja.",
        slots: [
          { target: "どうしたら", opts: ["どうしたら|どうしたら", "どうする|どうする", "どうして|どうして", "どうした|どうした"] },
          { target: "いろいろ な", opts: ["いろいろ|いろいろ", "いろいろな|いろいろな", "いろいろで|いろいろで", "いろいろだ|いろいろだ"] },
          { target: "決めたら", opts: ["決める|きめる", "決めて|きめて", "決めた|きめた", "決めたら|きめたら"] }
        ],
        u: "いろいろ な アドバイス を 聞いて から 決めたら いい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setelah mendengar berbagai saran barulah diputuskan saja"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 日本語 が もっと 上手 に なる ため に、 何 を したら いい です か。 ケンジ: 毎日 短い 日記 を 書いて みたら いい です よ。 そして、 難しい 言葉 も 使って ほしい です。",
        ro: "アユ: ケンジさん、 にほんご が もっと じょうず に なる ため に、 なに を したら いい です か。 ケンジ: まいにち みじかい にっき を かいて みたら いい です よ。 そして、 むずかしい ことば も つかって ほしい です。",
        id: "Ayu: Kenji, supaya bahasa Jepang saya menjadi lebih mahir, sebaiknya saya melakukan apa? | Kenji: Saya sarankan kamu mencoba menulis buku harian singkat setiap hari. Lalu, saya juga ingin kamu memakai kosakata yang sulit.",
        slots: [
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "みたら", opts: ["みる|みる", "みて|みて", "みた|みた", "みたら|みたら"] },
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] }
        ],
        u: "毎日 短い 日記 を 書いて みたら いい です よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Saya sarankan kamu mencoba menulis buku harian singkat setiap hari"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "さくら: ケンジさん、 最近 目 が とても 疲れて います ね。 ケンジ: はい、 毎日 夜 遅く まで スマホ を 見て います から。 さくら: 目 に 悪い です から、 寝る 前 は スマホ を 見ない ほうがいい です よ。",
        ro: "さくら: ケンジさん、 さいきん め が とても つかれて います ね。 ケンジ: はい、 まいにち よる おそく まで スマホ を みて います から。 さくら: め に わるい です から、 ねる まえ は スマホ を みない ほうがいい です よ。",
        id: "Sakura: Kenji, akhir-akhir ini matamu terlihat sangat lelah ya. | Kenji: Ya, karena setiap hari saya melihat ponsel sampai larut malam. | Sakura: Karena buruk bagi mata, sebelum tidur lebih baik tidak melihat ponsel lho.",
        slots: [
          { target: "悪い", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪かった|わるかった"] },
          { target: "見ない", opts: ["見る|みる", "見て|みて", "見た|みた", "見ない|みない"] },
          { target: "ほうがいい です", opts: ["ほうがいいです|ほうがいいです", "たらいいですか|たらいいですか", "ほしいです|ほしいです", "みます|みます"] }
        ],
        u: "寝る 前 は スマホ を 見ない ほうがいい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebelum tidur lebih baik tidak melihat ponsel lho"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 デポック の 駅 に 近い 静か な カフェ を 探して います。 どの 出口 で 電車 を 降りたら いい です か。 リナ: 東口 で 降りたら いい です よ。 とても 便利 な 店 が あります。",
        ro: "ブディ: リナさん、 デポック の えき に ちかい しずか な カフェ を さがして います。 どの でぐち で でんしゃ を おりたら いい です か。 リナ: ひがしぐち で おりたら いい です よ。 とても べんり な みせ が あります。",
        id: "Budi: Rina, saya sedang mencari kafe tenang yang dekat dengan stasiun Depok. Sebaiknya saya turun kereta di pintu keluar yang mana? | Rina: Saya sarankan turun di pintu timur saja. Ada toko yang sangat praktis.",
        slots: [
          { target: "静か な", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かだ|しずかだ"] },
          { target: "降りたら", opts: ["降りる|おりる", "降りて|おりて", "降りた|おりた", "降りたら|おりたら"] },
          { target: "便利 な", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利だ|べんりだ"] }
        ],
        u: "どの 出口 で 電車 を 降りたら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebaiknya saya turun kereta di pintu keluar yang mana?"
      }),
      buildN4Item({
        jp: "タロウ: ユミさん、 日本 の 会社 で 働く ため に、 どんな 準備 を したら いい です か。 ユミ: 漢字 の 練習 を 続けながら、 留学制度 や インターン を 利用 したら いい です よ。",
        ro: "タロウ: ユミさん、 にほん の かいしゃ で はたらく ため に、 どんな じゅんび を したら いい です か。 ユミ: かんじ の れんしゅう を つづけながら、 りゅうがくせいど や インターン を りよう したら いい です よ。",
        id: "Taro: Yumi, demi bekerja di perusahaan Jepang, sebaiknya saya melakukan persiapan seperti apa? | Yumi: Sambil melanjutkan latihan Kanji, coba manfaatkan sistem beasiswa atau magang saja.",
        slots: [
          { target: "したら", opts: ["する|する", "して|して", "した|した", "したら|したら"] },
          { target: "いい です か", opts: ["いいですか|いいですか", "いいですよ|いいですよ", "ほうがいいです|ほうがいいです", "ほしいです|ほしいです"] },
          { target: "利用 したら", opts: ["利用する|りようする", "利用して|りようして", "利用した|りようした", "利用したら|りようしたら"] }
        ],
        u: "どんな 準備 を したら いい です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya saya melakukan persiapan seperti apa?"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 外 は 風 が 強くて とても 寒そう です。 どちら の 上着 を 着たら いい です か。 シタ: 厚い コート を 着て、 暖かい マフラー も 持って 行った ほうがいい です よ。",
        ro: "アユ: シタさん、 そと は かぜ が つよくて とても さむそう です。 どちら の うわぎ を きたら いい です か。 シタ: あつい コート を きて、 あたたかい マフラー も もって いった ほうがいい です よ。",
        id: "Ayu: Sita, di luar anginnya kencang dan terlihat sangat dingin. Sebaiknya saya memakai jaket yang mana? | Sita: Sebaiknya kamu memakai mantel tebal, dan juga membawa syal hangat lho.",
        slots: [
          { target: "強くて", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "着たら", opts: ["着る|きる", "着て|きて", "着た|きた", "着たら|きたら"] },
          { target: "行った", opts: ["行く|いく", "行って|いって", "行った|いった", "行かない|いかない"] }
        ],
        u: "どちら の 上着 を 着たら いい です か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebaiknya saya memakai jaket yang mana?"
      }),
      buildN4Item({
        jp: "デウィ: ケンジさん、 カレー が 上手 に 作れません。 どうしたら いい です か。 ケンジ: 最初 は 簡単 な 方法 で 作って みた ほうがいい です よ。 わからなかったら 私 に 聞いて ください。",
        ro: "デウィ: ケンジさん、 カレー が じょうず に つくれません。 どうしたら いい です か。 ケンジ: さいしょ は かんたん な ほうほう で つくって みた ほうがいい です よ。 わからなかったら わたし に きいて ください。",
        id: "Dewi: Kenji, saya tidak bisa membuat kari dengan mahir. Sebaiknya harus bagaimana? | Kenji: Awalnya lebih baik mencoba membuat dengan cara yang mudah lho. Kalau tidak mengerti tolong tanya ke saya.",
        slots: [
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "どうしたら", opts: ["どうしたら|どうしたら", "どうする|どうする", "どうして|どうして", "どうした|どうした"] },
          { target: "簡単 な", opts: ["簡単|かんたん", "簡単な|かんたんな", "簡単で|かんたんで", "簡単だ|かんたんだ"] }
        ],
        u: "最初 は 簡単 な 方法 で 作って みた ほうがいい です よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Awalnya lebih baik mencoba membuat dengan cara yang mudah lho"
      })
    ],

    tips: [
      {
        title: "1. Saran Positif & Negatif: KK(Ta / Nai) + ほうがいいです (N4-007)",
        content: "Digunakan untuk memberi saran atau nasihat terbaik dari beberapa pilihan:\n\n• Saran melakukan: KK(Bentuk Ta / Da) + ほうがいいです\n  Contoh: 薬を飲んだほうがいいです (Lebih baik minum obat).\n  *Catatan: Bentuk Ta di sini bukan berarti masa lampau, melainkan mengekspresikan mood saran pembicara.\n• Saran TIDAK melakukan: KK(Bentuk Nai) + ほうがいいです\n  Contoh: ローマ字で書かないほうがいいです (Lebih baik tidak menulis dengan romaji).\n• Etika: Hindari memakai pola ini secara langsung kepada atasan atau orang yang lebih tua karena terkesan menggurui."
      },
      {
        title: "2. Meminta Saran: Kata Tanya + KK(Bentuk Tara) + いいですか (N4-008)",
        content: "Dipakai ketika kita bingung dan ingin meminta saran/petunjuk kepada lawan bicara:\n\n• Cara membentuk Bentuk Tara: KK(Bentuk Ta) + ら (atau ganti akhiran -e pada Bentuk Te dengan -ara)\n  捨てる → 捨てて → 捨てたら / 飲む → 飲んで → 飲んだら / する → したら\n• Kata tanya yang sering dipakai:\n  - 何 (nani: apa) → 何をしたらいいですか。\n  - 誰 (dare: siapa) → 誰と行ったらいいですか。\n  - いつ (kapan), どこ (di mana), どちら (yang mana), どう (bagaimana: どうしたらいいですか)。"
      },
      {
        title: "3. Cara Menjawab Pertanyaan Saran (~てください vs ~たらいいですよ)",
        content: "Saat lawan bicara bertanya '〜たらいいですか', ada 2 cara umum untuk menjawab:\n\n1) Petunjuk langsung: KK(Bentuk Te) + ください\n   Contoh: ゴミ箱に捨ててください / デポック駅で降りてください。\n2) Memberi saran/tawaran lembut: KK(Bentuk Tara) + いいですよ\n   Contoh: ケンさんと行ったらいいですよ / 12時に来たらいいですよ / 留学制度を利用したらいいですよ。"
      }
    ]
  },

  day6: {
    hafalan: [
      { k: "だろう", r: "だろう", a: "akan / mungkin (bentuk biasa dari でしょう)" },
      { k: "でしょ", r: "でしょ", a: "kan? (bentuk singkat percakapan dari でしょう)" },
      { k: "だろ", r: "だろ", a: "kan? (bentuk singkat percakapan dari だろう)" },
      { k: "合格します", r: "ごうかくします", a: "lulus (ujian / seleksi)" },
      { k: "結婚します", r: "けっこんします", a: "menikah" },
      { k: "勝ちます", r: "かちます", a: "menang" },
      { k: "試合", r: "しあい", a: "pertandingan" },
      { k: "荷物", r: "にもつ", a: "barang bawaan / paket" },
      { k: "無事に", r: "ぶじに", a: "dengan selamat / lancar" },
      { k: "幸せ", r: "しあわせ", a: "bahagia (kata sifat-na)" },
      { k: "社長", r: "しゃちょう", a: "presiden direktur" },
      { k: "冬", r: "ふゆ", a: "musim dingin" },
      { k: "雪", r: "ゆき", a: "salju" },
      { k: "多分", r: "たぶん", a: "mungkin (kata keterangan)" },
      { k: "きっと", r: "きっと", a: "pasti (kata keterangan)" },
      { k: "プルシブ", r: "プルシブ", a: "Persib (klub sepak bola)" },
      { k: "田中さん", r: "たなかさん", a: "Sdr./Mas Tanaka" },
      { k: "彼ら", r: "かれら", a: "mereka" },
      { k: "負けます", r: "まけます", a: "kalah" },
      { k: "天気予報", r: "てんきよほう", a: "ramalan cuaca" }
    ],

    materi: [
      buildN4Item({
        jp: "アユ: シタさん、 空 が だんだん 暗く なって きました ね。 シタ: ええ、 天気予報 でも 言って いました から、 午後 から 雨 が 降る でしょう。 アユ: じゃあ、 傘 を 持って 行った ほうがいい です ね。",
        ro: "アユ: シタさん、 そら が だんだん くらく なって きました ね。 シタ: ええ、 てんきよほう でも いって いました から、 ごご から あめ が ふる でしょう。 アユ: じゃあ、 かさ を もって いった ほうがいい です ね。",
        id: "Ayu: Sita, langitnya berangsur-angsur menjadi gelap ya. | Sita: Ya, karena di ramalan cuaca juga sudah dibilang begitu, mulai siang hujan akan turun. | Ayu: Kalau begitu, sebaiknya membawa payung ya.",
        slots: [
          { target: "暗く", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗かった|くらかった"] },
          { target: "降る", opts: ["降る|ふる", "降ります|ふります", "降って|ふって", "降ろう|ふろう"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいです|ほしいです", "みたいです|みたいです", "つもりです|つもりです"] }
        ],
        u: "午後 から 雨 が 降る でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai siang hujan akan turun"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 毎日 遅く まで 図書館 で 勉強 して います ね。 ケンジ: ええ、 準備 が とても 大変 です。 ブディ: そんなに 頑張っている から、 今年 は 試験 に 合格 する でしょう。",
        ro: "ブディ: ケンジさん、 さいきん まいにち おそく まで としょかん で べんきょう して います ね。 ケンジ: ええ、 じゅんび が とても たいへん です。 ブディ: そんなに がんばっている から、 ことし は しけん に ごうかく する でしょう。",
        id: "Budi: Kenji, akhir-akhir ini kamu belajar di perpustakaan sampai larut setiap hari ya. | Kenji: Ya, persiapannya sangat berat. | Budi: Karena kamu berjuang sekeras itu, tahun ini pasti akan lulus ujian.",
        slots: [
          { target: "大変 です", opts: ["大変|たいへん", "大変な|たいへんな", "大変で|たいへんで", "大変です|たいへんです"] },
          { target: "合格 する", opts: ["合格する|ごうかくする", "合格します|ごうかくします", "合格して|ごうかくして", "合格しよう|ごうかくしよう"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "今年 は 試験 に 合格 する でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tahun ini pasti akan lulus ujian"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 田中さん たち は もう 新しい 家 を 探している らしい よ。 ケンジ: 本当 か！ 彼ら は とても 仲 が いい から、 来年 彼ら は 結婚 する だろう。 タロウ: うん、 そう 思う。",
        ro: "タロウ: ケンジ、 たなかさん たち は もう あたらしい いえ を さがしている らしい よ。 ケンジ: ほんとう か！ かれら は とても なか が いい から、 らいねん かれら は けっこん する だろう。 タロウ: うん、 そう おもう。",
        id: "Taro: Kenji, kabarnya Tanaka dan pasangannya sudah mencari rumah baru lho. | Kenji: Benarkah! Karena mereka sangat akrab, tahun depan mereka akan menikah. | Taro: Ya, aku rasa begitu.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "結婚 する", opts: ["結婚する|けっこんする", "結婚します|けっこんします", "結婚して|けっこんして", "結婚しよう|けっこんしよう"] },
          { target: "だろう", opts: ["だろう|だろう", "たい|たい", "つもり|つもり", "みよう|みよう"] }
        ],
        u: "来年 彼ら は 結婚 する だろう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tahun depan mereka akan menikah"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 三日 前 に バリ へ 送った 荷物 は どう なりました か。 ユミ: 昨日 の 夕方 に 飛行機 が 着いた らしい です よ。 リナ: そうです か。 もう 荷物 は 無事に 届いた でしょう。",
        ro: "リナ: ユミさん、 みっか まえ に バリ へ おくった にもつ は どう なりました か。 ユミ: きのう の ゆうがた に ひこうき が ついた らしい です よ。 リナ: そうです か。 もう にもつ は ぶじに とどいた でしょう。",
        id: "Rina: Yumi, bagaimana kabar barang yang dikirim ke Bali tiga hari lalu? | Yumi: Kabarnya pesawatnya sudah tiba kemarin sore lho. | Rina: Begitu ya. Kemungkinan barangnya sudah sampai dengan selamat.",
        slots: [
          { target: "送った", opts: ["送る|おくる", "送って|おくって", "送った|おくった", "送ろう|おくろう"] },
          { target: "届いた", opts: ["届く|とどく", "届いて|とどいて", "届いた|とどいた", "届きます|とどきます"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "もう 荷物 は 無事に 届いた でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Kemungkinan barangnya sudah sampai dengan selamat"
      }),
      buildN4Item({
        jp: "ブディ: タロウ、 昨日 の サッカー の 試合 は 見た？ どちら が 勝った？ タロウ: 最後 まで 見なかった けど、 後半 は 強い 選手 が 多かった から、 多分 日本 が 勝った だろう。",
        ro: "ブディ: タロウ、 きのう の サッカー の しあい は みた？ どちら が かった？ タロウ: さいご まで みなかった けど、 こうはん は つよい せんしゅ が おおかった から、 たぶん にほん が かった だろう。",
        id: "Budi: Taro, apakah kamu menonton pertandingan sepak bola kemarin? Yang mana yang menang? | Taro: Aku tidak menonton sampai akhir, tapi karena di babak kedua pemain kuatnya banyak, mungkin Jepang yang sudah menang.",
        slots: [
          { target: "強い", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "多かった", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "勝った", opts: ["勝つ|かつ", "勝って|かって", "勝った|かった", "勝とう|かとう"] }
        ],
        u: "多分 日本 が 勝った だろう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin Jepang yang sudah menang"
      }),
      buildN4Item({
        jp: "ケンジ: ブディ、 昨日 ケン は とても 忙しそう だった ね。 タロウ: うん、 夕方 まで 会議 が あった から、 昨日 彼 は 病院 に 行かなかった だろう。 ケンジ: 今日 は 早く 帰った ほうがいい ね。",
        ro: "ケンジ: ブディ、 きのう ケン は とても いそがしそう だった ね。 タロウ: うん、 ゆうがた まで かいぎ が あった から、 きのう かれ は びょういん に いかなかった だろう。 ケンジ: きょう は はやく かえった ほうがいい ね。",
        id: "Kenji: Budi, kemarin Ken tampak sangat sibuk ya. | Taro: Ya, karena sampai sore ada rapat, mungkin kemarin dia tidak pergi ke rumah sakit. | Kenji: Hari ini sebaiknya pulang lebih cepat ya.",
        slots: [
          { target: "行かなかった", opts: ["行く|いく", "行かない|いかない", "行った|いった", "行かなかった|いかなかった"] },
          { target: "だろう", opts: ["だろう|だろう", "ほしい|ほしい", "つもり|つもり", "みよう|みよう"] },
          { target: "帰った", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰らない|かえらない"] }
        ],
        u: "昨日 彼 は 病院 に 行かなかった だろう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin kemarin dia tidak pergi ke rumah sakit"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 日本 の 十二月 は どう です か。 ユミ: 北 の ほう は もう 風 が 冷たい らしい です よ。 今年 の 冬 は とても 寒い でしょう。 さくら: 暖かい 服 を 買った ほうがいい です ね。",
        ro: "さくら: ユミさん、 にほん の じゅうにがつ は どう です か。 ユミ: きた の ほう は もう かぜ が つめたい らしい です よ。 ことし の ふゆ は とても さむい でしょう。 さくら: あたたかい ふく を かった ほうがいい です ね。",
        id: "Sakura: Yumi, bagaimana bulan Desember di Jepang? | Yumi: Bagian utara kabarnya anginnya sudah dingin lho. Musim dingin tahun ini akan sangat dingin. | Sakura: Sebaiknya membeli pakaian hangat ya.",
        slots: [
          { target: "冷たい", opts: ["冷たい|つめたい", "冷たく|つめたく", "冷たくて|つめたくて", "冷たかった|つめたかった"] },
          { target: "寒い", opts: ["寒い|さむい", "寒く|さむく", "寒くて|さむくて", "寒いだ|さむいだ"] },
          { target: "暖かい", opts: ["暖かい|あたたかい", "暖かく|あたたかく", "暖かくて|あたたかくて", "暖かかった|あたたかかった"] }
        ],
        u: "今年 の 冬 は とても 寒い でしょう。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Musim dingin tahun ini akan sangat dingin"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 田中さん は 優しい 奥さん と 結婚 できて よかった です ね。 シタ: 本当 です ね。 毎日 笑顔 で 楽しそう です から、 彼 も 幸せ でしょう。 アユ: 私 も そう 思います。",
        ro: "アユ: シタさん、 たなかさん は やさしい おくさん と けっこん できて よかった です ね。 シタ: ほんとう です ね。 まいにち えがお で たのしそう です から、 かれ も しあわせ でしょう。 アユ: わたし も そう おもいます。",
        id: "Ayu: Sita, syukurlah Mas Tanaka bisa menikah dengan istri yang baik hati ya. | Sita: Benar sekali. Karena setiap hari tersenyum dan tampak senang, mungkin dia juga bahagia. | Ayu: Saya juga berpikir begitu.",
        slots: [
          { target: "優しい", opts: ["優しい|やさしい", "優しく|やさしく", "優しくて|やさしくて", "優しかった|やさしかった"] },
          { target: "幸せ", opts: ["幸せ|しあわせ", "幸せだ|しあわせだ", "幸せな|しあわせな", "幸せで|しあわせで"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "彼 も 幸せ でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin dia juga bahagia"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 空 が とても 暗い し、 空気 も 冷たい です ね。 ブディ: ええ、 天気予報 によると、 夜 から 寒く なって 明日 は 雪 でしょう。 ケンジ: 初めて 見る から 楽しみ です！",
        ro: "ケンジ: ブディさん、 そら が とても くらい し、 くうき も つめたい です ね。 ブディ: ええ、 てんきよほう によると、 よる から さむく なって あした は ゆき でしょう。 ケンジ: はじめて みる から たのしみ です！",
        id: "Kenji: Budi, langitnya sangat gelap dan udaranya juga dingin ya. | Budi: Ya, menurut ramalan cuaca, mulai malam akan menjadi dingin dan besok akan turun salju. | Kenji: Karena melihat untuk pertama kalinya jadi tidak sabar menantinya!",
        slots: [
          { target: "寒く", opts: ["寒い|さむい", "寒く|さむく", "寒くて|さむくて", "寒かった|さむかった"] },
          { target: "雪", opts: ["雪|ゆき", "雪だ|ゆきだ", "雪の|ゆきの", "雪で|ゆきで"] },
          { target: "楽しみ です", opts: ["楽しみ|たのしみ", "楽しみな|たのしみな", "楽しみで|たのしみで", "楽しみです|たのしみです"] }
        ],
        u: "明日 は 雪 でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "besok akan turun salju"
      }),
      buildN4Item({
        jp: "シタ: ブディさん、 部長 たち は 新しい リーダー を 選んで いる みたい です ね。 ブディ: ええ、 経験 が 豊か で 真面目 です から、 来年 の 社長 は 田中さん でしょう。 シタ: なるほど、 そう かもしれません ね。",
        ro: "シタ: ブディさん、 ぶちょう たち は あたらしい リーダー を えらんで いる みたい です ね。 ブディ: ええ、 けいけん が ゆたか で まじめ です から、 らいねん の しゃちょう は たなかさん でしょう。 シタ: なるほど、 そう かもしれません ね。",
        id: "Sita: Budi, para kepala bagian tampaknya sedang memilih pemimpin baru ya. | Budi: Ya, karena pengalamannya kaya dan tekun, mungkin Presiden Direktur tahun depan adalah Mas Tanaka. | Sita: Oh begitu, mungkin memang begitu ya.",
        slots: [
          { target: "豊か で", opts: ["豊か|ゆたか", "豊かな|ゆたかな", "豊かで|ゆたかで", "豊かだ|ゆたかだ"] },
          { target: "真面目 です", opts: ["真面目|まじめ", "真面目な|まじめな", "真面目で|まじめで", "真面目です|まじめです"] },
          { target: "田中さん", opts: ["田中さん|たなかさん", "田中さんだ|たなかさんだ", "田中さんで|たなかさんで", "田中さんの|たなかさんの"] }
        ],
        u: "来年 の 社長 は 田中さん でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin Presiden Direktur tahun depan adalah Mas Tanaka"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 金曜日 に 一緒 に 買い物 に 行きません か。 アユ: いい です ね！ でも、 リナさん、 明日 は 休み でしょう？ リナ: ええ、 休み です よ。 じゃあ 明日 行きましょう！",
        ro: "リナ: アユさん、 きんようび に いっしょ に かいもの に いきません か。 アユ: いい です ね！ でも、 リナさん、 あした は やすみ でしょう？ リナ: ええ、 やすみ です よ。 じゃあ あした いきましょう！",
        id: "Rina: Ayu, hari Jumat mau pergi belanja bersama? | Ayu: Bagus ya! Tapi, Rina, besok libur kan? | Rina: Ya, libur kok. Kalau begitu ayo pergi besok!",
        slots: [
          { target: "休み", opts: ["休み|やすみ", "休みだ|やすみだ", "休みで|やすみで", "休みの|やすみの"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいですか|ほしいですか", "みますか|みますか", "つもりですか|つもりですか"] },
          { target: "行きましょう", opts: ["行く|いく", "行って|いって", "行こう|いこう", "行きましょう|いきましょう"] }
        ],
        u: "明日 は 休み でしょう？",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "besok libur kan?"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 駅 の 前 に できた 新しい ラーメン屋、 とても 美味しい んだって。 ケンジ: へえ、 週末 に 行って みたい な。 タロウ: お前 も そう 思う だろう？ ケンジ: うん、 絶対 行こう！",
        ro: "タロウ: ケンジ、 えき の まえ に できた あたらしい ラーメンや、 とても おいしい んだって。 ケンジ: へえ、 しゅうまつ に いって みたい な。 タロウ: おまえ も そう おもう だろう？ ケンジ: うん、 ぜったい いこう！",
        id: "Taro: Kenji, kedai ramen baru yang buka di depan stasiun katanya sangat enak. | Kenji: Wah, aku ingin coba pergi saat akhir pekan nih. | Taro: Kamu juga mikir begitu kan? | Kenji: Ya, pasti ayo kita pergi!",
        slots: [
          { target: "美味しい", opts: ["美味しい|おいしい", "美味しく|おいしく", "美味しくて|おいしくて", "美味しかった|おいしかった"] },
          { target: "思う", opts: ["思う|おもう", "思って|おもって", "思った|おもった", "思おう|おもおう"] },
          { target: "だろう", opts: ["だろう|だろう", "つもり|つもり", "ほしい|ほしい", "みたい|みたい"] }
        ],
        u: "お前 も そう 思う だろう？",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Kamu juga mikir begitu kan?"
      }),
      buildN4Item({
        jp: "さくら: ユミちゃん、 昨日 の テスト、 すごく 難しかった ね。 ユミ: うん、 漢字 が 多かった でしょ？ さくら: 本当！ でも、 頑張った から 大丈夫 でしょ。 ユミ: だといいな。",
        ro: "さくら: ユミちゃん、 きのう の テスト、 すごく むずかしかった ね。 ユミ: うん、 かんじ が おおかった でしょ？ さくら: ほんとう！ でも、 がんばった から だいじょうぶ でしょ。 ユミ: だといいな。",
        id: "Sakura: Yumi, tes kemarin susah banget ya. | Yumi: Ya, kanjinya banyak kan? | Sakura: Benar! Tapi, karena sudah berusaha pasti tidak apa-apa kan. | Yumi: Semoga saja begitu.",
        slots: [
          { target: "難しかった", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "多かった", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "大丈夫", opts: ["大丈夫|だいじょうぶ", "大丈夫だ|だいじょうぶだ", "大丈夫な|だいじょうぶな", "大丈夫で|だいじょうぶで"] }
        ],
        u: "漢字 が 多かった でしょ？",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "kanjinya banyak kan?"
      }),
      buildN4Item({
        jp: "ブディ: ケンジ、 明日 の 朝 は 六時 に 起きて 出発 する ん だろ？ ケンジ: そう だ よ。 五時 半 に アラーム を かけた ほうがいい だろ？ ブディ: うん、 寝坊 しない よう に ね。",
        ro: "ブディ: ケンジ、 あした の あさ は ろくじ に おきて しゅっぱつ する ん だろ？ ケンジ: そう だ よ。 ごじ はん に アラーム を かけた ほうがいい だろ？ ブディ: うん、 ねぼう しない よう に ね。",
        id: "Budi: Kenji, besok pagi kita bangun jam enam lalu berangkat kan? | Kenji: Betul. Lebih baik menyetel alarm jam setengah enam kan? | Budi: Ya, supaya tidak kesiangan ya.",
        slots: [
          { target: "起きて", opts: ["起きる|おきる", "起きて|おきて", "起きた|おきた", "起きよう|おきよう"] },
          { target: "だろ", opts: ["だろ|だろ", "ほしい|ほしい", "つもり|つもり", "みよう|みよう"] },
          { target: "かけた", opts: ["かける|かける", "かけて|かけて", "かけた|かけた", "かけない|かけない"] }
        ],
        u: "六時 に 起きて 出発 する ん だろ？",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bangun jam enam lalu berangkat kan?"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 今日 は 少し 雲 が 多い です ね。 運動会 は 大丈夫 でしょう か。 シタ: さあ、 少し 心配 です が、 多分 明日 は 雨 が 降らない でしょう。 アユ: そう だ と いい です ね。",
        ro: "アユ: シタさん、 きょう は すこし くも が おおい です ね。 うんどうかい は だいじょうぶ でしょう か。 シタ: さあ、 すこし しんぱい です が、 たぶん あした は あめ が ふらない でしょう。 アユ: そう だ と いい です ね。",
        id: "Ayu: Sita, hari ini awannya agak banyak ya. Apakah festival olahraganya tidak apa-apa? | Sita: Entahlah, agak khawatir sih, tapi mungkin besok hujan tidak akan turun. | Ayu: Semoga saja begitu ya.",
        slots: [
          { target: "多い", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "心配 です", opts: ["心配|しんぱい", "心配な|しんぱいな", "心配で|しんぱいで", "心配です|しんぱいです"] },
          { target: "降らない", opts: ["降る|ふる", "降って|ふって", "降った|ふった", "降らない|ふらない"] }
        ],
        u: "多分 明日 は 雨 が 降らない でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin besok hujan tidak akan turun"
      }),
      buildN4Item({
        jp: "ブディ: タロウ、 今夜 の バンドン の 大事 な 試合、 どちら が 勝つ と 思う？ タロウ: 選手 たち が とても 元気 で 強い から、 きっと 次 の 試合 は プルシブ が 勝つ だろう！ ブディ: ぼく も 応援 する よ！",
        ro: "ブディ: タロウ、 こんや の バンドン の だいじ な しあい、 どちら が かつ と おもう？ タロウ: せんしゅ たち が とても げんき で つよい から、 きっと つぎ の しあい は プルシブ が かつ だろう！ ブディ: ぼく も おうえん する よ！",
        id: "Budi: Taro, pertandingan penting di Bandung malam ini menurutmu siapa yang menang? | Taro: Karena para pemain sangat bugar dan kuat, pasti Persib yang akan menang dalam pertandingan berikutnya! | Budi: Aku juga akan mendukung mereka!",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "元気 で", opts: ["元気|げんき", "元気な|げんきな", "元気で|げんきで", "元気だ|げんきだ"] },
          { target: "勝つ", opts: ["勝つ|かつ", "勝って|かって", "勝った|かった", "勝とう|かとう"] }
        ],
        u: "きっと 次 の 試合 は プルシブ が 勝つ だろう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti Persib yang akan menang dalam pertandingan berikutnya!"
      }),
      buildN4Item({
        jp: "ケンジ: タロウ、 今回 は 強い チーム が 相手 だ から、 負けたら どう しよう。 タロウ: 大丈夫 だ よ！ 練習 も たくさん した し、 きっと 今日 は 負けない だろう。 ケンジ: ありがとう、 自信 が 出た よ。",
        ro: "ケンジ: タロウ、 こんかい は つよい チーム が あいて だ から、 まけたら どう しよう。 タロウ: だいじょうぶ だ よ！ れんしゅう も たくさん した し、 きっと きょう は まけない だろう。 ケンジ: ありがとう、 じしん が でた よ。",
        id: "Kenji: Taro, kali ini lawannya tim kuat, jadi bagaimana kalau sampai kalah. | Taro: Tidak apa-apa kok! Kita juga sudah banyak berlatih, jadi pasti hari ini tidak akan kalah. | Kenji: Terima kasih, rasa percaya diriku muncul.",
        slots: [
          { target: "強い", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "負けたら", opts: ["負ける|まける", "負けて|まけて", "負けた|まけた", "負けたら|まけたら"] },
          { target: "負けない", opts: ["負ける|まける", "負けない|まけない", "負けた|まけた", "負けます|まけます"] }
        ],
        u: "きっと 今日 は 負けない だろう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti hari ini tidak akan kalah"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 明後日 は 北海道 へ 行く 予定 です ね。 天気予報 を 見ました か。 さくら: はい、 冬 で 気温 が 低い です から、 きっと 雪 が 降る でしょう。 ユミ: 暖かい 手袋 を 持って 行った ほうがいい です よ。",
        ro: "ユミ: さくらさん、 あさって は ほっかいどう へ いく よてい です ね。 てんきよほう を みました か。 さくら: はい、 ふゆ で きおん が ひくい です から、 きっと ゆき が ふる でしょう。 ユミ: あたたかい てぶくろ を もって いった ほうがいい です よ。",
        id: "Yumi: Sakura, lusa rencananya pergi ke Hokkaido ya. Sudah lihat ramalan cuaca? | Sakura: Ya, karena musim dingin dan suhunya rendah, pasti salju akan turun. | Yumi: Sebaiknya membawa sarung tangan hangat lho.",
        slots: [
          { target: "低い", opts: ["低い|ひくい", "低く|ひくく", "低くて|ひくくて", "低かった|ひくかった"] },
          { target: "降る", opts: ["降る|ふる", "降ります|ふります", "降って|ふって", "降った|ふった"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "きっと 雪 が 降る でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti salju akan turun"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 最近 日本語 の ニュース を 読む 練習 を 始めました が、 少し 難しい です。 シタ: 大変 です ね。 でも、 毎日 続ければ すぐ に 上手 に なる でしょう。 ブディ: はい、 そう 信じて 頑張ります。",
        ro: "ブディ: シタさん、 さいきん にほんご の ニュース を よむ れんしゅう を はじめました が、 すこし むずかしい です。 シタ: たいへん です ね。 でも、 まいにち つづければ すぐ に じょうず に なる でしょう。 ブディ: はい、 そう しんじて がんばります。",
        id: "Budi: Sita, akhir-akhir ini saya mulai latihan membaca berita bahasa Jepang, tapi agak sulit. | Sita: Berat ya. Tapi, kalau diteruskan setiap hari pasti akan segera menjadi mahir. | Budi: Ya, saya akan berusaha sambil memercayainya.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "上手 に", opts: ["上手|じょうず", "上手な|じょうずな", "上手に|じょうずに", "上手で|じょうずで"] },
          { target: "なる", opts: ["なる|なる", "なります|なります", "なって|なって", "なろう|なろう"] }
        ],
        u: "すぐ に 上手 に なる でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "segera menjadi mahir"
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 さっき 部長 が 会議室 へ 入って 行きました よ。 どうした んでしょう。 リナ: 今日 は 特別 な 発表 が あります から、 もう すぐ 新しい 社長 を 決める でしょう。 ケンジ: なるほど、 田中さん かもしれません ね。",
        ro: "ケンジ: リナさん、 さっき ぶちょう が かいぎしつ へ はいって いきました よ。 どうした んでしょう。 リナ: きょう は とくべつ な はっぴょう が あります から、 もう すぐ あたらしい しゃちょう を きめる でしょう。 ケンジ: なるほど、 たなかさん かもしれません ね。",
        id: "Kenji: Rina, tadi kepala departemen masuk ke ruang rapat lho. Ada apa gerangan ya? | Rina: Karena hari ini ada pengumuman spesial, kemungkinan sebentar lagi akan memutuskan presiden direktur baru. | Kenji: Oh begitu, mungkin Mas Tanaka ya.",
        slots: [
          { target: "特別 な", opts: ["特別|とくべつ", "特別な|とくべつな", "特別で|とくべつで", "特別だ|とくべつだ"] },
          { target: "決める", opts: ["決める|きめる", "決めます|きめます", "決めて|きめて", "決めよう|きめよう"] },
          { target: "田中さん", opts: ["田中さん|たなかさん", "田中さんだ|たなかさんだ", "田中さんで|たなかさんで", "田中さんの|たなかさんの"] }
        ],
        u: "もう すぐ 新しい 社長 を 決める でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebentar lagi akan memutuskan presiden direktur baru"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "タロウ: ケンジ、 もう すぐ プルシブ の 試合 が 始まる よ。 今夜 は 勝つ かな。 ケンジ: 多分 勝つ だろう。 でも、 相手 も 強い から 気 を つけた ほうがいい ぞ。",
        ro: "タロウ: ケンジ、 もう すぐ プルシブ の しあい が はじまる よ。 こんや は かつ かな。 ケンジ: たぶん かつ だろう。 でも、 あいて も つよい から き を つけた ほうがいい ぞ。",
        id: "Taro: Kenji, sebentar lagi pertandingan Persib dimulai lho. Malam ini bakal menang tidak ya? | Kenji: Mungkin akan menang. Tapi, lawannya juga kuat jadi sebaiknya berhati-hati lho.",
        slots: [
          { target: "勝つ", opts: ["勝つ|かつ", "勝って|かって", "勝った|かった", "勝とう|かとう"] },
          { target: "だろう", opts: ["だろう|だろう", "つもり|つもり", "ほしい|ほしい", "みたい|みたい"] },
          { target: "強い", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] }
        ],
        u: "多分 勝つ だろう。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin akan menang"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 この 新しい アプリ は とても 便利 でしょう？ シタ: はい、 本当 に 使いやすくて 親切 な サービス です ね。 きっと 人気 が 出る でしょう。",
        ro: "アユ: シタさん、 この あたらしい アプリ は とても べんり でしょう？ シタ: はい、 ほんとう に つかいやすくて しんせつ な サービス です ね。 きっと にんき が でる でしょう。",
        id: "Ayu: Sita, aplikasi baru ini sangat praktis kan? | Sita: Ya, benar-benar mudah dipakai dan layanan yang ramah ya. Pasti akan menjadi populer.",
        slots: [
          { target: "便利", opts: ["便利|べんり", "便利だ|べんりだ", "便利な|べんりな", "便利で|べんりで"] },
          { target: "親切 な", opts: ["親切|しんせつ", "親切な|しんせつな", "親切で|しんせつで", "親切だ|しんせつだ"] },
          { target: "出る", opts: ["出る|でる", "出ます|でます", "出て|でて", "出よう|でよう"] }
        ],
        u: "この 新しい アプリ は とても 便利 でしょう？",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "aplikasi baru ini sangat praktis kan?"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 バリ へ 送った 大事 な 荷物 は もう 無事に 届いた でしょう か。 ケンジ: はい、 今朝 配達 が 終わった らしい です から、 届いた でしょう。",
        ro: "ブディ: ケンジさん、 バリ へ おくった だいじ な にもつ は もう ぶじに とどいた でしょう か。 ケンジ: はい、 けさ はいたつ が おわった らしい です から、 とどいた でしょう。",
        id: "Budi: Kenji, barang penting yang dikirim ke Bali apakah sudah sampai dengan selamat? | Kenji: Ya, karena kabarnya pengantaran sudah selesai pagi ini, kemungkinan sudah sampai.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "届いた", opts: ["届く|とどく", "届いて|とどいて", "届いた|とどいた", "届きます|とどきます"] },
          { target: "でしょう", opts: ["でしょう|でしょう", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "もう 無事に 届いた でしょう か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "apakah sudah sampai dengan selamat?"
      }),
      buildN4Item({
        jp: "さくら: ユミ、 さっき 食べた バッソ、 すごく 辛くて 美味しかった でしょ！ ユミ: うん、 最高！ でも 今度 は もう 少し 辛くない の を 食べて みたい な。",
        ro: "さくら: ユミ、 さっき たべた バッソ、 すごく からくて おいしかった でしょ！ ユミ: うん、 さいこう！ でも こんど は もう すこし からくない の を たべて みたい な。",
        id: "Sakura: Yumi, bakso yang kita makan tadi sangat pedas dan enak kan! | Yumi: Ya, mantap! Tapi lain kali aku ingin mencoba makan yang sedikit tidak terlalu pedas nih.",
        slots: [
          { target: "辛くて", opts: ["辛い|からい", "辛く|からく", "辛くて|からくて", "辛かった|からかった"] },
          { target: "美味しかった", opts: ["美味しい|おいしい", "美味しく|おいしく", "美味しくて|おいしくて", "美味しかった|おいしかった"] },
          { target: "辛くない", opts: ["辛い|からい", "辛くない|からくない", "辛かった|からかった", "辛くて|からくて"] }
        ],
        u: "すごく 辛くて 美味しかった でしょ！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sangat pedas dan enak kan!"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 田中さん は 今度 の 冬 も 忙しい でしょう か。 ケンジ: さあ、 大きな プロジェクト が 終わった ばかり です から、 多分 今度 は 暇 でしょう。",
        ro: "タロウ: ケンジさん、 たなかさん は こんど の ふゆ も いそがしい でしょう か。 ケンジ: さあ、 おおきな プロジェクト が おわった ばかり です から、 たぶん こんど は ひま でしょう。",
        id: "Taro: Kenji, apakah Mas Tanaka musim dingin kali ini juga akan sibuk? | Kenji: Entahlah, karena proyek besar baru saja selesai, mungkin kali ini senggang.",
        slots: [
          { target: "忙しい", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しいだ|いそがしいだ"] },
          { target: "大きな", opts: ["大きい|おおきい", "大きな|おおきな", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "暇", opts: ["暇|ひま", "暇だ|ひまだ", "暇な|ひまな", "暇で|ひまで"] }
        ],
        u: "多分 今度 は 暇 でしょう。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin kali ini senggang"
      })
    ],

    tips: [
      {
        title: "1. Dugaan / Perkiraan: Kalimat(Biasa) + でしょう / だろう (N4-009)",
        content: "Digunakan untuk menyatakan dugaan/kemungkinan besar terhadap hal di masa depan atau yang kemungkinan besar sudah terjadi:\n\n• でしょう = bentuk halus (dipakai pria & wanita).\n• だろう = bentuk biasa (percakapan kasual pria, atau tulisan umum/formal).\n• Tingkat keyakinan: かもしれません (mungkin) < でしょう (kemungkinan besar/akan) < ちがいありません (pasti/yakin).\n• Sering ditemani kata keterangan seperti 多分 (mungkin) atau きっと (pasti)."
      },
      {
        title: "2. Aturan Sambungan (Hati-hati pada KS-na & KB!)",
        content: "Semua jenis predikat memakai Bentuk Biasa, KECUALI KS-na & Kata Benda yang WAJIB menghilangkan 'だ':\n\n• KK Non-lampau: 雨が降るでしょう / 合格するだろう\n• KK Lampau / Negatif Lampau: 届いただろう / 行かなかったでしょう\n• KS-i: 寒いでしょう / 寒くないだろう (tanpa です)\n• KS-na: 幸せだ ❌ → 幸せでしょう / 幸せだろう ⭕\n• KB: 雪だ ❌ → 雪でしょう / 田中さんだろう ⭕"
      },
      {
        title: "3. Fungsi Konfirmasi ('〜kan?') dengan Intonasi Naik ↗",
        content: "Jika diucapkan dengan intonasi naik (↗) pada akhir kalimat, でしょう / だろう dipakai untuk memastikan persetujuan atau fakta kepada lawan bicara:\n\n• 明日は休みでしょう (↗) = Besok libur kan?\n• そう思うだろう (↗) = Kamu juga mikir begitu kan?\n• Dalam percakapan akrab sehari-hari, 'う' di belakang sering dipotong menjadi でしょ？ / だろ？."
      }
    ]
  },

  day7: {
    hafalan: [
      { k: "かもしれない", r: "かもしれない", a: "mungkin (bentuk biasa dari かもしれません)" },
      { k: "もしかしたら", r: "もしかしたら", a: "jangan-jangan (perkiraan kuat)" },
      { k: "ひょっとしたら", r: "ひょっとしたら", a: "jangan-jangan (bernuansa kaget di luar perkiraan)" },
      { k: "我慢します", r: "がまんします", a: "bersabar / menahan diri" },
      { k: "上司", r: "じょうし", a: "atasan (di tempat kerja)" },
      { k: "殺人犯", r: "さつじんはん", a: "pelaku pembunuhan" },
      { k: "大切", r: "たいせつ", a: "penting / berharga (KS-na)" },
      { k: "痛い", r: "いたい", a: "sakit / nyeri (KS-i)" },
      { k: "風邪をひきます", r: "かぜをひきます", a: "masuk angin / terkena flu" },
      { k: "アメリカ", r: "アメリカ", a: "Amerika" },
      { k: "今夜", r: "こんや", a: "malam ini" },
      { k: "彼女", r: "かのじょ", a: "dia (perempuan)" },
      { k: "会います", r: "あいます", a: "bertemu" },
      { k: "まだ", r: "まだ", a: "masih / belum" },
      { k: "少し", r: "すこし", a: "sedikit" },
      { k: "理由", r: "りゆう", a: "alasan" },
      { k: "忘れ物", r: "わすれもの", a: "barang tertinggal / kelupaan" },
      { k: "遅刻します", r: "ちこくします", a: "terlambat" },
      { k: "失敗します", r: "しっぱいします", a: "gagal / melakukan kesalahan" },
      { k: "間違えます", r: "まちがえます", a: "keliru / salah" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 今日 の 午後 は テニス を しません か。 ケンジ: うーん、 外 の 空 が 少し 暗い です ね。 午後 から 雨 が 降る かもしれません よ。 ブディ: そうですね、 屋内 で 運動 しましょう。",
        ro: "ブディ: ケンジさん、 きょう の ごご は テニス を しません か。 ケンジ: うーん、 そと の そら が すこし くらい です ね。 ごご から あめ が ふる かもしれません よ。 ブディ: そうですね、 おくない で うんどう しましょう。",
        id: "Budi: Kenji, sore ini mau bermain tenis tidak? | Kenji: Hmm, langit di luar agak gelap ya. Mungkin saja hujan akan turun mulai sore lho. | Budi: Betul juga, ayo berolahraga di dalam ruangan saja.",
        slots: [
          { target: "暗い です", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗いです|くらいです"] },
          { target: "降る", opts: ["降る|ふる", "降ります|ふります", "降って|ふって", "降ろう|ふろう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "午後 から 雨 が 降る かもしれません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin saja hujan akan turun mulai sore lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 ケンジさん は 新しい プロジェクト に 選ばれた らしい です よ。 ユミ: すごい です ね！ じゃあ、 来週 アメリカ に 行く かもしれません ね。 さくら: ええ、 そう 聞いて います。",
        ro: "さくら: ユミさん、 ケンジさん は あたらしい プロジェクト に えらばれた らしい です よ。 ユミ: すごい です ね！ じゃあ、 らいしゅう アメリカ に いく かもしれません ね。 さくら: ええ、 そう きいて います。",
        id: "Sakura: Yumi, kabarnya Kenji terpilih untuk proyek baru lho. | Yumi: Hebat ya! Kalau begitu, mungkin saja dia pergi ke Amerika minggu depan ya. | Sakura: Ya, saya dengar begitu.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "行く", opts: ["行く|いく", "行きます|いきます", "行って|いって", "行こう|いこう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "たいです|たいです", "ほしいです|ほしいです", "みてください|みてください"] }
        ],
        u: "来週 アメリカ に 行く かもしれません ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja dia pergi ke Amerika minggu depan ya"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 部屋 が とても きれい だ ね。 誰 か 遊び に 来る の？ ケンジ: うん、 まだ はっきり 決まって いない けど、 今夜 友達 が 来る かもしれない よ。 タロウ: じゃあ、 お菓子 を 買っておいた ほうがいい ね。",
        ro: "タロウ: ケンジ、 へや が とても きれい だ ね。 だれ か あそび に くる の？ ケンジ: うん、 まだ はっきり きまって いない けど、 こんや ともだち が くる かもしれない よ。 タロウ: じゃあ、 おかし を かっておいた ほうがいい ね。",
        id: "Taro: Kenji, kamarmu rapi banget ya. Ada seseorang yang mau datang main? | Kenji: Ya, masih belum diputuskan dengan jelas sih, tapi mungkin saja teman datang malam ini lho. | Taro: Kalau begitu, sebaiknya membeli camilan dulu ya.",
        slots: [
          { target: "きれい だ", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "来る", opts: ["来る|くる", "来ます|きます", "来て|きて", "来よう|こよう"] },
          { target: "かもしれない", opts: ["かもしれない|かもしれない", "つもり|つもり", "ほしい|ほしい", "みよう|みよう"] }
        ],
        u: "今夜 友達 が 来る かもしれない よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja teman datang malam ini lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 もう 六時 過ぎ です が、 ケンさん は まだ 駅 に 着きません か。 シタ: ええ、 さっき 道 が 混んでいる と 連絡 が ありました。 今日 ケンさん は 来ない かもしれません。",
        ro: "アユ: シタさん、 もう ろくじ すぎ です が、 ケンさん は まだ えき に つきません か。 シタ: ええ、 さっき みち が こんでいる と れんらく が ありました。 きょう ケンさん は こない かもしれません。",
        id: "Ayu: Sita, sudah lewat jam enam, apakah Ken belum tiba di stasiun? | Sita: Ya, tadi ada kabar bahwa jalannya sedang macet. Mungkin saja Ken tidak akan datang hari ini.",
        slots: [
          { target: "混んでいる", opts: ["混む|こむ", "混んでいる|こんでいる", "混んだ|こんだ", "混もう|こもう"] },
          { target: "来ない", opts: ["来る|くる", "来ない|こない", "来た|きた", "来よう|こよう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "今日 ケンさん は 来ない かもしれません。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin saja Ken tidak akan datang hari ini"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 社長 は 今 とても 忙しそう です ね。 リナ: はい、 急 な 仕事 が 入った らしい です。 社長 は 彼 と 会わない かもしれません ね。 ブディ: 明日 の 午前 に 予定 を 変えた ほうがいい でしょう か。",
        ro: "ブディ: リナさん、 しゃちょう は いま とても いそがしそう です ね。 リナ: はい、 きゅう な しごと が はいった らしい です。 しゃちょう は かれ と あわない かもしれません ね。 ブディ: あした の ごぜん に よてい を かえた ほうがいい でしょう か。",
        id: "Budi: Rina, Presiden Direktur sekarang tampak sangat sibuk ya. | Rina: Ya, kabarnya ada pekerjaan mendadak yang masuk. Mungkin saja Presiden Direktur tidak akan bertemu dengannya ya. | Budi: Apakah sebaiknya mengubah jadwal ke besok pagi?",
        slots: [
          { target: "急 な", opts: ["急|きゅう", "急な|きゅうな", "急で|きゅうで", "急だ|きゅうだ"] },
          { target: "会わない", opts: ["会う|あう", "会わない|あわない", "会った|あった", "会おう|あおう"] },
          { target: "変えた", opts: ["変える|かえる", "変えて|かえて", "変えた|かえた", "変えない|かえない"] }
        ],
        u: "社長 は 彼 と 会わない かもしれません ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin saja Presiden Direktur tidak akan bertemu dengannya ya"
      }),
      buildN4Item({
        jp: "課長: ブディさん、 明後日 の セミナー の 後、 会議 に 出られます か。 ブディ: すみません、 まだ 熱 が 下がって いません。 明日 の 会議 に は 出席 しない かもしれません。 課長: わかりました、 お大事 に。",
        ro: "かちょう: ブディさん、 あさって の セミナー の あと、 かいぎ に でられます か。 ブディ: すみません、 まだ ねつ が さがって いません。 あした の かいぎ に は しゅっせき しない かもしれません。 かちょう: わかりました、 おだいじ に。",
        id: "Kepala Bagian: Budi, setelah seminar lusa apakah kamu bisa ikut rapat? | Budi: Maaf, demam saya masih belum turun. Mungkin saja saya tidak akan menghadiri rapat besok. | Kepala Bagian: Mengerti, semoga lekas sembuh.",
        slots: [
          { target: "下がって", opts: ["下がる|さがる", "下がって|さがって", "下がった|さがった", "下がらない|さがらない"] },
          { target: "出席 しない", opts: ["出席する|しゅっせきする", "出席しない|しゅっせきしない", "出席した|しゅっせきした", "出席しよう|しゅっせきしよう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "たいです|たいです", "ほしいです|ほしいです", "みます|みます"] }
        ],
        u: "明日 の 会議 に は 出席 しない かもしれません。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin saja saya tidak akan menghadiri rapat besok"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 ケンジさん は さっき 嬉しそうな 顔 で 帰りました ね。 さくら: ええ、 昨日 駅 の 近く で 彼女 に 会った かもしれません よ。 ユミ: なるほど、 だから 元気 だった ん です ね。",
        ro: "ゆみ: さくらさん、 ケンジさん は さっき うれしそうな かお で かえりました ね。 さくら: ええ、 きのう えき の ちかく で かのじょ に あった かもしれません よ。 ゆみ: なるほど、 だから げんき だった ん です ね。",
        id: "Yumi: Sakura, Kenji tadi pulang dengan wajah yang tampak senang ya. | Sakura: Ya, mungkin saja kemarin dia sudah bertemu dengannya di dekat stasiun lho. | Yumi: Oh begitu, pantas saja dia bersemangat ya.",
        slots: [
          { target: "嬉しそうな", opts: ["嬉しい|うれしい", "嬉しく|うれしく", "嬉しそうな|うれしそうな", "嬉しかった|うれしかった"] },
          { target: "会った", opts: ["会う|あう", "会って|あって", "会った|あった", "会わない|あわない"] },
          { target: "元気 だった", opts: ["元気|げんき", "元気な|げんきな", "元気で|げんきで", "元気だった|げんきだった"] }
        ],
        u: "昨日 駅 の 近く で 彼女 に 会った かもしれません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja kemarin dia sudah bertemu dengannya di dekat stasiun lho"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 ケンジさん の 机 の 上 に カバン が ありません ね。 タロウ: うん、 もう 家 へ 帰った かもしれません。 でも、 まだ 食堂 に いる かもしれません よ。",
        ro: "ブディ: タロウさん、 ケンジさん の つくえ の うえ に カバン が ありません ね。 タロウ: うん、 もう いえ へ かえった かもしれません。 でも、 まだ しょくどう に いる かもしれません よ。",
        id: "Budi: Taro, di atas meja Kenji tidak ada tas ya. | Taro: Ya, mungkin saja dia sudah pulang ke rumah. Tetapi, mungkin saja masih ada di kantin lho.",
        slots: [
          { target: "帰った", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "いる", opts: ["いる|いる", "いた|いた", "いない|いない", "いて|いて"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "もう 家 へ 帰った かもしれません。 でも、 まだ 食堂 に いる かもしれません よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja dia sudah pulang ke rumah. Tetapi, mungkin saja masih ada di kantin lho"
      }),
      buildN4Item({
        jp: "医者: ブディさん、 今 から 腕 に 注射 を します よ。 少し 我慢 して ください。 ブディ: はい、 わかりました。 とても 痛い です か。 医者: 大丈夫 です、 少し 痛い かもしれません が すぐ 終わります よ。",
        ro: "いしゃ: ブディさん、 いま から うで に ちゅうしゃ を します よ。 すこし がまん して ください。 ブディ: はい、 わかりました。 とても いたい です か。 いしゃ: だいじょうぶ です、 すこし いたい かもしれません が すぐ おわります よ。",
        id: "Dokter: Budi, sekarang akan disuntik di lengan ya. Tolong bersabar sedikit. | Budi: Baik, mengerti. Apakah sangat sakit? | Dokter: Tidak apa-apa, mungkin saja sedikit terasa nyeri tetapi sebentar lagi selesai kok.",
        slots: [
          { target: "我慢 して", opts: ["我慢する|がまんする", "我慢して|がまんして", "我慢した|がまんした", "我慢しよう|がまんしよう"] },
          { target: "痛い", opts: ["痛い|いたい", "痛く|いたく", "痛くて|いたくて", "痛いだ|いたいだ"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "少し 痛い かもしれません が すぐ 終わります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja sedikit terasa nyeri tetapi sebentar lagi selesai kok"
      }),
      buildN4Item({
        jp: "ケンジ: タロウ、 お前 は 仕事 と 家族、 どちら が 大切 だ と 思う？ タロウ: もちろん 家族 の ほう が 大切 だよ。 でも、 時 に よって は 友達 より お金 の ほう が 大切 かもしれない ね。",
        ro: "ケンジ: タロウ、 おまえ は しごと と かぞく、 どちら が たいせつ だ と おもう？ タロウ: もちろん かぞく の ほう が たいせつ だよ。 でも、 とき に よって は ともだち より おかね の ほう が たいせつ かもしれない ね。",
        id: "Kenji: Taro, menurutmu antara pekerjaan dan keluarga mana yang penting? | Taro: Tentu saja keluarga lebih penting. Tapi, tergantung waktunya mungkin saja uang lebih penting daripada teman ya.",
        slots: [
          { target: "大切 だ", opts: ["大切|たいせつ", "大切な|たいせつな", "大切で|たいせつで", "大切だ|たいせつだ"] },
          { target: "大切", opts: ["大切|たいせつ", "大切だ|たいせつだ", "大切な|たいせつな", "大切で|たいせつで"] },
          { target: "かもしれない", opts: ["かもしれない|かもしれない", "ほしい|ほしい", "つもり|つもり", "みよう|みよう"] }
        ],
        u: "友達 より お金 の ほう が 大切 かもしれない ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja uang lebih penting daripada teman ya"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 写真 の 中 の おばあさん は いつも 優しい 笑顔 を して います ね。 アユ: ええ、 家族 みんな と 一緒 に 住んで いて、 あの 時 彼女 は 幸せ だった かもしれません。 リナ: 素敵な 思い出 です ね。",
        ro: "リナ: アユさん、 しゃしん の なか の おばあさん は いつも やさしい えがお を して います ね。 アユ: ええ、 かぞく みんな と いっしょ に すんで いて、 あの とき かのじょ は しあわせ だった かもしれません。 リナ: すてきな おもいで です ね。",
        id: "Rina: Ayu, nenek di dalam foto ini selalu tersenyum lembut ya. | Ayu: Ya, karena tinggal bersama seluruh keluarga, mungkin saja pada saat itu beliau bahagia. | Rina: Kenangan yang indah ya.",
        slots: [
          { target: "優しい", opts: ["優しい|やさしい", "優しく|やさしく", "優しくて|やさしくて", "優しかった|やさしかった"] },
          { target: "幸せ だった", opts: ["幸せ|しあわせ", "幸せな|しあわせな", "幸せだった|しあわせだった", "幸せだ|しあわせだ"] },
          { target: "素敵な", opts: ["素敵|すてき", "素敵な|すてきな", "素敵で|すてきで", "素敵だ|すてきだ"] }
        ],
        u: "あの 時 彼女 は 幸せ だった かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja pada saat itu beliau bahagia"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 会議室 の 前 で 部長 と 話して いる 背 の 高い 人 を 知って います か。 シタ: いえ、 見た こと が ありません ね。 新しい 上司 は あの 人 かもしれません よ。",
        ro: "ブディ: したさん、 かいぎしつ の まえ で ぶちょう と はなして いる せ の たかい ひと を しって います か。 した: いえ、 みた こと が ありません ね。 あたらしい じょうし は あの ひと かもしれません よ。",
        id: "Budi: Sita, apakah kamu mengenal orang tinggi yang sedang berbicara dengan kepala bagian di depan ruang rapat? | Sita: Tidak, saya belum pernah melihatnya ya. Mungkin saja atasan baru adalah orang itu lho.",
        slots: [
          { target: "高い", opts: ["高い|たかい", "高く|たかく", "高くて|たかくて", "高かった|たかかった"] },
          { target: "あの 人", opts: ["あの人|あのひと", "あの人だ|あのひとだ", "あの人で|あのひとで", "あの人の|あのひとの"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "新しい 上司 は あの 人 かもしれません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin saja atasan baru adalah orang itu lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 昨日 から 見ている ミステリー ドラマ の 続き は どう なった？ ケンジ: まだ 最後 まで 見て いない けど、 あの 怪しい 行動 から 考える と、 殺人犯 は 彼 かもしれません ね。",
        ro: "タロウ: ケンジ、 きのう から みている ミステリー ドラマ の つづき は どう なった？ ケンジ: まだ さいご まで みて いない けど、 あの あやしい こうどう から かんがえる と、 さつじんはん は かれ かもしれません ね。",
        id: "Taro: Kenji, bagaimana kelanjutan drama misteri yang kamu tonton sejak kemarin? | Kenji: Aku masih belum menonton sampai selesai sih, tapi melihat dari tingkah mencurigakan itu, mungkin saja pelaku pembunuhannya adalah dia ya.",
        slots: [
          { target: "怪しい", opts: ["怪しい|あやしい", "怪しく|あやしく", "怪しくて|あやしくて", "怪しかった|あやしかった"] },
          { target: "彼", opts: ["彼|かれ", "彼だ|かれだ", "彼で|かれで", "彼の|かれの"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "殺人犯 は 彼 かもしれません ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja pelaku pembunuhannya adalah dia ya"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 ケンジさん が 来月 で 仕事 を 辞める って 本当 です か。 タロウ: ええ、 ひょっとしたら 彼 は インドネシア に 帰らない かもしれません。 ブディ: えっ、 そんなに 急 に 決まった んです か！",
        ro: "ブディ: タロウさん、 ケンジさん が らいげつ で しごと を やめる って ほんとう です か。 タロウ: ええ、 ひょっとしたら かれ は インドネシア に かえらない かもしれません。 ブディ: えっ、 そんなに きゅう に きまった んです か！",
        id: "Budi: Taro, apakah benar Kenji berhenti bekerja bulan depan? | Taro: Ya, jangan-jangan dia tidak pulang ke Indonesia. | Budi: Lho, apakah diputuskan secepat itu!",
        slots: [
          { target: "帰らない", opts: ["帰る|かえる", "帰らない|かえらない", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "急 に", opts: ["急|きゅう", "急な|きゅうな", "急に|きゅうに", "急で|きゅうで"] }
        ],
        u: "ひょっとしたら 彼 は インドネシア に 帰らない かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jangan-jangan dia tidak pulang ke Indonesia"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 さっき から くしゃみ と 鼻水 が 止まりません。 ユミ: 昨日 冷たい 雨 に 濡れた から、 もしかしたら 風邪をひいた かもしれません よ。 リナ: 今日 は 早く 薬 を 飲んだ ほうがいい です ね。",
        ro: "リナ: ユミさん、 さっき から くしゃみ と はなみず が とまりません。 ユミ: きのう つめたい あめ に ぬれた から、 もしかしたら かぜをひいた かもしれません よ。 リナ: きょう は はやく くすり を のんだ ほうがいい です ね。",
        id: "Rina: Yumi, sejak tadi bersin dan pilekku tidak berhenti. | Yumi: Karena kemarin kehujanan air dingin, jangan-jangan kamu masuk angin lho. | Rina: Hari ini sebaiknya segera minum obat ya.",
        slots: [
          { target: "冷たい", opts: ["冷たい|つめたい", "冷たく|つめたく", "冷たくて|つめたくて", "冷たかった|つめたかった"] },
          { target: "風邪をひいた", opts: ["風邪をひく|かぜをひく", "風邪をひいて|かぜをひいて", "風邪をひいた|かぜをひいた", "風邪をひかない|かぜをひかない"] },
          { target: "飲んだ", opts: ["飲む|のむ", "飲んで|のんで", "飲んだ|のんだ", "飲まない|のまない"] }
        ],
        u: "もしかしたら 風邪をひいた かもしれません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jangan-jangan kamu masuk angin lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 バンドン 行きの 電車 は もう 出た でしょう か。 ケンジ: さあ、 駅員さん の 話 では、 天気 の 理由 で 少し 遅れる かもしれません。 ブディ: じゃあ、 待合室 で 待ちましょう。",
        ro: "ブディ: ケンジさん、 バンドン ゆきの でんしゃ は もう でた でしょう か。 ケンジ: さあ、 えきいんさん の はなし では、 てんき の りゆう で すこし おくれる かもしれません。 ブディ: じゃあ、 まちあいしつ で まちましょう。",
        id: "Budi: Kenji, apakah kereta jurusan Bandung sudah berangkat? | Kenji: Entahlah, menurut petugas stasiun, karena alasan cuaca mungkin saja agak terlambat. | Budi: Kalau begitu, mari menunggu di ruang tunggu.",
        slots: [
          { target: "出た", opts: ["出る|でる", "出て|でて", "出た|でた", "出ない|でない"] },
          { target: "遅れる", opts: ["遅れる|おくれる", "遅れて|おくれて", "遅れた|おくれた", "遅れよう|おくれよう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "少し 遅れる かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja agak terlambat"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 机 の 下 に 青い 傘 が 落ちています よ。 誰 の です か。 シタ: さっき 帰った 田中さん の 忘れ物 かもしれません。 アユ: 明日 会社 で 渡して あげましょう。",
        ro: "アユ: したさん、 つくえ の した に あおい かさ が おちています よ。 だれ の です か。 した: さっき かえった たなかさん の わすれもの かもしれません。 アユ: あした かいしゃ で わたして あげましょう。",
        id: "Ayu: Sita, di bawah meja ada payung biru terjatuh lho. Punya siapa ini? | Sita: Mungkin saja barang tertinggal milik Mas Tanaka yang pulang tadi. | Ayu: Besok mari kita serahkan di kantor.",
        slots: [
          { target: "青い", opts: ["青い|あおい", "青く|あおく", "青くて|あおくて", "青かった|あおかった"] },
          { target: "忘れ物", opts: ["忘れ物|わすれもの", "忘れ物だ|わすれものだ", "忘れ物で|わすれもので", "忘れ物の|わすれものの"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "田中さん の 忘れ物 かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "barang tertinggal milik Mas Tanaka"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 朝 の 道路 が とても 混んでいます ね。 授業 に 間に合います か。 ケンジ: このまま バス に 乗って いたら、 十分 くらい 遅刻 する かもしれません。 駅 まで 走った ほうがいい です ね。",
        ro: "タロウ: ケンジさん、 あさ の どうろ が とても こんでいます ね。 じゅぎょう に まにあいます か。 ケンジ: このまま バス に のって いたら、 じゅっぷん くらい ちこく する かもしれません。 えき まで はしった ほうがいい です ね。",
        id: "Taro: Kenji, jalanan pagi sangat macet ya. Apakah sempat mengejar kelas? | Kenji: Kalau terus naik bus begini, mungkin saja terlambat sekitar sepuluh menit. Sebaiknya lari sampai stasiun ya.",
        slots: [
          { target: "遅刻 する", opts: ["遅刻する|ちこくする", "遅刻します|ちこくします", "遅刻して|ちこくして", "遅刻しよう|ちこくしよう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "走った", opts: ["走る|はしる", "走って|はしって", "走った|はしった", "走ろう|はしろう"] }
        ],
        u: "遅刻 する かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja terlambat"
      }),
      buildN4Item({
        jp: "さくら: ブディさん、 お菓子作り は 初めて な んです ね。 ユミ: はい、 でも 少し 砂糖 を 入れすぎた ので、 甘すぎる かもしれません。 失敗 した かもしれない と 思って います。",
        ro: "さくら: ブディさん、 おかしづくり は はじめて な んです ね。 ユミ: はい、 でも すこし さとう を いれすぎた ので、 あますぎる かもしれません。 しっぱい した かもしれない と おもって います。",
        id: "Sakura: Budi, membuat kue baru pertama kali ya. | Yumi: Ya, tapi karena saya memasukkan gula terlalu banyak, mungkin saja terlalu manis. Saya berpikir mungkin saja gagal.",
        slots: [
          { target: "甘すぎる", opts: ["甘い|あまい", "甘すぎる|あますぎる", "甘くて|あまくて", "甘かった|あまかった"] },
          { target: "失敗 した", opts: ["失敗する|しっぱいする", "失敗して|しっぱいして", "失敗した|しっぱいした", "失敗しよう|しっぱいしよう"] },
          { target: "かもしれない", opts: ["かもしれない|かもしれない", "ほしい|ほしい", "つもり|つもり", "みよう|みよう"] }
        ],
        u: "失敗 した かもしれない と 思って います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Saya berpikir mungkin saja gagal"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 さっき 提出 した レポート の 数字 が 少し 変 です よ。 リナ: えっ、 本当 です か！ もしかしたら、 大事 な 計算 を 間違えた かもしれません。 すぐ 確認 して みます。",
        ro: "ブディ: リナさん、 さっき ていしゅつ した レポート の すうじ が すこし へん です よ。 リナ: えっ、 ほんとう です か！ もしかしたら、 だいじ な けいさん を まちがえた かもしれません。 すぐ かくにん して みます。",
        id: "Budi: Rina, angka di laporan yang baru diserahkan tadi agak aneh lho. | Rina: Hah, benarkah! Jangan-jangan saya salah menghitung hitungan penting. Segera saya coba periksa.",
        slots: [
          { target: "変 です", opts: ["変|へん", "変な|へんな", "変で|へんで", "変です|へんです"] },
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "間違えた", opts: ["間違える|まちがえる", "間違えて|まちがえて", "間違えた|まちがえた", "間違えよう|まちがえよう"] }
        ],
        u: "大事 な 計算 を 間違えた かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya salah menghitung hitungan penting"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ケンジ: ブディさん、 明後日 の 試験 の 日、 雪 が 降る でしょう か。 ブディ: さあ、 ここ は あまり 降らない 場所 です が、 少し 寒い かもしれません ね。",
        ro: "ケンジ: ブディさん、 あさって の しけん の ひ、 ゆき が ふる でしょう か。 ブディ: さあ、 ここ は あまり ふらない ばしょ です が、 すこし さむい かもしれません ね。",
        id: "Kenji: Budi, pada hari ujian lusa apakah salju akan turun? | Budi: Entahlah, di sini tempat yang jarang turun salju sih, tapi mungkin saja agak dingin ya.",
        slots: [
          { target: "降る", opts: ["降る|ふる", "降ります|ふります", "降って|ふって", "降ろう|ふろう"] },
          { target: "寒い", opts: ["寒い|さむい", "寒く|さむく", "寒くて|さむくて", "寒いだ|さむいだ"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "少し 寒い かもしれません ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja agak dingin ya"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 さっき 電話 が かかって きました が、 出られません でした。 リナ: ひょっとしたら、 新しい 上司 から の 大切 な 連絡 だった かもしれません よ。",
        ro: "タロウ: リナさん、 さっき でんわ が かかって きました が、 でられません でした。 リナ: ひょっとしたら、 あたらしい じょうし から の たいせつ な れんらく だった かもしれません よ。",
        id: "Taro: Rina, tadi ada telepon masuk tetapi saya tidak sempat mengangkatnya. | Rina: Jangan-jangan itu adalah kabar penting dari atasan baru lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "大切 な", opts: ["大切|たいせつ", "大切な|たいせつな", "大切で|たいせつで", "大切だ|たいせつだ"] },
          { target: "だった", opts: ["だ|だ", "です|です", "だった|だった", "でした|でした"] }
        ],
        u: "新しい 上司 から の 大切 な 連絡 だった かもしれません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "itu adalah kabar penting dari atasan baru lho"
      }),
      buildN4Item({
        jp: "アユ: ユミさん、 友達 の さくらさん が まだ レストラン に 来ません ね。 ユミ: うん、 もしかしたら 道 を 間違えた かもしれません。 電話 を かけて みましょう。",
        ro: "アユ: ユミさん、 ともだち の さくらさん が まだ レストラン に きません ね。 ユミ: うん、 もしかしたら みち を まちがえた かもしれません。 でんわ を かけて みましょう。",
        id: "Ayu: Yumi, teman kita Sakura belum juga datang ke restoran ya. | Yumi: Ya, jangan-jangan dia salah jalan. Mari kita coba meneleponnya.",
        slots: [
          { target: "間違えた", opts: ["間違える|まちがえる", "間違えて|まちがえて", "間違えた|まちがえた", "間違えよう|まちがえよう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "かけて", opts: ["かける|かける", "かけて|かけて", "かけた|かけた", "かけよう|かけよう"] }
        ],
        u: "もしかしたら 道 を 間違えた かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jangan-jangan dia salah jalan"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 田中さん は 今夜 も 残業 する でしょう か。 シタ: さあ、 明日 家族 と 旅行 に 行く らしい です から、 今夜 は 残業 しない かもしれません。",
        ro: "ブディ: シタさん、 たなかさん は こんや も ざんぎょう する でしょう か。 シタ: さあ、 あした かぞく と りょこう に いく らしい です から、 こんや は ざんぎょう しない かもしれません。",
        id: "Budi: Sita, apakah Mas Tanaka malam ini juga akan lembur? | Sita: Entahlah, karena kabarnya besok dia pergi berwisata bersama keluarga, mungkin saja malam ini tidak lembur.",
        slots: [
          { target: "行く", opts: ["行く|いく", "行きます|いきます", "行って|いって", "行こう|いこう"] },
          { target: "しない", opts: ["する|する", "しない|しない", "した|した", "しよう|しよう"] },
          { target: "かもしれません", opts: ["かもしれません|かもしれません", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "今夜 は 残業 しない かもしれません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mungkin saja malam ini tidak lembur"
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 この 本 は とても 厚くて 漢字 が 多い です が、 読めます か。 リナ: 少し 難しい かもしれません が、 辞書 を 使いながら 読んで みます。",
        ro: "ケンジ: リナさん、 この ほん は とても あつくて かんじ が おおい です が、 よめます か。 リナ: すこし むずかしい かもしれません が、 じしょ を つかいながら よんで みます。",
        id: "Kenji: Rina, buku ini sangat tebal dan kanjinya banyak, apakah kamu bisa membacanya? | Rina: Mungkin saja agak sulit, tetapi sambil memakai kamus saya coba baca.",
        slots: [
          { target: "厚くて", opts: ["厚い|あつい", "厚く|あつく", "厚くて|あつくて", "厚かった|あつかった"] },
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しいだ|むずかしいだ"] },
          { target: "読んで", opts: ["読む|よむ", "読んで|よんで", "読んだ|よんだ", "読もう|よもう"] }
        ],
        u: "少し 難しい かもしれません が",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Mungkin saja agak sulit, tetapi"
      })
    ],

    tips: [
      {
        title: "1. Tingkat Keyakinan & Bentuk Biasa: かもしれません (N4-010)",
        content: "Menunjukkan perkiraan/kemungkinan di masa depan atau lampau meski peluangnya tidak terlalu besar ('mungkin saja', seperti 'might'):\n\n• Skala keyakinan: かもしれません (mungkin) < でしょう (kemungkinan besar) < ちがいありません (yakin).\n• Sambungan Bentuk Biasa:\n  - KK: 降る / 来ない / 会った + かもしれません\n  - KS-i: 痛い / 痛くない / 痛かった + かもしれません\n  - Bentuk kasualnya adalah かもしれない."
      },
      {
        title: "2. KS-na & KB: Non-Lampau Tanpa 'だ', Lampau Pakai 'だった'",
        content: "Aturan sambungan KS-na dan Kata Benda sangat penting diperhatikan:\n\n• Non-lampau (hilangkan だ):\n  - 大切だ ❌ → 大切かもしれません ⭕\n  - あの人だ ❌ → あの人かもしれません ⭕\n• Lampau (tetap memakai だった):\n  - 彼女は幸せだったかもしれません (Mungkin saja waktu itu dia bahagia).\n  - 大切な連絡だったかもしれません (Mungkin saja itu kabar penting)."
      },
      {
        title: "3. Kata Keterangan: もしかしたら vs ひょっとしたら",
        content: "Keduanya berarti 'jangan-jangan' dan sering muncul bersama 〜かもしれません:\n\n• もしかしたら、かぜをひいたかもしれません (Jangan-jangan masuk angin).\n• ひょっとしたら、彼はインドネシアに帰らないかもしれません (Jangan-jangan dia tidak pulang ke Indonesia).\n*Catatan: ひょっとしたら lebih bernuansa kaget/terkejut terhadap kemungkinan di luar perkiraan pembicara."
      }
    ]
  },

  day8: {
    hafalan: [
      { k: "そうです", r: "そうです", a: "kelihatannya / rupanya (dugaan dari penglihatan atau gejala)" },
      { k: "よさそうです", r: "よさそうです", a: "kelihatannya bagus (pengecualian dari いい)" },
      { k: "そうな", r: "そうな", a: "yang kelihatannya ... (pewatas kata benda)" },
      { k: "そうに", r: "そうに", a: "dengan kelihatan ... (pewatas kata kerja)" },
      { k: "なさそうです", r: "なさそうです", a: "kelihatannya tidak ... (bentuk negatif そうです)" },
      { k: "そうにもありません", r: "そうにもありません", a: "sama sekali tidak ada tanda-tanda akan ..." },
      { k: "そうではありません", r: "そうではありません", a: "kelihatannya tidak ... (menyangkal kesan sifat)" },
      { k: "堤防", r: "ていぼう", a: "tanggul" },
      { k: "決壊します", r: "けっかいします", a: "jebol / bobol (tanggul)" },
      { k: "生まれます", r: "うまれます", a: "lahir" },
      { k: "泣きます", r: "なきます", a: "menangis" },
      { k: "悲しい", r: "かなしい", a: "sedih (KS-i)" },
      { k: "バラド", r: "バラド", a: "balado (masakan pedas Indonesia)" },
      { k: "かしこい", r: "かしこい", a: "pintar / cerdas (KS-i)" },
      { k: "親切", r: "しんせつ", a: "ramah / baik hati (KS-na)" },
      { k: "おもしろい", r: "おもしろい", a: "menarik / seru (KS-i)" },
      { k: "辞書", r: "じしょ", a: "kamus" },
      { k: "かわいい", r: "かわいい", a: "imut / lucu (KS-i)" },
      { k: "美しい", r: "うつくしい", a: "indah / cantik (KS-i)" },
      { k: "働きます", r: "はたらきます", a: "bekerja" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 外 の 空 が 急 に 暗く なって、 冷たい 風 も 吹いて きました よ。 ケンジ: 本当 だ ね。 今 にも 雨 が 降り そうです。 ブディ: 洗濯物 を 早く 取り込んだ ほうがいい です ね。",
        ro: "ブディ: ケンジさん、 そと の そら が きゅう に くらく なって、 つめたい かぜ も ふいて きました よ。 ケンジ: ほんとう だ ね。 いま にも あめ が ふり そうです。 ブディ: せんたくもの を はやく とりこんだ ほうがいい です ね。",
        id: "Budi: Kenji, langit di luar tiba-tiba menjadi gelap dan angin dingin juga mulai bertiup lho. | Kenji: Benar ya. Sebentar lagi rupanya mau hujan. | Budi: Sebaiknya segera memasukkan jemuran ya.",
        slots: [
          { target: "冷たい", opts: ["冷たい|つめたい", "冷たく|つめたく", "冷たくて|つめたくて", "冷たかった|つめたかった"] },
          { target: "降り", opts: ["降る|ふる", "降り|ふり", "降って|ふって", "降った|ふった"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "雨 が 降り そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya mau hujan"
      }),
      buildN4Item({
        jp: "リナ: タロウさん、 ニュース を 見ました か。 昨日 から 大雨 が 続いて 川 の 水 が 増えています。 タロウ: ええ、 とても 危険 な 状態 です ね。 堤防 が 決壊 し そうです。 リナ: 近く の 人 に 早く 避難 して ほしい です。",
        ro: "リナ: タロウさん、 ニュース を みました か。 きのう から おおあめ が つづいて かわ の みず が ふえています。 タロウ: ええ、 とても きけん な じょうたい です ね。 ていぼう が けっかい し そうです。 リナ: ちかく の ひと に はやく ひなん して ほしい です。",
        id: "Rina: Taro, apakah kamu sudah melihat berita? Sejak kemarin hujan lebat berlanjut dan air sungai bertambah. | Taro: Ya, keadaan yang sangat berbahaya ya. Rupanya tanggul mau bobol. | Rina: Saya ingin warga sekitar segera mengungsi.",
        slots: [
          { target: "危険 な", opts: ["危険|きけん", "危険な|きけんな", "危険で|きけんで", "危険だ|きけんだ"] },
          { target: "し", opts: ["する|する", "し|し", "して|して", "した|した"] },
          { target: "避難 して", opts: ["避難する|ひなんする", "避難し|ひなんし", "避難して|ひなんして", "避難した|ひなんした"] }
        ],
        u: "堤防 が 決壊 し そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Rupanya tanggul mau bobol"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 お姉さん は もう すぐ お母さん に なる んです ね。 ユミ: はい、 おなか も 大きく なって、 今週 中 に も 子供 が 生まれ そうです。 さくら: 元気 な 赤ちゃん だ と いい です ね！",
        ro: "さくら: ユミさん、 おねえさん は もう すぐ おかあさん に なる んです ね。 ユミ: はい、 おなか も おおきく なって、 こんしゅう じゅう に も こども が うまれ そうです。 さくら: げんき な あかちゃん だ と いい です ね！",
        id: "Sakura: Yumi, kakak perempuanmu sebentar lagi akan menjadi ibu ya. | Yumi: Ya, perutnya juga sudah membesar, rupanya bayi mau lahir dalam minggu ini juga. | Sakura: Semoga bayinya sehat ya!",
        slots: [
          { target: "大きく", opts: ["大きい|おおきい", "大きく|おおきく", "大きくて|おおきくて", "大きかった|おおきかった"] },
          { target: "生まれ", opts: ["生まれる|うまれる", "生まれ|うまれ", "生まれて|うまれて", "生まれた|うまれた"] },
          { target: "元気 な", opts: ["元気|げんき", "元気な|げんきな", "元気で|げんきで", "元気だ|げんきだ"] }
        ],
        u: "子供 が 生まれ そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya bayi mau lahir"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 今朝 から とても 嬉しそう です ね。 何 か ありました か。 シタ: わかります か？ 朝 きれい な 花 を 見つけた ので、 今日 は いい こと が あり そうです。",
        ro: "アユ: シタさん、 けさ から とても うれしそう です ね。 なに か ありました か。 シタ: わかります か？ あさ きれい な はな を みつけた ので、 きょう は いい こと が あり そうです。",
        id: "Ayu: Sita, sejak pagi kamu tampak sangat senang ya. Ada sesuatu? | Sita: Terlihat ya? Karena pagi tadi menemukan bunga yang indah, rupanya suatu hal yang baik akan terjadi hari ini.",
        slots: [
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "あり", opts: ["ある|ある", "あり|あり", "あって|あって", "あった|あった"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "今日 は いい こと が あり そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya suatu hal yang baik akan terjadi hari ini"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今度 の 発表 の やり方 が 少し 難しい ですね。 ケンジ: よく 説明 を 聞いて みたら、 そんな に 複雑 ではありません よ。 ブディ: 本当 です ね！ 練習 すれば、 私 も でき そうです。",
        ro: "ブディ: ケンジさん、 こんど の はっぴょう の やりかた が すこし むずかしい ですね。 ケンジ: よく せつめい を きいて みたら、 そんな に ふくざつ ではありません よ。 ブディ: ほんとう です ね！ れんしゅう すれば、 わたし も でき そうです。",
        id: "Budi: Kenji, cara presentasi nanti agak sulit ya. | Kenji: Setelah mencoba mendengarkan penjelasannya baik-baik, tidak begitu rumit kok. | Budi: Benar ya! Kalau berlatih, rupanya saya juga bisa.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "でき", opts: ["できる|できる", "でき|でき", "できて|できて", "できた|できた"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "私 も でき そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya saya juga bisa"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 さっき とても 悲しい 映画 を 見ました ね。 ユミ: ええ、 最後 の シーン を 思い出す と、 悲しくて 泣き そうです。 リナ: ハンカチ を 貸して あげましょう か。",
        ro: "リナ: ユミさん、 さっき とても かなしい えいが を みました ね。 ユミ: ええ、 さいご の シーン を おもいだす と、 かなしくて なき そうです。 リナ: ハンカチ を かして あげましょう か。",
        id: "Rina: Yumi, tadi kita menonton film yang sangat sedih ya. | Yumi: Ya, kalau teringat adegan terakhirnya, saya hampir menangis karena sedih. | Rina: Bagaimana kalau saya pinjamkan saputangan?",
        slots: [
          { target: "悲しい", opts: ["悲しい|かなしい", "悲しく|かなしく", "悲しくて|かなしくて", "悲しかった|かなしかった"] },
          { target: "悲しくて", opts: ["悲しい|かなしい", "悲しく|かなしく", "悲しくて|かなしくて", "悲しかった|かなしかった"] },
          { target: "泣き", opts: ["泣く|なく", "泣き|なき", "泣いて|ないて", "泣いた|ないた"] }
        ],
        u: "悲しくて 泣き そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya hampir menangis karena sedih"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 あの デパート の ガラス の 中 に ある 服 を 見て ください。 ユミ: わあ、 デザイン が とても 上品 です ね。 あの 服 は 高 そうです。 さくら: ちょっと 値段 を 見て みましょう。",
        ro: "さくら: ユミさん、 あの デパート の ガラス の なか に ある ふく を みて ください。 ユミ: わあ、 デザイン が とても じょうひん です ね。 あの ふく は たか そうです。 さくら: ちょっと ねだん を みて みましょう。",
        id: "Sakura: Yumi, tolong lihat baju yang ada di dalam kaca toserba itu. | Yumi: Wah, desainnya sangat elegan ya. Kelihatannya baju itu mahal. | Sakura: Mari kita coba lihat harganya sebentar.",
        slots: [
          { target: "上品 です", opts: ["上品|じょうひん", "上品な|じょうひんな", "上品で|じょうひんで", "上品です|じょうひんです"] },
          { target: "高", opts: ["高い|たかい", "高|たか", "高く|たかく", "高くて|たかくて"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "みます|みます", "つもりです|つもりです"] }
        ],
        u: "あの 服 は 高 そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Kelihatannya baju itu mahal"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 この 赤い インドネシア 料理 は 何 です か。 ブディ: 卵 や 鶏肉 の バラド です よ。 ケンジ: わあ、 真っ赤 です ね！ この バラド は 辛 そうです。 一口 食べて みます。",
        ro: "ケンジ: ブディさん、 この あかい インドネシア りょうり は なに です か。 ブディ: たまご や とりにく の バラド です よ。 ケンジ: わあ、 まっか です ね！ この バラド は から そうです。 ひとくち たべて みます。",
        id: "Kenji: Budi, masakan Indonesia yang merah ini apa? | Budi: Ini balado telur dan ayam lho. | Kenji: Wah, merah sekali ya! Kelihatannya balado ini pedas. Saya coba makan sesuap.",
        slots: [
          { target: "赤い", opts: ["赤い|あかい", "赤く|あかく", "赤くて|あかくて", "赤かった|あかかった"] },
          { target: "辛", opts: ["辛い|からい", "辛|から", "辛く|からく", "辛くて|からくて"] },
          { target: "食べて", opts: ["食べる|たべる", "食べ|たべ", "食べて|たべて", "食べた|たべた"] }
        ],
        u: "この バラド は 辛 そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Kelihatannya balado ini pedas"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 その 棚 に ある 本 は おもしろい です か。 ケンジ: まだ 読んで いません が、 表紙 の 絵 が 素敵 です よ。 この 本 は おもしろ そうです。 タロウ: 借りて 読んで みたら いい です よ。",
        ro: "タロウ: ケンジさん、 その たな に ある ほん は おもしろい です か。 ケンジ: まだ よんで いません が、 ひょうし の え が すてき です よ。 この ほん は おもしろ そうです。 タロウ: かりて よんで みたら いい です よ。",
        id: "Taro: Kenji, apakah buku yang ada di rak itu menarik? | Kenji: Saya belum membacanya sih, tapi gambar sampulnya bagus lho. Rupanya buku ini menarik. | Taro: Sebaiknya kamu pinjam dan coba baca saja.",
        slots: [
          { target: "おもしろい", opts: ["おもしろい|おもしろい", "おもしろ|おもしろ", "おもしろく|おもしろく", "おもしろくて|おもしろくて"] },
          { target: "おもしろ", opts: ["おもしろい|おもしろい", "おもしろ|おもしろ", "おもしろく|おもしろく", "おもしろかった|おもしろかった"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "この 本 は おもしろ そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Rupanya buku ini menarik"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 昨日 入った 新入社員 の 人、 とても かしこい みたい です ね。 シタ: ええ、 あの 人 は かしこ そうです よ。 それに、 いつも 笑顔 で 彼女 は 親切 そうです。",
        ro: "ブディ: シタさん、 きのう はいった しんにゅうしゃいん の ひと、 とても かしこい みたい です ね。 シタ: ええ、 あの ひと は かしこ そうです よ。 それに、 いつも えがお で かのじょ は しんせつ そうです。",
        id: "Budi: Sita, karyawan baru yang masuk kemarin tampaknya sangat pintar ya. | Sita: Ya, rupanya orang itu pintar lho. Selain itu, selalu tersenyum sehingga rupanya dia ramah.",
        slots: [
          { target: "かしこ", opts: ["かしこい|かしこい", "かしこ|かしこ", "かしこく|かしこく", "かしこかった|かしこかった"] },
          { target: "親切", opts: ["親切|しんせつ", "親切な|しんせつな", "親切だ|しんせつだ", "親切で|しんせつで"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "彼女 は 親切 そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya dia ramah"
      }),
      buildN4Item({
        jp: "アユ: ブディさん、 箱 が とても 重くて 量 も 多い です ね。 ブディ: ええ、 この 仕事 は 大変 そうです が、 みんな で 手伝えば すぐ 終わる でしょう。 アユ: じゃあ、 私 も 手伝います。",
        ro: "アユ: ブディさん、 はこ が とても おもくて りょう も おおい です ね。 ブディ: ええ、 この しごと は たいへん そうです が、 みんな で てつだえば すぐ おわる でしょう。 アユ: じゃあ、 わたし も てつだいます。",
        id: "Ayu: Budi, kotaknya sangat berat dan jumlahnya juga banyak ya. | Budi: Ya, rupanya pekerjaan ini berat, tetapi kalau semua membantu pasti akan segera selesai. | Ayu: Kalau begitu, saya juga ikut membantu.",
        slots: [
          { target: "重くて", opts: ["重い|おもい", "重く|おもく", "重くて|おもくて", "重かった|おもかった"] },
          { target: "大変", opts: ["大変|たいへん", "大変だ|たいへんだ", "大変な|たいへんな", "大変で|たいへんで"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "この 仕事 は 大変 そうです",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya pekerjaan ini berat"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 どの 日本語 の 辞書 を 買ったら いい です か。 ケンジ: これ を 見て ください。 説明 が 丁寧 で 例文 も 多い から、 この 辞書 は とても よさ そうです よ。",
        ro: "タロウ: ケンジさん、 どの にほんご の じしょ を かったら いい です か。 ケンジ: これ を みて ください。 せつめい が ていねい で れいぶん も おおい から、 この じしょ は とても よさ そうです よ。",
        id: "Taro: Kenji, sebaiknya saya membeli kamus bahasa Jepang yang mana? | Kenji: Tolong lihat ini. Karena penjelasannya teliti dan contoh kalimatnya juga banyak, rupanya kamus ini sangat bagus lho.",
        slots: [
          { target: "買ったら", opts: ["買う|かう", "買って|かって", "買った|かった", "買ったら|かったら"] },
          { target: "丁寧 で", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧で|ていねいで", "丁寧だ|ていねいだ"] },
          { target: "よさ そうです", opts: ["いいそうです|いいそうです", "よさそうです|よさそうです", "よくそうです|よくそうです", "よかったそうです|よかったそうです"] }
        ],
        u: "この 辞書 は とても よさ そうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya kamus ini sangat bagus lho"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 昨日 デパート で 彼女 を 見かけました よ。 高 そうな 服 を 着て いました。 さくら: 本当 です か。 きっと 特別 な パーティー に 行く ところ だった ん でしょう。",
        ro: "ゆみ: さくらさん、 きのう デパート で かのじょ を みかけました よ。 たか そうな ふく を きて いました。 さくら: ほんとう です か。 きっと とくべつ な パーティー に いく ところ だった ん でしょう。",
        id: "Yumi: Sakura, kemarin saya melihat dia di toserba lho. Dia memakai baju yang kelihatannya mahal. | Sakura: Benarkah? Pasti saat itu dia mau pergi ke pesta spesial ya.",
        slots: [
          { target: "高", opts: ["高い|たかい", "高|たか", "高く|たかく", "高くて|たかくて"] },
          { target: "そうな", opts: ["そう|そう", "そうな|そうな", "そうに|そうに", "そうだ|そうだ"] },
          { target: "特別 な", opts: ["特別|とくべつ", "特別な|とくべつな", "特別で|とくべつで", "特別だ|とくべつだ"] }
        ],
        u: "高 そうな 服 を 着て いました。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Dia memakai baju yang kelihatannya mahal"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 あちら の テーブル に 座って いる 女の子 を 見て ください。 ケンジ: うん、 彼女 は いつも おいし そうに 食べます ね。 見ている こちら まで おなか が すきます。",
        ro: "ブディ: ケンジさん、 あちら の テーブル に すわって いる おんなのこ を みて ください。 ケンジ: うん、 かのじょ は いつも おいし そうに たべます ね。 みている こちら まで おなか が すきます。",
        id: "Budi: Kenji, tolong lihat anak perempuan yang sedang duduk di meja sana. | Kenji: Ya, dia makan selalu terlihat enak ya. Kita yang melihat di sini ikut lapar jadinya.",
        slots: [
          { target: "おいし", opts: ["おいしい|おいしい", "おいし|おいし", "おいしく|おいしく", "おいしくて|おいしくて"] },
          { target: "そうに", opts: ["そう|そう", "そうな|そうな", "そうに|そうに", "そうで|そうで"] },
          { target: "食べます", opts: ["食べる|たべる", "食べて|たべて", "食べます|たべます", "食べよう|たべよう"] }
        ],
        u: "いつも おいし そうに 食べます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "makan selalu terlihat enak ya"
      }),
      buildN4Item({
        jp: "シタ: アユさん、 田中さん は さっき から ずっと 難しい 顔 を して います ね。 アユ: ええ、 締切 が 近い から、 彼 は 大変 そうに 働きます ね。 後 で お茶 でも 持って 行って あげましょう。",
        ro: "シタ: アユさん、 たなかさん は さっき から ずっと むずかしい かお を して います ね。 アユ: ええ、 しめきり が ちかい から、 かれ は たいへん そうに はたらきます ね。 あと で おちゃ でも もって いって あげましょう。",
        id: "Sita: Ayu, Mas Tanaka sejak tadi terus berwajah serius ya. | Ayu: Ya, karena tenggat waktunya sudah dekat, dia bekerja dengan kelihatan berat ya. Nanti mari kita bawakan teh untuknya.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "大変", opts: ["大変|たいへん", "大変だ|たいへんだ", "大変な|たいへんな", "大変で|たいへんで"] },
          { target: "そうに", opts: ["そう|そう", "そうな|そうな", "そうに|そうに", "そうで|そうで"] }
        ],
        u: "彼 は 大変 そうに 働きます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia bekerja dengan kelihatan berat ya"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 この 猫 は 本当 に かわいい です ね！ でも 「かわいいそうです」 とは 言いません か。 ユミ: いいえ、 目 で 見て わかる から、 そのまま かわいい です と 言う の が 正しい です。 この 山 の 景色 も 美しい です と 言います よ。",
        ro: "リナ: ユミさん、 この ねこ は ほんとう に かわいい です ね！ でも 「かわいいそうです」 とは いいません か。 ユミ: いいえ、 め で みて わかる から、 そのまま かわいい です と いう の が ただしい です。 この やま の けしき も うつくしい です と いいます よ。",
        id: "Rina: Yumi, kucing ini benar-benar imut ya! Tapi apakah tidak dibilang 'kawaii soo desu'? | Yumi: Tidak, karena sudah jelas dilihat oleh mata, berkata 'kawaii desu' apa adanya yang benar. Pemandangan gunung ini juga disebut 'utsukushii desu' lho.",
        slots: [
          { target: "かわいい です", opts: ["かわいいです|かわいいです", "かわいそうです|かわいそうです", "かわいくそうです|かわいくそうです", "かわいいそうです|かわいいそうです"] },
          { target: "正しい です", opts: ["正しい|ただしい", "正しく|ただしく", "正しいです|ただしいです", "正しそうです|ただしそうです"] },
          { target: "美しい です", opts: ["美しいです|うつくしいです", "美しそうです|うつくしそうです", "美しくそうです|うつくしくそうです", "美しいそうです|うつくしいそうです"] }
        ],
        u: "そのまま かわいい です と 言う の が 正しい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berkata 'kawaii desu' apa adanya yang benar"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 外 は 少し 曇って いる けど、 午後 は 雨 が 降る か な。 ケンジ: いや、 雲 が だんだん 白く なって きた から、 今日 は 雨 が 降らなさ そうです よ。",
        ro: "タロウ: ケンジ、 そと は すこし くもって いる けど、 ごご は あめ が ふる か な。 ケンジ: いや、 くも が だんだん しろく なって きた から、 きょう は あめ が ふらなさ そうです よ。",
        id: "Taro: Kenji, di luar agak mendung sih, tapi sore nanti kira-kira hujan turun tidak ya. | Kenji: Tidak, karena awannya berangsur-angsur menjadi putih, rupanya hari ini tidak mau hujan lho.",
        slots: [
          { target: "白く", opts: ["白い|しろい", "白く|しろく", "白くて|しろくて", "白かった|しろかった"] },
          { target: "降らなさ", opts: ["降る|ふる", "降り|ふり", "降らなさ|ふらなさ", "降った|ふった"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "今日 は 雨 が 降らなさ そうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya hari ini tidak mau hujan lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 天気予報 では 午後 に 雨 が 降る と 言って いました ね。 シタ: ええ、 でも 今 は 青空 が 見えて いて、 雨 が 降り そうにも ありません ね。 ブディ: じゃあ、 傘 は いらない かもしれません。",
        ro: "ブディ: シタさん、 てんきよほう では ごご に あめ が ふる と いって いました ね。 シタ: ええ、 でも いま は あおぞら が みえて いて、 あめ が ふり そうにも ありません ね。 ブディ: じゃあ、 かさ は いらない かもしれません。",
        id: "Budi: Sita, di ramalan cuaca tadi dibilang sore akan turun hujan ya. | Sita: Ya, tetapi sekarang langit biru terlihat sehingga rupanya tidak mau hujan sama sekali ya. | Budi: Kalau begitu, mungkin payung tidak diperlukan.",
        slots: [
          { target: "降る", opts: ["降る|ふる", "降り|ふり", "降って|ふって", "降った|ふった"] },
          { target: "降り", opts: ["降る|ふる", "降り|ふり", "降って|ふって", "降らない|ふらない"] },
          { target: "そうにも ありません", opts: ["そうです|そうです", "そうにもありません|そうにもありません", "そうではありません|そうではありません", "ほしいです|ほしいです"] }
        ],
        u: "雨 が 降り そうにも ありません ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya tidak mau hujan sama sekali ya"
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 その 古い 本 は もう 読み終わりました か。 リナ: いいえ、 まだ 十ページ しか 読んで いません。 絵 も なくて、 この 本 は おもしろく なさ そうです。 ケンジ: そう です か、 残念 です ね。",
        ro: "ケンジ: リナさん、 その ふるい ほん は もう よみおわりました か。 リナ: いいえ、 まだ じゅうページ しか よんで いません。 え も なくて、 この ほん は おもしろく なさ そうです。 ケンジ: そう です か、 ざんねん です ね。",
        id: "Kenji: Rina, apakah buku tua itu sudah selesai dibaca? | Rina: Belum, baru membaca sepuluh halaman saja. Gambarnya juga tidak ada, rupanya buku ini tidak menarik. | Kenji: Begitu ya, sayang sekali ya.",
        slots: [
          { target: "古い", opts: ["古い|ふるい", "古く|ふるく", "古くて|ふるくて", "古かった|ふるかった"] },
          { target: "おもしろく", opts: ["おもしろい|おもしろい", "おもしろ|おもしろ", "おもしろく|おもしろく", "おもしろくて|おもしろくて"] },
          { target: "なさ そうです", opts: ["そうです|そうです", "なさそうです|なさそうです", "よさそうです|よさそうです", "ほしいです|ほしいです"] }
        ],
        u: "この 本 は おもしろく なさ そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya buku ini tidak menarik"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 今度 借りよう と 思って いる 小説 は どう です か。 タロウ: うーん、 文字 が とても 小さい から、 この 本 は おもしろ そうではありません ね。 ブディ: じゃあ、 もっと 読みやすそうな 本 を 選びましょう。",
        ro: "ブディ: タロウさん、 こんど かりよう と おもって いる しょうせつ は どう です か。 タロウ: うーん、 もじ が とても ちいさい から、 この ほん は おもしろ そうではありません ね。 ブディ: じゃあ、 もっと よみやすそうな ほん を えらびましょう。",
        id: "Budi: Taro, bagaimana novel yang bermaksud kupinjam nanti? | Taro: Hmm, karena hurufnya sangat kecil, rupanya buku ini tidak menarik ya. | Budi: Kalau begitu, mari kita pilih buku yang kelihatannya lebih mudah dibaca.",
        slots: [
          { target: "小さい", opts: ["小さい|ちいさい", "小さく|ちいさく", "小さくて|ちいさくて", "小さかった|ちいさかった"] },
          { target: "おもしろ", opts: ["おもしろい|おもしろい", "おもしろ|おもしろ", "おもしろく|おもしろく", "おもしろくて|おもしろくて"] },
          { target: "そうではありません", opts: ["そうです|そうです", "そうではありません|そうではありません", "そうにもありません|そうにもありません", "ほしいです|ほしいです"] }
        ],
        u: "この 本 は おもしろ そうではありません ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya buku ini tidak menarik ya"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "アユ: シタさん、 あの 机 の 上 に 置いて ある ケーキ を 見て ください。 シタ: わあ、 とても おいし そうな ケーキ です ね！ すぐ 買って 食べて みましょう。",
        ro: "アユ: シタさん、 あの つくえ の うえ に おいて ある ケーキ を みて ください。 シタ: わあ、 とても おいし そうな ケーキ です ね！ すぐ かって たべて みましょう。",
        id: "Ayu: Sita, tolong lihat kue yang diletakkan di atas meja itu. | Sita: Wah, kue yang kelihatannya sangat enak ya! Ayo segera beli dan coba makan.",
        slots: [
          { target: "おいし", opts: ["おいしい|おいしい", "おいし|おいし", "おいしく|おいしく", "おいしくて|おいしくて"] },
          { target: "そうな", opts: ["そう|そう", "そうな|そうな", "そうに|そうに", "そうだ|そうだ"] },
          { target: "食べて", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "とても おいし そうな ケーキ です ね！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kue yang kelihatannya sangat enak ya!"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 この カバン は 軽い し 色 も きれい です よ。 ブディ: 本当 です ね！ 毎日 大学 へ 持って 行く の に とても よさ そうです。 これ に 決めます。",
        ro: "ケンジ: ブディさん、 この カバン は かるい し いろ も きれい です よ。 ブディ: ほんとう です ね！ まいにち だいがく へ もって いく の に とても よさ そうです。 これ に きめます。",
        id: "Kenji: Budi, tas ini ringan dan warnanya juga cantik lho. | Budi: Benar ya! Kelihatannya sangat bagus untuk dibawa pergi ke kampus setiap hari. Saya putuskan pilih yang ini.",
        slots: [
          { target: "軽い", opts: ["軽い|かるい", "軽く|かるく", "軽くて|かるくて", "軽かった|かるかった"] },
          { target: "きれい です", opts: ["きれいです|きれいです", "きれいそうです|きれいそうです", "きれいな|きれいな", "きれいで|きれいで"] },
          { target: "よさ そうです", opts: ["いいそうです|いいそうです", "よさそうです|よさそうです", "よくそうです|よくそうです", "よかったそうです|よかったそうです"] }
        ],
        u: "とても よさ そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Kelihatannya sangat bagus"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 子供 たち が 公園 で 楽し そうに 遊んで います ね。 ユミ: ええ、 元気 が いっぱい で、 見ている だけ で こちら も 幸せ な 気持ち に なります。",
        ro: "さくら: ユミさん、 こども たち が こうえん で たのし そうに あそんで います ね。 ユミ: ええ、 げんき が いっぱい で、 みている だけ で こちら も しあわせ な きもち に なります。",
        id: "Sakura: Yumi, anak-anak di taman bermain dengan terlihat senang ya. | Yumi: Ya, penuh semangat sehingga melihatnya saja hati kita ikut merasa bahagia.",
        slots: [
          { target: "楽し", opts: ["楽しい|たのしい", "楽し|たのし", "楽しく|たのしく", "楽しくて|たのしくて"] },
          { target: "そうに", opts: ["そう|そう", "そうな|そうな", "そうに|そうに", "そうだ|そうだ"] },
          { target: "幸せ な", opts: ["幸せ|しあわせ", "幸せな|しあわせな", "幸せで|しあわせで", "幸せだ|しあわせだ"] }
        ],
        u: "楽し そうに 遊んで います ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermain dengan terlihat senang ya"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 午後 から 大切 な 会議 が ある から、 部長 は 今 暇 でしょう か。 ケンジ: 机 の 上 に 資料 が 山 ほど あります から、 暇 じゃ なさ そうです よ。",
        ro: "タロウ: ケンジさん、 ごご から たいせつ な かいぎ が ある から、 ぶちょう は いま ひま でしょう か。 ケンジ: つくえ の うえ に しりょう が やま ほど あります から、 ひま じゃ なさ そうです よ。",
        id: "Taro: Kenji, karena mulai siang ada rapat penting, apakah kepala departemen sekarang senggang? | Kenji: Karena di atas meja dokumennya menumpuk setinggi gunung, kelihatannya beliau tidak senggang lho.",
        slots: [
          { target: "大切 な", opts: ["大切|たいせつ", "大切な|たいせつな", "大切で|たいせつで", "大切だ|たいせつだ"] },
          { target: "暇", opts: ["暇|ひま", "暇だ|ひまだ", "暇な|ひまな", "暇で|ひまで"] },
          { target: "なさ そうです", opts: ["そうです|そうです", "なさそうです|なさそうです", "よさそうです|よさそうです", "そうにもありません|そうにもありません"] }
        ],
        u: "暇 じゃ なさ そうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kelihatannya beliau tidak senggang lho"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 さっき から 道 が 全然 動きません ね。 電車 に 間に合う でしょう か。 リナ: 前 に 事故 が あった らしくて、 この バス は まだ 動き そうにも ありません。",
        ro: "ブディ: リナさん、 さっき から みち が ぜんぜん うごきません ね。 でんしゃ に まにあう でしょう か。 リナ: まえ に じこ が あった らしくて、 この バス は まだ うごき そうにも ありません。",
        id: "Budi: Rina, sejak tadi jalannya sama sekali tidak bergerak ya. Apakah kita sempat mengejar kereta? | Rina: Kabarnya di depan ada kecelakaan, sehingga bus ini sama sekali belum ada tanda-tanda akan bergerak.",
        slots: [
          { target: "動きません", opts: ["動く|うごく", "動きます|うごきます", "動きません|うごきません", "動いて|うごいて"] },
          { target: "動き", opts: ["動く|うごく", "動き|うごき", "動いて|うごいて", "動かない|うごかない"] },
          { target: "そうにも ありません", opts: ["そうです|そうです", "そうにもありません|そうにもありません", "そうではありません|そうではありません", "ほしいです|ほしいです"] }
        ],
        u: "この バス は まだ 動き そうにも ありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bus ini sama sekali belum ada tanda-tanda akan bergerak"
      })
    ],

    tips: [
      {
        title: "1. Rumus Dugaan / Gejala: KK(Masu) / KS + そうです (N4-012)",
        content: "• KK(Bentuk Masu) + そうです → gejala / kemungkinan yang terasa akan terjadi:\n  Contoh: 雨が降りそうです (Rupanya mau hujan) / 泣きそうです (Hampir menangis).\n• KS-i(hapus i) / KS-na + そうです → dugaan/kesan dari pandangan luar:\n  Contoh: 高そうです (Kelihatannya mahal) / 親切そうです (Rupanya ramah).\n• PENGECUALIAN: いい → よさそうです (この辞書はとてもよさそうです)."
      },
      {
        title: "2. Pewatas (~そうな KB / ~そうに KK) & KS yang Dilarang",
        content: "• Menerangkan Kata Benda: pakai そうな\n  Contoh: 高そうな服を着ています / おもしろそうな本.\n• Menerangkan Kata Kerja: pakai そうに\n  Contoh: おいしそうに食べます / 大変そうに働きます.\n• HATI-HATI: Jangan tambahkan そうです pada KS yang sifatnya sudah jelas tampak langsung di mata seperti かわいい, 美しい, 赤い, きれい (cukup pakai かわいいです, きれいです)."
      },
      {
        title: "3. Bentuk Negatif dari 〜そうです",
        content: "1) Untuk Kata Kerja ('rupanya tidak akan KK'):\n   • KK(Nai hapus i) + な(さ)そうです → 雨が降らなさそうです.\n   • KK(Masu) + そうにもありません → 雨が降りそうにもありません.\n\n2) Untuk Kata Sifat ('rupanya tidak KS'):\n   • KS-i(ku) / KS-na(じゃ) + なさそうです → おもしろくなさそうです / 暇じゃなさそうです.\n   • KS + そうではありません → おもしろそうではありません."
      }
    ]
  },

  day9: {
    hafalan: [
      { k: "ようです", r: "ようです", a: "rupanya / seperti (dugaan situasi atau perumpamaan)" },
      { k: "ような", r: "ような", a: "yang seperti ... (menerangkan kata benda)" },
      { k: "ように", r: "ように", a: "seperti ... (menerangkan kata kerja / kata sifat)" },
      { k: "みたい", r: "みたい", a: "seperti / rupanya (gaya percakapan dari ようです)" },
      { k: "まるで", r: "まるで", a: "seolah-olah / benar-benar seperti" },
      { k: "性格", r: "せいかく", a: "sifat / kepribadian" },
      { k: "真面目", r: "まじめ", a: "tekun / serius (KS-na)" },
      { k: "問題", r: "もんだい", a: "soal / masalah" },
      { k: "夢", r: "ゆめ", a: "mimpi" },
      { k: "お客さん", r: "おきゃくさん", a: "tamu / pelanggan" },
      { k: "日本人", r: "にほんじん", a: "orang Jepang" },
      { k: "ホテル", r: "ホテル", a: "hotel" },
      { k: "アパートメント", r: "アパートメント", a: "apartemen" },
      { k: "ラーメン", r: "ラーメン", a: "ramen (mi Jepang)" },
      { k: "ソト", r: "ソト", a: "soto (masakan berkuah Indonesia)" },
      { k: "もう", r: "もう", a: "sudah / lagi" },
      { k: "寝ています", r: "ねています", a: "sedang tidur" },
      { k: "住んでいます", r: "すんでいます", a: "tinggal / menetap" },
      { k: "玄関", r: "げんかん", a: "pintu masuk rumah (genkan)" },
      { k: "情報", r: "じょうほう", a: "informasi" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 朝 早く ケンさん に 電話 を かけました が、 出ません ね。 ケンジ: まだ 七時 です し、 静か です から、 ケンさん は まだ 寝て いる ようです。 ブディ: 後 で また かけ直して みます。",
        ro: "ブディ: ケンジさん、 あさ はやく ケンさん に でんわ を かけました が、 でません ね。 ケンジ: まだ しちじ です し、 しずか です から、 ケンさん は まだ ねて いる ようです。 ブディ: あと で また かけなおして みます。",
        id: "Budi: Kenji, pagi-pagi saya menelepon Ken, tetapi tidak diangkat ya. | Kenji: Karena masih jam tujuh dan suasananya sepi, rupanya Ken masih sedang tidur. | Budi: Nanti saya coba menelepon ulang lagi.",
        slots: [
          { target: "静か です", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かです|しずかです"] },
          { target: "寝て いる", opts: ["寝る|ねる", "寝ている|ねている", "寝た|ねた", "寝よう|ねよう"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "ケンさん は まだ 寝て いる ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya Ken masih sedang tidur"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 もう 夜中 です が、 デウィさん の 部屋 の 電気 が まだ ついて います よ。 ユミ: もうすぐ 大事 な テスト が あります から、 デウィさん は まだ 勉強 して いる ようです。 さくら: 無理 しないで ほしい です ね。",
        ro: "さくら: ユミさん、 もう よなか です が、 デウィさん の へや の でんき が まだ ついて います よ。 ユミ: もうすぐ だいじ な テスト が あります から、 デウィさん は まだ べんきょう して いる ようです。 さくら: むり しないで ほしい です ね。",
        id: "Sakura: Yumi, sudah tengah malam, tapi lampu kamar Dewi masih menyala lho. | Yumi: Karena sebentar lagi ada ujian penting, rupanya Dewi masih sedang belajar. | Sakura: Saya harap dia tidak memaksakan diri ya.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "勉強 して いる", opts: ["勉強する|べんきょうする", "勉強している|べんきょうしている", "勉強した|べんきょうした", "勉強しよう|べんきょうしよう"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "デウィさん は まだ 勉強 して いる ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya Dewi masih sedang belajar"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 職員室 の 前 が 暗く て 先生 が いません ね。 タロウ: もう 夜 の 七時 過ぎ です から、 先生 は もう 家 に 帰った ようです。 ブディ: じゃあ、 明日 の 朝 質問 しに 来ましょう。",
        ro: "ブディ: タロウさん、 しょくいんしつ の まえ が くらく て せんせい が いません ね。 タロウ: もう よる の しちじ すぎ です から、 せんせい は もう いえ に かえった ようです。 ブディ: じゃあ、 あした の あさ しつもん しに きましょう。",
        id: "Budi: Taro, depan ruang guru gelap dan gurunya tidak ada ya. | Taro: Karena sudah lewat jam tujuh malam, rupanya guru sudah pulang ke rumah. | Budi: Kalau begitu, besok pagi ayo datang untuk bertanya.",
        slots: [
          { target: "暗く て", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗かった|くらかった"] },
          { target: "帰った", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "先生 は もう 家 に 帰った ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya guru sudah pulang ke rumah"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 さっき 玄関 の ほう から 声 と チャイム の 音 が 聞こえました よ。 シタ: ああ、 今日 の 夕方 に 来る 約束 でした から、 お客さん が 来た ようです。 アユ: すぐ 出ましょう！",
        ro: "アユ: シタさん、 さっき げんかん の ほう から こえ と チャイム の おと が きこえました よ。 シタ: ああ、 きょう の ゆうがた に くる やくそく でした から、 おきゃくさん が きた ようです。 アユ: すぐ でましょう！",
        id: "Ayu: Sita, tadi dari arah pintu masuk terdengar suara orang dan bunyi bel lho. | Sita: Ah, karena janjinya datang sore ini, rupanya tamu sudah datang. | Ayu: Ayo segera keluar!",
        slots: [
          { target: "来た", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "出ましょう", opts: ["出る|でる", "出て|でて", "出よう|でよう", "出ましょう|でましょう"] }
        ],
        u: "お客さん が 来た ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya tamu sudah datang"
      }),
      buildN4Item({
        jp: "リナ: ケンジさん、 昨日 雨 に 濡れた せい か、 ちょっと 熱 が あって 頭 も 重い です。 ケンジ: それ は いけません ね。 情報 に よる と インフルエンザ も 流行って います から、 風邪をひいた ようです よ。",
        ro: "リナ: ケンジさん、 きのう あめ に ぬれた せい か、 ちょっと ねつ が あって あたま も おもい です。 ケンジ: それ は いけません ね。 じょうほう に よる と インフルエンザ も はやって います から、 かぜをひいた ようです よ。",
        id: "Rina: Kenji, entah karena kemarin kehujanan, saya agak demam dan kepala juga terasa berat. | Kenji: Waduh itu tidak bagus ya. Menurut informasi influenza juga sedang merebak, jadi rupanya kamu sudah masuk angin lho.",
        slots: [
          { target: "重い です", opts: ["重い|おもい", "重く|おもく", "重くて|おもくて", "重いです|おもいです"] },
          { target: "風邪をひいた", opts: ["風邪をひく|かぜをひく", "風邪をひいて|かぜをひいて", "風邪をひいた|かぜをひいた", "風邪をひこう|かぜをひこう"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "風邪をひいた ようです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya kamu sudah masuk angin lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 ケンさん は さっき から ずっと ペン が 止まって います ね。 ケンジ: ええ、 この 問題 は ケンさん には 難しい ようです。 ヒント を 出して あげた ほうがいい でしょう か。",
        ro: "タロウ: ケンジさん、 ケンさん は さっき から ずっと ペン が とまって います ね。 ケンジ: ええ、 この もんだい は ケンさん には むずかしい ようです。 ヒント を だして あげた ほうがいい でしょう か。",
        id: "Taro: Kenji, sejak tadi pena Ken terus berhenti ya. | Kenji: Ya, rupanya soal ini terasa berat bagi Ken. Apakah sebaiknya kita beri petunjuk?",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しいな|むずかしいな"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "あげた", opts: ["あげる|あげる", "あげて|あげて", "あげた|あげた", "あげよう|あげよう"] }
        ],
        u: "この 問題 は ケンさん には 難しい ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya soal ini terasa berat bagi Ken"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 新しい アルバイト の 子 は いつも 時間 の 前 に 来て、 仕事 も 丁寧 です ね。 シタ: ええ、 ノート も しっかり 取って います から、 性格 は 真面目 な ようです。",
        ro: "ブディ: シタさん、 あたらしい アルバイト の こ は いつも じかん の まえ に きて、 しごと も ていねい です ね。 シタ: ええ、 ノート も しっかり とって います から、 せいかく は まじめ な ようです。",
        id: "Budi: Sita, anak pekerja paruh waktu yang baru selalu datang sebelum waktunya dan kerjanya juga teliti ya. | Sita: Ya, karena dia juga mencatat dengan baik, rupanya sifatnya tekun.",
        slots: [
          { target: "丁寧 です", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧で|ていねいで", "丁寧です|ていねいです"] },
          { target: "真面目", opts: ["真面目|まじめ", "真面目だ|まじめだ", "真面目で|まじめで", "真面目に|まじめに"] },
          { target: "な ようです", opts: ["なようです|なようです", "のようです|のようです", "だようです|だようです", "ようです|ようです"] }
        ],
        u: "性格 は 真面目 な ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya sifatnya tekun"
      }),
      buildN4Item({
        jp: "アユ: ユミさん、 あそこ で 部長 と 話して いる スーツ の 男性 は 誰 です か。 ユミ: 先週 連絡 が あった 新しい 人 です よ。 彼 が 新しい 先生 の ようです。",
        ro: "アユ: ユミさん、 あそこ で ぶちょう と はなして いる スーツ の だんせい は だれ です か。 ユミ: せんしゅう れんらく が あった あたらしい ひと です よ。 かれ が あたらしい せんせい の ようです。",
        id: "Ayu: Yumi, pria berjas yang sedang berbicara dengan kepala bagian di sana siapa ya? | Yumi: Orang baru yang ada pemberitahuannya minggu lalu lho. Rupanya dia guru baru.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "先生", opts: ["先生|せんせい", "先生だ|せんせいだ", "先生な|せんせいな", "先生で|せんせいで"] },
          { target: "の ようです", opts: ["のようです|のようです", "なようです|なようです", "だようです|だようです", "ようです|ようです"] }
        ],
        u: "彼 が 新しい 先生 の ようです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Rupanya dia guru baru"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 ブディさん の 発音 と 漢字 の 知識 は 本当 に すごい です ね。 ケンジ: ええ、 彼 は 日本語 が とても 上手 です。 まるで 日本人 の ようです ね。",
        ro: "タロウ: ケンジさん、 ブディさん の はつおん と かんじ の ちしき は ほんとう に すごい です ね。 ケンジ: ええ、 かれ は にほんご が とても じょうず です。 まるで にほんじん の ようです ね。",
        id: "Taro: Kenji, pelafalan dan pengetahuan Kanji Budi benar-benar hebat ya. | Kenji: Ya, dia sangat pintar berbahasa Jepang. Seolah-olah seperti orang Jepang ya.",
        slots: [
          { target: "上手 です", opts: ["上手|じょうず", "上手な|じょうずな", "上手で|じょうずで", "上手です|じょうずです"] },
          { target: "日本人", opts: ["日本人|にほんじん", "日本人だ|にほんじんだ", "日本人で|にほんじんで", "日本人な|にほんじんな"] },
          { target: "の ようです", opts: ["のようです|のようです", "なようです|なようです", "だようです|だようです", "ようです|ようです"] }
        ],
        u: "まるで 日本人 の ようです ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Seolah-olah seperti orang Jepang ya"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 ついに ずっと 行きたかった アメリカ に 来ました ね！ ケンジ: ええ、 景色 も きれい で 空気 も 新鮮 です。 まるで 夢 の ようです！",
        ro: "ブディ: ケンジさん、 ついに ずっと いきたかった アメリカ に きました ね！ ケンジ: ええ、 けしき も きれい で くうき も しんせん です。 まるで ゆめ の ようです！",
        id: "Budi: Kenji, akhirnya kita datang ke Amerika yang sejak dulu ingin kita kunjungi ya! | Kenji: Ya, pemandangannya indah dan udaranya juga segar. Benar-benar seperti mimpi!",
        slots: [
          { target: "きれい で", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "夢", opts: ["夢|ゆめ", "夢だ|ゆめだ", "夢な|ゆめな", "夢で|ゆめで"] },
          { target: "の ようです", opts: ["のようです|のようです", "なようです|なようです", "だようです|だようです", "ようです|ようです"] }
        ],
        u: "まるで 夢 の ようです！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Benar-benar seperti mimpi!"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 昨日 インドネシア 町 の 店 で 珍しい 麺 を 食べました よ。 ブディ: へえ、 どんな 味 でした か。 ケンジ: レモングラス の 香り が して、 ソト の ような ラーメン を 食べました。",
        ro: "ケンジ: ブディさん、 きのう インドネシア まち の みせ で めずらしい めん を たべました よ。 ブディ: へえ、 どんな あじ でした か。 ケンジ: レモングラス の かおり が して、 ソト の ような ラーメン を たべました。",
        id: "Kenji: Budi, kemarin saya makan mi yang unik di toko kota Indonesia lho. | Budi: Wah, bagaimana rasanya? | Kenji: Beraroma serai, saya makan ramen yang seperti soto.",
        slots: [
          { target: "珍しい", opts: ["珍しい|めずらしい", "珍しく|めずらしく", "珍しくて|めずらしくて", "珍しかった|めずらしかった"] },
          { target: "ような", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] },
          { target: "食べました", opts: ["食べる|たべる", "食べて|たべて", "食べました|たべました", "食べよう|たべよう"] }
        ],
        u: "ソト の ような ラーメン を 食べました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya makan ramen yang seperti soto"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 この 前 田中さん の 家 に 遊び に 行きました が、 とても 立派 でした よ。 ユミ: すごい です ね！ 彼女 は まるで ホテル の ような アパートメント に 住んで います ね。",
        ro: "さくら: ユミさん、 この まえ たなかさん の いえ に あそび に いきました が、 とても りっぱ でした よ。 ユミ: すごい です ね！ かのじょ は まるで ホテル の ような アパートメント に すんで います ね。",
        id: "Sakura: Yumi, beberapa waktu lalu saya main ke rumah Tanaka, dan rumahnya sangat megah lho. | Yumi: Hebat ya! Dia tinggal di apartemen yang seolah-olah seperti hotel ya.",
        slots: [
          { target: "立派 でした", opts: ["立派|りっぱ", "立派な|りっぱな", "立派で|りっぱで", "立派でした|りっぱでした"] },
          { target: "ような", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] },
          { target: "住んで", opts: ["住む|すむ", "住んで|すんで", "住んだ|すんだ", "住もう|すもう"] }
        ],
        u: "ホテル の ような アパートメント に 住んで います ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tinggal di apartemen yang seolah-olah seperti hotel ya"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 将来 は どんな 男性 と 結婚 したい と 思って います か。 アユ: 親切 で いつ も 話 を よく 聞いて くれる、 あなた の ような 人 と 結婚 したい です。",
        ro: "リナ: アユさん、 しょうらい は どんな だんせい と けっこん したい と おもって います か。 アユ: しんせつ で いつ も はなし を よく きいて くれる、 あなた の ような ひと と けっこん したい です。",
        id: "Rina: Ayu, di masa depan kamu berpikir ingin menikah dengan pria seperti apa? | Ayu: Saya ingin menikah dengan orang seperti Anda, yang ramah dan selalu mendengarkan cerita dengan baik.",
        slots: [
          { target: "親切 で", opts: ["親切|しんせつ", "親切な|しんせつな", "親切で|しんせつで", "親切だ|しんせつだ"] },
          { target: "ような", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] },
          { target: "結婚 したい", opts: ["結婚する|けっこんする", "結婚したい|けっこんしたい", "結婚しよう|けっこんしよう", "結婚して|けっこんして"] }
        ],
        u: "あなた の ような 人 と 結婚 したい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ingin menikah dengan orang seperti Anda"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 昨日 の 天気 は 本当 に 変わりやすかった です ね。 シタ: ええ、 朝 の 天気予報 が 伝えた ように、 今日 は 雨 でした ね。 ブディ: 傘 を 持って きて よかったです。",
        ro: "ブディ: シタさん、 きのう の てんき は ほんとう に かわりやすかった です ね。 シタ: ええ、 あさ の てんきよほう が つたえた ように、 きょう は あめ でした ね。 ブディ: かさ を もって きて よかったです。",
        id: "Budi: Sita, cuaca kemarin benar-benar mudah berubah ya. | Sita: Ya, hari ini hujan seperti disampaikan perkiraan cuaca pagi tadi ya. | Budi: Syukurlah saya membawa payung.",
        slots: [
          { target: "変わりやすかった", opts: ["変わりやすい|かわりやすい", "変わりやすく|かわりやすく", "変わりやすくて|かわりやすくて", "変わりやすかった|かわりやすかった"] },
          { target: "伝えた", opts: ["伝える|つたえる", "伝えて|つたえて", "伝えた|つたえた", "伝えよう|つたえよう"] },
          { target: "ように", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] }
        ],
        u: "天気予報 が 伝えた ように、 今日 は 雨 でした ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini hujan seperti disampaikan perkiraan cuaca"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 さっき ケン に メッセージ を 送った けど、 全然 返事 が 来ない な。 ケンジ: 部屋 の 電気 も 消えて いる から、 ケンさん は まだ 寝て いる みたいです よ。",
        ro: "タロウ: ケンジ、 さっき ケン に メッセージ を おくった けど、 ぜんぜん へんじ が こない な。 ケンジ: へや の でんき も きえて いる から、 ケンさん は まだ ねて いる みたいです よ。",
        id: "Taro: Kenji, tadi aku kirim pesan ke Ken, tapi sama sekali tidak ada balasan nih. | Kenji: Karena lampu kamarnya juga padam, rupanya Ken masih sedang tidur lho.",
        slots: [
          { target: "送った", opts: ["送る|おくる", "送って|おくって", "送った|おくった", "送ろう|おくろう"] },
          { target: "寝て いる", opts: ["寝る|ねる", "寝ている|ねている", "寝た|ねた", "寝よう|ねよう"] },
          { target: "みたいです", opts: ["みたいです|みたいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "ケンさん は まだ 寝て いる みたいです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya Ken masih sedang tidur lho"
      }),
      buildN4Item({
        jp: "ユミ: リナさん、 さっき 廊下 で 先生 を 見かけました か。 リナ: いいえ、 車 も 駐車場 に ありません から、 先生 は もう 家 に 帰った みたいです。 ユミ: じゃあ、 メール で 連絡 しましょう。",
        ro: "ゆみ: リナさん、 さっき ろうか で せんせい を みかけました か。 リナ: いいえ、 くるま も ちゅうしゃじょう に ありません から、 せんせい は もう いえ に かえった みたいです。 ゆみ: じゃあ、 メール で れんらく しましょう。",
        id: "Yumi: Rina, apakah tadi kamu melihat guru di lorong? | Rina: Tidak, karena mobilnya juga tidak ada di tempat parkir, rupanya guru sudah pulang ke rumah. | Yumi: Kalau begitu, mari kita hubungi lewat email.",
        slots: [
          { target: "帰った", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "みたいです", opts: ["みたいです|みたいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "連絡 しましょう", opts: ["連絡する|れんらくする", "連絡して|れんらくして", "連絡しよう|れんらくしよう", "連絡しましょう|れんらくしましょう"] }
        ],
        u: "先生 は もう 家 に 帰った みたいです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya guru sudah pulang ke rumah"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 あそこ で 学生 と 笑顔 で 話して いる 人 は 誰 です か。 ケンジ: 昨日 日本 から 着いた ばかり の 人 で、 彼 が 新しい 先生 みたいです よ。",
        ro: "ブディ: ケンジさん、 あそこ で がくせい と えがお で はなして いる ひと は だれ です か。 ケンジ: きのう にほん から ついた ばかり の ひと で、 かれ が あたらしい せんせい みたいです よ。",
        id: "Budi: Kenji, orang yang sedang berbicara sambil tersenyum bersama murid di sana siapa ya? | Kenji: Orang yang baru saja tiba dari Jepang kemarin, rupanya dia guru baru lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "先生", opts: ["先生|せんせい", "先生の|せんせいの", "先生だ|せんせいだ", "先生な|せんせいな"] },
          { target: "みたいです", opts: ["みたいです|みたいです", "のようです|のようです", "なようです|なようです", "ほしいです|ほしいです"] }
        ],
        u: "彼 が 新しい 先生 みたいです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya dia guru baru lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 留学試験 に 合格 して ついに 東京 へ 行く 日 が 来ました ね！ シタ: ええ、 ずっと 準備 して きた から、 まるで 夢 みたいです！ アユ: 体 に 気をつけて 頑張って ください。",
        ro: "アユ: シタさん、 りゅうがくしけん に ごうかく して ついに とうきょう へ いく ひ が きました ね！ シタ: ええ、 ずっと じゅんび して きた から、 まるで ゆめ みたいです！ アユ: からだ に きをつけて がんばって ください。",
        id: "Ayu: Sita, kamu lulus ujian beasiswa dan akhirnya hari berangkat ke Tokyo pun tiba ya! | Sita: Ya, karena sudah bersiap sejak lama, rasanya benar-benar seperti mimpi! | Ayu: Jaga kesehatan dan berjuanglah.",
        slots: [
          { target: "夢", opts: ["夢|ゆめ", "夢の|ゆめの", "夢だ|ゆめだ", "夢な|ゆめな"] },
          { target: "みたいです", opts: ["みたいです|みたいです", "のようです|のようです", "ほしいです|ほしいです", "つもりです|つもりです"] },
          { target: "頑張って", opts: ["頑張る|がんばる", "頑張って|がんばって", "頑張った|がんばった", "頑張ろう|がんばろう"] }
        ],
        u: "まるで 夢 みたいです！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "rasanya benar-benar seperti mimpi!"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 さっき 部長 に 聞いた 情報 だ けど、 田中さん は どんな 人 です か。 リナ: いつも 丁寧 に 仕事 を する から、 とても 真面目 みたいです よ。 ただ、 忙しい 時 は 厳しい ようです。",
        ro: "タロウ: リナさん、 さっき ぶちょう に きいた じょうほう だ けど、 たなかさん は どんな ひと です か。 リナ: いつも ていねい に しごと を する から、 とても まじめ みたいです よ。 ただ、 いそがしい とき は きびしい ようです。",
        id: "Taro: Rina, ini informasi yang kudengar dari kepala bagian tadi, Tanaka itu orang yang seperti apa? | Rina: Karena selalu bekerja dengan teliti, rupanya sangat tekun lho. Hanya saja, saat sibuk rupanya tegas.",
        slots: [
          { target: "丁寧 に", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧に|ていねいに", "丁寧で|ていねいで"] },
          { target: "真面目", opts: ["真面目|まじめ", "真面目だ|まじめだ", "真面目な|まじめな", "真面目の|まじめの"] },
          { target: "厳しい", opts: ["厳しい|きびしい", "厳しく|きびしく", "厳しくて|きびしくて", "厳しいな|きびしいな"] }
        ],
        u: "とても 真面目 みたいです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya sangat tekun lho"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 先生 が 書いた ように きれい な 漢字 を 書きたい です。 ブディ: じゃあ、 まず お手本 を よく 見て 書いて みた ほうがいい です よ。 毎日 練習 すれば できる ように なります。",
        ro: "ケンジ: ブディさん、 せんせい が かいた ように きれい な かんじ を かきたい です。 ブディ: じゃあ、 まず おてほん を よく みて かいて みた ほうがいい です よ。 まいにち れんしゅう すれば できる ように なります。",
        id: "Kenji: Budi, saya ingin menulis Kanji yang rapi seperti yang ditulis Guru. | Budi: Kalau begitu, sebaiknya pertama lihat contoh tulisan baik-baik lalu coba menulis lho. Kalau berlatih setiap hari akan menjadi bisa.",
        slots: [
          { target: "ように", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] },
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "みた", opts: ["みる|みる", "みて|みて", "みた|みた", "みよう|みよう"] }
        ],
        u: "先生 が 書いた ように きれい な 漢字 を 書きたい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ingin menulis Kanji yang rapi seperti yang ditulis Guru"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: シタさん、 昨日 駅 の 近く に 新しい レストラン が 開いた みたいです よ。 シタ: 本当 です か。 とても にぎやか な ようです から、 今度 行って みたいです。",
        ro: "ブディ: したさん、 きのう えき の ちかく に あたらしい レストラン が ひらいた みたいです よ。 シタ: ほんとう です か。 とても にぎやか な ようです から、 こんど いって みたいです。",
        id: "Budi: Sita, rupanya kemarin restoran baru buka di dekat stasiun lho. | Sita: Benarkah? Karena rupanya sangat ramai, lain kali saya ingin mencoba pergi.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "にぎやか", opts: ["にぎやか|にぎやか", "にぎやかだ|にぎやかだ", "にぎやかで|にぎやかで", "にぎやかな|にぎやかな"] },
          { target: "な ようです", opts: ["なようです|なようです", "のようです|のようです", "だようです|だようです", "ようです|ようです"] }
        ],
        u: "とても にぎやか な ようです から",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Karena rupanya sangat ramai"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 玄関 に きれい な 靴 が 置いて あります ね。 ユミ: ええ、 母 の 友達 の お客さん が 来た ようです。 お茶 を 入れて きましょう。",
        ro: "さくら: ユミさん、 げんかん に きれい な くつ が おいて あります ね。 ユミ: ええ、 はは の ともだち の おきゃくさん が きた ようです。 おちゃ を いれて きましょう。",
        id: "Sakura: Yumi, di pintu masuk rumah diletakkan sepatu yang cantik ya. | Yumi: Ya, rupanya tamu teman ibu sudah datang. Saya akan membuatkan teh dulu.",
        slots: [
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "来た", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ようです", opts: ["ようです|ようです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "お客さん が 来た ようです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya tamu teman ibu sudah datang"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 バリ の 新しい ホテル は どう でした か。 ケンジ: 部屋 が 広くて サービス も 最高 で、 まるで 王様 に なった ような 気分 でした よ。",
        ro: "タロウ: ケンジさん、 バリ の あたらしい ホテル は どう でした か。 ケンジ: へや が ひろくて サービス も さいこう で、 まるで おうさま に なった ような きぶん でした よ。",
        id: "Taro: Kenji, bagaimana hotel baru di Bali? | Kenji: Kamarnya luas dan layanannya juga terbaik, rasanya seolah-olah seperti menjadi raja lho.",
        slots: [
          { target: "広くて", opts: ["広い|ひろい", "広く|ひろく", "広くて|ひろくて", "広かった|ひろかった"] },
          { target: "なった", opts: ["なる|なる", "なって|なって", "なった|なった", "なろう|なろう"] },
          { target: "ような", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] }
        ],
        u: "まるで 王様 に なった ような 気分 でした よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rasanya seolah-olah seperti menjadi raja lho"
      }),
      buildN4Item({
        jp: "アユ: リナさん、 デウィさん が 作った あの ソト は 本当 に 美味しかった です ね。 リナ: ええ、 まるで お店 の 料理 みたいです！ 私 も 同じ ように 作って みたいです。",
        ro: "アユ: リナさん、 デウィさん が つくった あの ソト は ほんとう に おいしかった です ね。 リナ: ええ、 まるで おみせ の りょうり みたいです！ わたし も おなじ ように つくって みたいです。",
        id: "Ayu: Rina, soto yang dibuat Dewi itu benar-benar enak ya. | Rina: Ya, rasanya seolah-olah seperti masakan restoran! Saya juga ingin mencoba membuatnya dengan cara yang sama.",
        slots: [
          { target: "美味しかった", opts: ["美味しい|おいしい", "美味しく|おいしく", "美味しくて|おいしくて", "美味しかった|おいしかった"] },
          { target: "みたいです", opts: ["みたいです|みたいです", "のようです|のようです", "ほしいです|ほしいです", "つもりです|つもりです"] },
          { target: "ように", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] }
        ],
        u: "私 も 同じ ように 作って みたいです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Saya juga ingin mencoba membuatnya dengan cara yang sama"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 この 漢字 の 問題 は とても 複雑 です ね。 ケンジ: うん、 初めて 見る 人 には 難しい みたいです ね。 でも、 丁寧 に 読めば 大丈夫 です よ。",
        ro: "ブディ: ケンジさん、 この かんじ の もんだい は とても ふくざつ です ね。 ケンジ: うん、 はじめて みる ひと には むずかしい みたいです ね。 でも、 ていねい に よめば だいじょうぶ です よ。",
        id: "Budi: Kenji, soal Kanji ini sangat rumit ya. | Kenji: Ya, bagi orang yang pertama kali melihatnya rupanya sulit ya. Tetapi, kalau dibaca dengan teliti tidak apa-apa kok.",
        slots: [
          { target: "複雑 です", opts: ["複雑|ふくざつ", "複雑な|ふくざつな", "複雑で|ふくざつで", "複雑です|ふくざつです"] },
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しいな|むずかしいな"] },
          { target: "みたいです", opts: ["みたいです|みたいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "初めて 見る 人 には 難しい みたいです ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bagi orang yang pertama kali melihatnya rupanya sulit ya"
      })
    ],

    tips: [
      {
        title: "1. Dugaan Situasi: Kalimat(Biasa) + ようです vs みたいです (N4-013)",
        content: "Digunakan untuk menyatakan dugaan/perkiraan dari situasi, pengalaman, atau pengetahuan pembicara (lebih subjektif dari らしいです):\n\n• ようです = umum & cocok untuk lisan maupun tulisan.\n• みたいです = gaya percakapan/lisan (umumnya tidak dipakai pada tulisan resmi).\n\nPERHATIAN Sambungan Positif Non-Lampau:\n• ようです → KS-na + な + ようです (真面目なようです) | KB + の + ようです (先生のようです)\n• みたいです → KS-na / KB (hapus だ!) + みたいです (真面目みたいです / 先生みたいです)"
      },
      {
        title: "2. Perumpamaan & Penunjukan: ような / ように ('Seperti')",
        content: "Selain di akhir kalimat, よう berfungsi seperti KS-na untuk menyatakan perumpamaan atau penunjukan ('seperti ...'):\n\n• XXX + ような + Kata Benda:\n  ソトのようなラーメン (ramen yang seperti soto) / あなたのような人 (orang seperti Anda).\n• XXX + ように + Kata Kerja / Kata Sifat:\n  天気予報が伝えたように、今日は雨でした (Seperti disampaikan perkiraan cuaca, hari ini hujan).\n• Sering dipadukan dengan kata keterangan まるで (seolah-olah): まるで夢のようです / まるで夢みたいです."
      },
      {
        title: "3. Beda そうです (N4-012) vs ようです・みたいです (N4-013)",
        content: "• KK(Masu) / KS + そうです → dugaan langsung sekilas dari penglihatan/gejala luar TANPA mengecek atau menganalisis situasi (例: この料理は辛そうです = dari warnanya kelihatan pedas).\n• Kalimat(Biasa) + ようです / みたいです → dugaan berdasarkan informasi situasi, bukti pengamatan, atau pengalaman pembicara (例: 電気も消えているから寝ているようです = karena lampu mati & tak angkat telepon, rupanya sedang tidur)."
      }
    ]
  },

  day10: {
    hafalan: [
      { k: "らしい", r: "らしい", a: "katanya / rupanya (atau: ciri khas '... banget!')" },
      { k: "らしくない", r: "らしくない", a: "tidak seperti sifat khasnya / bukan ... banget" },
      { k: "原田さん", r: "はらださん", a: "Sdr./Pak Harada" },
      { k: "会社", r: "かいしゃ", a: "perusahaan" },
      { k: "腹切り", r: "はらきり", a: "harakiri (ritual bunuh diri samurai)" },
      { k: "けっこう", r: "けっこう", a: "lumayan / cukup" },
      { k: "真剣", r: "しんけん", a: "serius / sungguh-sungguh (KS-na)" },
      { k: "中国人", r: "ちゅうごくじん", a: "orang Tiongkok" },
      { k: "あきらめます", r: "あきらめます", a: "menyerah / putus asa / membatalkan" },
      { k: "嫌い", r: "きらい", a: "benci / tidak suka (KS-na)" },
      { k: "サンバル", r: "サンバル", a: "sambal" },
      { k: "田舎", r: "いなか", a: "kampung halaman / pedesaan" },
      { k: "バイク", r: "バイク", a: "sepeda motor" },
      { k: "寿司", r: "すし", a: "sushi" },
      { k: "インドネシア人", r: "インドネシアじん", a: "orang Indonesia" },
      { k: "男らしい", r: "おとこらしい", a: "jantan / laki-laki banget" },
      { k: "春", r: "はる", a: "musim semi" },
      { k: "失敗", r: "しっぱい", a: "kegagalan / kesalahan" },
      { k: "ニュージーランド", r: "ニュージーランド", a: "Selandia Baru (New Zealand)" },
      { k: "アグスさん", r: "アグスさん", a: "Sdr. Agus" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: シタさん、 昨日 聞いた 噂 です が、 本当 でしょう か。 シタ: 何 です か。 ブディ: 同僚 の 話 では、 原田さん が 会社 を 辞める らしい です よ。",
        ro: "ブディ: シタさん、 きのう きいた うわさ です が、 ほんとう でしょう か。 シタ: なに です か。 ブディ: どうりょう の はなし では、 はらださん が かいしゃ を やめる らしい です よ。",
        id: "Budi: Sita, ini rumor yang kudengar kemarin sih, apakah benar ya? | Sita: Apa itu? | Budi: Menurut cerita rekan sekantor, katanya Pak Harada akan berhenti bekerja dari perusahaan lho.",
        slots: [
          { target: "聞いた", opts: ["聞く|きく", "聞いて|きいて", "聞いた|きいた", "聞こう|きこう"] },
          { target: "辞める", opts: ["辞める|やめる", "辞めます|やめます", "辞めて|やめて", "辞めた|やめた"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "原田さん が 会社 を 辞める らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Pak Harada akan berhenti bekerja dari perusahaan lho"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 今日 は いい 天気 です から、 午後 も 散歩 できそう です ね。 ケンジ: いえ、 隣 の 人 が 朝 の ニュース で 聞いたらしく、 午後 から 雨 が 降る らしい です よ。",
        ro: "アユ: ケンジさん、 きょう は いい てんき です から、 ごご も さんぽ できそう です ね。 ケンジ: いえ、 となり の ひと が あさ の ニュース で きいたらしく、 ごご から あめ が ふる らしい です よ。",
        id: "Ayu: Kenji, karena hari ini cuacanya bagus, kelihatannya sore juga bisa jalan-jalan ya. | Kenji: Tidak, tetangga sepertinya mendengarnya di berita pagi, katanya hujan akan turun mulai siang lho.",
        slots: [
          { target: "いい", opts: ["いい|いい", "よく|よく", "よくて|よくて", "よかった|よかった"] },
          { target: "降る", opts: ["降る|ふる", "降ります|ふります", "降って|ふって", "降った|ふった"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "午後 から 雨 が 降る らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya hujan akan turun mulai siang lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 来週 から 始まる クラス の 話 は 聞きました か。 ユミ: ええ、 友達 の 話 に よる と、 今日 新しい 先生 が 学校 に 来る らしい です。 さくら: どんな 先生 か 楽しみ です ね。",
        ro: "さくら: ユミさん、 らいしゅう から はじまる クラス の はなし は ききました か。 ユミ: ええ、 ともだち の はなし に よる と、 きょう あたらしい せんせい が がっこう に くる らしい です。 さくら: どんな せんせい か たのしみ です ね。",
        id: "Sakura: Yumi, apakah kamu sudah mendengar kabar kelas yang mulai minggu depan? | Yumi: Ya, menurut cerita teman sekolah, katanya guru baru akan datang ke sekolah hari ini. | Sakura: Jadi tidak sabar menunggu guru seperti apa ya.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "来る", opts: ["来る|くる", "来ます|きます", "来て|きて", "来よう|こよう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "のようです|のようです", "ほしいです|ほしいです", "みます|みます"] }
        ],
        u: "今日 新しい 先生 が 学校 に 来る らしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "katanya guru baru akan datang ke sekolah hari ini"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 インターネット で 昔 の 侍 の 記事 を 読みました よ。 タロウ: どんな こと が 書いて ありました か。 ブディ: 日本人 は みんな 腹切り を する らしい です が、 本当 です か。 タロウ: いえ、 それ は 昔 の 話 で 今 は しません よ！",
        ro: "ブディ: タロウさん、 インターネット で むかし の さむらい の きじ を よみました よ。 タロウ: どんな こと が かいて ありました か。 ブディ: にほんじん は みんな はらきり を する らしい です が、 ほんとう です か。 タロウ: いえ、 それ は むかし の はなし で いま は しません よ！",
        id: "Budi: Taro, saya membaca artikel samurai zaman dulu di internet lho. | Taro: Tertulis hal seperti apa? | Budi: Katanya orang Jepang semua suka melakukan harakiri, apakah benar? | Taro: Tidak, itu cerita zaman dulu dan sekarang tidak melakukannya kok!",
        slots: [
          { target: "昔 の", opts: ["昔|むかし", "昔の|むかしの", "昔だ|むかしだ", "昔で|むかしで"] },
          { target: "する", opts: ["する|する", "します|します", "して|して", "した|した"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "日本人 は みんな 腹切り を する らしい です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Katanya orang Jepang semua suka melakukan harakiri"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 旅行 した 友達 に 世界 の 天気 に ついて 聞きました よ。 アユ: どう でした か。 リナ: インドネシア は 暑い らしい です。 でも、 ニュージーランド は 暑くない らしい です。",
        ro: "リナ: アユさん、 りょこう した ともだち に せかい の てんき に ついて ききました よ。 アユ: どう でした か。 リナ: インドネシア は あつい らしい です。 でも、 ニュージーランド は あつくない らしい です。",
        id: "Rina: Ayu, saya bertanya kepada teman yang pernah berwisata mengenai cuaca dunia lho. | Ayu: Bagaimana katanya? | Rina: Katanya Indonesia panas. Tetapi, katanya Selandia Baru tidak panas.",
        slots: [
          { target: "暑い", opts: ["暑い|あつい", "暑く|あつく", "暑いだ|あついだ", "暑かった|あつかった"] },
          { target: "暑くない", opts: ["暑い|あつい", "暑くない|あつくない", "暑くて|あつくて", "暑かった|あつかった"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "ニュージーランド は 暑くない らしい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Selandia Baru tidak panas"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 今回 の コンテスト で ケンさん は どう です か。 いつも は あまり 練習 しません よ ね。 ケンジ: いや、 彼 の 話 では、 今回 は けっこう 真剣 らしい です よ。",
        ro: "タロウ: ケンジさん、 こんかい の コンテスト で ケンさん は どう です か。 いつも は あまり れんしゅう しません よ ね。 ケンジ: いえ、 かれ の はなし では、 こんかい は けっこう しんけん らしい です よ。",
        id: "Taro: Kenji, bagaimana Ken di kontes kali ini? Biasanya dia tidak begitu berlatih kan. | Kenji: Tidak, menurut ceritanya, katanya kali ini dia lumayan serius lho.",
        slots: [
          { target: "練習 しません", opts: ["練習する|れんしゅうする", "練習しない|れんしゅうしない", "練習しません|れんしゅうしません", "練習しよう|れんしゅうしよう"] },
          { target: "真剣", opts: ["真剣|しんけん", "真剣だ|しんけんだ", "真剣な|しんけんな", "真剣で|しんけんで"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "なようです|なようです", "ほしいです|ほしいです", "みます|みます"] }
        ],
        u: "今回 は けっこう 真剣 らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya kali ini dia lumayan serius lho"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 あの 教室 で 話して いる 留学生 は どこの 国 の 人 です か。 さくら: 噂 に よる と、 彼 は 日本人 じゃない らしい です。 中国人 らしい です よ。",
        ro: "ゆみ: さくらさん、 あの きょうしつ で はなして いる りゅうがくせい は どこの くに の ひと です か。 さくら: うわさ に よる と、 かれ は にほんじん じゃない らしい です。 ちゅうごくじん らしい です よ。",
        id: "Yumi: Sakura, mahasiswa asing yang sedang berbicara di kelas itu orang negara mana? | Sakura: Menurut kabar angin, katanya dia bukan orang Jepang. Katanya dia orang Tiongkok lho.",
        slots: [
          { target: "日本人 じゃない", opts: ["日本人だ|にほんじんだ", "日本人じゃない|にほんじんじゃない", "日本人の|にほんじんの", "日本人な|にほんじんな"] },
          { target: "中国人", opts: ["中国人|ちゅうごくじん", "中国人だ|ちゅうごくじんだ", "中国人の|ちゅうごくじんの", "中国人な|ちゅうごくじんな"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "のようです|のようです", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "彼 は 日本人 じゃない らしい です。 中国人 らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dia bukan orang Jepang. Katanya dia orang Tiongkok lho"
      }),
      buildN4Item({
        jp: "ブディ: タロウ、 ケン は 最近 全然 勉強 しない し、 進学 の 話 も 避けて いる よ ね。 タロウ: うん、 あの 様子 を 見る と、 彼 は 大学 に 行く こと を あきらめた らしい よ。",
        ro: "ブディ: タロウ、 ケン は さいきん ぜんぜん べんきょう しない し、 しんがく の はなし も さけて いる よ ね。 タロウ: うん、 あの ようす を みる と、 かれ は だいがく に いく こと を あきらめた らしい よ。",
        id: "Budi: Taro, akhir-akhir ini Ken sama sekali tidak belajar dan menghindari pembicaraan tentang lanjut kuliah ya. | Taro: Ya, melihat gelagatnya itu, rupanya dia sudah menyerah untuk masuk universitas lho.",
        slots: [
          { target: "行く", opts: ["行く|いく", "行きます|いきます", "行って|いって", "行った|いった"] },
          { target: "あきらめた", opts: ["あきらめる|あきらめる", "あきらめて|あきらめて", "あきらめた|あきらめた", "あきらめない|あきらめない"] },
          { target: "らしい", opts: ["らしい|らしい", "つもり|つもり", "ほしい|ほしい", "みよう|みよう"] }
        ],
        u: "彼 は 大学 に 行く こと を あきらめた らしい よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya dia sudah menyerah untuk masuk universitas lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 ケンさん は さっき から 辛い ソース に 全然 手 を つけません ね。 シタ: ええ、 毎回 残して います から、 ケンさん は サンバル が 嫌い らしい です よ。",
        ro: "ブディ: シタさん、 ケンさん は さっき から からい ソース に ぜんぜん て を つけません ね。 シタ: ええ、 まいかい のこして います から、 ケンさん は サンバル が きらい らしい です よ。",
        id: "Budi: Sita, sejak tadi Ken sama sekali tidak menyentuh saus pedas ya. | Sita: Ya, karena setiap kali selalu disisakan, rupanya Ken tidak suka sambal lho.",
        slots: [
          { target: "辛い", opts: ["辛い|からい", "辛く|からく", "辛くて|からくて", "辛かった|からかった"] },
          { target: "嫌い", opts: ["嫌い|きらい", "嫌いだ|きらいだ", "嫌いな|きらいな", "嫌いで|きらいで"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "なようです|なようです", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "ケンさん は サンバル が 嫌い らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya Ken tidak suka sambal lho"
      }),
      buildN4Item({
        jp: "ケンジ: リナさん、 レバラン 休暇 が 近づいて きました ね。 アグスさん は どう します か。 リナ: さっき 家族 の 写真 を 見て いました から、 アグスさん は 田舎 に 帰りたい らしい です。",
        ro: "ケンジ: リナさん、 レバラン きゅうか が ちかづいて きました ね。 アグスさん は どう します か。 リナ: さっき かぞく の しゃしん を みて いました から、 アグスさん は いなか に かえりたい らしい です。",
        id: "Kenji: Rina, liburan Lebaran sudah mendekat ya. Bagaimana dengan Agus? | Rina: Karena tadi dia sedang melihat foto keluarga, katanya Agus ingin pulang ke kampungnya.",
        slots: [
          { target: "どう します か", opts: ["どうしますか|どうしますか", "どうしましたか|どうしましたか", "どうしようか|どうしようか", "どうですか|どうですか"] },
          { target: "帰りたい", opts: ["帰る|かえる", "帰りたい|かえりたい", "帰って|かえって", "帰ろう|かえろう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "アグスさん は 田舎 に 帰りたい らしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Agus ingin pulang ke kampungnya"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 デシさん は 毎日 スマホ で オートバイ の ページ を 見て います ね。 シタ: ええ、 通勤 に 使いたい から、 デシさん は 新しい バイク が 欲しい らしい です よ。",
        ro: "アユ: シタさん、 デシさん は まいにち スマホ で オートバイ の ページ を みて います ね。 シタ: ええ、 つうきん に つかいたい から、 デシさん は あたらしい バイク が ほしい らしい です よ。",
        id: "Ayu: Sita, setiap hari Desi melihat halaman sepeda motor di ponsel ya. | Sita: Ya, karena ingin dipakai untuk pulang-pergi kerja, rupanya Desi menginginkan sepeda motor baru lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "欲しい", opts: ["欲しい|ほしい", "欲しく|ほしく", "欲しくて|ほしくて", "欲しかった|ほしかった"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "つもりです|つもりです", "みます|みます", "ほしいです|ほしいです"] }
        ],
        u: "デシさん は 新しい バイク が 欲しい らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya Desi menginginkan sepeda motor baru lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 タロウさん の 様子 が いつも と 違います ね。 ケンジ: さあ、 少し 元気 が ない から、 早く 家 に 帰って ゆっくり 休みたい らしい です。",
        ro: "ブディ: ケンジさん、 タロウさん の ようす が いつも と ちがいます ね。 ケンジ: さあ、 すこし げんき が ない から、 はやく いえ に かえって ゆっくり やすみたい らしい です。",
        id: "Budi: Kenji, keadaan Taro berbeda dari biasanya ya. | Kenji: Entahlah, karena agak tidak bersemangat, rupanya dia ingin cepat pulang ke rumah dan beristirahat dengan santai.",
        slots: [
          { target: "帰って", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "休みたい", opts: ["休む|やすむ", "休みたい|やすみたい", "休んで|やすんで", "休もう|やすもう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "ゆっくり 休みたい らしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya dia ingin cepat pulang ke rumah dan beristirahat dengan santai"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 課長 は 忙しい のに、 今日 も お手伝い を 探して います ね。 さくら: ええ、 資料作り が 大変 です から、 誰 か に 手伝って ほしい らしい です よ。",
        ro: "ゆみ: さくらさん、 かちょう は いそがしい のに、 きょう も おてつだい を さがして います ね。 さくら: ええ、 しりょうづくり が たいへん です から、 だれ か に てつだって ほしい らしい です よ。",
        id: "Yumi: Sakura, padahal kepala bagian sibuk, hari ini juga mencari bantuan ya. | Sakura: Ya, karena pembuatan dokumennya berat, rupanya beliau ingin seseorang membantunya lho.",
        slots: [
          { target: "忙しい", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しかった|いそがしかった"] },
          { target: "大変 です", opts: ["大変|たいへん", "大変な|たいへんな", "大変で|たいへんで", "大変です|たいへんです"] },
          { target: "ほしい らしい です", opts: ["ほしいです|ほしいです", "ほしいらしいです|ほしいらしいです", "ほしいそうです|ほしいそうです", "みたいです|みたいです"] }
        ],
        u: "誰 か に 手伝って ほしい らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya beliau ingin seseorang membantunya lho"
      }),
      buildN4Item({
        jp: "リナ: タロウさん、 見て ください！ アグスさん は サンバル で 寿司 を 食べます よ。 タロウ: わあ、 本当 に 辛そう です ね。 でも、 インドネシア人 らしい です ね！",
        ro: "リナ: タロウさん、 みて ください！ アグスさん は サンバル で すし を たべます よ。 タロウ: わあ、 ほんとう に からそう です ね。 でも、 インドネシアじん らしい です ね！",
        id: "Rina: Taro, tolong lihat! Agus makan sushi dengan sambal lho. | Taro: Wah, kelihatan sangat pedas ya. Tapi, orang Indonesia banget ya!",
        slots: [
          { target: "食べます", opts: ["食べる|たべる", "食べて|たべて", "食べます|たべます", "食べよう|たべよう"] },
          { target: "辛そう です", opts: ["辛い|からい", "辛く|からく", "辛そうです|からそうです", "辛かった|からかった"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "のようです|のようです", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "インドネシア人 らしい です ね！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "orang Indonesia banget ya!"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 ケンさん は 土曜日 も 日曜日 も 会社 に 来て 働きます ね。 シタ: ええ、 仕事 が とても 真面目 です から。 わあ、 日本人 らしい です ね。",
        ro: "ブディ: シタさん、 ケンさん は どようび も にちようび も かいしゃ に きて はたらきます ね。 シタ: ええ、 しごと が とても まじめ です から。 わあ、 にほんじん らしい です ね。",
        id: "Budi: Sita, Ken datang ke perusahaan dan bekerja baik pada hari Sabtu maupun hari Minggu ya. | Sita: Ya, karena pekerjaannya sangat tekun. Wah, orang Jepang banget ya.",
        slots: [
          { target: "働きます", opts: ["働く|はたらく", "働いて|はたらいて", "働きます|はたらきます", "働こう|はたらこう"] },
          { target: "真面目 です", opts: ["真面目|まじめ", "真面目な|まじめな", "真面目で|まじめで", "真面目です|まじめです"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "のようです|のようです", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "日本人 らしい です ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "orang Jepang banget ya"
      }),
      buildN4Item({
        jp: "ケンジ: タロウさん、 ケンさん が 昨日 の テスト で ケアレスミス を した の は 珍しい です ね。 タロウ: 本当 に そう です ね。 いつも 正確 な の に、 今回 の 失敗 は ケンさん らしくない です ね。",
        ro: "ケンジ: タロウさん、 ケンさん が きのう の テスト で ケアレスミス を した の は めずらしい です ね。 タロウ: ほんとう に そう です ね。 いつも せいかく な の に、 こんかい の しっぱい は ケンさん らしくない です ね。",
        id: "Kenji: Taro, langka sekali Ken membuat kesalahan ceroboh di ujian kemarin ya. | Taro: Benar sekali ya. Padahal biasanya teliti, kesalahan kali ini bukan Ken banget ya.",
        slots: [
          { target: "珍しい です", opts: ["珍しい|めずらしい", "珍しく|めずらしく", "珍しくて|めずらしくて", "珍しいです|めずらしいです"] },
          { target: "正確 な", opts: ["正確|せいかく", "正確な|せいかくな", "正確で|せいかくで", "正確だ|せいかくだ"] },
          { target: "らしくない", opts: ["らしい|らしい", "らしくない|らしくない", "らしかった|らしかった", "らしくて|らしくて"] }
        ],
        u: "今回 の 失敗 は ケンさん らしくない です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kesalahan kali ini bukan Ken banget ya"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 昨日 アリさん が 重い 荷物 を 一人 で 運んで くれて 助かりました よ。 ユミ: ええ、 約束 も 必ず 守ります し、 アリさん の 性格 は 本当 に 男らしい です ね。",
        ro: "さくら: ユミさん、 きのう アリさん が おもい にもつ を ひとり で はこんで くれて たすかりました よ。 ユミ: ええ、 やくそく も かならず まもります し、 アリさん の せいかく は ほんとう に おとこらしい です ね。",
        id: "Sakura: Yumi, kemarin Ali membawakan barang berat sendirian sehingga sangat terbantu lho. | Yumi: Ya, janji juga selalu ditepati, sifat Ali benar-benar laki-laki banget ya.",
        slots: [
          { target: "重い", opts: ["重い|おもい", "重く|おもく", "重くて|おもくて", "重かった|おもかった"] },
          { target: "守ります", opts: ["守る|まもる", "守って|まもって", "守ります|まもります", "守ろう|まもろう"] },
          { target: "男らしい です", opts: ["男らしいです|おとこらしいです", "男らしくないです|おとこらしくないです", "男だらしいです|おとこだらしいです", "男のようです|おとこのようです"] }
        ],
        u: "アリさん の 性格 は 本当 に 男らしい です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sifat Ali benar-benar laki-laki banget ya"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 外 は 風 が 暖かくて 桜 の 花 も きれい に 咲いて います よ。 シタ: 本当 です ね！ 今日 は 春 らしい 天気 です から、 公園 へ 散歩 に 行きましょう。",
        ro: "アユ: シタさん、 そと は かぜ が あたたかくて さくら の はな も きれい に さいて います よ。 シタ: ほんとう です ね！ きょう は はる らしい てんき です から、 こうえん へ さんぽ に いきましょう。",
        id: "Ayu: Sita, di luar anginnya hangat dan bunga sakura juga mekar dengan indah lho. | Sita: Benar sekali! Karena hari ini cuacanya musim semi banget, ayo pergi jalan-jalan ke taman.",
        slots: [
          { target: "暖かくて", opts: ["暖かい|あたたかい", "暖かく|あたたかく", "暖かくて|あたたかくて", "暖かかった|あたたかかった"] },
          { target: "きれい に", opts: ["きれい|きれい", "きれいな|きれいな", "きれいに|きれいに", "きれいで|きれいで"] },
          { target: "らしい", opts: ["らしい|らしい", "らしく|らしく", "らしいな|らしいな", "らしいの|らしいの"] }
        ],
        u: "今日 は 春 らしい 天気 です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini cuacanya musim semi banget"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 新しい レストラン が 駅 の 前 に できた らしい です よ。 ケンジ: へえ、 毎日 お客さん が いっぱい で にぎやか な ようです から、 今度 食べて みましょう。",
        ro: "ブディ: ケンジさん、 さいきん あたらしい レストラン が えき の まえ に できた らしい です よ。 ケンジ: へえ、 まいにち おきゃくさん が いっぱい で にぎやか な ようです から、 こんど たべて みましょう。",
        id: "Budi: Kenji, katanya akhir-akhir ini restoran baru buka di depan stasiun lho. | Kenji: Wah, karena setiap hari penuh pelanggan dan rupanya ramai, lain kali mari kita coba makan di sana.",
        slots: [
          { target: "できた", opts: ["できる|できる", "できて|できて", "できた|できた", "できよう|できよう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "のようです|のようです", "なようです|なようです", "ほしいです|ほしいです"] },
          { target: "にぎやか な", opts: ["にぎやか|にぎやか", "にぎやかな|にぎやかな", "にぎやかで|にぎやかで", "にぎやかだ|にぎやかだ"] }
        ],
        u: "新しい レストラン が 駅 の 前 に できた らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "restoran baru buka di depan stasiun lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 さっき 部長 が 嬉しそうな 顔 で 会議室 から 出て きました ね。 ケンジ: ニュース に よる と、 会社 の 大きな プロジェクト が 成功 した らしい です よ。",
        ro: "タロウ: ケンジさん、 さっき ぶちょう が うれしそうな かお で かいぎしつ から でて きました ね。 ケンジ: ニュース に よる と、 かいしゃ の おおきな プロジェクト が せいこう した らしい です よ。",
        id: "Taro: Kenji, tadi kepala departemen keluar dari ruang rapat dengan wajah tampak gembira ya. | Kenji: Menurut berita, katanya proyek besar perusahaan telah berhasil lho.",
        slots: [
          { target: "大きな", opts: ["大きい|おおきい", "大きな|おおきな", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "成功 した", opts: ["成功する|せいこうする", "成功して|せいこうして", "成功した|せいこうした", "成功しよう|せいこうしよう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "会社 の 大きな プロジェクト が 成功 した らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "proyek besar perusahaan telah berhasil lho"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "リナ: ユミさん、 原田さん が 来月 東京 へ 引っ越す って 聞きました か。 ユミ: ええ、 新しい 会社 で 働く ため に 引っ越す らしい です よ。",
        ro: "リナ: ユミさん、 はらださん が らいげつ とうきょう へ ひっこす って ききました か。 ユミ: ええ、 あたらしい かいしゃ で はたらく ため に ひっこす らしい です よ。",
        id: "Rina: Yumi, apakah kamu mendengar kabar bahwa Pak Harada bulan depan pindah ke Tokyo? | Yumi: Ya, katanya dia pindah demi bekerja di perusahaan baru lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "引っ越す", opts: ["引っ越す|ひっこす", "引っ越して|ひっこして", "引っ越した|ひっこした", "引っ越そう|ひっこそう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "のようです|のようです", "ほしいです|ほしいです", "みます|みます"] }
        ],
        u: "新しい 会社 で 働く ため に 引っ越す らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia pindah demi bekerja di perusahaan baru lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 あの 部屋 の 学生 たち は とても 静か に 勉強 して います ね。 シタ: 来週 大きな 試験 が ある ので、 みんな けっこう 真剣 らしい です。",
        ro: "ブディ: シタさん、 あの へや の がくせい たち は とても しずか に べんきょう して います ね。 シタ: らいしゅう おおきな しけん が ある ので、 みんな けっこう しんけん らしい です。",
        id: "Budi: Sita, murid-murid di ruangan itu sedang belajar dengan sangat tenang ya. | Sita: Karena minggu depan ada ujian besar, rupanya semuanya lumayan serius.",
        slots: [
          { target: "静か に", opts: ["静か|しずか", "静かな|しずかな", "静かに|しずかに", "静かで|しずかで"] },
          { target: "真剣", opts: ["真剣|しんけん", "真剣だ|しんけんだ", "真剣な|しんけんな", "真剣の|しんけんの"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "なようです|なようです", "ほしいです|ほしいです", "つもりです|つもりです"] }
        ],
        u: "みんな けっこう 真剣 らしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "rupanya semuanya lumayan serius"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 デシさん は 今度 の 休暇 に 何 を する 予定 です か。 ケンジ: さあ、 家族 と バリ の 海 を 見に行き たい らしい です よ。",
        ro: "タロウ: ケンジさん、 デシさん は こんど の きゅうか に なに を する よてい です か。 ケンジ: さあ、 かぞく と バリ の うみ を みにいき たい らしい です よ。",
        id: "Taro: Kenji, apa rencana kegiatan Desi saat liburan nanti? | Kenji: Entahlah, katanya dia ingin pergi melihat laut Bali bersama keluarga lho.",
        slots: [
          { target: "見に行き", opts: ["見に行く|みにいく", "見に行き|みにいき", "見に行って|みにいって", "見に行った|みにいった"] },
          { target: "たい", opts: ["たい|たい", "ほしい|ほしい", "つもり|つもり", "みよう|みよう"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "バリ の 海 を 見に行き たい らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia ingin pergi melihat laut Bali"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 今日 の テスト の 結果 を 見て ケンジさん が がっかり して います よ。 ユミ: あんな 簡単 な 失敗 は ケンジさん らしくない です ね。 慰めて あげましょう。",
        ro: "さくら: ユミさん、 きょう の テスト の けっか を みて ケンジさん が がっかり して います よ。 ユミ: あんな かんたん な しっぱい は ケンジさん らしくない です ね。 なぐさめて あげましょう。",
        id: "Sakura: Yumi, melihat hasil tes hari ini Kenji sedang kecewa lho. | Yumi: Kegagalan semudah itu bukan Kenji banget ya. Mari kita hibur dia.",
        slots: [
          { target: "簡単 な", opts: ["簡単|かんたん", "簡単な|かんたんな", "簡単で|かんたんで", "簡単だ|かんたんだ"] },
          { target: "らしくない", opts: ["らしい|らしい", "らしくない|らしくない", "らしかった|らしかった", "らしくて|らしくて"] },
          { target: "あげましょう", opts: ["あげる|あげる", "あげて|あげて", "あげよう|あげよう", "あげましょう|あげましょう"] }
        ],
        u: "あんな 簡単 な 失敗 は ケンジさん らしくない です ね。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Kegagalan semudah itu bukan Kenji banget ya"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 この カバン は どんな 季節 に 合いそう です か。 シタ: 明るい 花 の デザイン が ついて いて、 とても 春 らしい カバン です ね。",
        ro: "アユ: シタさん、 この カバン は どんな きせつ に あいそう です か。 シタ: あかるい はな の デザイン が ついて いて、 とても はる らしい カバン です ね。",
        id: "Ayu: Sita, tas ini kelihatannya cocok untuk musim apa ya? | Sita: Ada motif bunga yang cerah, tas yang terasa musim semi banget ya.",
        slots: [
          { target: "明るい", opts: ["明るい|あかるい", "明るく|あかるく", "明るくて|あかるくて", "明るかった|あかるかった"] },
          { target: "春", opts: ["春|はる", "春だ|はるだ", "春な|はるな", "春の|はるの"] },
          { target: "らしい", opts: ["らしい|らしい", "らしく|らしく", "らしいな|らしいな", "らしいの|らしいの"] }
        ],
        u: "とても 春 らしい カバン です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tas yang terasa musim semi banget ya"
      })
    ],

    tips: [
      {
        title: "1. Kalimat(Biasa) + らしいです (Kabar Angin & Situasi, N4-014)",
        content: "Digunakan untuk dugaan berdasarkan kabar angin/media/perkataan orang lain atau situasi secara objektif dan tidak langsung:\n\n• Bentuk sambungan (KS-na & KB di non-lampau MENGHILANGKAN 'だ'):\n  - KK: 辞めるらしいです / あきらめたらしいです\n  - KS-i: 暑いらしいです / 暑くないらしいです\n  - KS-na: 真剣らしいです / 嫌いらしいです (tanpa だ)\n  - KB: 中国人らしいです / 日本人じゃないらしいです (tanpa だ)"
      },
      {
        title: "2. Menduga Perasaan Orang Ketiga (~たいらしい / ~ほしいらしい)",
        content: "Bentuk perasaan langsung seperti たいです dan ほしいです hanya boleh diucapkan langsung oleh pelaku ('saya'). Untuk menduga atau menyampaikan perasaan orang lain, tambahkan らしいです:\n\n• アグスさんは田舎に帰りたいらしいです (Katanya Agus ingin pulang ke kampung).\n• デシさんは新しいバイクが欲しいらしいです (Katanya Desi menginginkan motor baru)."
      },
      {
        title: "3. KB + らしい / らしくない ('... Banget!')",
        content: "Jika langsung menempel di belakang Kata Benda sebagai sifat khas/lambang:\n\n• KB + らしい → 'ciri khas ... banget': インドネシア人らしい / 男らしいです.\n• KB + らしくない → 'bukan ... banget': ケンさんらしくないですね.\n• Menerangkan Kata Benda langsung sebagai KS-i: 春らしい天気です (Cuaca yang musim semi banget)."
      }
    ]
  },

  day11: {
    hafalan: [
      { k: "だそうです", r: "だそうです", a: "katanya ... (sambungan KB / KS-na + そうです kutipan)" },
      { k: "だったそうです", r: "だったそうです", a: "katanya dulu ... (kutipan lampau KB / KS-na)" },
      { k: "によると", r: "によると", a: "menurut ... (sumber informasi)" },
      { k: "退学します", r: "たいがくします", a: "mengundurkan diri / keluar dari universitas" },
      { k: "大学", r: "だいがく", a: "universitas" },
      { k: "英語", r: "えいご", a: "bahasa Inggris" },
      { k: "以前", r: "いぜん", a: "dahulu / sebelumnya" },
      { k: "この辺り", r: "このあたり", a: "sekitar sini" },
      { k: "地震", r: "じしん", a: "gempa bumi" },
      { k: "ニュース", r: "ニュース", a: "berita" },
      { k: "ラジオ", r: "ラジオ", a: "radio" },
      { k: "新聞", r: "しんぶん", a: "koran / surat kabar" },
      { k: "暑い", r: "あつい", a: "panas (cuaca / udara)" },
      { k: "静か", r: "しずか", a: "tenang / sepi (KS-na)" },
      { k: "ボヨラリ", r: "ボヨラリ", a: "Boyolali" },
      { k: "ディズニーランド", r: "ディズニーランド", a: "Disneyland" },
      { k: "インボックスさん", r: "インボックスさん", a: "Sdr. Inbox" },
      { k: "デシさん", r: "デシさん", a: "Sdri. Desi" },
      { k: "噂", r: "うわさ", a: "rumor / desas-desus" },
      { k: "デウィさん", r: "デウィさん", a: "Sdri. Dewi" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 明日 の ピクニック は 大丈夫 でしょう か。 ケンジ: さっき ラジオ の 予報 を 聞きました が、 明日 は 雨 が 降る そうです。 ブディ: そう です か、 残念 です ね。",
        ro: "ブディ: ケンジさん、 あした の ピクニック は だいじょうぶ でしょう か。 ケンジ: さっき ラジオ の よほう を ききました が、 あした は あめ が ふる そうです。 ブディ: そう です か、 ざんねん です ね。",
        id: "Budi: Kenji, apakah piknik besok tidak apa-apa? | Kenji: Tadi saya mendengar prakiraan radio, katanya akan turun hujan besok. | Budi: Begitu ya, sayang sekali ya.",
        slots: [
          { target: "聞きました", opts: ["聞く|きく", "聞いて|きいて", "聞きました|ききました", "聞こう|きこう"] },
          { target: "降る", opts: ["降る|ふる", "降り|ふり", "降って|ふって", "降った|ふった"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "明日 は 雨 が 降る そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "katanya akan turun hujan besok"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 昨日 デウィさん から 嬉しい 電話 が ありました よ。 シタ: へえ、 何 です か。 アユ: デウィさん は 来年 結婚 する そうです。 お祝い を 準備 しましょう！",
        ro: "アユ: シタさん、 きのう デウィさん から うれしい でんわ が ありました よ。 シタ: へえ、 なに です か。 アユ: デウィさん は らいねん けっこん する そうです。 おいわい を じゅんび しましょう！",
        id: "Ayu: Sita, kemarin ada telepon gembira dari Dewi lho. | Sita: Wah, apa itu? | Ayu: Katanya Dewi akan menikah tahun depan. Ayo siapkan hadiah perayaan!",
        slots: [
          { target: "嬉しい", opts: ["嬉しい|うれしい", "嬉しく|うれしく", "嬉しくて|うれしくて", "嬉しかった|うれしかった"] },
          { target: "結婚 する", opts: ["結婚する|けっこんする", "結婚し|けっこんし", "結婚して|けっこんして", "結婚した|けっこんした"] },
          { target: "準備 しましょう", opts: ["準備する|じゅんびする", "準備して|じゅんびして", "準備しよう|じゅんびしよう", "準備しましょう|じゅんびしましょう"] }
        ],
        u: "デウィさん は 来年 結婚 する そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Katanya Dewi akan menikah tahun depan"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 最近 ケンさん が 学校 に 来ません ね。 ケンジ: ええ、 友達 の 話 では、 彼 は 大学 を 退学 した そうです。 タロウ: えっ、 そんなに 大変 だった ん です か。",
        ro: "タロウ: ケンジさん、 さいきん ケンさん が がっこう に きません ね。 ケンジ: ええ、 ともだち の はなし では、 かれ は だいがく を たいがく した そうです。 タロウ: えっ、 そんなに たいへん だった ん です か。",
        id: "Taro: Kenji, akhir-akhir ini Ken tidak datang ke sekolah ya. | Kenji: Ya, menurut cerita temannya, katanya dia sudah mengundurkan diri dari universitasnya. | Taro: Hah, apakah seberat itu.",
        slots: [
          { target: "退学 した", opts: ["退学する|たいがくする", "退学し|たいがくし", "退学して|たいがくして", "退学した|たいがくした"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] },
          { target: "大変 だった", opts: ["大変|たいへん", "大変な|たいへんな", "大変で|たいへんで", "大変だった|たいへんだった"] }
        ],
        u: "彼 は 大学 を 退学 した そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dia sudah mengundurkan diri dari universitasnya"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 ジャカルタ に 住んで いる 友達 は 何 と 言って いました か。 ユミ: 毎日 とても 太陽 が 強くて、 インドネシア は 暑い そうです。 さくら: 涼しい 服 を 持って 行った ほうがいい です ね。",
        ro: "さくら: ユミさん、 ジャカルタ に すんで いる ともだち は なに と いって いました か。 ユミ: まいにち とても たいよう が つよくて、 インドネシア は あつい そうです。 さくら: すずしい ふく を もって いった ほうがいい です ね。",
        id: "Sakura: Yumi, apa yang dikatakan temanmu yang tinggal di Jakarta? | Yumi: Setiap hari mataharinya sangat terik, katanya Indonesia panas. | Sakura: Sebaiknya membawa baju yang sejuk ya.",
        slots: [
          { target: "強くて", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "暑い", opts: ["暑い|あつい", "暑|あつ", "暑く|あつく", "暑くて|あつくて"] },
          { target: "涼しい", opts: ["涼しい|すずしい", "涼しく|すずしく", "涼しくて|すずしくて", "涼しかった|すずしかった"] }
        ],
        u: "インドネシア は 暑い そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Indonesia panas"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今 は 店 が たくさん あって にぎやか です ね。 ケンジ: ええ、 でも 昔 住んで いた 人 に 聞く と、 この辺り は 静か だったそうです。 ブディ: へえ、 時代 と 一緒 に 変わった ん です ね。",
        ro: "ブディ: ケンジさん、 いま は みせ が たくさん あって にぎやか です ね。 ケンジ: ええ、 でも むかし すんで いた ひと に きく と、 このあたり は しずか だったそうです。 ブディ: へえ、 じだい と いっしょ に かわった ん です ね。",
        id: "Budi: Kenji, sekarang ada banyak toko dan ramai ya. | Kenji: Ya, tetapi kalau bertanya kepada orang yang dulu tinggal di sini, katanya dulu sepi di sekitar sini. | Budi: Wah, berubah seiring zaman ya.",
        slots: [
          { target: "にぎやか です", opts: ["にぎやか|にぎやか", "にぎやかな|にぎやかな", "にぎやかで|にぎやかで", "にぎやかです|にぎやかです"] },
          { target: "静か", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かに|しずかに"] },
          { target: "だったそうです", opts: ["だそうです|だそうです", "だったそうです|だったそうです", "らしいです|らしいです", "みたいです|みたいです"] }
        ],
        u: "この辺り は 静か だったそうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dulu sepi di sekitar sini"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 廊下 で 挨拶 した あの 背 の 高い 人 は 誰 です か。 アユ: 他 の 先生 に 聞きました が、 彼 は 英語 の 先生 だそうです。 リナ: なるほど、 発音 が きれい な わけ です ね。",
        ro: "リナ: アユさん、 ろうか で あいさつ した あの せ の たかい ひと は だれ です か。 アユ: ほか の せんせい に ききました が、 かれ は えいご の せんせい だそうです。 リナ: なるほど、 はつおん が きれい な わけ です ね。",
        id: "Rina: Ayu, orang tinggi yang menyapa di lorong itu siapa? | Ayu: Saya bertanya kepada guru lain, katanya dia guru bahasa Inggris. | Rina: Oh begitu, pantas saja pelafalannya bagus ya.",
        slots: [
          { target: "高い", opts: ["高い|たかい", "高く|たかく", "高くて|たかくて", "高かった|たかかった"] },
          { target: "だそうです", opts: ["そうです|そうです", "だそうです|だそうです", "なようです|なようです", "みたいです|みたいです"] },
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] }
        ],
        u: "彼 は 英語 の 先生 だそうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dia guru bahasa Inggris"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 田中さん は 今 の 会社 で ずっと 働いて いた ん です か。 シタ: いいえ、 昔 の 友達 に よる と、 彼 は 以前 先生 だったそうです よ。 ブディ: わあ、 知りませんでした！",
        ro: "ブディ: シタさん、 たなかさん は いま の かいしゃ で ずっと はたらいて いた ん です か。 シタ: いいえ、 むかし の ともだち に よる と、 かれ は いぜん せんせい だったそうです よ。 ブディ: わあ、 しりませんでした！",
        id: "Budi: Sita, apakah Mas Tanaka sejak dulu bekerja di perusahaan sekarang? | Sita: Bukan, menurut teman lamanya, katanya dulu dia adalah seorang guru lho. | Budi: Wah, saya tidak tahu!",
        slots: [
          { target: "働いて", opts: ["働く|はたらく", "働いて|はたらいて", "働いた|はたらいた", "働こう|はたらこう"] },
          { target: "先生", opts: ["先生|せんせい", "先生の|せんせいの", "先生な|せんせいな", "先生で|せんせいで"] },
          { target: "だったそうです", opts: ["だそうです|だそうです", "だったそうです|だったそうです", "らしいです|らしいです", "のようです|のようです"] }
        ],
        u: "彼 は 以前 先生 だったそうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dulu dia adalah seorang guru lho"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 今度 の 土曜日 の 山登り は 予定 どおり 行きます か。 ケンジ: 今朝 の 天気予報 によると、 明日 は 雨 が 降る そうです よ。 アユ: じゃあ、 日程 を 変えた ほうがいい です ね。",
        ro: "アユ: ケンジさん、 こんど の どようび の やまのぼり は よてい どおり いきます か。 ケンジ: けさ の てんきよほう によると、 あした は あめ が ふる そうです よ。 アユ: じゃあ、 にってい を かえた ほうがいい です ね。",
        id: "Ayu: Kenji, pendakian hari Sabtu depan jadi berangkat sesuai jadwal? | Kenji: Menurut prakiraan cuaca pagi ini, besok akan turun hujan lho. | Ayu: Kalau begitu, sebaiknya ubah jadwalnya ya.",
        slots: [
          { target: "によると", opts: ["によると|によると", "について|について", "のようです|のようです", "みたいです|みたいです"] },
          { target: "降る", opts: ["降る|ふる", "降り|ふり", "降って|ふって", "降った|ふった"] },
          { target: "変えた", opts: ["変える|かえる", "変えて|かえて", "変えた|かえた", "変えよう|かえよう"] }
        ],
        u: "天気予報 によると、 明日 は 雨 が 降る そうです よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Menurut prakiraan cuaca pagi ini, besok akan turun hujan lho"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 東京 に 住んで いる 知り合い から 連絡 が ありました か。 リナ: ええ、 日本 の 友達 によると、 今 日本 は とても 暑い そうです。 タロウ: エアコン が 必要 です ね。",
        ro: "タロウ: リナさん、 とうきょう に すんで いる しりあい から れんらく が ありました か。 リナ: ええ、 にほん の ともだち によると、 いま にほん は とても あつい そうです。 タロウ: エアコン が ひつよう です ね。",
        id: "Taro: Rina, apakah ada kabar dari kenalanmu yang tinggal di Tokyo? | Rina: Ya, menurut teman Jepang saya, sekarang Jepang sangat panas. | Taro: Perlu pendingin ruangan ya.",
        slots: [
          { target: "によると", opts: ["によると|によると", "のようです|のようです", "みたいです|みたいです", "つもりです|つもりです"] },
          { target: "暑い", opts: ["暑い|あつい", "暑|あつ", "暑く|あつく", "暑くて|あつくて"] },
          { target: "必要 です", opts: ["必要|ひつよう", "必要な|ひつような", "必要で|ひつようで", "必要です|ひつようです"] }
        ],
        u: "日本 の 友達 によると、 今 日本 は とても 暑い そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menurut teman Jepang saya, sekarang Jepang sangat panas"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 今朝 の 新聞 を 読みました か。 ユミ: いいえ、 まだ です。 何 か ありました か。 さくら: ニュース によると、 昨日 日本 で 大きな 地震 が あった そうです。",
        ro: "さくら: ユミさん、 けさ の しんぶん を よみました か。 ユミ: いいえ、 まだ です。 なに か ありました か。 さくら: ニュース によると、 きのう にほん で おおきな じしん が あった そうです。",
        id: "Sakura: Yumi, apakah kamu sudah membaca koran pagi ini? | Yumi: Belum. Ada kejadian apa? | Sakura: Menurut berita, kemarin ada gempa besar di Jepang.",
        slots: [
          { target: "ニュース によると", opts: ["ニュースによると|ニュースによると", "ニュースのようです|ニュースのようです", "ニュースみたいです|ニュースみたいです", "ニュースそうです|ニュースそうです"] },
          { target: "大きな", opts: ["大きい|おおきい", "大きな|おおきな", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "あった", opts: ["ある|ある", "あり|あり", "あって|あって", "あった|あった"] }
        ],
        u: "ニュース によると、 昨日 日本 で 大きな 地震 が あった そうです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Menurut berita, kemarin ada gempa besar di Jepang"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 アグスさん は もうすぐ 長い 休暇 が 始まる と 喜んで いました ね。 シタ: ええ、 家族 の 話 では、 アグスさん は 田舎 に 帰りたい そうです よ。",
        ro: "ブディ: シタさん、 アグスさん は もうすぐ ながい きゅうか が はじまる と よろこんで いました ね。 シタ: ええ、 かぞく の はなし では、 アグスさん は いなか に かえりたい そうです よ。",
        id: "Budi: Sita, Agus tadi senang sekali karena liburan panjang sebentar lagi dimulai ya. | Sita: Ya, menurut cerita keluarganya, katanya Agus ingin pulang ke kampungnya lho.",
        slots: [
          { target: "長い", opts: ["長い|ながい", "長く|ながく", "長くて|ながくて", "長かった|ながかった"] },
          { target: "帰りたい", opts: ["帰る|かえる", "帰りたい|かえりたい", "帰って|かえって", "帰ろう|かえろう"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "アグスさん は 田舎 に 帰りたい そうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Agus ingin pulang ke kampungnya lho"
      }),
      buildN4Item({
        jp: "アユ: リナさん、 デシさん は 先月 から 毎日 アルバイト を 頑張って 貯金 して います ね。 リナ: ええ、 彼女 に 直接 聞きました が、 デシさん は 新しい バイク が 欲しい そうです。",
        ro: "アユ: リナさん、 デシさん は せんげつ から まいにち アルバイト を がんばって ちょきん して います ね。 リナ: ええ、 かのじょ に ちょくせつ ききました が、 デシさん は あたらしい バイク が ほしい そうです。",
        id: "Ayu: Rina, sejak bulan lalu Desi giat kerja paruh waktu setiap hari dan menabung ya. | Rina: Ya, saya bertanya langsung kepadanya, katanya Desi menginginkan sepeda motor baru.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "欲しい", opts: ["欲しい|ほしい", "欲しく|ほしく", "欲しくて|ほしくて", "欲しかった|ほしかった"] },
          { target: "そうです", opts: ["そうです|そうです", "らしいです|らしいです", "みたいです|みたいです", "つもりです|つもりです"] }
        ],
        u: "デシさん は 新しい バイク が 欲しい そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Desi menginginkan sepeda motor baru"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 最近 ボヨラリ の 噂 を 聞いた か。 ケンジ: いや、 どんな 噂 だ？ タロウ: インターネット で 見た けど、 ボヨラリ に ディズニーランド が できる らしい です よ。",
        ro: "タロウ: ケンジ、 さいきん ボヨラリ の うわさ を きいた か。 ケンジ: いや、 どんな うわさ だ？ タロウ: インターネット で みた けど、 ボヨラリ に ディズニーランド が できる らしい です よ。",
        id: "Taro: Kenji, apakah kamu dengar rumor Boyolali belakangan ini? | Kenji: Belum, rumor seperti apa? | Taro: Kulihat di internet sih, katanya Disneyland akan dibangun di Boyolali lho.",
        slots: [
          { target: "聞いた", opts: ["聞く|きく", "聞いて|きいて", "聞いた|きいた", "聞こう|きこう"] },
          { target: "できる", opts: ["できる|できる", "でき|でき", "できて|できて", "できた|できた"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "ボヨラリ に ディズニーランド が できる らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Disneyland akan dibangun di Boyolali lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 クラス で 変 な 噂 が 広がって います ね。 シタ: ええ、 出どころ が よく わからない 話 ですが、 インボックスさん は 田中さん の 子供 らしい です。",
        ro: "ブディ: シタさん、 クラス で へん な うわさ が ひろがって います ね。 シタ: ええ、 でどころ が よく わからない はなし ですが、 インボックスさん は たなかさん の こども らしい です。",
        id: "Budi: Sita, di kelas sedang menyebar rumor yang aneh ya. | Sita: Ya, cerita yang sumbernya kurang jelas sih, tapi katanya Sdr. Inbox adalah anaknya Mas Tanaka.",
        slots: [
          { target: "変 な", opts: ["変|へん", "変な|へんな", "変で|へんで", "変だ|へんだ"] },
          { target: "子供", opts: ["子供|こども", "子供だ|こどもだ", "子供な|こどもな", "子供の|こどもの"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "だそうです|だそうです", "のようです|のようです", "ほしいです|ほしいです"] }
        ],
        u: "インボックスさん は 田中さん の 子供 らしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya Sdr. Inbox adalah anaknya Mas Tanaka"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 今日 の ケーキ は 見た目 が とても おいしそう です ね！ ユミ: ええ、 料理 本 によると、 とても 甘い そうです よ。 一緒 に 食べて みましょう。",
        ro: "さくら: ユミさん、 きょう の ケーキ は みため が とても おいしそう です ね！ ユミ: ええ、 りょうり ほん によると、 とても あまい そうです よ。 いっしょ に たべて みましょう。",
        id: "Sakura: Yumi, kue hari ini tampilannya sangat kelihatan enak ya! | Yumi: Ya, menurut buku resep masakan, katanya sangat manis lho. Mari kita coba makan bersama.",
        slots: [
          { target: "おいしそう です", opts: ["おいしいです|おいしいです", "おいしそうです|おいしそうです", "おいしくそうです|おいしくそうです", "おいしかったそうです|おいしかったそうです"] },
          { target: "甘い", opts: ["甘い|あまい", "甘|あま", "甘く|あまく", "甘くて|あまくて"] },
          { target: "食べて", opts: ["食べる|たべる", "食べ|たべ", "食べて|たべて", "食べた|たべた"] }
        ],
        u: "とても 甘い そうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya sangat manis lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 バンドン に できた 新しい 図書館 は とても 便利 だそうです よ。 ケンジ: へえ、 本当 です か！ 新聞 に よる と、 席 も 広く て 快適 だそうです。",
        ro: "ブディ: ケンジさん、 バンドン に できた あたらしい としょかん は とても べんり だそうです よ。 ケンジ: へえ、 ほんとう です か！ しんぶん に よる と、 せき も ひろく て かいてき だそうです。",
        id: "Budi: Kenji, katanya perpustakaan baru yang dibuka di Bandung sangat praktis lho. | Kenji: Wah, benarkah! Menurut koran, tempat duduknya juga luas dan katanya nyaman.",
        slots: [
          { target: "便利", opts: ["便利|べんり", "便利な|べんりな", "便利で|べんりで", "便利に|べんりに"] },
          { target: "だそうです", opts: ["そうです|そうです", "だそうです|だそうです", "なようです|なようです", "みたいです|みたいです"] },
          { target: "快適", opts: ["快適|かいてき", "快適な|かいてきな", "快適で|かいてきで", "快適に|かいてきに"] }
        ],
        u: "新しい 図書館 は とても 便利 だそうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya perpustakaan baru yang dibuka di Bandung sangat praktis lho"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 デウィさん が さっき から 病院 に 行く 準備 を して います よ。 リナ: えっ、 何 か あった ん です か。 タロウ: さっき の メッセージ によると、 お母さん が 元気 じゃない そうです。",
        ro: "タロウ: リナさん、 デウィさん が さっき から びょういん に いく じゅんび を して います よ。 リナ: えっ、 なに か あった ん です か。 タロウ: さっき の メッセージ によると、 おかあさん が げんき じゃない そうです。",
        id: "Taro: Rina, sejak tadi Dewi sedang bersiap pergi ke rumah sakit lho. | Rina: Hah, ada apa memangnya? | Taro: Menurut pesan tadi, katanya ibunya sedang tidak sehat.",
        slots: [
          { target: "行く", opts: ["行く|いく", "行き|いき", "行って|いって", "行った|いった"] },
          { target: "元気 じゃない", opts: ["元気だ|げんきだ", "元気じゃない|げんきじゃない", "元気な|げんきな", "元気で|げんきで"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "お母さん が 元気 じゃない そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya ibunya sedang tidak sehat"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 あの 駅 の 前 に ある 古い 喫茶店 は 昔 人気 だったそうです ね。 シタ: ええ、 学生 が よく 集まる 場所 だったそうです よ。",
        ro: "アユ: シタさん、 あの えき の まえ に ある ふるい きっさてん は むかし にんき だったそうです ね。 シタ: ええ、 がくせい が よく あつまる ばしょ だったそうです よ。",
        id: "Ayu: Sita, kedai kopi tua di depan stasiun itu katanya dulu populer ya. | Sita: Ya, katanya dulu tempat yang sering dikumpulkan mahasiswa lho.",
        slots: [
          { target: "古い", opts: ["古い|ふるい", "古く|ふるく", "古くて|ふるくて", "古かった|ふるかった"] },
          { target: "人気", opts: ["人気|にんき", "人気な|にんきな", "人気で|にんきで", "人気の|にんきの"] },
          { target: "だったそうです", opts: ["だそうです|だそうです", "だったそうです|だったそうです", "らしいです|らしいです", "のようです|のようです"] }
        ],
        u: "昔 人気 だったそうです ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dulu populer ya"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 ラジオ の 交通 情報 を 聞きました か。 ブディ: はい、 さっき の 放送 によると、 高速道路 は 事故 の せい で とても 混んで いる そうです。",
        ro: "ケンジ: ブディさん、 ラジオ の こうつう じょうほう を ききました か。 ブディ: はい、 さっき の ほうそう によると、 こうそくどうろ は じこ の せい で とても こんで いる そうです。",
        id: "Kenji: Budi, apakah kamu mendengarkan info lalu lintas di radio? | Budi: Ya, menurut siaran tadi, katanya jalan tol sangat macet karena kecelakaan.",
        slots: [
          { target: "放送 によると", opts: ["放送によると|ほうそうによると", "放送のようです|ほうそうのようです", "放送みたいです|ほうそうみたいです", "放送そうです|ほうそうそうです"] },
          { target: "混んで いる", opts: ["混む|こむ", "混み|こみ", "混んでいる|こんでいる", "混もう|こもう"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "高速道路 は 事故 の せい で とても 混んで いる そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya jalan tol sangat macet karena kecelakaan"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 さっき 部長 が 会議室 で 厳しい 顔 を して いました ね。 ユミ: 噂 によると、 会社 の 規則 が 来月 から 少し 変わる らしい です よ。",
        ro: "リナ: ユミさん、 さっき ぶちょう が かいぎしつ で きびしい かお を して いました ね。 ユミ: うわさ によると、 かいしゃ の きそく が らいげつ から すこし かわる らしい です よ。",
        id: "Rina: Yumi, tadi kepala departemen berwajah serius di ruang rapat ya. | Yumi: Menurut rumor, katanya peraturan perusahaan akan sedikit berubah mulai bulan depan lho.",
        slots: [
          { target: "厳しい", opts: ["厳しい|きびしい", "厳しく|きびしく", "厳しくて|きびしくて", "厳しかった|きびしかった"] },
          { target: "変わる", opts: ["変わる|かわる", "変わり|かわり", "変わって|かわって", "変わった|かわった"] },
          { target: "らしい です", opts: ["らしいです|らしいです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "会社 の 規則 が 来月 から 少し 変わる らしい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya peraturan perusahaan akan sedikit berubah mulai bulan depan lho"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 今度 の 週末 は 海 へ 泳ぎ に 行きません か。 ケンジ: 天気予報 によると、 週末 は 風 が 強い そうです から、 危ない かもしれません。",
        ro: "ブディ: ケンジさん、 こんど の しゅうまつ は うみ へ およぎ に いきません か。 ケンジ: てんきよほう によると、 しゅうまつ は かぜ が つよい そうです から、 あぶない かもしれません。",
        id: "Budi: Kenji, akhir pekan ini mau pergi berenang ke pantai tidak? | Kenji: Menurut prakiraan cuaca, katanya akhir pekan anginnya kencang, jadi mungkin berbahaya.",
        slots: [
          { target: "によると", opts: ["によると|によると", "について|について", "のようです|のようです", "みたいです|みたいです"] },
          { target: "強い", opts: ["強い|つよい", "強|つよ", "強く|つよく", "強くて|つよくて"] },
          { target: "危ない", opts: ["危ない|あぶない", "危なく|あぶなく", "危なくて|あぶなくて", "危ないだ|あぶないだ"] }
        ],
        u: "週末 は 風 が 強い そうです",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya akhir pekan anginnya kencang"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 新しい 日本語 の 先生 は どんな 人 です か。 ユミ: もう 授業 を 受けた 学生 によると、 とても 親切 だそうです よ。",
        ro: "さくら: ユミさん、 あたらしい にほんご の せんせい は どんな ひと です か。 ユミ: もう じゅぎょう を うけた がくせい によると、 とても しんせつ だそうです よ。",
        id: "Sakura: Yumi, guru bahasa Jepang yang baru orangnya seperti apa? | Yumi: Menurut murid yang sudah mengikuti kelasnya, katanya sangat ramah lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "親切", opts: ["親切|しんせつ", "親切な|しんせつな", "親切で|しんせつで", "親切に|しんせつに"] },
          { target: "だそうです", opts: ["そうです|そうです", "だそうです|だそうです", "なようです|なようです", "みたいです|みたいです"] }
        ],
        u: "とても 親切 だそうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya sangat ramah lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 バリ の 新しい 美術館 に ついて 聞きました か。 ケンジ: ええ、 新聞 によると、 建物 が とても きれい だったそうです が、 先月 で 閉まった そうです。",
        ro: "タロウ: ケンジさん、 バリ の あたらしい びじゅつかん に ついて ききました か。 ケンジ: ええ、 しんぶん によると、 たてもの が とても きれい だったそうです が、 せんげつ で しまった そうです。",
        id: "Taro: Kenji, apakah kamu mendengar tentang museum seni baru di Bali? | Kenji: Ya, menurut koran, katanya bangunannya dulu sangat indah, tetapi katanya sudah tutup bulan lalu.",
        slots: [
          { target: "きれい", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "だったそうです", opts: ["だそうです|だそうです", "だったそうです|だったそうです", "らしいです|らしいです", "のようです|のようです"] },
          { target: "閉まった", opts: ["閉まる|しまる", "閉まり|しまり", "閉まって|しまって", "閉まった|しまった"] }
        ],
        u: "先月 で 閉まった そうです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya sudah tutup bulan lalu"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 デシさん は 来月 の カメラ 教室 に 参加 します か。 シタ: はい、 新しい カメラ で 風景 を 撮りたい そうです よ。",
        ro: "アユ: シタさん、 デシさん は らいげつ の カメラ きょうしつ に さんか します か。 シタ: はい、 あたらしい カメラ で ふうけい を とりたい そうです よ。",
        id: "Ayu: Sita, apakah Desi ikut serta dalam kelas kamera bulan depan? | Sita: Ya, katanya dia ingin memotret pemandangan dengan kamera baru lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "撮りたい", opts: ["撮る|とる", "撮りたい|とりたい", "撮って|とって", "撮った|とった"] },
          { target: "そうです", opts: ["そうです|そうです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "風景 を 撮りたい そうです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ingin memotret pemandangan"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 昨日 インドネシア で 大きな 祭り が あった ん です ね。 ケンジ: ええ、 テレビ の ニュース によると、 十万人 も 集まった そうです！",
        ro: "ブディ: ケンジさん、 きのう インドネシア で おおきな まつり が あった ん です ね。 ケンジ: ええ、 テレビ の ニュース によると、 じゅうまんにん も あつまった そうです！",
        id: "Budi: Kenji, kemarin di Indonesia ada festival besar ya. | Kenji: Ya, menurut berita TV, katanya seratus ribu orang juga berkumpul!",
        slots: [
          { target: "大きな", opts: ["大きい|おおきい", "大きな|おおきな", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "ニュース によると", opts: ["ニュースによると|ニュースによると", "ニュースのようです|ニュースのようです", "ニュースみたいです|ニュースみたいです", "ニュースそうです|ニュースそうです"] },
          { target: "集まった", opts: ["集まる|あつまる", "集まり|あつまり", "集まって|あつまって", "集まった|あつまった"] }
        ],
        u: "十万人 も 集まった そうです！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "seratus ribu orang juga berkumpul!"
      })
    ],

    tips: [
      {
        title: "1. Kutipan Langsung: Kalimat(Biasa) + そうです (N4-015)",
        content: "Menyampaikan informasi langsung dari media, buku, atau orang lain tanpa dugaan pribadi:\n\n• Sambungan Bentuk Biasa (KS-na & KB WAJIB pakai だ / だった):\n  - KK: 降るそうです / 退学したそうです\n  - KS-i: 暑いそうです (pertahankan い! Beda dengan 暑そうです = kelihatan panas)\n  - KS-na / KB: 静かだそうです / 先生だそうです / 以前先生だったそうです\n• Sumber info: [KB] によると、〜 (天気予報によると、明日は雨が降るそうです).\n• Perasaan orang ke-3: 帰りたいそうです / 欲しいそうです (hoaks/rumor kurang jelas tetap pakai らしいです)."
      },
      {
        title: "2. Review Seri Hujan (#1-#4): そうです (Gejala) & ようです (Situasi)",
        content: "1. 雨が降りそうです [KK(Masu) + そうです]\n   → Rupanya mau turun hujan sebentar lagi (ada gejala langsung seperti mendung, petir).\n\n2. 雨が降るようです [Kalimat Biasa + ようです (KS-na+な / KB+の)]\n   → Rupanya akan turun hujan (dugaan dari situasi & pengalaman: udara lembap, badan kurang enak).\n\n3. 雨が降っているようです\n   → Rupanya sedang turun hujan (mendengar suara hujan dari luar).\n\n4. 雨が降ったようです\n   → Rupanya sudah turun hujan (melihat bekas genangan air, jemuran basah, teman kehujanan)."
      },
      {
        title: "3. Review Seri Hujan (#5-#8): らしいです (Kabar Angin) vs そうです (Kutipan)",
        content: "5. 雨が降るらしいです [Kalimat Biasa + らしいです (KS-na/KB tanpa だ)]\n   → Katanya akan turun hujan (kabar angin tak langsung, mis. kata tetangga yg dengar ramalan cuaca).\n\n6. 雨が降ったらしいです\n   → Katanya sudah turun hujan saat itu (kata orang lain; pembicara tidak menyaksikan langsung).\n\n7. 雨が降るそうです [Kalimat Biasa + そうです]\n   → Katanya akan turun hujan (menyampaikan info langsung dari prakiraan cuaca radio).\n\n8. 雨が降ったそうです\n   → Katanya sudah turun hujan saat itu (menyampaikan info langsung dari penduduk setempat)."
      }
    ]
  },

  day12: {
    hafalan: [
      { k: "はずがありません", r: "はずがありません", a: "tidak mungkin ... (menyangkal kemungkinan secara keras)" },
      { k: "はずでした", r: "はずでした", a: "seharusnya ... (tetapi kenyataannya berlawanan)" },
      { k: "約束します", r: "やくそくします", a: "berjanji" },
      { k: "本当", r: "ほんとう", a: "sebenarnya / sungguhan" },
      { k: "豚肉", r: "ぶたにく", a: "daging babi" },
      { k: "休みます", r: "やすみます", a: "tidak masuk / libur / beristirahat" },
      { k: "バナナ", r: "バナナ", a: "pisang" },
      { k: "さっき", r: "さっき", a: "tadi / baru saja" },
      { k: "パスポート", r: "パスポート", a: "paspor" },
      { k: "アスカさん", r: "アスカさん", a: "Sdri. Asuka" },
      { k: "シンタさん", r: "シンタさん", a: "Sdri. Sinta" },
      { k: "ムスリム", r: "ムスリム", a: "muslim" },
      { k: "証拠", r: "しょうこ", a: "bukti" },
      { k: "記憶", r: "きおく", a: "ingatan" },
      { k: "鍵", r: "かぎ", a: "kunci" },
      { k: "閉めます", r: "しめます", a: "menutup / mengunci" },
      { k: "確認します", r: "かくにんします", a: "memastikan / mengecek" },
      { k: "準備します", r: "じゅんびします", a: "mempersiapkan" },
      { k: "送ります", r: "おくります", a: "mengirim" },
      { k: "忘れます", r: "わすれます", a: "lupa / melupakan" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: アスカさん、 もう 九時 五分 過ぎ です が、 デシさん は まだ 来ません ね。 アスカさん: でも、 昨日 九時 に 駅 の 前 で 会う 約束 を しました から、 デシさん は もうすぐ 来る はず です。",
        ro: "ブディ: アスカさん、 もう くじ ごふん すぎ です が、 デシさん は まだ きません ね。 アスカさん: でも、 きのう くじ に えき の まえ で あう やくそく を しました から、 デシさん は もうすぐ くる はず です。",
        id: "Budi: Asuka, sekarang sudah lewat jam sembilan lima menit, tetapi Desi belum datang ya. | Asuka: Tapi, kemarin kami berjanji bertemu di depan stasiun jam sembilan, jadi Desi pasti datang sebentar lagi.",
        slots: [
          { target: "会う", opts: ["会う|あう", "会って|あって", "会った|あった", "会おう|あおう"] },
          { target: "来る", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みたいです|みたいです"] }
        ],
        u: "デシさん は もうすぐ 来る はず です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Desi pasti datang sebentar lagi"
      }),
      buildN4Item({
        jp: "アユ: シンタさん、 机 の 上 を 探して います が、 何 が ない ん です か。 シンタさん: おかしい です ね。 さっき ここ に バナナ が あった はず です。 誰 か 食べた んでしょう か。",
        ro: "アユ: シンタさん、 つくえ の うえ を さがして います が、 なに が ない ん です か。 シンタさん: おかしい です ね。 さっき ここ に バナナ が あった はず です。 だれ か たべた んでしょう か。",
        id: "Ayu: Sinta, kamu sedang mencari sesuatu di atas meja, apa yang tidak ada? | Sinta: Aneh ya. Tadi pasti ada pisang di sini. Siapa gerangan yang memakannya ya.",
        slots: [
          { target: "おかしい です", opts: ["おかしい|おかしい", "おかしく|おかしく", "おかしかった|おかしかった", "おかしいです|おかしいです"] },
          { target: "あった", opts: ["ある|ある", "あり|あり", "あって|あって", "あった|あった"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "さっき ここ に バナナ が あった はず です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Tadi pasti ada pisang di sini"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 ケンさん に 書類 を 渡したい です が、 もう 帰りました か。 ケンジ: さっき 廊下 で 見かけました から、 ケンさん は まだ 会社 に いる はず です。 確認 して みましょう。",
        ro: "タロウ: ケンジさん、 ケンさん に しょるい を わたしたい です が、 もう かえりました か。 ケンジ: さっき ろうか で みかけました から、 ケンさん は まだ かいしゃ に いる はず です。 かくにん して みましょう。",
        id: "Taro: Kenji, saya ingin menyerahkan dokumen kepada Ken, apakah dia sudah pulang? | Kenji: Karena tadi saya melihatnya di lorong, Ken pasti masih ada di kantor. Mari kita coba pastikan.",
        slots: [
          { target: "渡したい", opts: ["渡す|わたす", "渡したい|わたしたい", "渡して|わたして", "渡した|わたした"] },
          { target: "いる", opts: ["いる|いる", "いて|いて", "いた|いた", "いよう|いよう"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みたいです|みたいです"] }
        ],
        u: "ケンさん は まだ 会社 に いる はず です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Ken pasti masih ada di kantor"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 田中さん は 来月 から 長い 休暇 を 取る らしい です ね。 ユミ: ええ、 前 に 本人 から 聞きました が、 今年 彼 は 結婚 する はず です よ。",
        ro: "さくら: ユミさん、 たなかさん は らいげつ から ながい きゅうか を とる らしい です ね。 ユミ: ええ、 まえ に ほんにん から ききました が、 ことし かれ は けっこん する はず です よ。",
        id: "Sakura: Yumi, kabarnya Mas Tanaka akan mengambil cuti panjang mulai bulan depan ya. | Yumi: Ya, sebelumnya saya dengar dari orangnya langsung, tahun ini dia pasti menikah lho.",
        slots: [
          { target: "長い", opts: ["長い|ながい", "長く|ながく", "長くて|ながくて", "長かった|ながかった"] },
          { target: "結婚 する", opts: ["結婚する|けっこんする", "結婚し|けっこんし", "結婚して|けっこんして", "結婚した|けっこんした"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "今年 彼 は 結婚 する はず です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tahun ini dia pasti menikah lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 今日 の 日本 の お客さん と 誰 が 話したら いい でしょう か。 シタ: アグスさん は 長く 日本 に 住んで いました から、 日本語 が できる はず です よ。",
        ro: "ブディ: シタさん、 きょう の にほん の おきゃくさん と だれ が はなしたら いい でしょう か。 シタ: アグスさん は ながく にほん に すんで いました から、 にほんご が できる はず です よ。",
        id: "Budi: Sita, sebaiknya siapa yang berbicara dengan tamu Jepang hari ini? | Sita: Karena Agus sudah lama tinggal di Jepang, dia pasti bisa berbahasa Jepang lho.",
        slots: [
          { target: "話したら", opts: ["話す|はなす", "話して|はなして", "話した|はなした", "話したら|はなしたら"] },
          { target: "できる", opts: ["できる|できる", "でき|でき", "できて|できて", "できた|できた"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "日本語 が できる はず です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti bisa berbahasa Jepang lho"
      }),
      buildN4Item({
        jp: "先生: リナさん、 どうして 昨日 の 宿題 を 出さなかった ん です か。 難しかった です か。 リナ: いいえ、 本当 は できる はず です。 ただ、 忙しくて 少し 忘れて いました。",
        ro: "せんせい: リナさん、 どうして きのう の しゅくだい を ださなかった ん です か。 むずかしかった です か。 リナ: いいえ、 ほんとう は できる はず です。 ただ、 いそがしくて すこし わすれて いました。",
        id: "Guru: Rina, kenapa kamu tidak mengumpulkan PR kemarin? Apakah sulit? | Rina: Tidak, sebenarnya seharusnya bisa. Hanya saja, karena sibuk saya agak lupa.",
        slots: [
          { target: "出さなかった", opts: ["出す|だす", "出さない|ださない", "出した|だした", "出さなかった|ださなかった"] },
          { target: "できる", opts: ["できる|できる", "でき|でき", "できて|できて", "できた|できた"] },
          { target: "忘れて", opts: ["忘れる|わすれる", "忘れ|わすれ", "忘れて|わすれて", "忘れた|わすれた"] }
        ],
        u: "本当 は できる はず です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "sebenarnya seharusnya bisa"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 最近 ジャカルタ で ケン を 全然 見かけない な。 ケンジ: 先週 東京 へ 発つ と 言って いた から、 彼 は 日本 に 行った はず です よ。",
        ro: "タロウ: ケンジ、 さいきん ジャカルタ で ケン を ぜんぜん みかけない な。 ケンジ: せんしゅう とうきょう へ たつ と いって いた から、 かれ は にほん に いった はず です よ。",
        id: "Taro: Kenji, akhir-akhir ini aku sama sekali tidak melihat Ken di Jakarta ya. | Kenji: Karena minggu lalu dia bilang akan berangkat ke Tokyo, dia pasti sudah pergi ke Jepang lho.",
        slots: [
          { target: "言って いた", opts: ["言う|いう", "言っていた|いっていた", "言った|いった", "言おう|いおう"] },
          { target: "行った", opts: ["行く|いく", "行って|いって", "行った|いった", "行かない|いかない"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "彼 は 日本 に 行った はず です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia pasti sudah pergi ke Jepang lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 デウィさん は まだ 来ません ね。 もう 三十分 も 待ちました よ。 シタ: 本当 に おかしい です ね。 今日 ここ で 会う と 約束 した はず です のに。",
        ro: "アユ: シタさん、 デウィさん は まだ きません ね。 もう さんじゅっぷん も まちました よ。 シタ: ほんとう に おかしい です ね。 きょう ここ で あう と やくそく した はず です のに。",
        id: "Ayu: Sita, Dewi belum juga datang ya. Kita sudah menunggu tiga puluh menit lho. | Sita: Benar-benar aneh ya. Padahal seharusnya kita sudah berjanji bertemu di sini hari ini.",
        slots: [
          { target: "待ちました", opts: ["待つ|まつ", "待って|まって", "待ちました|まちました", "待とう|まとう"] },
          { target: "約束 した", opts: ["約束する|やくそくする", "約束して|やくそくして", "約束した|やくそくした", "約束しよう|やくそくしよう"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "約束 した はず です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "seharusnya kita sudah berjanji"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 新しく 引っ越して きた 隣 の 人 は どんな 人 でしょう か。 ユミ: 昨日 重い 荷物 を 運ぶ の を 手伝って くれました から、 彼 は 親切 な はず です よ。",
        ro: "リナ: ユミさん、 あたらしく ひっこして きた となり の ひと は どんな ひと でしょう か。 ユミ: きのう おもい にもつ を はこぶ の を てつだって くれました から、 かれ は しんせつ な はず です よ。",
        id: "Rina: Yumi, kira-kira orang sebelah yang baru pindah itu orang seperti apa ya? | Yumi: Karena kemarin dia membantu membawakan barang berat, saya yakin dia pasti ramah lho.",
        slots: [
          { target: "重い", opts: ["重い|おもい", "重く|おもく", "重くて|おもくて", "重かった|おもかった"] },
          { target: "親切", opts: ["親切|しんせつ", "親切だ|しんせつだ", "親切で|しんせつで", "親切の|しんせつの"] },
          { target: "な はず です", opts: ["なはずです|なはずです", "のはずです|のはずです", "だはずです|だはずです", "はずです|はずです"] }
        ],
        u: "彼 は 親切 な はず です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya yakin dia pasti ramah lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 あの 留学生 は 中国語 が とても 流暢 です ね。 ケンジ: ええ、 前 に 赤い パスポート を 見ました から、 彼女 は 中国人 の はず です。",
        ro: "ブディ: ケンジさん、 あの りゅうがくせい は ちゅうごくご が とても りゅうちょう です ね。 ケンジ: ええ、 まえ に あかい パスポート を みました から、 かのじょ は ちゅうごくじん の はず です。",
        id: "Budi: Kenji, mahasiswa asing itu bahasa Mandarinnya sangat fasih ya. | Kenji: Ya, karena sebelumnya saya pernah melihat paspor merahnya, saya yakin dia pasti orang Tiongkok.",
        slots: [
          { target: "赤い", opts: ["赤い|あかい", "赤く|あかく", "赤くて|あかくて", "赤かった|あかかった"] },
          { target: "中国人", opts: ["中国人|ちゅうごくじん", "中国人だ|ちゅうごくじんだ", "中国人で|ちゅうごくじんで", "中国人な|ちゅうごくじんな"] },
          { target: "の はず です", opts: ["のはずです|のはずです", "なはずです|なはずです", "だはずです|だはずです", "はずです|はずです"] }
        ],
        u: "彼女 は 中国人 の はず です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya yakin dia pasti orang Tiongkok"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 今度 の パーティー で、 アグスさん は 豚肉 の 料理 を 食べます か。 ケンジ: 前 に 苦手 だ と 聞きました から、 多分 食べない はず です よ。",
        ro: "タロウ: ケンジさん、 こんど の パーティー で、 アグスさん は ぶたにく の りょうり を たべます か。 ケンジ: まえ に にがて だ と ききました から、 たぶん たべない はず です よ。",
        id: "Taro: Kenji, di pesta nanti apakah Agus makan masakan daging babi? | Kenji: Karena sebelumnya kudengar dia kurang suka, seingatku dia pasti tidak makan lho.",
        slots: [
          { target: "苦手 だ", opts: ["苦手|にがて", "苦手な|にがてな", "苦手で|にがてで", "苦手だ|にがてだ"] },
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べて|たべて", "食べた|たべた"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "多分 食べない はず です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "seingatku dia pasti tidak makan lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 この ポークカレー は アグスさん に も 出して いい です か。 ユミ: だめ です よ！ アグスさん は ムスリム です から、 豚肉 を 食べる はずがありません。",
        ro: "さくら: ユミさん、 この ポークカレー は アグスさん に も だして いい です か。 ユミ: だめ です よ！ アグスさん は ムスリム です から、 ぶたにく を たべる はずがありません。",
        id: "Sakura: Yumi, apakah kari babi ini boleh dihidangkan untuk Agus juga? | Yumi: Tidak boleh dong! Karena Agus seorang Muslim, dia tidak mungkin makan daging babi.",
        slots: [
          { target: "出して", opts: ["出す|だす", "出して|だして", "出した|だした", "出そう|だそう"] },
          { target: "食べる", opts: ["食べる|たべる", "食べない|たべない", "食べて|たべて", "食べた|たべた"] },
          { target: "はずがありません", opts: ["はずです|はずです", "はずがありません|はずがありません", "はずでした|はずでした", "かもしれません|かもしれません"] }
        ],
        u: "豚肉 を 食べる はずがありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak mungkin makan daging babi"
      }),
      buildN4Item({
        jp: "アユ: ブディさん、 今週 ケンさん は 日本 に います か。 ブディ: さっき 友達 から 聞きました が、 今週 は アメリカ へ 出張 中 らしい の で、 日本 に いない はず です。",
        ro: "アユ: ブディさん、 こんしゅう ケンさん は にほん に います か。 ブディ: さっき ともだち から ききました が、 こんしゅう は アメリカ へ しゅっちょう ちゅう らしい の で、 にほん に いない はず です。",
        id: "Ayu: Budi, minggu ini apakah Ken ada di Jepang? | Budi: Tadi saya dengar dari teman, kabarnya minggu ini dia sedang dinas ke Amerika, jadi dia pasti tidak ada di Jepang.",
        slots: [
          { target: "聞きました", opts: ["聞く|きく", "聞いて|きいて", "聞きました|ききました", "聞こう|きこう"] },
          { target: "いない", opts: ["いる|いる", "いない|いない", "いて|いて", "いた|いた"] },
          { target: "はず です", opts: ["はずです|はずです", "ほしいです|ほしいです", "つもりです|つもりです", "みます|みます"] }
        ],
        u: "日本 に いない はず です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti tidak ada di Jepang"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 ケンさん は 今 東京 に いる ん でしょう か。 シタ: いえ、 けさ ジャカルタ の 駅 で 会った ばかり です から、 今 日本 に いる はずがありません よ。",
        ro: "ブディ: シタさん、 ケンさん は いま とうきょう に いる ん でしょう か。 シタ: いえ、 けさ ジャカルタ の えき で あった ばかり です から、 いま にほん に いる はずがありません よ。",
        id: "Budi: Sita, apakah Ken sekarang ada di Tokyo? | Sita: Tidak, karena tadi pagi saya baru saja bertemu dengannya di stasiun Jakarta, tidak mungkin dia sekarang ada di Jepang lho.",
        slots: [
          { target: "会った", opts: ["会う|あう", "会って|あって", "会った|あった", "会わない|あわない"] },
          { target: "いる", opts: ["いる|いる", "いない|いない", "いて|いて", "いた|いた"] },
          { target: "はずがありません", opts: ["はずです|はずです", "はずがありません|はずがありません", "はずでした|はずでした", "みたいです|みたいです"] }
        ],
        u: "今 日本 に いる はずがありません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak mungkin dia sekarang ada di Jepang lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 会社 の 部屋 の 鍵 は 閉めました か。 ケンジ: ええ、 私 が 出る 前 に 二 回 も 確認 しました から、 閉める の を 忘れる はずがありません。",
        ro: "タロウ: ケンジさん、 かいしゃ の へや の かぎ は しめました か。 ケンジ: ええ、 わたし が でる まえ に に かい も かくにん しました から、 しめる の を わすれる はずがありません。",
        id: "Taro: Kenji, apakah kunci ruangan kantor sudah ditutup? | Kenji: Ya, karena sebelum keluar saya sudah mengeceknya sampai dua kali, tidak mungkin saya lupa menutupnya.",
        slots: [
          { target: "確認 しました", opts: ["確認する|かくにんする", "確認して|かくにんして", "確認しました|かくにんしました", "確認しよう|かくにんしよう"] },
          { target: "忘れる", opts: ["忘れる|わすれる", "忘れて|わすれて", "忘れた|わすれた", "忘れない|わすれない"] },
          { target: "はずがありません", opts: ["はずです|はずです", "はずがありません|はずがありません", "はずでした|はずでした", "つもりです|つもりです"] }
        ],
        u: "閉める の を 忘れる はずがありません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak mungkin saya lupa menutupnya"
      }),
      buildN4Item({
        jp: "ユミ: さくらさん、 今年 田中さん は 結婚 する 予定 だった でしょう？ さくら: ええ、 今年 彼 は 結婚 する はずでした が、 相手 が 急に 遠く へ 転勤 に なった そう です。",
        ro: "ゆみ: さくらさん、 ことし たなかさん は けっこん する よてい だった でしょう？ さくら: ええ、 ことし かれ は けっこん する はずでした が、 あいて が きゅうに とおく へ てんきん に なった そう です。",
        id: "Yumi: Sakura, tahun ini Mas Tanaka dijadwalkan menikah kan? | Sakura: Ya, seharusnya tahun ini dia menikah, tetapi katanya pasangannya tiba-tiba dipindah tugas ke tempat jauh.",
        slots: [
          { target: "結婚 する", opts: ["結婚する|けっこんする", "結婚し|けっこんし", "結婚して|けっこんして", "結婚した|けっこんした"] },
          { target: "はずでした", opts: ["はずです|はずです", "はずでした|はずでした", "はずがありません|はずがありません", "ほしいです|ほしいです"] },
          { target: "遠く へ", opts: ["遠い|とおい", "遠くへ|とおくへ", "遠くて|とおくて", "遠かった|とおかった"] }
        ],
        u: "今年 彼 は 結婚 する はずでした",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "seharusnya tahun ini dia menikah"
      }),
      buildN4Item({
        jp: "アユ: ブディさん、 今週 の 土曜日 は 休みます よ ね。 一緒 に 出かけましょう。 ブディ: ごめんなさい。 土曜日 は 会社 を 休む はずでした が、 急 な 用事 で 出勤 に なりました。",
        ro: "アユ: ブディさん、 こんしゅう の どようび は やすみます よ ね。 いっしょ に でかけましょう。 ブディ: ごめんなさい。 どようび は かいしゃ を やすむ はずでした が、 きゅう な ようじ で しゅっきん に なりました。",
        id: "Ayu: Budi, Sabtu minggu ini kamu libur kan. Ayo pergi jalan bersama. | Budi: Maaf. Seharusnya hari Sabtu saya tidak masuk kerja, tetapi karena urusan mendadak jadi masuk kerja.",
        slots: [
          { target: "休む", opts: ["休む|やすむ", "休んで|やすんで", "休んだ|やすんだ", "休もう|やすもう"] },
          { target: "はずでした", opts: ["はずです|はずです", "はずでした|はずでした", "はずがありません|はずがありません", "つもりです|つもりです"] },
          { target: "急 な", opts: ["急|きゅう", "急な|きゅうな", "急で|きゅうで", "急だ|きゅうだ"] }
        ],
        u: "土曜日 は 会社 を 休む はずでした",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Seharusnya hari Sabtu saya tidak masuk kerja"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 昨日 準備 した 荷物 は もう お客さん に 送りました か。 シタ: はい、 昨日 送る はずでした が、 住所 に 間違い が あって 今日 送る こと に なりました。",
        ro: "ブディ: シタさん、 きのう じゅんび した にもつ は もう おきゃくさん に おくりました か。 シタ: はい、 きのう おくる はずでした が、 じゅうしょ に まちがい が あって きょう おくる こと に なりました。",
        id: "Budi: Sita, apakah barang yang disiapkan kemarin sudah dikirim ke pelanggan? | Sita: Ya, seharusnya dikirim kemarin, tetapi ada kesalahan di alamat sehingga jadinya dikirim hari ini.",
        slots: [
          { target: "準備 した", opts: ["準備する|じゅんびする", "準備して|じゅんびして", "準備した|じゅんびした", "準備しよう|じゅんびしよう"] },
          { target: "送る", opts: ["送る|おくる", "送って|おくって", "送った|おくった", "送らない|おくらない"] },
          { target: "はずでした", opts: ["はずです|はずです", "はずでした|はずでした", "はずがありません|はずがありません", "みます|みます"] }
        ],
        u: "昨日 送る はずでした が",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "seharusnya dikirim kemarin, tetapi"
      }),
      buildN4Item({
        jp: "ケンジ: タロウさん、 私 の 記憶 では、 ここ に 大事 な 証拠 の 写真 を しまった はず です。 タロウ: 本当 です か！ じゃあ、 この 引き出し の 中 に ある はず です ね。",
        ro: "ケンジ: タロウさん、 わたし の きおく では、 ここ に だいじ な しょうこ の しゃしん を しまった はず です。 タロウ: ほんとう です か！ じゃあ、 この ひきだし の なか に ある はず です ね。",
        id: "Kenji: Taro, menurut ingatanku, foto bukti penting seharusnya kusimpan di sini. | Taro: Benarkah! Kalau begitu, pasti ada di dalam laci ini ya.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "しまった", opts: ["しまう|しまう", "しまって|しまって", "しまった|しまった", "しまおう|しまおう"] },
          { target: "ある", opts: ["ある|ある", "あり|あり", "あって|あって", "あった|あった"] }
        ],
        u: "ここ に 大事 な 証拠 の 写真 を しまった はず です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "foto bukti penting seharusnya kusimpan di sini"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 ケンジさん は いつも ルール を きちんと 守る 準備 が できて います ね。 ユミ: ええ、 彼 が 約束 を 破る はずがありません。 信頼 できる 人 です よ。",
        ro: "リナ: ユミさん、 ケンジさん は いつも ルール を きちんと まもる じゅんび が できて います ね。 ユミ: ええ、 かれ が やくそく を やぶる はずがありません。 しんらい できる ひと です よ。",
        id: "Rina: Yumi, Kenji selalu siap mematuhi aturan dengan rapi ya. | Yumi: Ya, tidak mungkin dia melanggar janji. Dia orang yang bisa dipercaya lho.",
        slots: [
          { target: "守る", opts: ["守る|まもる", "守って|まもって", "守った|まもった", "守ろう|まもろう"] },
          { target: "破る", opts: ["破る|やぶる", "破って|やぶって", "破った|やぶった", "破らない|やぶらない"] },
          { target: "はずがありません", opts: ["はずです|はずです", "はずがありません|はずがありません", "はずでした|はずでした", "つもりです|つもりです"] }
        ],
        u: "彼 が 約束 を 破る はずがありません。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "tidak mungkin dia melanggar janji"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "アスカさん: シンタさん、 デシさん は さっき 駅 に 着いた と 連絡 しました よ。 シンタさん: よかった！ じゃあ、 あと 五分 で ここ に 着く はず です ね。",
        ro: "アスカさん: シンタさん、 デシさん は さっき えき に ついた と れんらく しました よ。 シンタさん: よかった！ じゃあ、 あと ごふん で ここ に つく はず です ね。",
        id: "Asuka: Sinta, Desi tadi menghubungi bahwa dia sudah tiba di stasiun lho. | Sinta: Syukurlah! Kalau begitu, dalam lima menit lagi dia pasti tiba di sini ya.",
        slots: [
          { target: "連絡 しました", opts: ["連絡する|れんらくする", "連絡して|れんらくして", "連絡しました|れんらくしました", "連絡しよう|れんらくしよう"] },
          { target: "着く", opts: ["着く|つく", "着いて|ついて", "着いた|ついた", "着こう|つこう"] },
          { target: "はず です", opts: ["はずです|はずです", "はずでした|はずでした", "はずがありません|はずがありません", "ほしいです|ほしいです"] }
        ],
        u: "あと 五分 で ここ に 着く はず です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dalam lima menit lagi dia pasti tiba di sini ya"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 あの レストラン の 新しい 店員 は 仕事 が とても 丁寧 です ね。 ケンジ: ええ、 お客さん へ の 態度 も とても 真面目 な はず です よ。",
        ro: "ブディ: ケンジさん、 あの レストラン の あたらしい てんいん は しごと が とても ていねい です ね。 ケンジ: ええ、 おきゃくさん へ の たいど も とても まじめ な はず です よ。",
        id: "Budi: Kenji, pelayan baru di restoran itu kerjanya sangat teliti ya. | Kenji: Ya, sikapnya terhadap pelanggan juga pasti sangat tekun lho.",
        slots: [
          { target: "丁寧 です", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧で|ていねいで", "丁寧です|ていねいです"] },
          { target: "真面目", opts: ["真面目|まじめ", "真面目だ|まじめだ", "真面目で|まじめで", "真面目の|まじめの"] },
          { target: "な はず です", opts: ["なはずです|なはずです", "のはずです|のはずです", "だはずです|だはずです", "はずです|はずです"] }
        ],
        u: "とても 真面目 な はず です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pasti sangat tekun lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 玄関 に 置いて ある あの 大きな スーツケース は 誰 の です か。 ユミ: 明日 出発 する 先生 の はず です よ。",
        ro: "さくら: ユミさん、 げんかん に おいて ある あの おおきな スーツケース は だれ の です か。 ユミ: あした しゅっぱつ する せんせい の はず です よ。",
        id: "Sakura: Yumi, koper besar yang diletakkan di pintu masuk itu milik siapa? | Yumi: Pasti milik guru yang berangkat besok lho.",
        slots: [
          { target: "大きな", opts: ["大きい|おおきい", "大きな|おおきな", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "先生", opts: ["先生|せんせい", "先生だ|せんせいだ", "先生な|せんせいな", "先生で|せんせいで"] },
          { target: "の はず です", opts: ["のはずです|のはずです", "なはずです|なはずです", "だはずです|だはずです", "はずです|はずです"] }
        ],
        u: "明日 出発 する 先生 の はず です よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Pasti milik guru yang berangkat besok lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 昨日 は 一緒 に 映画 を 見る 予定 だった でしょう？ ケンジ: はい、 楽しい 時間 を 過ごす はずでした が、 急 に 残業 が 入って しまいました。",
        ro: "タロウ: ケンジさん、 きのう は いっしょ に えいが を みる よてい だった でしょう？ ケンジ: はい、 たのしい じかん を すごす はずでした が、 きゅう に ざんぎょう が はいって しまいました。",
        id: "Taro: Kenji, kemarin dijadwalkan menonton film bersama kan? | Kenji: Ya, seharusnya kami menghabiskan waktu yang menyenangkan, tetapi tiba-tiba ada lembur.",
        slots: [
          { target: "楽しい", opts: ["楽しい|たのしい", "楽しく|たのしく", "楽しくて|たのしくて", "楽しかった|たのしかった"] },
          { target: "過ごす", opts: ["過ごす|すごす", "過ごして|すごして", "過ごした|すごした", "過ごそう|すごそう"] },
          { target: "はずでした", opts: ["はずです|はずです", "はずでした|はずでした", "はずがありません|はずがありません", "つもりです|つもりです"] }
        ],
        u: "楽しい 時間 を 過ごす はずでした が",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "seharusnya kami menghabiskan waktu yang menyenangkan, tetapi"
      }),
      buildN4Item({
        jp: "ブディ: リナさん、 さっき 試験 の 結果 を 見ました が、 ケンジさん が 落ちた そう です。 リナ: えっ！ 毎日 あんなに 勉強 した のに、 落ちる はずがありません よ！",
        ro: "ブディ: リナさん、 さっき しけん の けっか を みました が、 ケンジさん が おちた そう です。 リナ: えっ！ まいにち あんなに べんきょう した のに、 おちる はずがありません よ！",
        id: "Budi: Rina, tadi saya melihat hasil ujian, katanya Kenji tidak lulus. | Rina: Hah! Padahal setiap hari belajar sekeras itu, tidak mungkin dia tidak lulus lho!",
        slots: [
          { target: "勉強 した", opts: ["勉強する|べんきょうする", "勉強して|べんきょうして", "勉強した|べんきょうした", "勉強しよう|べんきょうしよう"] },
          { target: "落ちる", opts: ["落ちる|おちる", "落ちて|おちて", "落ちた|おちた", "落ちない|おちない"] },
          { target: "はずがありません", opts: ["はずです|はずです", "はずがありません|はずがありません", "はずでした|はずでした", "かもしれません|かもしれません"] }
        ],
        u: "落ちる はずがありません よ！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak mungkin dia tidak lulus lho!"
      })
    ],

    tips: [
      {
        title: "1. Keyakinan Kuat Berdasarkan Alasan/Bukti: はずです (N4-018)",
        content: "Menunjukkan keyakinan pembicara bahwa sesuatu 'pasti / seharusnya' terjadi berdasarkan alasan atau bukti yang kuat:\n\n• KK / KS-i (Bentuk Biasa) + はずです:\n  デシさんはもうすぐ来るはずです (karena sudah berjanji).\n• KS-na (+ な) + はずです → 親切なはずです。\n• KB (+ の) + はずです → 彼女は中国人のはずです。"
      },
      {
        title: "2. Kalimat Negatif: 〜ないはずです vs 〜はずがありません",
        content: "Ada 2 cara menyangkal dengan tingkat penegasan berbeda:\n\n1) Kalimat(Bentuk Biasa Negatif) + はずです → 'seharusnya/pasti tidak ...'\n   Contoh: 豚肉を食べないはずです (seingat saya dia tidak suka).\n   Contoh: いないはずです (katanya pergi ke Amerika minggu ini).\n2) Kalimat(Bentuk Biasa) + はずがありません → 'tidak mungkin ...!' (penolakan keras)\n   Contoh: 食べるはずがありません (karena dia seorang Muslim)."
      },
      {
        title: "3. Bentuk Lampau: 〜はずでした ('Seharusnya, Tapi Kenyataannya Lain')",
        content: "Bentuk lampau はずでした menyatakan bahwa rencana atau keyakinan pembicara di masa lalu ternyata TIDAK terjadi seperti yang diharapkan:\n\n• 今年、彼は結婚するはずでした (Seharusnya tahun ini dia menikah, tapi ternyata batal).\n• 土曜日は会社を休むはずでした (Seharusnya Sabtu libur, tapi ternyata masuk kerja karena urusan mendadak)."
      }
    ]
  },

  day13: {
    hafalan: [
      { k: "すぎます", r: "すぎます", a: "terlalu ... / berlebihan (KK Masu / KS)" },
      { k: "すぎました", r: "すぎました", a: "terlalu banyak melakukan (lampau)" },
      { k: "すぎないで", r: "すぎないで", a: "jangan terlalu ... (dengan ください)" },
      { k: "すぎては", r: "すぎては", a: "tidak boleh terlalu ... (dengan いけません)" },
      { k: "遊びます", r: "あそびます", a: "bermain / jalan-jalan" },
      { k: "寝ます", r: "ねます", a: "tidur" },
      { k: "やせます", r: "やせます", a: "menjadi kurus" },
      { k: "やせすぎ", r: "やせすぎ", a: "terlalu kurus (kata benda)" },
      { k: "食べすぎ", r: "たべすぎ", a: "terlalu banyak makan (kata benda)" },
      { k: "飲みすぎ", r: "のみすぎ", a: "terlalu banyak minum (kata benda)" },
      { k: "注意します", r: "ちゅういします", a: "memperhatikan / mewaspadai" },
      { k: "コーヒー", r: "コーヒー", a: "kopi" },
      { k: "甘い", r: "あまい", a: "manis (KS-i)" },
      { k: "牛肉", r: "ぎゅうにく", a: "daging sapi" },
      { k: "複雑", r: "ふくざつ", a: "rumit / kompleks (KS-na)" },
      { k: "生意気", r: "なまいき", a: "sombong / sok (KS-na)" },
      { k: "昼", r: "ひる", a: "siang hari" },
      { k: "太ります", r: "ふとります", a: "bertambah gemuk" },
      { k: "健康", r: "けんこう", a: "kesehatan" },
      { k: "買います", r: "かいます", a: "membeli" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 さっき から ずっと せき が 出て いて つらそう です ね。 ケンジ: ええ、 昨日 仕事 で ストレス が たまって、 タバコ を 吸い すぎました。 ブディ: 体 に 悪い です よ。",
        ro: "ブディ: ケンジさん、 さっき から ずっと せき が でて いて つらそう です ね。 ケンジ: ええ、 きのう しごと で ストレス が たまって、 タバコ を すい すぎました。 ブディ: からだ に わるい です よ。",
        id: "Budi: Kenji, sejak tadi kamu terus batuk dan terlihat tidak enak badan ya. | Kenji: Ya, kemarin karena stres menumpuk akibat pekerjaan, saya terlalu banyak merokok. | Budi: Tidak baik bagi tubuh lho.",
        slots: [
          { target: "吸い", opts: ["吸う|すう", "吸い|すい", "吸って|すって", "吸った|すった"] },
          { target: "すぎました", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] },
          { target: "悪い", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪かった|わるかった"] }
        ],
        u: "タバコ を 吸い すぎました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlalu banyak merokok"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 今日 は 少し 眠そう で 元気 が ない ね。 ケンジ: うん、 昨日 は テスト の 前 なのに、 ゲーム で 遊び すぎました。 タロウ: 今日 は 早く 寝た ほうがいい よ。",
        ro: "タロウ: ケンジ、 きょう は すこし ねむそう で げんき が ない ね。 ケンジ: うん、 きのう は テスト の まえ なのに、 ゲーム で あそび すぎました。 タロウ: きょう は はやく ねた ほうがいい よ。",
        id: "Taro: Kenji, hari ini kamu terlihat agak mengantuk dan kurang bersemangat ya. | Kenji: Ya, kemarin padahal sebelum ujian, aku terlalu banyak main game. | Taro: Hari ini sebaiknya cepat tidur lho.",
        slots: [
          { target: "遊び", opts: ["遊ぶ|あそぶ", "遊び|あそび", "遊んで|あそんで", "遊んだ|あそんだ"] },
          { target: "すぎました", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] },
          { target: "寝た", opts: ["寝る|ねる", "寝て|ねて", "寝た|ねた", "寝よう|ねよう"] }
        ],
        u: "ゲーム で 遊び すぎました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlalu banyak main game"
      }),
      buildN4Item({
        jp: "母: ブディ、 もう 昼 です よ！ いつ まで 寝て いる ん です か。 ブディ: ふわあ、 本当 だ。 昨日 の 夜 遅く まで 起きて いた せい で、 寝 すぎました。",
        ro: "はは: ブディ、 もう ひる です よ！ いつ まで ねて いる ん です か。 ブディ: ふわあ、 ほんとう だ。 きのう の よる おそく まで おきて いた せい で、 ね すぎました。",
        id: "Ibu: Budi, sudah siang lho! Sampai kapan kamu mau tidur? | Budi: Huaah, benar juga. Gara-gara begadang sampai larut malam kemarin, saya terlalu banyak tidur.",
        slots: [
          { target: "寝て", opts: ["寝る|ねる", "寝|ね", "寝て|ねて", "寝た|ねた"] },
          { target: "寝", opts: ["寝る|ねる", "寝|ね", "寝て|ねて", "寝た|ねた"] },
          { target: "すぎました", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "もう 昼 です よ！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah siang lho!"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 レバラン の 料理 が とても 美味しそう で、 お皿 に いっぱい 取って しまいました。 シタ: 健康 に よくない です から、 一度 に 食べ すぎないで ください ね。",
        ro: "アユ: シタさん、 レバラン の りょうり が とても おいしそう で、 おさら に いっぱい とって しまいました。 シタ: けんこう に よくない です から、 いちど に たべ すぎないで ください ね。",
        id: "Ayu: Sita, masakan Lebaran kelihatan sangat enak sehingga saya mengambil penuh di piring. | Sita: Karena tidak baik bagi kesehatan, jangan terlalu banyak makan sekaligus ya.",
        slots: [
          { target: "よくない です", opts: ["いいです|いいです", "よくないです|よくないです", "よかったです|よかったです", "よさそうです|よさそうです"] },
          { target: "食べ", opts: ["食べる|たべる", "食べ|たべ", "食べて|たべて", "食べた|たべた"] },
          { target: "すぎないで", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "一度 に 食べ すぎないで ください ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jangan terlalu banyak makan sekaligus ya"
      }),
      buildN4Item({
        jp: "医者: ケンジさん、 最近 のど の 痛み が 続いて いる みたい です ね。 ケンジ: はい、 つい 吸って しまいます。 医者: 治る まで、 タバコ を 吸い すぎないで ください。",
        ro: "いしゃ: ケンジさん、 さいきん のど の いたみ が つづいて いる みたい です ね。 ケンジ: はい、 つい すって しまいます。 いしゃ: なおる まで、 タバコ を すい すぎないで ください。",
        id: "Dokter: Kenji, belakangan ini sakit tenggorokannya rupanya terus berlanjut ya. | Kenji: Ya, tanpa sadar saya merokok terus. | Dokter: Sampai sembuh, jangan terlalu banyak merokok.",
        slots: [
          { target: "吸って", opts: ["吸う|すう", "吸い|すい", "吸って|すって", "吸った|すった"] },
          { target: "吸い", opts: ["吸う|すう", "吸い|すい", "吸って|すって", "吸わない|すわない"] },
          { target: "すぎないで", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "タバコ を 吸い すぎないで ください。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jangan terlalu banyak merokok"
      }),
      buildN4Item({
        jp: "先生: みなさん、 来月 は いよいよ 大切 な 卒業 試験 です よ。 学生: はい！ でも、 毎日 少し くらい は 休んで も いい です か。 先生: ええ、 ただ 遊び すぎては いけません。",
        ro: "せんせい: みなさん、 らいげつ は いよいよ たいせつ な そつぎょう しけん です よ。 がくせい: はい！ でも、 まいにち すこし くらい は やすんで も いい です か。 先生: ええ、 ただ あそび すぎては いけません。",
        id: "Guru: Semuanya, bulan depan akhirnya ujian kelulusan yang penting lho. | Murid: Baik! Tapi, setiap hari apakah boleh beristirahat sebentar? | Guru: Ya, hanya saja tidak boleh terlalu banyak bermain.",
        slots: [
          { target: "大切 な", opts: ["大切|たいせつ", "大切な|たいせつな", "大切で|たいせつで", "大切だ|たいせつだ"] },
          { target: "遊び", opts: ["遊ぶ|あそぶ", "遊び|あそび", "遊んで|あそんで", "遊んだ|あそんだ"] },
          { target: "すぎては", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "遊び すぎては いけません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak boleh terlalu banyak bermain"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 最近 ケンさん が 前 より ずっと 細く 見えます ね。 ユミ: ええ、 あまり ご飯 を 食べない ので、 彼 は やせすぎ です よ。 もっと 食べて ほしい です。",
        ro: "さくら: ユミさん、 さいきん ケンさん が まえ より ずっと ほそく みえます ね。 ユミ: ええ、 あまり ごはん を たべない ので、 かれ は やせすぎ です よ。 もっと たべて ほしい です。",
        id: "Sakura: Yumi, akhir-akhir ini Ken terlihat jauh lebih kurus daripada sebelumnya ya. | Yumi: Ya, karena dia tidak begitu makan nasi, dia terlalu kurus lho. Saya ingin dia makan lebih banyak.",
        slots: [
          { target: "細く", opts: ["細い|ほそい", "細く|ほそく", "細くて|ほそくて", "細かった|ほそかった"] },
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べて|たべて", "食べた|たべた"] },
          { target: "やせすぎ", opts: ["やせる|やせる", "やせて|やせて", "やせすぎ|やせすぎ", "やせました|やせました"] }
        ],
        u: "彼 は やせすぎ です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia terlalu kurus lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 年末 の パーティー が 多くて、 最近 少し 太りました。 シタ: 私も です。 健康 の ため に、 食べすぎ、 飲みすぎ に 注意 しましょう ね。",
        ro: "ブディ: シタさん、 ねんまつ の パーティー が おおくて、 さいきん すこし ふとりました。 シタ: わたしも です。 けんこう の ため に、 たべすぎ、 のみすぎ に ちゅうい しましょう ね。",
        id: "Budi: Sita, akhir tahun pestanya banyak sehingga belakangan ini berat badanku agak naik. | Sita: Saya juga. Demi kesehatan, mari perhatikan jangan sampai terlalu banyak makan dan terlalu banyak minum ya.",
        slots: [
          { target: "多くて", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "太りました", opts: ["太る|ふとる", "太って|ふとって", "太りました|ふとりました", "太ろう|ふとろう"] },
          { target: "注意 しましょう", opts: ["注意する|ちゅういする", "注意して|ちゅういして", "注意しよう|ちゅういしよう", "注意しましょう|ちゅういしましょう"] }
        ],
        u: "食べすぎ、 飲みすぎ に 注意 しましょう ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mari perhatikan jangan sampai terlalu banyak makan dan terlalu banyak minum ya"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 甘い 食べ物 は 好き です か。 この 店 の ドリンク は どう です か。 アユ: 砂糖 が いっぱい 入っていて、 この コーヒー は 甘 すぎます ね。",
        ro: "リナ: アユさん、 あまい たべもの は すき です か。 この みせ の ドリンク は どう です か。 アユ: さとう が いっぱい はいっていて、 この コーヒー は あま すぎます ね。",
        id: "Rina: Ayu, apakah kamu suka makanan manis? Bagaimana minuman di toko ini? | Ayu: Gulanya dimasukkan banyak sekali, kopi ini terlalu manis ya.",
        slots: [
          { target: "甘い", opts: ["甘い|あまい", "甘|あま", "甘く|あまく", "甘くて|あまくて"] },
          { target: "甘", opts: ["甘い|あまい", "甘|あま", "甘く|あまく", "甘かった|あまかった"] },
          { target: "すぎます", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "この コーヒー は 甘 すぎます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kopi ini terlalu manis ya"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今日 は 豪華 な すき焼き を 作りましょう か。 ケンジ: うーん、 値段 を 見ました が、 この 牛肉 は 高 すぎます よ。 鶏肉 に しましょう。",
        ro: "ブディ: ケンジさん、 きょう は ごうか な すきやき を つくりましょう か。 ケンジ: うーん、 ねだん を みました が、 この ぎゅうにく は たか すぎます よ。 とりにく に しましょう。",
        id: "Budi: Kenji, hari ini bagaimana kalau kita membuat sukiyaki mewah? | Kenji: Hmm, tadi kulihat harganya, daging sapi ini terlalu mahal lho. Ayo ganti daging ayam saja.",
        slots: [
          { target: "豪華 な", opts: ["豪華|ごうか", "豪華な|ごうかな", "豪華で|ごうかで", "豪華だ|ごうかだ"] },
          { target: "高", opts: ["高い|たかい", "高|たか", "高く|たかく", "高くて|たかくて"] },
          { target: "すぎます", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "この 牛肉 は 高 すぎます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "daging sapi ini terlalu mahal lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 さっき から ずっと 難しい 顔 で 考え込んで います ね。 ケンジ: ええ、 条件 が 多くて、 この 問題 は 複雑 すぎます よ。",
        ro: "タロウ: ケンジさん、 さっき から ずっと むずかしい かお で かんがえこんで います ね。 ケンジ: ええ、 じょうけん が おおくて、 この もんだい は ふくざつ すぎます よ。",
        id: "Taro: Kenji, sejak tadi kamu terus berpikir keras dengan wajah serius ya. | Kenji: Ya, syaratnya banyak sekali, masalah ini terlalu rumit lho.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "複雑", opts: ["複雑|ふくざつ", "複雑な|ふくざつな", "複雑で|ふくざつで", "複雑だ|ふくざつだ"] },
          { target: "すぎます", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "この 問題 は 複雑 すぎます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "masalah ini terlalu rumit lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 あの 新入社員 は 先輩 の アドバイス も 全然 聞きません ね。 シタ: ええ、 まだ 入った ばかり なのに、 彼 は 生意気 すぎます よ。",
        ro: "アユ: シタさん、 あの しんにゅうしゃいん は せんぱい の アドバイス も ぜんぜん ききません ね。 シタ: ええ、 まだ はいった ばかり なのに、 かれ は なまいき すぎます よ。",
        id: "Ayu: Sita, karyawan baru itu nasihat senior pun sama sekali tidak didengarkan ya. | Sita: Ya, padahal baru saja masuk kerja, dia terlalu sombong lho.",
        slots: [
          { target: "聞きません", opts: ["聞く|きく", "聞いて|きいて", "聞きません|ききません", "聞いた|きいた"] },
          { target: "生意気", opts: ["生意気|なまいき", "生意気な|なまいきな", "生意気で|なまいきで", "生意気だ|なまいきだ"] },
          { target: "すぎます", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "彼 は 生意気 すぎます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia terlalu sombong lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 セール で たくさん 安い 服 を 買いました ね！ ユミ: ええ、 でも クローゼット に 入らない くらい 買い すぎました。 お金 を 使い すぎないで ほしい です ね。",
        ro: "さくら: ユミさん、 セール で たくさん やすい ふく を かいました ね！ ユミ: ええ、 でも クローゼット に はいらない くらい かい すぎました。 おかね を つかい すぎないで ほしい です ね。",
        id: "Sakura: Yumi, kamu membeli banyak baju murah saat obral ya! | Yumi: Ya, tetapi saya terlalu banyak membeli sampai tidak muat di lemari. Saya berharap tidak terlalu banyak menghabiskan uang ya.",
        slots: [
          { target: "安い", opts: ["安い|やすい", "安く|やすく", "安くて|やすくて", "安かった|やすかった"] },
          { target: "買い", opts: ["買う|かう", "買い|かい", "買って|かって", "買った|かった"] },
          { target: "すぎました", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "クローゼット に 入らない くらい 買い すぎました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya terlalu banyak membeli sampai tidak muat di lemari"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 残業 が 多くて 体 が だるい です。 ケンジ: 毎日 遅く まで 働き すぎました ね。 もう少し 休んだ ほうがいい です よ。",
        ro: "ブディ: ケンジさん、 さいきん ざんぎょう が おおくて からだ が だるい です。 ケンジ: まいにち おそく まで はたらき すぎました ね。 もうすこし やすんだ ほうがいい です よ。",
        id: "Budi: Kenji, belakangan ini lemburnya banyak sehingga badanku terasa lemas. | Kenji: Kamu terlalu banyak bekerja sampai larut setiap hari ya. Sebaiknya beristirahat sedikit lagi lho.",
        slots: [
          { target: "働き", opts: ["働く|はたらく", "働き|はたらき", "働いて|はたらいて", "働いた|はたらいた"] },
          { target: "すぎました", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] },
          { target: "休んだ", opts: ["休む|やすむ", "休んで|やすんで", "休んだ|やすんだ", "休まない|やすまない"] }
        ],
        u: "毎日 遅く まで 働き すぎました ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Kamu terlalu banyak bekerja sampai larut setiap hari ya"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 さっき 買った ラーメン を もう 食べました か。 シタ: いえ、 唐辛子 を 入れ すぎた せい か、 辛 すぎて 食べられません。",
        ro: "アユ: シタさん、 さっき かった ラーメン を もう たべました か。 シタ: いえ、 とうがらし を いれ すぎた せい か、 から すぎて たべられません。",
        id: "Ayu: Sita, apakah kamu sudah makan ramen yang dibeli tadi? | Sita: Belum, entah karena terlalu banyak memasukkan cabai, terlalu pedas sampai tidak bisa dimakan.",
        slots: [
          { target: "入れ", opts: ["入れる|いれる", "入れ|いれ", "入れて|いれて", "入れた|いれた"] },
          { target: "辛", opts: ["辛い|からい", "辛|から", "辛く|からく", "辛くて|からくて"] },
          { target: "すぎて", opts: ["すぎる|すぎる", "すぎて|すぎて", "すぎます|すぎます", "すぎた|すぎた"] }
        ],
        u: "辛 すぎて 食べられません。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlalu pedas sampai tidak bisa dimakan"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 この カバン は 荷物 を 入れ すぎて、 とても 重く なった よ。 ケンジ: 本当 だ！ 重 すぎます から、 いらない 物 は 出した ほうがいい ね。",
        ro: "タロウ: ケンジ、 この カバン は にもつ を いれ すぎて、 とても おもく なった よ。 ケンジ: ほんとう だ！ おも すぎます から、 いらない もの は だした ほうがいい ね。",
        id: "Taro: Kenji, tas ini karena terlalu banyak memasukkan barang jadi sangat berat lho. | Kenji: Benar ya! Karena terlalu berat, sebaiknya keluarkan barang yang tidak perlu ya.",
        slots: [
          { target: "入れ", opts: ["入れる|いれる", "入れ|いれ", "入れて|いれて", "入れた|いれた"] },
          { target: "重く", opts: ["重い|おもい", "重|おも", "重く|おもく", "重くて|おもくて"] },
          { target: "重", opts: ["重い|おもい", "重|おも", "重く|おもく", "重かった|おもかった"] }
        ],
        u: "重 すぎます から",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Karena terlalu berat"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 新しい アパートメント は どう です か。 ユミ: 部屋 は とても きれい な の ですが、 駅 から 遠 すぎて 通勤 が 大変 です。",
        ro: "リナ: ユミさん、 あたらしい アパートメント は どう です か。 ユミ: へや は とても きれい な の ですが、 えき から とお すぎて つうきん が たいへん です。",
        id: "Rina: Yumi, bagaimana apartemen barumu? | Yumi: Kamarnya sangat bersih sih, tetapi karena terlalu jauh dari stasiun perjalanan ke kantornya berat.",
        slots: [
          { target: "きれい な", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "遠", opts: ["遠い|とおい", "遠|とお", "遠く|とおく", "遠くて|とおくて"] },
          { target: "すぎて", opts: ["すぎる|すぎる", "すぎて|すぎて", "すぎます|すぎます", "すぎた|すぎた"] }
        ],
        u: "駅 から 遠 すぎて 通勤 が 大変 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlalu jauh dari stasiun perjalanan ke kantornya berat"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 冬 の 日本 の 部屋 は とても 寒い らしい です よ。 シタ: ええ、 でも エアコン を つけ すぎては いけません よ。 電気代 が 高く なります から。",
        ro: "ブディ: シタさん、 ふゆ の にほん の へや は とても さむい らしい です よ。 シタ: ええ、 でも エアコン を つけ すぎては いけません よ。 でんきだい が たかく なります から。",
        id: "Budi: Sita, kabarnya kamar Jepang saat musim dingin sangat dingin lho. | Sita: Ya, tetapi tidak boleh terlalu berlebihan menyalakan AC lho. Karena tagihan listriknya akan menjadi mahal.",
        slots: [
          { target: "つけ", opts: ["つける|つける", "つけ|つけ", "つけて|つけて", "つけた|つけた"] },
          { target: "すぎては", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] },
          { target: "高く", opts: ["高い|たかい", "高|たか", "高く|たかく", "高くて|たかくて"] }
        ],
        u: "エアコン を つけ すぎては いけません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak boleh terlalu berlebihan menyalakan AC lho"
      }),
      buildN4Item({
        jp: "先生: ブディさん、 最近 顔色 が 悪くて やせました ね。 どう した ん です か。 ブディ: アルバイト を 増やし すぎて、 ちょっと 寝 すぎない ように 頑張っていたら 疲れました。",
        ro: "せんせい: ブディさん、 さいきん かおいろ が わるくて やせました ね。 どう した ん です か。 ブディ: アルバイト を ふやし すぎて、 ちょっと ね すぎない ように がんばっていたら つかれました。",
        id: "Guru: Budi, belakangan ini wajahmu pucat dan menjadi kurus ya. Ada apa? | Budi: Saya terlalu banyak menambah kerja paruh waktu, dan ketika berusaha agar tidak terlalu banyak tidur malah kelelahan.",
        slots: [
          { target: "悪くて", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪かった|わるかった"] },
          { target: "増やし", opts: ["増やす|ふやす", "増やし|ふやし", "増やして|ふやして", "増やした|ふやした"] },
          { target: "すぎない", opts: ["すぎる|すぎる", "すぎない|すぎない", "すぎた|すぎた", "すぎて|すぎて"] }
        ],
        u: "アルバイト を 増やし すぎて",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlalu banyak menambah kerja paruh waktu"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 この 町 は どうして いつも こんな に 静か な ん でしょう。 ユミ: 店 も 少ない し 人 も いない ので、 夜 は 静か すぎます ね。 少し 寂しい くらい です。",
        ro: "さくら: ユミさん、 この まち は どうして いつも こんな に しずか な ん でしょう。 ユミ: みせ も すくない し ひと も いない ので、 よる は しずか すぎます ね。 すこし さびしい くらい です。",
        id: "Sakura: Yumi, kenapa kota ini selalu tenang seperti ini ya. | Yumi: Karena tokonya sedikit dan orang juga tidak ada, malamnya terlalu sepi ya. Sampai agak terasa kesepian.",
        slots: [
          { target: "静か な", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かだ|しずかだ"] },
          { target: "静か", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かだ|しずかだ"] },
          { target: "すぎます", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "夜 は 静か すぎます ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "malamnya terlalu sepi ya"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 昨日 は 夜 の 三時 まで スマホ を 見て いました ね。 ケンジ: ええ、 動画 が おもしろくて つい 見 すぎました。 目 が 痛い です。",
        ro: "ブディ: ケンジさん、 きのう は よる の さんじ まで スマホ を みて いました ね。 ケンジ: ええ、 どうが が おもしろくて つい み すぎました。 め が いたい です。",
        id: "Budi: Kenji, kemarin kamu menonton ponsel sampai jam tiga malam ya. | Kenji: Ya, videonya menarik sehingga tanpa sadar saya terlalu banyak menonton. Mata saya sakit.",
        slots: [
          { target: "おもしろくて", opts: ["おもしろい|おもしろい", "おもしろく|おもしろく", "おもしろくて|おもしろくて", "おもしろかった|おもしろかった"] },
          { target: "見", opts: ["見る|みる", "見|み", "見て|みて", "見た|みた"] },
          { target: "すぎました", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "つい 見 すぎました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tanpa sadar saya terlalu banyak menonton"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 今日 の テスト の 時間 は 何分 です か。 シタ: 二十分 だけ です！ 問題 が 二十問 も あって、 時間 が 短 すぎます よ。",
        ro: "アユ: シタさん、 きょう の テスト の じかん は なんぷん です か。 シタ: にじゅっぷん だけ です！ もんだい が にじゅうもん も あって、 じかん が みじか すぎます よ。",
        id: "Ayu: Sita, waktu ujian hari ini berapa menit? | Sita: Cuma dua puluh menit! Soalnya ada dua puluh nomor juga, waktunya terlalu singkat lho.",
        slots: [
          { target: "あって", opts: ["ある|ある", "あり|あり", "あって|あって", "あった|あった"] },
          { target: "短", opts: ["短い|みじかい", "短|みじか", "短く|みじかく", "短くて|みじかくて"] },
          { target: "すぎます", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] }
        ],
        u: "時間 が 短 すぎます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "waktunya terlalu singkat lho"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 お母さん に 注意 されました か。 リナ: はい、 お菓子 を 買い すぎては いけません と 言われました。",
        ro: "タロウ: リナさん、 おかあさん に ちゅうい されました か。 リナ: はい、 おかし を かい すぎては いけません と いわれました。",
        id: "Taro: Rina, apakah kamu ditegur oleh ibu? | Rina: Ya, saya dibilang tidak boleh terlalu banyak membeli camilan.",
        slots: [
          { target: "買い", opts: ["買う|かう", "買い|かい", "買って|かって", "買った|かった"] },
          { target: "すぎては", opts: ["すぎます|すぎます", "すぎました|すぎました", "すぎないで|すぎないで", "すぎては|すぎては"] },
          { target: "いけません", opts: ["いけません|いけません", "ください|ください", "みます|みます", "ほしいです|ほしいです"] }
        ],
        u: "お菓子 を 買い すぎては いけません",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tidak boleh terlalu banyak membeli camilan"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 ケンジさん の 部屋 は どうして こんな に 荷物 が 多い ん です か。 ユミ: 本 も 服 も 大切 に し すぎて、 捨てられない みたいです よ。",
        ro: "さくら: ユミさん、 ケンジさん の へや は どうして こんな に にもつ が おおい ん です か。 ユミ: ほん も ふく も たいせつ に し すぎて、 すてられない みたいです よ。",
        id: "Sakura: Yumi, kenapa kamar Kenji barangnya sebanyak ini ya. | Yumi: Buku maupun baju terlalu dijaganya sehingga rupanya tidak bisa dibuang lho.",
        slots: [
          { target: "多い", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "し", opts: ["する|する", "し|し", "して|して", "した|した"] },
          { target: "すぎて", opts: ["すぎる|すぎる", "すぎて|すぎて", "すぎます|すぎます", "すぎた|すぎた"] }
        ],
        u: "大切 に し すぎて",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terlalu dijaganya"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 甘い ジュース ばかり 飲んで います ね。 ケンジ: ええ、 飲みすぎ は 健康 に 悪い です から、 今日 から 控えよう と 思います。",
        ro: "ブディ: ケンジさん、 さいきん あまい ジュース ばかり のんで います ね。 ケンジ: ええ、 のみすぎ は けんこう に わるい です から、 きょう から ひかえよう と おもいます。",
        id: "Budi: Kenji, belakangan ini kamu minum jus manis terus ya. | Kenji: Ya, karena terlalu banyak minum buruk bagi kesehatan, saya berniat menguranginya mulai hari ini.",
        slots: [
          { target: "甘い", opts: ["甘い|あまい", "甘|あま", "甘く|あまく", "甘くて|あまくて"] },
          { target: "飲みすぎ", opts: ["飲む|のむ", "飲んで|のんで", "飲みすぎ|のみすぎ", "飲みます|のみます"] },
          { target: "悪い です", opts: ["悪い|わるい", "悪く|わるく", "悪くて|わるくて", "悪いです|わるいです"] }
        ],
        u: "飲みすぎ は 健康 に 悪い です から",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "karena terlalu banyak minum buruk bagi kesehatan"
      })
    ],

    tips: [
      {
        title: "1. Menyatakan 'Terlalu / Berlebihan': KK / KS + すぎます (N4-019)",
        content: "Digunakan untuk keadaan atau perbuatan yang kelewatan/berlebihan dan umumnya bermakna negatif atau kurang baik:\n\n• KK(Bentuk Masu) + すぎます:\n  タバコを吸いすぎました (Terlalu banyak merokok) / 寝すぎました (Terlalu banyak tidur).\n• KS-i(hapus い!) + すぎます:\n  このコーヒーは甘すぎます (Kopi ini terlalu manis) / 高すぎます (Terlalu mahal).\n• KS-na + すぎます:\n  複雑すぎます (Terlalu rumit) / 生意気すぎます (Terlalu sombong)."
      },
      {
        title: "2. Larangan Hal yang Berlebihan (~すぎないで / ~すぎては)",
        content: "Kata すぎる berubah seperti KK Kelompok 2 (しみる / すぎる) sehingga mudah digabung dengan pola larangan:\n\n• KK(Masu) + すぎないでください → Jangan terlalu banyak KK\n  Contoh: 食べすぎないでください / タバコを吸いすぎないでください.\n• KK(Masu) + すぎてはいけません → Tidak boleh terlalu banyak KK\n  Contoh: 遊びすぎてはいけません."
      },
      {
        title: "3. Akhiran Kata Benda (~すぎ + です / に注意)",
        content: "Bentuk KK(Bentuk Masu) + すぎ tanpa ます berfungsi sebagai Kata Benda (atau KS-na):\n\n• 彼はやせすぎです (Dia terlalu kurus).\n• 食べすぎ、飲みすぎに注意しましょう (Mari perhatikan jangan sampai terlalu banyak makan dan minum)."
      }
    ]
  },

  day14: {
    hafalan: [
      { k: "やすいです", r: "やすいです", a: "mudah untuk ... (KK Masu + やすい)" },
      { k: "にくいです", r: "にくいです", a: "sulit untuk ... (KK Masu + にくい)" },
      { k: "やすかった", r: "やすかった", a: "mudah untuk ... (bentuk lampau)" },
      { k: "にくかった", r: "にくかった", a: "sulit untuk ... (bentuk lampau)" },
      { k: "運転します", r: "うんてんします", a: "mengendarai / menyetir" },
      { k: "壊れます", r: "こわれます", a: "rusak" },
      { k: "おもちゃ", r: "おもちゃ", a: "mainan" },
      { k: "パン", r: "パン", a: "roti" },
      { k: "靴", r: "くつ", a: "sepatu" },
      { k: "洗います", r: "あらいます", a: "mencuci" },
      { k: "レッスン", r: "レッスン", a: "pelajaran / kelas" },
      { k: "はし", r: "はし", a: "sumpit" },
      { k: "ボールペン", r: "ボールペン", a: "bolpoin" },
      { k: "機械", r: "きかい", a: "mesin" },
      { k: "時計", r: "とけい", a: "jam / arloji" },
      { k: "説明", r: "せつめい", a: "penjelasan" },
      { k: "環境", r: "かんきょう", a: "lingkungan" },
      { k: "わかります", r: "わかります", a: "mengerti / memahami" },
      { k: "書きます", r: "かきます", a: "menulis" },
      { k: "読みます", r: "よみます", a: "membaca" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 新しい 日本語 の 辞書 を 買いたい です が、 どれ が いい でしょう か。 ケンジ: これ を 見て ください。 例文 が 多くて、 この 辞書 は 使い やすい です よ。",
        ro: "ブディ: ケンジさん、 あたらしい にほんご の じしょ を かいたい です が、 どれ が いい でしょう か。 ケンジ: これ を みて ください。 れいぶん が おおくて、 この じしょ は つかい やすい です よ。",
        id: "Budi: Kenji, saya ingin membeli kamus bahasa Jepang baru, kira-kira mana yang bagus? | Kenji: Tolong lihat ini. Contoh kalimatnya banyak sehingga kamus ini mudah digunakan lho.",
        slots: [
          { target: "多くて", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "使い", opts: ["使う|つかう", "使い|つかい", "使って|つかって", "使った|つかった"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "この 辞書 は 使い やすい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kamus ini mudah digunakan lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 最近 新しい 車 を 買いました ね。 乗り心地 は どう です か。 ケンジ: サイズ が ちょうど よくて、 この 車 は 運転 し やすい です よ。",
        ro: "タロウ: ケンジさん、 さいきん あたらしい くるま を かいました ね。 のりごこち は どう です か。 ケンジ: サイズ が ちょうど よくて、 この くるま は うんてん し やすい です よ。",
        id: "Taro: Kenji, akhir-akhir ini kamu membeli mobil baru ya. Bagaimana kenyamanannya? | Kenji: Ukurannya pas sekali sehingga mobil ini mudah dikendarai lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "運転 し", opts: ["運転する|うんてんする", "運転し|うんてんし", "運転して|うんてんして", "運転した|うんてんした"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "この 車 は 運転 し やすい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mobil ini mudah dikendarai lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 子供 の 誕生日 に この おもちゃ を 買おう と 思って います。 ユミ: うーん、 プラスチック が 薄くて、 この おもちゃ は 壊れ やすい です よ。 別 の に したら いい です よ。",
        ro: "さくら: ユミさん、 こども の たんじょうび に この おもちゃ を かおう と おもって います。 ユミ: うーん、 プラスチック が うすくて、 この おもちゃ は こわれ やすい です よ。 べつ の に したら いい です よ。",
        id: "Sakura: Yumi, saya berniat membeli mainan ini untuk ulang tahun anakku. | Yumi: Hmm, plastiknya tipis sehingga mainan ini mudah rusak lho. Sebaiknya pilih yang lain saja.",
        slots: [
          { target: "薄くて", opts: ["薄い|うすい", "薄く|うすく", "薄くて|うすくて", "薄かった|うすかった"] },
          { target: "壊れ", opts: ["壊れる|こわれる", "壊れ|こわれ", "壊れて|こわれて", "壊れた|こわれた"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "この おもちゃ は 壊れ やすい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mainan ini mudah rusak lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 朝ごはん に 新しい パン屋 で 買ってきた パン を どうぞ。 シタ: わあ、 柔らかくて 甘み も あります ね。 この パン は 子供 に も 食べ やすい です。",
        ro: "アユ: シタさん、 あさごはん に あたらしい パンや で かってきた パン を どうぞ。 シタ: わあ、 やわらかくて あまみ も あります ね。 この パン は こども に も たべ やすい です。",
        id: "Ayu: Sita, silakan makan roti yang kubeli dari toko roti baru untuk sarapan. | Sita: Wah, lembut dan ada manisnya ya. Roti ini mudah dimakan bagi anak juga.",
        slots: [
          { target: "柔らかくて", opts: ["柔らかい|やわらかい", "柔らかく|やわらかく", "柔らかくて|やわらかくて", "柔らかかった|やわらかかった"] },
          { target: "食べ", opts: ["食べる|たべる", "食べ|たべ", "食べて|たべて", "食べた|たべた"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "この パン は 子供 に も 食べ やすい です。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Roti ini mudah dimakan bagi anak juga"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 その 白い 靴 は デザイン が きれい で 洗い やすそう です ね。 アユ: いえ、 飾り が 多い ので、 この 靴 は 洗い やすく は ありません よ。",
        ro: "リナ: アユさん、 その しろい くつ は デザイン が きれい で あらい やすそう です ね。 アユ: いえ、 かざり が おおい ので、 この くつ は あらい やすく は ありません よ。",
        id: "Rina: Ayu, sepatu putih itu desainnya bagus dan kelihatan mudah dicuci ya. | Ayu: Tidak, karena hiasannya banyak, sepatu ini tidak mudah dicuci lho.",
        slots: [
          { target: "白い", opts: ["白い|しろい", "白く|しろく", "白くて|しろくて", "白かった|しろかった"] },
          { target: "洗い", opts: ["洗う|あらう", "洗い|あらい", "洗って|あらって", "洗った|あらった"] },
          { target: "やすく", opts: ["やすい|やすい", "やすく|やすく", "やすかった|やすかった", "にくく|にくく"] }
        ],
        u: "この 靴 は 洗い やすく は ありません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sepatu ini tidak mudah dicuci lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今日 の 日本語 の レッスン は どう でした か。 ケンジ: 例 が たくさん あって 説明 も 丁寧 だった ので、 今日 の レッスン は わかり やすかった です。",
        ro: "ブディ: ケンジさん、 きょう の にほんご の レッスン は どう でした か。 ケンジ: れい が たくさん あって せつめい も ていねい だった ので、 きょう の レッスン は わかり やすかった です。",
        id: "Budi: Kenji, bagaimana pelajaran bahasa Jepang hari ini? | Kenji: Karena ada banyak contoh dan penjelasannya juga teliti, pelajaran hari ini mudah dipahami.",
        slots: [
          { target: "丁寧 だった", opts: ["丁寧|ていねい", "丁寧な|ていねいな", "丁寧で|ていねいで", "丁寧だった|ていねいだった"] },
          { target: "わかり", opts: ["わかる|わかる", "わかり|わかり", "わかって|わかって", "わかった|わかった"] },
          { target: "やすかった", opts: ["やすい|やすい", "やすく|やすく", "やすかった|やすかった", "にくかった|にくかった"] }
        ],
        u: "今日 の レッスン は わかり やすかった です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pelajaran hari ini mudah dipahami"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 ラーメン が とても 美味しそう です ね。 どうぞ 食べて ください。 ケンジ: ありがとう ございます。 でも、 少し 短くて この はし は 使い にくい です ね。",
        ro: "タロウ: ケンジさん、 ラーメン が とても おいしそう です ね。 どうぞ たべて ください。 ケンジ: ありがとう ございます。 でも、 すこし みじかくて この はし は つかい にくい です ね。",
        id: "Taro: Kenji, ramennya kelihatan sangat enak ya. Silakan makan. | Kenji: Terima kasih. Tapi, agak pendek sehingga sumpit ini sulit digunakan ya.",
        slots: [
          { target: "短くて", opts: ["短い|みじかい", "短く|みじかく", "短くて|みじかくて", "短かった|みじかかった"] },
          { target: "使い", opts: ["使う|つかう", "使い|つかい", "使って|つかって", "使った|つかった"] },
          { target: "にくい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "にくかったです|にくかったです"] }
        ],
        u: "この はし は 使い にくい です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sumpit ini sulit digunakan ya"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 さっき から 字 が うまく 書けなくて 困って います ね。 ユミ: ええ、 インク が 薄い せい か、 この ボールペン は 書き にくい です。 別 の を 貸して ほしい です。",
        ro: "さくら: ユミさん、 さっき から じ が うまく かけなくて こまって います ね。 ユミ: ええ、 インク が うすい せい か、 この ボールペン は かき にくい です。 べつ の を かして ほしい です。",
        id: "Sakura: Yumi, sejak tadi kamu kesulitan karena hurufnya tidak bisa ditulis dengan baik ya. | Yumi: Ya, entah karena tintanya tipis, bolpoin ini sulit untuk menulis. Saya ingin kamu meminjamkan yang lain.",
        slots: [
          { target: "薄い", opts: ["薄い|うすい", "薄く|うすく", "薄くて|うすくて", "薄かった|うすかった"] },
          { target: "書き", opts: ["書く|かく", "書き|かき", "書いて|かいて", "書いた|かいた"] },
          { target: "にくい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "にくかったです|にくかったです"] }
        ],
        u: "この ボールペン は 書き にくい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bolpoin ini sulit untuk menulis"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 さっき 会議 で 新しい 部長 が 話した 内容 は わかりました か。 シタ: いえ、 声 が 小さくて 早い ので、 彼 の 話 は わかり にくい です。",
        ro: "ブディ: シタさん、 さっき かいぎ で あたらしい ぶちょう が はなした ないよう は わかりました か。 シタ: いえ、 こえ が ちいさくて はやい ので、 かれ の はなし は わかり にくい です。",
        id: "Budi: Sita, apakah kamu mengerti isi yang dibicarakan kepala departemen baru di rapat tadi? | Sita: Tidak, karena suaranya kecil dan cepat, pembicaraannya sulit untuk dipahami.",
        slots: [
          { target: "小さくて", opts: ["小さい|ちいさい", "小さく|ちいさく", "小さくて|ちいさくて", "小さかった|ちいさかった"] },
          { target: "わかり", opts: ["わかる|わかる", "わかり|わかり", "わかって|わかって", "わかった|わかった"] },
          { target: "にくい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "にくかったです|にくかったです"] }
        ],
        u: "彼 の 話 は わかり にくい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pembicaraannya sulit untuk dipahami"
      }),
      buildN4Item({
        jp: "ケンジ: タロウさん、 工場 に 入れた 新しい 機械 は 高かった です ね。 タロウ: ええ、 でも とても 丈夫 な 作り です から、 この 機械 は 壊れ にくい です よ。",
        ro: "ケンジ: タロウさん、 こうじょう に いれた あたらしい きかい は たかかった です ね。 タロウ: ええ、 でも とても じょうぶ な つくり です から、 この きかい は こわれ にくい です よ。",
        id: "Kenji: Taro, mesin baru yang dipasang di pabrik itu mahal ya. | Taro: Ya, tetapi karena buatannya sangat kokoh, mesin ini sulit rusak lho.",
        slots: [
          { target: "丈夫 な", opts: ["丈夫|じょうぶ", "丈夫な|じょうぶな", "丈夫で|じょうぶで", "丈夫だ|じょうぶだ"] },
          { target: "壊れ", opts: ["壊れる|こわれる", "壊れ|こわれ", "壊れて|こわれて", "壊れた|こわれた"] },
          { target: "にくい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "にくかったです|にくかったです"] }
        ],
        u: "この 機械 は 壊れ にくい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mesin ini sulit rusak lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 この ステーキ は 少し 厚くて 硬そう です ね。 ケンジ: いえ、 よく 煮込んで あります から、 この 肉 は 食べ にくく は ありません よ。",
        ro: "ブディ: ケンジさん、 この ステーキ は すこし あつくて かたそう です ね。 ケンジ: いえ、 よく にこんで あります から、 この にく は たべ にくく は ありません よ。",
        id: "Budi: Kenji, steak ini agak tebal dan kelihatan keras ya. | Kenji: Tidak, karena sudah direbus lama dengan baik, daging ini tidak sulit dimakan lho.",
        slots: [
          { target: "厚くて", opts: ["厚い|あつい", "厚く|あつく", "厚くて|あつくて", "厚かった|あつかった"] },
          { target: "食べ", opts: ["食べる|たべる", "食べ|たべ", "食べて|たべて", "食べた|たべた"] },
          { target: "にくく", opts: ["にくい|にくい", "にくく|にくく", "にくかった|にくかった", "やすく|やすく"] }
        ],
        u: "この 肉 は 食べ にくく は ありません よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "daging ini tidak sulit dimakan lho"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 今日 の 特別 な 文法 の レッスン は どう でした か。 ユミ: 言葉 が 難しく て 早かった ので、 今日 の レッスン は わかり にくかった です。",
        ro: "リナ: ユミさん、 きょう の とくべつ な ぶんぽう の レッスン は どう でした か。 ユミ: ことば が むずかしく て はやかった ので、 きょう の レッスン は わかり にくかった です。",
        id: "Rina: Yumi, bagaimana pelajaran tata bahasa spesial hari ini? | Yumi: Karena kosakatanya sulit dan cepat, pelajaran hari ini sulit dipahami.",
        slots: [
          { target: "特別 な", opts: ["特別|とくべつ", "特別な|とくべつな", "特別で|とくべつで", "特別だ|とくべつだ"] },
          { target: "わかり", opts: ["わかる|わかる", "わかり|わかり", "わかって|わかって", "わかった|わかった"] },
          { target: "にくかった", opts: ["にくい|にくい", "にくく|にくく", "にくかった|にくかった", "やすかった|やすかった"] }
        ],
        u: "今日 の レッスン は わかり にくかった です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pelajaran hari ini sulit dipahami"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 デパート で さっき から 何 を 見て いる ん です か。 シタ: 仕事 で 毎日 使う ので、 丈夫 で 壊れ にくい 時計 を 探して います。",
        ro: "アユ: シタさん、 デパート で さっき から なに を みて いる ん です か。 シタ: しごと で まいにち つかう ので、 じょうぶ で こわれ にくい とけい を さがして います。",
        id: "Ayu: Sita, dari tadi kamu sedang melihat apa di toserba? | Sita: Karena dipakai setiap hari saat bekerja, saya sedang mencari jam yang kuat dan sulit rusak.",
        slots: [
          { target: "丈夫 で", opts: ["丈夫|じょうぶ", "丈夫な|じょうぶな", "丈夫で|じょうぶで", "丈夫だ|じょうぶだ"] },
          { target: "壊れ", opts: ["壊れる|こわれる", "壊れ|こわれ", "壊れて|こわれて", "壊れた|こわれた"] },
          { target: "にくい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくく|にくく"] }
        ],
        u: "壊れ にくい 時計 を 探して います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang mencari jam yang kuat dan sulit rusak"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 この 新しい アプリ の ガイド は どう です か。 ケンジ: イラスト も 入って いて、 とても わかり やすい 説明 だ と 思います。",
        ro: "ブディ: ケンジさん、 この あたらしい アプリ の ガイド は どう です か。 ケンジ: イラスト も はいって いて、 とても わかり やすい せつめい だ と おもいます。",
        id: "Budi: Kenji, bagaimana panduan aplikasi baru ini? | Kenji: Ada ilustrasinya juga, menurut saya penjelasan yang sangat mudah dipahami.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "わかり", opts: ["わかる|わかる", "わかり|わかり", "わかって|わかって", "わかった|わかった"] },
          { target: "やすい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくかった|にくかった"] }
        ],
        u: "とても わかり やすい 説明 だ と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "penjelasan yang sangat mudah dipahami"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 日本語 の 勉強 を 始めた ばかり の 人 に いい 本 は あります か。 ユミ: はい、 文字 が 大きくて 読み やすい 本 が あります よ。 貸して あげます。",
        ro: "さくら: ユミさん、 にほんご の べんきょう を はじめた ばかり の ひと に いい ほん は あります か。 ユミ: はい、 もじ が おおきくて よみ やすい ほん が あります よ。 かして あげます。",
        id: "Sakura: Yumi, apakah ada buku yang bagus untuk orang yang baru saja mulai belajar bahasa Jepang? | Yumi: Ya, ada buku yang hurufnya besar dan mudah dibaca lho. Akan kupinjamkan.",
        slots: [
          { target: "大きくて", opts: ["大きい|おおきい", "大きく|おおきく", "大きくて|おおきくて", "大きかった|おおきかった"] },
          { target: "読み", opts: ["読む|よむ", "読み|よみ", "読んで|よんで", "読んだ|よんだ"] },
          { target: "やすい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくかった|にくかった"] }
        ],
        u: "読み やすい 本 が あります よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ada buku yang hurufnya besar dan mudah dibaca lho"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 来月 就職 する 新しい 会社 は どんな ところ です か。 タロウ: 上司 も 親切 で 休み も 取り やすい ので、 とても 働き やすい 会社 らしい です。",
        ro: "ブディ: タロウさん、 らいげつ しゅうしょく する あたらしい かいしゃ は どんな ところ です か。 タロウ: じょうし も しんせつ で やすみ も とり やすい ので、 とても はたらき やすい かいしゃ らしい です。",
        id: "Budi: Taro, perusahaan baru tempat kamu bekerja bulan depan itu tempat seperti apa? | Taro: Atasannya ramah dan cutinya juga mudah diambil, sehingga kabarnya kantor yang sangat nyaman untuk bekerja.",
        slots: [
          { target: "取り", opts: ["取る|とる", "取り|とり", "取って|とって", "取った|とった"] },
          { target: "働き", opts: ["働く|はたらく", "働き|はたらき", "働いて|はたらいて", "働いた|はたらいた"] },
          { target: "やすい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくく|にくく"] }
        ],
        u: "とても 働き やすい 会社 らしい です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kabarnya kantor yang sangat nyaman untuk bekerja"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 古い 辞書 を 借りました が、 あまり 使って いません ね。 ユミ: 文字 が 小さすぎて 意味 も 探し にくい ので、 使い にくい 辞書 な んです。",
        ro: "リナ: ユミさん、 ふるい じしょ を かりました が、 あまり つかって いません ね。 ユミ: もじ が ちいさすぎて いみ も さがし にくい ので、 つかい にくい じしょ な んです。",
        id: "Rina: Yumi, kamu meminjam kamus tua, tapi tidak begitu memakainya ya. | Yumi: Karena hurufnya terlalu kecil dan artinya juga sulit dicari, itu adalah kamus yang sulit dipakai.",
        slots: [
          { target: "古い", opts: ["古い|ふるい", "古く|ふるく", "古くて|ふるくて", "古かった|ふるかった"] },
          { target: "使い", opts: ["使う|つかう", "使い|つかい", "使って|つかって", "使った|つかった"] },
          { target: "にくい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "やすかった|やすかった"] }
        ],
        u: "使い にくい 辞書 な んです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kamus yang sulit dipakai"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 昨日 病院 で もらった 風邪 の 薬 は もう 飲みました か。 シタ: ええ、 でも 粒 が とても 大きくて 苦い から、 飲み にくい 薬 です ね。",
        ro: "アユ: シタさん、 きのう びょういん で もらった かぜ の くすり は もう のみました か。 シタ: ええ、 でも つぶ が とても おおきくて にがい から、 のみ にくい くすり です ね。",
        id: "Ayu: Sita, apakah obat flu yang didapat dari rumah sakit kemarin sudah kamu minum? | Sita: Ya, tetapi karena butirannya sangat besar dan pahit, obat yang sulit diminum ya.",
        slots: [
          { target: "苦い", opts: ["苦い|にがい", "苦く|にがく", "苦くて|にがくて", "苦かった|にがかった"] },
          { target: "飲み", opts: ["飲む|のむ", "飲み|のみ", "飲んで|のんで", "飲んだ|のんだ"] },
          { target: "にくい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくかった|にくかった"] }
        ],
        u: "飲み にくい 薬 です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "obat yang sulit diminum ya"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 家 の 前 の 道路 で 毎日 工事 が あって うるさい です ね。 ブディ: 本当 に 集中 できません。 これ は 勉強 し にくい 環境 です ね。",
        ro: "ケンジ: ブディさん、 いえ の まえ の どうろ で まいにち こうじ が あって うるさい です ね。 ブディ: ほんとう に しゅうちゅう できません。 これ は べんきょう し にくい かんきょう です ね。",
        id: "Kenji: Budi, di jalan depan rumah setiap hari ada pekerjaan konstruksi dan berisik ya. | Budi: Benar-benar tidak bisa fokus. Ini lingkungan yang sulit untuk belajar ya.",
        slots: [
          { target: "うるさい です", opts: ["うるさい|うるさい", "うるさく|うるさく", "うるさくて|うるさくて", "うるさいです|うるさいです"] },
          { target: "勉強 し", opts: ["勉強する|べんきょうする", "勉強し|べんきょうし", "勉強して|べんきょうして", "勉強した|べんきょうした"] },
          { target: "にくい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくかった|にくかった"] }
        ],
        u: "勉強 し にくい 環境 です ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lingkungan yang sulit untuk belajar ya"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 この 前 覚えた 漢字 と 文法 の 復習 は 順調 です か。 ケンジ: はい！ 声 に 出して 書き ながら 読む と、 意味 が わかります し 覚え やすい です よ。",
        ro: "タロウ: ケンジさん、 この まえ おぼえた かんじ と ぶんぽう の ふくしゅう は じゅんちょう です か。 ケンジ: はい！ こえ に だして かき ながら よむ と、 いみ が わかります し おぼえ やすい です よ。",
        id: "Taro: Kenji, apakah pengulangan Kanji dan tata bahasa yang dihafalkan kemarin berjalan lancar? | Kenji: Ya! Kalau diucapkan sambil menulis dan membaca, maknanya jadi dimengerti dan mudah dihafal lho.",
        slots: [
          { target: "書き", opts: ["書く|かく", "書き|かき", "書いて|かいて", "書いた|かいた"] },
          { target: "覚え", opts: ["覚える|おぼえる", "覚え|おぼえ", "覚えて|おぼえて", "覚えた|おぼえた"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "意味 が わかります し 覚え やすい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "maknanya jadi dimengerti dan mudah dihafal lho"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: シタさん、 新しく 買った ボールペン は 書き やすい です か。 シタ: はい、 インク が きれい に 出て、 とても 書き やすい です よ。",
        ro: "ブディ: シタさん、 あたらしく かった ボールペン は かき やすい です か。 シタ: はい、 インク が きれい に でて、 とても かき やすい です よ。",
        id: "Budi: Sita, apakah bolpoin yang baru kamu beli mudah dipakai menulis? | Sita: Ya, tintanya keluar dengan rapi, sangat mudah dipakai menulis lho.",
        slots: [
          { target: "きれい に", opts: ["きれい|きれい", "きれいな|きれいな", "きれいに|きれいに", "きれいで|きれいで"] },
          { target: "書き", opts: ["書く|かく", "書き|かき", "書いて|かいて", "書いた|かいた"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "とても 書き やすい です よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sangat mudah dipakai menulis lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 ガラス の コップ は 見た目 が きれい です が、 大丈夫 です か。 ユミ: 子供 が 使う なら、 落として 壊れ やすい です から 気 を つけましょう。",
        ro: "さくら: ユミさん、 ガラス の コップ は みため が きれい です が、 だいじょうぶ です か。 ユミ: こども が つかう なら、 おとして こわれ やすい です から き を つけましょう。",
        id: "Sakura: Yumi, gelas kaca itu tampilannya cantik sih, tapi apakah aman? | Yumi: Kalau dipakai anak-anak, karena mudah terjatuh dan pecah mari kita berhati-hati.",
        slots: [
          { target: "きれい です", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいです|きれいです"] },
          { target: "壊れ", opts: ["壊れる|こわれる", "壊れ|こわれ", "壊れて|こわれて", "壊れた|こわれた"] },
          { target: "やすい です", opts: ["やすいです|やすいです", "にくいです|にくいです", "やすかったです|やすかったです", "すぎます|すぎます"] }
        ],
        u: "壊れ やすい です から",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "karena mudah terjatuh dan pecah"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 さっき 図書館 で 借りた 専門書 は どう でした か。 ケンジ: 難しい 専門用語 が 多くて、 少し 読み にくかった です。",
        ro: "タロウ: ケンジさん、 さっき としょかん で かりた せんもんしょ は どう でした か。 ケンジ: むずかしい せんもんようご が おおくて、 すこし よみ にくかった です。",
        id: "Taro: Kenji, bagaimana buku spesialisasi yang kamu pinjam di perpustakaan tadi? | Kenji: Istilah teknis yang sulit banyak sekali sehingga agak sulit dibaca.",
        slots: [
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "読み", opts: ["読む|よむ", "読み|よみ", "読んで|よんで", "読んだ|よんだ"] },
          { target: "にくかった", opts: ["にくい|にくい", "にくく|にくく", "にくかった|にくかった", "やすかった|やすかった"] }
        ],
        u: "少し 読み にくかった です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "agak sulit dibaca"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 最近 涼しくて 静か な 図書館 が できました ね。 シタ: ええ、 一人 で 集中 できる ので、 とても 勉強 し やすい 環境 だ と 思います。",
        ro: "アユ: シタさん、 さいきん すずしくて しずか な としょかん が できました ね。 シタ: ええ、 ひとり で しゅうちゅう できる ので、 とても べんきょう し やすい かんきょう だ と おもいます。",
        id: "Ayu: Sita, belakangan ini perpustakaan yang sejuk dan tenang sudah dibuka ya. | Sita: Ya, karena bisa fokus sendirian, menurut saya lingkungan yang sangat nyaman untuk belajar.",
        slots: [
          { target: "静か な", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かだ|しずかだ"] },
          { target: "勉強 し", opts: ["勉強する|べんきょうする", "勉強し|べんきょうし", "勉強して|べんきょうして", "勉強した|べんきょうした"] },
          { target: "やすい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくかった|にくかった"] }
        ],
        u: "とても 勉強 し やすい 環境 だ と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "lingkungan yang sangat nyaman untuk belajar"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 今度 の 発表 で は どんな グラフ を 使う 予定 です か。 ケンジ: 色 が はっきり していて、 誰 に も 見 やすい 図 を 作ろう と 思って います。",
        ro: "ブディ: ケンジさん、 こんど の はっぴょう で は どんな グラフ を つかう よてい です か。 ケンジ: いろ が はっきり していて、 だれ に も み やすい ず を つくろう と おもって います。",
        id: "Budi: Kenji, pada presentasi nanti berencana memakai grafik seperti apa? | Kenji: Warnanya jelas sehingga saya berniat membuat bagan yang mudah dilihat oleh siapa pun.",
        slots: [
          { target: "見", opts: ["見る|みる", "見|み", "見て|みて", "見た|みた"] },
          { target: "やすい", opts: ["やすい|やすい", "にくい|にくい", "やすく|やすく", "にくかった|にくかった"] },
          { target: "作ろう と", opts: ["作ると|つくると", "作ろうと|つくろうと", "作ってと|つくってと", "作ったと|つくったと"] }
        ],
        u: "誰 に も 見 やすい 図 を 作ろう と 思って います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berniat membuat bagan yang mudah dilihat oleh siapa pun"
      })
    ],

    tips: [
      {
        title: "1. Sifat Mudah / Sulit: KK(Bentuk Masu) + やすい / にくい (N4-020)",
        content: "• KK(Bentuk Masu) + やすいです → memiliki sifat mudah untuk KK\n  Contoh: この辞書は使いやすいです / この車は運転しやすいです / 壊れやすいです.\n• KK(Bentuk Masu) + にくいです → memiliki sifat sulit untuk KK\n  Contoh: このはしは使いにくいです / この機械は壊れにくいです / わかりにくいです."
      },
      {
        title: "2. Konjugasi Seperti Kata Sifat-i (Negatif & Lampau)",
        content: "Kata 'やすい' dan 'にくい' berubah persis seperti Kata Sifat-i:\n\n• Negatif: 洗いやすくはありません / 食べにくくはありません (atau やすくない / にくくない).\n• Lampau: 今日のレッスンはわかりやすかったです / わかりにくかったです."
      },
      {
        title: "3. Sebagai Pewatas Kata Benda (KK Masu + やすい/にくい + KB)",
        content: "Bisa langsung diletakkan di depan Kata Benda untuk menerangkannya:\n\n• 壊れにくい時計を探しています (Sedang mencari jam yang sulit rusak).\n• わかりやすい説明 / 読みやすい本 / 働きやすい会社.\n• 使いにくい辞書 / 飲みにくい薬 / 勉強しにくい環境."
      }
    ]
  },

  day15: {
    hafalan: [
      { k: "んです", r: "んです", a: "soalnya / sebenarnya ... (penekanan konteks lisan dari のです)" },
      { k: "のです", r: "のです", a: "soalnya / sebenarnya ... (bentuk tulisan/formal dari んです)" },
      { k: "んだ", r: "んだ", a: "soalnya / ternyata / -lah (bentuk biasa dari んです)" },
      { k: "んですか", r: "んですか", a: "... kah? (bertanya karena penasaran / konfirmasi)" },
      { k: "んですが", r: "んですが", a: "... sih, jadi ... (latar belakang sebelum izin/ajakan)" },
      { k: "汗", r: "あせ", a: "keringat" },
      { k: "テスト期間中", r: "テストきかんちゅう", a: "selama masa ujian" },
      { k: "熱", r: "ねつ", a: "demam" },
      { k: "クーラー", r: "クーラー", a: "AC / pendingin ruangan" },
      { k: "うるさい", r: "うるさい", a: "berisik / ribut" },
      { k: "物価", r: "ぶっか", a: "harga barang" },
      { k: "マニュアル", r: "マニュアル", a: "manual / buku panduan" },
      { k: "やり方", r: "やりかた", a: "cara melakukan" },
      { k: "事件", r: "じけん", a: "kasus / peristiwa" },
      { k: "犯人", r: "はんにん", a: "pelaku kejahatan" },
      { k: "違います", r: "ちがいます", a: "tidak benar / salah / berbeda" },
      { k: "弁護士", r: "べんごし", a: "pengacara" },
      { k: "エリート", r: "エリート", a: "elite / kalangan unggul" },
      { k: "暮らし", r: "くらし", a: "kehidupan sehari-hari" },
      { k: "逃げます", r: "にげます", a: "melarikan diri / kabur" }
    ],

    materi: [
      buildN4Item({
        jp: "デシ: ケンさん、 どうして 食べない の？ 汗 が すごい です ね。 ケン: いや、 とても 辛い のです！ 辛くて びっくり した んです。",
        ro: "デシ: ケンさん、 どうして たべない の？ あせ が すごい です ね。 ケン: いや、 とても からい のです！ からくて びっくり した んです。",
        id: "Desi: Ken, kenapa tidak makan? Keringatnya luar biasa ya. | Ken: Waduh, soalnya sangat pedas! Pedas sampai saya kaget.",
        slots: [
          { target: "食べない", opts: ["食べる|たべる", "食べない|たべない", "食べて|たべて", "食べた|たべた"] },
          { target: "辛い", opts: ["辛い|からい", "辛|から", "辛く|からく", "辛かった|からかった"] },
          { target: "んです", opts: ["んです|んです", "のです|のです", "んだ|んだ", "んですか|んですか"] }
        ],
        u: "とても 辛い のです！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "soalnya sangat pedas!"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 さっき 転んだ みたい で 足 が 痛そう です ね。 どう した んです か。 ケンジ: うん、 階段 で 滑った んです。 それに、 頭 も 少し 痛い んです。",
        ro: "ブディ: ケンジさん、 さっき ころんだ みたい で あし が いたそう です ね。 どう した んです か。 ケンジ: うん、 かいだん で すべった んです。 それに、 あたま も すこし いたい んです。",
        id: "Budi: Kenji, tadi kelihatannya kamu jatuh sehingga kakimu tampak sakit ya. Apa yang terjadi terhadapmu? | Kenji: Ya, soalnya tadi terpeleset di tangga. Selain itu, kepalaku juga agak sakit.",
        slots: [
          { target: "した", opts: ["する|する", "し|し", "して|して", "した|した"] },
          { target: "んです か", opts: ["んですか|んですか", "のです|のです", "んですが|んですが", "んだ|んだ"] },
          { target: "痛い", opts: ["痛い|いたい", "痛く|いたく", "痛くて|いたくて", "痛いだ|いたいだ"] }
        ],
        u: "どう した んです か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Apa yang terjadi terhadapmu?"
      }),
      buildN4Item({
        jp: "さくら: ユミちゃん、 どうして 泣いて いる の？ 何 か あった の？ ユミ: 実は 大事 な 約束 が なくなった んです。 とても 悲しい んです。",
        ro: "さくら: ユミちゃん、 どうして ないて いる の？ なに か あった の？ ユミ: じつは だいじ な やくそく が なくなった んです。 とても かなしい んです。",
        id: "Sakura: Yumi, kenapa kamu menangis? Ada sesuatu? | Yumi: Sebenarnya janji penting saya dibatalkan. Soalnya saya sedih sekali.",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "悲しい", opts: ["悲しい|かなしい", "悲しく|かなしく", "悲しくて|かなしくて", "悲しいだ|かなしいだ"] },
          { target: "んです", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "ほしいです|ほしいです"] }
        ],
        u: "とても 悲しい んです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Soalnya saya sedih sekali"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 今日 は 映画 を 見 に 遊び に 行こう よ。 ケンジ: ごめんなさい、 行けません。 今 テスト期間中 な んです。 それに、 お金 が ない んです。",
        ro: "タロウ: ケンジさん、 きょう は えいが を み に あそび に いこう よ。 ケンジ: ごめんなさい、 いけません。 いま テストきかんちゅう な んです。 それに、 おかね が ない んです。",
        id: "Taro: Kenji, hari ini ayo pergi bermain menonton film yuk. | Kenji: Maaf, saya tidak bisa pergi. Soalnya sekarang sedang dalam masa ujian. Selain itu, saya juga tidak punya uang.",
        slots: [
          { target: "テスト期間中", opts: ["テスト期間中|テストきかんちゅう", "テスト期間中だ|テストきかんちゅうだ", "テスト期間中で|テストきかんちゅうで", "テスト期間中の|テストきかんちゅうの"] },
          { target: "な んです", opts: ["なんです|なんです", "のです|のです", "んだ|んだ", "んですか|んですか"] },
          { target: "ない", opts: ["ある|ある", "ない|ない", "あった|あった", "なかった|なかった"] }
        ],
        u: "今 テスト期間中 な んです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Soalnya sekarang sedang dalam masa ujian"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 卒業 しても 日本 に 帰らない の？ ケンジ: ええ、 帰りません。 インドネシア が 好き な んです。 反対 に、 寒い ところ は 好き じゃない んです。",
        ro: "アユ: ケンジさん、 そつぎょう しても にほん に かえらない の？ ケンジ: ええ、 かえりません。 インドネシア が すき な んです。 はんたい に、 さむい ところ は すき じゃない んです。",
        id: "Ayu: Kenji, meski sudah lulus kamu tidak pulang ke Jepang? | Kenji: Ya, tidak pulang. Soalnya saya suka Indonesia. Sebaliknya, saya tidak suka tempat yang dingin.",
        slots: [
          { target: "好き", opts: ["好き|すき", "好きだ|すきだ", "好きで|すきで", "好きの|すきの"] },
          { target: "な んです", opts: ["なんです|なんです", "のです|のです", "んですか|んですか", "んですが|んですが"] },
          { target: "好き じゃない", opts: ["好きだ|すきだ", "好きな|すきな", "好きじゃない|すきじゃない", "好きで|すきで"] }
        ],
        u: "インドネシア が 好き な んです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Soalnya saya suka Indonesia"
      }),
      buildN4Item({
        jp: "課長: ブディさん、 今朝 も また 遅刻 です か。 ブディ: すみません、 朝 早く 家 を 出た んですが、 道 が とても 混んで いた んです。",
        ro: "かちょう: ブディさん、 けさ も また ちこく です か。 ブディ: すみません、 あさ はやく いえ を でた んですが、 みち が とても こんで いた んです。",
        id: "Kepala Bagian: Budi, pagi ini kamu terlambat lagi ya? | Budi: Maaf, saya berangkat dari rumah pagi-pagi sih, tetapi soalnya jalannya macet sekali.",
        slots: [
          { target: "出た", opts: ["出る|でる", "出て|でて", "出た|でた", "出ない|でない"] },
          { target: "混んで いた", opts: ["混む|こむ", "混んでいる|こんでいる", "混んでいた|こんでいた", "混んだ|こんだ"] },
          { target: "んです", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] }
        ],
        u: "道 が とても 混んで いた んです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "soalnya jalannya macet sekali"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 原田さん が 先月 結婚 した そう です よ。 ユミ: ええっ、 誰 と 結婚 した んです か。 それに、 なんで 昨日 の 会議 に 来なかった んです か。",
        ro: "リナ: ユミさん、 はらださん が せんげつ けっこん した そう です よ。 ユミ: ええっ、 だれ と けっこん した んです か。 それに、 なんで きのう の かいぎ に こなかった んです か。",
        id: "Rina: Yumi, katanya Harada menikah bulan lalu lho. | Yumi: Hah, menikah sama siapa? Selain itu, kenapa tidak datang ke rapat kemarin?",
        slots: [
          { target: "結婚 した", opts: ["結婚する|けっこんする", "結婚して|けっこんして", "結婚した|けっこんした", "結婚しよう|けっこんしよう"] },
          { target: "来なかった", opts: ["来る|くる", "来ない|こない", "来た|きた", "来なかった|こなかった"] },
          { target: "んです か", opts: ["んですか|んですか", "んですが|んですが", "のです|のです", "んだ|んだ"] }
        ],
        u: "誰 と 結婚 した んです か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "menikah sama siapa?"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん、 日本語 が とても うまい です ね。 どこ で 勉強 した んです か。 ブディ: 大学 で 勉強 しました。 これから 卒業 したら どう する んです か。",
        ro: "ケンジ: ブディさん、 にほんご が とても うまい です ね。 どこ で べんきょう した んです か。 ブディ: だいがく で べんきょう しました。 これから そつぎょう したら どう する んです か。",
        id: "Kenji: Budi, kamu pintar bahasa Jepang ya. Belajar di mana? | Budi: Saya belajar di universitas. Selanjutnya kalau sudah lulus mau bagaimana?",
        slots: [
          { target: "うまい です", opts: ["うまい|うまい", "うまく|うまく", "うまくて|うまくて", "うまいです|うまいです"] },
          { target: "勉強 した", opts: ["勉強する|べんきょうする", "勉強して|べんきょうして", "勉強した|べんきょうした", "勉強しよう|べんきょうしよう"] },
          { target: "する", opts: ["する|する", "して|して", "した|した", "しよう|しよう"] }
        ],
        u: "どこ で 勉強 した んです か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Belajar di mana?"
      }),
      buildN4Item({
        jp: "ブディ: 課長、 さっき から 少し 熱 が ある んです が、 帰って も いい です か。 課長: そうです か。 無理 を しないで 早く 帰った ほうがいい です よ。",
        ro: "ブディ: かちょう、 さっき から すこし ねつ が ある んです が、 かえって も いい です か。 かちょう: そうです か。 むり を しないで はやく かえった ほうがいい です よ。",
        id: "Budi: Kepala Bagian, sejak tadi saya agak demam sih, bolehkah saya pulang? | Kepala Bagian: Begitu ya. Jangan memaksakan diri, sebaiknya cepat pulang lho.",
        slots: [
          { target: "ある", opts: ["ある|ある", "あり|あり", "あって|あって", "あった|あった"] },
          { target: "んです が", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] },
          { target: "帰った", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] }
        ],
        u: "熱 が ある んです が、 帰って も いい です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "agak demam sih, bolehkah saya pulang?"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 来週 インドネシアフェスティバル が ある んです が、 一緒 に 行きません か。 ケンジ: いい です ね！ ちなみに、 会場 の 外 で タバコ を 吸いたい んです が、 吸って も いい でしょう か。",
        ro: "タロウ: ケンジさん、 らいしゅう インドネシアフェスティバル が ある んです が、 いっしょ に いきません か。 ケンジ: いい です ね！ ちなみに、 かいじょう の そと で タバコ を すいたい んです が、 すって も いい でしょう か。",
        id: "Taro: Kenji, minggu depan ada festival Indonesia, bagaimana kalau kita pergi bersama-sama? | Kenji: Bagus ya! Ngomong-ngomong, saya mau merokok di luar arena, bolehkah saya merokok?",
        slots: [
          { target: "んです が", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] },
          { target: "吸いたい", opts: ["吸う|すう", "吸いたい|すいたい", "吸って|すって", "吸った|すった"] },
          { target: "吸って", opts: ["吸う|すう", "吸いたい|すいたい", "吸って|すって", "吸った|すった"] }
        ],
        u: "インドネシアフェスティバル が ある んです が、 一緒 に 行きません か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ada festival Indonesia, bagaimana kalau kita pergi bersama-sama?"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 クーラー が 強くて 少し 寒い んです が。 シタ: あっ、 すみません！ すぐ 切ります ね。 それ に 外 の 工事 も 少し うるさい んです が。",
        ro: "ブディ: シタさん、 クーラー が つよくて すこし さむい んです が。 シタ: あっ、 すみません！ すぐ きります ね。 それ に そと の こうじ も すこし うるさい んです が。",
        id: "Budi: Sita, AC-nya kencang sehingga terasa sedikit dingin ya... | Sita: Oh, maaf! Segera saya matikan ya. Selain itu, konstruksi di luar juga terasa sedikit berisik ya...",
        slots: [
          { target: "強くて", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "寒い", opts: ["寒い|さむい", "寒く|さむく", "寒くて|さむくて", "寒いだ|さむいだ"] },
          { target: "うるさい", opts: ["うるさい|うるさい", "うるさく|うるさく", "うるさくて|うるさくて", "うるさいだ|うるさいだ"] }
        ],
        u: "少し 寒い んです が。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terasa sedikit dingin ya..."
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 今 から 買い物 に 出かけます か。 ケンジ: 外 を 見て ください。 今 雨 が 降って いる んです が。 アユ: 本当 だ、 今 は 外 に 出ない ほうがいい です ね。",
        ro: "アユ: ケンジさん、 いま から かいもの に でかけます か。 ケンジ: そと を みて ください。 いま あめ が ふって いる んです が。 アユ: ほんとう だ、 いま は そと に でない ほうがいい です ね。",
        id: "Ayu: Kenji, mau berangkat belanja sekarang? | Kenji: Tolong lihat ke luar. Sekarang hujan sedang turun sih... | Ayu: Benar juga, sebaiknya sekarang kita tidak usah keluar ya.",
        slots: [
          { target: "降って いる", opts: ["降る|ふる", "降っている|ふっている", "降った|ふった", "降ろう|ふろう"] },
          { target: "んです が", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] },
          { target: "出ない", opts: ["出る|でる", "出ない|でない", "出て|でて", "出た|でた"] }
        ],
        u: "今 雨 が 降って いる んです が。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sekarang hujan sedang turun sih..."
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 日本 は 物価 が 高い です よ。 本当 に 留学 する んです か。 ケンジ: はい、 それでも 日本 に 行きたい んです！",
        ro: "タロウ: ケンジさん、 にほん は ぶっか が たかい です よ。 ほんとう に りゅうがく する んです か。 ケンジ: はい、 それでも にほん に いきたい んです！",
        id: "Taro: Kenji, di Jepang harga barangnya mahal lho. Apakah benar-benar mau belajar ke luar negeri? | Kenji: Ya, meski begitu saya tetap ingin pergi ke Jepang!",
        slots: [
          { target: "高い です", opts: ["高い|たかい", "高く|たかく", "高くて|たかくて", "高いです|たかいです"] },
          { target: "行きたい", opts: ["行く|いく", "行きたい|いきたい", "行って|いって", "行った|いった"] },
          { target: "んです", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] }
        ],
        u: "それでも 日本 に 行きたい んです！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "meski begitu saya tetap ingin pergi ke Jepang!"
      }),
      buildN4Item({
        jp: "上司: ブディさん、 仕事 は マニュアル の ように して ください。 ブディ: いや です。 これ が 私 の やり方 な んです！ 上司: いや、 ルール は 守った ほうがいい です よ。",
        ro: "じょうし: ブディさん、 しごと は マニュアル の ように して ください。 ブディ: いや です。 これ が わたし の やりかた な んです！ じょうし: いや、 ルール は まもった ほうがいい です よ。",
        id: "Atasan: Budi, tolong lakukan pekerjaan seperti manual. | Budi: Tidak mau. Inilah cara saya! | Atasan: Tidak, sebaiknya mematuhi aturan lho.",
        slots: [
          { target: "ように", opts: ["よう|よう", "ような|ような", "ように|ように", "ようだ|ようだ"] },
          { target: "な んです", opts: ["なんです|なんです", "のです|のです", "んだ|んだ", "んですか|んですか"] },
          { target: "守った", opts: ["守る|まもる", "守って|まもって", "守った|まもった", "守らない|まもらない"] }
        ],
        u: "これ が 私 の やり方 な んです！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Inilah cara saya!"
      }),
      buildN4Item({
        jp: "警察: あなた が この 事件 の 犯人 です ね。 これ が 証拠 です。 男: 違います！ 違う んです。 そう じゃない んです！",
        ro: "けいさつ: あなた が この じけん の はんにん です ね。 これ が しょうこ です。 おとこ: ちがいます！ ちがう んです。 そう じゃない んです！",
        id: "Polisi: Anda pelaku kejahatan kasus ini ya. Ini buktinya. | Pria: Salah! Tidak benar! Bukan begitu!",
        slots: [
          { target: "犯人", opts: ["犯人|はんにん", "犯人だ|はんにんだ", "犯人な|はんにんな", "犯人で|はんにんで"] },
          { target: "違う", opts: ["違う|ちがう", "違って|ちがって", "違った|ちがった", "違うだ|ちがうだ"] },
          { target: "そう じゃない", opts: ["そうだ|そうだ", "そうじゃない|そうじゃない", "そうな|そうな", "そうで|そうで"] }
        ],
        u: "違う んです。 そう じゃない んです！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Tidak benar! Bukan begitu!"
      }),
      buildN4Item({
        jp: "タロウ: ああ、 ケンジ！ さっき から 探して いた のに、 ここ に いた んだ。 ケンジ: うん。 あれ、 外 を 見て、 わー、 雨 が 降って いる んだ ね。",
        ro: "タロウ: ああ、 ケンジ！ さっき から さがして いた のに、 ここ に いた んだ。 ケンジ: うん。 あれ、 そと を みて、 わー、 あめ が ふって いる んだ ね。",
        id: "Taro: Oh, Kenji! Padahal sejak tadi aku mencarimu, ternyata kamu ada di sini ya. | Kenji: Ya. Eh, lihat ke luar, wah, ternyata sedang hujan ya.",
        slots: [
          { target: "いた", opts: ["いる|いる", "いて|いて", "いた|いた", "いない|いない"] },
          { target: "んだ", opts: ["んだ|んだ", "んですか|んですか", "んですが|んですが", "のです|のです"] },
          { target: "降って いる", opts: ["降る|ふる", "降っている|ふっている", "降った|ふった", "降ろう|ふろう"] }
        ],
        u: "ここ に いた んだ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ternyata kamu ada di sini ya"
      }),
      buildN4Item({
        jp: "ブディ: タロウ、 昨日 の サッカー の 試合 の 結果 を 見た か。 タロウ: えー、 プルシブ が 負けた んだ。 ショック です。",
        ro: "ブディ: タロウ、 きのう の サッカー の しあい の けっか を みた か。 タロウ: えー、 プルシブ が まけた んだ。 ショック です。",
        id: "Budi: Taro, apakah kamu lihat hasil pertandingan sepak bola kemarin? | Taro: Aduh, ternyata Persib yang kalah ya... Saya shock.",
        slots: [
          { target: "見た", opts: ["見る|みる", "見て|みて", "見た|みた", "見よう|みよう"] },
          { target: "負けた", opts: ["負ける|まける", "負けて|まけて", "負けた|まけた", "負けない|まけない"] },
          { target: "んだ", opts: ["んだ|んだ", "んですか|んですか", "んですが|んですが", "ほしいです|ほしいです"] }
        ],
        u: "プルシブ が 負けた んだ",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ternyata Persib yang kalah ya"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 新しい 同僚 の 田中さん は どんな ご家族 です か。 ユミ: 母親 は 弁護士 です。 父親 は 社長 です。 彼 は エリート な んです。",
        ro: "さくら: ユミさん、 あたらしい どうりょう の たなかさん は どんな ごかぞく です か。 ユミ: ははおや は べんごし です。 ちちおや は しゃちょう です。 かれ は エリート な んです。",
        id: "Sakura: Yumi, keluarga rekan kerja baru kita Mas Tanaka seperti apa? | Yumi: Ibunya pengacara. Bapaknya direktur perusahaan. Ya, memang dia elite.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "エリート", opts: ["エリート|エリート", "エリートだ|エリートだ", "エリートで|エリートで", "エリートの|エリートの"] },
          { target: "な んです", opts: ["なんです|なんです", "のです|のです", "んですか|んですか", "んですが|んですが"] }
        ],
        u: "彼 は エリート な んです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "memang dia elite"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 日本 の 暮らし は 少し 不便 で、 パダンレストラン も ありません ね。 シタ: あきらめて ください。 日本 は インドネシア じゃない んです。 自分 で 料理 を 作る しかない です よ。",
        ro: "ブディ: シタさん、 にほん の くらし は すこし ふべん で、 パダンレストラン も ありません ね。 シタ: あきらめて ください。 にほん は インドネシア じゃない んです。 じぶん で りょうり を つくる しかない です よ。",
        id: "Budi: Sita, kehidupan di Jepang agak tidak praktis dan restoran Padang pun tidak ada ya. | Sita: Apa boleh buat. Negara Jepang bukannya negara Indonesia. Tidak ada pilihan selain masak sendiri lho.",
        slots: [
          { target: "不便 で", opts: ["不便|ふべん", "不便な|ふべんな", "不便で|ふべんで", "不便だ|ふべんだ"] },
          { target: "インドネシア じゃない", opts: ["インドネシアだ|インドネシアだ", "インドネシアじゃない|インドネシアじゃない", "インドネシアな|インドネシアな", "インドネシアで|インドネシアで"] },
          { target: "んです", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] }
        ],
        u: "日本 は インドネシア じゃない んです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Negara Jepang bukannya negara Indonesia"
      }),
      buildN4Item({
        jp: "母: ケンジ、 ぜんぶ 食べる んだ！ いつ まで 遊んで いる んです か！ ケンジ: ごめんなさい。 あっ、 テレビ の 犯人 は すぐ 逃げる んです ね。",
        ro: "はは: ケンジ、 ぜんぶ たべる んだ！ いつ まで あそんで いる んです か！ ケンジ: ごめんなさい。 あっ、 テレビ の はんにん は すぐ にげる んです ね。",
        id: "Ibu: Kenji, makanlah semua! Emangnya kamu mau main sampai kapan! | Kenji: Maaf. Oh, pelaku di TV langsung melarikan diri ya.",
        slots: [
          { target: "食べる", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] },
          { target: "遊んで いる", opts: ["遊ぶ|あそぶ", "遊んでいる|あそんでいる", "遊んだ|あそんだ", "遊ぼう|あそぼう"] },
          { target: "逃げる", opts: ["逃げる|にげる", "逃げて|にげて", "逃げた|にげた", "逃げよう|にげよう"] }
        ],
        u: "いつ まで 遊んで いる んです か！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Emangnya kamu mau main sampai kapan!"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "アユ: シタさん、 いつも 元気 です が、 今日 は 少し 静か です ね。 どう した んです か。 シタ: 実は 昨日 から おなか が 痛い んです。",
        ro: "アユ: シタさん、 いつも げんき です が、 きょう は すこし しずか です ね。 どう した んです か。 シタ: じつは きのう から おなか が いたい んです。",
        id: "Ayu: Sita, biasanya kamu bersemangat, tetapi hari ini agak pendiam ya. Apa yang terjadi? | Sita: Sebenarnya sejak kemarin perutku sakit.",
        slots: [
          { target: "静か です", opts: ["静か|しずか", "静かな|しずかな", "静かで|しずかで", "静かです|しずかです"] },
          { target: "した", opts: ["する|する", "し|し", "して|して", "した|した"] },
          { target: "痛い", opts: ["痛い|いたい", "痛く|いたく", "痛くて|いたくて", "痛いだ|いたいだ"] }
        ],
        u: "実は 昨日 から おなか が 痛い んです。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebenarnya sejak kemarin perutku sakit"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 バリ の 新しい 職場 に は もう 慣れました か。 ケンジ: はい、 海 が 近く て とても いい 環境 な んです よ。",
        ro: "ブディ: ケンジさん、 バリ の あたらしい しょくば に は もう なれました か。 ケンジ: はい、 うみ が ちかく て とても いい かんきょう な んです よ。",
        id: "Budi: Kenji, apakah kamu sudah terbiasa dengan tempat kerja baru di Bali? | Kenji: Ya, lautnya dekat sehingga soalnya lingkungannya sangat bagus lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "近く て", opts: ["近い|ちかい", "近く|ちかく", "近くて|ちかくて", "近かった|ちかかった"] },
          { target: "な んです", opts: ["なんです|なんです", "のです|のです", "んですか|んですか", "んですが|んですが"] }
        ],
        u: "とても いい 環境 な んです よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "soalnya lingkungannya sangat bagus lho"
      }),
      buildN4Item({
        jp: "タロウ: リナさん、 明日 の 午後 に 銀行 へ 行きたい んです が、 少し 早退 して も いい です か。 リナ: わかりました、 大丈夫 です よ。",
        ro: "タロウ: リナさん、 あした の ごご に ぎんこう へ いきたい んです が、 すこし そうたい して も いい です か。 リナ: わかりました、 だいじょうぶ です よ。",
        id: "Taro: Rina, besok siang saya ingin pergi ke bank sih, bolehkah saya pulang lebih awal sedikit? | Rina: Mengerti, tidak apa-apa kok.",
        slots: [
          { target: "行きたい", opts: ["行く|いく", "行きたい|いきたい", "行って|いって", "行った|いった"] },
          { target: "んです が", opts: ["んです|んです", "んですか|んですか", "んですが|んですが", "んだ|んだ"] },
          { target: "早退 して", opts: ["早退する|そうたいする", "早退し|そうたいし", "早退して|そうたいして", "早退した|そうたいした"] }
        ],
        u: "少し 早退 して も いい です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bolehkah saya pulang lebih awal sedikit?"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 日本語 の 本 を 読む の が とても 速く なりました ね！ どの くらい 練習 した んです か。 ユミ: 毎日 三十分 ずつ 読んだ んです。",
        ro: "さくら: ユミさん、 にほんご の ほん を よむ の が とても はやく なりました ね！ どの くらい れんしゅう した んです か。 ユミ: まいにち さんじゅっぷん ずつ よんだ んです。",
        id: "Sakura: Yumi, membaca buku bahasa Jepangmu sudah menjadi sangat cepat ya! Sudah berlatih berapa lama? | Yumi: Setiap hari saya membaca tiga puluh menit.",
        slots: [
          { target: "速く", opts: ["速い|はやい", "速く|はやく", "速くて|はやくて", "速かった|はやかった"] },
          { target: "練習 した", opts: ["練習する|れんしゅうする", "練習して|れんしゅうして", "練習した|れんしゅうした", "練習しよう|れんしゅうしよう"] },
          { target: "読んだ", opts: ["読む|よむ", "読んで|よんで", "読んだ|よんだ", "読もう|よもう"] }
        ],
        u: "どの くらい 練習 した んです か。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sudah berlatih berapa lama?"
      }),
      buildN4Item({
        jp: "ブディ: ケンジ、 もう 夜 の 十二時 だ よ。 いつ まで ゲーム を して いる んだ！ ケンジ: ごめん、 これ が 最後 な んです。",
        ro: "ブディ: ケンジ、 もう よる の じゅうにじ だ よ。 いつ まで ゲーム を して いる んだ！ ケンジ: ごめん、 これ が さいご な んです。",
        id: "Budi: Kenji, sudah jam dua belas malam lho. Emangnya mau main game sampai kapan! | Kenji: Maaf, ini yang terakhir kok.",
        slots: [
          { target: "して いる", opts: ["する|する", "している|している", "した|した", "しよう|しよう"] },
          { target: "んだ", opts: ["んだ|んだ", "んですが|んですが", "のです|のです", "んですか|んですか"] },
          { target: "な んです", opts: ["なんです|なんです", "のです|のです", "んですか|んですか", "んですが|んですが"] }
        ],
        u: "いつ まで ゲーム を して いる んだ！",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Emangnya mau main game sampai kapan!"
      })
    ],

    tips: [
      {
        title: "1. Hakikat 'んです' & Asalnya (です → のです → んです / んだ)",
        content: "PENTING: 'んです' BUKAN bentuk informal dari '〜です/〜ます'! Pemakaiannya terbatas pada situasi berkonteks — jika terlalu sering dipakai tanpa konteks, lawan bicara merasa didesak.\n\n• Formal/Tulisan: のです → Lisan sehari-hari: んです (bentuk biasa: んだ)\n• Bandingkan:\n  - 辛いです! = Pedas! (hanya fakta netral)\n  - 辛いんです! = (Soalnya..) Pedas! (menekankan alasan dalam konteks)\n  - どうしましたか = Ada apa? (tanya fakta)\n  - どうしたんですか = Apa yg terjadi padamu?! (penasaran latar belakangnya)\n• Rumus Sambungan: KK / KS-i(Biasa) + んです | KS-na / KB WAJIB + な + んです (好きなんです / テスト期間中なんです)."
      },
      {
        title: "2. Fungsi Utama: Alasan/Keterangan (1) & Rasa Penasaran (2)",
        content: "1) Menyatakan Alasan / Latar Belakang / Keterangan dalam Konteks:\n   Dipakai saat ada pemicu/pertanyaan dari lawan bicara atau situasi:\n   • 悲しいんです (Soalnya sedih) / 行きたくないんです / お金がないんです\n   • 頭が痛いんです / 道が混んでいたんです / 暑いところは好きじゃないんです\n\n2) Pertanyaan Penasaran (〜んですか):\n   Saat ingin tahu alasan, latar belakang, atau konfirmasi atas hal yg dilihat/didengar:\n   • ええっ、誰と結婚したんですか (Menikah sama siapa?)\n   • なんで昨日来なかったんですか / どこで勉強したんですか / どうするんですか"
      },
      {
        title: "3. Prasyarat Sebelum Permohonan / Izin / Ajakan (〜んですが)",
        content: "Menjelaskan keterangan/alasan terlebih dahulu [Kalimat 1 + んですが], lalu disambung permintaan/izin/ajakan [Kalimat 2]:\n\n• 熱があるんですが、帰ってもいいですか (Lagi demam nih, boleh pulang?)\n• タバコを吸いたいんですが、ここで吸ってもいいですか\n• 来週フェスティバルがあるんですが、一緒に行きませんか\n\n*Pemotongan Kalimat Belakang: Jika permohonannya sudah jelas secara situasi, kalimat ke-2 sering dihilangkan untuk memperhalus:\n  - 少し寒いんですが… (tolong matikan AC)\n  - 少しうるさいんですが… (tolong tenanglah)\n  - 雨が降っているんですが… (sebaiknya jangan keluar dulu)"
      },
      {
        title: "4. Klaim Keras (4-1), Penemuan (4-2) & Ekspresi Pengganti (4-3)",
        content: "• 4-1. Pendapat / Menyangkal dengan Keras:\n  - それでも日本に行きたいんです (tetap nekat ingin pergi)\n  - これが私のやり方なんです (mengotot) / 違うんです。そうじゃないんです。\n\n• 4-2. Penemuan (Kaget / Shock atas fakta baru):\n  - ああ、ここにいたんだ (Ternyata ada di sini!) / わー、雨が降っているんだ\n  - えー、プルシブが負けたんだ… ショックです。\n\n• 4-3. Ekspresi Pengganti (Merangkum pernyataan sebelumnya):\n  - 母親は弁護士、父親は社長 → 彼はエリートなんです。\n  - 子供じゃないんだ。できます / 日本はインドネシアじゃないんです。"
      },
      {
        title: "5. Perintah (4-4), Kritikan (4-5) & Catatan agar Tak 'Kecanduan'",
        content: "• 4-4. Perintah / Imbauan Tegas:\n  - ぜんぶ食べるんだ! (Makanlah semua!)\n  - 急いでください! 逃げるんです (Larikanlah dirimu! Polisi segera datang).\n\n• 4-5. Kritikan Tajam:\n  - いつまで遊んでいるんですか！ (Emangnya mau main sampai kapan?!)\n  - いつ結婚するんですか！ (Emangnya kapan mau menikah?!)\n\n*Ingat: Karena nuansanya kuat ('soalnya...', 'ternyata...', 'emangnya...'), jangan pakai んです di setiap kalimat netral!"
      }
    ]
  },

  day16: {
    hafalan: [
      { k: "と言います", r: "といいます", a: "berkata bahwa ... (kutipan langsung / tak langsung)" },
      { k: "と言いました", r: "といいました", a: "berkata bahwa ... (lampau)" },
      { k: "と言っています", r: "といっています", a: "katanya ... (menyampaikan ucapan orang ketiga)" },
      { k: "と言っていました", r: "といっていました", a: "katanya ... (ucapan orang ketiga, lampau)" },
      { k: "ように言いました", r: "ようにいいました", a: "berkata agar ... (kutipan permintaan)" },
      { k: "って", r: "って", a: "katanya / bahwa (lisan dari と / と言って / という)" },
      { k: "いただきます", r: "いただきます", a: "selamat makan (ucapan sebelum makan)" },
      { k: "犬", r: "いぬ", a: "anjing" },
      { k: "教室", r: "きょうしつ", a: "ruang kelas" },
      { k: "だめ", r: "だめ", a: "tidak boleh / dilarang / tidak bagus (KS-na)" },
      { k: "怒られます", r: "おこられます", a: "dimarahi" },
      { k: "知っています", r: "しっています", a: "tahu / mengenal" },
      { k: "テレビ", r: "テレビ", a: "televisi" },
      { k: "前", r: "まえ", a: "sebelum / depan" },
      { k: "誰", r: "だれ", a: "siapa" },
      { k: "入ります", r: "はいります", a: "masuk" },
      { k: "ごちそうさま", r: "ごちそうさま", a: "terima kasih atas makanannya (sesudah makan)" },
      { k: "伝言", r: "でんごん", a: "pesan titipan" },
      { k: "声", r: "こえ", a: "suara" },
      { k: "返事", r: "へんじ", a: "jawaban / balasan" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 昨日 の 会議 で 誰 が 買い物 に 行く こと に なりました か。 ケンジ: 最初 は 迷って いました が、 最後 に 彼女 は 「では、 私 が 行きます」 と 言いました よ。",
        ro: "ブディ: ケンジさん、 きのう の かいぎ で だれ が かいもの に いく こと に なりました か。 ケンジ: さいしょ は まよって いました が、 さいご に かのじょ は 「では、 わたし が いきます」 と いいました よ。",
        id: "Budi: Kenji, di rapat kemarin siapa yang diputuskan pergi berbelanja? | Kenji: Awalnya sempat ragu sih, tapi akhirnya dia berkata \"kalau begitu, aku yang pergi\" lho.",
        slots: [
          { target: "誰", opts: ["誰|だれ", "何|なに", "いつ|いつ", "どこ|どこ"] },
          { target: "迷って いました", opts: ["迷う|まよう", "迷っていた|まよっていた", "迷っていました|まよっていました", "迷おう|まよおう"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "彼女 は 「では、 私 が 行きます」 と 言いました よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "dia berkata \"kalau begitu, aku yang pergi\" lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 アグスさん の 家 へ 遊び に 行く とき、 気 を つける こと は あります か。 ユミ: ええ、 アグスさん は 「私 の 家 に 犬 が います」 と 言いました から、 驚かない で ください ね。",
        ro: "さくら: ユミさん、 アグスさん の いえ へ あそび に いく とき、 き を つける こと は あります か。 ユミ: ええ、 アグスさん は 「わたし の いえ に いぬ が います」 と いいました から、 おどろかない で ください ね。",
        id: "Sakura: Yumi, saat main ke rumah Agus apakah ada hal yang perlu diperhatikan? | Yumi: Ya, Agus berkata \"ada anjing di rumah saya\", jadi jangan kaget ya.",
        slots: [
          { target: "遊び", opts: ["遊ぶ|あそぶ", "遊び|あそび", "遊んで|あそんで", "遊んだ|あそんだ"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] },
          { target: "驚かない で", opts: ["驚く|おどろく", "驚いて|おどろいて", "驚かないで|おどろかないで", "驚いた|おどろいた"] }
        ],
        u: "アグスさん は 「私 の 家 に 犬 が います」 と 言いました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Agus berkata \"ada anjing di rumah saya\""
      }),
      buildN4Item({
        jp: "課長: タロウさん、 ケンさん に 明日 の 大事 な 会議 の 予定 を 伝えました か。 タロウ: はい、 ケンさん は 「わかりました。 明日 の 会議 に 出席 します」 と 言いました。",
        ro: "かちょう: タロウさん、 ケンさん に あした の だいじ な かいぎ の よてい を つたえました か。 タロウ: はい、 ケンさん は 「わかりました。 あした の かいぎ に しゅっせき します」 と いいました。",
        id: "Kepala Bagian: Taro, apakah kamu sudah menyampaikan jadwal rapat penting besok ke Ken? | Taro: Ya, Ken berkata \"Baik. Saya akan menghadiri rapat besok\".",
        slots: [
          { target: "大事 な", opts: ["大事|だいじ", "大事な|だいじな", "大事で|だいじで", "大事だ|だいじだ"] },
          { target: "伝えました", opts: ["伝える|つたえる", "伝えて|つたえて", "伝えました|つたえました", "伝えよう|つたえよう"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "ケンさん は 「わかりました。 明日 の 会議 に 出席 します」 と 言いました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Ken berkata \"Baik. Saya akan menghadiri rapat besok\""
      }),
      buildN4Item({
        jp: "先生: みなさん、 日本 の 食事 の マナー を 知って います か。 生徒: はい！ 食べる 前 に 「いただきます」 と 言います。 そして 終わった 後 は 「ごちそうさま」 と 言いましょう。",
        ro: "せんせい: みなさん、 にほん の しょくじ の マナー を しって います か。 せいと: はい！ たべる まえ に 「いただきます」 と いいます。 そして おわった あと は 「ごちそうさま」 と いいましょう。",
        id: "Guru: Semuanya, apakah kalian tahu tata krama makan di Jepang? | Murid: Ya! Sebelum makan mengucapkan \"Itadakimasu\". Lalu setelah selesai, mari ucapkan \"Gochisousama\".",
        slots: [
          { target: "知って います", opts: ["知る|しる", "知っています|しっています", "知った|しった", "知ろう|しろう"] },
          { target: "前 に", opts: ["前|まえ", "前に|まえに", "後|あと", "後で|あとで"] },
          { target: "と 言います", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "と言いますか|といいますか"] }
        ],
        u: "食べる 前 に 「いただきます」 と 言います。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "Sebelum makan mengucapkan \"Itadakimasu\""
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 昨日 彼女 は 行く か どう か 返事 を しました か。 ケンジ: ええ、 彼女 は 行く と 言いました よ。 でも、 さくらさん は 行かない と 言いました。",
        ro: "ブディ: ケンジさん、 きのう かのじょ は いく か どう か へんじ を しました か。 ケンジ: ええ、 かのじょ は いく と いいました よ。 でも、 さくらさん は いかない と いいました。",
        id: "Budi: Kenji, apakah kemarin dia menjawab jadi pergi atau tidak? | Kenji: Ya, dia berkata bahwa dia pergi lho. Tapi, Sakura berkata bahwa dia tidak pergi.",
        slots: [
          { target: "行く", opts: ["行く|いく", "行きます|いきます", "行って|いって", "行こう|いこう"] },
          { target: "行かない", opts: ["行く|いく", "行かない|いかない", "行きます|いきます", "行きません|いきません"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "彼女 は 行く と 言いました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia berkata bahwa dia pergi lho"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 アグスさん の 家 には 何 か ペット が います か。 ユミ: ええ、 アグスさん は 彼 の 家 に 犬 が いる と 言いました よ。 とても かわいい らしい です。",
        ro: "リナ: ユミさん、 アグスさん の いえ には なに か ペット が います か。 ユミ: ええ、 アグスさん は かれ の いえ に いぬ が いる と いいました よ。 とても かわいい らしい です。",
        id: "Rina: Yumi, apakah di rumah Agus ada hewan peliharaan? | Yumi: Ya, Agus berkata bahwa ada anjing di rumahnya lho. Kabarnya sangat imut.",
        slots: [
          { target: "いる", opts: ["いる|いる", "います|います", "いて|いて", "いた|いた"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] },
          { target: "かわいい", opts: ["かわいい|かわいい", "かわいく|かわいく", "かわいそう|かわいそう", "かわいかった|かわいかった"] }
        ],
        u: "彼 の 家 に 犬 が いる と 言いました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ada anjing di rumahnya lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 ケンさん は 明日 の 会議 に ついて 何 と 言って いました か。 シタ: ケンさん は 会議 に 出席 する と 言いました よ。 忙しい のに 助かります ね。",
        ro: "ブディ: シタさん、 ケンさん は あした の かいぎ に ついて なに と いって いました か。 シタ: ケンさん は かいぎ に しゅっせき する と いいました よ。 いそがしい のに たすかります ね。",
        id: "Budi: Sita, mengenai rapat besok Ken bilang apa? | Sita: Ken berkata bahwa dia menghadiri rapat lho. Padahal sibuk, sungguh sangat membantu ya.",
        slots: [
          { target: "出席 する", opts: ["出席する|しゅっせきする", "出席します|しゅっせきします", "出席して|しゅっせきして", "出席しよう|しゅっせきしよう"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] },
          { target: "忙しい", opts: ["忙しい|いそがしい", "忙しく|いそがしく", "忙しくて|いそがしくて", "忙しかった|いそがしかった"] }
        ],
        u: "ケンさん は 会議 に 出席 する と 言いました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Ken berkata bahwa dia menghadiri rapat lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 最近 ケンさん が 元気 が なくて 心配 です ね。 ケンジ: ええ、 ケンさん は 仕事 が 大変 すぎて 会社 を やめたい と 言っています よ。",
        ro: "タロウ: ケンジさん、 さいきん ケンさん が げんき が なくて しんぱい です ね。 ケンジ: ええ、 ケンさん は しごと が たいへん すぎて かいしゃ を やめたい と いっています よ。",
        id: "Taro: Kenji, akhir-akhir ini Ken kurang bersemangat dan mengkhawatirkan ya. | Kenji: Ya, kata Ken pekerjaannya terlalu berat sehingga dia ingin berhenti dari perusahaan lho.",
        slots: [
          { target: "心配 です", opts: ["心配|しんぱい", "心配な|しんぱいな", "心配で|しんぱいで", "心配です|しんぱいです"] },
          { target: "やめたい", opts: ["やめる|やめる", "やめたい|やめたい", "やめて|やめて", "やめた|やめた"] },
          { target: "と 言っています", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "会社 を やめたい と 言っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ingin berhenti dari perusahaan lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 デシさん から 伝言 が ありました か。 シタ: はい、 デシさん は 来月 引っ越す ので、 もう ここ に 来ない と 言っています。 寂しい です ね。",
        ro: "アユ: シタさん、 デシさん から でんごん が ありました か。 シタ: はい、 デシさん は らいげつ ひっこす ので、 もう ここ に こない と いっています。 さびしい です ね。",
        id: "Ayu: Sita, apakah ada pesan titipan dari Desi? | Sita: Ya, kata Desi dia tidak datang ke sini lagi karena bulan depan pindah. Sedih ya.",
        slots: [
          { target: "引っ越す", opts: ["引っ越す|ひっこす", "引っ越します|ひっこします", "引っ越して|ひっこして", "引っ越した|ひっこした"] },
          { target: "来ない", opts: ["来る|くる", "来ない|こない", "来ます|きます", "来ません|きません"] },
          { target: "と 言っています", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "もう ここ に 来ない と 言っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kata Desi dia tidak datang ke sini lagi"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 昨日 デウィさん は アルバイト を 休みました ね。 どう した んです か。 ユミ: さっき 電話 が あって、 デウィさん は 風邪をひいた と 言っていました よ。",
        ro: "さくら: ユミさん、 きのう デウィさん は アルバイト を やすみました ね。 どう した んです か。 ユミ: さっき でんわ が あって、 デウィさん は かぜをひいた と いっていました よ。",
        id: "Sakura: Yumi, kemarin Dewi absen kerja paruh waktu ya. Ada apa? | Yumi: Tadi ada telepon, kata Dewi dia sakit flu lho.",
        slots: [
          { target: "した", opts: ["する|する", "し|し", "して|して", "した|した"] },
          { target: "風邪をひいた", opts: ["風邪をひく|かぜをひく", "風邪をひいて|かぜをひいて", "風邪をひいた|かぜをひいた", "風邪をひかない|かぜをひかない"] },
          { target: "と 言っていました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "と言っていました|といっていました"] }
        ],
        u: "デウィさん は 風邪をひいた と 言っていました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kata Dewi dia sakit flu lho"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 シンタさん から 連絡 は ありました か。 ケンジ: ええ、 急 な 用事 が できて、 シンタさん は 会社 を 休む と 言っていました。 今日 は 私 が 手伝います。",
        ro: "ブディ: ケンジさん、 シンタさん から れんらく は ありました か。 ケンジ: ええ、 きゅう な ようじ が できて、 シンタさん は かいしゃ を やすむ と いっていました。 きょう は わたし が てつだいます。",
        id: "Budi: Kenji, apakah ada kabar dari Sinta? | Kenji: Ya, karena ada urusan mendadak, kata Sinta dia tidak masuk kantor. Hari ini saya yang membantu.",
        slots: [
          { target: "急 な", opts: ["急|きゅう", "急な|きゅうな", "急で|きゅうで", "急だ|きゅうだ"] },
          { target: "休む", opts: ["休む|やすむ", "休みます|やすみます", "休んで|やすんで", "休んだ|やすんだ"] },
          { target: "と 言っていました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "と言っていました|といっていました"] }
        ],
        u: "シンタさん は 会社 を 休む と 言っていました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kata Sinta dia tidak masuk kantor"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 先生 は さっき 授業 の 後 で 何 を 伝言 しました か。 ケンジ: 先生 は 明日 九時 に 教室 に 来る ように言いました よ。",
        ro: "タロウ: ケンジさん、 せんせい は さっき じゅぎょう の あと で なに を でんごん しました か。 ケンジ: せんせい は あした くじ に きょうしつ に くる ようにいいました よ。",
        id: "Taro: Kenji, tadi setelah pelajaran Guru menitipkan pesan apa? | Kenji: Guru berkata agar datang ke ruang kelas besok jam sembilan lho.",
        slots: [
          { target: "伝言 しました", opts: ["伝言する|でんごんする", "伝言して|でんごんして", "伝言しました|でんごんしました", "伝言しよう|でんごんしよう"] },
          { target: "来る", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "ように言いました", opts: ["と言います|といいます", "と言いました|といいました", "ように言いました|ようにいいました", "と言っています|といっています"] }
        ],
        u: "教室 に 来る ように言いました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berkata agar datang ke ruang kelas"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 事務室 の 人 は 書類 に ついて 何 と 言って いました か。 アユ: 必ず 黒い ペン で 名前 を 書く ように言いました。 間違えない よう に 気をつけましょう。",
        ro: "リナ: アユさん、 じむしつ の ひと は しょるい に ついて なに と いって いました か。 アユ: かならず くろい ペン で なまえ を かく ようにいいました。 まちがえない よう に きをつけましょう。",
        id: "Rina: Ayu, orang kantor tata usaha bilang apa mengenai dokumen? | Ayu: Beliau berkata agar selalu menulis nama dengan pulpen hitam. Mari berhati-hati supaya tidak salah.",
        slots: [
          { target: "黒い", opts: ["黒い|くろい", "黒く|くろく", "黒くて|くろくて", "黒かった|くろかった"] },
          { target: "書く", opts: ["書く|かく", "書いて|かいて", "書いた|かいた", "書こう|かこう"] },
          { target: "ように言いました", opts: ["と言いました|といいました", "ように言いました|ようにいいました", "と言っています|といっています", "と言います|といいます"] }
        ],
        u: "黒い ペン で 名前 を 書く ように言いました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berkata agar selalu menulis nama dengan pulpen hitam"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 今朝 の テレビ の 天気予報 は 見ました か。 シタ: はい、 さっき テレビ で 明日 は 雨 だ って 言っていました よ。 傘 を 忘れない で くださいね。",
        ro: "ブディ: シタさん、 けさ の テレビ の てんきよほう は みました か。 シタ: はい、 さっき テレビ で あした は あめ だ って いっていました よ。 かさ を わすれない で くださいね。",
        id: "Budi: Sita, apakah kamu melihat ramalan cuaca TV pagi ini? | Sita: Ya, kata TV tadi besok hujan lho. Jangan lupa payungnya ya.",
        slots: [
          { target: "雨 だ", opts: ["雨だ|あめだ", "雨な|あめな", "雨の|あめの", "雨で|あめで"] },
          { target: "って", opts: ["って|って", "を|を", "に|に", "へ|へ"] },
          { target: "忘れない で", opts: ["忘れる|わすれる", "忘れて|わすれて", "忘れないで|わすれないで", "忘れた|わすれた"] }
        ],
        u: "テレビ で 明日 は 雨 だ って 言っていました よ。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "kata TV tadi besok hujan lho"
      }),
      buildN4Item({
        jp: "ケンジ: ブディ、 どうして そんな に 元気 が ない の？ 誰 か に 何 か 言われた の？ ブディ: うん、 さっき 警備員 に ここ に 入っては だめ だ って 怒られました。",
        ro: "ケンジ: ブディ、 どうして そんな に げんき が ない の？ だれ か に なに か いわれた の？ ブディ: うん、 さっき けいびいん に ここ に はいっては だめ だ って おこられました。",
        id: "Kenji: Budi, kenapa kamu kelihatan tidak bersemangat begitu? Apa ada yang bilang sesuatu? | Budi: Ya, tadi saya dimarahi satpam karena katanya tidak boleh masuk ke sini.",
        slots: [
          { target: "入っては", opts: ["入る|はいる", "入り|はいり", "入っては|はいっては", "入った|はいった"] },
          { target: "だめ だ", opts: ["だめだ|だめだ", "だめな|だめな", "だめで|だめで", "だめの|だめの"] },
          { target: "怒られました", opts: ["怒ります|おこります", "怒った|おこった", "怒られました|おこられました", "怒ろう|おころう"] }
        ],
        u: "ここ に 入っては だめ だ って 怒られました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya dimarahi satpam karena katanya tidak boleh masuk ke sini"
      }),
      buildN4Item({
        jp: "アユ: リナさん、 明日 の 補習 クラス は 何時 から です か。 リナ: さっき 先生 から 連絡 が 来て、 明日 は もう 来なくて いい って。 休み に なりました よ。",
        ro: "アユ: リナさん、 あした の ほしゅう クラス は なんじ から です か。 リナ: さっき せんせい から れんらく が きて、 あした は もう こなくて いい って。 やすみ に なりました よ。",
        id: "Ayu: Rina, kelas tambahan besok mulai jam berapa? | Rina: Tadi ada kabar dari Guru, katanya besok tidak usah datang lagi. Jadi libur lho.",
        slots: [
          { target: "来て", opts: ["来る|くる", "来て|きて", "来た|きた", "来よう|こよう"] },
          { target: "来なくて いい", opts: ["来ない|こない", "来なくていい|こなくていい", "来てもいい|きてもいい", "来てはいけません|きてはいけません"] },
          { target: "って", opts: ["って|って", "を|を", "が|が", "に|に"] }
        ],
        u: "明日 は もう 来なくて いい って。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "katanya besok tidak usah datang lagi"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 最近 新しく 入った ケンさん って 人 を 知っています か。 ケンジ: ええ、 知っています よ！ 声 が 大きくて とても 親切 な 人 です よ。",
        ro: "タロウ: ケンジさん、 さいきん あたらしく はいった ケンさん って ひと を しっています か。 ケンジ: ええ、 しっています よ！ こえ が おおきくて とても しんせつ な ひと です よ。",
        id: "Taro: Kenji, apakah kamu tahu orang yang disebut Ken yang baru masuk akhir-akhir ini? | Kenji: Ya, saya tahu kok! Suaranya lantang dan orangnya sangat ramah lho.",
        slots: [
          { target: "って", opts: ["って|って", "を|を", "に|に", "が|が"] },
          { target: "知っています", opts: ["知る|しる", "知っている|しっている", "知っています|しっています", "知った|しった"] },
          { target: "親切 な", opts: ["親切|しんせつ", "親切な|しんせつな", "親切で|しんせつで", "親切だ|しんせつだ"] }
        ],
        u: "ケンさん って 人 を 知っています か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "apakah kamu tahu orang yang disebut Ken"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 さっき から みんな が 話して いる ケンさん って 誰 です か。 ユミ: 新しく 留学 してきた とても 真面目 な 学生 です よ。",
        ro: "さくら: ユミさん、 さっき から みんな が はなして いる ケンさん って だれ です か。 ユミ: あたらしく りゅうがく してきた とても まじめ な がくせい です よ。",
        id: "Sakura: Yumi, siapa Ken itu yang sejak tadi dibicarakan semua orang? | Yumi: Mahasiswa baru yang datang belajar dari luar negeri dan sangat tekun lho.",
        slots: [
          { target: "って", opts: ["って|って", "を|を", "が|が", "に|に"] },
          { target: "誰", opts: ["誰|だれ", "何|なに", "いつ|いつ", "どこ|どこ"] },
          { target: "真面目 な", opts: ["真面目|まじめ", "真面目な|まじめな", "真面目で|まじめで", "真面目だ|まじめだ"] }
        ],
        u: "ケンさん って 誰 です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "siapa Ken itu"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 部長 は 「来週 から 新しい 時間 に 仕事 を 始める」 と 言っていました よ。 シタ: そう です か。 詳しく 決まったら すぐ 返事 を する ように言いました か。",
        ro: "ブディ: シタさん、 ぶちょう は 「らいしゅう から あたらしい じかん に しごと を はじめる」 と いっていました よ。 シタ: そう です か。 くわしく きまったら すぐ へんじ を する ようにいいました か。",
        id: "Budi: Sita, kata kepala departemen mulai minggu depan kita memulai pekerjaan di jam baru lho. | Sita: Begitu ya. Apakah beliau berkata agar segera memberi balasan kalau sudah diputuskan rinci?",
        slots: [
          { target: "と 言っていました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "と言っていました|といっていました"] },
          { target: "する", opts: ["する|する", "し|し", "して|して", "した|した"] },
          { target: "ように言いました", opts: ["と言いました|といいました", "ように言いました|ようにいいました", "と言っています|といっています", "と言います|といいます"] }
        ],
        u: "すぐ 返事 を する ように言いました か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Apakah beliau berkata agar segera memberi balasan"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 さっき 電話 で 田中さん は 声 が とても 楽しそう でした ね。 ケンジ: ええ、 田中さん は 来月 の レバラン 休暇 に バリ へ 行く と 言っています よ。",
        ro: "タロウ: ケンジさん、 さっき でんわ で たなかさん は こえ が とても たのしそう でした ね。 ケンジ: ええ、 たなかさん は らいげつ の レバラン きゅうか に バリ へ いく と いっています よ。",
        id: "Taro: Kenji, tadi di telepon suara Mas Tanaka terdengar sangat senang ya. | Kenji: Ya, kata Mas Tanaka bulan depan saat cuti Lebaran dia pergi ke Bali lho.",
        slots: [
          { target: "楽しそう でした", opts: ["楽しい|たのしい", "楽しく|たのしく", "楽しそうでした|たのしそうでした", "楽しかった|たのしかった"] },
          { target: "行く", opts: ["行く|いく", "行きます|いきます", "行って|いって", "行った|いった"] },
          { target: "と 言っています", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "バリ へ 行く と 言っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia pergi ke Bali lho"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 昨日 駅 で 会った 友達 は どんな 挨拶 を しました か。 ケンジ: ニコニコ しながら 「お久しぶりです」 と 言いました よ。",
        ro: "ブディ: ケンジさん、 きのう えき で あった ともだち は どんな あいさつ を しました か。 ケンジ: ニコニコ しながら 「おひさしぶりです」 と いいました よ。",
        id: "Budi: Kenji, teman yang kamu temui di stasiun kemarin memberi salam seperti apa? | Kenji: Sambil tersenyum dia berkata \"lama tidak berjumpa\" lho.",
        slots: [
          { target: "会った", opts: ["会う|あう", "会って|あって", "会った|あった", "会おう|あおう"] },
          { target: "しました", opts: ["する|する", "して|して", "しました|しました", "しよう|しよう"] },
          { target: "と 言いました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "ように言いました|ようにいいました"] }
        ],
        u: "「お久しぶりです」 と 言いました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia berkata \"lama tidak berjumpa\" lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 田中さん は 今度 の パーティー に 参加 します か。 シタ: はい、 さっき の メッセージ で 「今度 必ず 参加 します」 と 言っていました よ。",
        ro: "アユ: シタさん、 たなかさん は こんど の パーティー に さんか します か。 シタ: はい、 さっき の メッセージ で 「こんど かならず さんか します」 と いっていました よ。",
        id: "Ayu: Sita, apakah Mas Tanaka ikut serta di pesta nanti? | Sita: Ya, di pesan tadi dia berkata \"kali ini pasti ikut serta\" lho.",
        slots: [
          { target: "参加 します", opts: ["参加する|さんかする", "参加します|さんかします", "参加して|さんかして", "参加しよう|さんかしよう"] },
          { target: "必ず", opts: ["必ず|かならず", "多分|たぶん", "きっと|きっと", "すぐ|すぐ"] },
          { target: "と 言っていました", opts: ["と言います|といいます", "と言いました|といいました", "と言っています|といっています", "と言っていました|といっていました"] }
        ],
        u: "「今度 必ず 参加 します」 と 言っていました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia berkata \"kali ini pasti ikut serta\" lho"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 先生 は 宿題 を いつ 出す ように言いました か。 ユミ: 明後日 まで に メール で 送る ように言いました よ。",
        ro: "リナ: ユミさん、 せんせい は しゅくだい を いつ だす ようにいいました か。 ユミ: あさって まで に メール で おくる ようにいいました よ。",
        id: "Rina: Yumi, guru berkata agar mengumpulkan PR kapan? | Yumi: Beliau berkata agar mengirimnya lewat email paling lambat lusa lho.",
        slots: [
          { target: "出す", opts: ["出す|だす", "出して|だして", "出した|だした", "出そう|だそう"] },
          { target: "送る", opts: ["送る|おくる", "送って|おくって", "送った|おくった", "送ろう|おくろう"] },
          { target: "ように言いました", opts: ["と言いました|といいました", "ように言いました|ようにいいました", "と言っています|といっています", "と言います|といいます"] }
        ],
        u: "メール で 送る ように言いました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berkata agar mengirimnya lewat email"
      }),
      buildN4Item({
        jp: "ブディ: タロウさん、 ケンさん が もうすぐ 日本 へ 帰る って 聞きました か。 タロウ: ええ、 来週 の 月曜日 に 出発 する って 言っていました よ。",
        ro: "ブディ: たろうさん、 ケンさん が もうすぐ にほん へ かえる って ききました か。 たろう: ええ、 らいしゅう の げつようび に しゅっぱつ する って いっていました よ。",
        id: "Budi: Taro, apakah kamu mendengar kabar bahwa Ken sebentar lagi pulang ke Jepang? | Taro: Ya, katanya dia berangkat hari Senin minggu depan lho.",
        slots: [
          { target: "帰る", opts: ["帰る|かえる", "帰って|かえって", "帰った|かえった", "帰ろう|かえろう"] },
          { target: "出発 する", opts: ["出発する|しゅっぱつする", "出発して|しゅっぱつして", "出発した|しゅっぱつした", "出発しよう|しゅっぱつしよう"] },
          { target: "って", opts: ["って|って", "を|を", "が|が", "に|に"] }
        ],
        u: "来週 の 月曜日 に 出発 する って 言っていました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "katanya dia berangkat hari Senin minggu depan lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 さっき 部長 が 呼んで いた タロウさん って 誰 です か。 ユミ: 先月 入社 した 新しい エンジニア です よ。",
        ro: "さくら: ユミさん、 さっき ぶちょう が よんで いた たろうさん って だれ です か。 ユミ: せんげつ にゅうしゃ した あたらしい エンジニア です よ。",
        id: "Sakura: Yumi, siapa Taro itu yang tadi dipanggil oleh kepala departemen? | Yumi: Insinyur baru yang masuk perusahaan bulan lalu lho.",
        slots: [
          { target: "って", opts: ["って|って", "を|を", "が|が", "に|に"] },
          { target: "誰", opts: ["誰|だれ", "何|なに", "どこ|どこ", "いつ|いつ"] },
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] }
        ],
        u: "タロウさん って 誰 です か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "siapa Taro itu"
      })
    ],

    tips: [
      {
        title: "1. Kutipan Langsung vs Kutipan Tak Langsung (と言います, N4-023)",
        content: "• Kutipan Langsung: apit ucapan asli dengan 「 」 lalu tutup dengan と言います/言いました.\n  Contoh: 彼女は「では、私が行きます」と言いました / 食べる前に「いただきます」と言いましょう.\n\n• Kutipan Tak Langsung: rangkum isi ucapan dalam Bentuk Biasa di depan と (waktu di depan と tidak terpengaruh waktu 言います/言いました):\n  - 彼女は「行きます」と言いました → 彼女は行くと言いました (atau 行かないと言いました).\n  - アグスさんは彼の家に犬がいると言いました / ケンさんは会議に出席すると言いました."
      },
      {
        title: "2. Menyampaikan Ucapan Orang Ketiga (〜と言っています/いました)",
        content: "Jika と言いました sekadar mencatat kutipan sebagai fakta, と言っています/言っていました dipakai untuk menyampaikan perkataan orang ketiga kepada lawan bicara:\n\n• ケンさんは仕事をやめたいと言っています (Kata Ken, dia ingin berhenti kerja — sampai sekarang).\n• デシさんはもうここに来ないと言っています (Kata Desi, tidak datang ke sini lagi).\n• デウィさんは風邪をひいたと言っていました / シンタさんは会社を休むと言っていました."
      },
      {
        title: "3. Mengutip Permintaan Secara Tak Langsung (〜ように言いました)",
        content: "Jika kalimat yang dikutip berbentuk permintaan atau permohonan seperti KK(Bentuk Te) + ください, ganti partikel と menjadi ように dengan KK(Kamus) + ように言いました:\n\n• Langsung: 先生は「教室に来てください」と言いました.\n• Tak Langsung: 先生は教室に来るように言いました (Guru berkata agar datang ke ruang kelas)."
      },
      {
        title: "4. Partikel Percakapan 'って' (Pengganti と / と言って / という / というのは)",
        content: "Dalam percakapan sehari-hari, 'って' bisa menggantikan partikel kutipan maupun beberapa frasa pendek:\n\n• と → って: テレビで明日は雨だって言っていましたよ (Kata TV besok hujan lo).\n• と言って → って: ここに入ってはだめだって怒られました (Dimarahi krn katanya tak boleh masuk).\n• と言っています → って: もう来なくていいって (Katanya tidak usah datang lagi).\n• という → って: ケンさんって人を知っていますか (Kenalkah orang yg disebut Ken?).\n• というのは → って: ケンさんって誰ですか (Siapa Ken itu?)."
      }
    ]
  },

  day17: {
    hafalan: [
      { k: "と思います", r: "とおもいます", a: "mengira / berpikir bahwa ... (keputusan atau dugaan saat ini)" },
      { k: "と思っています", r: "とおもっています", a: "berpikir / bermaksud ... (sejak dulu & bisa untuk orang ke-3)" },
      { k: "と思いました", r: "とおもいました", a: "berpikir / mengira pada saat itu (lampau)" },
      { k: "思っていました", r: "おもっていました", a: "berpikir / berniat sejak dulu sampai saat itu" },
      { k: "について", r: "について", a: "tentang / mengenai ..." },
      { k: "どう思いますか", r: "どうおもいますか", a: "bagaimana pendapat Anda?" },
      { k: "雨季", r: "うき", a: "musim hujan" },
      { k: "渋滞", r: "じゅうたい", a: "kemacetan lalu lintas" },
      { k: "発展します", r: "はってんします", a: "berkembang / maju" },
      { k: "必ず", r: "かならず", a: "pasti / selalu" },
      { k: "シンガポール", r: "シンガポール", a: "Singapura" },
      { k: "ジャカルタ", r: "ジャカルタ", a: "Jakarta" },
      { k: "山田さん", r: "やまださん", a: "Sdr./Pak Yamada" },
      { k: "経済", r: "けいざい", a: "ekonomi" },
      { k: "今から", r: "いまから", a: "mulai sekarang" },
      { k: "一年前", r: "いちねんまえ", a: "satu tahun yang lalu" },
      { k: "大きな", r: "おおきな", a: "besar (pewatas kata benda)" },
      { k: "いい人", r: "いいひと", a: "orang baik" },
      { k: "乾季", r: "かんき", a: "musim kemarau" },
      { k: "意見", r: "いけん", a: "pendapat / opini" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 今日 は もう 遅い し 眠そう です ね。 ケンジ: うん、 明日 も 早い ので、 今から 寝よう と 思います。 ブディ: おやすみなさい。",
        ro: "ブディ: ケンジさん、 きょう は もう おそい し ねむそう です ね。 ケンジ: うん、 あした も はやい ので、 いまから ねよう と おもいます。 ブディ: おやすみなさい。",
        id: "Budi: Kenji, hari ini sudah larut dan kamu tampak mengantuk ya. | Kenji: Ya, karena besok juga pagi, saya bermaksud untuk tidur mulai sekarang. | Budi: Selamat tidur.",
        slots: [
          { target: "遅い", opts: ["遅い|おそい", "遅く|おそく", "遅くて|おそくて", "遅かった|おそかった"] },
          { target: "寝よう", opts: ["寝る|ねる", "寝て|ねて", "寝よう|ねよう", "寝た|ねた"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "今から 寝よう と 思います。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk tidur mulai sekarang"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 大学 を 卒業 したら 何 を する 予定 です か。 ユミ: まだ 少し 先 です が、 来年 日本 に 行こう と 思っています。 さくら: 応援 して います よ！",
        ro: "さくら: ユミさん、 だいがく を そつぎょう したら なに を する よてい です か。 ユミ: まだ すこし さき です が、 らいねん にほん に いこう と おもっています。 さくら: おうえん して います よ！",
        id: "Sakura: Yumi, setelah lulus universitas rencananya kamu mau melakukan apa? | Yumi: Masih agak lama sih, tapi saya bermaksud untuk pergi ke Jepang tahun depan. | Sakura: Saya mendukungmu lho!",
        slots: [
          { target: "したら", opts: ["する|する", "して|して", "した|した", "したら|したら"] },
          { target: "行こう", opts: ["行く|いく", "行って|いって", "行こう|いこう", "行った|いった"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言っています|といっています"] }
        ],
        u: "来年 日本 に 行こう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk pergi ke Jepang tahun depan"
      }),
      buildN4Item({
        jp: "タロウ: ケンジ、 最近 通勤 の バス が 混んで いて 大変 そう だ ね。 ケンジ: うん、 ずっと 貯金 して いた から、 来月 バイク を 買おう と 思っています。",
        ro: "タロウ: ケンジ、 さいきん つうきん の バス が こんで いて たいへん そう だ ね。 ケンジ: うん、 ずっと ちょきん して いた から、 らいげつ バイク を かおう と おもっています。",
        id: "Taro: Kenji, belakangan ini bus ke kantor penuh sesak dan kelihatan berat ya. | Kenji: Ya, karena sejak lama sudah menabung, saya berniat untuk membeli sepeda motor bulan depan.",
        slots: [
          { target: "大変 そう", opts: ["大変|たいへん", "大変そう|たいへんそう", "大変な|たいへんな", "大変で|たいへんで"] },
          { target: "買おう", opts: ["買う|かう", "買って|かって", "買おう|かおう", "買った|かった"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "バイク を 買おう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berniat untuk membeli sepeda motor"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 外 の 空気 が すごく 冷たい です ね。 北海道 の 冬 です ね。 シタ: ええ、 この 雲 を 見る と、 明日 は 雪 が 降る と 思います。",
        ro: "アユ: シタさん、 そと の くうき が すごく つめたい です ね。 ほっかいどう の ふゆ です ね。 シタ: ええ、 この くも を みる と、 あした は ゆき が ふる と おもいます。",
        id: "Ayu: Sita, udara di luar dingin sekali ya. Musim dingin Hokkaido ya. | Sita: Ya, melihat awan ini, saya kira salju akan turun besok.",
        slots: [
          { target: "冷たい です", opts: ["冷たい|つめたい", "冷たく|つめたく", "冷たくて|つめたくて", "冷たいです|つめたいです"] },
          { target: "降る", opts: ["降る|ふる", "降ります|ふります", "降って|ふって", "降った|ふった"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "明日 は 雪 が 降る と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira salju akan turun besok"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 毎日 夕方 に なる と 強い 雨 が 降ります ね。 ケンジ: はい、 乾季 が 終わって もう 雨季 に 入った と 思います。",
        ro: "ブディ: ケンジさん、 さいきん まいにち ゆうがた に なる と つよい あめ が ふります ね。 ケンジ: はい、 かんき が おわって もう うき に はいった と おもいます。",
        id: "Budi: Kenji, belakangan ini setiap sore selalu turun hujan deras ya. | Kenji: Ya, musim kemarau selesai dan saya kira sudah masuk ke musim hujan.",
        slots: [
          { target: "強い", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "入った", opts: ["入る|はいる", "入って|はいって", "入った|はいった", "入ろう|はいろう"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "もう 雨季 に 入った と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira sudah masuk ke musim hujan"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 来月 の 連休 に シンガポール へ 旅行 に 行こう と 思っています。 ユミ: いい です ね。 でも、 シンガポール の 物価 は 高い と 思います よ。",
        ro: "リナ: ユミさん、 らいげつ の れんきゅう に シンガポール へ りょこう に いこう と おもっています。 ユミ: いい です ね。 でも、 シンガポール の ぶっか は たかい と おもいます よ。",
        id: "Rina: Yumi, liburan panjang bulan depan saya bermaksud berwisata ke Singapura. | Yumi: Bagus ya. Tapi, saya pikir harga barang di Singapura mahal lho.",
        slots: [
          { target: "行こう", opts: ["行く|いく", "行って|いって", "行こう|いこう", "行った|いった"] },
          { target: "高い", opts: ["高い|たかい", "高く|たかく", "高くて|たかくて", "高いだ|たかいだ"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言いました|といいました"] }
        ],
        u: "シンガポール の 物価 は 高い と 思います よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya pikir harga barang di Singapura mahal lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 今度 の クラス を 担当 する 山田さん は どう です か。 ケンジ: 説明 が わかりやすくて、 山田さん は いい 先生 だ と 思います よ。",
        ro: "タロウ: ケンジさん、 こんど の クラス を たんとう する やまださん は どう です か。 ケンジ: せつめい が わかりやすくて、 やまださん は いい せんせい だ と おもいます よ。",
        id: "Taro: Kenji, bagaimana Pak Yamada yang mengampu kelas nanti? | Kenji: Penjelasannya mudah dipahami, saya pikir Pak Yamada guru yang baik lho.",
        slots: [
          { target: "わかりやすくて", opts: ["わかりやすい|わかりやすい", "わかりやすく|わかりやすく", "わかりやすくて|わかりやすくて", "わかりやすかった|わかりやすかった"] },
          { target: "先生 だ", opts: ["先生|せんせい", "先生だ|せんせいだ", "先生な|せんせいな", "先生で|せんせいで"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "山田さん は いい 先生 だ と 思います よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya pikir Pak Yamada guru yang baik lho"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 ジャカルタ の 交通 について どう 思います か。 シタ: 毎日 バス も 車 も 動かなくて、 渋滞 は ジャカルタ の 大きな 問題 だ と 思います。",
        ro: "ブディ: シタさん、 ジャカルタ の こうつう について どう おもいます か。 シタ: まいにち バス も くるま も うごかなくて、 じゅうたい は ジャカルタ の おおきな もんだい だ と おもいます。",
        id: "Budi: Sita, bagaimana pendapatmu tentang lalu lintas di Jakarta? | Sita: Setiap hari bus maupun mobil tidak bergerak, saya pikir kemacetan adalah masalah besar di Jakarta.",
        slots: [
          { target: "について", opts: ["について|について", "によると|によると", "ように|ように", "みたいに|みたいに"] },
          { target: "大きな", opts: ["大きい|おおきい", "大きな|おおきな", "大きく|おおきく", "大きくて|おおきくて"] },
          { target: "問題 だ", opts: ["問題|もんだい", "問題だ|もんだいだ", "問題な|もんだいな", "問題で|もんだいで"] }
        ],
        u: "渋滞 は ジャカルタ の 大きな 問題 だ と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya pikir kemacetan adalah masalah besar di Jakarta"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 将来 通訳 に なりたい です が、 どんな 意見 が あります か。 ケンジ: ネイティブ と 毎日 話せます から、 日本 で 勉強 する ほうがいい と 思います。",
        ro: "アユ: ケンジさん、 しょうらい つうやく に なりたい です が、 どんな いけん が あります か。 ケンジ: ネイティブ と まいにち はなせます から、 にほん で べんきょう する ほうがいい と おもいます。",
        id: "Ayu: Kenji, di masa depan saya ingin menjadi penerjemah, ada pendapat apa? | Kenji: Karena bisa berbicara dengan penutur asli setiap hari, menurut saya sebaiknya belajar di Jepang.",
        slots: [
          { target: "なりたい", opts: ["なる|なる", "なりたい|なりたい", "なって|なって", "なった|なった"] },
          { target: "する", opts: ["する|する", "して|して", "した|した", "しない|しない"] },
          { target: "ほうがいい", opts: ["ほうがいい|ほうがいい", "たらいい|たらいい", "つもりだ|つもりだ", "はずだ|はずだ"] }
        ],
        u: "日本 で 勉強 する ほうがいい と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menurut saya sebaiknya belajar di Jepang"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 新しく 来た ケンさん について どう思いますか。 ユミ: いつも 笑顔 で 手伝って くれる ので、 いい人 だ と 思います よ。",
        ro: "リナ: ユミさん、 あたらしく きた ケンさん について どうおもいますか。 ユミ: いつも えがお で てつだって くれる ので、 いいひと だ と おもいます よ。",
        id: "Rina: Yumi, bagaimana pendapat Anda tentang Ken yang baru datang? | Yumi: Karena selalu membantu dengan senyuman, saya kira dia orang baik lho.",
        slots: [
          { target: "について", opts: ["について|について", "によると|によると", "ように|ように", "みたいに|みたいに"] },
          { target: "どう思いますか", opts: ["どう思いますか|どうおもいますか", "どうしましたか|どうしましたか", "どうしたらいいですか|どうしたらいいですか", "どうですか|どうですか"] },
          { target: "いい人 だ", opts: ["いい人|いいひと", "いい人だ|いいひとだ", "いい人な|いいひとな", "いい人で|いいひとで"] }
        ],
        u: "ケンさん について どう思いますか。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bagaimana pendapat Anda tentang Ken"
      }),
      buildN4Item({
        jp: "ブディ: シタさん、 デウィさん は 大学 を 卒業 したら どこ へ 行く つもり です か。 シタ: デウィさん は 日本 に 行こう と 思っています よ。 前 から 準備 して いました から。",
        ro: "ブディ: シタさん、 デウィさん は だいがく を そつぎょう したら どこ へ いく つもり です か。 シタ: デウィさん は にほん に いこう と おもっています よ。 まえ から じゅんび して いました から。",
        id: "Budi: Sita, Dewi setelah lulus universitas bermaksud pergi ke mana? | Sita: Dewi bermaksud untuk pergi ke Jepang lho. Karena sudah bersiap sejak dulu.",
        slots: [
          { target: "したら", opts: ["する|する", "して|して", "した|した", "したら|したら"] },
          { target: "行こう", opts: ["行く|いく", "行って|いって", "行こう|いこう", "行った|いった"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "デウィさん は 日本 に 行こう と 思っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Dewi bermaksud untuk pergi ke Jepang lho"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 デウィさん は 日本 の 生活費 に ついて 何 と 言って いました か。 ケンジ: デウィさん は 日本 の 物価 は 高い と 思っています よ。",
        ro: "タロウ: ケンジさん、 デウィさん は にほん の せいかつひ に ついて なに と いって いました か。 ケンジ: デウィさん は にほん の ぶっか は たかい と おもっています よ。",
        id: "Taro: Kenji, Dewi bilang apa mengenai biaya hidup di Jepang? | Kenji: Dewi berpikir bahwa harga barang di Jepang mahal lho.",
        slots: [
          { target: "について", opts: ["について|について", "によると|によると", "ように|ように", "って|って"] },
          { target: "高い", opts: ["高い|たかい", "高く|たかく", "高くて|たかくて", "高いだ|たかいだ"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "デウィさん は 日本 の 物価 は 高い と 思っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Dewi berpikir bahwa harga barang di Jepang mahal lho"
      }),
      buildN4Item({
        jp: "さくら: ユミさん、 日本 へ の 留学 は 急 に 決めた んです か。 ユミ: いいえ、 一年前 から 日本 に 行こう と 思っています。 ずっと 貯金 も して きました。",
        ro: "さくら: ユミさん、 にほん へ の りゅうがく は きゅう に きめた んです か。 ユミ: いいえ、 いちねんまえ から にほん に いこう と おもっています。 ずっと ちょきん も して きました。",
        id: "Sakura: Yumi, apakah belajar ke Jepang itu diputuskan mendadak? | Yumi: Tidak, saya bermaksud pergi ke Jepang dari satu tahun yang lalu. Saya juga terus menabung sejak dulu.",
        slots: [
          { target: "急 に", opts: ["急|きゅう", "急な|きゅうな", "急に|きゅうに", "急で|きゅうで"] },
          { target: "行こう", opts: ["行く|いく", "行って|いって", "行こう|いこう", "行った|いった"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "一年前 から 日本 に 行こう と 思っています。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud pergi ke Jepang dari satu tahun yang lalu"
      }),
      buildN4Item({
        jp: "ブディ: タロウ、 お前 と デウィちゃん は とても 仲 が いい ね。 これ から どう する の？ タロウ: うん、 ずっと 前 から 彼女 と 結婚 しよう と 思っています。",
        ro: "ブディ: タロウ、 おまえ と デウィちゃん は とても なか が いい ね。 これ から どう する の？ タロウ: うん、 ずっと まえ から かのじょ と けっこん しよう と おもっています。",
        id: "Budi: Taro, kamu dan Dewi sangat akrab ya. Selanjutnya mau bagaimana? | Taro: Ya, sejak dulu saya bermaksud untuk menikah dengannya.",
        slots: [
          { target: "いい", opts: ["いい|いい", "よく|よく", "よくて|よくて", "よかった|よかった"] },
          { target: "結婚 しよう", opts: ["結婚する|けっこんする", "結婚して|けっこんして", "結婚しよう|けっこんしよう", "結婚した|けっこんした"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "彼女 と 結婚 しよう と 思っています。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya bermaksud untuk menikah dengannya"
      }),
      buildN4Item({
        jp: "リナ: アユさん、 昨日 は 夜 遅く まで 復習 して いた ん です ね。 今日 は どう します か。 アユ: 少し 疲れました から、 今日 は 早く 寝よう と 思います。",
        ro: "リナ: アユさん、 きのう は よる おそく まで ふくしゅう して いた ん です ね。 きょう は どう します か。 アユ: すこし つかれました から、 きょう は はやく ねよう と おもいます。",
        id: "Rina: Ayu, kemarin kamu mengulang pelajaran sampai larut malam ya. Hari ini mau ngapain? | Ayu: Karena agak capek, hari ini saya berniat untuk cepat tidur.",
        slots: [
          { target: "どう します か", opts: ["どうしますか|どうしますか", "どう思いますか|どうおもいますか", "どうしましたか|どうしましたか", "どうですか|どうですか"] },
          { target: "寝よう", opts: ["寝る|ねる", "寝て|ねて", "寝よう|ねよう", "寝た|ねた"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "今日 は 早く 寝よう と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "hari ini saya berniat untuk cepat tidur"
      }),
      buildN4Item({
        jp: "先生: ケンジさん、 この 問題 の 答え は Ｘ です か、 Ｙ です か。 ケンジ: うーん、 今 計算 し 直して みましたが、 Ｙ だ と 思います。",
        ro: "せんせい: ケンジさん、 この もんだい の こたえ は エックス です か、 ワイ です か。 ケンジ: うーん、 いま けいさん し なおして みましたが、 ワイ だ と おもいます。",
        id: "Guru: Kenji, apakah jawaban dari soal ini X atau Y? | Kenji: Hmm, barusan saya coba hitung ulang, saya kira Y.",
        slots: [
          { target: "計算 し", opts: ["計算する|けいさんする", "計算し|けいさんし", "計算して|けいさんして", "計算した|けいさんした"] },
          { target: "だ", opts: ["だ|だ", "な|な", "の|の", "で|で"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "Ｙ だ と 思います。",
        qA: "Apa arti kalimat yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira Y"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 インドネシア の 経済 に ついて どう思いますか。 ケンジ: 最近 若い 人 が 多くて 会社 も 増えて います から、 インドネシア は 多分 発展 する と 思います。",
        ro: "ブディ: ケンジさん、 インドネシア の けいざい に ついて どうおもいますか。 ケンジ: さいきん わかい ひと が おおくて かいしゃ も ふえて います から、 インドネシア は たぶん はってん する と おもいます。",
        id: "Budi: Kenji, bagaimana pendapat Anda tentang ekonomi Indonesia? | Kenji: Karena akhir-akhir ini anak mudanya banyak dan perusahaan juga bertambah, saya kira Indonesia mungkin berkembang.",
        slots: [
          { target: "若い", opts: ["若い|わかい", "若く|わかく", "若くて|わかくて", "若かった|わかかった"] },
          { target: "発展 する", opts: ["発展する|はってんする", "発展して|はってんして", "発展した|はってんした", "発展しよう|はってんしよう"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "インドネシア は 多分 発展 する と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira Indonesia mungkin berkembang"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 インドネシア の 経済 は これから もっと よく なる でしょう か。 ケンジ: ええ、 私 は 昔 から、 インドネシア は 必ず 発展 する と 思っています よ。",
        ro: "タロウ: ケンジさん、 インドネシア の けいざい は これから もっと よく なる でしょう か。 ケンジ: ええ、 わたし は むかし から、 インドネシア は かならず はってん する と おもっています よ。",
        id: "Taro: Kenji, apakah ekonomi Indonesia ke depan akan menjadi lebih baik? | Kenji: Ya, saya sejak dulu berpikir bahwa Indonesia pasti berkembang lho.",
        slots: [
          { target: "よく", opts: ["いい|いい", "よく|よく", "よくて|よくて", "よかった|よかった"] },
          { target: "発展 する", opts: ["発展する|はってんする", "発展して|はってんして", "発展した|はってんした", "発展しよう|はってんしよう"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "インドネシア は 必ず 発展 する と 思っています よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "Indonesia pasti berkembang lho"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 昨日 初めて あの 新しい 美術館 に 入った とき、 どう 感じました か。 シタ: 建物 が とても 美しくて 素晴らしい 場所 だ と 思いました。",
        ro: "アユ: シタさん、 きのう はじめて あの あたらしい びじゅつかん に はいった とき、 どう かんじました か。 シタ: たてもの が とても うつくしくて すばらしい ばしょ だ と おもいました。",
        id: "Ayu: Sita, kemarin waktu pertama kali masuk ke museum seni baru itu, bagaimana kesanmu? | Sita: Bangunannya sangat indah sehingga saat itu saya pikir tempat yang luar biasa.",
        slots: [
          { target: "美しくて", opts: ["美しい|うつくしい", "美しく|うつくしく", "美しくて|うつくしくて", "美しかった|うつくしかった"] },
          { target: "素晴らしい", opts: ["素晴らしい|すばらしい", "素晴らしく|すばらしく", "素晴らしくて|すばらしくて", "素晴らしかった|すばらしかった"] },
          { target: "と 思いました", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "思っていました|おもっていました"] }
        ],
        u: "素晴らしい 場所 だ と 思いました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saat itu saya pikir tempat yang luar biasa"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 去年 まで あなた は 日本 に 残る 予定 だった んでしょう？ ケンジ: ええ、 その 時 は 東京 で ずっと 働こう と 思っていました が、 考え が 変わりました。",
        ro: "ブディ: ケンジさん、 きょねん まで あなた は にほん に のこる よてい だった んでしょう？ ケンジ: ええ、 その とき は とうきょう で ずっと はたらこう と おもっていました が、 かんがえ が かわりました。",
        id: "Budi: Kenji, sampai tahun lalu kamu berencana tetap tinggal di Jepang kan? | Kenji: Ya, waktu itu saya sejak dulu berniat bekerja terus di Tokyo, tetapi pikiran saya berubah.",
        slots: [
          { target: "残る", opts: ["残る|のこる", "残って|のこって", "残った|のこった", "残ろう|のころう"] },
          { target: "働こう", opts: ["働く|はたらく", "働いて|はたらいて", "働こう|はたらこう", "働いた|はたらいた"] },
          { target: "思っていました", opts: ["思います|おもいます", "思っています|おもっています", "思いました|おもいました", "思っていました|おもっていました"] }
        ],
        u: "東京 で ずっと 働こう と 思っていました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya sejak dulu berniat bekerja terus di Tokyo"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "さくら: ユミさん、 日本語 の テスト は どう でした か。 ユミ: 漢字 が 多かった です が、 昨日 しっかり 復習 した ので 合格 できる と 思います。",
        ro: "さくら: ユミさん、 にほんご の テスト は どう でした か。 ユミ: かんじ が おおかった です が、 きのう しっかり ふくしゅう した ので ごうかく できる と おもいます。",
        id: "Sakura: Yumi, bagaimana ujian bahasa Jepangnya? | Yumi: Kanjinya banyak sih, tapi karena kemarin mengulang pelajaran dengan baik saya kira bisa lulus.",
        slots: [
          { target: "多かった", opts: ["多い|おおい", "多く|おおく", "多くて|おおくて", "多かった|おおかった"] },
          { target: "できる", opts: ["できる|できる", "できて|できて", "できた|できた", "できよう|できよう"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "合格 できる と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira bisa lulus"
      }),
      buildN4Item({
        jp: "タロウ: ケンジさん、 最近 山田さん は 新しい 本 を 書く 準備 を して います よ。 ケンジ: ええ、 山田さん は 来年 本 を 出そう と 思っています ね。",
        ro: "タロウ: ケンジさん、 さいきん やまださん は あたらしい ほん を かく じゅんび を して います よ。 ケンジ: ええ、 やまださん は らいねん ほん を だそう と おもっています ね。",
        id: "Taro: Kenji, belakangan ini Pak Yamada sedang bersiap menulis buku baru lho. | Kenji: Ya, Pak Yamada bermaksud menerbitkan buku tahun depan ya.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "出そう", opts: ["出す|だす", "出して|だして", "出そう|だそう", "出した|だした"] },
          { target: "と 思っています", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "来年 本 を 出そう と 思っています ね。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermaksud menerbitkan buku tahun depan ya"
      }),
      buildN4Item({
        jp: "アユ: シタさん、 新しい アプリ の デザイン に ついて どう思いますか。 シタ: 色 が きれい で 使い やすい デザイン だ と 思います。",
        ro: "アユ: シタさん、 あたらしい アプリ の デザイン に ついて どうおもいますか。 シタ: いろ が きれい で つかい やすい デザイン だ と おもいます。",
        id: "Ayu: Sita, bagaimana pendapat Anda tentang desain aplikasi baru ini? | Sita: Warnanya cantik, menurut saya desain yang mudah dipakai.",
        slots: [
          { target: "どう思いますか", opts: ["どう思いますか|どうおもいますか", "どうしましたか|どうしましたか", "どうですか|どうですか", "どうしたらいいですか|どうしたらいいですか"] },
          { target: "きれい で", opts: ["きれい|きれい", "きれいな|きれいな", "きれいで|きれいで", "きれいだ|きれいだ"] },
          { target: "だ", opts: ["だ|だ", "な|な", "の|の", "で|で"] }
        ],
        u: "使い やすい デザイン だ と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "desain yang mudah dipakai"
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 バンドン は いつ 行ったら いい です か。 ケンジ: 乾季 は 雨 が 少なくて 涼しい ので、 六月 ごろ 行く ほうがいい と 思います。",
        ro: "ブディ: ケンジさん、 バンドン は いつ いったら いい です か。 ケンジ: かんき は あめ が すくなくて すずしい ので、 ろくがつ ごろ いく ほうがいい と おもいます。",
        id: "Budi: Kenji, sebaiknya kapan saya pergi ke Bandung? | Kenji: Karena di musim kemarau hujannya sedikit dan sejuk, menurut saya sebaiknya pergi sekitar bulan Juni.",
        slots: [
          { target: "行ったら", opts: ["行く|いく", "行って|いって", "行った|いった", "行ったら|いったら"] },
          { target: "涼しい", opts: ["涼しい|すずしい", "涼しく|すずしく", "涼しくて|すずしくて", "涼しかった|すずしかった"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "と言います|といいます"] }
        ],
        u: "六月 ごろ 行く ほうがいい と 思います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sebaiknya pergi sekitar bulan Juni"
      }),
      buildN4Item({
        jp: "リナ: ユミさん、 大学 に 入った ばかり の 時、 日本語 は どう でした か。 ユミ: 最初 は 漢字 が 難しくて 大変 だ と 思いました が、 今 は 楽しい です。",
        ro: "リナ: ユミさん、 だいがく に はいった ばかり の とき、 にほんご は どう でした か。 ユミ: さいしょ は かんじ が むずかしくて たいへん だ と おもいました が、 いま は たのしい です。",
        id: "Rina: Yumi, waktu baru saja masuk universitas bagaimana bahasa Jepangnya? | Yumi: Awalnya karena Kanjinya sulit saat itu saya pikir berat, tetapi sekarang menyenangkan.",
        slots: [
          { target: "難しくて", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "大変 だ", opts: ["大変|たいへん", "大変だ|たいへんだ", "大変な|たいへんな", "大変で|たいへんで"] },
          { target: "と 思いました", opts: ["と思います|とおもいます", "と思っています|とおもっています", "と思いました|とおもいました", "思っていました|おもっていました"] }
        ],
        u: "大変 だ と 思いました が",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saat itu saya pikir berat, tetapi"
      })
    ],

    tips: [
      {
        title: "1. Dua Fungsi Kutipan: Maksud vs Isi Pikiran (N4-024)",
        content: "• Fungsi 1 — Maksud Pembicara [KK(Bentuk Maksud) + と思います/思っています]:\n  Artinya 'bermaksud/berniat melakukan KK' (bukan 'mikir ~'):\n  今から寝ようと思います / 来年、日本に行こうと思っています.\n\n• Fungsi 2 — Isi Pikiran Pembicara [Kalimat(Biasa) + と思います]:\n  Menyampaikan dugaan, keputusan, atau pendapat secara halus.\n  WAJIB pakai だ untuk KB & KS-na: 山田さんはいい先生だと思います / 渋滞は大きな問題だと思います.\n• Tanya pendapat: [KB] についてどう思いますか。→ いい人だと思います。"
      },
      {
        title: "2. Beda Pelaku: と思います (Hanya Saya) vs と思っています (Saya & Orang Ke-3)",
        content: "Aturan pelaku sangat penting diperhatikan agar kalimat tidak salah secara tata bahasa:\n\n• と思います → HANYA boleh untuk pembicara ('saya')!\n  ✔️ (私は)日本に行こうと思います。\n  ❌ デウィさんは日本に行こうと思います。\n  ❌ デウィさんは日本の物価は高いと思います。\n\n• と思っています → BISA untuk pembicara MAUPUN orang ke-3!\n  ✔️ デウィさんは日本に行こうと思っています。\n  ✔️ デウィさんは日本の物価は高いと思っています。"
      },
      {
        title: "3. Beda Waktu: 思います/思いました (Baru Saja) vs 思っています/思っていました (Dari Dulu)",
        content: "• 思います (omou) → baru saja bermaksud/berpikir saat ini.\n• 思いました (omotta) → baru saja bermaksud/berpikir pada saat itu.\n• 思っています (omotte iru) → sudah dipikirkan dari dulu & dipertahankan sampai sekarang.\n• 思っていました (omotte ita) → sudah dipikirkan dari dulu sampai saat itu.\n\nContoh Kontras:\n• ❌ 一年前から日本に行こうと思います → ✔️ 一年前から日本に行こうと思っています。\n• A: 答えはXですか、Yですか？ → ❌ Yだと思っています → ✔️ Yだと思います (keputusan baru).\n• 多分発展すると思います (baru kepikiran) vs 必ず発展すると思っています (yakin dari dulu)."
      },
      {
        title: "4. Ringkasan Sambungan Bentuk Biasa di Depan 'と'",
        content: "Pastikan bentuk kata sebelum と selalu tepat:\n\n• Maksud: KK(Maksud -よう/-おう) + と思います/思っています.\n• KK & KS-i: Bentuk Biasa apa adanya (降ると思います / 高いと思います).\n• KS-na & KB: WAJIB pakai だ (di depan と思います, jgn dihilangkan!):\n  Contoh: いい先生だと思います / 静かだと思います / Ｙだと思います."
      }
    ]
  },

  day18: {
    hafalan: [
      { k: "という意味です", r: "といういみです", a: "bermakna / berarti ... (A は B という意味です)" },
      { k: "と書いてあります", r: "とかいてあります", a: "tertulis bahwa ..." },
      { k: "と読みます", r: "とよみます", a: "dibacanya ... / cara membacanya ..." },
      { k: "と伝えます", r: "とつたえます", a: "menyampaikan bahwa ..." },
      { k: "と伝えてください", r: "とつたえてください", a: "tolong sampaikan bahwa ..." },
      { k: "と伝えていただけませんか", r: "とつたえていただけませんか", a: "bisakah tolong sampaikan bahwa ... (lebih sopan)" },
      { k: "考えます", r: "かんがえます", a: "berpikir / mempertimbangkan" },
      { k: "感じます", r: "かんじます", a: "merasa / merasakan" },
      { k: "看板", r: "かんばん", a: "papan nama / papan reklame / papan pengumuman" },
      { k: "駐車禁止", r: "ちゅうしゃきんし", a: "dilarang parkir" },
      { k: "駐車", r: "ちゅうしゃ", a: "parkir" },
      { k: "禁止", r: "きんし", a: "larangan / dilarang" },
      { k: "意味", r: "いみ", a: "arti / makna" },
      { k: "何と", r: "なんと", a: "dibaca apa / disebut apa" },
      { k: "元気", r: "げんき", a: "sehat / baik-baik saja / bersemangat" },
      { k: "漢字", r: "かんじ", a: "huruf Kanji" },
      { k: "入口", r: "いりぐち", a: "pintu masuk" },
      { k: "名前", r: "なまえ", a: "nama" },
      { k: "メモ", r: "メモ", a: "catatan / memo" },
      { k: "部長", r: "ぶちょう", a: "kepala bagian / manajer departemen" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 あの 新しい 先生 は どこの 出身 です か。 ケンジ: たぶん、 彼 は インドネシア人 だ と 思います よ。",
        ro: "ブディ: ケンジさん、 あの あたらしい せんせい は どこの しゅっしん です か。 ケンジ: たぶん、 かれ は インドネシアじん だ と おもいます よ。",
        id: "Budi: Kenji, guru baru itu berasal dari mana? | Kenji: Mungkin saya kira bahwa dia orang Indonesia lho.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "だ", opts: ["だ|だ", "な|な", "の|の", "を|を"] },
          { target: "と 思います", opts: ["と思います|とおもいます", "と言います|といいます", "と読みます|とよみます", "と伝えます|とつたえます"] }
        ],
        u: "インドネシア人 だ と 思います",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira bahwa dia orang indonesia"
      }),
      buildN4Item({
        jp: "ユミ: 空 が 暗く なって 風 も 冷たい です ね。 アユ: ええ、 明日 は 雪 が 降る と 思います から、 暖かい 服 を 着ましょう。",
        ro: "ユミ: そら が くらく なって かぜ も つめたい です ね。 アユ: ええ、 あした は ゆき が ふる と おもいます から、 あたたかい ふく を きましょう。",
        id: "Yumi: Langitnya menjadi gelap dan anginnya juga dingin ya. | Ayu: Iya, karena saya kira bahwa besok salju akan turun, ayo pakai baju hangat.",
        slots: [
          { target: "暗く", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗かった|くらかった"] },
          { target: "降る", opts: ["降る|ふる", "降り|ふり", "降った|ふった", "降ろう|ふろう"] },
          { target: "着ましょう", opts: ["着る|きる", "着て|きて", "着ます|きます", "着ましょう|きましょう"] }
        ],
        u: "明日 は 雪 が 降る と 思います",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya kira bahwa besok salju akan turun"
      }),
      buildN4Item({
        jp: "たけし: さくらさん は 明日 の 会議 に 出席 します か。 さくら: はい、 彼女 は 必ず 行く と 言いました よ。",
        ro: "たけし: さくらさん は あした の かいぎ に しゅっせき します か。 さくら: はい、 かのじょ は かならず いく と いいました よ。",
        id: "Takeshi: Apakah Sakura akan menghadiri rapat besok? | Sakura: Ya, dia berkata bahwa dia pasti pergi lho.",
        slots: [
          { target: "出席", opts: ["出席|しゅっせき", "欠席|けっせき", "参加|さんか", "説明|せつめい"] },
          { target: "行く", opts: ["行く|いく", "行きます|いきます", "行った|いった", "行こう|いこう"] },
          { target: "と 言いました", opts: ["と言いました|といいました", "と思いました|とおもいました", "と読みました|とよみました", "と伝えました|とつたえました"] }
        ],
        u: "必ず 行く と 言いました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berkata bahwa dia pasti pergi"
      }),
      buildN4Item({
        jp: "ブディ: ケンさん も 今晩 の 食事会 に 参加 します か。 ケンジ: いえ、 ケンさん は もう ここ に 来ない と 言って いました。",
        ro: "ブディ: ケンさん も こんばん の しょくじかい に さんか します か。 ケンジ: いえ、 ケンさん は もう ここ に こない と いって いました。",
        id: "Budi: Apakah Ken juga ikut acara makan malam nanti? | Kenji: Tidak, kata Ken dia tidak akan datang ke sini lagi.",
        slots: [
          { target: "参加", opts: ["参加|さんか", "出席|しゅっせき", "紹介|しょうかい", "練習|れんしゅう"] },
          { target: "来ない", opts: ["来る|くる", "来ない|こない", "来た|きた", "来よう|こよう"] },
          { target: "言って いました", opts: ["言っていました|いっていました", "思っていました|おもっていました", "書いてありました|かいてありました", "伝えていました|つたえていました"] }
        ],
        u: "もう ここ に 来ない と 言って いました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dia tidak akan datang ke sini lagi."
      }),
      buildN4Item({
        jp: "リナ: ケンジさん、 テリマカシ は 日本語 で どういう 意味 です か。 ケンジ: テリマカシ は 日本語 で 「ありがとう」 と いう 意味 です よ。",
        ro: "リナ: ケンジさん、 テリマカシ は にほんご で どういう いみ です か。 ケンジ: テリマカシ は にほんご で 「ありがとう」 と いう いみ です よ。",
        id: "Rina: Kenji, 'Terima kasih' itu artinya apa dalam bahasa Jepang? | Kenji: 'Terima kasih' dalam bahasa Jepang bermakna 'arigatoo' lho.",
        slots: [
          { target: "意味", opts: ["意味|いみ", "漢字|かんじ", "名前|なまえ", "返事|へんじ"] },
          { target: "「ありがとう」", opts: ["「ありがとう」|「ありがとう」", "「おはよう」|「おはよう」", "「さようなら」|「さようなら」", "「すみません」|「すみません」"] },
          { target: "と いう 意味 です", opts: ["という意味です|といういみです", "と言います|といいます", "と読みます|とよみます", "と思います|とおもいます"] }
        ],
        u: "「ありがとう」 と いう 意味 です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermakna 'arigatoo'"
      }),
      buildN4Item({
        jp: "ブディ: この 漢字 の 標識 は どういう 意味 です か。 ケンジ: 「駐車禁止」 は ここ に 車 を 止めて は いけない と いう 意味 です。",
        ro: "ブディ: この かんじ の ひょうしき は どういう いみ です か。 ケンジ: 「ちゅうしゃきんし」 は ここ に くるま を とめて は いけない と いう いみ です。",
        id: "Budi: Rambu Kanji ini apa artinya? | Kenji: 'Chuusha-kinshi' bermakna tidak boleh memarkir mobil di sini.",
        slots: [
          { target: "止めて", opts: ["止める|とめる", "止めて|とめて", "止めた|とめた", "止めない|とめない"] },
          { target: "いけない", opts: ["いけない|いけない", "いい|いい", "いる|いる", "いく|いく"] },
          { target: "と いう 意味 です", opts: ["という意味です|といういみです", "と書いてあります|とかいてあります", "と読みます|とよみます", "と伝えます|とつたえます"] }
        ],
        u: "止めて は いけない と いう 意味 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermakna tidak boleh memarkir mobil"
      }),
      buildN4Item({
        jp: "さくら: 店 の 壁 に 「禁煙」 と いう 言葉 が 貼って あります ね。 たけし: あれ は ここ で タバコ を 吸って は いけない と いう 意味 です ね。",
        ro: "さくら: みせ の かべ に 「きんえん」 と いう ことば が はって あります ね。 たけし: あれ は ここ で タバコ を すって は いけない と いう いみ です ね。",
        id: "Sakura: Di dinding toko tertempel kata 'Kin'en' ya. | Takeshi: Itu bermakna tidak boleh merokok di sini ya.",
        slots: [
          { target: "貼って", opts: ["貼る|はる", "貼って|はって", "貼った|はった", "貼らない|はらない"] },
          { target: "吸って", opts: ["吸う|すう", "吸って|すって", "吸った|すった", "吸わない|すわない"] },
          { target: "と いう 意味 です", opts: ["という意味です|といういみです", "と書いてあります|とかいてあります", "と読みます|とよみます", "と言います|といいます"] }
        ],
        u: "吸って は いけない と いう 意味 です",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermakna tidak boleh merokok"
      }),
      buildN4Item({
        jp: "アユ: ここ に バイク を 止めて も いい です か。 ユミ: だめ です よ。 あの 看板 に 「駐車禁止」 と 書いて あります から。",
        ro: "アユ: ここ に バイク を とめて も いい です か。 ユミ: だめ です よ。 あの かんばん に 「ちゅうしゃきんし」 と かいて あります から。",
        id: "Ayu: Bolehkah memarkir motor di sini? | Yumi: Tidak boleh lho. Karena di papan pengumuman itu tertulis 'dilarang parkir'.",
        slots: [
          { target: "止めて", opts: ["止める|とめる", "止めて|とめて", "止めた|とめた", "止めよう|とめよう"] },
          { target: "看板", opts: ["看板|かんばん", "メモ|メモ", "辞書|じしょ", "手紙|てがみ"] },
          { target: "と 書いて あります", opts: ["と書いてあります|とかいてあります", "と読みます|とよみます", "と言います|といいます", "と伝えます|とつたえます"] }
        ],
        u: "看板 に 「駐車禁止」 と 書いて あります",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "di papan pengumuman itu tertulis 'dilarang parkir'"
      }),
      buildN4Item({
        jp: "ブディ: この ビル の 入口 に 大切 な 注意 が あります ね。 ケンジ: ええ、 ここ での 駐車 は 禁止 だ と 書いて あります よ。",
        ro: "ブディ: この ビル の いりぐち に たいせつ な ちゅうい が あります ね。 ケンジ: ええ、 ここ での ちゅうしゃ は きんし だ と かいて あります よ。",
        id: "Budi: Di pintu masuk gedung ini ada peringatan penting ya. | Kenji: Ya, tertulis bahwa parkir di sini dilarang lho.",
        slots: [
          { target: "入口", opts: ["入口|いりぐち", "出口|でぐち", "看板|かんばん", "教室|きょうしつ"] },
          { target: "禁止", opts: ["禁止|きんし", "意味|いみ", "元気|げんき", "予定|よてい"] },
          { target: "と 書いて あります", opts: ["と書いてあります|とかいてあります", "と読みます|とよみます", "と言います|といいます", "と思います|とおもいます"] }
        ],
        u: "ここ での 駐車 は 禁止 だ と 書いて あります",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tertulis bahwa parkir di sini dilarang"
      }),
      buildN4Item({
        jp: "リナ: 部長 の 机 の 上 に 小さい メモ が 置いて あります ね。 シタ: 本当 だ。 「三時 に 部屋 へ 戻る」 と 書いて あります よ。",
        ro: "リナ: ぶちょう の つくえ の うえ に ちいさい メモ が おいて あります ね。 シタ: ほんとう だ。 「さんじ に へや へ もどる」 と かいて あります よ。",
        id: "Rina: Di atas meja kepala bagian ada memo kecil yang diletakkan ya. | Sita: Benar juga. Tertulis bahwa 'pukul tiga kembali ke ruangan' lho.",
        slots: [
          { target: "メモ", opts: ["メモ|メモ", "看板|かんばん", "新聞|しんぶん", "雑誌|ざっし"] },
          { target: "置いて", opts: ["置く|おく", "置いて|おいて", "置いた|おいた", "置かない|おかない"] },
          { target: "と 書いて あります", opts: ["と書いてあります|とかいてあります", "と読みます|とよみます", "と伝えます|とつたえます", "と感じます|とかんじます"] }
        ],
        u: "「三時 に 部屋 へ 戻る」 と 書いて あります",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tertulis bahwa 'pukul tiga kembali ke ruangan'"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 この ひらがな の カード は 何 と 読みます か。 ケンジ: これ は 「あいうえお」 と 読みます。 日本語 の 基本 です よ。",
        ro: "アユ: ケンジさん、 この ひらがな の カード は なん と よみます か。 ケンジ: これ は 「あいうえお」 と よみます。 にほんご の きほん です よ。",
        id: "Ayu: Kenji, kartu hiragana ini cara membacanya bagaimana? | Kenji: Ini dibaca 'aiueo'. Ini dasar bahasa Jepang lho.",
        slots: [
          { target: "何 と", opts: ["何と|なんと", "誰と|だれと", "どこへ|どこへ", "いつに|いつに"] },
          { target: "読みます", opts: ["読みます|よみます", "書きます|かきます", "言います|いいます", "伝えます|つたえます"] },
          { target: "と 読みます", opts: ["と読みます|とよみます", "と言います|といいます", "と書きます|とかきます", "と思います|とおもいます"] }
        ],
        u: "何 と 読みます か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "cara membacanya bagaimana?"
      }),
      buildN4Item({
        jp: "ブディ: 名簿 に ある この 漢字 の 名前 は 何 と 読みます か。 さくら: ああ、 その お名前 は 「やまだ」 と 読みます よ。",
        ro: "ブディ: めいぼ に ある この かんじ の なまえ は なん と よみます か。 さくら: ああ、 その おなまえ は 「やまだ」 と よみます よ。",
        id: "Budi: Nama Kanji yang ada di daftar ini dibacanya apa? | Sakura: Oh, nama beliau itu dibacanya 'Yamada' lho.",
        slots: [
          { target: "漢字", opts: ["漢字|かんじ", "意味|いみ", "看板|かんばん", "伝言|でんごん"] },
          { target: "名前", opts: ["名前|なまえ", "声|こえ", "意見|いけん", "返事|へんじ"] },
          { target: "と 読みます", opts: ["と読みます|とよみます", "と書いてあります|とかいてあります", "という意味です|といういみです", "と思います|とおもいます"] }
        ],
        u: "「やまだ」 と 読みます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dibacanya 'yamada'"
      }),
      buildN4Item({
        jp: "ユミ: あの 看板 に 書かれた 漢字 は 少し 難しい です ね。 たけし: あれ は 「ちゅうしゃきんし」 と 読みます。 車 を 止めない で ね。",
        ro: "ユミ: あの かんばん に かかれた かんじ は すこし むずかしい です ね。 たけし: あれ は 「ちゅうしゃきんし」 と よみます。 くるま を とめない で ね。",
        id: "Yumi: Kanji yang ditulis di papan nama itu agak sulit ya. | Takeshi: Itu dibacanya 'chuusha-kinshi'. Jangan memarkir mobil ya.",
        slots: [
          { target: "書かれた", opts: ["書く|かく", "書いた|かいた", "書かれた|かかれた", "書かない|かかない"] },
          { target: "難しい", opts: ["難しい|むずかしい", "難しく|むずかしく", "難しくて|むずかしくて", "難しかった|むずかしかった"] },
          { target: "と 読みます", opts: ["と読みます|とよみます", "と伝えます|とつたえます", "と考えます|とかんがえます", "と感じます|とかんじます"] }
        ],
        u: "「ちゅうしゃきんし」 と 読みます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dibacanya 'chuusha-kinshi'"
      }),
      buildN4Item({
        jp: "リナ: すみません、 田中さん に 資料 を 渡したい です が どこ です か。 ブディ: わかりました。 彼 は もう 帰った と 伝えます。",
        ro: "リナ: すみません、 たなかさん に しりょう を わたしたい です が どこ です か。 ブディ: わかりました。 かれ は もう かえった と つたえます。",
        id: "Rina: Permisi, saya ingin menyerahkan dokumen kepada Pak Tanaka, beliau di mana ya? | Budi: Baik. Saya akan menyampaikan bahwa dia sudah pulang.",
        slots: [
          { target: "渡したい", opts: ["渡す|わたす", "渡したい|わたしたい", "渡して|わたして", "渡した|わたした"] },
          { target: "帰った", opts: ["帰る|かえる", "帰った|かえった", "帰って|かえって", "帰ろう|かえろう"] },
          { target: "と 伝えます", opts: ["と伝えます|とつたえます", "と読みます|とよみます", "と思います|とおもいます", "と感じます|とかんじます"] }
        ],
        u: "彼 は もう 帰った と 伝えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya akan menyampaikan bahwa dia sudah pulang."
      }),
      buildN4Item({
        jp: "さくら: 部長 が 会議室 から 戻ったら どう しましょう か。 シタ: A社 から 急ぎ の 電話 が あった と 伝えます。",
        ro: "さくら: ぶちょう が かいぎしつ から もどったら どう しましょう か。 シタ: エーしゃ から いそぎ の でんわ が あった と つたえます。",
        id: "Sakura: Kalau kepala bagian kembali dari ruang rapat, sebaiknya kita bagaimana? | Sita: Saya akan menyampaikan bahwa ada telepon mendesak dari Perusahaan A.",
        slots: [
          { target: "部長", opts: ["部長|ぶちょう", "漢字|かんじ", "入口|いりぐち", "看板|かんばん"] },
          { target: "戻ったら", opts: ["戻る|もどる", "戻って|もどって", "戻った|もどった", "戻ったら|もどったら"] },
          { target: "と 伝えます", opts: ["と伝えます|とつたえます", "と読みます|とよみます", "と書いてあります|とかいてあります", "という意味です|といういみです"] }
        ],
        u: "急ぎ の 電話 が あった と 伝えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menyampaikan bahwa ada telepon mendesak"
      }),
      buildN4Item({
        jp: "アユ: 来週、 山田さん の 会社 を 訪問 する 予定 です。 ケンジ: そうです か。 山田さん に 私 は 元気 だ と 伝えて ください ね。",
        ro: "アユ: らいしゅう、 やまださん の かいしゃ を ほうもん する よてい です。 ケンジ: そうです か。 やまださん に わたし は げんき だ と つたえて ください ね。",
        id: "Ayu: Minggu depan saya berencana mengunjungi perusahaan Pak Yamada. | Kenji: Begitu ya. Kepada Pak Yamada tolong sampaikan bahwa saya baik-baik saja ya.",
        slots: [
          { target: "元気", opts: ["元気|げんき", "禁止|きんし", "意味|いみ", "漢字|かんじ"] },
          { target: "だ", opts: ["だ|だ", "な|な", "の|の", "を|を"] },
          { target: "と 伝えて ください", opts: ["と伝えてください|とつたえてください", "と書いてください|とかいてください", "と読んでください|とよんでください", "と言ってください|といってください"] }
        ],
        u: "私 は 元気 だ と 伝えて ください",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong sampaikan bahwa saya baik-baik saja"
      }),
      buildN4Item({
        jp: "たけし: これから 別の ビル へ 行く ので、 課長 が 戻ったら 用事 は 済んだ と 伝えて ください。 ユミ: わかりました。 必ず 伝えます。",
        ro: "たけし: これから べつの ビル へ いく ので、 かちょう が もどったら ようじ は すんだ と つたえて ください。 ユミ: わかりました。 かならず つたえます。",
        id: "Takeshi: Karena sekarang saya mau ke gedung lain, kalau kepala seksi kembali tolong sampaikan bahwa urusannya sudah selesai. | Yumi: Baik. Pasti saya sampaikan.",
        slots: [
          { target: "戻ったら", opts: ["戻る|もどる", "戻った|もどった", "戻って|もどって", "戻ったら|もどったら"] },
          { target: "済んだ", opts: ["済む|すむ", "済んだ|すんだ", "済んで|すんで", "済まない|すまない"] },
          { target: "と 伝えて ください", opts: ["と伝えてください|とつたえてください", "と書いてあります|とかいてあります", "と読みます|とよみます", "という意味です|といういみです"] }
        ],
        u: "用事 は 済んだ と 伝えて ください",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "tolong sampaikan bahwa urusannya sudah selesai"
      }),
      buildN4Item({
        jp: "ブディ: もしもし、 渋滞 で 電車 が 止まって しまいました。 シタ: 大変 です ね。 部長 に 少し 遅れる と 伝えて いただけませんか。",
        ro: "ブディ: もしもし、 じゅうたい で でんしゃ が とまって しまいました。 シタ: たいへん です ね。 ぶちょう に すこし おくれる と つたえて いただけませんか。",
        id: "Budi: Halo, karena macet keretanya berhenti. | Sita: Repot sekali ya. Bisakah Anda tolong sampaikan kepada kepala bagian bahwa sedikit terlambat?",
        slots: [
          { target: "止まって", opts: ["止まる|とまる", "止まって|とまって", "止まった|とまった", "止まろう|とまろう"] },
          { target: "遅れる", opts: ["遅れる|おくれる", "遅れて|おくれて", "遅れた|おくれた", "遅れよう|おくれよう"] },
          { target: "と 伝えて いただけませんか", opts: ["と伝えていただけませんか|とつたえていただけませんか", "と読んでいただけませんか|とよんでいただけませんか", "と書いていただけませんか|とかいていただけませんか", "と覚えていただけませんか|とおぼえていただけませんか"] }
        ],
        u: "少し 遅れる と 伝えて いただけませんか。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisakah anda tolong sampaikan kepada kepala bagian bahwa sedikit terlambat?"
      }),
      buildN4Item({
        jp: "ケンジ: この チーム の プロジェクト を 成功 させる に は どう したら いい です か。 リナ: 私 は みんな で 協力 する の が 一番 大事 だ と 考えます。",
        ro: "ケンジ: この チーム の プロジェクト を せいこう させる に は どう したら いい です か。 リナ: わたし は みんな で きょうりょく する の が いちばん だいじ だ と かんがえます。",
        id: "Kenji: Supaya proyek tim ini berhasil, sebaiknya kita bagaimana? | Rina: Saya mempertimbangkan bahwa bekerja sama dengan semuanya adalah yang paling penting.",
        slots: [
          { target: "協力", opts: ["協力|きょうりょく", "禁止|きんし", "駐車|ちゅうしゃ", "意味|いみ"] },
          { target: "だ", opts: ["だ|だ", "な|な", "の|の", "に|に"] },
          { target: "と 考えます", opts: ["と考えます|とかんがえます", "と読みます|とよみます", "と書きます|とかきます", "と伝えました|とつたえました"] }
        ],
        u: "一番 大事 だ と 考えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mempertimbangkan bahwa bekerja sama dengan semuanya adalah yang paling penting."
      }),
      buildN4Item({
        jp: "さくら: 毎日 日本語 で 日記 を 書く 練習 を 続けて どう です か。 ブディ: 最近、 会話 も 少し 上手 に なった と 感じます。",
        ro: "さくら: まいにち にほんご で にっき を かく れんしゅう を つづけて どう です か。 ブディ: さいきん、 かいわ も すこし じょうず に なった と かんじます。",
        id: "Sakura: Bagaimana rasanya setelah terus berlatih menulis buku harian dalam bahasa Jepang setiap hari? | Budi: Belakangan ini, saya merasa bahwa percakapan juga menjadi sedikit lebih mahir.",
        slots: [
          { target: "続けて", opts: ["続ける|つづける", "続けて|つづけて", "続けた|つづけた", "続けよう|つづけよう"] },
          { target: "なった", opts: ["なる|なる", "なって|なって", "なった|なった", "なろう|なろう"] },
          { target: "と 感じます", opts: ["と感じます|とかんじます", "と読みます|とよみます", "と書きます|とかきます", "と伝えます|とつたえます"] }
        ],
        u: "少し 上手 に なった と 感じます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya merasa bahwa percakapan juga menjadi sedikit lebih mahir."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "アユ: 駅 の 入口 に ある 大きな 看板 の 漢字 は 何 と 読みます か。 ケンジ: 「入口専用」 と 書いて あって、 「いりぐちせんよう」 と 読みます。",
        ro: "アユ: えき の いりぐち に ある おおきな かんばん の かんじ は なん と よみます か。 ケンジ: 「いりぐちせんよう」 と かいて あって、 「いりぐちせんよう」 と よみます。",
        id: "Ayu: Kanji di papan pengumuman besar yang ada di pintu masuk stasiun dibacanya apa? | Kenji: Tertulis 'Iriguchi-sen'yoo' dan dibacanya 'iriguchi-sen'yoo'.",
        slots: [
          { target: "看板", opts: ["看板|かんばん", "メモ|メモ", "名前|なまえ", "意味|いみ"] },
          { target: "何 と", opts: ["何と|なんと", "誰と|だれと", "どこと|どこと", "いつと|いつと"] },
          { target: "と 読みます", opts: ["と読みます|とよみます", "と書きます|とかきます", "と思います|とおもいます", "と伝えます|とつたえます"] }
        ],
        u: "何 と 読みます か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "dibacanya apa?"
      }),
      buildN4Item({
        jp: "ブディ: 公園 の 看板 に 「犬 の 散歩 禁止」 と 書いて あります ね。 リナ: それ は ここ に 犬 を 連れて 来て は いけない と いう 意味 です。",
        ro: "ブディ: こうえん の かんばん に 「いぬ の さんぽ きんし」 と かいて あります ね。 リナ: それ は ここ に いぬ を つれて きて は いけない と いう いみ です。",
        id: "Budi: Di papan pengumuman taman tertulis 'dilarang mengajak anjing jalan-jalan' ya. | Rina: Itu bermakna tidak boleh membawa anjing datang ke sini.",
        slots: [
          { target: "と 書いて あります", opts: ["と書いてあります|とかいてあります", "と読みます|とよみます", "と伝えます|とつたえます", "と言います|といいます"] },
          { target: "来て", opts: ["来る|くる", "来て|きて", "来た|きた", "来ない|こない"] },
          { target: "と いう 意味 です", opts: ["という意味です|といういみです", "と考えます|とかんがえます", "と感じます|とかんじます", "と読みます|とよみます"] }
        ],
        u: "来て は いけない と いう 意味 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bermakna tidak boleh membawa anjing datang"
      }),
      buildN4Item({
        jp: "たけし: 受付 の 方、 申し訳 ありません が 三階 の 山田部長 を お願い します。 ユミ: かしこまりました。 名前 を 伺って、 すぐ に 来た と 伝えます。",
        ro: "たけし: うけつけ の かた、 もうしわけ ありません が さんがい の やまだぶちょう を おねがい します。 ユミ: かしこまりました。 なまえ を うかがって、 すぐ に きた と つたえます。",
        id: "Takeshi: Petugas resepsionis, maaf sekali tapi tolong panggilkan Kepala Bagian Yamada di lantai tiga. | Yumi: Baik, dimengerti. Saya tanyakan nama Anda lalu segera menyampaikan bahwa Anda sudah datang.",
        slots: [
          { target: "名前", opts: ["名前|なまえ", "漢字|かんじ", "意味|いみ", "看板|かんばん"] },
          { target: "伺って", opts: ["伺う|うかがう", "伺って|うかがって", "伺った|うかがった", "伺います|うかがいます"] },
          { target: "と 伝えます", opts: ["と伝えます|とつたえます", "と読みます|とよみます", "と書きます|とかきます", "と思います|とおもいます"] }
        ],
        u: "すぐ に 来た と 伝えます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "segera menyampaikan bahwa anda sudah datang."
      }),
      buildN4Item({
        jp: "シタ: お忙しい ところ すみません が、 会議 は 二時 に 変更 に なった と 部長 に 伝えて いただけませんか。 さくら: はい、 承知 しました。 必ず 伝えます。",
        ro: "シタ: おいそがしい ところ すみません が、 かいぎ は にじ に へんこう に なった と ぶちょう に つたえて いただけませんか。 さくら: はい、 しょうち しました。 かならず つたえます。",
        id: "Sita: Maaf mengganggu kesibukannya, bisakah Anda tolong sampaikan kepada kepala bagian bahwa rapatnya diubah menjadi pukul dua? | Sakura: Ya, saya mengerti. Pasti saya sampaikan.",
        slots: [
          { target: "なった", opts: ["なる|なる", "なって|なって", "なった|なった", "なろう|なろう"] },
          { target: "部長", opts: ["部長|ぶちょう", "メモ|メモ", "看板|かんばん", "入口|いりぐち"] },
          { target: "伝えて いただけませんか", opts: ["伝えていただけませんか|つたえていただけませんか", "書いていただけませんか|かいていただけませんか", "読んでいただけませんか|よんでいただけませんか", "考えていただけませんか|かんがえていただけませんか"] }
        ],
        u: "伝えて いただけませんか。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bisakah anda tolong sampaikan"
      }),
      buildN4Item({
        jp: "ケンジ: この 仕事 は 少し 時間 が かかる と 思います が、 大丈夫 です か。 ブディ: ええ、 でも いい 経験 に なる と 考えます し、 やりがい も 感じます。",
        ro: "ケンジ: この しごと は すこし じかん が かかる と おもいます が、 だいじょうぶ です か。 ブディ: ええ、 でも いい けいけん に なる と かんがえます し、 やりがい も かんじます。",
        id: "Kenji: Saya kira pekerjaan ini agak memakan waktu, apakah tidak apa-apa? | Budi: Ya, tetapi saya berpikir bahwa ini menjadi pengalaman bagus dan juga merasakan kepuasan kerja.",
        slots: [
          { target: "と 思います", opts: ["と思います|とおもいます", "と言います|といいます", "と読みます|とよみます", "と書きます|とかきます"] },
          { target: "と 考えます", opts: ["と考えます|とかんがえます", "と伝えます|とつたえます", "と読みます|とよみます", "と書いてあります|とかいてあります"] },
          { target: "感じます", opts: ["感じます|かんじます", "読みます|よみます", "書きます|かきます", "伝えます|つたえます"] }
        ],
        u: "いい 経験 に なる と 考えます",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "saya berpikir bahwa ini menjadi pengalaman bagus"
      })
    ],

    tips: [
      {
        title: "1. Posisi Partikel Kutipan 'と' vs 'Bahwa' (N4-025)",
        content: "• Dalam bahasa Indonesia, kata 'bahwa' diletakkan di DEPAN isi kalimat.\n  Sebaliknya dalam bahasa Jepang, partikel と diletakkan di BELAKANG isi kalimat (atau tepat sesudah tanda kutip 「…」).\n• Struktur: [Kalimat isi / 「…」] + と + KK (思います / 言います / 考えます / 感じます / 書いてあります / 読みます / 伝えます).\n• Contoh: 彼はインドネシア人だ + と + 思います = Berpikir BAHWA [dia orang Indonesia]."
      },
      {
        title: "2. Kutipan Makna, Tulisan, & Cara Baca (意味・書いてある・読む)",
        content: "• A は B という意味です → 'A bermakna/berarti B':\n  テリマカシは日本語で「ありがとう」という意味です。\n• [Kalimat] と書いてあります → 'Tertulis bahwa ~' (membahas isi tulisan yang sudah ada pada papan/kertas):\n  看板に「駐車禁止」と書いてあります。\n• [Kalimat/Huruf] と読みます → 'Dibacanya ~':\n  これは何と読みますか。→ 「あいうえお」と読みます。"
      },
      {
        title: "3. Menyampaikan Pesan dengan 'と伝えます / 伝えてください / 伝えていただけませんか'",
        content: "• [Kalimat(Biasa)/「…」] と伝えます → 'Saya akan menyampaikan bahwa ~':\n  わかりました。彼はもう帰ったと伝えます。\n• ～と伝えてください → 'Tolong sampaikan bahwa ~':\n  私は元気だと伝えてください。\n• ～と伝えていただけませんか → Versi JAUH lebih sopan kepada atasan, resepsionis, atau orang yang dihormati:\n  部長に会議は二時になったと伝えていただけませんか。"
      }
    ]
  },

  day19: {
    hafalan: [
      { k: "という", r: "という", a: "yang bernama ... / yang disebut ... / bahwa ..." },
      { k: "何という", r: "なんという", a: "yang disebut apa / bernama apa" },
      { k: "鈴木さん", r: "すずきさん", a: "Pak/Bu/Sdr. Suzuki" },
      { k: "ヒマワリ", r: "ヒマワリ", a: "bunga matahari" },
      { k: "看護師", r: "かんごし", a: "perawat" },
      { k: "役職", r: "やくしょく", a: "jabatan" },
      { k: "重要", r: "じゅうよう", a: "penting (KS-na)" },
      { k: "ポジション", r: "ポジション", a: "posisi / kedudukan" },
      { k: "到着します", r: "とうちゃくします", a: "tiba / sampai" },
      { k: "報告", r: "ほうこく", a: "laporan" },
      { k: "受けます", r: "うけます", a: "menerima (laporan, perintah, ujian)" },
      { k: "気持ち", r: "きもち", a: "perasaan / suasana hati" },
      { k: "規則", r: "きそく", a: "peraturan / tata tertib" },
      { k: "亡くなります", r: "なくなります", a: "meninggal dunia (ungkapan sopan)" },
      { k: "事故", r: "じこ", a: "kecelakaan" },
      { k: "起こります", r: "おこります", a: "terjadi / timbul" },
      { k: "花", r: "はな", a: "bunga" },
      { k: "国", r: "くに", a: "negara" },
      { k: "家族", r: "かぞく", a: "keluarga" },
      { k: "聞きます", r: "ききます", a: "mendengar / bertanya" }
    ],

    materi: [
      buildN4Item({
        jp: "ユミ: 鈴木さん、 さっき 山田さん という 人 から 電話 が ありました よ。 ブディ: えっ、 鈴木さん は その 人 を 知らない ん です か。",
        ro: "ユミ: すずきさん、 さっき やまださん という ひと から でんわ が ありました よ。 ブディ: えっ、 すずきさん は その ひと を しらない ん です か。",
        id: "Yumi: Pak Suzuki, tadi ada telepon dari orang yang bernama Pak Yamada lho. | Budi: Hah, apakah Pak Suzuki tidak mengenal orang itu?",
        slots: [
          { target: "という", opts: ["という|という", "とは|とは", "といて|といて", "といって|といって"] },
          { target: "電話", opts: ["電話|でんわ", "手紙|てがみ", "報告|ほうこく", "事故|じこ"] },
          { target: "知らない", opts: ["知る|しる", "知って|しって", "知らない|しらない", "知った|しった"] }
        ],
        u: "山田さん という 人 から 電話 が ありました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ada telepon dari orang yang bernama pak yamada"
      }),
      buildN4Item({
        jp: "ケンジ: あの 友人 は 今 どこ で 働いて います か。 ブディ: 彼 は インドネシア の ビーシーエー という 会社 で 働いて います。",
        ro: "ケンジ: あの ゆうじん は いま どこ で はたらいて います か。 ブディ: かれ は インドネシア の ビーシーエー という かいしゃ で はたらいて います。",
        id: "Kenji: Teman itu sekarang bekerja di mana? | Budi: Dia bekerja di sebuah perusahaan yang bernama BCA di Indonesia.",
        slots: [
          { target: "働いて", opts: ["働く|はたらく", "働いて|はたらいて", "働いた|はたらいた", "働かない|はたらかない"] },
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と聞く|ときく"] },
          { target: "会社", opts: ["会社|かいしゃ", "国|くに", "規則|きそく", "事故|じこ"] }
        ],
        u: "ビーシーエー という 会社 で 働いて います。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "perusahaan yang bernama bca"
      }),
      buildN4Item({
        jp: "アユ: ケンジさん、 庭 に 咲いて いる これ は 何という 花 です か。 ケンジ: ああ、 これ は ヒマワリ と いいます よ。",
        ro: "アユ: ケンジさん、 にわ に さいて いる これ は なんという はな です か。 ケンジ: ああ、 これ は ヒマワリ と いいます よ。",
        id: "Ayu: Kenji, bunga yang sedang mekar di taman ini bunga apa namanya? | Kenji: Oh ya, ini bernama bunga matahari lho.",
        slots: [
          { target: "咲いて", opts: ["咲く|さく", "咲いて|さいて", "咲いた|さいた", "咲かない|さかない"] },
          { target: "何という", opts: ["何という|なんという", "何と|なんと", "誰と|だれと", "どうして|どうして"] },
          { target: "花", opts: ["花|はな", "木|き", "山|やま", "海|うみ"] }
        ],
        u: "これ は ヒマワリ と いいます よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ini bernama bunga matahari lho."
      }),
      buildN4Item({
        jp: "さくら: インドネシア で 人気 の ルンダン という 料理 を 食べた こと が あります か。 ブディ: はい、 とても おいしい 料理 です ね。",
        ro: "さくら: インドネシア で にんき の ルンダン という りょうり を たべた こと が あります か。 ブディ: はい、 とても おいしい りょうり です ね。",
        id: "Sakura: Apakah kamu pernah makan masakan yang bernama rendang yang populer di Indonesia? | Budi: Ya, masakan yang sangat enak ya.",
        slots: [
          { target: "人気", opts: ["人気|にんき", "禁止|きんし", "報告|ほうこく", "役職|やくしょく"] },
          { target: "という", opts: ["という|という", "だから|だから", "それで|それで", "なのに|なのに"] },
          { target: "食べた", opts: ["食べる|たべる", "食べて|たべて", "食べた|たべた", "食べよう|たべよう"] }
        ],
        u: "ルンダン という 料理 を 食べた",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "makan masakan yang bernama rendang"
      }),
      buildN4Item({
        jp: "たけし: 来月、 日本 の 日光 という 町 へ 旅行 に 行く つもり です。 リナ: そうです か。 とても きれい な ところ らしい です よ。",
        ro: "たけし: らいげつ、 にほん の にっこう という まち へ りょこう に いく つもり です。 リナ: そうです か。 とても きれい な ところ らしい です よ。",
        id: "Takeshi: Bulan depan saya bermaksud berwisata ke kota yang bernama Nikko di Jepang. | Rina: Begitu ya. Katanya tempat yang sangat indah lho.",
        slots: [
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と聞く|ときく"] },
          { target: "行く", opts: ["行く|いく", "行って|いって", "行った|いった", "行かない|いかない"] },
          { target: "らしい", opts: ["らしい|らしい", "そうだ|そうだ", "はずだ|はずだ", "つもり|つもり"] }
        ],
        u: "日光 という 町 へ 旅行 に 行く",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "berwisata ke kota yang bernama nikko"
      }),
      buildN4Item({
        jp: "ユミ: アユさん の お姉さん は 大きな 病院 で 働いて いる ん です ね。 アユ: ええ、 看護師 という 仕事 は とても 大変 です。",
        ro: "ユミ: アユさん の おねえさん は おおきな びょういん で はたらいて いる ん です ね。 アユ: ええ、 かんごし という しごと は とても たいへん です。",
        id: "Yumi: Kakak perempuan Ayu bekerja di rumah sakit besar ya. | Ayu: Iya, kerja sebagai perawat itu sangat berat.",
        slots: [
          { target: "働いて", opts: ["働く|はたらく", "働いて|はたらいて", "働いた|はたらいた", "働こう|はたらこう"] },
          { target: "看護師", opts: ["看護師|かんごし", "弁護士|べんごし", "先生|せんせい", "社長|しゃちょう"] },
          { target: "という", opts: ["という|という", "とは|とは", "でも|でも", "から|から"] }
        ],
        u: "看護師 という 仕事 は とても 大変 です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kerja sebagai perawat itu sangat berat."
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん は 日本 という 国 について どう 思います か。 ブディ: とても 安全 で、 規則 を よく 守る 国 だ と 思います。",
        ro: "ケンジ: ブディさん は にほん という くに について どう おもいます か。 ブディ: とても あんぜん で、 きそく を よく まもる くに だ と おもいます。",
        id: "Kenji: Menurut Budi, bagaimana pendapat Anda tentang negara yang disebut Jepang? | Budi: Saya pikir negara yang sangat aman dan taat menjaga peraturan.",
        slots: [
          { target: "という", opts: ["という|という", "と言う|という", "と読む|とよむ", "と聞く|ときく"] },
          { target: "国", opts: ["国|くに", "花|はな", "事故|じこ", "報告|ほうこく"] },
          { target: "どう 思います か", opts: ["どう思いますか|どうおもいますか", "何といいますか|なんといいますか", "どう見えますか|どうみえますか", "どこにいますか|どこにいますか"] }
        ],
        u: "日本 という 国 について どう 思います か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bagaimana pendapat anda tentang negara yang disebut jepang?"
      }),
      buildN4Item({
        jp: "たけし: 来月 から 新しい プロジェクト が 始まる そう です ね。 さくら: ええ、 部長 という 役職 は 会社 で とても 重要 な ポジション です。",
        ro: "たけし: らいげつ から あたらしい プロジェクト が はじまる そう です ね。 さくら: ええ、 ぶちょう という やくしょく は かいしゃ で とても じゅうよう な ポジション です。",
        id: "Takeshi: Katanya mulai bulan depan proyek baru akan dimulai ya. | Sakura: Iya, jabatan yang disebut kepala bagian adalah posisi yang sangat penting di perusahaan.",
        slots: [
          { target: "役職", opts: ["役職|やくしょく", "家族|かぞく", "気持ち|きもち", "規則|きそく"] },
          { target: "重要 な", opts: ["重要な|じゅうような", "重要だ|じゅうようだ", "重要に|じゅうように", "重要の|じゅうようの"] },
          { target: "ポジション", opts: ["ポジション|ポジション", "ヒマワリ|ヒマワリ", "メモ|メモ", "バイク|バイク"] }
        ],
        u: "部長 という 役職 は 会社 で とても 重要 な ポジション です。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jabatan yang disebut kepala bagian adalah posisi yang sangat penting di perusahaan."
      }),
      buildN4Item({
        jp: "リナ: 敬語 という 言葉 の 使い方 は 覚えにくい です ね。 ケンジ: ええ、 でも 毎日 少しずつ 使えば 自然 に 慣れます よ。",
        ro: "リナ: けいご という ことば の つかいかた は おぼえにくい です ね。 ケンジ: ええ、 でも まいにち すこしずつ つかえば しぜん に なれます よ。",
        id: "Rina: Cara pemakaian kosakata yang disebut bahasa sopan itu sulit diingat ya. | Kenji: Iya, tapi kalau dipakai sedikit demi sedikit setiap hari pasti terbiasa secara alami lho.",
        slots: [
          { target: "という", opts: ["という|という", "というの|というの", "といった|といった", "というな|というな"] },
          { target: "覚えにくい", opts: ["覚えやすい|おぼえやすい", "覚えにくい|おぼえにくい", "覚えすぎる|おぼえすぎる", "覚えてみる|おぼえてみる"] },
          { target: "使えば", opts: ["使う|つかう", "使って|つかって", "使えば|つかえば", "使った|つかった"] }
        ],
        u: "敬語 という 言葉 の 使い方 は 覚えにくい",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "cara pemakaian kosakata yang disebut bahasa sopan itu sulit diingat"
      }),
      buildN4Item({
        jp: "ブディ: 一人暮らし という 経験 は 若い とき に 大切 です か。 シタ: ええ、 自分 の 力 で 生活 する いい 経験 に なる と 思います。",
        ro: "ブディ: ひとりぐらし という けいけん は わかい とき に たいせつ です か。 シタ: ええ、 じぶん の ちから で せいかつ する いい けいけん に なる と おもいます。",
        id: "Budi: Apakah pengalaman yang disebut hidup sendiri itu penting saat masih muda? | Sita: Ya, saya pikir akan menjadi pengalaman baik untuk hidup dengan kekuatan sendiri.",
        slots: [
          { target: "という", opts: ["という|という", "とは|とは", "といて|といて", "とみて|とみて"] },
          { target: "経験", opts: ["経験|けいけん", "事故|じこ", "報告|ほうこく", "役職|やくしょく"] },
          { target: "生活 する", opts: ["生活する|せいかつする", "生活した|せいかつした", "生活して|せいかつして", "生活しよう|せいかつしよう"] }
        ],
        u: "一人暮らし という 経験 は 若い とき に 大切",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pengalaman yang disebut hidup sendiri itu penting saat masih muda"
      }),
      buildN4Item({
        jp: "ユミ: ねえ、 ケンさん が 来年 結婚 する という 噂 を 聞きました か。 アユ: ええっ、 本当 です か。 全然 知りませんでした。",
        ro: "ユミ: ねえ、 ケンさん が らいねん けっこん する という うわさ を ききました か。 アユ: ええっ、 ほんとう です か。 ぜんぜん しりませんでした。",
        id: "Yumi: Eh, apakah kamu sudah mendengar kabar angin bahwa Ken akan menikah tahun depan? | Ayu: Hah, benarkah? Saya sama sekali tidak tahu.",
        slots: [
          { target: "結婚 する", opts: ["結婚する|けっこんする", "結婚して|けっこんして", "結婚した|けっこんした", "結婚しよう|けっこんしよう"] },
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と伝える|とつたえる"] },
          { target: "聞きました", opts: ["聞きました|ききました", "見ました|みました", "書きました|かきました", "読みました|よみました"] }
        ],
        u: "結婚 する という 噂 を 聞きました か。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mendengar kabar angin bahwa ken akan menikah tahun depan?"
      }),
      buildN4Item({
        jp: "さくら: アグスさん は 無事 に 日本 へ 着きました か。 たけし: はい、 今朝 アグスさん が 日本 に 到着 した という 報告 を 受けました。",
        ro: "さくら: アグスさん は ぶじ に にほん へ つきました か。 たけし: はい、 けさ アグスさん が にほん に とうちゃく した という ほうこく を うけました。",
        id: "Sakura: Apakah Agus sudah sampai di Jepang dengan selamat? | Takeshi: Ya, pagi ini saya menerima laporan bahwa Agus sudah tiba di Jepang.",
        slots: [
          { target: "到着 した", opts: ["到着する|とうちゃくする", "到着して|とうちゃくして", "到着した|とうちゃくした", "到着しよう|とうちゃくしよう"] },
          { target: "報告", opts: ["報告|ほうこく", "規則|きそく", "事故|じこ", "役職|やくしょく"] },
          { target: "受けました", opts: ["受けました|うけました", "書きました|かきました", "捨てました|すてました", "返しました|かえしました"] }
        ],
        u: "日本 に 到着 した という 報告 を 受けました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menerima laporan bahwa agus sudah tiba di jepang."
      }),
      buildN4Item({
        jp: "ブディ: 新しい イベント を 開きたい です が、 順調 です か。 ケンジ: 実は、 まだ 十分 な お金 が ない という 問題 が あります。",
        ro: "ブディ: あたらしい イベント を ひらきたい です が、 じゅんちょう です か。 ケンジ: じつは、 まだ じゅうぶん な おかね が ない という もんだい が あります。",
        id: "Budi: Kita ingin mengadakan acara baru, apakah berjalan lancar? | Kenji: Sebenarnya, masih ada masalah bahwa tidak ada cukup uang.",
        slots: [
          { target: "ない", opts: ["ある|ある", "ない|ない", "あった|あった", "あろう|あろう"] },
          { target: "という", opts: ["という|という", "というな|というな", "というに|というに", "というで|というで"] },
          { target: "問題", opts: ["問題|もんだい", "花|はな", "気持ち|きもち", "報告|ほうこく"] }
        ],
        u: "お金 が ない という 問題 が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ada masalah bahwa tidak ada cukup uang."
      }),
      buildN4Item({
        jp: "リナ: どんな に 仕事 が 忙しくて も 頑張れる の は どうして です か。 ブディ: 大切 な 家族 を 守りたい という 気持ち が 強い から です。",
        ro: "リナ: どんな に しごと が いそがしくて も がんばれる の は どうして です か。 ブディ: たいせつ な かぞく を まもりたい という きもち が つよい から です。",
        id: "Rina: Kenapa kamu bisa tetap bersemangat betapapun sibuknya pekerjaan? | Budi: Karena perasaan ingin menjaga keluarga yang berharga itu kuat.",
        slots: [
          { target: "家族", opts: ["家族|かぞく", "国|くに", "規則|きそく", "事故|じこ"] },
          { target: "守りたい", opts: ["守る|まもる", "守って|まもって", "守りたい|まもりたい", "守った|まもった"] },
          { target: "気持ち", opts: ["気持ち|きもち", "役職|やくしょく", "報告|ほうこく", "花|はな"] }
        ],
        u: "家族 を 守りたい という 気持ち",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "perasaan ingin menjaga keluarga"
      }),
      buildN4Item({
        jp: "シタ: シンガポール の 街 は 本当 に ごみ が 落ちて いなくて きれい です ね。 ケンジ: ええ、 道 で ごみ を 捨てて は いけない という 規則 が あります。",
        ro: "シタ: シンガポール の まち は ほんとう に ごみ が おちて いなくて きれい です ね。 ケンジ: ええ、 みち で ごみ を すてて は いけない という きそく が あります。",
        id: "Sita: Kota Singapura benar-benar bersih tanpa sampah yang terjatuh ya. | Kenji: Ya, ada peraturan bahwa tidak boleh membuang sampah di jalan.",
        slots: [
          { target: "捨てて", opts: ["捨てる|すてる", "捨てて|すてて", "捨てた|すてた", "捨てない|すてない"] },
          { target: "という", opts: ["という|という", "というな|というな", "とは|とは", "とに|とに"] },
          { target: "規則", opts: ["規則|きそく", "気持ち|きもち", "役職|やくしょく", "花|はな"] }
        ],
        u: "捨てて は いけない という 規則 が あります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ada peraturan bahwa tidak boleh membuang sampah di jalan."
      }),
      buildN4Item({
        jp: "アユ: 今朝 の ニュース を 見ました か。 ユミ: はい、 昨日 の 夜、 百人 が 亡くなる という 大きな 事故 が 起こりました ね。",
        ro: "アユ: けさ の ニュース を みました か。 ユミ: はい、 きのう の よる、 ひゃくにん が なくなる という おおきな じこ が おこりました ね。",
        id: "Ayu: Apakah kamu sudah melihat berita pagi ini? | Yumi: Ya, tadi malam terjadi kecelakaan besar yang menewaskan seratus orang ya.",
        slots: [
          { target: "亡くなる", opts: ["亡くなる|なくなる", "亡くなって|なくなって", "亡くなった|なくなった", "亡くならない|なくならない"] },
          { target: "事故", opts: ["事故|じこ", "報告|ほうこく", "規則|きそく", "役職|やくしょく"] },
          { target: "起こりました", opts: ["起こりました|おこりました", "受けました|うけました", "聞きました|ききました", "着きました|つきました"] }
        ],
        u: "百人 が 亡くなる という 大きな 事故 が 起こりました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "terjadi kecelakaan besar yang menewaskan seratus orang"
      }),
      buildN4Item({
        jp: "たけし: 学校の 掲示板 に 何 か 貼って ありました か。 ブディ: はい、 来週 の テスト が 延期 に なる という お知らせ を 見ました。",
        ro: "たけし: がっこうの けいじばん に なに か はって ありました か。 ブディ: はい、 らいしゅう の テスト が えんき に なる という おしらせ を みました。",
        id: "Takeshi: Apakah ada sesuatu yang tertempel di papan pengumuman sekolah? | Budi: Ya, saya melihat pengumuman bahwa ujian minggu depan ditunda.",
        slots: [
          { target: "貼って", opts: ["貼る|はる", "貼って|はって", "貼った|はった", "貼らない|はらない"] },
          { target: "なる", opts: ["なる|なる", "なって|なって", "なった|なった", "ならない|ならない"] },
          { target: "という", opts: ["という|という", "とは|とは", "といて|といて", "とだけ|とだけ"] }
        ],
        u: "テスト が 延期 に なる という お知らせ",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "pengumuman bahwa ujian minggu depan ditunda"
      }),
      buildN4Item({
        jp: "さくら: 週末 に リナさん は 何 を する ん です か。 リナ: 友達 と 一緒 に 映画 を 見る という 約束 を しました。",
        ro: "さくら: しゅうまつ に リナさん は なに を する ん です か。 リナ: ともだち と いっしょ に えいが を みる という やくそく を しました。",
        id: "Sakura: Akhir pekan ini Rina mau melakukan apa? | Rina: Saya sudah membuat janji bahwa akan menonton film bersama teman.",
        slots: [
          { target: "見る", opts: ["見る|みる", "見て|みて", "見た|みた", "見よう|みよう"] },
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と聞く|ときく"] },
          { target: "約束", opts: ["約束|やくそく", "事故|じこ", "規則|きそく", "花|はな"] }
        ],
        u: "映画 を 見る という 約束 を しました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "membuat janji bahwa akan menonton film"
      }),
      buildN4Item({
        jp: "ケンジ: アユさん の 将来 の 目標 は 何 です か。 アユ: いつか 自分 の 花屋 を 開く という 夢 を ぜひ 叶えたい です。",
        ro: "ケンジ: アユさん の しょうらい の もくひょう は なん です か。 アユ: いつか じぶん の はなや を ひらく という ゆめ を ぜひ かなえたい です。",
        id: "Kenji: Apa target masa depan Ayu? | Ayu: Suatu hari nanti saya ingin sekali mewujudkan mimpi bahwa membuka toko bunga sendiri.",
        slots: [
          { target: "開く", opts: ["開く|ひらく", "開いて|ひらいて", "開いた|ひらいた", "開かない|ひらかない"] },
          { target: "という", opts: ["という|という", "というな|というな", "というの|というの", "とは|とは"] },
          { target: "叶えたい", opts: ["叶える|かなえる", "叶えて|かなえて", "叶えたい|かなえたい", "叶えた|かなえた"] }
        ],
        u: "自分 の 花屋 を 開く という 夢",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mimpi bahwa membuka toko bunga sendiri"
      }),
      buildN4Item({
        jp: "シタ: 部長 から 若い ころ 海外 で とても 苦労 した という 話 を 聞きました か。 ブディ: はい、 今度 もっと 詳しく 聞いて みたい です。",
        ro: "シタ: ぶちょう から わかい ころ かいがい で とても くろう した という はなし を ききました か。 ブディ: はい、 こんど もっと くわしく きいて みたい です。",
        id: "Sita: Apakah kamu sudah mendengar cerita dari kepala bagian bahwa saat muda beliau sangat bersusah payah di luar negeri? | Budi: Ya, lain kali saya ingin mencoba mendengarkannya lebih rinci.",
        slots: [
          { target: "苦労 した", opts: ["苦労する|くろうする", "苦労して|くろうして", "苦労した|くろうした", "苦労しよう|くろうしよう"] },
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と伝える|とつたえる"] },
          { target: "聞いて みたい", opts: ["聞いてみる|きいてみる", "聞いてみたい|きいてみたい", "聞いてみた|きいてみた", "聞いてみます|きいてみます"] }
        ],
        u: "とても 苦労 した という 話 を 聞きました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mendengar cerita dari kepala bagian bahwa saat muda beliau sangat bersusah payah"
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: 受付 の スタッフ、 先ほど 佐藤さん という お客さん が 来られました よ。 ユミ: わかりました。 佐藤さん と 確認 して すぐ 対応 します。",
        ro: "ブディ: うけつけ の スタッフ、 さきほど さとうさん という おきゃくさん が こられました よ。 ユミ: わかりました。 さとうさん と かくにん して すぐ たいおう します。",
        id: "Budi: Staf resepsionis, barusan datang tamu yang bernama Pak Sato lho. | Yumi: Baik. Saya cek dengan Pak Sato lalu segera menangani.",
        slots: [
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と感じる|とかんじる"] },
          { target: "確認 して", opts: ["確認する|かくにんする", "確認して|かくにんして", "確認した|かくにんした", "確認しよう|かくにんしよう"] },
          { target: "対応 します", opts: ["対応します|たいおうします", "到着します|とうちゃくします", "参加します|さんかします", "約束します|やくそくします"] }
        ],
        u: "佐藤さん という お客さん が 来られました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "datang tamu yang bernama pak sato"
      }),
      buildN4Item({
        jp: "アユ: 公園 の 隅 に 咲いて いる 黄色い 花 は 何という 名前 です か。 ケンジ: それ は 日本語 で ヒマワリ と いいます。",
        ro: "アユ: こうえん の すみ に さいて いる きいろい はな は なんという なまえ です か。 ケンジ: それ は にほんご で ヒマワリ と いいます。",
        id: "Ayu: Bunga kuning yang mekar di pojok taman itu apa namanya? | Kenji: Itu dalam bahasa Jepang disebut bunga matahari.",
        slots: [
          { target: "黄色い", opts: ["黄色い|きいろい", "赤い|あかい", "白い|しろい", "青い|あおい"] },
          { target: "何という", opts: ["何という|なんという", "何と|なんと", "誰という|だれという", "どこという|どこという"] },
          { target: "いいます", opts: ["いいます|いいます", "よみます|よみます", "かきます|かきます", "ききます|ききます"] }
        ],
        u: "ヒマワリ と いいます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "disebut bunga matahari."
      }),
      buildN4Item({
        jp: "さくら: 看護師 という 仕事 に 就く ため に 毎日 勉強 して います。 たけし: 人 を 助ける 重要 な 役割 です ね。 応援 します。",
        ro: "さくら: かんごし という しごと に つく ため に まいにち べんきょう して います。 たけし: ひと を たすける じゅうよう な やくわり です ね。 おうえん します。",
        id: "Sakura: Saya belajar setiap hari untuk bekerja di profesi sebagai perawat. | Takeshi: Peran penting yang menolong orang ya. Saya dukung.",
        slots: [
          { target: "看護師", opts: ["看護師|かんごし", "部長|ぶちょう", "家族|かぞく", "規則|きそく"] },
          { target: "という", opts: ["という|という", "とは|とは", "とだけ|とだけ", "とに|とに"] },
          { target: "重要 な", opts: ["重要な|じゅうような", "重要だ|じゅうようだ", "重要に|じゅうように", "重要で|じゅうようで"] }
        ],
        u: "看護師 という 仕事",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "profesi sebagai perawat"
      }),
      buildN4Item({
        jp: "リナ: 図書室 で 大声 で 話して は いけない という 規則 を 聞いた こと が あります か。 ブディ: はい、 入る 前 に 注意書き を 読みました。",
        ro: "リナ: としょしつ で おおごえ で はなして は いけない という きそく を きいた こと が あります か。 ブディ: はい、 はいる まえ に ちゅういがき を よみました。",
        id: "Rina: Apakah kamu pernah mendengar peraturan bahwa tidak boleh berbicara dengan suara keras di ruang perpustakaan? | Budi: Ya, saya sudah membaca peringatan sebelum masuk.",
        slots: [
          { target: "話して", opts: ["話す|はなす", "話して|はなして", "話した|はなした", "話さない|はなさない"] },
          { target: "という", opts: ["という|という", "と読む|とよむ", "と書く|とかく", "と伝える|とつたえる"] },
          { target: "規則", opts: ["規則|きそく", "報告|ほうこく", "役職|やくしょく", "花|はな"] }
        ],
        u: "話して は いけない という 規則",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "peraturan bahwa tidak boleh berbicara dengan suara keras"
      }),
      buildN4Item({
        jp: "ケンジ: さっき の 会議 で 新幹線 が 雪 で 止まった という 報告 を 受けました。 シタ: そうです か。 大きな 事故 が 起きない と いい です ね。",
        ro: "ケンジ: さっき の かいぎ で しんかんせん が ゆき で とまった という ほうこく を うけました。 シタ: そうです か。 おおきな じこ が おきない と いい です ね。",
        id: "Kenji: Di rapat tadi saya menerima laporan bahwa Shinkansen berhenti karena salju. | Sita: Begitu ya. Semoga tidak terjadi kecelakaan besar ya.",
        slots: [
          { target: "止まった", opts: ["止まる|とまる", "止まって|とまって", "止まった|とまった", "止まろう|とまろう"] },
          { target: "報告", opts: ["報告|ほうこく", "気持ち|きもち", "国|くに", "ポジション|ポジション"] },
          { target: "受けました", opts: ["受けました|うけました", "聞きました|ききました", "起こりました|おこりました", "亡くなりました|なくなりました"] }
        ],
        u: "止まった という 報告 を 受けました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "menerima laporan bahwa shinkansen berhenti"
      })
    ],

    tips: [
      {
        title: "1. Menyebutkan Nama KB1 yang Belum Dikenal (KB1 という KB2)",
        content: "Dipakai saat pembicara atau lawan bicara BELUM mengenal nama KB1 sebelumnya:\n\n• Bandingkan:\n  山田さんから電話がありました (kedua pihak sudah kenal Pak Yamada).\n  山田さんという人から電話がありました (orang yang bernama Pak Yamada — belum dikenal).\n• 彼はインドネシアのBCAという会社で働いています (menjelaskan perusahaan BCA kpd orang yg belum tahu).\n• Tanya & jawab nama: これは何という花ですか。→ ヒマワリといいます。"
      },
      {
        title: "2. Menggeneralisasikan KB1 dengan Kategori KB2",
        content: "Dipakai untuk mengelompokkan KB1 ke dalam kategori KB2 agar bisa memberi penilaian, pendapat, atau keterangan tentangnya:\n\n• 看護師という仕事は大変です (Kerja [sebagai] perawat itu berat).\n• 日本という国についてどう思いますか (Bagaimana pendapat Anda tentang negara [yang disebut] Jepang?).\n• 部長という役職は重要なポジションです (Jabatan kepala bagian adalah posisi yang penting)."
      },
      {
        title: "3. Menjelaskan Isi Informasi/Aturan: Kalimat(Bentuk Biasa) という KB2",
        content: "Bentuk Biasa di depan という menjelaskan isi dari KB2 (berita, laporan, masalah, perasaan, peraturan, kecelakaan):\n\n• ケンさんが結婚するという噂を聞きました (kabar angin bahwa Ken akan menikah).\n• 日本に到着したという報告を受けました (laporan bahwa sudah tiba di Jepang).\n• お金がないという問題 / 家族を守りたいという気持ち.\n• 道でごみを捨ててはいけないという規則 / 百人が亡くなるという事故。"
      }
    ]
  },

  day20: {
    hafalan: [
      { k: "アスペクト", r: "アスペクト", a: "aspek (tahapan waktu perbuatan/keadaan)" },
      { k: "冷やします", r: "ひやします", a: "mendinginkan" },
      { k: "ジュース", r: "ジュース", a: "jus" },
      { k: "ところです", r: "ところです", a: "baru akan / tepat saat ... (aspek)" },
      { k: "始めます", r: "はじめます", a: "mulai melakukan ... (KK Masu + 始めます)" },
      { k: "食べ終わります", r: "たべおわります", a: "selesai makan (KK Masu + 終わります)" },
      { k: "だします", r: "だします", a: "mulai secara mendadak (KK Masu + だします)" },
      { k: "冷やしています", r: "ひやしています", a: "sedang mendinginkan (aspek kelangsungan)" },
      { k: "冷やしてあります", r: "ひやしてあります", a: "sudah siap didinginkan (aspek akibat)" },
      { k: "夕食", r: "ゆうしょく", a: "makan malam" },
      { k: "赤ちゃん", r: "あかちゃん", a: "bayi" },
      { k: "中国語", r: "ちゅうごくご", a: "bahasa Tiongkok / Mandarin" },
      { k: "皿", r: "さら", a: "piring" },
      { k: "部屋", r: "へや", a: "kamar / ruangan" },
      { k: "掃除します", r: "そうじします", a: "membersihkan" },
      { k: "本", r: "ほん", a: "buku" },
      { k: "冷蔵庫", r: "れいぞうこ", a: "kulkas / lemari es" },
      { k: "急に", r: "きゅうに", a: "tiba-tiba / mendadak" },
      { k: "今日から", r: "きょうから", a: "mulai hari ini" },
      { k: "泣きだします", r: "なきだします", a: "tiba-tiba mulai menangis" }
    ],

    materi: [
      buildN4Item({
        jp: "ブディ: ケンジさん、 今日 日本語 の 文法 で アスペクト という 言葉 を 習いました。 ケンジ: ちょうど これから 冷蔵庫 で ジュース を 冷やす ところです よ。",
        ro: "ブディ: ケンジさん、 きょう にほんご の ぶんぽう で アスペクト という ことば を ならいました。 ケンジ: ちょうど これから れいぞうこ で ジュース を ひやす ところです よ。",
        id: "Budi: Kenji, hari ini dalam tata bahasa Jepang saya belajar kata yang disebut aspek. | Kenji: Kebetulan sekarang saya baru mau mendinginkan jus di kulkas lho.",
        slots: [
          { target: "アスペクト", opts: ["アスペクト|アスペクト", "ポジション|ポジション", "メリット|メリット", "メモ|メモ"] },
          { target: "冷やす", opts: ["冷やす|ひやす", "冷やし|ひやし", "冷やした|ひやした", "冷やして|ひやして"] },
          { target: "ところです", opts: ["ところです|ところです", "始めます|はじめます", "終わります|おわります", "だします|だします"] }
        ],
        u: "ジュース を 冷やす ところです",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "baru mau mendinginkan jus"
      }),
      buildN4Item({
        jp: "アユ: お客さん が もうすぐ 家 に 着きます ね。 ユミ: はい、 今 すぐ 新しい ジュース を 冷やし始めます。",
        ro: "アユ: おきゃくさん が もうすぐ いえ に つきます ね。 ユミ: はい、 いま すぐ あたらしい ジュース を ひやしはじめます。",
        id: "Ayu: Tamunya sebentar lagi tiba di rumah ya. | Yumi: Ya, sekarang juga saya mulai mendinginkan jus baru.",
        slots: [
          { target: "着きます", opts: ["着きます|つきます", "出ます|でます", "帰ります|かえります", "止まります|とまります"] },
          { target: "新しい", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "冷やし始めます", opts: ["冷やし始めます|ひやしはじめます", "冷やし終わります|ひやしおわります", "冷やしています|ひやしています", "冷やすところです|ひやすところです"] }
        ],
        u: "ジュース を 冷やし始めます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai mendinginkan jus"
      }),
      buildN4Item({
        jp: "たけし: まだ 飲み物 の 準備 は できて いません か。 さくら: 今 ちょうど 冷蔵庫 で ジュース を 冷やしています から、 少し 待って ね。",
        ro: "たけし: まだ のみもの の じゅんび は できて いません か。 さくら: いま ちょうど れいぞうこ で ジュース を ひやしています から、 すこし まって ね。",
        id: "Takeshi: Apakah persiapan minumannya belum selesai? | Sakura: Karena sekarang saya kebetulan sedang mendinginkan jus di kulkas, tunggu sebentar ya.",
        slots: [
          { target: "準備", opts: ["準備|じゅんび", "掃除|そうじ", "報告|ほうこく", "規則|きそく"] },
          { target: "冷蔵庫", opts: ["冷蔵庫|れいぞうこ", "玄関|げんかん", "図書館|としょかん", "会議室|かいぎしつ"] },
          { target: "冷やしています", opts: ["冷やしています|ひやしています", "冷やすところです|ひやすところです", "冷やし始めます|ひやしはじめます", "冷やし終わります|ひやしおわります"] }
        ],
        u: "ジュース を 冷やしています",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sedang mendinginkan jus"
      }),
      buildN4Item({
        jp: "リナ: あと 少し で パーティー が 始まります よ。 ブディ: あと 五分 くらい で ジュース を 冷やし終わります から 大丈夫 です。",
        ro: "リナ: あと すこし で パーティー が はじまります よ。 ブディ: あと ごふん くらい で ジュース を ひやしおわります から だいじょうぶ です。",
        id: "Rina: Sebentar lagi pestanya dimulai lho. | Budi: Tidak apa-apa karena sekitar lima menit lagi saya selesai mendinginkan jus.",
        slots: [
          { target: "始まります", opts: ["始まります|はじまります", "終わります|おわります", "出ます|でます", "冷えます|ひえます"] },
          { target: "五分", opts: ["五分|ごふん", "十分|じゅっぷん", "一時|いちじ", "三日|みっか"] },
          { target: "冷やし終わります", opts: ["冷やし終わります|ひやしおわります", "冷やし始めます|ひやしはじめます", "冷やしています|ひやしています", "冷やしてあります|ひやしてあります"] }
        ],
        u: "ジュース を 冷やし終わります",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "selesai mendinginkan jus"
      }),
      buildN4Item({
        jp: "シタ: いつ 飲み物 を 冷やします か。 ケンジ: もう 大丈夫 です よ。 朝 から 冷蔵庫 に ジュース が 冷やしてあります。",
        ro: "シタ: いつ のみもの を ひやします か。 ケンジ: もう だいじょうぶ です よ。 あさ から れいぞうこ に ジュース が ひやしてあります。",
        id: "Sita: Kapan kita mendinginkan minuman? | Kenji: Sudah aman lho. Sejak pagi jus sudah siap didinginkan di kulkas.",
        slots: [
          { target: "冷やします", opts: ["冷やします|ひやします", "洗います|あらいます", "読みます|よみます", "泣きます|なきます"] },
          { target: "冷蔵庫", opts: ["冷蔵庫|れいぞうこ", "部屋|へや", "皿|さら", "本|ほん"] },
          { target: "冷やしてあります", opts: ["冷やしてあります|ひやしてあります", "冷やすところです|ひやすところです", "冷やし始めます|ひやしはじめます", "冷やしだします|ひやしだします"] }
        ],
        u: "ジュース が 冷やしてあります。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "jus sudah siap didinginkan"
      }),
      buildN4Item({
        jp: "ユミ: ブディさん、 新しい 会社 の 仕事 は いつ から です か。 ブディ: 今日から 新しい 部署 で 働き始めます。",
        ro: "ユミ: ブディさん、 あたらしい かいしゃ の しごと は いつ から です か。 ブディ: きょうから あたらしい ぶしょ で はたらきはじめます。",
        id: "Yumi: Budi, pekerjaan di perusahaan baru mulai kapan? | Budi: Mulai hari ini saya mulai bekerja di divisi baru.",
        slots: [
          { target: "新しい", opts: ["新しい|あたらしい", "古い|ふるい", "忙しい|いそがしい", "優しい|やさしい"] },
          { target: "今日から", opts: ["今日から|きょうから", "昨日から|きのうから", "来年から|らいねんから", "前まで|まえまで"] },
          { target: "働き始めます", opts: ["働き始めます|はたらきはじめます", "働き終わります|はたらきおわります", "働きます|はたらきます", "働きだします|はたらきだします"] }
        ],
        u: "今日から 新しい 部署 で 働き始めます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai hari ini saya mulai bekerja di divisi baru."
      }),
      buildN4Item({
        jp: "アユ: おいしそうな 料理 が 全部 テーブル に 並びました ね。 ケンジ: はい、 お腹 も すいた ので 今から 食べ始めます。",
        ro: "アユ: おいしそうな りょうり が ぜんぶ テーブル に ならびました ね。 ケンジ: はい、 おなか も すいた ので いまから たべはじめます。",
        id: "Ayu: Masakan yang terlihat enak sudah tertata semua di meja ya. | Kenji: Ya, karena perut juga sudah lapar, sekarang saya mulai makan.",
        slots: [
          { target: "おいしそうな", opts: ["おいしそうな|おいしそうな", "おいしそうだ|おいしそうだ", "おいしそうに|おいしそうに", "おいしいだ|おいしいだ"] },
          { target: "すいた", opts: ["すく|すく", "すいた|すいた", "すいて|すいて", "すかない|すかない"] },
          { target: "食べ始めます", opts: ["食べ始めます|たべはじめます", "食べ終わります|たべおわります", "食べています|たべています", "食べだします|たべだします"] }
        ],
        u: "今から 食べ始めます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang saya mulai makan."
      }),
      buildN4Item({
        jp: "たけし: 昨日 の 夜 は 何時 ごろ 食事 を しました か。 さくら: 七時 に 家族 と 一緒 に 夕食 を 食べ始めました。",
        ro: "たけし: きのう の よる は なんじ ごろ しょくじ を しました か。 さくら: しちじ に かぞく と いっしょ に ゆうしょく を たべはじめました。",
        id: "Takeshi: Tadi malam makan sekitar jam berapa? | Sakura: Pada jam tujuh saya mulai makan malam bersama keluarga.",
        slots: [
          { target: "食事", opts: ["食事|しょくじ", "掃除|そうじ", "約束|やくそく", "質問|しつもん"] },
          { target: "夕食", opts: ["夕食|ゆうしょく", "朝食|ちょうしょく", "昼食|ちゅうしょく", "間食|かんしょく"] },
          { target: "食べ始めました", opts: ["食べ始めました|たべはじめました", "食べ終わりました|たべおわりました", "食べだしました|たべだしました", "食べすぎました|たべすぎました"] }
        ],
        u: "夕食 を 食べ始めました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai makan malam"
      }),
      buildN4Item({
        jp: "リナ: あれ、 隣の 部屋 から 小さい 声 が 聞こえます ね。 シタ: ほんとう だ。 さっき から 赤ちゃん が 泣き始めました。",
        ro: "リナ: あれ、 となりの へや から ちいさい こえ が きこえます ね。 シタ: ほんとう だ。 さっき から あかちゃん が なきはじめました。",
        id: "Rina: Loh, dari kamar sebelah terdengar suara kecil ya. | Sita: Benar juga. Sejak tadi bayi mulai menangis.",
        slots: [
          { target: "部屋", opts: ["部屋|へや", "本|ほん", "皿|さら", "冷蔵庫|れいぞうこ"] },
          { target: "赤ちゃん", opts: ["赤ちゃん|あかちゃん", "お客さん|おきゃくさん", "お姉さん|おねえさん", "社長|しゃちょう"] },
          { target: "泣き始めました", opts: ["泣き始めました|なきはじめました", "泣き終わりました|なきおわりました", "泣きました|なきました", "泣きすぎました|なきすぎました"] }
        ],
        u: "赤ちゃん が 泣き始めました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bayi mulai menangis."
      }),
      buildN4Item({
        jp: "ブディ: ケンジさん、 最近 新しく チャレンジ して いる こと は あります か。 ケンジ: ええ、 先月 から 中国語 の 勉強 を し始めました。",
        ro: "ブディ: ケンジさん、 さいきん あたらしく チャレンジ して いる こと は あります か。 ケンジ: ええ、 せんげつ から ちゅうごくご の べんきょう を しはじめました。",
        id: "Budi: Kenji, apakah ada hal yang baru kamu tantang belakangan ini? | Kenji: Ya, sejak bulan lalu saya mulai belajar bahasa Tiongkok.",
        slots: [
          { target: "新しく", opts: ["新しい|あたらしい", "新しく|あたらしく", "新しくて|あたらしくて", "新しかった|あたらしかった"] },
          { target: "中国語", opts: ["中国語|ちゅうごくご", "日本語|にほんご", "英語|えいご", "韓国語|かんこくご"] },
          { target: "し始めました", opts: ["し始めました|しはじめました", "し終わりました|しおわりました", "しています|しています", "してあります|してあります"] }
        ],
        u: "中国語 の 勉強 を し始めました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mulai belajar bahasa tiongkok."
      }),
      buildN4Item({
        jp: "ユミ: もう テーブル の 上 を 片付けて も いい です か。 アユ: はい、 みんな もう 夕食 を 食べ終わりました よ。",
        ro: "ユミ: もう テーブル の うえ を かたづけて も いい です か。 アユ: はい、 みんな もう ゆうしょく を たべおわりました よ。",
        id: "Yumi: Bolehkah saya membereskan atas meja sekarang? | Ayu: Ya, semuanya sudah selesai makan malam lho.",
        slots: [
          { target: "片付けて", opts: ["片付ける|かたづける", "片付けて|かたづけて", "片付けた|かたづけた", "片付けない|かたづけない"] },
          { target: "夕食", opts: ["夕食|ゆうしょく", "ジュース|ジュース", "部屋|へや", "皿|さら"] },
          { target: "食べ終わりました", opts: ["食べ終わりました|たべおわりました", "食べ始めました|たべはじめました", "食べています|たべています", "食べだしました|たべだしました"] }
        ],
        u: "夕食 を 食べ終わりました よ。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sudah selesai makan malam lho."
      }),
      buildN4Item({
        jp: "さくら: 台所 の 後片付け は まだ 時間 が かかります か。 たけし: いいえ、 今 ちょうど 全部 の 皿 を 洗い終わりました。",
        ro: "さくら: だいどころ の あとかたづけ は まだ じかん が かかります か。 たけし: いいえ、 いま ちょうど ぜんぶ の さら を あらいおわりました。",
        id: "Sakura: Membereskan dapur masih memakan waktu lama ya? | Takeshi: Tidak, sekarang pas baru saja saya selesai mencuci semua piring.",
        slots: [
          { target: "かかります", opts: ["かかります|かかります", "かけます|かけます", "とります|とります", "あります|あります"] },
          { target: "皿", opts: ["皿|さら", "本|ほん", "靴|くつ", "部屋|へや"] },
          { target: "洗い終わりました", opts: ["洗い終わりました|あらいおわりました", "洗い始めました|あらいはじめました", "洗っています|あらっています", "洗いだしました|あらいだしました"] }
        ],
        u: "全部 の 皿 を 洗い終わりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "selesai mencuci semua piring."
      }),
      buildN4Item({
        jp: "リナ: もうすぐ 友達 が 遊び に 来る 時間 です よ。 ブディ: 大丈夫 です、 さっき 部屋 を きれいに 掃除し終わりました から。",
        ro: "リナ: もうすぐ ともだち が あそび に くる じかん です よ。 ブディ: だいじょうぶ です、 さっき へや を きれいに そうじしおわりました から。",
        id: "Rina: Sebentar lagi waktunya teman datang main lho. | Budi: Tidak apa-apa, karena tadi saya sudah selesai membersihkan kamar dengan rapi.",
        slots: [
          { target: "来る", opts: ["来る|くる", "来て|きて", "来た|きた", "来ない|こない"] },
          { target: "きれいに", opts: ["きれいだ|きれいだ", "きれいな|きれいな", "きれいに|きれいに", "きれいの|きれいの"] },
          { target: "掃除し終わりました", opts: ["掃除し終わりました|そうじしおわりました", "掃除し始めました|そうじしはじめました", "掃除しています|そうじしています", "掃除します|そうじします"] }
        ],
        u: "部屋 を きれいに 掃除し終わりました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "selesai membersihkan kamar dengan rapi"
      }),
      buildN4Item({
        jp: "ケンジ: 先週 貸した 日本 の 小説 は どう でした か。 シタ: とても おもしろくて、 昨日 もう その 本 を 読み終わりました。",
        ro: "ケンジ: せんしゅう かした にほん の しょうせつ は どう でした か。 シタ: とても おもしろくて、 きのう もう その ほん を よみおわりました。",
        id: "Kenji: Novel Jepang yang saya pinjamkan minggu lalu bagaimana? | Sita: Sangat menarik, kemarin saya sudah selesai membaca buku itu.",
        slots: [
          { target: "貸した", opts: ["貸す|かす", "貸して|かして", "貸した|かした", "貸そう|かそう"] },
          { target: "本", opts: ["本|ほん", "皿|さら", "部屋|へや", "ジュース|ジュース"] },
          { target: "読み終わりました", opts: ["読み終わりました|よみおわりました", "読み始めました|よみはじめました", "読みだしました|よみだしました", "読んでいます|よんでいます"] }
        ],
        u: "昨日 もう その 本 を 読み終わりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "kemarin saya sudah selesai membaca buku itu."
      }),
      buildN4Item({
        jp: "アユ: 洗濯物 を 外 に 干した まま な の で 心配 です。 ユミ: あっ、 急に 空 が 暗く なって、 雨 が 降りだしました よ！",
        ro: "アユ: せんたくもの を そと に ほした まま な の で しんぱい です。 ユミ: あっ、 きゅうに そら が くらく なって、 あめ が ふりだしました よ！",
        id: "Ayu: Cucian masih dibiarkan dijemur di luar jadi saya khawatir. | Yumi: Ah, langit mendadak menjadi gelap, dan hujan mulai turun lho!",
        slots: [
          { target: "急に", opts: ["急に|きゅうに", "ゆっくり|ゆっくり", "必ず|かならず", "まだ|まだ"] },
          { target: "暗く", opts: ["暗い|くらい", "暗く|くらく", "暗くて|くらくて", "暗かった|くらかった"] },
          { target: "降りだしました", opts: ["降りだしました|ふりだしました", "降り終わりました|ふりおわりました", "降りました|ふりました", "降っています|ふっています"] }
        ],
        u: "急に 空 が 暗く なって、 雨 が 降りだしました よ！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "langit mendadak menjadi gelap, dan hujan mulai turun lho!"
      }),
      buildN4Item({
        jp: "たけし: さっき まで ぐっすり 眠って いた のに どう した ん です か。 さくら: 大きい 物音 に 驚いて、 赤ちゃん が 急に 泣きだしました。",
        ro: "たけし: さっき まで ぐっすり ねむって いた のに どう した ん です か。 さくら: おおきい ものおと に おどろいて、 あかちゃん が きゅうに なきだしました。",
        id: "Takeshi: Padahal sampai tadi tidur nyenyak, ada apa? | Sakura: Terkejut oleh suara keras, bayi tiba-tiba mulai menangis.",
        slots: [
          { target: "驚いて", opts: ["驚く|おどろく", "驚いて|おどろいて", "驚いた|おどろいた", "驚かない|おどろかない"] },
          { target: "急に", opts: ["急に|きゅうに", "静かに|しずかに", "大切に|たいせつに", "無事に|ぶじに"] },
          { target: "泣きだしました", opts: ["泣きだしました|なきだしました", "泣き終わりました|なきおわりました", "泣いてあります|ないてあります", "泣くところです|なくところです"] }
        ],
        u: "赤ちゃん が 急に 泣きだしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "bayi tiba-tiba mulai menangis."
      }),
      buildN4Item({
        jp: "ブディ: みんな の 前 に 温かい 料理 が 並びました ね。 ケンジ: はい、 冷める 前 に さあ みんな で 食べ始めましょう！",
        ro: "ブディ: みんな の まえ に あたたかい りょうり が ならびました ね。 ケンジ: はい、 さめる まえ に さあ みんな で たべはじめましょう！",
        id: "Budi: Di depan semua orang sudah tersaji masakan hangat ya. | Kenji: Ya, sebelum dingin ayo kita semua mulai makan!",
        slots: [
          { target: "温かい", opts: ["温かい|あたたかい", "冷たい|つめたい", "甘い|あまい", "辛い|からい"] },
          { target: "冷める", opts: ["冷める|さめる", "冷めて|さめて", "冷めた|さめた", "冷めよう|さめよう"] },
          { target: "食べ始めましょう", opts: ["食べ始めましょう|たべはじめましょう", "食べだしましょう|たべだしましょう", "食べ終わりましょう|たべおわりましょう", "食べましょう|たべましょう"] }
        ],
        u: "さあ みんな で 食べ始めましょう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "ayo kita semua mulai makan!"
      }),
      buildN4Item({
        jp: "リナ: 朝 は とても 穏やか な 天気 でした よ ね。 シタ: ええ、 でも 午後 に なって 急 に 強い 風 が 吹きだしました。",
        ro: "リナ: あさ は とても おだやか な てんき でした よ ね。 シタ: ええ、 でも ごご に なって きゅう に つよい かぜ が ふきだしました。",
        id: "Rina: Pagi tadi cuacanya sangat tenang ya. | Sita: Ya, tetapi menjelang siang tiba-tiba angin kencang mulai bertiup.",
        slots: [
          { target: "穏やか な", opts: ["穏やかな|おだやかな", "穏やかだ|おだやかだ", "穏やかに|おだやかに", "穏やかの|おだやかの"] },
          { target: "強い", opts: ["強い|つよい", "強く|つよく", "強くて|つよくて", "強かった|つよかった"] },
          { target: "吹きだしました", opts: ["吹きだしました|ふきだしました", "吹き終わりました|ふきおわりました", "吹いてあります|ふいてあります", "吹くところです|ふくところです"] }
        ],
        u: "強い 風 が 吹きだしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "angin kencang mulai bertiup."
      }),
      buildN4Item({
        jp: "ユミ: ケンジさん、 お部屋 の 片付け は 進みました か。 ケンジ: はい、 今 すぐ に 部屋 を 掃除します が、 本 の 整理 は し終わりました。",
        ro: "ユミ: ケンジさん、 おへや の かたづけ は すすみました か。 ケンジ: はい、 いま すぐ に へや を そうじします が、 ほん の せいり は しおわりました。",
        id: "Yumi: Kenji, apakah membereskan kamarnya sudah maju? | Kenji: Ya, sekarang segera saya membersihkan kamar, sedangkan merapikan buku sudah selesai dilakukan.",
        slots: [
          { target: "進みました", opts: ["進みます|すすみます", "進みました|すすみました", "進んで|すすんで", "進もう|すすもう"] },
          { target: "掃除します", opts: ["掃除します|そうじします", "冷やします|ひやします", "洗います|あらいます", "読みます|よみます"] },
          { target: "し終わりました", opts: ["し終わりました|しおわりました", "し始めます|しはじめます", "しています|しています", "してあります|してあります"] }
        ],
        u: "本 の 整理 は し終わりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "merapikan buku sudah selesai dilakukan."
      }),
      buildN4Item({
        jp: "アユ: レポート と 長文 課題 は もう 終わりそう です か。 ブディ: 長文 を 読み始めました が、 レポート は もう 書き終わりました。",
        ro: "アユ: レポート と ちょうぶん かだい は もう おわりそう です か。 ブディ: ちょうぶん を よみはじめました が、 レポート は もう かきおわりました。",
        id: "Ayu: Apakah laporan dan tugas bacaan panjang sudah hampir selesai? | Budi: Bacaan panjang sudah mulai saya baca, dan laporannya sudah selesai saya tulis.",
        slots: [
          { target: "終わりそう", opts: ["終わりそう|おわりそう", "終わりよう|おわりよう", "終わるそう|おわるそう", "終わってそう|おわってそう"] },
          { target: "読み始めました", opts: ["読み始めました|よみはじめました", "読み終わりました|よみおわりました", "読みだしました|よみだしました", "読んでいます|よんでいます"] },
          { target: "書き終わりました", opts: ["書き終わりました|かきおわりました", "書き始めました|かきはじめました", "書きました|かきました", "書いています|かいています"] }
        ],
        u: "レポート は もう 書き終わりました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "laporannya sudah selesai saya tulis."
      })
    ],

    kuisExtra: [
      buildN4Item({
        jp: "ブディ: 今 冷蔵庫 の ジュース は もう 冷たい です か。 ケンジ: いえ、 今 ちょうど ジュース を 冷やす ところです。 もう 少し お待ち ください。",
        ro: "ブディ: いま れいぞうこ の ジュース は もう つめたい です か。 ケンジ: いえ、 いま ちょうど ジュース を ひやす ところです。 もう すこし おまち ください。",
        id: "Budi: Apakah jus di kulkas sekarang sudah dingin? | Kenji: Belum, sekarang pas baru mau mendinginkan jus. Tolong tunggu sebentar lagi.",
        slots: [
          { target: "冷蔵庫", opts: ["冷蔵庫|れいぞうこ", "部屋|へや", "玄関|げんかん", "会社|かいしゃ"] },
          { target: "冷やす", opts: ["冷やす|ひやす", "冷やし|ひやし", "冷やした|ひやした", "冷やして|ひやして"] },
          { target: "ところです", opts: ["ところです|ところです", "始めます|はじめます", "終わります|おわります", "だします|だします"] }
        ],
        u: "今 ちょうど ジュース を 冷やす ところです。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "sekarang pas baru mau mendinginkan jus."
      }),
      buildN4Item({
        jp: "さくら: 健康 の ため に 何 か 運動 を する つもり です か。 たけし: はい、 来週 から 毎朝 公園 を 走り始めます。",
        ro: "さくら: けんこう の ため に なに か うんどう を する つもり です か。 たけし: はい、 らいしゅう から まいあさ こうえん を はしりはじめます。",
        id: "Sakura: Demi kesehatan apakah kamu berniat melakukan olahraga? | Takeshi: Ya, mulai minggu depan setiap pagi saya mulai berlari di taman.",
        slots: [
          { target: "健康", opts: ["健康|けんこう", "規則|きそく", "事故|じこ", "報告|ほうこく"] },
          { target: "する", opts: ["する|する", "して|して", "した|した", "しない|しない"] },
          { target: "走り始めます", opts: ["走り始めます|はしりはじめます", "走り終わります|はしりおわります", "走りだします|はしりだします", "走ってあります|はしってあります"] }
        ],
        u: "毎朝 公園 を 走り始めます。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "setiap pagi saya mulai berlari di taman."
      }),
      buildN4Item({
        jp: "ユミ: 夕食 の あと の 家事 は 全部 片付きました か。 リナ: はい、 もう 皿 を 洗い終わりました し、 部屋 も 掃除し終わりました。",
        ro: "ユミ: ゆうしょく の あと の かじ は ぜんぶ かたづきました か。 リナ: はい、 もう さら を あらいおわりました し、 へや も そうじしおわりました。",
        id: "Yumi: Pekerjaan rumah setelah makan malam apakah sudah beres semua? | Rina: Ya, sudah selesai mencuci piring dan kamar juga sudah selesai dibersihkan.",
        slots: [
          { target: "夕食", opts: ["夕食|ゆうしょく", "ジュース|ジュース", "本|ほん", "赤ちゃん|あかちゃん"] },
          { target: "洗い終わりました", opts: ["洗い終わりました|あらいおわりました", "洗い始めました|あらいはじめました", "洗いだしました|あらいだしました", "洗っています|あらっています"] },
          { target: "掃除し終わりました", opts: ["掃除し終わりました|そうじしおわりました", "掃除し始めました|そうじしはじめました", "掃除しています|そうじしています", "掃除します|そうじします"] }
        ],
        u: "皿 を 洗い終わりました",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "selesai mencuci piring"
      }),
      buildN4Item({
        jp: "ケンジ: ブディさん の 冗談 を 聞いた 瞬間 の みんな の 様子 は どう でした か。 アユ: おもしろすぎて、 みんな 急に 笑いだしました。",
        ro: "ケンジ: ブディさん の じょうだん を きいた しゅんかん の みんな の ようす は どう でした か。 アユ: おもしろすぎて、 みんな きゅうに わらいだしました。",
        id: "Kenji: Bagaimana keadaan semua orang saat mendengar lelucon Budi? | Ayu: Karena terlalu lucu, semuanya tiba-tiba mulai tertawa.",
        slots: [
          { target: "聞いた", opts: ["聞く|きく", "聞いて|きいて", "聞いた|きいた", "聞こう|きこう"] },
          { target: "おもしろすぎて", opts: ["おもしろすぎる|おもしろすぎる", "おもしろすぎて|おもしろすぎて", "おもしろかった|おもしろかった", "おもしろい|おもしろい"] },
          { target: "笑いだしました", opts: ["笑いだしました|わらいだしました", "笑い終わりました|わらいおわりました", "笑ってあります|わらってあります", "笑うところです|わらうところです"] }
        ],
        u: "みんな 急に 笑いだしました。",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "semuanya tiba-tiba mulai tertawa."
      }),
      buildN4Item({
        jp: "ブディ: 時間 に なりました ね。 じゃあ、 今 から 中国語 の レッスン を 始めましょう か。 シタ: はい、 先生！ 今日 から 新しい 本 を 読み始めましょう！",
        ro: "ブディ: じかん に なりました ね。 じゃあ、 いま から ちゅうごくご の レッスン を はじめましょう か。 シタ: はい、 せんせい！ きょう から あたらしい ほん を よみはじめましょう！",
        id: "Budi: Sudah waktunya ya. Kalau begitu, mari kita mulai pelajaran bahasa Tiongkok sekarang? | Sita: Ya, Sensei! Mulai hari ini mari kita mulai membaca buku baru!",
        slots: [
          { target: "中国語", opts: ["中国語|ちゅうごくご", "日本語|にほんご", "英語|えいご", "インドネシア語|インドネシアご"] },
          { target: "始めましょう", opts: ["始めましょう|はじめましょう", "だしましょう|だしましょう", "終わりましょう|おわりましょう", "います|います"] },
          { target: "読み始めましょう", opts: ["読み始めましょう|よみはじめましょう", "読みだしましょう|よみだしましょう", "読み終わりましょう|よみおわりましょう", "読んでいます|よんでいます"] }
        ],
        u: "新しい 本 を 読み始めましょう！",
        qA: "Apa arti frasa yang digaris bawah pada percakapan di atas?",
        ansA: "mari kita mulai membaca buku baru!"
      })
    ],

    tips: [
      {
        title: "1. Mengenal 5 Tahap Aspek「アスペクト」(N4-029)",
        content: "Aspek memandang tahap berlangsungnya suatu perbuatan/keadaan dalam aliran waktu (Contoh: 冷やす = mendinginkan):\n\n1) Saat ingin mulai → ジュースを冷やすところです (Baru mau mulai)\n2) Titik awal → ジュースを冷やし始めます (Mulai mendinginkan)\n3) Sedang berlangsung → ジュースを冷やしています (Sedang mendinginkan)\n4) Titik akhir → ジュースを冷やし終わります (Selesai mendinginkan)\n5) Akibat siap → ジュースが冷やしてあります (Sudah siap didinginkan)"
      },
      {
        title: "2. Titik Awal & Akhir: KK(Masu) + 始めます / 終わります (N4-030)",
        content: "Keduanya ditempel langsung setelah KK Bentuk Masu (hilangkan ~ます):\n\n• KK(Masu) + 始めます → 'Mulai melakukan KK' (titik awal):\n  今日から働き始めます / 夕食を食べ始めました / 中国語の勉強をし始めました。\n• KK(Masu) + 終わります → 'Selesai melakukan KK' (titik akhir):\n  皿を洗い終わりました / 部屋を掃除し終わりました / 本を読み終わりました。"
      },
      {
        title: "3. Nuansa Mendadak 'KK(Masu) + だします' vs '始めます'",
        content: "• KK(Masu) + だします juga berarti 'mulai KK', tetapi bernuansa MENDADAK / tidak terduga:\n  雨が降りだしました (Tiba-tiba mulai turun hujan) / 赤ちゃんが泣きだしました (Bayi tiba-tiba mulai menangis).\n\n⚠️ PERHATIAN (Maksud/Ajakan):\n'だします' TIDAK dipakai untuk menyatakan maksud atau ajakan (~ましょう):\n❌ 食べだしましょう！ → Salah!\n✔️ 食べ始めましょう！ → Benar! ('Mari mulai makan!')"
      }
    ]
  }
});
