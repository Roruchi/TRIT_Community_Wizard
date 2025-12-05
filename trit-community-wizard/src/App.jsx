import React, { useState } from 'react';
import { 
  Briefcase, 
  MapPin, 
  Zap, 
  Users, 
  Activity, 
  BrainCircuit,
  Terminal,
  ChevronRight,
  CheckCircle,
  RefreshCw,
  Cpu,
  ArrowRight,
  Star
} from 'lucide-react';

// --- DATA: CHANNEL DATABASE ---
const channels = [
  // --- MANDATORY / GENERAL (Everyone gets these) ---
  { id: 'rockademy', name: 'Rockademy News', desc: 'Nieuws over trainingen en opleidingen', category: 'General', isMandatory: true, tags: [] },
  { id: 'it_news', name: 'IT News', desc: 'Algemeen IT nieuws en updates', category: 'General', isMandatory: true, tags: [] },
  { id: 'workday', name: 'Rock your WORKDAY!', desc: 'Tips & tricks voor een fijne werkdag', category: 'General', isMandatory: true, tags: [] },

  // --- TECH STACK ---
  { id: 'aws', name: 'AWS', desc: 'Sharing AWS knowledge and news', category: 'Tech', tags: ['cloud', 'aws'] },
  { id: 'cloud', name: 'Cloud Network', desc: 'Alles over Team Rockstars Cloud', category: 'Tech', tags: ['cloud'] },
  { id: 'platform', name: 'Platform Engineering', desc: 'Internal Developer Platforms & Engineering', category: 'Tech', tags: ['cloud', 'devops'] },
  { id: 'java', name: 'Java Network', desc: 'For the JVM enthusiasts', category: 'Tech', tags: ['backend', 'java'] },
  { id: 'dotnet', name: 'Microsoft Network', desc: '.NET, Azure en alles Microsoft', category: 'Tech', tags: ['backend', 'csharp'] },
  { id: 'fe', name: 'Front-End Network', desc: 'JavaScript, CSS en frameworks', category: 'Tech', tags: ['frontend'] },
  { id: 'ml', name: 'ML community', desc: 'Machine Learning & Data Science', category: 'Tech', tags: ['data', 'ai'] },
  { id: 'data', name: 'TRS Data', desc: 'Alles binnen Team Rockstars Data', category: 'Tech', tags: ['data'] },
  { id: 'security', name: 'TRS Security', desc: 'Hacken, beveiligen en compliance', category: 'Tech', tags: ['security'] },
  { id: 'test', name: 'Test Automation Network', desc: 'Quality Assurance & Testing', category: 'Tech', tags: ['testing'] },
  { id: 'arch', name: 'Architecture Network', desc: 'Software Architecture discussions', category: 'Tech', tags: ['architecture'] },
  { id: 'ai', name: 'AI Network', desc: 'Artificial Intelligence discussions', category: 'Tech', tags: ['ai'] },
  { id: 'agile', name: 'Agile Network', desc: 'Scrum, Kanban en Agile werkvormen', category: 'Tech', tags: ['agile', 'hq', 'dev'] },
  { id: 'cfp', name: 'Call for Papers', desc: 'Spreken op events? Hier moet je zijn!', category: 'Tech', tags: ['public_speaking', 'dev', 'hq'] },

  // --- LOCATIONS (CHAPTERS) ---
  { id: 'ams', name: 'Chapter Amsterdam 19/22', desc: 'Het channel van chapter Amsterdam!', category: 'Chapter', tags: ['loc_amsterdam'] },
  { id: 'arn', name: 'Chapter Arnhem 19', desc: 'Het channel van chapter Arnhem!', category: 'Chapter', tags: ['loc_arnhem'] },
  { id: 'db', name: 'Chapter Den Bosch 15', desc: 'Het channel van chapter Den Bosch!', category: 'Chapter', tags: ['loc_denbosch'] },
  { id: 'dh', name: 'Chapter Den Haag 22', desc: 'Het channel van chapter Den Haag!', category: 'Chapter', tags: ['loc_denhaag'] },
  { id: 'dev', name: 'Chapter Deventer 22', desc: 'Het channel van chapter Deventer!', category: 'Chapter', tags: ['loc_deventer'] },
  { id: 'eind', name: 'Chapter Eindhoven 22/23', desc: 'Het channel van chapter Eindhoven!', category: 'Chapter', tags: ['loc_eindhoven'] },
  { id: 'glob', name: 'Chapter Global 24', desc: 'Voor de wereldreizigers!', category: 'Chapter', tags: ['loc_global'] },
  { id: 'roer', name: 'Chapter Roermond 23', desc: 'Het channel van chapter Roermond!', category: 'Chapter', tags: ['loc_roermond'] },
  { id: 'rot', name: 'Chapter Rotterdam 19', desc: 'Het channel van chapter Rotterdam!', category: 'Chapter', tags: ['loc_rotterdam'] },
  { id: 'til', name: 'Chapter Tilburg 19', desc: 'Het channel van chapter Tilburg!', category: 'Chapter', tags: ['loc_tilburg'] },
  { id: 'utr', name: 'Chapter Utrecht', desc: 'Het channel van chapter Utrecht!', category: 'Chapter', tags: ['loc_utrecht'] },
  
  // --- OFFICE NEWS ---
  { id: 'off_ams', name: 'Office Amsterdam News 🏢', desc: 'Nieuws over ons A\'dam office', category: 'Office', tags: ['loc_amsterdam'] },
  { id: 'off_db', name: 'Office Den Bosch News 🏢', desc: 'Nieuws over ons DB office', category: 'Office', tags: ['loc_denbosch'] },
  { id: 'mrgreen', name: 'Mr Green News 🏢', desc: 'Algemeen kantoor nieuws (Arnhem)', category: 'Office', tags: ['loc_arnhem'] }, // FIXED: Only for Arnhem

  // --- HOBBIES & LIFESTYLE ---
  { id: 'zen', name: 'Zenstars 🧘', desc: 'Mindfulness, meditatie en rust', category: 'Wellbeing', tags: ['mindfulness', 'health'] },
  { id: '3d', name: '3D Printing / CNC', desc: 'Voor makers en 3D modellen', category: 'Hobby', tags: ['maker'] },
  { id: 'lego', name: 'LEGO Lovers', desc: 'Everything is awesome!', category: 'Hobby', tags: ['maker', 'fun'] },
  { id: 'board', name: 'Boardgames', desc: 'Voor bordspel fanaten', category: 'Hobby', tags: ['gaming', 'boardgames'] },
  { id: 'dnd', name: 'Rockstars & Dragons 🎲', desc: 'Dungeons & Dragons campagnes', category: 'Hobby', tags: ['gaming', 'boardgames', 'fantasy'] },
  { id: 'game', name: 'Game Mode On', desc: 'Video games talk', category: 'Hobby', tags: ['gaming'] },
  { id: 'boulder', name: 'Boulder 🧗', desc: 'Klimmen en klauteren', category: 'Sport', tags: ['sport', 'active'] },
  { id: 'padel', name: 'Padel Community', desc: 'Lekker padellen met Rockstars', category: 'Sport', tags: ['sport', 'active'] },
  { id: 'run', name: 'Rockstars Hardloperts 👟', desc: 'Rennen (en Hyrox)', category: 'Sport', tags: ['sport', 'active'] },
  { id: 'f1', name: 'Motorsport', desc: 'F1, MotoGP en meer', category: 'Hobby', tags: ['cars', 'sport'] },
  { id: 'auto', name: "Auto's", desc: 'Alles op 4 wielen', category: 'Hobby', tags: ['cars'] },
  { id: 'motor', name: 'MC Rockstars', desc: 'Motorrijders community', category: 'Hobby', tags: ['cars', 'bikes'] },
  { id: 'winter', name: 'RS Wintersport 2026', desc: 'De legendarische wintersport trip', category: 'Social', tags: ['sport', 'fun'] },

  // --- CULTURE & WELLBEING ---
  { id: 'regenboog', name: 'Regenboog Community 🌈', desc: 'LHBTIQ+ en allies, wees jezelf!', category: 'Culture', tags: ['social', 'inclusion'] },
  { id: 'she', name: 'She Is An IT Rockstar', desc: 'Vrouwen in de IT & inclusiviteit', category: 'Culture', tags: ['social', 'inclusion'] },
  { id: 'mind', name: 'MIND YOU', desc: 'Mentale gezondheid en balans', category: 'Wellbeing', tags: ['social', 'health'] },
  { id: 'celebs', name: 'Celebrations 🎉', desc: 'Verjaardagen en successen', category: 'Social', tags: ['fun', 'social'] },
  { id: 'quotes', name: 'Quotes', desc: 'Legendarische uitspraken', category: 'Social', tags: ['fun'] },
];

