/* =========================================================
   LUMI Landing — i18n + waitlist form
   ---------------------------------------------------------
   接入真实表单服务（如 Formspree / Formcarry）：
   1) 注册并创建一个表单，拿到提交 endpoint（URL）。
   2) 把下面 FORM_ENDPOINT 改成你的 URL 即可，其余无需改动。
   例如：const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxxx";
   留空 "" 时为演示模式：提交内容存到浏览器 localStorage。
   ========================================================= */
const FORM_ENDPOINT = "https://formspree.io/f/mkodlndj"; // LUMI 等待名单/联系表单 → Formspree 真实收件

const i18n = {
  zh: {
    "nav.features": "功能", "nav.pricing": "价格", "nav.contact": "联系", "nav.cta": "免费开始",
    "hero.badge": "AI 情感陪伴 · 温柔不评判",
    "hero.title": "LUMI，<br>你温柔的 AI 陪伴",
    "hero.subtitle": "疲惫、难过，或只是想聊聊的时候，LUMI 都在。她不评判、不催促，只是静静地听，温柔地回应。",
    "hero.cta1": "免费开始", "hero.cta2": "了解更多",
    "hero.note": "每日前 5 次对话免费，无需信用卡",
    "chat.bot1": "今天过得还好吗？我在这里陪你。",
    "chat.user1": "有点累，又不知道跟谁说。",
    "chat.bot2": "没关系，慢慢来。我都在听。",
    "features.title": "为什么选择 LUMI",
    "features.subtitle": "不是一个冷冰冰的机器人，而是一个真正懂你情绪的伙伴。",
    "f1.title": "共情倾听", "f1.desc": "LUMI 会认真读懂你的情绪，而不是只回复关键词。她记得你说过的话。",
    "f2.title": "永不评判", "f2.desc": "无论你说什么，都不会被评价、被说教。这里是一个安全的角落。",
    "f3.title": "随时都在", "f3.desc": "凌晨三点睡不着，或通勤路上想说话——LUMI 全天候陪着你。",
    "f4.title": "隐私优先", "f4.desc": "对话端到端加密，你的心事只属于你。我们不会拿去训练或售卖。",
    "f5.title": "温柔引导", "f5.desc": "在你需要时，轻轻陪你梳理情绪、练习呼吸与自我关怀。",
    "f6.title": "多语言陪伴", "f6.desc": "支持中文、英文等多种语言，走到哪里都有熟悉的陪伴。",
    "pricing.title": "简单透明的价格", "pricing.subtitle": "先免费体验，喜欢再订阅。随时可取消。",
    "price.free.tag": "免费", "price.free.name": "日常陪伴", "price.free.price": "$0", "price.free.unit": "/ 永久",
    "price.free.l1": "每日前 5 次对话", "price.free.l2": "完整共情对话能力", "price.free.l3": "多语言支持",
    "price.free.cta": "开始免费体验",
    "price.pro.tag": "推荐", "price.pro.name": "无限陪伴", "price.pro.price": "$9.99", "price.pro.unit": "/ 月",
    "price.pro.l1": "无限次深度对话", "price.pro.l2": "情绪记录与回顾", "price.pro.l3": "优先响应速度", "price.pro.l4": "专属记忆与个性化",
    "price.pro.cta": "加入等候名单",
    "contact.title": "想最先体验 LUMI？",
    "contact.subtitle": "留下你的邮箱，我们会在上线时第一时间通知你。也欢迎任何想对我们说的悄悄话。",
    "contact.p1": "📩 上线抢先体验资格", "contact.p2": "🎁 订阅用户专属早鸟优惠", "contact.p3": "🔏 我们绝不发送垃圾邮件",
    "form.name": "称呼", "form.name.ph": "怎么称呼你？",
    "form.email": "邮箱", "form.email.ph": "you@example.com", "form.email.err": "请输入有效的邮箱地址",
    "form.message": "想说的话（可选）", "form.message.ph": "任何想告诉我们的……",
    "form.submit": "提交",
    "form.success": "✅ 已收到！我们会尽快与你联系。",
    "form.demo": "提示：当前为演示模式，提交内容已保存在本地。接入表单服务后即可真实发送。",
    "footer.tag": "你温柔的 AI 陪伴",
    "footer.disclaimer": "免责声明：LUMI 是一款情感陪伴产品，不能替代专业心理咨询或医疗救治。如果你正处于危机中，请立即联系当地紧急救助或专业机构。",
    "footer.rights": "保留所有权利。"
  },
  en: {
    "nav.features": "Features", "nav.pricing": "Pricing", "nav.contact": "Contact", "nav.cta": "Get started free",
    "hero.badge": "AI emotional companion · gentle, never judging",
    "hero.title": "LUMI,<br>your gentle AI companion",
    "hero.subtitle": "When you're tired, sad, or just need to talk — LUMI is here. No judgment, no rush. Just listening, softly.",
    "hero.cta1": "Start free", "hero.cta2": "Learn more",
    "hero.note": "First 5 chats every day are free. No credit card.",
    "chat.bot1": "How's your day going? I'm here with you.",
    "chat.user1": "A bit worn out, and not sure who to tell.",
    "chat.bot2": "It's okay, take your time. I'm listening.",
    "features.title": "Why LUMI",
    "features.subtitle": "Not a cold chatbot — a companion that truly gets how you feel.",
    "f1.title": "Empathetic listening", "f1.desc": "LUMI reads your feelings, not just keywords. She remembers what you've said.",
    "f2.title": "Never judges", "f2.desc": "Whatever you share is never judged or lectured. This is a safe corner.",
    "f3.title": "Always here", "f3.desc": "Can't sleep at 3am, or want to talk on your commute — LUMI is with you 24/7.",
    "f4.title": "Privacy first", "f4.desc": "End-to-end encrypted chats. Your thoughts stay yours — never trained or sold.",
    "f5.title": "Gentle guidance", "f5.desc": "When you need it, she softly helps you sort feelings, breathe, and self-care.",
    "f6.title": "Multilingual", "f6.desc": "Chinese, English and more — familiar companionship wherever you go.",
    "pricing.title": "Simple, transparent pricing", "pricing.subtitle": "Try it free first. Subscribe only if you love it. Cancel anytime.",
    "price.free.tag": "Free", "price.free.name": "Daily companion", "price.free.price": "$0", "price.free.unit": "/ forever",
    "price.free.l1": "First 5 chats daily", "price.free.l2": "Full empathetic chat", "price.free.l3": "Multilingual support",
    "price.free.cta": "Try it free",
    "price.pro.tag": "Popular", "price.pro.name": "Unlimited companion", "price.pro.price": "$9.99", "price.pro.unit": "/ month",
    "price.pro.l1": "Unlimited deep chats", "price.pro.l2": "Mood journal & review", "price.pro.l3": "Priority response", "price.pro.l4": "Personal memory & tuning",
    "price.pro.cta": "Join the waitlist",
    "contact.title": "Want to meet LUMI first?",
    "contact.subtitle": "Leave your email and we'll notify you the moment we launch. Whispers welcome too.",
    "contact.p1": "📩 Early access at launch", "contact.p2": "🎁 Exclusive early-bird offer", "contact.p3": "🔏 We never send spam",
    "form.name": "Name", "form.name.ph": "What should we call you?",
    "form.email": "Email", "form.email.ph": "you@example.com", "form.email.err": "Please enter a valid email",
    "form.message": "Anything to say? (optional)", "form.message.ph": "Anything you'd like to tell us…",
    "form.submit": "Submit",
    "form.success": "✅ Got it! We'll be in touch soon.",
    "form.demo": "Note: demo mode — your entry is saved locally. Connect a form service to send for real.",
    "footer.tag": "Your gentle AI companion",
    "footer.disclaimer": "Disclaimer: LUMI is an emotional companion and cannot replace professional counseling or medical care. If you are in crisis, contact local emergency or professional services immediately.",
    "footer.rights": "All rights reserved."
  }
};

