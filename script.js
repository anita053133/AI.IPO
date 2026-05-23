/* ==========================================================================
   AI 工作坊風格實驗室 - 核心邏輯腳本 (script.js)
   功能包含：38種知識整理與思維可視化風格資料庫、變數實時同步、多分類過濾與搜尋、複製與 Toast
   ========================================================================== */

// --- 38 種專為「知識整理、思維可視化、學習收斂」精心調校的 AI 風格提示詞資料庫 ---
const stylesData = [
  // === 📊 一、 簡報風格 (Category: presentation) — 知識大綱展示 ===
  {
    id: "ppt-1",
    category: "presentation",
    title: "科技極簡風 (Tech Minimalist)",
    description: "深灰底搭螢光綠，每頁只留一核心觀點，展現極高對比與留白美學。",
    previewClass: "preview-ppt-tech",
    promptTemplate: "請為我設計一份關於「[主題]」的簡報大綱與視覺建議。風格定位為「科技極簡風」，色彩使用深灰色背景（#1A1A1A）搭配螢光綠（#00FF66）作為重點強調色。排版強調極簡留白，使用無襯線字體，每頁投影片只保留一個核心觀點，並用高對比的字體大小階層來呈現資訊。"
  },
  {
    id: "ppt-2",
    category: "presentation",
    title: "孟菲斯活力風 (Vibrant Memphis)",
    description: "明黃底色配黑色粗框幾何圖形，充滿動感、趣味與強烈對比。",
    previewClass: "preview-ppt-memphis",
    promptTemplate: "請為我設計一份關於「[主題]」的簡報。風格為「孟菲斯風（Memphis Style）」，使用鮮豔的對比色（如明黃、粉紅、天藍），背景搭配細小的黑白點陣或幾何條紋網格。加入黑色粗邊框的幾何圖形（三角形、圓形、波浪線）作為裝飾元素，版面充滿動感與趣味性。"
  },
  {
    id: "ppt-3",
    category: "presentation",
    title: "莫蘭迪優雅風 (Elegant Morandi)",
    description: "低飽和度的灰粉與灰藍色調，優雅從容，充滿知性與人文質感。",
    previewClass: "preview-ppt-morandi",
    promptTemplate: "請為我規劃「[主題]」的簡報視覺。風格採用「莫蘭迪色系」，色彩為低飽和度的灰粉、灰藍、燕麥色與米白色。排版優雅從容，文字間距適度放大，使用優雅的襯線體（如宋體/明體）作為標題，營造溫柔、知性、極具人文質感的簡報氛圍。"
  },
  {
    id: "ppt-4",
    category: "presentation",
    title: "霓虹賽博朋克 (Cyberpunk Neon)",
    description: "純黑背景配上發光粉紅與冰藍線條，充滿未來科技的視覺衝擊。",
    previewClass: "preview-ppt-cyberpunk",
    promptTemplate: "請為我生成「[主題]」的簡報結構。視覺风格為「賽博朋克（Cyberpunk）」，純黑背景，搭配霓虹粉紅（#FF007F）與霓虹冰藍（#00F0FF）的漸層發光線條。排版帶有未來科技感，標題字體粗獷，可加入類似 HUD 科技介面的框線與數據裝飾。"
  },
  {
    id: "ppt-5",
    category: "presentation",
    title: "復古學院風 (Retro Academia)",
    description: "羊皮紙黃配深墨綠，雙線條框，帶有厚重的學術與懷舊氣息。",
    previewClass: "preview-ppt-retro",
    promptTemplate: "請為我設計一份關於「[主題]」的簡報。風格為「復古學院/溫馨圖書館風」，採用羊皮紙黃（#F5EBE0）、深墨綠（#1B4332）與紅褐色。標題使用典雅的英文襯線體與中文繁體明體，排版模仿舊報紙或精裝書的版面，帶有濃厚的學術與懷舊氣質。"
  },
  {
    id: "ppt-6",
    category: "presentation",
    title: "瑞士國際主義 (Swiss Modernism)",
    description: "嚴格非對稱網格，極大標題與極小內文，傳遞極致專業的秩序感。",
    previewClass: "preview-ppt-swiss",
    promptTemplate: "請為我規劃「[主題]」的簡報排版。遵循「瑞士風格/國際主義排版」，採用嚴格的非對稱網格系統（Grid System），字體一律使用 Helvetica 等無襯線體。色彩限定在黑、白、紅三色，標題極大，內文極小，利用強烈的版面對比和完美的對齊來呈現極致的專業感。"
  },
  {
    id: "ppt-7",
    category: "presentation",
    title: "溫慢手繪風 (Warm Hand-drawn)",
    description: "不規則手繪線條與粉蠟筆塗鴉感，色彩溫柔，極具親和力。",
    previewClass: "preview-ppt-handdrawn",
    promptTemplate: "請為我設計一份「[主題]」的簡報大綱。視覺風格為「溫慢粉彩手繪風」，背景為帶有紙張質感的米白色，使用粉蠟筆或彩色鉛筆質感的手繪插圖（如不規則的圓圈、箭頭、手寫感字體）。色調溫柔，呈現輕鬆、平易近人、充滿親和力的視覺感受。"
  },
  {
    id: "ppt-8",
    category: "presentation",
    title: "深色玻璃擬態 (Dark Glassmorphism)",
    description: "深紫漸層底搭配毛玻璃透明卡片，具有懸浮的 UI 層次感與現代感。",
    previewClass: "preview-ppt-glass",
    promptTemplate: "請為我設計一份關於「[主題]」的簡報。風格為「微光玻璃擬態（Glassmorphism）」，深藍色漸層背景，投影片卡片為半透明磨砂玻璃質感，帶有細緻的白色微發光邊框。排版輕盈、具有層次感與呼吸感，充滿現代 UI 介面的精緻美學。"
  },
  {
    id: "ppt-9",
    category: "presentation",
    title: "日式侘寂禪風 (Japanese Wabi-Sabi)",
    description: "亞麻灰與炭墨黑，追求空無與大片留白，散發簡樸靜謐的禪意。",
    previewClass: "preview-ppt-wabisabi",
    promptTemplate: "請為我設計「[主題]」的簡報大綱。風格為「日式侘寂風（Wabi-Sabi）」，主色調為米灰、亞麻色與炭黑色。強調空無與留白，排除一切不必要的裝飾，使用仙細的明體字，圖片展示多採用不對稱的自然框線，展現出一種靜謐、樸素而高雅的禪意。"
  },
  {
    id: "ppt-10",
    category: "presentation",
    title: "包浩斯工業風 (Bauhaus Industrial)",
    description: "紅黃藍三原色搭配粗黑線條，結合實用主義與工業視覺張力。",
    previewClass: "preview-ppt-bauhaus",
    promptTemplate: "請為我規劃「[主題]」的簡報。風格為「包浩斯（Bauhaus）實用主義」，強調功能決定形式。主色調為紅、黃、藍三原色搭配黑白灰。排版大量運用粗黑條紋、大膽的幾何色塊拼接，字體粗重且對齊工整，充滿工業設計的理性與視覺張力。"
  },
  {
    id: "ppt-11",
    category: "presentation",
    title: "概念教學圖示拆解 (Instructional Diagram)",
    description: "教科書式精緻圖文排版，採用箭頭指示與乾淨格線區隔，適合將繁雜輸入化為清晰教材輸出。",
    previewClass: "preview-ppt-diagram",
    promptTemplate: "An instructional infographic diagram explaining \"[主題]\". A beautiful biological life cycle textbook style textbook illustration layout. Features clean vector icons, arrows indicating progressive steps, highly structured, clean grid segments, with high contrast typography framework. Clean off-white background."
  },
  {
    id: "ppt-12",
    category: "presentation",
    title: "立體等角投影微縮科技風 (Isometric Tech)",
    description: "樂高微縮 3D 浮空基地，將抽象的概念系統、生活架構變成精緻的立體方塊。",
    previewClass: "preview-ppt-isometric",
    promptTemplate: "Isometric 3D projection diorama of \"[主題]\". A micro world miniature architectural model on a glowing dark base. Clean isometric alignment, futuristic tech elements, highly detailed digital circuits, neon purple and green accents, high-tech minimalism."
  },

  // === 📝 二; 懶人包排版區 (Category: infographic) — 知識結構化整理與精緻收斂 ===
  // 📂 懶人包優化：捨棄過於花俏社群風，全面聚焦於「思維框架（步驟、VS對照、心智圖、瑞士網格、黃金圈、2x2矩陣）」
  {
    id: "info-1",
    category: "infographic",
    title: "三段步驟教學圖表 (Three-Stage Infographic)",
    description: "經典縱向三段式步驟拆解，頂部大標題，中部核心插圖，底部三步驟資訊卡片。",
    previewClass: "preview-info-flow",
    promptTemplate: "An infographic poster explaining the concept of \"[主題]\". The poster layout is vertically divided into three distinct, structured cards. Top section features a prominent, bold title \"[主題]\" in modern typography. Middle section contains a beautiful, high-quality vector style conceptual illustration representing the core idea. Bottom section has three side-by-side rectangular containers, labeled \"01\", \"02\", and \"03\" in bright orange, each containing a short, clear, and high-impact sentence of practical steps. Modern corporate blue and neon orange color palette. Clean white background with smooth drop shadows. Perfect visual alignment and negative space."
  },
  {
    id: "info-2",
    category: "infographic",
    title: "左右對照 VS 邏輯圖 (Comparison VS Layout)",
    description: "概念對比與好壞對照（如傳統做法 VS 智慧做法），知識學習必備的邏輯整理手法。",
    previewClass: "preview-info-vs",
    promptTemplate: "A clean comparison infographic poster about \"[主題]\" in flat vector style. Split screen layout vertically divided by a central glowing white line. Left side is labeled \"BEFORE / PAIN POINTS\" in cool slate grey, showing an illustration of chaotic, slow, and low-efficiency traditional methods. Right side is labeled \"AFTER / AI EMPOWERED\" in vibrant neon green, showing an organized, high-speed, and automated smart system illustration. In the middle of the dividing line, there is a circular badge with bold \"VS\" lettering. Minimalist modern UI aesthetic, high contrast, perfect symmetry."
  },
  {
    id: "info-3",
    category: "infographic",
    title: "心智圖輻射架構 (Mindmap Radial Layout)",
    description: "中心圓形發光外框，向四周發散 4 個子分支，一目了然理清知識脈絡與地圖。",
    previewClass: "preview-info-mind",
    promptTemplate: "A mindmap infographic layout about \"[主題]\". At the center, there is a large glowing circular badge showing the main title \"[主題]\" with an eye-catching icon. Radiating outward are 4 fine, dashed glowing lines connecting to 4 smaller colored circles (branches). Each branch features an elegant minimalist flat illustration and a single bold key label in clean sans-serif font. Dark aesthetic, high-tech obsidian theme background with neon violet accents."
  },
  {
    id: "info-4",
    category: "infographic",
    title: "快問快答概念釐清卡 (Q&A Concept Clarifier)",
    description: "解答學員最常混淆的 3 個知識痛點，雙層卡片上下對稱排列，閱讀體驗極佳。",
    previewClass: "preview-info-qa",
    promptTemplate: "A Q&A card deck style visual infographic about \"[主題]\". Two beautiful, rounded glassmorphism-style cards are stacked vertically on a dark purple gradient background. The top card has a bright yellow badge saying \"QUESTION ?\" followed by a prominent pain-point query. The bottom card has a bright emerald green badge saying \"ANSWER !\" followed a clear, structured, and bulleted solution checklist. Glow outline effects around the cards, modern interface design."
  },
  {
    id: "info-5",
    category: "infographic",
    title: "學習路徑垂直時間軸 (Milestone Roadmap)",
    description: "發光垂直虛線貫穿，左右交錯 chronological 里程碑卡片，適合技能學習路線展示。",
    previewClass: "preview-info-timeline",
    promptTemplate: "A vertical timeline infographic showing the roadmap or evolution of \"[主題]\". A glowing white dashed vertical line runs down the center of the dark slate-blue canvas. Alternating on the left and right sides of the line are 4 chronological rectangular milestone cards. Each card displays a year/phase badge, a short action title, and a simple vector icon of success. Smooth waves and subtle light reflections create a professional roadmap aesthetic."
  },
  {
    id: "info-6",
    category: "infographic",
    title: "工具九宮格知識清單 (3x3 Tool Grid)",
    description: "3x3 精緻網格排版，適合整理 9 個工具、核心概念，並給予星等難度評分。",
    previewClass: "preview-info-grid",
    promptTemplate: "A 3x3 grid cheat sheet infographic displaying 9 essential tools/methods for \"[主題]\". Each cell of the 3x3 grid is a beautifully designed card container with a subtle glass border. Every card features: a clean, stylized logo icon in the center, the tool name in bold white typography, a short 1-sentence description below, and a 3-star rating bar (using gold stars ⭐). The overall layout is perfectly geometric and neat, giving a powerful cheatsheet look."
  },
  {
    id: "info-7",
    category: "infographic",
    title: "極簡瑞士網格大氣排版 (Swiss Grid Poster)",
    description: "理性邏輯與乾淨色塊區隔，搭配大無襯線字體，將複雜資訊整理成乾淨嚴謹的科學海報。",
    previewClass: "preview-info-list",
    promptTemplate: "A bold and modern list infographic poster titled \"Top Key Takeaways of [主題]\". The poster background is pure, sleek black. On the left side of the canvas, three large, stylized numbers \"01\", \"02\", and \"03\" are stacked vertically in massive neon orange font. To the right of each number, a clean, bold line of text in crisp white sans-serif font states the core concept, accompanied by a small matching monochrome vector icon. Extreme minimalism, Swiss style typography, high contrast, maximum legibility."
  },
  {
    id: "info-8",
    category: "infographic",
    title: "奶油現代雜誌風背景模板 (Cream Editorial Canvas)",
    description: "溫柔暖色調、不對稱排版、大面積留白，學員生出空包背景圖後再去 Canva 補字的首選！",
    previewClass: "preview-info-cream",
    promptTemplate: "A minimalist lifestyle presentation background template, Swiss design grid style, structured color blocks, Cream and nude color palette, soft neutral tones, editorial layout, clean alignment, left side for text placeholder, pure clean look --ar 1:1"
  },
  {
    id: "info-9",
    category: "infographic",
    title: "手寫手帳重點貼紙素材 (Bullet Journal Doodles)",
    description: "手繪箭頭、重點螢光筆、小插圖點綴素材，適合學員用來裝飾數位筆記，強化親切手感。",
    previewClass: "preview-info-sticker",
    promptTemplate: "A sticker sheet of cute hand-drawn arrows, lightbulb icons, and dynamic speech bubbles, digital bullet journal style, friendly doodles, isolated on a pure white background"
  },
  {
    id: "info-10",
    category: "infographic",
    title: "行銷提案 2D 扁平圖 (2D Flat Infographic)",
    description: "乾淨俐落的幾何線條，色調和諧舒適，非常適合與商業模式、提案概念圖表結合。",
    previewClass: "preview-info-flow",
    promptTemplate: "An infographic poster template for social media, [主題], 3 clear steps with flat vector style icons, clean layout, space for text, harmonized presentation design --ar 4:5"
  },
  // 📂 新增：黃金圈思維框架（Simon Sinek 經典 Why-How-What 同心圓排版）
  {
    id: "info-11",
    category: "infographic",
    title: "黃金圈思維框架 (Golden Circle Diagram)",
    description: "【思維模型】Simon Sinek 同心圓架構，中心 Why（亮橘核心）、中圈 How、外圈 What，梳理品牌與觀點的終極知識圓盤。",
    previewClass: "preview-info-mind",
    promptTemplate: "A professional Golden Circle infographic diagram explaining \"[主題]\". Features three nested concentric circles labeled \"WHY\" in the glowing center circle, \"HOW\" in the middle ring, and \"WHAT\" in the outer ring. Beautiful corporate gradient color scheme, high contrast modern typography framework, structured labels with pointer lines, vector style, clean off-white background."
  },
  // 📂 新增：四象限矩陣分析圖（時間管理、SWOT、策略分析最佳知識圖）
  {
    id: "info-12",
    category: "infographic",
    title: "四象限矩陣分析圖 (2x2 Quadrant Matrix)",
    description: "【策略分析】橫軸重要度、縱軸緊急度，四格色塊區隔，最適合時間管理與決策梳理。",
    previewClass: "preview-info-comic", // 使用四格預覽
    promptTemplate: "A modern 2x2 matrix infographic analysis chart for \"[主題]\". The canvas is divided into four equal quadrants by a vertical axis and a horizontal axis. Each quadrant has a soft pastel color block background, labeled with a bold quadrant title and a small flat vector icon. Clear axis labels with thin black lines, clean geometric layout, modern executive presentation style."
  },
  // 📂 保留：大腦文字大綱轉譯器（心得一鍵轉懶人包文字大綱）
  {
    id: "info-13",
    category: "infographic",
    title: "🧠 心得轉懶人包文字大綱 (Brain Text Organizer)",
    description: "【文字工具】將生硬的讀書心得或上課內容，一鍵轉化為 3 頁奶油極簡風懶人包文字大綱與畫面建議！",
    previewClass: "preview-info-cream",
    promptTemplate: "請將以下這段我的學習心得：「[主題]」，轉化為 3 頁的「奶油極簡風」社群懶人包大綱。請幫我規劃：第一頁（吸睛大標與副標）、第二頁（核心痛點與溫柔金句）、第三頁（行動指引），並為每一頁提供一個適合用奶油色系、不對稱排版的視覺畫面建議。"
  },

  // === 🎨 三; AI 畫圖風格 (Category: drawing) — 願景板、插圖、低干擾知性美 ===
  // 📂 生圖優化：捨棄過於花俏社群風，全面聚焦於「適合做簡報/懶人包插圖、願景板、低雜訊且有知性美學」
  {
    id: "art-1",
    category: "drawing",
    title: "極簡向量扁平插畫 (Flat Vector)",
    description: "線條乾淨、飽和度低，最適合用來做簡報或懶人包中的「概念說明插圖」，完全不喧賓奪主。",
    previewClass: "preview-art-vector",
    promptTemplate: "Minimalist flat vector illustration, [描述主體], clean lines, bold geometric shapes, limited cohesive color scheme, no gradients, elegant simplicity, modern corporate tech illustration style. --ar 1:1"
  },
  {
    id: "art-2",
    category: "drawing",
    title: "現代寫意水墨風 (Ink Wash Art)",
    description: "黑白灰色調搭配大氣留白，極具東方禪意與詩意，適合表達深邃、內斂的心境或哲學觀點。",
    previewClass: "preview-art-ink",
    promptTemplate: "Exquisite traditional Chinese ink wash painting, [描述主體] with minimalist brushstrokes, beautiful ink diffusion on textured Xuan paper, artistic blank space (Ma-Guo composition), elegant poetic atmosphere. --ar 16:9"
  },
  {
    id: "art-3",
    category: "drawing",
    title: "溫馨雙色水彩插畫 (Cozy Watercolor)",
    description: "淡淡的水彩暈染與柔和色調，帶有溫暖的氣質，適合呈現感性思維或生活感悟。",
    previewClass: "preview-art-watercolor",
    promptTemplate: "A warm and cozy watercolor illustration of [描述主體], soft wet-on-wet watercolor textures, gentle pencil sketches visible underneath, dreamy pastel tones, warm sunbeams filtering through, peaceful mood, high quality. --ar 4:3"
  },
  {
    id: "art-4",
    category: "drawing",
    title: "新海誠唯美動漫風 (Anime Shinkai Sky)",
    description: "大片蔚藍天空與巨大白雲，象徵開闊、希望與夢想，是學員製作「未來願景」的最佳背景。",
    previewClass: "preview-art-anime",
    promptTemplate: "Breathtaking anime style, inspired by Makoto Shinkai, [描述主體] under a majestic sky filled with massive glowing clouds, twilight hour, volumetric sunbeams, hyper-detailed background, emotional and nostalgic atmosphere. --ar 16:9"
  },
  {
    id: "art-5",
    category: "drawing",
    title: "願景顯化背影風 (Vision Board Behind-View)",
    description: "【生涯設計】以第一人稱背影眺望理想場景（如海邊日落、個人書房），代入感極強，生涯設計與顯化核心。",
    previewClass: "preview-art-vision",
    promptTemplate: "A wide shot from behind of a person looking at [描述主體], conceptual illustration, visual shorthand for financial freedom, aesthetic lifestyle, slow living texture, soft atmospheric lighting."
  },
  {
    id: "art-6",
    category: "drawing",
    title: "電影分鏡故事線 (Cinematic Storyboard Grid)",
    description: "【故事敘事】黑白線稿分鏡圖，適合學員用來把一段心路歷程、創業故事、或是改變習慣的過程，用分鏡圖敘事表達。",
    previewClass: "preview-art-storyboard",
    promptTemplate: "Cinematic storyboard panels depicting [描述主體], aspect ratio 16:9, sequential visual narrative layout, rough digital ink sketch with monochrome grayscale shading, dramatic high-contrast film lighting, scene-by-scene progression."
  },
  {
    id: "art-7",
    category: "drawing",
    title: "等角投影 3D 微縮模型 (Isometric Diorama)",
    description: "【系統具象】像樂高一樣的 3D 微縮世界，用立體方塊來具象化一個「商業系統、生活習慣、或是知識框架」。",
    previewClass: "preview-art-miniature", // 使用微縮預覽
    promptTemplate: "Isometric 3D projection diorama of [描述主體], a micro world miniature model on a glowing dark base, clean isometric alignment, sleek diorama style, highly detailed miniature textures, high contrast minimalism."
  },
  {
    id: "art-8",
    category: "drawing",
    title: "溫暖手作羊毛氈 (Cozy Felt Texture)",
    description: "【親密溫暖】軟萌溫暖的手作毛線編織質感，適合表達親密關係、自我關懷、或是手感品牌溫度。",
    previewClass: "preview-art-knitted", // 使用針織預覽
    promptTemplate: "Needle felting texture, cozy knitted wool material, soft fuzzy fibers representing [描述主體], stop-motion animation aesthetic, warm family vibe, highly detailed handcrafted details."
  },
  {
    id: "art-9",
    category: "drawing",
    title: "精緻紙雕疊層藝術 (Layered Papercut Craft)",
    description: "【工藝美學】利用重疊紙張與陰影，營造出深邃的立體深度，具備極高的工藝美學與專注感。",
    previewClass: "preview-art-papercut",
    promptTemplate: "Layered papercut craft art, [描述主體] in a dense magical forest, 3D depth created by multiple paper layers, intricate shadows between layers, warm cozy lighting from within, soft textured paper, craft aesthetic. --ar 4:3"
  },
  {
    id: "art-10",
    category: "drawing",
    title: "現代浮世繪古典風 (Modern Ukiyo-e Classic)",
    description: "古典線條與平塗色彩，適合用來表達傳統與現代的融合、歷史文化知識點的插圖。",
    previewClass: "preview-art-ukiyoe",
    promptTemplate: "Modern Ukiyo-e style, [描述主體] depicted with traditional Japanese woodblock print aesthetics, bold black outlines, flat elegant colors, stylized wind and wave patterns, modern subject mixed with ancient Edo style. --ar 3:4"
  },
  // 📂 新增：黑白簡約線稿筆記（極致乾淨，極適合做學員教材/簡報/懶人包中的無雜訊插圖）
  {
    id: "art-11",
    category: "drawing",
    title: "黑白簡約線稿筆記 (Minimalist Line Art Sketch)",
    description: "【教材插圖】極致乾淨純白底、簡約的灰黑鋼筆線稿、局部點綴發光淡黃。無任何雜訊干擾的知識概念插圖！",
    previewClass: "preview-info-sticker", // 使用貼紙/線條風格預覽
    promptTemplate: "A minimalist black ink line art sketch of [描述主體], clean elegant contour lines, sparse shading, isolated on pure white background, with a subtle pop of light yellow accent color, modern editorial sketch style, high legibility."
  },
  // 📂 新增：復古銅版紙雕刻插圖（模仿 19 世紀百科全書，帶有厚重的知性、學術與權威古典美）
  {
    id: "art-12",
    category: "drawing",
    title: "復古銅版紙雕刻插圖 (Vintage Engraving Etching)",
    description: "【經典知性】模仿 19 世紀百科全書的精細銅版畫或木刻雕版畫質感。黑白鋼筆排線，充滿經典與權威知性美。",
    previewClass: "preview-ppt-retro", // 使用復古紙預覽
    promptTemplate: "A vintage 19th-century scientific engraving illustration depicting [描述主體], classic woodcut style, detailed cross-hatching and fine line etching, monochrome ink on aged yellowed paper background, academic encyclopedia aesthetic."
  },
  // 📂 新增：精緻手繪心智圖藍圖背景（帶有強烈的思維整理與工程圖探索感）
  {
    id: "art-13",
    category: "drawing",
    title: "手繪心智圖藍圖背景 (Mindmap Chalk Blueprint)",
    description: "【思維探索】仿造工程藍圖或黑板粉筆塗鴉。深藍底配上精緻的手繪粉筆感線條與節點，帶有強烈思考感。",
    previewClass: "preview-info-timeline", // 使用時間軸/連線風格預覽
    promptTemplate: "A hand-drawn chalk mindmap sketch explaining [描述主體], technical engineering blueprint style, white chalk lines and architectural drawings on a deep blueprint blue grid background, highly detailed technical sketches, mind-mapping aesthetic."
  }
];

