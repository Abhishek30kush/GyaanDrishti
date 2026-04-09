// ===== HIERARCHY DATA =====
export const governmentStructure = {
  title: "भारतीय शासन व्यवस्था",
  subtitle: "Complete Government of India Structure",
  root: {
    name: "भारत सरकार (GOI)", icon: "🇮🇳", color: "#f97316",
    children: [
      {
        name: "विधायिका (Legislature)", icon: "🏛️", color: "#3b82f6",
        description: "कानून बनाने वाली शाखा — संसद",
        children: [
          { name: "लोकसभा (545 सदस्य)", icon: "🗳️", color: "#3b82f6", description: "प्रत्यक्ष निर्वाचन, 5 वर्ष कार्यकाल" },
          { name: "राज्यसभा (250 सदस्य)", icon: "🏛️", color: "#60a5fa", description: "राज्यों का प्रतिनिधित्व, स्थाई सदन" }
        ]
      },
      {
        name: "कार्यपालिका (Executive)", icon: "💼", color: "#f97316",
        description: "कानूनों को लागू करने वाली शाखा",
        children: [
          { name: "राष्ट्रपति (Head of State)", icon: "📜", color: "#f97316", description: "संवैधानिक प्रमुख, सेना का सर्वोच्च कमांडर" },
          { name: "उपराष्ट्रपति", icon: "🎖️", color: "#fb923c", description: "राज्यसभा के पदेन सभापति" },
          { name: "प्रधानमंत्री (Head of Govt)", icon: "💼", color: "#fb923c", description: "वास्तविक कार्यकारी प्रमुख" },
          {
            name: "मंत्रिपरिषद", icon: "🛡️", color: "#fdba74",
            children: [
              { name: "कैबिनेट मंत्री", icon: "⭐", color: "#f97316" },
              { name: "राज्य मंत्री (स्वतंत्र प्रभार)", icon: "📋", color: "#fb923c" },
              { name: "राज्य मंत्री", icon: "📄", color: "#fdba74" }
            ]
          },
          {
            name: "प्रमुख मंत्रालय", icon: "🏢", color: "#f59e0b",
            children: [
              { name: "गृह मंत्रालय", icon: "🏠", color: "#ef4444" },
              { name: "वित्त मंत्रालय", icon: "💰", color: "#22c55e" },
              { name: "रक्षा मंत्रालय", icon: "🛡️", color: "#3b82f6" },
              { name: "विदेश मंत्रालय", icon: "🌍", color: "#a78bfa" },
              { name: "शिक्षा मंत्रालय", icon: "📚", color: "#06b6d4" }
            ]
          }
        ]
      },
      {
        name: "न्यायपालिका (Judiciary)", icon: "⚖️", color: "#14b8a6",
        description: "कानूनों की व्याख्या और न्याय",
        children: [
          { name: "सर्वोच्च न्यायालय (SC)", icon: "⚖️", color: "#14b8a6", description: "संविधान का रक्षक, 34 न्यायाधीश" },
          { name: "उच्च न्यायालय (HC)", icon: "🔨", color: "#2dd4bf", description: "25 HC, राज्यों में सर्वोच्च न्यायालय" },
          { name: "जिला न्यायालय", icon: "🏛️", color: "#5eead4", description: "जिला स्तर पर न्याय" },
          { name: "लोक अदालत / ट्रिब्यूनल", icon: "📋", color: "#99f6e4", description: "विवाद निपटान के वैकल्पिक तंत्र" }
        ]
      }
    ]
  }
};

