// MASTER CONTENT FILE
// Re-exporting all data from modular files

import { 
  indianHistoryTimeline, 
  constitutionTimeline, 
  freedomMovementTimeline, 
  scienceTechTimeline 
} from './timelines';

import { 
  governmentStructure, 
  classificationOfLife, 
  judiciaryStructure, 
  constitutionalBodies, 
  defenceStructure 
} from './hierarchies';

import { 
  majorRivers, 
  historicalSites, 
  nationalParks, 
  mountainPasses, 
  majorDams, 
  nuclearPlants, 
  majorPorts, 
  mineralResources 
} from './maps';

import { gkCategories, gsCategories, examCategories } from './categories';
import { detailedContent as baseDetailedContent } from './gk_gs';

import { 
  budgetData, 
  populationData, 
  gdpGrowthData, 
  literacyData 
} from './charts';

// ==========================================
// QUIZ DATA
// ==========================================
export const questionBank = {
  // Ancient History
  "hist-1": [
    { 
      question: "सबसे प्राचीन वेद कौन सा है?", 
      questionEn: "Which is the oldest Veda?",
      options: ["सामवेद", "ऋग्वेद", "यजुर्वेद", "अथर्ववेद"], 
      optionsEn: ["Samaveda", "Rigveda", "Yajurveda", "Atharvaveda"],
      correct: 1, 
      explanation: "ऋग्वेद सबसे पुराना है, जिसमें 1028 सूक्त (hymns) हैं सर्कल।",
      explanationEn: "Rigveda is the oldest, containing 1028 hymns (Suktas)."
    },
    { 
      question: "हरप्पा सभ्यता की खोज किस वर्ष हुई थी?", 
      questionEn: "In which year was the Harappan civilization discovered?",
      options: ["1921", "1922", "1905", "1911"], 
      optionsEn: ["1921", "1922", "1905", "1911"],
      correct: 0, 
      explanation: "हरप्पा की खोज दयाराम साहनी ने 1921 में की थी।",
      explanationEn: "Harappa was discovered by Dayaram Sahni in 1921."
    },
    { 
      question: "त्रिरत्न (Triratnas) किस धर्म से संबंधित हैं?", 
      questionEn: "Triratnas are associated with which religion?",
      options: ["बौद्ध", "जैन", "हिन्दू", "सिख"], 
      optionsEn: ["Buddhism", "Jainism", "Hinduism", "Sikhism"],
      correct: 1, 
      explanation: "सम्यक दर्शन, सम्यक ज्ञान और सम्यक चरित्र जैन धर्म के त्रिरत्न हैं।",
      explanationEn: "Samyak Darshana, Samyak Gyana, and Samyak Charitra are the Triratnas of Jainism."
    },
    { 
      question: "सांची का स्तूप किसने बनवाया था?", 
      questionEn: "Who built the Sanchi Stupa?",
      options: ["चंद्रगुप्त मौर्य", "कनिष्क", "अशोक", "हर्षवर्धन"], 
      optionsEn: ["Chandragupta Maurya", "Kanishka", "Ashoka", "Harshavardhana"],
      correct: 2, 
      explanation: "सम्राट अशोक ने तीसरी शताब्दी ईसा पूर्व में सांची के महान स्तूप का निर्माण करवाया था।",
      explanationEn: "Emperor Ashoka built the Great Stupa at Sanchi in the 3rd century BCE."
    },
    { 
      question: "भारत का नेपोलियन किसे कहा जाता है?", 
      questionEn: "Who is known as the Napoleon of India?",
      options: ["चंद्रगुप्त प्रथम", "समुद्रगुप्त", "विक्रमादित्य", "स्कंदगुप्त"], 
      optionsEn: ["Chandragupta I", "Samudragupta", "Vikramaditya", "Skandagupta"],
      correct: 1, 
      explanation: "इतिहासकार वी.ए. स्मिथ ने समुद्रगुप्त को उसकी सैन्य विजयों के कारण भारत का नेपोलियन कहा है।",
      explanationEn: "Historian V.A. Smith called Samudragupta the Napoleon of India due to his military conquests."
    }
  ],
  // Modern History
  "hist-3": [
    { question: "स्वतंत्र भारत के प्रथम गवर्नर-जनरल कौन थे?", options: ["सी. राजगोपालाचारी", "लॉर्ड माउंटबेटन", "डॉ. राजेंद्र प्रसाद", "लॉर्ड वेवेल"], answer: 1, explanation: "स्वतंत्र भारत के प्रथम गवर्नर जनरल लॉर्ड माउंटबेटन थे। अगर 'प्रथम भारतीय' पूछा जाए तो सी. राजगोपालाचारी होंगे।" },
    { question: "जलियांवाला बाग हत्याकांड कब हुआ था?", options: ["1917", "1919", "1920", "1922"], answer: 1, explanation: "13 अप्रैल 1919 को बैसाखी के दिन अमृतसर में यह नरसंहार हुआ था।" },
    { question: "भारतीय राष्ट्रीय कांग्रेस के प्रथम अध्यक्ष कौन थे?", options: ["ए.ओ. ह्यूम", "व्योमेश चंद्र बनर्जी", "दादाभाई नौरोजी", "बदरुद्दीन तैयबजी"], answer: 1, explanation: "W.C. Bonnerjee was the first president in 1885. A.O. Hume was the founder." },
    { question: "दांडी मार्च की शुरुआत किस वर्ष हुई?", options: ["1920", "1930", "1942", "1931"], answer: 1, explanation: "गांधीजी ने 12 मार्च 1930 को साबरमती आश्रम से दांडी मार्च शुरू किया था।" },
    { question: "बंगाल विभाजन (1905) के समय वायसराय कौन था?", options: ["लॉर्ड रिपन", "लॉर्ड कर्जन", "लॉर्ड डफरिन", "लॉर्ड मिंटो"], answer: 1, explanation: "लॉर्ड कर्जन ने 1905 में बंगाल का विभाजन किया था, जिसे 1911 में रद्द कर दिया गया।" }
  ],
  // Polity GS2
  "gs2-1": [
    { question: "संविधान सभा के स्थायी अध्यक्ष कौन थे?", options: ["डॉ. बी.आर. अंबेडकर", "सच्चिदानंद सिन्हा", "डॉ. राजेंद्र प्रसाद", "जवाहरलाल नेहरू"], answer: 2, explanation: "11 दिसंबर 1946 को डॉ. राजेंद्र प्रसाद स्थायी अध्यक्ष चुने गए। बी.आर. अंबेडकर प्रारूप समिति के अध्यक्ष थे।" },
    { question: "मूल अधिकार किस भाग में दिए गए हैं?", options: ["भाग II", "भाग III", "भाग IV", "भाग V"], answer: 1, explanation: "मूल अधिकार (Fundamental Rights) संविधान के भाग III (अनुच्छेद 12-35) में वर्णित हैं।" },
    { question: "किस संशोधन को 'मिनी संविधान' कहा जाता है?", options: ["42वां", "44वां", "73वां", "86वां"], answer: 0, explanation: "1976 के 42वें संशोधन द्वारा प्रस्तावना और कई महत्वपूर्ण हिस्सों में बदलाव किए गए।" },
    { question: "राष्ट्रपति पर महाभियोग (Impeachment) किस अनुच्छेद के तहत लाया जाता है?", options: ["अनुच्छेद 52", "अनुच्छेद 61", "अनुच्छेद 72", "अनुच्छेद 111"], answer: 1, explanation: "अनुच्छेद 61 राष्ट्रपति पर महाभियोग प्रक्रिया से संबंधित है।" },
    { question: "पंचायती राज व्यवस्था सबसे पहले किस राज्य में लागू हुई?", options: ["आंध्र प्रदेश", "राजस्थान", "गुजरात", "महाराष्ट्र"], answer: 1, explanation: "2 अक्टूबर 1959 को राजस्थान के नागौर जिले में पहली पंचायत का उद्घाटन किया गया।" }
  ],
  // Economy GS3
  "gs3-1": [
    { question: "नीति (NITI) आयोग का पदेन अध्यक्ष कौन होता है?", options: ["राष्ट्रपति", "प्रधानमंत्री", "वित्त मंत्री", "RBI गवर्नर"], answer: 1, explanation: "प्रधानमंत्री नीति आयोग (और पहले योजना आयोग) के पदेन अध्यक्ष (Ex-officio Chairman) होते हैं।" },
    { question: "प्रथम पंचवर्षीय योजना किस मॉडल पर आधारित थी?", options: ["पीसी महालनोबिस", "हेरोड-डोमर", "डीपी धर", "गांधीवादी"], answer: 1, explanation: "प्रथम योजना (1951-56) हेरोड-डोमर मॉडल पर थी, जिसमें कृषि पर जोर दिया गया था।" },
    { question: "भारत में GST कब से लागू हुआ?", options: ["1 Jan 2017", "1 April 2017", "1 July 2017", "1 Sept 2017"], answer: 2, explanation: "101वें संविधान संशोधन के तहत गुड्स एंड सर्विसेज टैक्स 1 जुलाई 2017 से लागू हुआ।" },
    { question: "RBI का राष्ट्रीयकरण किस वर्ष हुआ था?", options: ["1935", "1947", "1949", "1950"], answer: 2, explanation: "RBI की स्थापना 1935 में हुई थी, लेकिन इसका राष्ट्रीयकरण 1 जनवरी 1949 को हुआ।" },
    { question: "भारत की अर्थव्यवस्था कैसी है?", options: ["पूंजीवादी", "समाजवादी", "मिश्रित", "साम्यवादी"], answer: 2, explanation: "भारत एक मिश्रित अर्थव्यवस्था (Mixed Economy) है जहाँ सार्वजनिक और निजी क्षेत्र दोनों सह-अस्तित्व में हैं।" }
  ]
};