// --- DOM 節點獲取 ---
const globalThemeInput = document.getElementById("global-theme");
const globalSubjectInput = document.getElementById("global-subject");
const categoryButtons = document.querySelectorAll(".tab-btn");
const styleSearch = document.getElementById("style-search");
const clearSearchBtn = document.getElementById("clear-search");
const styleCardsContainer = document.getElementById("style-cards-container");
const noResultsCard = document.getElementById("no-results");
const toastContainer = document.getElementById("toast-container");

// 當前過濾狀態
// 📂 視覺減噪優化：初始只載入簡報分類的 12 張卡片，拒絕滿版 38 張的雜亂感！
let currentCategory = "presentation";
let searchQuery = "";

// --- 核心邏輯：將範本中的變數替換為使用者的實際輸入，並保留高亮標籤 ---
/**
 * 格式化提示詞：將 [主題] 與 [描述主體] 包裝成帶有 <mark> 的 HTML 元素，方便在網頁卡片中預覽
 */
function getFormattedPromptHTML(template, theme, subject) {
  let formatted = template;
  formatted = formatted.replaceAll("[主題]", `<mark class="var-theme">${escapeHTML(theme)}</mark>`);
  formatted = formatted.replaceAll("[描述主體]", `<mark class="var-subject">${escapeHTML(subject)}</mark>`);
  return formatted;
}

