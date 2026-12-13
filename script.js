const menu = document.getElementById("menu");
const nav = document.getElementById("navlinks");

menu.addEventListener("click", () => nav.classList.toggle("show"));
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("show"));
});
document.getElementById("year").textContent = new Date().getFullYear();

const samples = {
  prize: {
    message: "Congratulations! You have won a free smartphone. Click the claim link and pay a small delivery fee today.",
    info: "Scam lesson: Unexpected prizes, pressure to act quickly, and fees to claim a reward are warning signs. Do not pay or open unknown links.",
    title: "Fake prize or giveaway",
    advice: "If you did not enter a verified competition, treat unexpected prize messages cautiously. Check the organizer through its official website or verified contact details."
  },
  job: {
    message: "Earn Rs. 10,000 every day from home! No experience needed. Pay a registration fee now to secure your job.",
    info: "Scam lesson: Unrealistic earnings and upfront registration fees can be signs of a fake job offer.",
    title: "Fake job offer",
    advice: "Research the company independently. Do not pay to get a job or share identity and banking details with an unverified recruiter."
  },
  account: {
    message: "Your WhatsApp account will be suspended today. Verify your account immediately using this link.",
    info: "Scam lesson: Threats of account closure combined with urgency and an unexpected link are suspicious.",
    title: "Fake account verification",
    advice: "Do not use the message link. Open the official app yourself and check account notices there. Never enter your password or codes on an unknown page."
  },
  otp: {
    message: "I am from support. Please send me the 6-digit verification code you just received to confirm your account.",
    info: "Scam lesson: A request to share an OTP or verification code is a major warning sign.",
    title: "OTP / verification code request",
    advice: "Never share an OTP, PIN, or verification code with anyone. A code can allow someone else to access your account."
  },
  bank: {
    message: "ALERT: Your bank account is temporarily blocked. Update your details immediately through this link to avoid permanent suspension.",
    info: "Scam lesson: Fake bank alerts often use fear, urgency, and links to collect sensitive details.",
    title: "Fake bank alert",
    advice: "Do not click the link or enter banking information. Contact your bank using the number on your bank card or its official website."
  },
  payment: {
    message: "Hi, I changed my number. I urgently need money. Please transfer it now and I will explain later.",
    info: "Scam lesson: Someone may impersonate a friend or relative and create urgency to make you send money.",
    title: "Emergency money request",
    advice: "Call the person on a number you already know, or verify in person. Do not transfer money based only on a chat message."
  }
};

const sampleSelect = document.getElementById("sampleSelect");
const messageBox = document.getElementById("message");
const sampleInfo = document.getElementById("sampleInfo");
const result = document.getElementById("result");

document.getElementById("loadSampleBtn").addEventListener("click", () => {
  const sample = samples[sampleSelect.value];
  if (!sample) {
    sampleInfo.textContent = "Please choose one of the sample types first.";
    return;
  }
  messageBox.value = sample.message;
  sampleInfo.textContent = sample.info;
  result.innerHTML = '<div class="result-icon">📘</div><h3>Sample loaded</h3><p>Now select “Check warning signs” to see what makes this message suspicious and how to stay safe.</p>';
});

const rules = [
  { words: ["urgent", "immediately", "act now", "today", "within 24 hours", "suspended"], label: "Urgent or pressure-based language" },
  { words: ["won", "winner", "prize", "lottery", "giveaway", "congratulations", "free smartphone"], label: "Unexpected prize or reward" },
  { words: ["otp", "password", "pin", "verification code", "6-digit", "bank details", "update your details"], label: "Request for private or account information" },
  { words: ["click", "claim link", "verify your account", "http://", "https://", "bit.ly", "link"], label: "Unexpected link or account-verification request" },
  { words: ["send money", "payment", "fee", "transfer", "registration fee", "delivery fee", "invest", "guaranteed profit"], label: "Money request, upfront fee, or financial promise" },
  { words: ["changed my number", "support", "account will be suspended", "blocked"], label: "Possible impersonation or account-threat tactic" }
];

function addTextElement(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.appendChild(element);
  return element;
}

document.getElementById("checkBtn").addEventListener("click", () => {
  const value = messageBox.value.trim();
  result.replaceChildren();

  if (!value) {
    addTextElement(result, "div", "✍️", "result-icon");
    addTextElement(result, "h3", "Enter a sample message");
    addTextElement(result, "p", "Choose a sample above or paste a message to review possible warning signs.");
    return;
  }

  const lowerValue = value.toLowerCase();
  const found = rules.filter(rule => rule.words.some(word => lowerValue.includes(word)));
  const selectedSample = samples[sampleSelect.value];
  const isLoadedSample = selectedSample && value === selectedSample.message;

  if (found.length) {
    addTextElement(result, "div", "⚠️", "result-icon");
    addTextElement(result, "h3", "Warning signs found");
    addTextElement(result, "p", "This text contains " + found.length + " possible warning pattern(s):");

    const list = document.createElement("ul");
    list.style.color = "#f4fff9";
    list.style.paddingLeft = "20px";
    found.forEach(rule => addTextElement(list, "li", rule.label));
    result.appendChild(list);

    if (isLoadedSample) {
      addTextElement(result, "h4", selectedSample.title);
      addTextElement(result, "p", selectedSample.advice);
    } else {
      addTextElement(result, "p", "Pause and verify the sender through a separate, trusted channel. Never share OTPs, passwords, or banking details.");
    }
    addTextElement(result, "p", "This educational checker uses selected keywords. A warning is not proof of fraud, and no warning does not prove a message is safe.", "small");
  } else {
    addTextElement(result, "div", "🔎", "result-icon");
    addTextElement(result, "h3", "No selected keywords found");
    addTextElement(result, "p", "That does not mean the message is safe. Scams can use many different words and methods. Verify the sender and context independently.");
  }
});
