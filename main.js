// ===== MENTAL AI COMPANION - MAIN JAVASCRIPT =====

// --- NAVBAR SCROLL EFFECT ---
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 30) {
    navbar.style.background = 'rgba(5,11,20,0.97)';
  } else {
    navbar.style.background = 'rgba(5,11,20,0.85)';
  }
});

// --- SCROLL REVEAL ANIMATION ---
const revealElements = document.querySelectorAll(
  '.feature-card, .testimonial-card, .value-item, .team-card, .tech-item, .faq-item, .why-card'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeUp 0.6s ease ${i * 0.05}s both`;
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  revealObserver.observe(el);
});

// ===== AI CHAT FUNCTIONALITY (DISABLED - DEMO MODE) =====

const SYSTEM_PROMPT = `Demo mode active`;

let conversationHistory = [];
let isTyping = false;

// 🔴 DISABLED FUNCTION
function sendMessage() {
  return; // Chat is disabled in demo mode
}

// (Kept for structure — not used but safe to keep)
function addMessage(text, sender) {
  const messagesContainer = document.getElementById('chatMessages');
  if (!messagesContainer) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = `msg ${sender === 'ai' ? 'ai-msg' : 'user-msg'}`;

  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'msg-avatar';
  avatarDiv.textContent = sender === 'ai' ? '✦' : '👤';

  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'msg-bubble';
  bubbleDiv.textContent = text;

  msgDiv.appendChild(avatarDiv);
  msgDiv.appendChild(bubbleDiv);
  messagesContainer.appendChild(msgDiv);
}

function showTypingIndicator() {
  return; // disabled
}

function removeTypingIndicator() {
  return; // disabled
}