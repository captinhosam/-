
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Home, 
  Layers, 
  Building2, 
  Sparkles, 
  UserPlus, 
  Send, 
  Calendar, 
  MapPin, 
  Phone, 
  Star, 
  CheckCircle2, 
  ChevronRight,
  Activity,
  Bell, 
  ArrowRight,
  Search,
  Clock, 
  Briefcase,
  Megaphone,
  User,
  Trash2,
  Compass,
  ChevronDown,
  GitBranch,
  Target,
  Cpu,
  Sprout,
  Stethoscope,
  Lightbulb,
  Satellite,
  Hammer,
  ChefHat,
  Coffee,
  Scissors,
  Footprints,
  TreeDeciduous,
  Printer,
  FlaskConical,
  Recycle,
  Globe,
  Droplets,
  HardHat,
  Zap,
  Bookmark,
  Award,
  Rocket,
  Wind,
  Coins,
  ShieldCheck,
  Palette,
  Truck,
  HeartPulse,
  Monitor,
  BookOpen,
  Video,
  Crown,
  Layout,
  Dumbbell,
  FileText,
  Ship,
  Film,
  Mic2,
  Trophy,
  Languages,
  Bus,
  Waves,
  PartyPopper,
  Moon,
  Anchor,
  XCircle,
  SortAsc,
  CalendarDays,
  LineChart,
  ShieldEllipsis,
  BriefcaseBusiness,
  PlusCircle,
  BookmarkPlus,
  Navigation,
  Radar,
  Camera,
  UploadCloud,
  FileUp,
  Image as ImageIcon,
  ShoppingCart,
  Utensils,
  Landmark,
  GraduationCap,
  Users,
  Factory,
  CheckCircle,
  AlertCircle,
  Wallet,
  TrendingUp,
  History,
  FileBadge,
  Fish,
  Mountain,
  Pickaxe,
  Package,
  Wrench,
  ShoppingBag,
  Plane,
  Bed,
  Code,
  Banknote,
  Building,
  Ruler,
  UserCheck,
  Map as MapIcon,
  Shield,
  Gamepad2,
  Tractor,
  AppWindow,
  BriefcaseMedical,
  Construction,
  PlayCircle,
  FileDown,
  Info,
  Youtube,
  ExternalLink,
  SearchX
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// --- أنشطة المؤسسة (التدريب المتطور) ---
const INSTITUTIONAL_ACTIVITIES = [
  { 
    id: 1, 
    name: "الزي المدرسي الرقمي", 
    exec: "أغسطس - سبتمبر", 
    reason: "ضمان جاهزية الطلاب وهيبة المظهر التعليمي قبل بدء العام الدراسي.", 
    icon: <Scissors className="text-slate-600" />,
    youtubeUrl: "https://www.youtube.com/watch?v=1YhepL1c1Jo",
    lectures: [
      { title: "فن اختيار المظهر الرقمي", videoId: "1YhepL1c1Jo" },
      { title: "دليل المقاسات الملاحية", videoId: "1YhepL1c1Jo" }
    ],
    trainers: 5,
    duration: "3 شهور"
  },
  { 
    id: 2, 
    name: "إدارة الكانتين الذكي", 
    exec: "سبتمبر - مايو", 
    reason: "توفير تغذية صحية متكاملة للطلاب باستخدام أنظمة الدفع الرقمي.", 
    icon: <Coffee className="text-amber-600" />,
    youtubeUrl: "https://www.youtube.com/watch?v=1YhepL1c1Jo",
    lectures: [
      { title: "التغذية والملاحة الذهنية", videoId: "1YhepL1c1Jo" },
      { title: "إدارة المخزون الآلي", videoId: "1YhepL1c1Jo" }
    ],
    trainers: 5,
    duration: "3 شهور"
  },
  { 
    id: 3, 
    name: "كشافة الفضاء الرقمي", 
    exec: "أكتوبر – نوفمبر", 
    reason: "غرس قيم الانضباط والقيادة والاعتماد على النفس في البيئة الرقمية.", 
    icon: <Wind className="text-sky-500" />,
    youtubeUrl: "https://www.youtube.com/watch?v=1YhepL1c1Jo",
    lectures: [
      { title: "مبادئ البقاء في الفضاء الرقمي", videoId: "1YhepL1c1Jo" },
      { title: "العقد الملاحية المتطورة", videoId: "1YhepL1c1Jo" }
    ],
    trainers: 5,
    duration: "3 شهور"
  }
];

