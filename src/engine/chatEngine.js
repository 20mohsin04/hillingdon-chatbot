import councilData from '../data/councilData';

/**
 * Smart retrieval engine for the Hillingdon Council AI Chatbot.
 * Uses TF-IDF-inspired keyword matching + fuzzy search to find the best answer.
 * In production, this would be replaced with a RAG pipeline using embeddings + LLM.
 */

// Stopwords to filter out
const STOPWORDS = new Set([
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'it', 'its', 'he', 'she',
  'they', 'them', 'what', 'which', 'who', 'whom', 'this', 'that', 'these',
  'those', 'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have',
  'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
  'shall', 'can', 'may', 'might', 'must', 'a', 'an', 'the', 'and', 'but',
  'or', 'nor', 'not', 'so', 'if', 'of', 'at', 'by', 'for', 'with', 'about',
  'to', 'from', 'in', 'on', 'up', 'out', 'off', 'over', 'under', 'again',
  'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all',
  'each', 'every', 'both', 'few', 'more', 'most', 'some', 'any', 'no',
  'own', 'same', 'than', 'too', 'very', 'just', 'because', 'as', 'into',
  'through', 'during', 'before', 'after', 'above', 'below', 'between',
  'need', 'want', 'like', 'please', 'help', 'get', 'know', 'tell', 'hi',
  'hello', 'hey', 'thanks', 'thank'
]);

// Tokenize and clean user input
function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, '')
    .split(/\s+/)
    .filter(w => w.length > 1 && !STOPWORDS.has(w));
}

// Simple stemming (suffix stripping)
function stem(word) {
  return word
    .replace(/ing$/, '')
    .replace(/tion$/, 't')
    .replace(/sion$/, 's')
    .replace(/ment$/, '')
    .replace(/ness$/, '')
    .replace(/able$/, '')
    .replace(/ies$/, 'y')
    .replace(/es$/, '')
    .replace(/s$/, '');
}

// Calculate similarity score between query tokens and target text
function calculateScore(queryTokens, targetText, bonusKeywords = []) {
  const targetTokens = tokenize(targetText);
  const targetStems = targetTokens.map(stem);
  const bonusStems = bonusKeywords.map(k => tokenize(k).map(stem)).flat();

  let score = 0;

  for (const qt of queryTokens) {
    const qs = stem(qt);

    // Exact match in target
    if (targetTokens.includes(qt)) score += 3;
    // Stem match
    else if (targetStems.includes(qs)) score += 2;
    // Partial match (substring)
    else if (targetTokens.some(tt => tt.includes(qt) || qt.includes(tt))) score += 1;

    // Bonus keyword match
    if (bonusStems.includes(qs)) score += 2;
    if (bonusKeywords.includes(qt)) score += 3;
  }

  // Normalize by query length to avoid short queries scoring disproportionately
  return queryTokens.length > 0 ? score / queryTokens.length : 0;
}

// Detect greeting
function isGreeting(text) {
  const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'hiya'];
  const lower = text.toLowerCase().trim();
  return greetings.some(g => lower === g || lower.startsWith(g + ' ') || lower.startsWith(g + ',') || lower.startsWith(g + '!'));
}

// Detect thank you — uses word boundaries to avoid false positives (e.g. 'contact' matching 'ta')
function isThanks(text) {
  const thanks = ['thank you', 'thanks', 'thank', 'cheers', 'brilliant', 'great thanks', 'thx'];
  const lower = text.toLowerCase().trim();
  // Use word boundary regex for each term
  return thanks.some(t => new RegExp(`\\b${t}\\b`).test(lower)) ||
    // 'ta' needs exact or near-exact match (standalone slang)
    /^ta[!. ]*$/.test(lower) || /\bta very much\b/.test(lower);
}

// Check for emergency
function isEmergency(text) {
  const lower = text.toLowerCase();
  return councilData.emergencyInfo.keywords.some(k => lower.includes(k));
}