/**
 * 獲取乾淨的純文字提示詞（去除 HTML 標籤，用於複製到剪貼簿）
 */
function getCleanPromptText(template, theme, subject) {
  let text = template;
  text = text.replaceAll("[主題]", theme);
  text = text.replaceAll("[描述主體]", subject);
  return text;
}

/**
 * 安全的 HTML 轉義，防止使用者輸入惡意程式碼
 */
function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// --- 卡片渲染引擎 ---
function renderCards() {
  styleCardsContainer.innerHTML = "";

  const themeValue = globalThemeInput.value.trim() || "時間管理與高效工作術";
  const subjectValue = globalSubjectInput.value.trim() || "一個在森林裡露營看星空的宇航員";

  const filteredData = stylesData.filter(style => {
    const matchCategory = (currentCategory === "all" || style.category === currentCategory);
    const matchSearch = (
      style.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      style.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      style.promptTemplate.toLowerCase().includes(searchQuery.toLowerCase())
    );
    return matchCategory && matchSearch;
  });

  if (filteredData.length === 0) {
    noResultsCard.style.display = "block";
    return;
  } else {
    noResultsCard.style.display = "none";
  }

  filteredData.forEach((style) => {
    const card = document.createElement("div");
    card.className = "style-card";
    card.setAttribute("data-id", style.id);
    card.setAttribute("data-type", style.category);

    const categoryName = {
      presentation: "📊 簡報風格",
      infographic: "📝 懶人包排版",
      drawing: "🎨 AI 畫圖"
    }[style.category];

    let previewInnerContent = "";
    if (style.previewClass === "preview-art-papercut") {
      previewInnerContent = `
        <div class="paper-layer-1">
          <div class="paper-layer-2">
            <div class="paper-layer-3"></div>
          </div>
        </div>
      `;
    } else if (style.previewClass === "preview-info-comic") {
      previewInnerContent = `
        <div class="comic-panel panel-1">😭</div>
        <div class="comic-panel panel-2">❓</div>
        <div class="comic-panel panel-3">➡️</div>
        <div class="comic-panel panel-4"></div>
      `;
    } else if (style.previewClass === "preview-info-flow") {
      previewInnerContent = `
        <div class="flow-dot">1</div>
        <div class="flow-dot dot-2">2</div>
        <div class="flow-dot dot-3">3</div>
      `;
    } else if (style.previewClass === "preview-info-qa") {
      previewInnerContent = `
        <div class="qa-bar qa-q">Q: 怎麼做最快？</div>
        <div class="qa-bar qa-a">A: 複製這套 Prompt！</div>
      `;
    } else if (style.previewClass === "preview-info-list") {
      previewInnerContent = `
        <div class="list-item"><span class="list-check">✓</span><span class="list-line"></span></div>
        <div class="list-item"><span class="list-check">✓</span><span class="list-line"></span></div>
        <div class="list-item"><span class="list-check">✓</span><span class="list-line"></span></div>
      `;
    } else if (style.previewClass === "preview-info-grid") {
      previewInnerContent = `
        <div class="grid-cell"></div>
        <div class="grid-cell"></div>
        <div class="grid-cell"></div>
        <div class="grid-cell"></div>
      `;
    } else if (style.previewClass === "preview-info-timeline") {
      previewInnerContent = `
        <div class="time-node"></div>
        <div class="time-node node-2"></div>
        <div class="time-node node-3"></div>
      `;
    } else if (style.previewClass === "preview-info-mind") {
      previewInnerContent = `
        <svg><line x1="50%" y1="50%" x2="100px" y2="30px" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/><line x1="50%" y1="50%" x2="260px" y2="130px" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/><line x1="50%" y1="50%" x2="280px" y2="100px" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/><line x1="50%" y1="50%" x2="80px" y2="60px" stroke="rgba(255,255,255,0.15)" stroke-width="1.5"/></svg>
        <div class="mind-center"></div>
        <div class="mind-node n-1"></div>
        <div class="mind-node n-2"></div>
        <div class="mind-node n-3"></div>
        <div class="mind-node n-4"></div>
      `;
    } else if (style.previewClass === "preview-art-storyboard") {
      previewInnerContent = `
        <div class="story-cell"></div>
        <div class="story-cell"></div>
        <div class="story-cell"></div>
      `;
    }

    const formattedPrompt = getFormattedPromptHTML(style.promptTemplate, themeValue, subjectValue);

    card.innerHTML = `
      <div class="card-top">
        <span class="card-category-badge">${categoryName}</span>
        <h2>${style.title}</h2>
        <p class="card-description">${style.description}</p>
      </div>
      
      <!-- 純 CSS 風格縮圖展示區，讓學員用畫面感受風格 -->
      <div class="visual-preview ${style.previewClass}">
        ${previewInnerContent}
      </div>
      
      <div class="card-body">
        <div class="prompt-box">
          <pre>${formattedPrompt}</pre>
        </div>
        <div class="card-actions">
          <button class="btn-copy" onclick="copyPrompt('${style.id}')">
            <span>📋</span> 複製這套指令
          </button>
        </div>
      </div>
    `;

    styleCardsContainer.appendChild(card);
  });
}

