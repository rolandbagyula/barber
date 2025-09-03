<?php
header('Content-Type: application/json');

// Check if the request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Get form data
$name = filter_input(INPUT_POST, 'name', FILTER_SANITIZE_STRING);
$email = filter_input(INPUT_POST, 'email', FILTER_SANITIZE_EMAIL);
$phone = filter_input(INPUT_POST, 'phone', FILTER_SANITIZE_STRING);
$service = filter_input(INPUT_POST, 'service', FILTER_SANITIZE_STRING);
$date = filter_input(INPUT_POST, 'date', FILTER_SANITIZE_STRING);
$time = filter_input(INPUT_POST, 'time', FILTER_SANITIZE_STRING);
$notes = filter_input(INPUT_POST, 'notes', FILTER_SANITIZE_STRING);

// Validate required fields
if (empty($name) || empty($email) || empty($phone) || empty($service) || empty($date) || empty($time)) {
    http_response_code(400); // Bad Request
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid email address']);
    exit;
}

// Email configuration
$to = 'your-email@example.com'; // Replace with your email address
$subject = 'New Booking Request from ' . $name;

// Email body
$email_body = "You have received a new booking request from your website.\n\n";
$email_body .= "Name: $name\n";
$email_body .= "Email: $email\n";
$email_body .= "Phone: $phone\n";
$email_body .= "Service: $service\n";
$email_body .= "Date: $date\n";
$email_body .= "Time: $time\n";
$email_body .= "Additional Notes: " . ($notes ?: 'None') . "\n";

// Email headers
$headers = "From: $name <$email>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email
$mail_sent = mail($to, $subject, $email_body, $headers);

if ($mail_sent) {
    // Here you might want to save the booking to a database as well
    // For example: saveToDatabase($name, $email, $phone, $service, $date, $time, $notes);
    
    // Send confirmation email to the client
    $client_subject = 'Your Booking Confirmation';
    $client_message = "Dear $name,\n\n";
    $client_message .= "Thank you for booking with us! Here are your appointment details:\n\n";
    $client_message .= "Service: $service\n";
    $client_message .= "Date: $date\n";
    $client_message .= "Time: $time\n\n";
    $client_message .= "We look forward to seeing you! If you need to reschedule or have any questions, please contact us.\n\n";
    $client_message .= "Best regards,\nElite Cuts";
    
    $client_headers = "From: Elite Cuts <noreply@elitecuts.com>\r\n";
    $client_headers .= "Reply-To: your-email@example.com\r\n";
    
    // Send confirmation email
    mail($email, $client_subject, $client_message, $client_headers);
    
    echo json_encode(['success' => true, 'message' => 'Your booking has been received. We\'ll contact you shortly to confirm.']);
} else {
    http_response_code(500); // Internal Server Error
    echo json_encode(['success' => false, 'message' => 'Failed to send booking request. Please try again later.']);
}
?>
