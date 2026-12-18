import { t, type L } from "@/lib/i18n";

/**
 * Every word on the site lives here, in both languages.
 *
 * Section names stay professional. The world only ever speaks in the small
 * secondary label underneath — a recruiter reads "Projects", the atmosphere
 * lives in the line below it.
 */

export const profile = {
  name: "Trương Vĩnh Thành",
  nameLatin: "Truong Vinh Thanh",
  initials: "TVT",

  discipline: t(
    "Full-Stack Software Engineer · Frontend Engineer",
    "Kỹ sư phần mềm Full-stack · Frontend",
  ),
  role: t(
    "Full-Stack Software Engineer · Frontend Engineer",
    "Kỹ sư phần mềm Full-stack · Frontend",
  ),
  statement: t(
    "I build React and Next.js products, real-time interfaces, and the backend systems that keep business data consistent.",
    "Tôi xây dựng sản phẩm React và Next.js, giao diện thời gian thực và hệ thống backend bảo toàn tính nhất quán của dữ liệu nghiệp vụ.",
  ),

  location: t("Ho Chi Minh City", "TP. Hồ Chí Minh"),
  locationFull: t("Ho Chi Minh City, Vietnam", "TP. Hồ Chí Minh, Việt Nam"),
  availability: t("Available for opportunities", "Sẵn sàng cho cơ hội mới"),
  headline: "Full-Stack · Next.js · TypeScript · AI Workflows",

  email: "tvinhthanhsg@gmail.com",
  phone: "+84 797 200 168",
  phoneHref: "+84797200168",
  github: "tvinhthanh",
  githubUrl: "https://github.com/tvinhthanh",
  linkedinUrl:
    "https://www.linkedin.com/in/v%C4%A9nh-th%C3%A0nh-tr%C6%B0%C6%A1ng-44a62b343",
  siteUrl: "https://tvinhthanh-portfolio.vercel.app",

  intro: t(
    "I build business systems: point-of-sale, rental, warehouse, e-commerce. The part I care about is the part that usually gets skipped — the data model, where the transaction boundary sits, and what the system does when the happy path doesn't happen.",
    "Tôi làm hệ thống nghiệp vụ: bán hàng tại quầy, cho thuê xe, kho, thương mại điện tử. Phần tôi quan tâm lại là phần hay bị bỏ qua — mô hình dữ liệu, ranh giới transaction nằm ở đâu, và hệ thống xử lý thế nào khi luồng thuận lợi không xảy ra.",
  ),
  introSecondary: t(
    "Lately most of my time goes to AI coding agents and context engineering: I maintain reusable AI engineering rules covering architecture, database safety, security, testing and code review.",
    "Gần đây phần lớn thời gian của tôi dành cho AI coding agent và context engineering: tôi duy trì bộ quy tắc kỹ thuật dùng lại được cho AI bao gồm kiến trúc, an toàn database, bảo mật, kiểm thử và review code.",
  ),

  facts: [
    { label: t("Role", "Vai trò"), value: t("Full-Stack Software Engineer · Frontend Engineer", "Kỹ sư phần mềm Full-stack · Frontend") },
    { label: t("Based in", "Ở tại"), value: t("Ho Chi Minh City, Vietnam", "TP. Hồ Chí Minh, Việt Nam") },
    { label: t("Experience", "Kinh nghiệm"), value: t("Nearly 4 years, since Jan 2023", "Gần 4 năm, từ 01/2023") },
    { label: t("Public repositories", "Repository công khai"), value: t("40 on GitHub", "40 trên GitHub") },
    { label: t("Languages", "Ngôn ngữ"), value: t("Vietnamese, English", "Tiếng Việt, tiếng Anh") },
  ],
};

/* Navigation lives in rooms.ts: the site is a set of rooms now, not one
   page of sections. */

/* ------------------------------------------------------------------ *
 * The thesis. Everything else on the page is evidence for it.         *
 * ------------------------------------------------------------------ */