// Agentic Workflows State Machine
export function processAgenticFlow(userQuery, activeFlow) {
  const lower = userQuery.toLowerCase().trim();

  // 1. Bin Collection Flow
  if (activeFlow?.name === 'BINS_LOOKUP') {
    if (activeFlow.step === 'ASK_POSTCODE') {
      const postcode = userQuery.toUpperCase();
      return {
        flow: null,
        result: {
          type: 'tool_call',
          toolName: 'DatabaseLookup',
          toolAction: `Searching residential database for ${postcode}...`,
          answer: `Here is the collection schedule for **${postcode}**.`,
          cardType: 'schedule',
          cardData: {
            title: 'Bin Collections', theme: 'waste', icon: '🗑️',
            items: [
              { label: 'General Waste', value: 'Tomorrow (Thursday)' },
              { label: 'Recycling (Clear Bag)', value: 'Next Tuesday' },
              { label: 'Garden Waste', value: 'Next Tuesday' }
            ]
          },
          category: councilData.categories.find(c => c.id === 'waste'),
          confidence: 1,
          suggestions: ['Report a missed bin', 'Order a new recycling bag', 'What goes in the clear bag?', 'Book bulky waste collection']
        }
      };
    }
  }

  // 2. Pothole Report Flow
  if (activeFlow?.name === 'POTHOLE_REPORT') {
    if (activeFlow.step === 'ASK_STREET') {
      return {
        flow: { name: 'POTHOLE_REPORT', step: 'ASK_SEVERITY', street: userQuery },
        result: {
          type: 'agent', answer: `Thanks. How severe is the pothole on ${userQuery}? (e.g. shallow, very deep, causing damage)`, confidence: 1, suggestions: ['Very deep', 'Shallow', 'Causing damage', 'It spans the whole road']
        }
      };
    }
    if (activeFlow.step === 'ASK_SEVERITY') {
      const ref = 'HIL-' + Math.floor(Math.random() * 90000 + 10000);
      return {
        flow: null,
        result: {
          type: 'tool_call', toolName: 'CreateTicket', toolAction: `Submitting priority highways report for ${activeFlow.street}...`,
          answer: `I have logged a priority repair request. Our team will inspect the site within 48 hours.`,
          cardType: 'ticket',
          cardData: {
            title: 'Highways Report Logged', theme: 'highways', icon: '🛣️',
            items: [
              { label: 'Reference', value: ref },
              { label: 'Location', value: activeFlow.street },
              { label: 'Issue', value: 'Pothole (' + lower + ')' },
              { label: 'Status', value: 'Pending Inspection' }
            ]
          },
          category: councilData.categories.find(c => c.id === 'parking'), confidence: 1, suggestions: ['Track my report', 'View planned roadworks', 'Report street lighting issue']
        }
      };
    }
  }

  // 3. Council Tax Balance Flow
  if (activeFlow?.name === 'COUNCIL_TAX') {
    if (activeFlow.step === 'ASK_ACCOUNT') {
      return {
        flow: null,
        result: {
          type: 'tool_call', toolName: 'LookupTax', toolAction: `Authenticating account ${userQuery}...`,
          answer: `Here is the current status of your Council Tax account.`,
          cardType: 'tax',
          cardData: {
            title: 'Council Tax Account', theme: 'tax', icon: '💷',
            items: [
              { label: 'Account No.', value: userQuery },
              { label: 'Current Balance', value: '£142.50' },
              { label: 'Next Direct Debit', value: '1st May 2026' }
            ]
          },
          category: councilData.categories.find(c => c.id === 'tax'), confidence: 1, suggestions: ['Pay balance now', 'Apply for single person discount', 'Change address', 'How is council tax calculated?']
        }
      };
    }
  }

  // 4. Fly-Tipping Flow
  if (activeFlow?.name === 'FLY_TIPPING') {
    if (activeFlow.step === 'ASK_LOCATION') {
      return {
        flow: { name: 'FLY_TIPPING', step: 'ASK_WHAT', street: userQuery },
        result: { type: 'agent', answer: "Thanks. What exactly has been dumped? (e.g. mattress, black bags, furniture)", confidence: 1, suggestions: ['Mattress', 'Black bags', 'Furniture', 'Construction waste'] }
      };
    }
    if (activeFlow.step === 'ASK_WHAT') {
      const ref = 'ENV-' + Math.floor(Math.random() * 90000 + 10000);
      return {
        flow: null,
        result: {
          type: 'tool_call', toolName: 'CreateTicket', toolAction: `Dispatching environmental team to ${activeFlow.street}...`,
          answer: `I have reported the fly-tipping to our Environmental Team. They aim to clear it within 2 working days.`,
          cardType: 'ticket',
          cardData: {
            title: 'Environmental Report', theme: 'environment', icon: '🌿',
            items: [
              { label: 'Reference', value: ref },
              { label: 'Location', value: activeFlow.street },
              { label: 'Item Dumped', value: lower },
              { label: 'Status', value: 'Team Dispatched' }
            ]
          },
          category: councilData.categories.find(c => c.id === 'environment'), confidence: 1, suggestions: ['Book a bulky waste collection', 'Report a missed bin', 'Find local recycling centre']
        }
      };
    }
  }

  // Detect triggers for NEW flows using raw string
  if ((lower.includes('bin') || lower.includes('rubbish')) && (lower.includes('when') || lower.includes('day') || lower.includes('collect') || lower.includes('time'))) {
    return { flow: { name: 'BINS_LOOKUP', step: 'ASK_POSTCODE' }, result: { type: 'agent', answer: "I can look up your exact bin collection dates for you. What is your postcode? (e.g. UB8 3PH)", confidence: 1, suggestions: ['UB8 3PH', 'HA4 6LH', 'Why did my bin day change?'] } };
  }
  if (lower.includes('pothole') || (lower.includes('hole') && lower.includes('road'))) {
    return { flow: { name: 'POTHOLE_REPORT', step: 'ASK_STREET' }, result: { type: 'agent', answer: "I can help you log a report for that pothole right now. What street is the pothole on?", confidence: 1, suggestions: ['High Street', 'Oxford Road', 'Uxbridge Road'] } };
  }
  if (lower.includes('council tax') && (lower.includes('balance') || lower.includes('owe') || lower.includes('pay') || lower.includes('much'))) {
    return { flow: { name: 'COUNCIL_TAX', step: 'ASK_ACCOUNT' }, result: { type: 'agent', answer: "I can look up your Council Tax balance. What is your 8-digit Council Tax account number?", confidence: 1, suggestions: ['12345678', '98765432', 'I forgot my account number'] } };
  }
  if (lower.includes('fly tip') || lower.includes('fly-tip') || lower.includes('dumped') || lower.includes('dumping')) {
    return { flow: { name: 'FLY_TIPPING', step: 'ASK_LOCATION' }, result: { type: 'agent', answer: "I can help report fly-tipping to get it cleared. Where exactly is the dumped rubbish located?", confidence: 1, suggestions: ['Station Road', 'Behind the library', 'In the park'] } };
  }

  return { flow: activeFlow, result: null };
}

