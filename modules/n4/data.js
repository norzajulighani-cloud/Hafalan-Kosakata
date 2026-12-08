// ==========================================
// DATA KURIKULUM MODUL JLPT N4
// ==========================================

const N4_SYLLABUS = [
  "Mood dalam Bahasa Jepang & KK Bentuk Maksud (〜よう / と思います・思っています)", // Day 1
  "KK(Kamus / Nai) つもりです & Variasi Ekspresi Maksud/Keinginan", // Day 2
  "KK(Bentuk Te) + みます (Mencoba Melakukan & Kombinasinya)", // Day 3
  "KK(Bentuk Te) + ほしいです & もらいたいです (Keinginan ke Orang Lain / Keadaan)" // Day 4
];

function _n4CleanTok(tok) {
  return String(tok || '').replace(/[。、！？,\?\s]/g, '').trim();
}

function _n4SpeakerTok(tok) {
  if (!tok) return false;
  return /^(?:[QA]\d*[:：]|[^\d\s<>|]{1,18}[:：])$/i.test(tok.trim());
}

function _n4MatchSpan(jpWords, targetStr, startFrom = 0) {
  const cleanTarget = _n4CleanTok(targetStr);
  if (!cleanTarget) return null;

  const targetToks = targetStr.trim().split(/\s+/).map(_n4CleanTok).filter(Boolean);
  if (targetToks.length > 0) {
    for (let i = Math.max(0, startFrom); i <= jpWords.length - targetToks.length; i++) {
      let ok = true;
      for (let j = 0; j < targetToks.length; j++) {
        if (_n4CleanTok(jpWords[i + j]) !== targetToks[j]) {
          ok = false;
          break;
        }
      }
      if (ok) {
        return { start: i, end: i + targetToks.length - 1 };
      }
    }
  }

  for (let start = Math.max(0, startFrom); start < jpWords.length; start++) {
    if (_n4SpeakerTok(jpWords[start])) continue;
    let joined = '';
    for (let end = start; end < jpWords.length; end++) {
      if (_n4SpeakerTok(jpWords[end])) break;
      joined += _n4CleanTok(jpWords[end]);
      if (joined === cleanTarget) {
        return { start, end };
      }
      if (!cleanTarget.startsWith(joined)) break;
    }
  }
  return null;
}

function _n4FormatArti(text) {
  if (!text) return '';
  const turns = String(text).split(/\s*\|\s*/).map(t => t.trim()).filter(Boolean);
  return turns.map(turn => turn.replace(/^([^\s:：][^:：]{0,22}[:：])\s*/, (_, spk) => `<b>${spk}</b> `)).join('<br>');
}

function _n4ParseOpt(opt) {
  if (typeof opt === 'object' && opt !== null) return opt;
  const parts = String(opt).split('|');
  const k = (parts[0] || '').trim();
  const r = (parts[1] || k).trim();
  return { k, r };
}

function buildN4Item(cfg) {
  const jpWords = cfg.jp.trim().split(/\s+/).filter(Boolean);
  const roWords = cfg.ro.trim().split(/\s+/).filter(Boolean);

  const slotIndexMap = new Array(jpWords.length).fill(-1);
  let cursor = 0;
  const parsedSlots = (cfg.slots || []).map((s, sIdx) => {
    const span = _n4MatchSpan(jpWords, s.target || '', cursor);
    if (span) {
      for (let k = span.start; k <= span.end; k++) slotIndexMap[k] = sIdx;
      cursor = span.end + 1;
    }
    return {
      ans: _n4CleanTok(s.ans || s.target || ''),
      opts: (s.opts || []).map(_n4ParseOpt)
    };
  });

  const uFlags = new Array(jpWords.length).fill(false);
  const uSpan = _n4MatchSpan(jpWords, cfg.u || '', 0);
  if (uSpan) {
    for (let k = uSpan.start; k <= uSpan.end; k++) uFlags[k] = true;
  }

  const jp = [];
  let speakerTurnIdx = 0;
  for (let i = 0; i < jpWords.length; i++) {
    const jWord = jpWords[i];
    const rWord = roWords[i] || jWord;
    const seg = {};

    if (_n4SpeakerTok(jWord)) {
      const normSpeaker = jWord.replace(/：$/, ':');
      seg.text = (speakerTurnIdx === 0 ? '' : '<br>') + `<b>${normSpeaker}</b> `;
      speakerTurnIdx++;
    } else if (jWord !== rWord && /[\u4E00-\u9FAF\u3400-\u4DBF]/.test(jWord)) {
      seg.k = jWord;
      seg.r = rWord;
    } else {
      seg.text = jWord;
    }

    if (slotIndexMap[i] !== -1) seg.slot = slotIndexMap[i];
    if (uFlags[i]) seg.u = true;
    jp.push(seg);
  }

  return {
    jp,
    a: _n4FormatArti(cfg.id),
    qA: cfg.qA || 'Apa arti kalimat yang digaris bawah pada percakapan di atas?',
    ansA: cfg.ansA || '',
    slots: parsedSlots,
    isMulti: true
  };
}

const N4_DB = {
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
  }
};
