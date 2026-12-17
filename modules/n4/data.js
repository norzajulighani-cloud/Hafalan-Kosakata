// ==========================================
// DATA KURIKULUM MODUL JLPT N4
// (Inti Silabus, Helper & Registry N4_DB; konten harian dipecah per 20 hari di ./data/)
// ==========================================

const N4_SYLLABUS = [
  "Mood dalam Bahasa Jepang & KK Bentuk Maksud (〜よう / と思います・思っています)", // Day 1
  "KK(Kamus / Nai) つもりです & Variasi Ekspresi Maksud/Keinginan", // Day 2
  "KK(Bentuk Te) + みます (Mencoba Melakukan & Kombinasinya)", // Day 3
  "KK(Bentuk Te) + ほしいです & もらいたいです (Keinginan ke Orang Lain / Keadaan)", // Day 4
  "Saran & Nasihat: 〜た/ない ほうがいいです & Kata Tanya + 〜たらいいですか", // Day 5
  "Perkiraan & Konfirmasi: Kalimat(Biasa) + でしょう / だろう", // Day 6
  "Kemungkinan Kecil: Kalimat(Biasa) + かもしれません / かもしれない", // Day 7
  "Kesan & Gejala Penglihatan: KK(Masu) / KS + そうです (dan Bentuk Negatif)", // Day 8
  "Dugaan Situasi & Perumpamaan: Kalimat(Biasa) + ようです / みたいです", // Day 9
  "Kabar Angin, Situasi & Ciri Khas: Kalimat(Biasa) / KB + らしいです", // Day 10
  "Menyampaikan Informasi: Kalimat(Biasa) + そうです ('Katanya' & によると)", // Day 11
  "Keyakinan & Alasan Kuat: Kalimat(Biasa) + はずです / はずがありません / はずでした", // Day 12
  "Berlebihan ('Terlalu'): KK(Masu) / KS(hapus i) / KS-na + すぎます", // Day 13
  "Sifat Mudah & Sulit: KK(Bentuk Masu) + やすいです / にくいです", // Day 14
  "Penjelasan Konteks, Penasaran & Penekanan: Kalimat(Biasa) + んです / のです / んだ", // Day 15
  "Kutipan I: と言います・と言っています・ように・って", // Day 16
  "Kutipan II: と思います vs と思っています (Pelaku & Waktu)", // Day 17
  "Materi Tambahan Kutipan: Partikel と (〜という意味・書いてある・読む・伝える)", // Day 18
  "Materi Tambahan Kutipan II: KB1 という KB2 & Kalimat(Biasa) という KB2", // Day 19
  "Introduksi Aspek (アスペクト) & KK(Masu) + 始めます / 終わります / だします", // Day 20
  "KK(Bentuk Te) + います I (Sedang Berlangsung & Kegiatan Rutin)", // Day 21
  "継続動詞 vs 瞬間動詞 & KK(Bentuk Te) + います II (Keadaan Akibat Perubahan)", // Day 22
  "Keadaan Hasil Sengaja & Persiapan: KK(Te) + あります vs おきます", // Day 23
  "KK(Bentuk Te) + きます / いきます (Cara, Arah Perpindahan & Aspek Waktu)", // Day 24
  "KK(Bentuk Te) + しまいます / しまいました (Selesai Total & Penyesalan)", // Day 25
  "Kata Kerja + ところです (Baru Mau / Sedang / Baru Selesai di Titik Waktu)", // Day 26
  "KK(Biasa Lampau) + ばかりです (Baru Saja Secara Subjektif vs ところです)", // Day 27
  "KK(Kamus / Nai) + ことにします vs ことになります (Keputusan & Eksternal)", // Day 28
  "KK(Kamus / Nai / Potensial) + ようにします vs ようになります", // Day 29
  "Pengalaman & Kebiasaan Sesekali: ことがあります / ことがありません", // Day 30
  "Kata Keterangan もう & まだ (Sudah, Masih & Belum)", // Day 31
  "Kata Kerja Potensial (可能形) & Partikel が vs を", // Day 32
  "KB が 見えます / 聞こえます vs Potensial 見られます / 聞けます" // Day 33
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
      seg.text = (speakerTurnIdx ===
        0 ? '' : '<br>') + `<b>${normSpeaker}</b> `;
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

// Registry utama diisi oleh modul pecahan di ./data/day01_20.js, ./data/day21_40.js, dst.
const N4_DB = {};