export const classificationOfLife = {
  title: "जीवों का वर्गीकरण",
  subtitle: "Complete Biological Classification Tree",
  root: {
    name: "जीव जगत (Living World)", icon: "🌍", color: "#22c55e",
    children: [
      {
        name: "जंतु जगत (Animalia)", icon: "🐘", color: "#f97316",
        children: [
          {
            name: "कशेरुकी (Vertebrates)", icon: "🦴", color: "#ef4444",
            children: [
              { name: "स्तनधारी (Mammals)", icon: "🐘", color: "#f97316", description: "बाल, दूध ग्रंथियां। उदाहरण: मानव, गाय, डॉल्फिन" },
              { name: "पक्षी (Aves)", icon: "🦅", color: "#3b82f6", description: "पंख, गर्म रक्त। उदाहरण: गौरैया, मोर (राष्ट्रीय पक्षी)" },
              { name: "सरीसृप (Reptilia)", icon: "🦎", color: "#22c55e", description: "शीत रक्त, शल्क। उदाहरण: सांप, मगरमच्छ, कछुआ" },
              { name: "उभयचर (Amphibia)", icon: "🐸", color: "#14b8a6", description: "जल और थल दोनों। उदाहरण: मेंढक, सैलामैंडर" },
              { name: "मछली (Pisces)", icon: "🐟", color: "#06b6d4", description: "गलफड़ों से श्वसन। उदाहरण: शार्क, रोहू" }
            ]
          },
          {
            name: "अकशेरुकी (Invertebrates)", icon: "🦗", color: "#a78bfa",
            children: [
              { name: "कीट (Insecta)", icon: "🦗", color: "#60a5fa", description: "6 पैर, 3 भाग। सबसे बड़ा जीव समूह" },
              { name: "मोलस्का", icon: "🐚", color: "#a78bfa", description: "कवच वाले — घोंघा, सीप" },
              { name: "आर्थ्रोपोडा", icon: "🦀", color: "#ec4899", description: "जोड़दार पैर — केकड़ा, मकड़ी" }
            ]
          }
        ]
      },
      {
        name: "वनस्पति जगत (Plantae)", icon: "🌱", color: "#22c55e",
        children: [
          { name: "थैलोफाइटा (शैवाल)", icon: "🟢", color: "#22c55e", description: "सबसे सरल पादप, जड़-तना-पत्ती का अभाव" },
          { name: "ब्रायोफाइटा (मॉस)", icon: "🌿", color: "#16a34a", description: "भूमि पर पाए जाने वाले प्राचीन पौधे" },
          { name: "टेरिडोफाइटा (फर्न)", icon: "🌾", color: "#15803d", description: "संवहन ऊतक युक्त बीजरहित पौधे" },
          { name: "जिम्नोस्पर्म (अनावृतबीजी)", icon: "🌲", color: "#166534", description: "नग्न बीज — चीड़, देवदार" },
          { name: "एंजियोस्पर्म (आवृतबीजी)", icon: "🌸", color: "#14532d", description: "फूल और फल वाले — गेहूं, चावल, आम" }
        ]
      },
      {
        name: "कवक (Fungi)", icon: "🍄", color: "#a78bfa",
        children: [
          { name: "यीस्ट", icon: "🔬", color: "#8b5cf6", description: "एककोशिकीय, किण्वन में उपयोग" },
          { name: "मशरूम", icon: "🍄", color: "#7c3aed", description: "खाद्य कवक" },
          { name: "फफूंद (Mold)", icon: "🦠", color: "#6d28d9", description: "पेनिसिलिन — प्रथम एंटीबायोटिक" }
        ]
      },
      {
        name: "प्रोटिस्टा और मोनेरा", icon: "🦠", color: "#06b6d4",
        children: [
          { name: "बैक्टीरिया (जीवाणु)", icon: "🦠", color: "#06b6d4", description: "एककोशिकीय, प्रोकैरियोट" },
          { name: "प्रोटोज़ोआ (अमीबा)", icon: "🔬", color: "#0891b2", description: "एककोशिकीय यूकैरियोट" }
        ]
      }
    ]
  }
};