// --- 實時變數魔術貼：輸入時自動更新，並添加炫麗的閃爍視覺反饋 ---
function updateVariablesLive(e) {
  const isTheme = e.target.id === "global-theme";
  const newValue = e.target.value.trim();

  if (isTheme) {
    const themeMarks = document.querySelectorAll(".var-theme");
    themeMarks.forEach(mark => {
      mark.textContent = newValue || "時間管理與高效工作術";
      mark.classList.remove("highlight-change");
      void mark.offsetWidth; // 強制重繪以重置 CSS 動畫
      mark.classList.add("highlight-change");
    });
  } else {
    const subjectMarks = document.querySelectorAll(".var-subject");
    subjectMarks.forEach(mark => {
      mark.textContent = newValue || "一個在森林裡露營看星空的宇航員";
      mark.classList.remove("highlight-change");
      void mark.offsetWidth; // 強制重繪
      mark.classList.add("highlight-change");
    });
  }
}

// 綁定輸入事件
globalThemeInput.addEventListener("input", updateVariablesLive);
globalSubjectInput.addEventListener("input", updateVariablesLive);

// --- 分類與搜尋過濾器邏輯 ---

// 分類切換按鈕事件
categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    currentCategory = button.getAttribute("data-category");
    renderCards();
  });
});

