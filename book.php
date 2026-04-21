<?php

declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html');
    exit;
}

$fullName = trim((string)($_POST['fullName'] ?? ''));
$phone = trim((string)($_POST['phone'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
$licenseCode = trim((string)($_POST['licenseCode'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));

if ($fullName === '' || $phone === '' || $licenseCode === '') {
    header('Location: index.html?status=error');
    exit;
}

$cleanName = preg_replace('/[\r\n]+/', ' ', $fullName);
$cleanPhone = preg_replace('/[\r\n]+/', ' ', $phone);
$cleanEmail = preg_replace('/[\r\n]+/', ' ', $email);
$cleanCode = preg_replace('/[\r\n]+/', ' ', $licenseCode);
$cleanMessage = preg_replace('/[\r\n]+/', ' ', $message);

$to = 'kgadidrivingschool@gmail.com';
$subject = 'New Booking Request - Kgadi Website';

$body = "New booking request from website:\n\n";
$body .= "Full Name: {$cleanName}\n";
$body .= "Phone: {$cleanPhone}\n";
$body .= "Email: " . ($cleanEmail !== '' ? $cleanEmail : 'Not provided') . "\n";
$body .= "Preferred Code: {$cleanCode}\n";
$body .= "Message: " . ($cleanMessage !== '' ? $cleanMessage : 'No message') . "\n";

$headers = [];
$headers[] = 'From: Kgadi Website <no-reply@kgadidrivingschool.co.za>';
$headers[] = 'Reply-To: ' . ($cleanEmail !== '' ? $cleanEmail : 'kgadidrivingschool@gmail.com');
$headers[] = 'Content-Type: text/plain; charset=UTF-8';

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    header('Location: index.html?status=sent#contact');
    exit;
}

header('Location: index.html?status=error#contact');
exit;