export const judiciaryStructure = {
  title: "भारतीय न्यायपालिका",
  subtitle: "Indian Judicial System — Complete Structure",
  root: {
    name: "भारतीय न्यायपालिका", icon: "⚖️", color: "#14b8a6",
    children: [
      {
        name: "सर्वोच्च न्यायालय (Supreme Court)", icon: "⚖️", color: "#3b82f6",
        description: "अनुच्छेद 124-147, नई दिल्ली",
        children: [
          { name: "मूल क्षेत्राधिकार (Original)", icon: "📜", color: "#3b82f6", description: "केंद्र-राज्य, राज्य-राज्य विवाद" },
          { name: "अपीलीय क्षेत्राधिकार", icon: "📋", color: "#60a5fa", description: "HC के निर्णयों के विरुद्ध अपील" },
          { name: "सलाहकारी क्षेत्राधिकार", icon: "💡", color: "#93c5fd", description: "अनुच्छेद 143 — राष्ट्रपति की सलाह" },
          { name: "रिट क्षेत्राधिकार (Art 32)", icon: "📝", color: "#bfdbfe", description: "मौलिक अधिकारों की रक्षा हेतु रिट जारी करने का अधिकार" }
        ]
      },
      {
        name: "उच्च न्यायालय (High Court)", icon: "🔨", color: "#f97316",
        description: "अनुच्छेद 214-231, 25 HC",
        children: [
          { name: "रिट क्षेत्राधिकार (Art 226)", icon: "📝", color: "#f97316", description: "मौलिक + विधिक अधिकारों हेतु रिट" },
          { name: "अपीलीय", icon: "📋", color: "#fb923c", description: "जिला न्यायालय से अपील" },
          { name: "पर्यवेक्षण (Supervisory)", icon: "👁️", color: "#fdba74", description: "अधीनस्थ न्यायालयों पर नियंत्रण" }
        ]
      },
      {
        name: "अधीनस्थ न्यायालय", icon: "🏛️", color: "#a78bfa",
        children: [
          { name: "जिला न्यायाधीश (Civil)", icon: "📄", color: "#a78bfa", description: "दीवानी मामले" },
          { name: "सेशन न्यायाधीश (Criminal)", icon: "🔒", color: "#8b5cf6", description: "फौजदारी मामले, मृत्यु दंड" },
          { name: "मुंसिफ / CJM", icon: "📋", color: "#7c3aed", description: "प्रथम श्रेणी न्यायिक मजिस्ट्रेट" }
        ]
      },
      {
        name: "विशेष न्यायालय / ट्रिब्यूनल", icon: "🎯", color: "#22c55e",
        children: [
          { name: "CAT (केंद्रीय प्रशासनिक)", icon: "📋", color: "#22c55e" },
          { name: "NCLAT (कंपनी विधि)", icon: "🏢", color: "#16a34a" },
          { name: "NGT (पर्यावरण)", icon: "🌿", color: "#15803d" },
          { name: "लोक अदालत", icon: "🤝", color: "#166534", description: "ADR — विवाद निपटान" },
          { name: "परिवार न्यायालय", icon: "👨‍👩‍👧", color: "#14532d" }
        ]
      }
    ]
  }
};

export const constitutionalBodies = {
  title: "संवैधानिक और वैधानिक निकाय",
  subtitle: "Constitutional & Statutory Bodies of India",
  root: {
    name: "भारत के प्रमुख निकाय", icon: "🏛️", color: "#3b82f6",
    children: [
      {
        name: "संवैधानिक निकाय (Constitutional)", icon: "📜", color: "#f97316",
        children: [
          { name: "चुनाव आयोग (Art 324)", icon: "🗳️", color: "#ef4444", description: "CEC + 2 EC, स्वतंत्र और निष्पक्ष चुनाव" },
          { name: "UPSC (Art 315)", icon: "📝", color: "#3b82f6", description: "अखिल भारतीय सेवाओं हेतु भर्ती, IAS/IPS/IFS" },
          { name: "CAG (Art 148)", icon: "🔍", color: "#14b8a6", description: "सार्वजनिक धन का संरक्षक, लेखा परीक्षक" },
          { name: "वित्त आयोग (Art 280)", icon: "💰", color: "#22c55e", description: "केंद्र-राज्य राजस्व बंटवारा" },
          { name: "राज्य लोक सेवा आयोग", icon: "📋", color: "#a78bfa", description: "राज्य स्तरीय सेवाओं हेतु भर्ती" },
          { name: "अनुसूचित जाति/जनजाति आयोग", icon: "🛡️", color: "#eab308", description: "SC/ST अधिकारों की सुरक्षा" },
          { name: "महान्यायवादी (Art 76)", icon: "⚖️", color: "#06b6d4", description: "भारत सरकार का प्रमुख विधि अधिकारी" }
        ]
      },
      {
        name: "वैधानिक निकाय (Statutory)", icon: "📋", color: "#a78bfa",
        children: [
          { name: "NITI Aayog", icon: "💡", color: "#22c55e", description: "योजना आयोग का उत्तराधिकारी (2015)" },
          { name: "NHRC (मानव अधिकार आयोग)", icon: "🤝", color: "#3b82f6", description: "मानव अधिकारों की सुरक्षा" },
          { name: "NCW (महिला आयोग)", icon: "👩", color: "#ec4899", description: "महिला अधिकारों की रक्षा" },
          { name: "CVC (केंद्रीय सतर्कता आयोग)", icon: "🔎", color: "#f97316", description: "भ्रष्टाचार रोकथाम" },
          { name: "CBI (केंद्रीय अन्वेषण ब्यूरो)", icon: "🕵️", color: "#ef4444", description: "DSPE Act 1946 के तहत" },
          { name: "NIA (राष्ट्रीय जांच एजेंसी)", icon: "🛡️", color: "#14b8a6", description: "आतंकवाद और राष्ट्रीय सुरक्षा" }
        ]
      }
    ]
  }
};

