const questCards = document.querySelectorAll(".quest-card");
const questCount = document.querySelector("#quest-count");
const questReward = document.querySelector("#quest-reward");

if (questCards.length && questCount && questReward) {
  const found = new Set();
  questCards.forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.quest;
      const isOpen = card.getAttribute("aria-expanded") === "true";
      card.setAttribute("aria-expanded", String(!isOpen));
      if (!isOpen) found.add(key);
      questCount.textContent = `${found.size} / ${questCards.length} found`;
      questReward.hidden = found.size !== questCards.length;
    });
  });
}

const homeQuiz = document.querySelector("#home-quiz");
if (homeQuiz) {
  const options = homeQuiz.querySelectorAll(".challenge-option");
  const feedback = homeQuiz.querySelector("#challenge-feedback");
  const reward = homeQuiz.querySelector("#challenge-reward");
  const reset = homeQuiz.querySelector("#reset-home-quiz");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const correct = option.dataset.answer === "ai";
      options.forEach((item) => {
        item.classList.remove("is-correct", "is-incorrect");
        item.setAttribute("aria-pressed", String(item === option));
      });
      option.classList.add(correct ? "is-correct" : "is-incorrect");
      feedback.textContent = correct
        ? "That’s right—I hope to become an AI specialist!"
        : "Not quite. Try another answer!";
      reward.hidden = !correct;
      reset.hidden = !correct;
      options.forEach((item) => { item.disabled = correct; });
    });
  });

  reset.addEventListener("click", () => {
    options.forEach((option) => {
      option.disabled = false;
      option.setAttribute("aria-pressed", "false");
      option.classList.remove("is-correct", "is-incorrect");
    });
    feedback.textContent = "Choose an answer to start.";
    reward.hidden = true;
    reset.hidden = true;
  });
}

const contactTopics = document.querySelectorAll(".contact-topic");
const messageStarter = document.querySelector("#message-starter");
const messageStarterText = document.querySelector("#message-starter-text");
const copyMessageStarter = document.querySelector("#copy-message-starter");
const copyStatus = document.querySelector("#copy-status");
const contactReward = document.querySelector("#contact-reward");

if (contactTopics.length && messageStarter && messageStarterText && copyMessageStarter && copyStatus && contactReward) {
  const starters = {
    projects: "Hi Omar! I saw your projects and wanted to ask you about…",
    learning: "Hi Omar! I’m also interested in learning about IT, AI, or languages. What are you exploring lately?",
    hello: "Hi Omar! I visited your portfolio and wanted to say hello!"
  };

  contactTopics.forEach((topic) => {
    topic.addEventListener("click", () => {
      contactTopics.forEach((item) => {
        const selected = item === topic;
        item.setAttribute("aria-pressed", String(selected));
        item.classList.toggle("is-selected", selected);
      });
      messageStarterText.textContent = starters[topic.dataset.topic];
      messageStarter.hidden = false;
      contactReward.hidden = false;
      copyStatus.textContent = "Friendly Hello badge unlocked! Copy this starter if you’d like to use it.";
    });
  });

  copyMessageStarter.addEventListener("click", async () => {
    if (!navigator.clipboard) {
      copyStatus.textContent = "Clipboard access isn’t available here. Select and copy the message above.";
      return;
    }

    try {
      await navigator.clipboard.writeText(messageStarterText.textContent);
      copyStatus.textContent = "Copied! Paste the message into your preferred contact method.";
    } catch (error) {
      copyStatus.textContent = "Could not copy automatically. Select and copy the message above.";
    }
  });
}

const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");
if (contactForm && contactFormStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const senderName = contactForm.querySelector("#sender-name").value.trim();
    const senderEmail = contactForm.querySelector("#sender-email").value.trim();
    const message = contactForm.querySelector("#sender-message").value.trim();
    const subject = `Portfolio message from ${senderName}`;
    const body = `From: ${senderName}\nReply to: ${senderEmail}\n\n${message}`;
    const mailto = `mailto:omusayev27834@ada.edu.az?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    contactFormStatus.textContent = "Your email app should open with the message ready. If it doesn’t, email Omar directly at omusayev27834@ada.edu.az.";
  });
}
