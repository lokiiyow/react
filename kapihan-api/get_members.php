<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET");
header("Content-Type: application/json");

$servername = "localhost";
$username = "root";
$password = "";
$dbname = "kapihan_db";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
  echo json_encode(["error" => "Database connection failed."]);
  exit;
}

// ✅ Correct column names based on your save_order.php
$sql = "SELECT id, name, email, address, order_item, quantity, total_price 
        FROM members 
        ORDER BY id DESC";

$result = $conn->query($sql);

$orders = [];

if ($result && $result->num_rows > 0) {
  while ($row = $result->fetch_assoc()) {
    $orders[] = $row;
  }
}

echo json_encode($orders);

$conn->close();
?>
