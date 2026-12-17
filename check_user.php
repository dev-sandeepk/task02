<?php
header('Content-Type: application/json');

$takenUsernames = ['admin', 'sandeep', 'testuser'];
$takenEmails = ['admin@example.com', 'test@example.com'];

if (isset($_GET['username'])) {
    $username = strtolower(trim($_GET['username']));
    echo json_encode(['exists' => in_array($username, $takenUsernames, true)]);
    exit;
}

if (isset($_GET['email'])) {
    $email = strtolower(trim($_GET['email']));
    echo json_encode(['exists' => in_array($email, $takenEmails, true)]);
    exit;
}

echo json_encode(['exists' => false]);
