// AI Chatbot with Beautiful Card Formatting & Multi-Language Support
(function() {
  // Language configuration
  const languages = {
    'en-IN': { name: 'English (India)', flag: '🇮🇳' },
    'en-US': { name: 'English (US)', flag: '🇺🇸' },
    'hi': { name: 'हिन्दी (Hindi)', flag: '🇮🇳' },
    'ta': { name: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    'te': { name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
    'kn': { name: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
    'ml': { name: 'മലയാളം (Malayalam)', flag: '🇮🇳' },
    'mr': { name: 'मराठी (Marathi)', flag: '🇮🇳' },
    'gu': { name: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
    'bn': { name: 'বাংলা (Bengali)', flag: '🇮🇳' }
  };

  let currentLang = 'en-IN';

  // DOM Elements
  const chatToggle = document.getElementById('chatToggle');
  const chatWindow = document.getElementById('chatWindow');
  const closeChat = document.getElementById('closeChat');
  const chatInput = document.getElementById('chatInput');
  const sendChatBtn = document.getElementById('sendChatBtn');
  const chatMessages = document.getElementById('chatMessages');
  const micBtn = document.getElementById('micBtn');
  const speakToggle = document.getElementById('speakToggle');

  let isSpeaking = false;
  let isListening = false;

  // Translations
  const translations = {
    'en-IN': {
      welcome: 'Hi! I\'m your AI Career Mentor. Ask me about any career - I have information on 60+ roles!',
      thinking: 'Thinking...',
      placeholder: 'Ask about any career...',
      role_header: 'Here is information about',
      fundamentals: 'Fundamentals',
      concepts: 'Core Concepts',
      topics: 'Topics to Learn',
      projects: 'Project Ideas',
      defaultResponses: [
        'Try asking about specific careers like "Data Scientist", "Doctor", or "UX Designer"!',
        'I can tell you about fundamentals, concepts, and projects for any career. What interests you?',
        'Ask me about Technology, Healthcare, Business, Design, Finance, or Law careers!'
      ]
    },
    'hi': {
      welcome: 'नमस्ते! मैं आपका AI करियर मार्गदर्शक हूं। 60+ करियर के बारे में जानकारी के लिए पूछें!',
      thinking: 'सोच रहा हूं...',
      placeholder: 'करियर के बारे में पूछें...',
      role_header: 'के बारे में जानकारी',
      fundamentals: 'मूल बातें',
      concepts: 'मुख्य अवधारणाएं',
      topics: 'सीखने के विषय',
      projects: 'प्रोजेक्ट आइडियाज',
      defaultResponses: [
        '"डेटा साइंटिस्ट", "डॉक्टर" या "UX डिजाइनर" जैसे करियर के बारे में पूछें!'
      ]
    },
    'ta': {
      welcome: 'வணக்கம்! நான் உங்கள் AI தொழில் வழிகாட்டி. 60+ தொழில்கள் பற்றி கேளுங்கள்!',
      thinking: 'நினைக்கிறேன்...',
      placeholder: 'தொழில் பற்றி கேளுங்கள்...',
      role_header: 'பற்றிய தகவல்',
      fundamentals: 'அடிப்படைகள்',
      concepts: 'முக்கிய கருத்துக்கள்',
      topics: 'கற்க வேண்டிய தலைப்புகள்',
      projects: 'திட்ட யோசனைகள்',
      defaultResponses: [
        '"டேட்டா சைன்டிஸ்ட்", "டாக்டர்" அல்லது "UX டிசைனர்" பற்றி கேளுங்கள்!'
      ]
    },
    'te': {
      welcome: 'నమస్కారం! నేను మీ AI కెరీర్ మార్గదర్శకుడిని. 60+ కెరీర్‌ల గురించి అడగండి!',
      thinking: 'ఆలోచిస్తున్నాను...',
      placeholder: 'కెరీర్ గురించి అడగండి...',
      role_header: 'గురించి समాచारం',
      fundamentals: 'प్రాథमिकాंश',
      concepts: 'पृధాన భావनల',
      topics: 'नेర్చుకోవలసిన విషय',
      projects: 'प्रॉజెక्ट్ ఐడియాస్',
      defaultResponses: []
    },
    'kn': {
      welcome: 'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ AI ವೃತ್ತಿ ಮಾರ್ಗದರ್ಶಿ. 60+ ವೃತ್ತಿಗಳ ಬಗ್ಗೆ ಕೇಳಿ!',
      thinking: 'ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ...',
      placeholder: 'ವೃತ್ತಿಯ ಬಗ್ಗೆ ಕೇಳಿ...',
      role_header: 'ಕುರಿತು ಮಾಹಿತಿ',
      fundamentals: 'ಮೂಲಭೂತ ಅಂಶಗಳು',
      concepts: 'ಪ್ರಮುಖ ಪರಿಕಲ್ಪನೆಗಳು',
      topics: 'ಕಲಿಯಬೇಕಾದ ವಿಷಯಗಳು',
      projects: 'ಪ್ರಾಜೆಕ್ಟ್ ಐಡಿಯಾಸ್',
      defaultResponses: []
    },
    'ml': {
      welcome: 'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ AI കരിയർ ഗൈഡ് ആണ്. 60+ കരിയറുകളെക്കുറിച്ച് ചോദിക്കുക!',
      thinking: 'ചിന്തിക്കുന്നു...',
      placeholder: 'കരിയറിനെക്കുറിച്ച് ചോദിക്കുക...',
      role_header: 'നെക്കുറിച്ചുള്ള വിവരങ്ങൾ',
      fundamentals: 'അടിസ്ഥാനകാര്യങ്ങൾ',
      concepts: 'പ്രധാന ആശയങ്ങൾ',
      topics: 'പഠിക്കേണ്ട വിഷയങ്ങൾ',
      projects: 'പ്രോജക്ട് ഐഡിയകൾ',
      defaultResponses: []
    },
    'mr': {
      welcome: 'नमस्कार! मी तुमचा AI करियर मार्गदर्शक आहे. 60+ करियरबद्दल विचारा!',
      thinking: 'विचार करतोय...',
      placeholder: 'करियरबद्दल विचारा...',
      role_header: 'बद्दल माहिती',
      fundamentals: 'मूलभूत गोष्टी',
      concepts: 'मुख्य संकल्पना',
      topics: 'शिकण्यासाठी विषय',
      projects: 'प्रकल्प कल्पना',
      defaultResponses: []
    },
    'gu': {
      welcome: 'નમસ્તે! હું તમારો AI કરિયર માર્ગદર્શક છું. 60+ કરિયર વિશે પૂછો!',
      thinking: 'વિચાર કરું છું...',
      placeholder: 'કરિયર વિશે પૂછો...',
      role_header: 'વિશે માહિતી',
      fundamentals: 'મૂળભૂત બાબતો',
      concepts: 'મુખ્ય વિભાવનાઓ',
      topics: 'શીખવાના વિષયો',
      projects: 'પ્રોજેક્ટ આઈડિયાઝ',
      defaultResponses: []
    },
    'bn': {
      welcome: 'নমস্কার! আমি আপনার AI ক্যারিয়ার গাইড। 60+ ক্যারিয়ার সম্পর্কে জানতে চান?',
      thinking: 'ভাবছি...',
      placeholder: 'ক্যারিয়ার সম্পর্কে জিজ্ঞাসা করুন...',
      role_header: 'সম্পর্কে তথ্য',
      fundamentals: 'মৌলিক বিষয়',
      concepts: 'মূল ধারণা',
      topics: 'শেখার বিষয়',
      projects: 'প্রকল্প আইডিয়া',
      defaultResponses: []
    }
  };

  // Helper to get translation
  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) 
      || translations['en-IN'][key] || key;
  }

  // Get roles from global scope
  const roles = window.roles || [];

  // Build role lookup
  const roleMap = new Map();
  roles.forEach(role => {
    roleMap.set(role.name.toLowerCase(), role);
    roleMap.set(role.id.toLowerCase(), role);
  });

  // ---------- UI Functions ----------
  function addLanguageSelector() {
    const chatHeader = document.querySelector('.chat-header');
    if (!chatHeader) return;
    if (document.getElementById('langSelector')) return;

    const langSelector = document.createElement('select');
    langSelector.id = 'langSelector';
    langSelector.className = 'lang-selector';
    langSelector.style.cssText = 'background:rgba(255,255,255,0.2);border:none;color:white;padding:5px 10px;border-radius:15px;font-size:0.8rem;cursor:pointer;margin-left:10px;';

    Object.keys(languages).forEach(code => {
      const option = document.createElement('option');
      option.value = code;
      option.text = languages[code].flag + ' ' + languages[code].name;
      if (code === currentLang) option.selected = true;
      langSelector.appendChild(option);
    });

    langSelector.addEventListener('change', function() {
      currentLang = this.value;
      updateWelcomeMessage();
    });

    chatHeader.appendChild(langSelector);
  }

  function updateWelcomeMessage() {
    const firstBotMessage = chatMessages.querySelector('.bot-message');
    if (firstBotMessage) {
      firstBotMessage.querySelector('p').textContent = t('welcome');
    }
    if (chatInput) {
      chatInput.placeholder = t('placeholder');
    }
  }

  function getVoiceLang() {
    const langMap = {
      'en-IN': 'en-IN', 'en-US': 'en-US', 'hi': 'hi-IN',
      'ta': 'ta-IN', 'te': 'te-IN', 'kn': 'kn-IN',
      'ml': 'ml-IN', 'mr': 'mr-IN', 'gu': 'gu-IN', 'bn': 'bn-IN'
    };
    return langMap[currentLang] || 'en-IN';
  }

  // ---------- Enhanced Message Formatting ----------
  function addMessage(sender, text, isFormatted = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = sender === 'user' ? 'message user-message' : 'message bot-message';
    
    if (sender === 'bot') {
      if (isFormatted) {
        messageDiv.innerHTML = '<div class="bot-message-content"><i class="fas fa-robot"></i>' + text + '</div>';
      } else {
        messageDiv.innerHTML = '<i class="fas fa-robot"></i><p>' + text + '</p>';
      }
    } else {
      messageDiv.innerHTML = '<p>' + text + '</p>';
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<i class="fas fa-robot"></i><p>' + t('thinking') + '</p>';
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function removeTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
  }

  // ---------- Format Role Response as Beautiful Card ----------
  function formatRoleResponse(role) {
    const fundamentalsTitle = t('fundamentals');
    const conceptsTitle = t('concepts');
    const topicsTitle = t('topics');
    const projectsTitle = t('projects');
    const roleHeader = t('role_header');
    
    let html = `
      <div class="role-card">
        <div class="role-card-header">
          <h4>${roleHeader} <span class="role-name">${role.name}</span></h4>
        </div>
        <div class="role-card-content">
    `;
    
    // Fundamentals section - show first 4
    if (role.fundamentals && role.fundamentals.length > 0) {
      html += `<div class="role-section">
        <div class="section-title"><i class="fas fa-seedling"></i> ${fundamentalsTitle}</div>
        <div class="section-items">`;
      
      const fundamentalsToShow = role.fundamentals.slice(0, 4);
      fundamentalsToShow.forEach(item => {
        const cleanItem = item.replace(/^[•\-\*\s]+/, '').trim();
        html += `<span class="item">${cleanItem}</span>`;
      });
      
      html += `</div></div>`;
    }
    
    // Core Concepts section - show first 3
    if (role.concepts && role.concepts.length > 0) {
      html += `<div class="role-section">
        <div class="section-title"><i class="fas fa-lightbulb"></i> ${conceptsTitle}</div>
        <div class="section-items">`;
      
      const conceptsToShow = role.concepts.slice(0, 3);
      conceptsToShow.forEach(item => {
        const cleanItem = item.replace(/^[•\-\*\s]+/, '').trim();
        html += `<span class="item">${cleanItem}</span>`;
      });
      
      html += `</div></div>`;
    }
    
    // Projects section - show first 2
    if (role.projects && role.projects.length > 0) {
      html += `<div class="role-section">
        <div class="section-title"><i class="fas fa-rocket"></i> ${projectsTitle}</div>
        <div class="section-items">`;
      
      const projectsToShow = role.projects.slice(0, 2);
      projectsToShow.forEach(item => {
        const cleanItem = item.replace(/^[•\-\*\s]+/, '').trim();
        html += `<span class="item">${cleanItem}</span>`;
      });
      
      html += `</div></div>`;
    }
    
    html += `
        </div>
      </div>
    `;
    
    return html;
  }

  // ---------- Generate Response ----------
  function generateResponse(userMessage) {
    const msg = userMessage.toLowerCase().trim();
    
    // Check for greetings
    if (msg.match(/^(hi|hello|hey|hola|नमस्ते|வணக்கம்|ನಮಸ್ಕಾರ)/i)) {
      return { text: t('welcome'), formatted: false };
    }
    
    // Try to find matching role
    let matchedRole = null;
    
    // Direct match by name
    for (let [key, role] of roleMap.entries()) {
      if (msg.includes(key)) {
        matchedRole = role;
        break;
      }
    }
    
    // Partial match
    if (!matchedRole) {
      for (let role of roles) {
        const roleNameLower = role.name.toLowerCase();
        if (msg.includes(roleNameLower) || 
            roleNameLower.split(' ').some(word => word.length > 3 && msg.includes(word))) {
          matchedRole = role;
          break;
        }
      }
    }
    
    if (matchedRole) {
      return { text: formatRoleResponse(matchedRole), formatted: true };
    }
    
    // Handle general queries
    if (msg.includes('thank')) {
      return { text: "You're welcome! Feel free to ask about any other career!", formatted: false };
    }
    
    // Salary query
    if (msg.includes('salary') || msg.includes('pay') || msg.includes('वेतन')) {
      return { text: 'Tech: Developer ₹5-20L, Data Scientist ₹8-25L, AI/ML ₹10-30L. Healthcare: Doctor ₹8-50L, Nurse ₹3-8L. Design: UI/UX ₹4-18L. Finance: Analyst ₹5-20L.', formatted: false };
    }
    
    // Default response
    const defaults = t('defaultResponses');
    const randomDefault = defaults[Math.floor(Math.random() * defaults.length)];
    return { text: randomDefault, formatted: false };
  }

  // ---------- Voice Output ----------
  function speakText(text) {
    if ('speechSynthesis' in window && isSpeaking) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/<[^>]*>/g, ''));
      utterance.lang = getVoiceLang();
      utterance.rate = 1;
      window.speechSynthesis.speak(utterance);
    }
  }

  // ---------- Send Message ----------
  function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addMessage('user', message, false);
    chatInput.value = '';
    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const response = generateResponse(message);
      addMessage('bot', response.text, response.formatted);
      
      if (isSpeaking) {
        speakText(response.text);
      }
    }, 800);
  }

  // ---------- Event Listeners ----------
  if (chatToggle) {
    chatToggle.addEventListener('click', function() {
      chatWindow.classList.remove('chat-hidden');
      chatToggle.style.display = 'none';
    });
  }

  if (closeChat) {
    closeChat.addEventListener('click', function() {
      chatWindow.classList.add('chat-hidden');
      chatToggle.style.display = 'flex';
    });
  }

  if (sendChatBtn) {
    sendChatBtn.addEventListener('click', sendMessage);
  }

  if (chatInput) {
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') sendMessage();
    });
  }

  // Voice input
  if (micBtn) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;

      micBtn.addEventListener('click', function() {
        if (!isListening) {
          recognition.lang = getVoiceLang();
          recognition.start();
          isListening = true;
          micBtn.classList.add('listening');
        }
      });

      recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        chatInput.value = transcript;
        if (event.results[0].isFinal) {
          sendMessage();
        }
      };

      recognition.onend = function() {
        isListening = false;
        micBtn.classList.remove('listening');
      };

      recognition.onerror = function() {
        isListening = false;
        micBtn.classList.remove('listening');
      };
    } else {
      micBtn.style.display = 'none';
    }
  }

  // Voice output toggle
  if (speakToggle) {
    speakToggle.addEventListener('click', function() {
      isSpeaking = !isSpeaking;
      speakToggle.classList.toggle('active', isSpeaking);
      if (!isSpeaking) {
        window.speechSynthesis.cancel();
      }
    });
  }

  // Initialize
  setTimeout(addLanguageSelector, 300);
})();
