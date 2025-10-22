<?php
$host = "localhost";
$user = "root";
$password = "";
$database = "kapihan_db";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die(json_encode(["error" => "❌ Database connection failed: " . $conn->connect_error]));
}

header("Content-Type: application/json; charset=UTF-8");
?>
