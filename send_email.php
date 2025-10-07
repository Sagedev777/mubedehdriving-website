<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $to = "headoffice@omubedhe.com"; // ✅ Replace with your real email
    $subject = "New Driving School Registration";

    $body = "New Registration:\n\n";
    $body .= "Full Name: " . $_POST['full_name'] . "\n";
    $body .= "Phone Number: " . $_POST['phone_number'] . "\n";
    $body .= "Location: " . $_POST['location'] . "\n";
    $body .= "Course Type: " . $_POST['course_type'] . "\n";
    $body .= "Preferred Start Date: " . $_POST['preferred_start_date'] . "\n";

    $headers = "From: no-reply@mubedhedrivingschool.com";

    if (mail($to, $subject, $body, $headers)) {
        echo "<!DOCTYPE html>
        <html>
        <head>
            <meta http-equiv='refresh' content='2;url=index.html'>
            <title>Registration Successful</title>
            <style>
                body {
                    background-color: #f8f9fa;
                    font-family: Arial, sans-serif;
                    text-align: center;
                    padding-top: 100px;
                }
                .message {
                    background: #fff;
                    padding: 40px;
                    margin: auto;
                    max-width: 500px;
                    box-shadow: 0 0 10px rgba(0,0,0,0.1);
                    border-radius: 8px;
                }
                .message h2 {
                    color: #28a745;
                }
                .message p {
                    margin-top: 15px;
                    color: #555;
                }
            </style>
        </head>
        <body>
            <div class='message'>
                <h2>✅ Registration Successful!</h2>
                <p>Thank you for registering with Mubedhe Driving School.<br>
                We will contact you within 2 hours.<br>
                Redirecting back now...</p>
            </div>
        </body>
        </html>";
    } else {
        echo "❌ Failed to send email. Please check your server's mail configuration.";
    }
} else {
    echo "❌ Invalid request.";
}
?>