export const philosophy = {
  eyebrow: t("Core engineering principles across frontend & backend", "Nguyên tắc kỹ thuật xuyên suốt frontend và backend"),
  statement: t(
    "Data integrity at the system boundary, deterministic state fidelity at the interface.",
    "Bảo toàn tính đúng đắn ở tầng dữ liệu, chuẩn xác và mượt mà ở tầng giao diện người dùng.",
  ),
  closing: t(
    "Whether it is an immutable database ledger or a resilient client state machine, shortcuts taken at the data layer always become expensive bugs at the interface.",
    "Dù là một cột sổ cái bất biến phía backend hay một state machine chặt chẽ phía frontend, mọi lối tắt ở tầng dữ liệu đều sẽ trở thành lỗi đắt giá ngay trên trải nghiệm người dùng.",
  ),
  examples: [
    {
      where: t("UI State & Hydration", "State giao diện & Hydration"),
      how: t(
        "Client state is a deterministic projection of server truth, never a desynchronised parallel copy. Form drafts and user inputs snapshot locally so network drops or hydration never wipe user keystrokes.",
        "State giao diện là hình chiếu chuẩn xác từ server, không lưu bản sao song song dễ lệch nhau. Bản nháp form và thao tác được snapshot cục bộ để mất mạng hay hydration cũng không bao giờ mất dữ liệu người dùng nhập.",
      ),
    },
    {
      where: t("Optimistic UI & Rollback", "UI Lạc quan & Hoàn tác"),
      how: t(
        "Immediate UI feedback keeps interactions instant and fluid, but every mutation carries an explicit compensation rollback. The interface never falsely claims success until the server commits.",
        "Cập nhật giao diện tức thì cho trải nghiệm mượt mà, nhưng mọi thao tác đột biến đều có cơ chế rollback tường minh nếu server từ chối. Giao diện không bao giờ tự nhận thành công trước khi hệ thống xác nhận.",
      ),
    },
    {
      where: t("Layout & Performance", "Hiệu năng hiển thị & Layout"),
      how: t(
        "Reserve space for dynamic content to reduce layout shifts. Render critical content on the server and defer heavy visual assets until needed.",
        "Giữ chỗ cho nội dung động để giảm dịch chuyển bố cục. Render nội dung cốt lõi phía server và trì hoãn tải tài nguyên đồ họa nặng đến khi cần.",
      ),
    },
    {
      where: t("Error Boundaries & Offline", "Phân tách lỗi & Ngoại tuyến"),
      how: t(
        "Every critical user journey is wrapped with granular error boundaries and explicit permission/empty states. A failed microservice or third-party script never white-screens the application.",
        "Mỗi luồng người dùng đều có Error Boundary cô lập cùng trạng thái lỗi/rỗng rõ ràng. Một API bên thứ ba gặp sự cố không bao giờ làm trắng toàn bộ trang web.",
      ),
    },
    {
      where: t("Point of sale", "Bán hàng tại quầy"),
      how: t(
        "The cashbook rejects UPDATE and DELETE. Order lines snapshot price and cost at the moment of sale, so changing a recipe next month cannot rewrite last month's profit.",
        "Sổ quỹ từ chối UPDATE và DELETE. Dòng đơn hàng chụp lại giá bán và giá vốn ngay lúc bán, nên tháng sau sửa công thức cũng không viết lại được lợi nhuận tháng trước.",
      ),
    },
    {
      where: t("POS on Supabase", "POS trên Supabase"),
      how: t(
        "The same rules pushed down into Postgres triggers and row-level security — where a future endpoint cannot forget to call them.",
        "Cùng bộ quy tắc đó đẩy xuống trigger Postgres và row-level security — nơi mà một endpoint viết sau này không thể quên gọi.",
      ),
    },
    {
      where: t("Warehouse", "Kho"),
      how: t(
        "InventoryLog is the truth; the current stock figure is a position derived from it. Stock takes record the difference instead of overwriting it.",
        "InventoryLog mới là sự thật; con số tồn hiện tại chỉ là trạng thái suy ra từ đó. Kiểm kê ghi lại phần chênh lệch thay vì ghi đè.",
      ),
    },
    {
      where: t("Vehicle rental", "Cho thuê xe"),
      how: t(
        "Handover and return are two separately dated condition records. Rental disputes are never about the rate — they are about whether that scratch was already there.",
        "Giao xe và nhận xe là hai bản ghi tình trạng có ngày riêng. Tranh chấp thuê xe chưa bao giờ nằm ở giá — nó nằm ở vết xước kia đã có sẵn hay chưa.",
      ),
    },
  ],
};

