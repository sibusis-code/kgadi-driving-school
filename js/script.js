const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotWindow = document.getElementById("chatbotWindow");
const chatbotClose = document.getElementById("chatbotClose");
const chatbotForm = document.getElementById("chatbotForm");
const chatbotInput = document.getElementById("chatbotInput");
const chatbotBody = document.getElementById("chatbotBody");
const quickQuestionButtons = document.querySelectorAll(".quick-question");
const formStatus = document.getElementById("formStatus");
const menuToggle = document.getElementById("menuToggle");
const primaryNavMenu = document.getElementById("primaryNavMenu");

if (formStatus) {
  const params = new URLSearchParams(window.location.search);
  const status = params.get("status");

  if (status === "sent") {
    formStatus.textContent = "Thank you. Your booking request has been sent successfully.";
    formStatus.classList.add("success");
  } else if (status === "error") {
    formStatus.textContent = "We could not send your request now. Please call or WhatsApp us directly.";
    formStatus.classList.add("error");
  }
}

if (menuToggle && primaryNavMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNavMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  primaryNavMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 980) {
        primaryNavMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function appendMessage(text, fromUser = false) {
  const message = document.createElement("div");
  message.className = fromUser ? "user-message" : "bot-message";
  message.textContent = text;
  chatbotBody.appendChild(message);
  chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

function handleUserMessage(message) {
  const trimmed = message.trim();
  if (!trimmed) {
    return;
  }

  appendMessage(trimmed, true);

  const reply = getBotReply(trimmed);
  window.setTimeout(() => {
    appendMessage(reply);
  }, 280);
}

function getBotReply(message) {
  const text = message.toLowerCase();

  if (text.includes("price") || text.includes("cost") || text.includes("fees")) {
    return "Our package prices are: Code 8 - R5500 (12 lessons), Code 10 - R5000 (10 lessons), Code 14 - R10 000 (10 lessons).";
  }

  if (text.includes("code 8") || text.includes("code8")) {
    return "Code 8 package is R5500 for 12 lessons. We can assist with booking and preparation.";
  }

  if (text.includes("code 10") || text.includes("code10")) {
    return "Code 10 package is R5000 for 10 lessons. Contact us to reserve your training slots.";
  }

  if (text.includes("code 14") || text.includes("code14") || text.includes("truck")) {
    return "Code 14 package is R10 000 for 10 lessons. We also provide practical support for test readiness.";
  }

  if (text.includes("service") || text.includes("offer") || text.includes("help")) {
    return "We assist with learner licenses, driver licenses, renewals, PDP applications and traffic register applications.";
  }

  if (text.includes("contact") || text.includes("phone") || text.includes("call")) {
    return "You can call 073 924 0910 or 072 768 7476. You can also email kgadidrivingschool@gmail.com.";
  }

  if (text.includes("address") || text.includes("location") || text.includes("where")) {
    return "We are located at 7252 Makhuduthamaga Street, Diepsloot Ext 10 (Neo's Tarven opposite Diepsloot Mall and Chuma Mall).";
  }

  if (text.includes("payment") || text.includes("cash")) {
    return "No cash payments are accepted on-site. Accepted payment methods are bank deposit, speedpoint or immediate EFT.";
  }

  if (text.includes("book") || text.includes("lesson") || text.includes("start")) {
    return "Great. You can call or WhatsApp us on 073 924 0910 to book your lessons quickly.";
  }

  return "Thanks for your message. I can help with prices, services, contact details, office location and bookings.";
}

chatbotToggle.addEventListener("click", () => {
  const isHidden = chatbotWindow.hasAttribute("hidden");

  if (isHidden) {
    chatbotWindow.removeAttribute("hidden");
    chatbotToggle.setAttribute("aria-expanded", "true");
    chatbotInput.focus();
  } else {
    chatbotWindow.setAttribute("hidden", "");
    chatbotToggle.setAttribute("aria-expanded", "false");
  }
});

chatbotClose.addEventListener("click", () => {
  chatbotWindow.setAttribute("hidden", "");
  chatbotToggle.setAttribute("aria-expanded", "false");
});

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = chatbotInput.value;
  chatbotInput.value = "";
  handleUserMessage(message);
});

quickQuestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.getAttribute("data-question") || "";
    handleUserMessage(question);
  });
});
