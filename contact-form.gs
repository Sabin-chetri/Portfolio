const OWNER_EMAIL = "sabinkarki869@gmail.com";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const name = String(data.name || "").trim().slice(0, 200);
    const email = String(data.email || "").trim().slice(0, 200);
    const subject = String(data.subject || "New message").trim().slice(0, 200);
    const message = String(data.message || "").trim().slice(0, 5000);

    if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return response({ success: false, message: "Please fill all fields with a valid email." });
    }

    const body =
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Subject: " + subject + "\n\n" +
      message;

    MailApp.sendEmail({
      to: OWNER_EMAIL,
      subject: "Portfolio contact: " + subject,
      replyTo: email,
      name: "Portfolio Contact Form",
      body: body,
    });

    return response({ success: true, message: "Message sent successfully!" });
  } catch (err) {
    return response({ success: false, message: "Could not send message. Please try again." });
  }
}

function doGet() {
  return response({ success: true, message: "Contact endpoint is running." });
}

function authorize() {
  MailApp.sendEmail(OWNER_EMAIL, "Portfolio form setup", "Authorization successful. Your contact form can now send email.");
}

function response(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