/* ------------------------------------------------------------------ *
 * Experience                                                          *
 * ------------------------------------------------------------------ */

export type Role = {
  id: string;
  company: string;
  title: L;
  employmentType?: L;
  start: string;
  end: string | null;
  location: L;
  summary: L;
  work: L[];
  stack: string[];
};

export const roles: Role[] = [
  {
    id: "thangchin",
    company: "TGR Fusion",
    title: t("Full-Stack Software Engineer", "Full-Stack Software Engineer"),
    employmentType: t("Full-time", "Toàn thời gian"),
    start: "2025-06",
    end: null,
    location: t("Ho Chi Minh City", "TP. Hồ Chí Minh"),
    summary: t(
      "PVT.SPACE and its sister social and content platforms, web and mobile. I own the Next.js frontend and work in the NestJS services behind it — messaging, calls, wallets, payments.",
      "PVT.SPACE và các nền tảng mạng xã hội, nội dung đi kèm, cả web lẫn mobile. Tôi phụ trách frontend Next.js và làm cả các service NestJS phía sau — nhắn tin, gọi thoại, ví, thanh toán.",
    ),
    work: [
      t(
        "Took the production Next.js app from PageSpeed 61 / 60 to 97 / 99 (mobile / desktop), with Accessibility and SEO at 100; SSR, metadata and multilingual delivery across 28 locales.",
        "Đưa ứng dụng Next.js đang chạy thật từ PageSpeed 61 / 60 lên 97 / 99 (mobile / desktop), Accessibility và SEO đạt 100; SSR, metadata và nội dung đa ngôn ngữ cho 28 locale.",
      ),
      t(
        "Built mobile-first interfaces and PWA capabilities for messaging, community and voice/video calls; fixed socket reconnection and browser camera/microphone permission handling.",
        "Dựng giao diện mobile-first và tính năng PWA cho nhắn tin, cộng đồng và gọi thoại/video; xử lý lỗi kết nối lại socket và quyền camera/micro của trình duyệt.",
      ),
      t(
        "Implemented Redux flows for authentication, subscriptions, wallets and payments; integrated Stripe, MassPay and Veriff for payment, payout and identity verification.",
        "Viết luồng Redux cho đăng nhập, gói thuê bao, ví và thanh toán; tích hợp Stripe, MassPay và Veriff cho thanh toán, chi trả và xác minh danh tính.",
      ),
      t(
        "Integrated OpenAI and Whisper for transcription and translation; contributed to NestJS services on MongoDB, Redis and BullMQ.",
        "Tích hợp OpenAI và Whisper để chuyển giọng nói thành văn bản và dịch; tham gia các service NestJS dùng MongoDB, Redis và BullMQ.",
      ),
      t(
        "Delivered React Native CLI features for the mobile apps and worked with product, QA and design through Git/Jira.",
        "Làm tính năng React Native CLI cho ứng dụng mobile và phối hợp với product, QA, design qua Git/Jira.",
      ),
    ],
    stack: ["Next.js", "React", "TypeScript", "Redux", "PWA", "Socket.IO", "WebRTC", "NestJS", "MongoDB", "Redis", "BullMQ", "OpenAI", "React Native"],
  },
  {
    id: "playouu",
    company: "Playouu",
    title: t("Frontend / Full-Stack Developer", "Frontend / Full-Stack Developer"),
    employmentType: t("Part-time · Hourly Contract", "Bán thời gian · Theo giờ"),
    start: "2024-06",
    end: "2026-06",
    location: t("Ho Chi Minh City", "TP. Hồ Chí Minh"),
    summary: t(
      "A jewelry storefront and the BackOffice that runs it — product variants, pricing, several markets — plus Flutter work on the mobile side.",
      "Một cửa hàng trang sức trực tuyến và BackOffice vận hành nó — biến thể sản phẩm, giá, nhiều thị trường — cùng phần việc Flutter phía mobile.",
    ),
    work: [
      t(
        "Built the jewelry storefront and BackOffice dashboards with React, Next.js and TypeScript: product variants, pricing and multi-market management.",
        "Xây cửa hàng trang sức và dashboard BackOffice bằng React, Next.js và TypeScript: biến thể sản phẩm, giá và quản lý nhiều thị trường.",
      ),
      t(
        "Added interactive 3D product views so customers can turn a piece over before buying it.",
        "Thêm khung xem sản phẩm 3D tương tác để khách xoay ngắm món trang sức trước khi mua.",
      ),
      t(
        "Delivered Flutter features, animations and API integrations; fixed UI issues that only showed up on one platform.",
        "Làm tính năng Flutter, animation và tích hợp API; sửa các lỗi UI chỉ xuất hiện trên một nền tảng.",
      ),
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js", "Flutter"],
  },
  {
    id: "freelance",
    company: "Freelance",
    title: t("Full-Stack Developer", "Full-Stack Developer"),
    employmentType: t("Part-time · Project-based", "Bán thời gian · Theo dự án"),
    start: "2023-01",
    end: null,
    location: t("Remote", "Từ xa"),
    summary: t(
      "Project-based client work running alongside my full-time role: I take the requirement, pick the stack it actually needs, and deliver it.",
      "Việc theo dự án cho khách, chạy song song với công việc chính: tôi nhận yêu cầu, chọn stack mà bài toán thực sự cần, rồi bàn giao.",
    ),
    work: [
      t(
        "Develop and maintain project-based web applications using React/Next.js, Node.js/NestJS, Laravel/PHP, C#, and WordPress/CMS based on client requirements.",
        "Phát triển và bảo trì ứng dụng web theo dự án bằng React/Next.js, Node.js/NestJS, Laravel/PHP, C#, và WordPress/CMS theo yêu cầu của khách hàng.",
      ),
      t(
        "Build responsive, reusable interfaces, integrate REST APIs, and implement backend/database features and third-party integrations when required.",
        "Dựng giao diện responsive dùng lại được, tích hợp REST API, xây dựng tính năng backend/database và tích hợp dịch vụ bên thứ ba.",
      ),
      t(
        "Work directly with clients to clarify requirements, estimate scope, troubleshoot issues, and deliver maintainable production-ready features.",
        "Làm việc trực tiếp với khách để làm rõ yêu cầu, ước lượng scope, xử lý lỗi và bàn giao tính năng sẵn sàng cho production.",
      ),
      t(
        "Apply technical SEO and performance practices including semantic HTML, metadata, image optimization, lazy loading, caching, and Core Web Vitals improvements.",
        "Áp dụng các kỹ thuật SEO và tối ưu hiệu năng bao gồm semantic HTML, metadata, tối ưu hình ảnh, lazy loading, caching và Core Web Vitals.",
      ),
    ],
    stack: ["React", "Next.js", "Node.js", "NestJS", "Laravel", "C#", "WordPress", "Payload CMS", "Technical SEO"],
  },
];

/* ------------------------------------------------------------------ *
 * The expertise map. `depth` drives how dense and how bright a        *
 * segment is drawn — it is a claim about breadth and confidence, not  *
 * a percentage, and it is never printed as a number.                  *
 * ------------------------------------------------------------------ */

export type Domain = {
  id: string;
  label: L;
  /** Ring label. Short by necessity — a long one collides with its neighbour. */
  short: string;
  aside: L;
  depth: 1 | 2 | 3 | 4 | 5;
  items: string[];
};

export const domains: Domain[] = [
  {
    id: "frontend",
    short: "Frontend",
    label: t("Frontend", "Frontend"),
    aside: t("Interface and interaction", "Giao diện và tương tác"),
    depth: 5,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "SCSS",
      "Bootstrap",
      "SWR",
      "Vite",
      "Redux / Zustand",
      "PWA",
      "Angular",
      "Vue",
      "Nuxt",
      "Responsive UI",
      "State management",
      "API integration",
      "Performance optimisation",
    ],
  },
  {
    id: "backend",
    short: "Backend",
    label: t("Backend", "Backend"),
    aside: t("Services and system design", "Dịch vụ và thiết kế hệ thống"),
    depth: 5,
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Laravel / PHP",
      "C#",
      "RESTful APIs",
      "Socket.IO / WebSocket",
      "WebRTC",
      "Webhooks",
      "BullMQ",
      "Background jobs",
      "System design",
    ],
  },
  {
    id: "ai",
    short: "AI Dev",
    label: t("AI-Assisted Development", "AI-Assisted Development"),
    aside: t("Context engineering & AI workflows", "Context engineering & quy trình AI"),
    depth: 5,
    items: [
      "Claude Code",
      "Cursor",
      "ChatGPT / Codex",
      "Context Engineering",
      "Prompt Engineering",
      "Agent Rules (.ai / system instructions)",
      "AI Coding Workflows",
      "AI-assisted Code Review",
      "AI-assisted Testing & Debugging",
      "MCP / Tool Integration",
      "OpenAI API",
      "LLM Integration",
    ],
  },
  {
    id: "motion",
    short: "3D",
    label: t("3D Web & Motion", "3D Web & Chuyển động"),
    aside: t("Scenes that load fast and degrade well", "Cảnh 3D tải nhanh và có đường lui"),
    depth: 3,
    items: [
      "Three.js / React Three Fiber",
      "WebGL",
      "GSAP / ScrollTrigger",
      "glTF / GLB",
      "meshopt / glTF-Transform",
      "Reduced-motion & WebGL fallbacks",
    ],
  },
  {
    id: "testing",
    short: "Testing",
    label: t("Testing", "Kiểm thử"),
    aside: t("Proof before release", "Bằng chứng trước khi phát hành"),
    depth: 4,
    items: [
      "Playwright",
      "End-to-end testing",
      "API & integration testing",
      "AI output testing",
      "Core Web Vitals",
    ],
  },
  {
    id: "database",
    short: "Data",
    label: t("Database", "Cơ sở dữ liệu"),
    aside: t("Data stores & caching", "Lưu trữ dữ liệu & caching"),
    depth: 4,
    items: ["PostgreSQL", "MongoDB (Mongoose)", "MySQL", "Redis", "Query design", "Caching"],
  },
  {
    id: "devops",
    short: "DevOps",
    label: t("DevOps / Infrastructure", "DevOps / Hạ tầng"),
    aside: t("Deployment & delivery", "Triển khai & phân phối"),
    depth: 3,
    items: [
      "Docker",
      "Nginx",
      "Cloudflare",
      "Ubuntu VPS",
      "Jenkins CI/CD",
      "Deployment",
      "Environment config",
    ],
  },
  {
    id: "mobile",
    short: "Mobile",
    label: t("Mobile & CMS", "Mobile & CMS"),
    aside: t("Cross-platform & content", "Ứng dụng đa nền tảng & CMS"),
    depth: 3,
    items: ["React Native", "Flutter", "Payload CMS", "WordPress (Flatsome)", "Spine animation"],
  },
  {
    id: "game",
    short: "Games",
    label: t("Games", "Game"),
    aside: t("Loops, state and animation", "Vòng lặp, trạng thái và animation"),
    depth: 2,
    items: ["Flame engine", "Spine animation", "BLoC state", "2D RPG systems", "Game balancing"],
  },
  {
    id: "tools",
    short: "Tools",
    label: t("Tools / Workflow", "Công cụ / Quy trình"),
    aside: t("Development & collaboration", "Quy trình & phối hợp"),
    depth: 4,
    items: [
      "Git",
      "GitHub",
      "npm / yarn",
      "Vite",
      "Webpack",
      "Jira",
      "Trello",
      "Notion",
      "Figma",
      "Postman",
      "Agile / Scrum",
    ],
  },
];

/* ------------------------------------------------------------------ */

export const education = {
  school: "Saigon Technology University",
  program: t("Information Technology", "Công nghệ thông tin"),
};

export const languages = [
  { name: t("Vietnamese", "Tiếng Việt"), level: t("Native", "Bản ngữ") },
  { name: t("English", "Tiếng Anh"), level: t("TOEIC 550", "TOEIC 550") },
];

export const resumes = [
  { label: t("Full-stack CV", "CV Full-stack"), file: "/cv/TruongVinhThanh-FullStack.pdf" },
  { label: t("Frontend CV", "CV Frontend"), file: "/cv/TruongVinhThanh-Frontend.pdf" },
];