// Main search function
export function findBestAnswer(userQuery, activeFlow = null) {
  // First, check if we are in an agentic flow or triggering one
  const agenticResponse = processAgenticFlow(userQuery, activeFlow);
  if (agenticResponse.result) {
    return { ...agenticResponse.result, activeFlow: agenticResponse.flow };
  }

  const lower = userQuery.toLowerCase().trim();

  // Handle greetings
  if (isGreeting(lower) && lower.split(' ').length <= 5) {
    return {
      type: 'greeting',
      answer: "Hello! 👋 I'm the Hillingdon Council Assistant. I can help you with council services like council tax, bin collections, housing, parking, and more.\n\nWhat can I help you with today?",
      category: null,
      confidence: 1,
      suggestions: councilData.quickActions.slice(0, 4).map(a => a.label),
      activeFlow: null
    };
  }

  // Handle thanks
  if (isThanks(lower) && lower.split(' ').length <= 6) {
    return {
      type: 'thanks',
      answer: "You're welcome! 😊 Is there anything else I can help you with?",
      category: null,
      confidence: 1,
      suggestions: [],
      activeFlow: null
    };
  }

  // Handle emergency
  if (isEmergency(lower)) {
    return {
      type: 'emergency',
      answer: councilData.emergencyInfo.response,
      category: null,
      confidence: 1,
      suggestions: [],
      activeFlow: null
    };
  }

  const queryTokens = tokenize(userQuery);
  if (queryTokens.length === 0) {
    return {
      type: 'unclear',
      answer: "I'm not sure I understood that. Could you rephrase your question? I can help with council services like:\n\n• Council tax & payments\n• Bin collections & recycling\n• Housing & repairs\n• Parking & transport\n• Births, deaths & ceremonies\n• Parks, libraries & leisure\n• Planning & building\n• Reporting issues",
      category: null,
      confidence: 0,
      suggestions: councilData.quickActions.slice(0, 4).map(a => a.label),
      activeFlow: null
    };
  }

  // Score every FAQ across all categories
  let bestMatch = null;
  let bestScore = 0;

  for (const category of councilData.categories) {
    for (const faq of category.faqs) {
      const qScore = calculateScore(queryTokens, faq.q, category.keywords);
      const aScore = calculateScore(queryTokens, faq.a, category.keywords) * 0.5;
      const totalScore = qScore + aScore;

      if (totalScore > bestScore) {
        bestScore = totalScore;
        bestMatch = { faq, category };
      }
    }
  }

  // Determine confidence
  const confidence = Math.min(bestScore / 4, 1);

  if (bestMatch && confidence > 0.3) {
    // Find related FAQs from same category for suggestions
    const relatedFaqs = bestMatch.category.faqs
      .filter(f => f.q !== bestMatch.faq.q)
      .slice(0, 2)
      .map(f => f.q);

    return {
      type: 'answer',
      answer: bestMatch.faq.a,
      category: bestMatch.category,
      url: bestMatch.faq.url,
      confidence,
      matchedQuestion: bestMatch.faq.q,
      suggestions: relatedFaqs,
      activeFlow: null
    };
  }

  // Low confidence — try to identify the category at least
  let bestCat = null;
  let bestCatScore = 0;
  for (const category of councilData.categories) {
    const catScore = calculateScore(queryTokens, category.keywords.join(' '), category.keywords);
    if (catScore > bestCatScore) {
      bestCatScore = catScore;
      bestCat = category;
    }
  }

  if (bestCat && bestCatScore > 1) {
    const catFaqs = bestCat.faqs.slice(0, 3).map(f => f.q);
    return {
      type: 'category_match',
      answer: `I found some information in **${bestCat.name}** that might help. Here are common questions in this area:`,
      category: bestCat,
      confidence: 0.3,
      suggestions: catFaqs,
      activeFlow: null
    };
  }

  // Fallback
  return {
    type: 'fallback',
    answer: "I'm sorry, I couldn't find a specific answer to your question. Here are some things you can try:\n\n• Rephrase your question with more detail\n• Browse our service categories below\n• Visit **hillingdon.gov.uk** for the full website\n• Call **01895 250111** to speak to an advisor",
    category: null,
    confidence: 0,
    suggestions: councilData.quickActions.slice(0, 4).map(a => a.label),
    activeFlow: null
  };
}

export function getQuickActions() {
  return councilData.quickActions;
}

export function getCategories() {
  return councilData.categories;
}
