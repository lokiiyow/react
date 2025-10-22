<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// connect to database
$conn = new mysqli("localhost", "root", "", "kapihan_db");

if ($conn->connect_error) {
  echo json_encode(["error" => "Database connection failed: " . $conn->connect_error]);
  exit();
}

$sql = "SELECT id, name, email, address, item, quantity, total, payment_method FROM orders";
$result = $conn->query($sql);

if (!$result) {
  echo json_encode(["error" => "Query failed: " . $conn->error]);
  exit();
}

$orders = [];
while ($row = $result->fetch_assoc()) {
  $orders[] = $row;
}

echo json_encode($orders);
$conn->close();
?>
