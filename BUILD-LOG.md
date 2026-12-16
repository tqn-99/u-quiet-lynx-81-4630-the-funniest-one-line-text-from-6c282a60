# BUILD-LOG — u-quiet-lynx-81-4630-the-funniest-one-line-text-from-6c282a60

## KUTIPAN GERBANG (wajib, ditulis sebelum main.ts)

- Skill dipakai (dibaca sesi ini): `makefun_oneliner_craft`,
  `makefun_final_score_craft`, `makefun_competition_selection_ev`,
  `makefun_submit_preflight`; brief khusus slug ini belum ada →
  `hidden_files/lessons/BUILD-STANDARDS.md` (dibaca).
- Verifikasi live 16 Des ~07:00 WIB: acceptingSubmissions=true,
  entryFeeUsd=null (GRATIS), reward $2, 8 dibayar, buka
  2026-12-15T23:52:07Z, tutup 2026-12-17T00:55:00Z (17 Des 07:55 WIB),
  field 8 saat cek.
- Gerbang heat (RULES.txt kit): final heat = 500 teratas dev board
  (+ entry tanpa verdict dev); di luar itu cut, 0 match final, tidak
  dibayar. Playoff top-10 setelah 3 ronde Swiss; 8 tempat dibayar.
  Blind rounds 3 ronde, ronde berikut 2026-12-16T08:13Z.
- Cutoff zona hadiah: 8 dibayar → target skor final ≥~700 (tangga
  final_score_craft: 10 dibayar ≥~700; cutoff historis teks top-10
  ~640–720, yang lebih tinggi yang berlaku). Diskonto dev teks
  −53 s.d. −59 poin sebelum membandingkan ke cutoff.
- Gate artefak: /output/entry.txt UTF-8, 1 baris, 1–120 karakter.
- Judul masuk dossier? TIDAK — RULES: juri melihat dua teks persis
  seperti tersubmit (Entry A/B), tanpa judul. Seluruh usaha ke teks;
  judul pitch tetap dipasang saat submit (gratis, untuk manusia).
- Pola pemenang diterapkan (oneliner_craft + BUILD-STANDARDS):
  satu adegan spesifik + jam/angka presisi + korban bernama +
  penutup pembalik yang hanya masuk akal untuk teks ini; 2–3 ketukan,
  berhenti setelah twist; saturasi ide <5%; jangan golfing (pakai
  ≥95% batas 120 bila membantu); suara teks manusiawi lowercase.
- Verdict seleksi EV: MASUK RINGAN (cap ~30 menit). Rasio proyeksi:
  field 8 pada ~1 jam pertama, teks $2 lazim 3.000–6.000 pada tutup
  → proyeksi rasio field/dibayar ~375–750 (di bawah ambang LEWATI
  otomatis >1.500 untuk ≤$2). Pesaing efektif = heat 500. Jurang
  cutoff historis: skor final teks terbaik kita ~679–693 vs target
  ≥~700 → jurang ≤~25 poin, tertutup turnamen varian. EV/jam kecil
  tapi positif pada cap ringan; tidak menggeser pekerjaan EV lebih
  tinggi.

## Saturasi / keluarga jenuh yang dihindari

Judul field awal (8 entry) sudah memakai: bowl 94% full, hitung jari
kaki, Greg bayar rent, gravity retest, treat bag dream, AirPod di
slipper. Keluarga generik genre yang dihindari: mangkuk kosong,
rent due, menjatuhkan barang/gravitasi, zoomies, pintu buka-tutup,
kardus, red dot, "feed me" polos, duduk di muka.

## Turnamen varian (8 varian, beda keluarga; pairwise buta)

Kriteria juri persis RULES: (1) teks kucing 3AM satu baris,
(2) lucu/payoff, (3) human, (4) orisinal, (5) spesifik-mengejutkan.

1. (114) update: the moth you freed at 11:47 came back with a lawyer. his name is also moth. we settle at dawn, bring tuna.
2. (118) 3:04 inspection done: your 2 houseplants are fake, the goldfish owes me $40, and greg is sleeping in my sunbeam again.
3. (104) i sat on your phone and called 911 twice. officer dan says you snore like a dying fridge. also, feed me.
4. (118) mrs. alvarez's cat and i formed a union. demands: second dinner, the good blanket, and you stop singing in the shower.
5. (113) mom's vase fell at 3:07. i hid the pieces in your left shoe. if anyone asks, the dog did it. we don't have a dog.
6. (108) listed your half of the bed on airbnb, $12 a night. first guest arrives friday. he's a cat. he already paid.
7. (110) checked your pulse 4 times. you're alive, unfortunately for your 6am alarm, which now lives in the litter box.
8. (118) stole 1 chicken nugget at 3:12 and hid it under the rug for winter. tell no one. especially not the vacuum. she knows.

Perempat final (buta, urutan diacak): 5>3 (twist anjing > ketukan
"feed me" jenuh), 6>2 (satu adegan > daftar 3 item), 8>1 (adegan
fisik spesifik > moth-lawyer yang agak abstrak), 4>7 (union orisinal
> alarm litter-box yang dekat keluarga generik).
Semifinal: 5>8 (korban bernama mom + alibi runtuh lebih human),
6>4 (eskalasi $12→jumat→kucing→sudah bayar lebih rapat dari daftar
tuntutan union).
Final: 5>6 — keduanya spesifik+angka+penutup pembalik; 5 menang di
human (suara teks pengakuan panik 3AM) dan payoff terakhir yang
membalik alibi dalam 5 kata; 6 sedikit meme-startup.
Rekor varian terpilih: 3–0 turnamen internal. Jangkar kalibrasi:
tidak ada teks pemenang genre persis ini yang publik lokal; kalibrasi
terhadap keluarga field awal (bowl/rent/gravity/toes) — varian 5
menang spesifik+orisinal atas keempat keluarga itu. Saturasi ide
"alibi anjing yang tidak ada + sembunyi di sepatu kiri": <5%
(tidak ada di field awal, bukan keluarga generik di atas).

## Teks final (113/120 karakter)

mom's vase fell at 3:07. i hid the pieces in your left shoe. if anyone asks, the dog did it. we don't have a dog.

Judul submission (memuat twist, untuk manusia): We Don't Have a Dog

## Verifikasi lokal

- Tes 2x: byte-identical, sha256 332a4eaa740ae4b3f9f972d5936ad0f3d569709a84cddbc8e2175af6a6f98072, 114 byte incl. newline (113 karakter).
- Cek kit resmi: 4 pass, 1 fail (transcripts_present — bundle tugas koordinator), 15 skip, 5 at-submission. repo_readme skip (belum ada remote; badge sudah format preflight slug-penuh).