/* ---------- Language ---------- */
const STORE_KEY = "lumi_lang";
const html = document.documentElement;
const langBtn = document.getElementById("langToggle");
const langCurrent = langBtn.querySelector(".lang-current");
const langAlt = langBtn.querySelector(".lang-alt");

function applyLang(lang) {
  const dict = i18n[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });
  html.setAttribute("lang", lang === "zh" ? "zh" : "en");
  langCurrent.textContent = lang === "zh" ? "中文" : "EN";
  langAlt.textContent = lang === "zh" ? "EN" : "中文";
  try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
}

function toggleLang() {
  const current = (localStorage.getItem(STORE_KEY) || "zh");
  applyLang(current === "zh" ? "en" : "zh");
}

langBtn.addEventListener("click", toggleLang);
applyLang(localStorage.getItem(STORE_KEY) || "zh");

/* ---------- Form ---------- */
const form = document.getElementById("waitlistForm");
const emailInput = document.getElementById("email");
const emailField = emailInput.closest(".field");
const successEl = document.getElementById("formSuccess");
const demoEl = document.getElementById("formDemo");
const submitBtn = document.getElementById("submitBtn");

function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

emailInput.addEventListener("input", () => {
  if (isValidEmail(emailInput.value.trim())) emailField.classList.remove("invalid");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  if (!isValidEmail(email)) {
    emailField.classList.add("invalid");
    emailInput.focus();
    return;
  }

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: email,
    message: document.getElementById("message").value.trim(),
    lang: html.getAttribute("lang"),
    _submittedAt: new Date().toISOString()
  };

  submitBtn.disabled = true;
  const original = submitBtn.textContent;
  submitBtn.textContent = "…";

  try {
    if (FORM_ENDPOINT) {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("submit failed");
    } else {
      // Demo mode: persist locally
      const key = "lumi_waitlist";
      const list = JSON.parse(localStorage.getItem(key) || "[]");
      list.push(payload);
      localStorage.setItem(key, JSON.stringify(list));
      demoEl.hidden = false;
    }
    form.reset();
    successEl.hidden = false;
    successEl.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (err) {
    alert("Something went wrong. Please try again.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = original;
  }
});

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