// 關鍵字搜尋事件
styleSearch.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  
  if (searchQuery.length > 0) {
    clearSearchBtn.style.display = "block";
  } else {
    clearSearchBtn.style.display = "none";
  }
  
  renderCards();
});

// 清空搜尋內容
clearSearchBtn.addEventListener("click", () => {
  styleSearch.value = "";
  searchQuery = "";
  clearSearchBtn.style.display = "none";
  styleSearch.focus();
  renderCards();
});


// --- 一鍵複製提示詞功能 ---
window.copyPrompt = function(styleId) {
  const style = stylesData.find(item => item.id === styleId);
  if (!style) return;

  const themeValue = globalThemeInput.value.trim() || "時間管理與高效工作術";
  const subjectValue = globalSubjectInput.value.trim() || "一個在森林裡露營看星空的宇航員";

  const cleanPrompt = getCleanPromptText(style.promptTemplate, themeValue, subjectValue);

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(cleanPrompt)
      .then(() => {
        showToast(`✨ 「${style.title}」指令複製成功！已填入您的工作坊變數！`);
      })
      .catch((err) => {
        console.error("Clipboard API 複製失敗，嘗試備用方案: ", err);
        fallbackCopyText(cleanPrompt, style.title);
      });
  } else {
    fallbackCopyText(cleanPrompt, style.title);
  }
};

/**
 * 傳統複製方案
 */
function fallbackCopyText(text, title) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  
  textArea.style.position = "fixed";
  textArea.style.top = "0";
  textArea.style.left = "0";
  textArea.style.width = "2em";
  textArea.style.height = "2em";
  textArea.style.padding = "0";
  textArea.style.border = "none";
  textArea.style.outline = "none";
  textArea.style.boxShadow = "none";
  textArea.style.background = "transparent";
  
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    const successful = document.execCommand("copy");
    if (successful) {
      showToast(`✨ 「${title}」指令複製成功！（已自動套用您的變數）`);
    } else {
      showToast("❌ 複製失敗，請手動選取文字複製。");
    }
  } catch (err) {
    console.error("備用方案執行時出錯: ", err);
    showToast("❌ 您的瀏覽器不支援一鍵複製，請手動選取。");
  }

  document.body.removeChild(textArea);
}

// --- Toast 成功氣泡提示渲染 ---
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>⚡</span> ${message}`;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// --- 初始化加載網頁 ---
document.addEventListener("DOMContentLoaded", () => {
  renderCards();
});
