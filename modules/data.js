// ==========================================
// DATA KURIKULUM MODUL JLPT N4
// ==========================================

const N4_SYLLABUS = [
  "Mood dalam Bahasa Jepang & KK Bentuk Maksud (〜よう / と思います・思っています)" // Day 1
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
    } else if (jWord !== rWord) {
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
        ro: "けんじ: ブディ、 でんしゃ が きた よ。 もう はちじ まえ だ から、 いそいで えき へ いこう！ ブディ: わかった。 きょう は だいじ な テスト が ある ね。 けんじ: うん、 しけん の まえ に すこし ノート を みよう。 いっしょ に がんばろう！",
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
        ro: "した: アユさん、 まだ ノート を かいています か。 もう じゅうにじ に なりました よ。 アユ: うん、 さっき まで かんじ の ふくしゅう を していた よ。 でも、 とても ねむく なった から、 きょう は もう ねよう。 した: そう です ね。 でんき を けして やすみましょう。",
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
        ro: "たろう: けんじ、 ごぜん の じゅぎょう が おわった ね。 おなか が すいた？ けんじ: うん、 すごく すいた よ。 でも、 えき の まえ の みせ は いま いっぱい かもしれない ね。 たろう: じゃ、 だいがく の ちかく に あたらしい みせ が できた から、 そこ で たべよう！ けんじ: さんせい。 やすくて おいしい らしい よ。",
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
        ro: "ブディ: たろう、 にじかん も でんしゃ に のっていた から、 あし が いたく なった よ。 たろう: あっ、 ちょうど あの せき が あいた ね。 にもつ を たな に おいて、 あそこ に すわろう。 ブディ: たすかる よ。 つぎ の えき まで まだ さんじゅっぷん ある から ね。",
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
        ro: "さくら: りなさん は だいがく を そつぎょう したあと、 すぐ くに へ かえります か。 りな: いいえ、 きょねん から にほん の かいしゃ で はたらこう と おもっています。 さくら: すごい よてい です ね。 ごりょうしん も よろこんでいる はず です よ。 りな: ありがとう ございます。 いもうと も らいねん、 にほん の だいがく へ りゅうがく に こよう と おもっています。",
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
        ro: "りな: けんじさん、 けさ の ニュース で ききました か。 らいしゅう から いっしゅうかん、 ずっと あめ が ふる らしい です よ。 けんじ: ほんとう です か。 わたし の かさ は とても ふるく なりました から、 きょう の かえり に あたらしい かさ を かおう と おもいます。 りな: デパート の ちか に かるくて じょうぶ な かさ が たくさん あります よ。",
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
        ro: "アユ: たろう、 こんしゅう の にちようび は あたたかく なる でしょう。 たろう: うん、 てんき も よさそう だ ね。 さいきん ぜんぜん うんどう していない から、 あさ から プール で およごう！ アユ: いい ね！ たくさん およいで、 おひる は ちかく の みせ で パスタ を たべよう。",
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
        ro: "ゆみ: した、 あした の ごご の よてい は もう きまった？ した: うん、 さんじ まで としょかん で べんきょう する よ。 そのご は ひま だ よ。 ゆみ: じゃ、 よじ に えき の まえ で あう やくそく を しよう！ はは の たんじょうび の プレゼント を えらびたい の。",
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
        ro: "けんじ: たろう、 こんしゅう の どようび に おもしろい えいが が はじまる よ。 たろう: へえ、 どんな えいが な の？ けんじ: にほん の れきし の えいが で、 とても ゆうめい らしい よ。 ゆうがた から いっしょ に えいがかん で みよう！ たろう: いい ね！ わたし は しょうらい、 えいが の しごと を したい から、 ぜひ みたい よ。",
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
        ro: "ゆみ: アユさん、 この にほんご の じしょ は せつめい が わかりやすくて、 れいぶん も おおい です よ。 アユ: ほんとう です ね！ わたし の じしょ は ふるくて じ が ちいさい です から、 きょう これ を かおう と おもいます。 ゆみ: ええ、 これから の べんきょう に とても やく に たつ でしょう。",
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
        ro: "りな: たろうさん、 らいげつ の だいがく の おまつり に いもうとさん も きます か。 たろう: ええ、 いもうと は まえ から 「ぜひ きたい」 と いっていました。 らいげつ の はつか に ひとり で とうきょう へ こよう と おもっています。 りな: そう です か。 にぎやか で たのしい おまつり に なる でしょう ね。",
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
        ro: "けんじ: アユさん、 じつは らいねん の はる に おおきな よてい が あります。 アユ: えっ、 なに です か。 おしえて ください。 けんじ: まえ から つきあっている かのじょ と けっこん しよう と おもっています。 アユ: わあ、 おめでとう ございます！ すてき な しき に なる はず です ね。",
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
        ro: "たろう: そと は あめ が つよく なって きました ね。 えき まで あるく の は たいへん でしょう。 さくら: ええ、 バス も すこし おくれる かもしれません よ。 たろう: わかりました。 それ では、 きょう は いそがない で、 ちかく の きっさてん で すこし やすもう と おもいます。",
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
        ro: "した: りな、 えきまえ に あたらしい うどん の みせ が できた らしい よ。 りな: へえ、 どんな おみせ な の？ した: やすくて りょう が おおい から、 がくせい に とても にんき が ある らしい よ。 じゅぎょう が おわって から、 ふたり で たべよう！",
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
        ro: "ブディ: ゆみさん は いつも げんき で、 ぜんぜん つかれません ね。 ゆみ: じつは まいにち さんじゅっぷん ぐらい あるいています。 それ から、 らいげつ から は まいしゅう どようび に およごう と おもっています。 ブディ: いい です ね！ わたし も からだ の ため に なに か うんどう を はじめよう と おもいます。",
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
        ro: "アユ: らいしゅう は おとうさん の ごじゅっさい の たんじょうび です ね。 なに を あげます か。 けんじ: おとうさん は コーヒー が だいすき です から、 いい コーヒーカップ を かおう と おもっています。 せんげつ から デパート で さがしています。 アユ: すてき な プレゼント です ね。 おとうさん も かならず よろこぶ はず です よ。",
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
        ro: "さくら: たろう、 あした は あさ ろくじ に しゅっぱつ する よ。 にもつ の じゅんび は もう おわった？ たろう: うん、 パスポート も きっぷ も かばん に いれた よ。 さいご に スケジュール を かくにん しよう。 さくら: うん、 じゅんび が おわった から、 こんや は はやめ に ねよう！",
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
        ro: "りな: たろうさん、 らいげつ けっこん します か。 おめでとう ございます！ たろう: ありがとう ございます。 だいがく を そつぎょう した とき から、 ずっと かのじょ と けっこん しよう と おもっていました。 りな: すてき な ごふうふ に なる はず です ね。",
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
        ro: "けんじ: あの あたらしい みせ の パン は とても おいしい らしい よ。 ブディ: ほんとう に？ ひる ごはん の あと で かい に いこう！ けんじ: うん、 ゆうがた は うりきれる かもしれない から、 はやく いこう！",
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
        ro: "さくら: りなさん、 らいげつ の りょこう に アユさん も いっしょ に きます か。 りな: はい、 アユさん も ぜひ こよう と おもっています よ。 さくら: よかった！ みんな で いきます から、 とても たのしい りょこう に なる でしょう。",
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
        ro: "ゆみ: らいしゅう の にちようび、 へや の そうじ が おわって から なに を する？ した: てんき が いい から、 こうえん で テニス を しよう！ ゆみ: さんせい！ ひさしぶりに たくさん うんどう しよう。",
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
  }
};
