<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

include 'db_connect.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['name'], $data['email'], $data['address'], $data['order_item'], $data['quantity'], $data['total_price'])) {
    echo json_encode(["success" => false, "message" => "Missing fields"]);
    exit;
}

$name = $data['name'];
$email = $data['email'];
$address = $data['address'];
$order_item = $data['order_item'];
$quantity = $data['quantity'];
$total_price = $data['total_price'];

$stmt = $conn->prepare("INSERT INTO orders (name, email, address, order_item, quantity, total_price) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssii", $name, $email, $address, $order_item, $quantity, $total_price);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Order saved successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to save order"]);
}

$stmt->close();
$conn->close();
?>