export const defenceStructure = {
  title: "भारतीय रक्षा बल",
  subtitle: "Indian Defence Forces — Complete Structure",
  root: {
    name: "भारतीय सशस्त्र बल", icon: "🇮🇳", color: "#ef4444",
    description: "सर्वोच्च कमांडर: राष्ट्रपति",
    children: [
      {
        name: "थल सेना (Indian Army)", icon: "⚔️", color: "#22c55e",
        description: "विश्व की चौथी सबसे बड़ी सेना, 13+ लाख सैनिक",
        children: [
          { name: "उत्तरी कमान (उधमपुर)", icon: "🏔️", color: "#22c55e" },
          { name: "पश्चिमी कमान (चंडीमंदिर)", icon: "⚔️", color: "#16a34a" },
          { name: "दक्षिणी कमान (पुणे)", icon: "🛡️", color: "#15803d" },
          { name: "पूर्वी कमान (कोलकाता)", icon: "🌄", color: "#166534" },
          { name: "मध्य कमान (लखनऊ)", icon: "🏛️", color: "#14532d" },
          { name: "दक्षिण-पश्चिमी कमान (जयपुर)", icon: "🏜️", color: "#052e16" },
          { name: "प्रशिक्षण कमान (शिमला)", icon: "📚", color: "#bbf7d0" }
        ]
      },
      {
        name: "नौसेना (Indian Navy)", icon: "⚓", color: "#3b82f6",
        description: "हिंद महासागर में प्रभुत्व",
        children: [
          { name: "पश्चिमी नौसेना कमान (मुंबई)", icon: "⚓", color: "#3b82f6" },
          { name: "पूर्वी नौसेना कमान (विशाखापत्तनम)", icon: "🚢", color: "#2563eb" },
          { name: "दक्षिणी नौसेना कमान (कोच्चि)", icon: "🌊", color: "#1d4ed8" },
          { name: "INS विक्रमादित्य (विमानवाहक)", icon: "🛩️", color: "#1e40af" }
        ]
      },
      {
        name: "वायु सेना (Indian Air Force)", icon: "✈️", color: "#a78bfa",
        description: "'नभः स्पृशं दीप्तम्' — Touch the sky with glory",
        children: [
          { name: "पश्चिमी वायु कमान (नई दिल्ली)", icon: "✈️", color: "#a78bfa" },
          { name: "मध्य वायु कमान (प्रयागराज)", icon: "🛩️", color: "#8b5cf6" },
          { name: "पूर्वी वायु कमान (शिलांग)", icon: "🌤️", color: "#7c3aed" },
          { name: "दक्षिणी वायु कमान (तिरुवनंतपुरम)", icon: "☁️", color: "#6d28d9" },
          { name: "दक्षिण-पश्चिमी वायु कमान (गांधीनगर)", icon: "🎯", color: "#5b21b6" },
          { name: "Rafale / Sukhoi / Tejas (विमान)", icon: "🛩️", color: "#4c1d95" }
        ]
      },
      {
        name: "अर्धसैनिक बल (Paramilitary)", icon: "🛡️", color: "#eab308",
        children: [
          { name: "BSF (सीमा सुरक्षा बल)", icon: "🏔️", color: "#eab308" },
          { name: "CRPF (केंद्रीय रिजर्व पुलिस बल)", icon: "🛡️", color: "#ca8a04" },
          { name: "CISF (केंद्रीय औद्योगिक सुरक्षा बल)", icon: "🏭", color: "#a16207" },
          { name: "ITBP (भारत-तिब्बत सीमा पुलिस)", icon: "🏔️", color: "#854d0e" },
          { name: "SSB (सशस्त्र सीमा बल)", icon: "🔒", color: "#713f12" },
          { name: "NSG (राष्ट्रीय सुरक्षा गार्ड)", icon: "🎯", color: "#422006", description: "ब्लैक कैट कमांडो" }
        ]
      }
    ]
  }
};
