<?php
// YÖNETİM ŞİFRESİ: tırnakların arasına yazın (en az 8 karakter). Boşken panel kapalıdır.
$SIFRE = '';

header('Content-Type: application/json; charset=utf-8');
function bitir($ok, $mesaj, $ek = []) { echo json_encode(['ok'=>$ok,'mesaj'=>$mesaj] + $ek, JSON_UNESCAPED_UNICODE); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') bitir(false, 'Geçersiz istek.');
if (strlen($SIFRE) < 8) bitir(false, 'Önce yukle.php dosyasında en az 8 karakterlik şifre belirleyin.', ['kurulum'=>true]);
if (!hash_equals($SIFRE, (string)($_POST['sifre'] ?? ''))) { sleep(2); bitir(false, 'Şifre hatalı.'); }
$islem = $_POST['islem'] ?? '';
$klasor = __DIR__ . '/img/';
if ($islem === 'ping') bitir(true, 'Bağlandı');
if ($islem === 'yazi') {
  $ham = (string)($_POST['veri'] ?? '');
  $veri = strlen($ham) < 600000 ? json_decode($ham, true) : null;
  if (!is_array($veri)) bitir(false, 'Yazılar kaydedilemedi.');
  $js = 'window.ICERIK=' . json_encode($veri, JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . ';';
  bitir(file_put_contents($klasor.'icerik.js', $js, LOCK_EX) !== false, 'Yazılar kaydedildi.');
}
$ad = (string)($_POST['ad'] ?? '');
if (!preg_match('/^[a-z0-9_-]+\.(png|jpe?g|webp)$/i', $ad)) bitir(false, 'Geçersiz dosya adı.');
if ($islem === 'sil') bitir(is_file($klasor.$ad) && unlink($klasor.$ad), is_file($klasor.$ad) ? 'Silinemedi.' : 'Silindi.');
if ($islem === 'yukle') {
  $f = $_FILES['dosya'] ?? null;
  if (!$f || $f['error'] || $f['size'] > 8*1024*1024 || !getimagesize($f['tmp_name'])) bitir(false, 'Geçersiz veya çok büyük fotoğraf.');
  bitir(move_uploaded_file($f['tmp_name'], $klasor.$ad), 'Fotoğraf kaydedildi.');
}
bitir(false, 'Bilinmeyen işlem.');