// --- MAIN COMPONENT ---
export default function RockstarWizard() {
  const [step, setStep] = useState('intro'); // intro, questions, loading, results
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userTags, setUserTags] = useState([]);
  const [matchedChannels, setMatchedChannels] = useState([]);
  
  // Temporary state for multi-select questions
  const [tempSelectedOptionIds, setTempSelectedOptionIds] = useState([]);

  // --- QUESTIONS LOGIC ---
  const questions = [
    {
      id: 'role',
      text: "Laten we beginnen bij de basis. Wat is je rol binnen Team Rockstars IT?",
      icon: <Briefcase className="w-12 h-12 text-yellow-400 mb-4" />,
      multiSelect: false,
      options: [
        { id: 'role_dev', label: "IT Rockstar / Developer", tags: ['dev'], nextJump: 'tech_stack' },
        { id: 'role_hq', label: "HQ / Staff / Business", tags: ['hq'], nextJump: 'location' },
      ]
    },
    {
      id: 'tech_stack',
      text: "Tof! In welke tech stack(s) voel jij je thuis? (Meerdere opties mogelijk)",
      icon: <Terminal className="w-12 h-12 text-yellow-400 mb-4" />,
      multiSelect: true,
      options: [
        { id: 'tech_java', label: "Java / JVM", tags: ['backend', 'java'] },
        { id: 'tech_dotnet', label: ".NET / Microsoft", tags: ['backend', 'csharp'] },
        { id: 'tech_fe', label: "Front-End / JS", tags: ['frontend'] },
        { id: 'tech_cloud', label: "Cloud / AWS", tags: ['cloud'] },
        { id: 'tech_data', label: "Data", tags: ['data'] },
        { id: 'tech_test', label: "Testing / QA", tags: ['testing'] },
        { id: 'tech_sec', label: "Security", tags: ['security'] },
        { id: 'tech_agile', label: "Agile / Scrum", tags: ['agile'] },
        { id: 'tech_arch', label: "Architecture", tags: ['architecture'] },
      ]
    },
    {
      id: 'location',
      text: "Bij welk Chapter sluit jij je aan?",
      icon: <MapPin className="w-12 h-12 text-yellow-400 mb-4" />,
      multiSelect: false,
      options: [
        { id: 'loc_ams', label: "Chapter Amsterdam", tags: ['loc_amsterdam'] },
        { id: 'loc_arn', label: "Chapter Arnhem", tags: ['loc_arnhem'] },
        { id: 'loc_db', label: "Chapter Den Bosch", tags: ['loc_denbosch'] },
        { id: 'loc_dh', label: "Chapter Den Haag", tags: ['loc_denhaag'] },
        { id: 'loc_dev', label: "Chapter Deventer", tags: ['loc_deventer'] },
        { id: 'loc_eind', label: "Chapter Eindhoven", tags: ['loc_eindhoven'] },
        { id: 'loc_glob', label: "Chapter Global", tags: ['loc_global'] },
        { id: 'loc_roer', label: "Chapter Roermond", tags: ['loc_roermond'] },
        { id: 'loc_rot', label: "Chapter Rotterdam", tags: ['loc_rotterdam'] },
        { id: 'loc_til', label: "Chapter Tilburg", tags: ['loc_tilburg'] },
        { id: 'loc_utr', label: "Chapter Utrecht", tags: ['loc_utrecht'] },
      ]
    },
    {
      id: 'ai_opinion',
      text: "Eerlijk zeggen: Wat vind je van Artificial Intelligence?",
      icon: <BrainCircuit className="w-12 h-12 text-yellow-400 mb-4" />,
      multiSelect: false,
      options: [
        { id: 'ai_love', label: "Ik <3 AI, geef me alles!", tags: ['ai'] },
        { id: 'ai_tool', label: "Handig als tool", tags: ['ai'] },
        { id: 'ai_skynet', label: "Skynet komt eraan...", tags: ['security'] },
        { id: 'ai_nope', label: "Niet mijn ding", tags: [] },
      ]
    },
    {
      id: 'hobbies',
      text: "Waar gaat je hart sneller van kloppen? (Kies alles wat je leuk vindt!)",
      icon: <Activity className="w-12 h-12 text-yellow-400 mb-4" />,
      multiSelect: true,
      options: [
        { id: 'hob_game', label: "Gaming (PC/Console)", tags: ['gaming'] },
        { id: 'hob_board', label: "Boardgames / D&D", tags: ['boardgames', 'fantasy'] },
        { id: 'hob_sport', label: "Sporten (Klimmen, Padel, Rennen)", tags: ['sport', 'active'] },
        { id: 'hob_maker', label: "Maken (3D print, LEGO)", tags: ['maker'] },
        { id: 'hob_auto', label: "Auto's & Motoren", tags: ['cars', 'bikes'] },
        { id: 'hob_mind', label: "Mindfulness & Zen", tags: ['mindfulness'] },
        { id: 'hob_speak', label: "Spreken / Presenteren", tags: ['public_speaking'] },
        { id: 'hob_social', label: "Sociaal & Borrels", tags: ['social', 'fun'] },
        { id: 'hob_learn', label: "Leren & Ontwikkelen", tags: ['learning'] },
      ]
    },
    {
      id: 'values',
      text: "Als laatste: Wat vind je belangrijk in een community?",
      icon: <Users className="w-12 h-12 text-yellow-400 mb-4" />,
      multiSelect: true,
      options: [
        { id: 'val_incl', label: "Inclusiviteit & Diversiteit", tags: ['inclusion'] },
        { id: 'val_health', label: "Mentale Gezondheid", tags: ['health'] },
        { id: 'val_fun', label: "Gewoon domme grappen", tags: ['fun'] },
      ]
    }
  ];

  // --- HANDLERS ---

  const handleStart = () => {
    setStep('questions');
    setCurrentQuestionIndex(0);
    setUserTags(['general']); 
    setTempSelectedOptionIds([]);
  };

  const toggleOptionSelection = (optionId) => {
    if (tempSelectedOptionIds.includes(optionId)) {
      setTempSelectedOptionIds(prev => prev.filter(id => id !== optionId));
    } else {
      setTempSelectedOptionIds(prev => [...prev, optionId]);
    }
  };

  const submitMultiSelect = () => {
    const currentQuestion = questions[currentQuestionIndex];
    const selectedTags = currentQuestion.options
      .filter(opt => tempSelectedOptionIds.includes(opt.id))
      .flatMap(opt => opt.tags);
      
    handleAnswer(selectedTags);
  };

  const handleAnswer = (selectedTags) => {
    const newTags = [...userTags, ...selectedTags];
    setUserTags(newTags);
    setTempSelectedOptionIds([]);

    let nextIndex = currentQuestionIndex + 1;
    
    // Logic to skip Tech Stack if HQ
    if (questions[currentQuestionIndex].id === 'role') {
        if (selectedTags.includes('hq')) {
            const locIndex = questions.findIndex(q => q.id === 'location');
            nextIndex = locIndex;
        }
    }

    if (nextIndex < questions.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      finishWizard(newTags);
    }
  };

  const finishWizard = (finalTags) => {
    setStep('loading');
    
    const uniqueTags = [...new Set(finalTags)];

    const results = channels.filter(channel => {
      // 1. Always include mandatory channels
      if (channel.isMandatory) return true;

      // 2. Check for tag match
      const hasOverlap = channel.tags.some(tag => uniqueTags.includes(tag));
      return hasOverlap;
    }).sort((a, b) => {
        // Sort Priority: Mandatory First, then Category
        if (a.isMandatory && !b.isMandatory) return -1;
        if (!a.isMandatory && b.isMandatory) return 1;
        return a.category.localeCompare(b.category);
    });

    setTimeout(() => {
        setMatchedChannels(results);
        setStep('results');
    }, 2500);
  };

  const restart = () => {
    setStep('intro');
    setUserTags([]);
    setMatchedChannels([]);
    setCurrentQuestionIndex(0);
    setTempSelectedOptionIds([]);
  };

  // --- RENDERERS ---

  if (step === 'intro') {
    return (
      <div className="min-h-screen bg-neutral-900 text-white font-sans flex flex-col items-center justify-center p-4">
        <div className="max-w-2xl text-center space-y-8 animate-fade-in-up">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(250,204,21,0.5)]">
               <Zap className="text-black w-12 h-12" strokeWidth={3} />
            </div>
          </div>
          <h1 className="text-5xl font-black tracking-tight text-white">
            FIND YOUR <span className="text-yellow-400">COMMUNITY</span>
          </h1>
          <p className="text-xl text-neutral-300">
            Welkom bij Team Rockstars IT! 🚀 <br/>
            Er zijn tientallen communities. Verdwaal niet. <br/>
            Beantwoord 5 vragen en wij vertellen je waar je moet zijn.
          </p>
          <button 
            onClick={handleStart}
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-black transition-all duration-200 bg-yellow-400 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 hover:bg-yellow-300 transform hover:scale-105"
          >
            Start de Wizard
            <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    );
  }

  if (step === 'questions') {
    const question = questions[currentQuestionIndex];
    const isMulti = question.multiSelect;

    return (
      <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl transition-all duration-500 ease-in-out">
          {/* Progress bar */}
          <div className="w-full bg-neutral-800 h-2 rounded-full mb-12">
            <div 
              className="bg-yellow-400 h-2 rounded-full transition-all duration-500" 
              style={{ width: `${((currentQuestionIndex) / questions.length) * 100}%` }}
            ></div>
          </div>

          <div className="text-center mb-10 animate-fade-in">
            <div className="flex justify-center">{question.icon}</div>
            <h2 className="text-3xl font-bold mb-4">{question.text}</h2>
            {isMulti && <p className="text-neutral-400 text-sm italic">(Selecteer er zoveel als je wilt)</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {question.options.map((option, idx) => {
              const isActive = isMulti 
                ? tempSelectedOptionIds.includes(option.id)
                : false;

              return (
                <button
                  key={option.id}
                  onClick={() => isMulti ? toggleOptionSelection(option.id) : handleAnswer(option.tags)}
                  className={`p-6 border-2 rounded-xl text-left group flex items-center justify-between transition-all
                    ${isActive 
                      ? 'border-yellow-400 bg-neutral-800 shadow-[0_0_15px_rgba(250,204,21,0.3)]' 
                      : 'border-neutral-700 hover:border-yellow-400 hover:bg-neutral-800'
                    }
                  `}
                >
                  <span className={`text-lg font-medium transition-colors ${isActive ? 'text-yellow-400' : 'text-white group-hover:text-yellow-400'}`}>
                    {option.label}
                  </span>
                  {isActive ? (
                    <CheckCircle className="w-5 h-5 text-yellow-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-neutral-600 group-hover:text-yellow-400 opacity-0 group-hover:opacity-100 transition-all" />
                  )}
                </button>
              )
            })}
          </div>

          {isMulti && (
             <div className="flex justify-end animate-fade-in">
               <button
                 onClick={submitMultiSelect}
                 className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 px-8 rounded-xl transition-all transform hover:scale-105"
               >
                 Volgende <ArrowRight className="w-5 h-5" />
               </button>
             </div>
          )}
        </div>
      </div>
    );
  }

  if (step === 'loading') {
    return (
      <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center">
        <div className="relative">
          <div className="w-24 h-24 border-t-4 border-yellow-400 border-solid rounded-full animate-spin"></div>
          <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
            <Cpu className="text-neutral-500 w-8 h-8" />
          </div>
        </div>
        <h2 className="mt-8 text-2xl font-bold text-white animate-pulse">Jouw profiel analyseren...</h2>
        <p className="text-neutral-400 mt-2">Berekenen welke communities bij je passen</p>
      </div>
    );
  }

  if (step === 'results') {
    return (
      <div className="min-h-screen bg-neutral-900 text-white p-4 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-black mb-2">JOUW <span className="text-yellow-400">ROCKSTARS</span> MIX</h1>
            <p className="text-neutral-400">Sluit je aan bij deze channels om je avontuur te starten.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {matchedChannels.length === 0 ? (
                 <div className="col-span-2 text-center py-10">
                     <p>Wow, je bent zo uniek dat we geen standaard match hebben gevonden! Join gewoon <span className="text-yellow-400 font-bold">#huiskamer</span> en begin daar!</p>
                 </div>
             ) : (
                 matchedChannels.map((channel, idx) => (
                  <div 
                    key={channel.id} 
                    className={`bg-neutral-800 rounded-xl p-6 border-l-4 hover:bg-neutral-750 transition-all transform hover:-translate-y-1 shadow-lg animate-fade-in-up 
                      ${channel.isMandatory ? 'border-orange-500' : 'border-yellow-400'}
                    `}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-bold tracking-wider uppercase text-neutral-500 flex items-center gap-2">
                          {channel.category}
                          {channel.isMandatory && <span className="text-orange-500 flex items-center gap-1"><Star size={12} fill="currentColor"/> AANBEVOLEN</span>}
                        </span>
                        <a 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); alert(`Open Slack en zoek naar: ${channel.name}`); }}
                            className={`${channel.isMandatory ? 'text-orange-500' : 'text-yellow-400'} hover:text-white`}
                        >
                            <CheckCircle className="w-6 h-6" />
                        </a>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{channel.name}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed">{channel.desc}</p>
                  </div>
                ))
             )}
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={restart}
              className="inline-flex items-center text-neutral-400 hover:text-yellow-400 transition-colors"
            >
              <RefreshCw className="w-5 h-5 mr-2" />
              Begin opnieuw
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}