// --- سوق العمل مع أيقونات واضحة للأطفال ---
const FUTURE_MAP_INDUSTRIES = [
  { id: "A", name: "المزرعة السعيدة (زراعة)", icon: <Tractor className="text-green-600" />, color: "bg-green-50", jobs: [
    { code: "01", name: "مزارع ذكي", icon: <Sprout size={20} />, desc: "زراعة المحاصيل بالروبوتات." },
    { code: "03", name: "صياد البحار", icon: <Fish size={20} />, desc: "استكشاف الكنوز البحرية." }
  ]},
  { id: "B", name: "أبطال المناجم (تعدين)", icon: <Pickaxe className="text-slate-700" />, color: "bg-slate-50", jobs: [
    { code: "05", name: "باحث عن الكنوز", icon: <Mountain size={20} />, desc: "استخراج المعادن النادرة." }
  ]},
  { id: "C", name: "مصنع الألعاب والآلات", icon: <Factory className="text-orange-600" />, color: "bg-orange-50", jobs: [
    { code: "10", name: "شيف الحلويات", icon: <Utensils size={20} />, desc: "صناعة أشهى الأطعمة." },
    { code: "26", name: "صانع الروبوتات", icon: <Cpu size={20} />, desc: "بناء حواسيب المستقبل." }
  ]},
  { id: "D", name: "كهرباء ونور", icon: <Zap className="text-yellow-500" />, color: "bg-yellow-50", jobs: [
    { code: "35", name: "مهندس طاقة شمسية", icon: <Wind size={20} />, desc: "توليد الكهرباء من الشمس." }
  ]},
  { id: "H", name: "كابتن طيار وشاحنات", icon: <Plane className="text-blue-700" />, color: "bg-blue-50", jobs: [
    { code: "49", name: "سائق شاحنة عملاقة", icon: <Truck size={20} />, desc: "نقل البضائع عبر البلاد." },
    { code: "51", name: "طيار ملاح", icon: <Plane size={20} />, desc: "قيادة الطائرات حول العالم." }
  ]},
  { id: "J", name: "عالم الكمبيوتر", icon: <Monitor className="text-sky-500" />, color: "bg-sky-50", jobs: [
    { code: "62", name: "مبرمج ألعاب", icon: <Code size={20} />, desc: "برمجة ألعابك المفضلة." }
  ]}
];

// --- وظائف البحث الذكي (Fuzzy Search Logic) ---
const normalizeArabic = (text: string) => {
  return text
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[\u064B-\u0652]/g, '') // إزالة التشكيل
    .trim();
};

const isFuzzyMatch = (target: string, query: string) => {
  if (!query) return true;
  const normalizedTarget = normalizeArabic(target);
  const normalizedQuery = normalizeArabic(query);
  const queryWords = normalizedQuery.split(/\s+/).filter(Boolean);
  // يجب أن تحتوي السلسلة المستهدفة على جميع كلمات البحث (بأي ترتيب)
  return queryWords.every(word => normalizedTarget.includes(word));
};

const ATCLogo = () => (
  <div className="relative flex items-center gap-4 shrink-0">
    <div className="relative w-20 h-20 flex items-center justify-center animate-float">
      <div className="absolute inset-2 bg-slate-900 rounded-full shadow-2xl z-10 flex flex-col items-center justify-center border-2 border-orange-500 transition-all hover:scale-110 cursor-pointer">
        <span className="text-lg font-bold text-white tracking-tighter">ATC</span>
        <span className="text-[5px] font-bold text-orange-500 uppercase tracking-widest -mt-1">GLOBAL</span>
      </div>
      <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none overflow-visible" viewBox="0 0 100 100">
        <path d="M 15,35 Q 50,-10 85,35" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
        <path d="M 85,65 Q 50,110 15,65" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
    <a 
      href="https://www.youtube.com/watch?v=1YhepL1c1Jo" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="bg-red-600 text-white p-3 rounded-2xl shadow-lg hover:bg-red-700 hover:scale-110 transition-all flex items-center gap-2 group border-2 border-white"
      title="شاهد فيديو الكابتن"
    >
      <Youtube size={24} />
      <span className="text-xs font-black hidden lg:block">فيديو الكابتن</span>
    </a>
  </div>
);