// ==========================================
// STUDY ROADMAP OVERVIEW
// ==========================================
export const studyRoadmap = {
  nodes: [
    { id: "1", type: "input", data: { label: "UPSC Registration" }, position: { x: 250, y: 0 }, style: { background: "#e0f2fe", color: "#0369a1", fontWeight: "bold" } },
    { id: "2", type: "default", data: { label: "Prelims (CSAT & GS)" }, position: { x: 250, y: 100 }, style: { background: "#dcfce7", color: "#15803d", fontWeight: "bold" } },
    
    // Mains branches
    { id: "3", type: "default", data: { label: "Mains Paper I (History)" }, position: { x: 0, y: 200 } },
    { id: "4", type: "default", data: { label: "Mains Paper II (Polity)" }, position: { x: 250, y: 200 } },
    { id: "5", type: "default", data: { label: "Mains Paper III (Economy)" }, position: { x: 500, y: 200 } },
    
    // Connecting to Final
    { id: "6", type: "output", data: { label: "Interview & Selection" }, position: { x: 250, y: 300 }, style: { background: "#fef08a", color: "#a16207", fontWeight: "bold" } },
  ],
  edges: [
    { id: "e1-2", source: "1", target: "2", animated: true },
    { id: "e2-3", source: "2", target: "3", animated: true },
    { id: "e2-4", source: "2", target: "4", animated: true },
    { id: "e2-5", source: "2", target: "5", animated: true },
    { id: "e3-6", source: "3", target: "6", animated: true },
    { id: "e4-6", source: "4", target: "6", animated: true },
    { id: "e5-6", source: "5", target: "6", animated: true },
  ]
};

// Export Everything
export {
  indianHistoryTimeline,
  constitutionTimeline,
  freedomMovementTimeline,
  scienceTechTimeline,
  governmentStructure,
  classificationOfLife,
  judiciaryStructure,
  constitutionalBodies,
  defenceStructure,
  majorRivers,
  historicalSites,
  nationalParks,
  mountainPasses,
  majorDams,
  nuclearPlants,
  majorPorts,
  mineralResources,
  gkCategories,
  gsCategories,
  examCategories,
  budgetData,
  populationData,
  gdpGrowthData,
  literacyData,
  baseDetailedContent as detailedContent // Export the base detailed content
};
