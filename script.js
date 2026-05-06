const phoneNumber = "2347068439200"; // your WhatsApp number

// ===== DEFAULT BUTTONS =====
const defaultMessage = "Hello, I want to register my business";

document.getElementById("whatsappBtn").href =
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

document.getElementById("floatingWhatsapp").href =
  `https://wa.me/${phoneNumber}?text=${encodeURIComponent("Hello, I need your CAC services")}`;

// SMS (better compatibility)
document.getElementById("smsBtn").href =
  `sms:+${phoneNumber}?body=Hello, I need CAC services`;

// ===== SERVICE BUTTONS =====
function sendWhatsApp(service) {
  const message = `Hello, I am interested in your CAC service: ${service}`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ===== FORM SUBMISSION =====
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("serviceSelect").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !service) {
    alert("Please fill all required fields");
    return;
  }

  const whatsappMessage = 
`Hello, I want to request a CAC service.

Name: ${name}
Phone: ${phone}
Service: ${service}
Message: ${message || "No extra message"}`;

  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(url, "_blank");

  // Reset form after sending
  document.getElementById("contactForm").reset();
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});