const App = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'coach' | 'register' | 'future_map' | 'activities' | 'portfolio'>('dashboard');
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [expandedIndustries, setExpandedIndustries] = useState<string[]>([]);
  const [selectedActivities, setSelectedActivities] = useState<any[]>([]);
  const [selectedJobs, setSelectedJobs] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [studentPhoto, setStudentPhoto] = useState<string | null>(null);
  const [uploadedHomework, setUploadedHomework] = useState<{name: string, date: string, size: string}[]>([]);
  const [viewingActivity, setViewingActivity] = useState<any | null>(null);

  const [points, setPoints] = useState(5);
  const [balance, setBalance] = useState(5000); 

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setStudentPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleHomeworkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newHomework = {
        name: file.name,
        date: new Date().toLocaleDateString('ar-EG'),
        size: (file.size / 1024).toFixed(1) + ' KB'
      };
      setUploadedHomework(prev => [newHomework, ...prev]);
      setPoints(prev => prev + 0.1);
      setBalance(prev => prev + 100);
      alert('تم تحميل الواجب بنجاح! +100 جنيه مكافأة.');
    }
  };

  const deductFromPortfolio = (pts: number) => {
    setPoints(prev => Math.max(0, prev - pts));
    setBalance(prev => Math.max(0, prev - (pts * 1000)));
  };

  const addActivityToPortfolio = (activity: any) => {
    if (!selectedActivities.find(a => a.id === activity.id)) {
      if (points < 1) {
         alert('عذراً، رصيدك في محفظه الطالب لا يكفي للاشتراك. تحتاج 1 بوينت.');
         return;
      }
      setSelectedActivities(prev => [...prev, activity]);
      deductFromPortfolio(1);
    }
  };

  const addJobToPortfolio = (job: any) => {
    if (!selectedJobs.find(j => j.code === job.code)) {
      if (points < 1) {
        alert('عذراً، رصيدك في محفظه الطالب لا يكفي لتحديد هذا المسار. تحتاج 1 بوينت.');
        return;
      }
      setSelectedJobs(prev => [...prev, job]);
      deductFromPortfolio(1);
    }
  };

  const removeActivityFromPortfolio = (id: number) => {
    setSelectedActivities(prev => prev.filter(a => a.id !== id));
  };

  const removeJobFromPortfolio = (code: string) => {
    setSelectedJobs(prev => prev.filter(j => j.code !== code));
  };

  const clearAllPortfolio = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في تفريغ محفظه الطالب بالكامل؟')) {
      setSelectedJobs([]);
      setSelectedActivities([]);
      setUploadedHomework([]);
      setPoints(5);
      setBalance(5000);
    }
  };

  const convertPointsToEgp = () => {
    if (points >= 1) {
      setPoints(prev => prev - 1);
      setBalance(prev => prev + 1000);
      alert('تم تحويل 1 نقطة ملاحية إلى 1000 جنيه بنجاح.');
    } else {
      alert('عذراً، رصيد النقاط الملاحية غير كافٍ للتحويل. تحتاج 1 بوينت على الأقل.');
    }
  };

  const convertEgpToPoints = () => {
    if (balance >= 1000) {
      setBalance(prev => prev - 1000);
      setPoints(prev => prev + 1);
      alert('تم شراء 1 نقطة ملاحية بنجاح مقابل 1000 جنيه.');
    } else {
      alert('عذراً، رصيد الجنيهات غير كافٍ لشراء نقاط ملاحية. تحتاج 1000 جنيه على الأقل.');
    }
  };

  const askAI = async () => {
    if (!chatInput.trim() || isAiLoading) return;
    const msg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', text: msg }]);
    setIsAiLoading(true);

    try {
      const aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await aiClient.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: msg,
        config: {
          systemInstruction: `أنت "الدليل الذكي للمدرسة الرقمية". مهمتك شرح برامج التدريب المتطور وكيفية استخدام سوق العمل لربط الطلاب بالمستقبل وتوثيق ذلك في محفظه الطالب الخاصة بهم. لغتك تربوية مبهجة ومبنية على مصطلحات الطيران. سعر التدريب المتطور هو 1 بوينت وسوق العمل هو 1 بوينت. إجمالي المادة التدريبية 1 بوينت. عند النجاح يحصل الطالب على 1 بوينت مكافأة. شجعهم على زيارة قناة يوتيوب.`,
        }
      });
      setChatHistory(prev => [...prev, { role: 'ai', text: response.text || "أنا معك لتأمين هبوطك في سوق العمل!" }]);
    } catch {
      setChatHistory(prev => [...prev, { role: 'ai', text: "عذراً، يبدو أن هناك تشويشاً في الإشارة. حاول مرة أخرى!" }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // تصفية فئات سوق العمل بناءً على البحث الذكي
  const filteredIndustries = FUTURE_MAP_INDUSTRIES.map(industry => {
    const industryMatches = isFuzzyMatch(industry.name, searchQuery);
    const matchingJobs = industry.jobs.filter(job => 
      isFuzzyMatch(job.name, searchQuery) || 
      isFuzzyMatch(job.desc || "", searchQuery) || 
      isFuzzyMatch(job.code, searchQuery)
    );

    // إذا تطابق اسم الصناعة، أظهرها بالكامل. إذا لم يتطابق، أظهر الوظائف المتطابقة فقط.
    if (industryMatches) return industry;
    if (matchingJobs.length > 0) return { ...industry, jobs: matchingJobs };
    return null;
  }).filter(Boolean) as typeof FUTURE_MAP_INDUSTRIES;

  return (
    <div className="min-h-screen bg-[#f0f9ff] text-slate-800 font-sans flex flex-col lg:flex-row overflow-hidden" dir="rtl">
      
      {/* Sidebar - القائمة الجانبية */}
      <aside className="w-full lg:w-80 bg-white border-l border-sky-100 flex flex-col z-20 shrink-0 shadow-2xl lg:rounded-l-[40px] m-0 lg:my-4 lg:ml-4 overflow-hidden animate-in slide-in-from-right duration-700">
        <div className="p-8 text-center border-b border-sky-50 flex flex-col items-center">
          <ATCLogo />
          <h1 className="text-xl font-black text-slate-900 leading-tight mt-6">مدرسة الكابتن</h1>
          <p className="text-[10px] text-sky-600 font-bold uppercase italic tracking-widest">توجيه ذكي .. مستقبل آمن</p>
        </div>

        <nav className="flex-grow p-4 flex flex-col gap-2 mt-4 overflow-y-auto custom-scrollbar">
          {[
            { id: 'dashboard', icon: <Home />, label: 'الرئيسية' },
            { id: 'activities', icon: <Navigation />, label: 'التدريب المتطور' },
            { id: 'future_map', icon: <Radar />, label: 'سوق العمل' },
            { id: 'portfolio', icon: <Target />, label: 'محفظه الطالب' },
            { id: 'coach', icon: <Sparkles />, label: 'مركز المساعدة المتطور' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex items-center gap-4 px-6 py-4 rounded-[22px] font-black transition-all transform active:scale-95 group ${
                activeTab === item.id 
                  ? 'bg-sky-600 text-white shadow-xl shadow-sky-200 -translate-x-2' 
                  : 'text-slate-400 hover:bg-sky-50 hover:text-sky-600'
              }`}
            >
              {item.icon}
              <span className="text-lg font-bold">{item.label}</span>
            </button>
          ))}
          
          <button 
            onClick={() => setActiveTab('register')}
            className={`mt-6 flex items-center gap-4 px-6 py-4 rounded-[22px] font-black text-white shadow-xl transition-all hover:scale-105 active:scale-95 ${
              activeTab === 'register' ? 'bg-slate-900' : 'bg-gradient-to-r from-red-500 to-indigo-600 shadow-sky-100'
            }`}
          >
            <UserPlus size={20} />
            <span className="text-lg font-bold">قبول ملف طالب جديد</span>
          </button>
        </nav>

        {studentPhoto && (
          <div className="p-6 bg-sky-50 m-4 rounded-[30px] flex items-center gap-4 border border-sky-100 shadow-sm animate-pulse-slow">
             <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-lg shrink-0">
                <img src={studentPhoto} className="w-full h-full object-cover" alt="Student" />
             </div>
             <div className="overflow-hidden">
                <p className="text-[10px] font-black text-sky-600 uppercase italic tracking-tighter">Captain Pilot</p>
                <p className="text-sm font-bold text-slate-800 truncate">الملف الملاحي نشط</p>
             </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 lg:p-8 flex flex-col h-screen overflow-hidden relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6">
          <div className="text-right">
            <h2 className="text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
               برج التوجيه <span className="text-sky-600">الرقمي</span> 📡
            </h2>
            <p className="text-slate-500 font-bold mt-2 italic">استخدم سوق العمل لتحديد مسارك الوظيفي بدقة</p>
          </div>
          
          <div className="flex bg-white rounded-3xl p-1 border border-sky-100 items-center gap-2 px-2 shadow-xl">
             <div className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl flex items-center gap-3">
                <Wallet size={20} />
                <span className="font-black text-lg">{balance.toLocaleString()} EGP</span>
             </div>
             <div className="bg-sky-50 text-sky-600 px-6 py-3 rounded-2xl flex items-center gap-3">
                <Target size={20} />
                <span className="font-black text-lg">{points.toFixed(1)} PTS</span>
             </div>
          </div>
        </header>

        <div className="flex-grow bg-white rounded-[40px] lg:rounded-[60px] shadow-2xl relative overflow-hidden flex flex-col border border-sky-50">
          <div className="flex-grow overflow-y-auto p-6 lg:p-10 custom-scrollbar">
            
            {activeTab === 'dashboard' && (
              <div className="space-y-12 animate-in fade-in duration-1000 text-right">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-sky-600 p-12 rounded-[50px] text-white shadow-2xl relative overflow-hidden group cursor-pointer transition-all hover:rotate-1" onClick={() => setActiveTab('activities')}>
                    <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-125 transition-transform duration-700"><Navigation size={240} /></div>
                    <h3 className="text-4xl font-black mb-6">التدريب المتطور 🚀</h3>
                    <p className="text-xl opacity-90 font-bold leading-relaxed mb-10 text-sky-50">التدريب المتطور: اختر برامجك التدريبية لبدء عملية الهبوط الآمن. التكلفة 1 بوينت.</p>
                    <button className="bg-white text-sky-600 px-10 py-4 rounded-2xl font-black shadow-lg">استكشاف المسار</button>
                  </div>
                  <div className="bg-slate-900 p-12 rounded-[50px] text-white shadow-2xl flex flex-col justify-center relative overflow-hidden group cursor-pointer" onClick={() => setActiveTab('future_map')}>
                    <div className="absolute -right-10 -top-10 opacity-10 group-hover:scale-110 transition-transform"><Radar size={200} /></div>
                    <div className="flex items-center gap-6 mb-10">
                       <div className="bg-sky-500 p-6 rounded-3xl animate-pulse"><Radar size={40} fill="white" /></div>
                       <h4 className="text-3xl font-black">سوق العمل 📡</h4>
                    </div>
                    <p className="mb-6 font-bold text-slate-300">سوق العمل: حدد وجهتك في سوق العمل الدولي. التكلفة 1 بوينت.</p>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="bg-white/5 p-6 rounded-3xl backdrop-blur-md border border-white/10 text-center">
                          <span className="block text-4xl font-black text-sky-400 mb-2">21</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">باب اقتصادي</span>
                       </div>
                       <div className="bg-white/5 p-6 rounded-3xl backdrop-blur-md border border-white/10 text-center">
                          <span className="block text-4xl font-black text-emerald-400 mb-2">ILS</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase">محفظه الطالب</span>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="bg-sky-50/50 p-10 rounded-[50px] border-2 border-sky-100 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6">
                        <div className="p-5 bg-white rounded-3xl shadow-sm text-sky-600"><Info size={40} /></div>
                        <div>
                            <h4 className="text-2xl font-black text-slate-900 mb-1">تفاصيل البرنامج المعتمد</h4>
                            <p className="text-slate-500 font-bold">5 مواد دراسية | 3 شهور تدريب | 5 مدربين محترفين | قاعة تدريبية نظري وعملي | شهادة اجتياز ملاحية</p>
                        </div>
                    </div>
                    <button className="bg-slate-900 text-white px-10 py-5 rounded-3xl font-black shadow-xl hover:bg-sky-600 transition-all">تحميل الدليل الكامل</button>
                </div>
              </div>
            )}

            {activeTab === 'portfolio' && (
              <div className="space-y-12 animate-in fade-in duration-700">
                 {/* Prominent Header Summary */}
                 <div className="relative group overflow-hidden rounded-[50px] bg-gradient-to-br from-slate-900 to-slate-800 p-1 lg:p-1.5 shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/20 to-transparent animate-pulse"></div>
                    <div className="relative bg-white/5 backdrop-blur-2xl rounded-[46px] p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10">
                       <div className="text-right flex-grow">
                          <div className="flex items-center gap-4 mb-4 justify-end lg:justify-start">
                             <div className="p-4 bg-sky-500 rounded-3xl text-white shadow-lg shadow-sky-500/30 animate-float"><Target size={40} /></div>
                             <h3 className="text-5xl lg:text-6xl font-black text-white italic tracking-tighter">محفظه الطالب</h3>
                          </div>
                          <p className="text-sky-100/60 font-bold text-xl mb-8 leading-relaxed max-w-2xl">مركز الهبوط الآلي وتحليل البيانات الملاحية للطالب الرقمي. سجل إنجازاتك في سوق العمل.</p>
                          
                          <div className="flex flex-wrap gap-4 justify-end lg:justify-start">
                             <div className="bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 px-8 py-4 rounded-3xl flex items-center gap-4 backdrop-blur-md">
                                <Wallet size={24} />
                                <span className="font-black text-2xl">{balance.toLocaleString()} EGP</span>
                             </div>
                             <div className="bg-sky-500/20 border border-sky-500/30 text-sky-400 px-8 py-4 rounded-3xl flex items-center gap-4 backdrop-blur-md">
                                <Award size={24} />
                                <span className="font-black text-2xl">{points.toFixed(1)} PTS</span>
                             </div>
                          </div>
                       </div>

                       <div className="flex flex-col gap-4 min-w-[280px]">
                          <button onClick={convertPointsToEgp} className="w-full bg-white text-slate-900 px-8 py-5 rounded-[28px] font-black text-lg shadow-xl hover:bg-sky-500 hover:text-white transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-between group">
                             <span>تحويل النقاط لجنيهات</span>
                             <ChevronRight className="rotate-180 group-hover:-translate-x-2 transition-transform" />
                          </button>
                          <button onClick={convertEgpToPoints} className="w-full bg-slate-700/50 border border-white/10 text-white px-8 py-5 rounded-[28px] font-black text-lg backdrop-blur-xl hover:bg-slate-700 transition-all flex items-center justify-between group">
                             <span>شراء نقاط تدريبية</span>
                             <PlusCircle className="group-hover:rotate-90 transition-transform" />
                          </button>
                       </div>
                    </div>
                 </div>

                 {/* Portfolio Records Sections */}
                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 text-right">
                    <div className="space-y-8 flex flex-col h-full">
                        <div className="flex items-center justify-between border-b-4 border-sky-500 pb-4 pr-2">
                           <h4 className="text-2xl font-black text-slate-900 flex items-center gap-4 italic uppercase tracking-tighter">سجل التدريب المتطور</h4>
                           <Navigation className="text-sky-500 animate-pulse" />
                        </div>
                        {selectedActivities.length === 0 ? (
                           <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-[50px] p-16 text-center flex flex-col items-center gap-4 opacity-60 flex-grow">
                              <Navigation size={64} className="text-slate-300" />
                              <p className="font-bold text-slate-400">لا توجد تدريبات موثقة</p>
                           </div>
                        ) : (
                           <div className="space-y-4">
                              {selectedActivities.map((act) => (
                                <div 
                                  key={act.id} 
                                  onClick={() => setViewingActivity(act)}
                                  className="group bg-white p-6 rounded-[35px] border-2 border-sky-50 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all relative overflow-hidden border-r-8 border-r-sky-500 cursor-pointer"
                                >
                                   <div className="flex items-center gap-5">
                                      <div className="p-4 bg-sky-50 rounded-2xl text-sky-600 group-hover:bg-sky-500 group-hover:text-white transition-colors">{act.icon}</div>
                                      <div className="overflow-hidden flex-grow">
                                         <h5 className="text-xl font-black text-slate-900 truncate mb-1">{act.name}</h5>
                                         <div className="flex items-center gap-2 text-xs font-bold text-sky-600 uppercase tracking-widest italic">
                                            <BookOpen size={12} />
                                            <span>{act.lectures.length} محاضرات</span>
                                         </div>
                                      </div>
                                   </div>
                                </div>
                              ))}
                           </div>
                        )}
                    </div>

                    <div className="space-y-8 flex flex-col h-full">
                        <div className="flex items-center justify-between border-b-4 border-emerald-500 pb-4 pr-2">
                           <h4 className="text-2xl font-black text-slate-900 flex items-center gap-4 italic uppercase tracking-tighter">سجل سوق العمل</h4>
                           <Radar className="text-emerald-500 animate-spin-slow" />
                        </div>
                        {selectedJobs.length === 0 ? (
                           <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-[50px] p-16 text-center flex flex-col items-center gap-4 opacity-60 flex-grow">
                              <Radar size={64} className="text-slate-300" />
                              <p className="font-bold text-slate-400">لم يتم رصد أي مسارات</p>
                           </div>
                        ) : (
                           <div className="space-y-4">
                              {selectedJobs.map((job) => (
                                <div key={job.code} className="group bg-white p-6 rounded-[35px] border-2 border-emerald-50 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all relative overflow-hidden border-r-8 border-r-emerald-500">
                                   <div className="flex items-center gap-5">
                                      <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-600 font-black italic text-sm border-2 border-emerald-100">ILS</div>
                                      <div className="overflow-hidden flex-grow">
                                         <h5 className="text-xl font-black text-slate-900 truncate mb-1">{job.name}</h5>
                                         <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-widest italic">
                                            <AlertCircle size={12} />
                                            <span>قسم الموارد: {job.code}</span>
                                         </div>
                                      </div>
                                   </div>
                                </div>
                              ))}
                           </div>
                        )}
                    </div>

                    <div className="space-y-8 flex flex-col h-full">
                        <div className="flex items-center justify-between border-b-4 border-amber-500 pb-4 pr-2">
                           <h4 className="text-2xl font-black text-slate-900 flex items-center gap-4 italic uppercase tracking-tighter">الصندوق الأسود (الواجبات)</h4>
                           <FileText className="text-amber-500" />
                        </div>
                        {uploadedHomework.length === 0 ? (
                           <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-[50px] p-16 text-center flex flex-col items-center gap-4 opacity-60 flex-grow">
                              <FileUp size={64} className="text-slate-300" />
                              <p className="font-bold text-slate-400">لا توجد واجبات محملة</p>
                           </div>
                        ) : (
                           <div className="space-y-4">
                              {uploadedHomework.map((hw, idx) => (
                                <div key={idx} className="group bg-white p-6 rounded-[35px] border-2 border-amber-50 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all relative overflow-hidden border-r-8 border-r-amber-500">
                                   <div className="flex items-center gap-5">
                                      <div className="p-4 bg-amber-50 rounded-2xl text-amber-600"><FileUp size={24} /></div>
                                      <div className="overflow-hidden">
                                         <h5 className="text-xl font-black text-slate-900 truncate mb-1">{hw.name}</h5>
                                         <p className="text-[10px] font-bold text-slate-400 uppercase italic">{hw.date}</p>
                                      </div>
                                   </div>
                                </div>
                              ))}
                           </div>
                        )}
                    </div>
                 </div>
              </div>
            )}

            {/* Modal - عرض المحاضرات واليوتيوب */}
            {viewingActivity && (
              <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-50 flex items-center justify-center p-6 animate-in fade-in duration-300 text-right">
                  <div className="bg-white rounded-[50px] w-full max-w-2xl shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh]">
                      <div className="bg-sky-600 p-8 text-white flex items-center justify-between">
                          <div className="flex items-center gap-4">
                              <div className="p-3 bg-white/20 rounded-2xl">{viewingActivity.icon}</div>
                              <h4 className="text-2xl font-black italic">{viewingActivity.name}</h4>
                          </div>
                          <button onClick={() => setViewingActivity(null)} className="p-2 hover:bg-white/20 rounded-full transition-colors">
                              <XCircle size={32} />
                          </button>
                      </div>
                      <div className="p-8 overflow-y-auto custom-scrollbar">
                          <h5 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3 justify-end italic">المحاضرات الملاحية (يوتيوب) <Youtube className="text-red-600" /></h5>
                          <div className="space-y-4">
                              {viewingActivity.lectures.map((lec: any, i: number) => (
                                  <a 
                                    key={i} 
                                    href={`https://www.youtube.com/watch?v=${lec.videoId}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between bg-slate-50 p-5 rounded-3xl border-2 border-transparent hover:border-red-200 hover:bg-white transition-all shadow-sm"
                                  >
                                      <div className="flex items-center gap-3 text-red-600">
                                          <ExternalLink size={18} />
                                          <span className="text-xs font-black">شاهد الآن</span>
                                      </div>
                                      <div className="flex items-center gap-4">
                                          <h6 className="text-lg font-black text-slate-800 group-hover:text-red-600 transition-colors">{lec.title}</h6>
                                          <div className="bg-white p-3 rounded-2xl shadow-sm text-red-600"><PlayCircle size={20} /></div>
                                      </div>
                                  </a>
                              ))}
                          </div>
                      </div>
                      <div className="p-8 border-t border-slate-50 flex justify-center">
                          <button onClick={() => setViewingActivity(null)} className="bg-slate-900 text-white px-10 py-4 rounded-3xl font-black shadow-xl hover:bg-sky-600 transition-all">إغلاق الدليل</button>
                      </div>
                  </div>
              </div>
            )}

            {activeTab === 'activities' && (
              <div className="space-y-8 animate-in zoom-in-95 duration-500 text-right">
                 <div className="flex flex-col md:flex-row items-center justify-between border-b-2 border-sky-50 pb-8 gap-6">
                    <div>
                       <h3 className="text-4xl font-black text-slate-900 mb-2 italic tracking-tight">التدريب المتطور 🛫</h3>
                       <p className="text-slate-400 font-bold text-lg italic">الخطوة 1: اختر التدريبات الملاحية المعتمدة لتوثيقها في محفظه الطالب</p>
                    </div>
                 </div>

                 <div className="flex flex-col gap-4">
                    {INSTITUTIONAL_ACTIVITIES.map((act) => (
                      <div key={act.id} className="group bg-white hover:bg-sky-50/30 border-2 border-sky-50 hover:border-sky-200 rounded-[30px] p-6 transition-all duration-300 flex items-center gap-6">
                         <div className="shrink-0 w-16 h-16 bg-white shadow-sm border border-sky-50 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-sky-600 group-hover:text-white transition-all duration-500">
                            {act.icon}
                         </div>
                         <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 items-center gap-6 text-right">
                            <div className="lg:col-span-3">
                               <h4 className="text-xl font-black text-slate-900 group-hover:text-sky-600 transition-colors">{act.name}</h4>
                               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mt-1">رقم التدريب #{act.id}</span>
                            </div>
                            <div className="lg:col-span-4 text-sm font-bold text-slate-500 pr-4 border-r-2 border-sky-50">{act.reason}</div>
                            <div className="lg:col-span-2 text-center bg-sky-50 rounded-2xl py-2 px-4">
                               <span className="text-[9px] font-black text-sky-400 uppercase block mb-1">المدة</span>
                               <span className="text-xs font-black text-sky-700">{act.duration}</span>
                            </div>
                            <div className="lg:col-span-3 flex justify-end">
                               <button 
                                 onClick={() => addActivityToPortfolio(act)}
                                 className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black transition-all active:scale-95 ${
                                   selectedActivities.find(a => a.id === act.id)
                                   ? 'bg-emerald-500 text-white shadow-emerald-100'
                                   : 'bg-slate-900 text-white shadow-slate-100 hover:bg-sky-600'
                                 }`}
                               >
                                  {selectedActivities.find(a => a.id === act.id) ? <CheckCircle2 size={18} /> : <BookmarkPlus size={18} />}
                                  <span>{selectedActivities.find(a => a.id === act.id) ? 'تم الاشتراك' : '1 بوينت'}</span>
                               </button>
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            )}

            {activeTab === 'future_map' && (
              <div className="space-y-12 animate-in slide-in-from-bottom-10 duration-500 text-right">
                <div className="bg-slate-900 p-16 rounded-[60px] text-white shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 left-0 p-16 opacity-10"><Radar size={300} /></div>
                   <div className="relative z-10 max-w-4xl text-right">
                     <h3 className="text-5xl font-black mb-6 flex items-center gap-6 justify-end italic tracking-tighter"><Radar className="text-sky-400" size={56} /> سوق العمل</h3>
                     <p className="text-sky-200 font-bold mb-12 text-xl leading-relaxed">تصفح فئات سوق العمل وحدد وجهتك الوظيفية بدقة. التكلفة 1 بوينت.</p>
                     <div className="relative group">
                        <input 
                          type="text" 
                          value={searchQuery} 
                          onChange={(e) => setSearchQuery(e.target.value)} 
                          placeholder="ابحث عن مسارك في سوق العمل..." 
                          className="w-full bg-white/10 border-2 border-white/20 rounded-[30px] px-16 py-6 text-2xl font-bold focus:border-sky-500 focus:bg-white/20 outline-none transition-all placeholder:text-slate-600 text-white" 
                        />
                        <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-sky-400" size={32} />
                        {searchQuery && (
                          <button 
                            onClick={() => setSearchQuery('')}
                            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                          >
                            <Trash2 size={24} />
                          </button>
                        )}
                     </div>
                   </div>
                </div>

                {filteredIndustries.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                     {filteredIndustries.map((industry) => (
                       <div key={industry.id} className={`${industry.color} rounded-[50px] border-2 border-white shadow-xl overflow-hidden transition-all hover:scale-[1.02] group`}>
                          <div className="p-8 border-b-2 border-white/20 flex items-center justify-between">
                             <div className="flex items-center gap-4">
                                <div className="p-4 bg-white rounded-2xl shadow-md text-sky-600 group-hover:rotate-12 transition-transform">{industry.icon}</div>
                                <h4 className="text-xl font-black text-slate-900 italic">{industry.name}</h4>
                             </div>
                             <div className="flex -space-x-2 rtl:space-x-reverse opacity-40 group-hover:opacity-100 transition-opacity">
                                {industry.jobs.slice(0, 3).map((j, idx) => (
                                  <div key={idx} className="w-8 h-8 rounded-full bg-white border-2 border-sky-100 flex items-center justify-center text-sky-600 shadow-sm">{j.icon}</div>
                                ))}
                             </div>
                          </div>
                          <div className="p-8 space-y-6">
                             {industry.jobs.map((job) => (
                               <div key={job.code} className="flex items-center justify-between group/item bg-white/40 p-3 rounded-2xl border border-transparent hover:border-white transition-all">
                                  <div className="flex items-center gap-4">
                                     <div className="p-2 bg-white rounded-lg text-sky-600 shadow-sm">{job.icon}</div>
                                     <div className="text-right">
                                        <p className="font-black text-slate-800 italic text-sm">{job.name}</p>
                                        <p className="text-[9px] font-bold text-slate-400 uppercase">قسم: {job.code}</p>
                                     </div>
                                  </div>
                                  <button 
                                    onClick={() => addJobToPortfolio(job)}
                                    className={`p-2 rounded-xl transition-all active:scale-95 ${
                                      selectedJobs.find(j => j.code === job.code)
                                      ? 'bg-emerald-500 text-white shadow-lg'
                                      : 'bg-slate-900 text-white hover:bg-sky-500 shadow-md'
                                    }`}
                                  >
                                     {selectedJobs.find(j => j.code === job.code) ? <CheckCircle2 size={18} /> : <BookmarkPlus size={18} />}
                                  </button>
                               </div>
                             ))}
                          </div>
                       </div>
                     ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-24 bg-white rounded-[60px] border-4 border-dashed border-sky-100 text-center animate-in zoom-in-95 duration-700 shadow-inner">
                    <div className="bg-sky-50 p-10 rounded-full mb-8 text-sky-200">
                      <SearchX size={100} strokeWidth={1} />
                    </div>
                    <h4 className="text-4xl font-black text-slate-900 mb-4 italic tracking-tighter">عفواً.. رادارنا لم يرصد أي نتائج! 📡</h4>
                    <p className="text-slate-400 font-bold text-xl max-w-lg mx-auto leading-relaxed mb-12">
                      لم نتمكن من العثور على أي مسارات مهنية تطابق عبارة "<span className="text-sky-600">{searchQuery}</span>". حاول البحث بكلمات أبسط أو مسار آخر.
                    </p>
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="bg-slate-900 text-white px-12 py-5 rounded-3xl font-black text-xl shadow-2xl hover:bg-sky-600 transition-all active:scale-95 flex items-center gap-4"
                    >
                      <Trash2 size={24} />
                      مسح البحث والمحاولة مجدداً
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'register' && (
               <div className="max-w-4xl mx-auto py-10 animate-in zoom-in-95 duration-700">
                  <div className="bg-white p-16 rounded-[60px] border-t-[20px] border-sky-600 shadow-2xl relative overflow-hidden">
                     <div className="mb-16 text-center">
                        <div className="inline-flex p-8 bg-sky-50 rounded-[40px] text-sky-600 mb-8 animate-float shadow-inner"><UserPlus size={64} /></div>
                        <h3 className="text-5xl font-black text-slate-900 mb-4">قبول ملف طالب جديد</h3>
                        <p className="text-slate-400 font-bold text-xl italic text-center">رسوم التسجيل 500 ج كاش وتحصل على 5 نقاط ملاحية (5000 ج) في محفظه الطالب الخاصة بك.</p>
                     </div>
                     
                     <form className="space-y-10 text-right" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col items-center gap-6 mb-12">
                            <label className="relative group cursor-pointer">
                                <div className="w-40 h-40 rounded-full bg-slate-100 border-4 border-dashed border-sky-200 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-sky-500">
                                    {studentPhoto ? (
                                        <img src={studentPhoto} className="w-full h-full object-cover" alt="Student Preview" />
                                    ) : (
                                        <>
                                            <Camera size={48} className="text-sky-300 group-hover:text-sky-500 mb-2" />
                                            <span className="text-[10px] font-black text-sky-400 uppercase">صورة الطالب</span>
                                        </>
                                    )}
                                </div>
                                <div className="absolute bottom-1 right-1 bg-sky-600 text-white p-3 rounded-full shadow-lg">
                                    <PlusCircle size={20} />
                                </div>
                                <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                            </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           <div className="space-y-4">
                              <label className="text-xs font-black text-slate-400 pr-6 flex items-center gap-2 uppercase tracking-widest"><User size={16} /> اسم المتدرب</label>
                              <input required type="text" className="w-full bg-sky-50/50 border-2 border-sky-100 rounded-[30px] px-10 py-6 text-xl font-bold outline-none focus:border-sky-500 transition-all text-slate-700" placeholder="الاسم الرباعي..." />
                           </div>
                           <div className="space-y-4">
                              <label className="text-xs font-black text-slate-400 pr-6 flex items-center gap-2 uppercase tracking-widest"><Target size={16} /> المسار الملاحي (ILS)</label>
                              <div className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-[30px] px-10 py-6 text-xl font-black text-emerald-900 shadow-inner flex items-center justify-between">
                                 {selectedJobs.length > 0 ? selectedJobs[0].name : "اختر مساراً مهنياً"}
                                 {selectedJobs.length > 0 && <CheckCircle2 size={24} className="text-emerald-500" />}
                              </div>
                           </div>
                        </div>
                        <button className="w-full bg-slate-900 text-white py-8 rounded-[35px] text-3xl font-black shadow-2xl hover:bg-sky-600 transition-all active:scale-95 group flex items-center justify-center gap-6">
                           قبول ملف طالب جديد <ChevronRight className="rotate-180 group-hover:-translate-x-4 transition-transform" size={48} />
                        </button>
                     </form>
                  </div>
               </div>
            )}

            {activeTab === 'coach' && (
              <div className="flex flex-col h-[70vh] animate-in fade-in duration-700 text-right">
                <div className="flex-grow bg-sky-50/20 rounded-[60px] border-4 border-sky-50 overflow-hidden flex flex-col mb-8 relative shadow-inner">
                  <div className="flex-grow overflow-y-auto p-12 space-y-8 custom-scrollbar relative z-10">
                    {chatHistory.length === 0 && (
                      <div className="flex flex-col items-center justify-center h-full text-slate-300 gap-8 opacity-60 text-center animate-in zoom-in-95 duration-1000">
                         <div className="p-10 bg-white rounded-full shadow-2xl"><Sparkles size={100} className="text-sky-600 animate-pulse" /></div>
                         <div>
                            <p className="text-3xl font-black text-slate-800 mb-2 italic">مركز المساعدة المتطور 🎙️</p>
                            <p className="text-xl font-bold">أنا دليلك الملاحي.. اسألني عن تصنيفات سوق العمل الدولية وكيفية بناء ملف محفظه الطالب الخاص بك.</p>
                         </div>
                      </div>
                    )}
                    {chatHistory.map((msg, i) => (
                      <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} animate-in slide-in-from-bottom-2`}>
                        <div className={`max-w-[80%] px-10 py-6 rounded-[35px] font-bold text-xl shadow-lg leading-relaxed ${
                          msg.role === 'user' ? 'bg-sky-600 text-white rounded-tr-none' : 'bg-white text-slate-800 border-2 border-slate-50 rounded-tl-none'
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                    {isAiLoading && (
                      <div className="flex justify-end animate-pulse">
                         <div className="bg-white border-2 border-sky-50 px-10 py-6 rounded-[35px] flex items-center gap-3">
                            <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                            <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                         </div>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-6 p-3 bg-white rounded-[45px] border-2 border-sky-100 shadow-2xl group">
                  <input type="text" value={chatInput} onChange={(e) => setChatInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && askAI()} placeholder="تحدث مع الدليل الملاحي..." className="flex-grow px-10 py-6 focus:outline-none font-bold text-2xl text-slate-700 bg-transparent text-right" />
                  <button onClick={askAI} className="bg-sky-500 text-white w-20 h-20 rounded-[35px] flex items-center justify-center shadow-2xl active:scale-90 transition-all hover:bg-sky-600"><Send size={36} /></button>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #bae6fd; border-radius: 20px; }
        @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-in { animation: animateIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        @keyframes animateIn { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .animate-bounce-slow { animation: bounce-slow 4s ease-in-out infinite; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
      `}</style>
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);
