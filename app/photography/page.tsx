"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import styles from "./photography.module.scss";

/* ---------- site config ---------- */
const SITE_DOMAIN = "heying.eu.cc";
const SITE_URL = `https://${SITE_DOMAIN}`;

/* ---------- images (Unsplash) ---------- */
const IMAGES = {
  heroBg: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920&q=80",
  gallery: [
    { url: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80", title: "城市之夜", subtitle: "City Nightscape", wide: true, tall: false },
    { url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "山川壮阔", subtitle: "Mountain Majesty", wide: false, tall: true },
    { url: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80", title: "微距世界", subtitle: "Macro Details", wide: false, tall: false },
    { url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80", title: "森之秘境", subtitle: "Forest Magic", wide: false, tall: false },
    { url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80", title: "晨曦森林", subtitle: "Morning Light", wide: false, tall: false },
    { url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80", title: "日落海岸", subtitle: "Coastal Sunset", wide: true, tall: false },
    { url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80", title: "自然交响", subtitle: "Nature Symphony", wide: false, tall: false },
  ],
  featured: [
    { url: "https://images.unsplash.com/photo-1517816428104-797678c7cf0c?w=900&q=80", title: "人像摄影大师课", desc: "从构图到光影，掌握人像摄影的核心技巧", tag: "热门课程" },
    { url: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=900&q=80", title: "风光摄影进阶", desc: "探索自然之美，捕捉震撼 landscapes", tag: "进阶课程" },
  ],
};

/* ---------- hero slideshow images (street photography HD) ---------- */
const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=1920&q=80",
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80",
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1920&q=80",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",
];

/* ---------- street scene HD images for dynamic effect ---------- */
const STREET_IMAGES = [
  "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1920&q=80",
  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80",
  "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1920&q=80",
  "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=1920&q=80",
];

/* ---------- course data (with chapters) ---------- */
interface CourseChapter {
  num: number;
  title: string;
  duration: string;
  image: string;   // 高清街景动图（CSS 缩放动画）
}

interface Course {
  icon: string;
  level: string;
  title: string;
  desc: string;
  duration: string;
  students: string;
  instructor: string;
  chapters: CourseChapter[];
}

const ALL_COURSES: Course[] = [
  {
    icon: "📸", level: "入门", title: "摄影基础 — 从零开始",
    desc: "认识相机、理解曝光三要素、掌握构图法则，迈出摄影第一步。",
    duration: "12 课时", students: "12,340", instructor: "陈明远",
    chapters: [
      { num: 1, title: "巴黎街头·雨后的黄昏", duration: "动图", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80" },
      { num: 2, title: "东京涉谷·十字路口", duration: "动图", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80" },
      { num: 3, title: "香港霓虹·弥敦道夜景", duration: "动图", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80" },
      { num: 4, title: "伦敦雾都·泰晤士河畔", duration: "动图", image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800&q=80" },
      { num: 5, title: "纽约·时代广场人潮", duration: "动图", image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=800&q=80" },
      { num: 6, title: "阿姆斯特丹·运河晨光", duration: "动图", image: "https://images.unsplash.com/photo-1534447673768-b1b9a1a7c8e0?w=800&q=80" },
    ],
  },
  {
    icon: "🎨", level: "进阶", title: "光影与色彩美学",
    desc: "深入理解自然光与人工光，掌握色彩搭配与后期调色核心技术。",
    duration: "18 课时", students: "8,920", instructor: "林雨桐",
    chapters: [
      { num: 1, title: "金色时刻·旧金山大桥", duration: "动图", image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80" },
      { num: 2, title: "蓝色时刻·布拉格广场", duration: "动图", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800&q=80" },
      { num: 3, title: "暖色调·哈瓦那老街", duration: "动图", image: "https://images.unsplash.com/photo-1518638150340-f4b1bcfb0b7e?w=800&q=80" },
      { num: 4, title: "冷色调·冰岛极光", duration: "动图", image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=800&q=80" },
      { num: 5, title: "黑白·纽约地铁", duration: "动图", image: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=800&q=80" },
    ],
  },
  {
    icon: "👤", level: "高级", title: "人像摄影大师班",
    desc: "从沟通引导到布光精修，打造有情感有故事的人像作品。",
    duration: "24 课时", students: "6,450", instructor: "苏菲",
    chapters: [
      { num: 1, title: "威尼斯·面具下的眼神", duration: "动图", image: "https://images.unsplash.com/photo-1514896856000-91cb6de818e0?w=800&q=80" },
      { num: 2, title: "京都·和服与樱花", duration: "动图", image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800&q=80" },
      { num: 3, title: "印度·色彩节人像", duration: "动图", image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=800&q=80" },
      { num: 4, title: "古巴·街头舞者", duration: "动图", image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&q=80" },
      { num: 5, title: "伊斯坦布尔·市集光影", duration: "动图", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80" },
      { num: 6, title: "巴黎·咖啡馆肖像", duration: "动图", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
    ],
  },
  {
    icon: "🏔️", level: "进阶", title: "风光摄影实战",
    desc: "跋山涉水追逐光影，掌握风光摄影全流程与堆栈合成技术。",
    duration: "16 课时", students: "7,820", instructor: "张远山",
    chapters: [
      { num: 1, title: "挪威·峡湾日落", duration: "动图", image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" },
      { num: 2, title: "冰岛·极光舞动", duration: "动图", image: "https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?w=800&q=80" },
      { num: 3, title: "新西兰·星空保护区", duration: "动图", image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80" },
      { num: 4, title: "瑞士·马特洪峰晨曦", duration: "动图", image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?w=800&q=80" },
      { num: 5, title: "苏格兰·高地云海", duration: "动图", image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80" },
    ],
  },
  {
    icon: "🎬", level: "高级", title: "商业摄影与后期",
    desc: "产品、美食、空间拍摄，从布景到精修的全流程商业方案。",
    duration: "20 课时", students: "4,310", instructor: "王思远",
    chapters: [
      { num: 1, title: "迪拜·未来博物馆", duration: "动图", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80" },
      { num: 2, title: "米兰·奢侈品橱窗", duration: "动图", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80" },
      { num: 3, title: "东京·银座建筑线", duration: "动图", image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80" },
      { num: 4, title: "巴塞罗那·高迪光影", duration: "动图", image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80" },
      { num: 5, title: "新加坡·滨海湾夜景", duration: "动图", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80" },
    ],
  },
  {
    icon: "✈️", level: "大师", title: "旅行摄影叙事",
    desc: "用照片讲述旅途故事，培养独特的摄影视角与编辑思维。",
    duration: "15 课时", students: "5,670", instructor: "刘路",
    chapters: [
      { num: 1, title: "摩洛哥·蓝色小镇", duration: "动图", image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80" },
      { num: 2, title: "威尼斯·贡多拉水道", duration: "动图", image: "https://images.unsplash.com/photo-1514896856000-91cb6de818e0?w=800&q=80" },
      { num: 3, title: "曼谷·水上市场", duration: "动图", image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=800&q=80" },
      { num: 4, title: "马丘比丘·云雾之下", duration: "动图", image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80" },
      { num: 5, title: "圣托里尼·蓝顶教堂", duration: "动图", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80" },
      { num: 6, title: "清迈·天灯节", duration: "动图", image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80" },
    ],
  },
];

const LEVELS = ["全部", "入门", "进阶", "高级", "大师"];

/* ============================
   ScrollReveal hook
   ============================ */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add(styles.revealed); obs.disconnect(); } },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function RevealSection({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  const ref = useScrollReveal();
  return <div ref={ref} className={styles.reveal} style={style}>{children}</div>;
}

/* ============================
   Lightbox Component
   ============================ */
function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: typeof IMAGES.gallery;
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div className={styles.lightboxOverlay} onClick={onClose}>
      <button className={styles.lightboxClose} onClick={onClose}>✕</button>
      {images.length > 1 && (
        <>
          <button className={`${styles.lightboxNav} ${styles.lightboxPrev}`} onClick={(e) => { e.stopPropagation(); onPrev(); }}>‹</button>
          <button className={`${styles.lightboxNav} ${styles.lightboxNext}`} onClick={(e) => { e.stopPropagation(); onNext(); }}>›</button>
        </>
      )}
      <img
        className={styles.lightboxImage}
        src={images[index].url.replace("w=800", "w=1600")}
        alt={images[index].title}
        onClick={(e) => e.stopPropagation()}
      />
      <div className={styles.lightboxCounter}>
        {index + 1} / {images.length} — {images[index].title}
      </div>
    </div>
  );
}

/* ============================
   Navbar
   ============================ */
function Navbar({
  darkroom,
  onToggleDarkroom,
}: {
  darkroom: boolean;
  onToggleDarkroom: () => void;
}) {
  return (
    <nav className={styles.navbar}>
      <Link href="/photography" className={styles.logo}>
        <span className={styles.logoIcon}>📷</span>
        <span>PhotoLearn</span>
      </Link>

      <ul className={styles.navLinks}>
        <li><a className={styles.navLink} href="#courses">课程</a></li>
        <li><a className={styles.navLink} href="#gallery">作品展示</a></li>
        <li><a className={styles.navLink} href="#testimonials">学员评价</a></li>
        <li><a className={styles.navLink} href="#about">关于我们</a></li>
      </ul>

      <div className={styles.navRight}>
        <button className={styles.darkroomToggle} onClick={onToggleDarkroom} title={darkroom ? "切换亮色模式" : "切换暗房模式"}>
          {darkroom ? "☀️" : "🌙"}
        </button>
        <button className={styles.signInBtn}>登录</button>
        <button className={styles.getStartedBtn}>免费试学</button>
      </div>
    </nav>
  );
}

/* ============================
   Hero
   ============================ */
function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loadedImgs, setLoadedImgs] = useState<boolean[]>(HERO_IMAGES.map(() => false));
  const allLoaded = loadedImgs.every(Boolean);

  // auto-rotate slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      {/* Slideshow background */}
      {HERO_IMAGES.map((img, i) => (
        <div
          key={i}
          className={`${styles.slideImg} ${i === currentSlide ? styles.slideZoom : ""}`}
          style={{
            backgroundImage: `url(${img})`,
            opacity: i === currentSlide ? 0.5 : 0,
          }}
        >
          <img
            src={img}
            alt=""
            style={{ display: "none" }}
            onLoad={() => setLoadedImgs((prev) => { const next = [...prev]; next[i] = true; return next; })}
          />
        </div>
      ))}
      {!allLoaded && <div className={styles.animatedBg} />}

      <div className={styles.particleOverlay} />
      <div
        style={{
          position: "absolute", inset: 0, zIndex: 0,
          background: `url(${IMAGES.heroBg}) center/cover no-repeat`, opacity: 0.25,
        }}
      />
      <div className={styles.gradientOverlay} />

      <div className={styles.heroContent}>
        <div className={styles.heroBadge}>🎯 零基础到专业摄影师</div>
        <h1 className={styles.heroTitle}>
          用镜头 <span>讲述故事</span>
        </h1>
        <p className={styles.heroSubtitle}>
          从构图美学到光影艺术，由国际获奖摄影师亲授，<br />
          带你掌握摄影的核心技法，发现属于你的视觉语言。
        </p>
        <div className={styles.heroCta}>
          <button className={styles.ctaPrimary}>立即开始学习 →</button>
          <button className={styles.ctaSecondary}>观看课程预告</button>
        </div>
        <div className={styles.heroStats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}><span>200+</span></div>
            <div className={styles.statLabel}>精品课程</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}><span>50,000+</span></div>
            <div className={styles.statLabel}>活跃学员</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}><span>98%</span></div>
            <div className={styles.statLabel}>好评率</div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator}>向下探索</div>
    </section>
  );
}

/* ============================
   Course Detail Modal
   ============================ */
function CourseDetailModal({
  course,
  onClose,
}: {
  course: Course;
  onClose: () => void;
}) {
  const [playing, setPlaying] = useState<CourseChapter | null>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { if (playing) setPlaying(null); else onClose(); }
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, playing]);

  return (
    <div className={styles.modalOverlay} onClick={() => { if (playing) setPlaying(null); else onClose(); }}>
      <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modalClose} onClick={() => { if (playing) setPlaying(null); else onClose(); }}>✕</button>

        {playing ? (
          /* 高清街景动图展示（CSS 缩放动画模拟动态） */
          <>
            <div
              className={styles.streetView}
              style={{ backgroundImage: `url(${playing.image})` }}
            >
              <div className={styles.streetViewZoom} />
              <div className={styles.streetViewOverlay}>
                <div className={styles.streetViewTag}>📸 街景动图</div>
                <h3 className={styles.streetViewTitle}>{playing.title}</h3>
                <p className={styles.streetViewHint}>图片自动缩放营造动态效果</p>
              </div>
            </div>
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 12 }}>
              <button className={styles.backBtn} onClick={() => setPlaying(null)}>← 返回大纲</button>
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13 }}>📍 当前展示：{playing.title}</span>
            </div>
          </>
        ) : (
          <>
            <span className={styles.modalIcon}>{course.icon}</span>
            <div className={styles.modalLevel}>{course.level}</div>
            <h2 className={styles.modalTitle}>{course.title}</h2>
            <p className={styles.modalDesc}>{course.desc}</p>

            <div className={styles.modalMeta}>
              <span className={styles.modalMetaItem}>👨‍🏫 {course.instructor}</span>
              <span className={styles.modalMetaItem}>📖 {course.duration}</span>
              <span className={styles.modalMetaItem}>👥 {course.students} 人学习</span>
            </div>

            <h3 className={styles.modalSectionTitle}>📋 课程大纲</h3>
            <ul className={styles.chapterList}>
              {course.chapters.map((ch) => (
                <button
                  key={ch.num}
                  className={styles.chapterItem}
                  onClick={() => setPlaying(ch)}
                  title="点击播放"
                >
                  <span className={styles.chapterNum}>{ch.num}</span>
                  <span className={styles.chapterTitle}>{ch.title}</span>
                  <span className={styles.chapterPlayIcon}>▶</span>
                  <span className={styles.chapterDuration}>{ch.duration}</span>
                </button>
              ))}
            </ul>

            <button className={styles.modalCta}>免费开始学习 🎉</button>
          </>
        )}
      </div>
    </div>
  );
}

/* ============================
   Courses Section (with filter)
   ============================ */
function CoursesSection({ onSelectCourse }: { onSelectCourse: (c: Course) => void }) {
  const [activeFilter, setActiveFilter] = useState("全部");
  const filtered = activeFilter === "全部" ? ALL_COURSES : ALL_COURSES.filter((c) => c.level === activeFilter);

  return (
    <section id="courses" className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.sectionInner}>
        <RevealSection>
          <div className={styles.sectionLabel}>📚 课程体系</div>
          <h2 className={styles.sectionTitle}>系统化学习路径</h2>
          <p className={styles.sectionDesc}>从入门到大师，每一步都有名师范指导，理论与实践并重。</p>
        </RevealSection>

        <RevealSection>
          {/* Filter tabs */}
          <div className={styles.filterBar}>
            {LEVELS.map((level) => (
              <button
                key={level}
                className={`${styles.filterBtn} ${activeFilter === level ? styles.filterBtnActive : ""}`}
                onClick={() => setActiveFilter(level)}
              >
                {level}
              </button>
            ))}
          </div>
        </RevealSection>

        <div className={styles.courses}>
          {filtered.map((c) => (
            <div key={c.title} className={styles.courseCard} onClick={() => onSelectCourse(c)}>
              <span className={styles.courseIcon}>{c.icon}</span>
              <div className={styles.courseLevel}>{c.level}</div>
              <h3 className={styles.courseTitle}>{c.title}</h3>
              <p className={styles.courseDesc}>{c.desc}</p>
              <div className={styles.courseMeta}>
                <span>📖 {c.duration}</span>
                <span className={styles.courseDot} />
                <span>👥 {c.students} 人学习</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================
   Featured Section
   ============================ */
function FeaturedSection() {
  return (
    <section className={`${styles.section} ${styles.sectionLight}`}>
      <div className={styles.sectionInner}>
        <RevealSection>
          <div className={styles.sectionLabel}>🔥 精选推荐</div>
          <h2 className={styles.sectionTitle}>名师专栏</h2>
          <p className={styles.sectionDesc}>由国际获奖摄影师打造的深度专栏课程，每一节都是精华。</p>
        </RevealSection>

        <RevealSection>
          <div className={styles.featuredGrid}>
            {IMAGES.featured.map((item) => (
              <a key={item.title} className={styles.featuredCard} href="#" style={{ backgroundImage: `url(${item.url})` }}>
                <div className={styles.featuredOverlay} />
                <div className={styles.featuredContent}>
                  <div className={styles.featuredTag}>{item.tag}</div>
                  <h3 className={styles.featuredTitle}>{item.title}</h3>
                  <p className={styles.featuredDesc}>{item.desc}</p>
                  <span className={styles.featuredCta}>
                    了解详情 <span className={styles.featuredArrow}>→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ============================
   Gallery Section (with Lightbox)
   ============================ */
function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((i: number) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i - 1 + IMAGES.gallery.length) % IMAGES.gallery.length)),
    [],
  );
  const nextImage = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % IMAGES.gallery.length)),
    [],
  );

  return (
    <section id="gallery" className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.sectionInner}>
        <RevealSection>
          <div className={styles.sectionLabel}>🖼️ 学员作品</div>
          <h2 className={styles.sectionTitle}>顶级摄影作品展示</h2>
          <p className={styles.sectionDesc}>每一张都是学员的用心之作，用镜头捕捉世界的美好瞬间。</p>
        </RevealSection>

        <RevealSection>
          <div className={styles.gallery}>
            {IMAGES.gallery.map((img, i) => (
              <div
                key={img.title}
                className={`${styles.galleryItem} ${img.wide ? styles.galleryWide : ""} ${img.tall ? styles.galleryTall : ""}`}
                style={{ backgroundImage: `url(${img.url})` }}
                onClick={() => openLightbox(i)}
              >
                <div className={styles.galleryOverlay} />
                <div className={styles.galleryInfo}>
                  <h4 className={styles.galleryTitle}>{img.title}</h4>
                  <p className={styles.gallerySubtitle}>{img.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={IMAGES.gallery}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}

/* ============================
   Testimonials
   ============================ */
const TESTIMONIALS = [
  { text: "之前一直觉得自己拍不出好照片，上了基础课后才明白，原来差的不是设备，是审美和技巧。老师讲得太好了！", name: "林小夕", role: "摄影爱好者", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", stars: 5 },
  { text: "风光摄影实战课让我第一次拍出了能参赛的作品。老师手把手教堆栈和曝光合成，干货满满！", name: "张远山", role: "户外摄影师", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", stars: 5 },
  { text: "人像大师班彻底改变了我对摄影的理解。不只是按快门，而是如何跟被摄者沟通、如何用光讲故事。", name: "苏小雨", role: "自由摄影师", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", stars: 5 },
];

/* ---------- forum posts ---------- */
interface ForumPost {
  id: number;
  avatar: string;
  author: string;
  title: string;
  desc: string;
  tag?: "hot" | "new" | "top";
  replies: number;
  likes: number;
  time: string;
}

/* ---------- video shares ---------- */
interface VideoShare {
  id: number;
  thumb: string;
  title: string;
  author: string;
  avatar: string;
  duration: string;
  views: string;
  likes: number;
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className={`${styles.section} ${styles.sectionDark}`} style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className={styles.sectionInner}>
        <RevealSection>
          <div className={styles.sectionLabel}>💬 学员评价</div>
          <h2 className={styles.sectionTitle}>听听他们怎么说</h2>
          <p className={styles.sectionDesc}>来自超过 50,000 名学员的真实反馈。</p>
        </RevealSection>

        <RevealSection>
          <div className={styles.testimonials}>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className={styles.testimonial}>
                <div className={styles.testimonialStars}>{"★".repeat(t.stars)}</div>
                <p className={styles.testimonialText}>"{t.text}"</p>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar} style={{ backgroundImage: `url(${t.avatar})` }} />
                  <div>
                    <p className={styles.testimonialName}>{t.name}</p>
                    <p className={styles.testimonialRole}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

/* ============================
   Forum Section — 经验论坛（可发帖/回复/点赞）
   ============================ */
const STORAGE_FORUM = "photography_forum";
const STORAGE_VIDEOS = "photography_videos";
let nextForumId = 100;

function loadForumPosts(): ForumPost[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_FORUM);
  if (raw) {
    try {
      const data = JSON.parse(raw);
      nextForumId = Math.max(...data.map((p: ForumPost) => p.id), 99) + 1;
      return data;
    } catch {}
  }
  return [];
}

function saveForumPosts(posts: ForumPost[]) {
  localStorage.setItem(STORAGE_FORUM, JSON.stringify(posts));
}

function ForumSection() {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [detail, setDetail] = useState<ForumPost | null>(null);
  const [formAuthor, setFormAuthor] = useState("");
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    const saved = loadForumPosts();
    if (saved.length === 0) {
      const defaults: ForumPost[] = [
        { id: 1, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", author: "追光者", title: "新手第一台相机怎么选？预算5000-8000推荐", desc: "研究了半个月，分享我整理的入门相机选购攻略，包括索尼、佳能、富士各家的优缺点对比...", tag: "top", replies: 128, likes: 356, time: "2小时前" },
        { id: 2, avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", author: "光影猎人", title: "分享我拍星空的十年经验总结", desc: "从第一次拍银河到现在的星空全景接片，把我踩过的坑和总结的技巧全都写出来了...", tag: "hot", replies: 89, likes: 234, time: "昨天" },
        { id: 3, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", author: "城市漫游者", title: "街拍时如何克服社恐？我的实战心得", desc: "刚开始扫街时紧张得手抖，现在可以自然地和陌生人交流拍摄，分享我的心理建设过程...", tag: "new", replies: 56, likes: 178, time: "3天前" },
        { id: 4, avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", author: "后期达人", title: "Lightroom预设分享｜日系胶片风一键调色", desc: "自己调了半年的预设合集，免费分享给大家，适用于人像和街拍场景...", replies: 203, likes: 521, time: "5天前" },
      ];
      setPosts(defaults);
      saveForumPosts(defaults);
    } else {
      setPosts(saved);
    }
  }, []);

  const createPost = () => {
    if (!formAuthor.trim() || !formTitle.trim() || !formDesc.trim()) return;
    const newPost: ForumPost = {
      id: nextForumId++,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(formAuthor)}`,
      author: formAuthor,
      title: formTitle,
      desc: formDesc,
      tag: "new",
      replies: 0,
      likes: 0,
      time: "刚刚",
    };
    const updated = [newPost, ...posts];
    setPosts(updated);
    saveForumPosts(updated);
    setFormAuthor(""); setFormTitle(""); setFormDesc(""); setShowForm(false);
  };

  const toggleLike = (id: number) => {
    const updated = posts.map((p) => p.id === id ? { ...p, likes: p.likes + 1 } : p);
    setPosts(updated);
    saveForumPosts(updated);
    if (detail?.id === id) setDetail({ ...detail, likes: detail.likes + 1 });
  };

  const addReply = (id: number) => {
    if (!replyText.trim()) return;
    const updated = posts.map((p) => p.id === id ? { ...p, replies: p.replies + 1 } : p);
    setPosts(updated);
    saveForumPosts(updated);
    if (detail?.id === id) setDetail({ ...detail, replies: detail.replies + 1 });
    setReplyText("");
  };

  return (
    <section className={`${styles.section} ${styles.sectionDark}`} style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
      <div className={styles.sectionInner}>
        <RevealSection>
          <div className={styles.sectionLabel}>💬 摄影经验论坛</div>
          <h2 className={styles.sectionTitle}>与 50,000+ 摄影爱好者交流</h2>
          <p className={styles.sectionDesc}>分享你的作品、提问解惑、交流心得，共同进步。</p>
        </RevealSection>
        <RevealSection>
          <div className={styles.forumToolbar}>
            <button className={styles.postBtn} onClick={() => setShowForm(true)}>✏️ 发布帖子</button>
          </div>
          <div className={styles.forumList}>
            {posts.map((post) => {
              const tagClass = post.tag === "hot" ? styles.forumBadgeHot : post.tag === "new" ? styles.forumBadgeNew : post.tag === "top" ? styles.forumBadgeTop : null;
              const tagLabel = post.tag === "hot" ? "热门" : post.tag === "new" ? "最新" : post.tag === "top" ? "置顶" : null;
              return (
                <div key={post.id} className={styles.forumPost} style={{ cursor: "pointer" }} onClick={() => setDetail(post)}>
                  <div className={styles.forumAvatar} style={{ backgroundImage: `url(${post.avatar})` }} />
                  <div className={styles.forumBody}>
                    <div className={styles.forumPostTitle}>
                      {post.title}{tagLabel && <span className={`${styles.forumBadge} ${tagClass}`}>{tagLabel}</span>}
                    </div>
                    <p className={styles.forumPostDesc}>{post.desc.slice(0, 80)}{post.desc.length > 80 ? "..." : ""}</p>
                    <div className={styles.forumMeta}>
                      <span>{post.author}</span><span className={styles.forumDot} />
                      <span>{post.time}</span><span className={styles.forumDot} />
                      <button className={styles.likeBtn} onClick={(e) => { e.stopPropagation(); toggleLike(post.id); }}>❤️ {post.likes}</button>
                    </div>
                  </div>
                  <div className={styles.forumRight}>
                    <div className={styles.forumCount}>{post.replies}</div>
                    <div className={styles.forumCountLabel}>回复</div>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </div>
      {showForm && (
        <div className={styles.formOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.formCard} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowForm(false)}>✕</button>
            <h3 className={styles.formTitle}>✏️ 发布新帖</h3>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>昵称</label>
              <input className={styles.formInput} placeholder="你的昵称" value={formAuthor} onChange={(e) => setFormAuthor(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>标题</label>
              <input className={styles.formInput} placeholder="帖子的标题" value={formTitle} onChange={(e) => setFormTitle(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>内容</label>
              <textarea className={styles.formTextarea} placeholder="分享你的摄影经验..." value={formDesc} onChange={(e) => setFormDesc(e.target.value)} />
            </div>
            <div className={styles.formActions}>
              <button className={styles.formCancel} onClick={() => setShowForm(false)}>取消</button>
              <button className={styles.formSubmit} onClick={createPost}>发布</button>
            </div>
          </div>
        </div>
      )}
      {detail && (
        <div className={styles.postDetailOverlay} onClick={() => setDetail(null)}>
          <div className={styles.postDetailCard} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setDetail(null)}>✕</button>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <div className={styles.forumAvatar} style={{ backgroundImage: `url(${detail.avatar})`, width: 40, height: 40 }} />
              <div>
                <div style={{ fontWeight: 600, color: "#fff", fontSize: 14 }}>{detail.author}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>{detail.time}</div>
              </div>
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#fff", margin: "0 0 12px" }}>{detail.title}</h3>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "rgba(255,255,255,0.55)", margin: "0 0 16px", whiteSpace: "pre-wrap" }}>{detail.desc}</p>
            <div style={{ display: "flex", gap: 20, fontSize: 13, color: "rgba(255,255,255,0.35)", marginBottom: 20 }}>
              <span>❤️ {detail.likes}</span><span>💬 {detail.replies} 回复</span>
            </div>
            <div className={styles.replyForm}>
              <input className={styles.replyInput} placeholder="写回复..." value={replyText} onChange={(e) => setReplyText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addReply(detail.id)} />
              <button className={styles.replyBtn} onClick={() => addReply(detail.id)}>回复</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/* ============================
   Video Share Section — 视频分享（可投稿）
   ============================ */
function parseBvid(url: string): string | null {
  const m = url.match(/BV[a-zA-Z0-9]+/);
  if (m) return m[0];
  if (/^BV[a-zA-Z0-9]+$/.test(url.trim())) return url.trim();
  return null;
}

function VideoShareSection() {
  const [videos, setVideos] = useState<VideoShare[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem(STORAGE_VIDEOS);
    if (raw) {
      try { setVideos(JSON.parse(raw)); return; } catch {}
    }
    const defaults: VideoShare[] = [
      { id: 1, thumb: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80", title: "魔都上海｜城市风光延时", author: "Linksphotograph", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", duration: "06:42", views: "12.3万", likes: 4521 },
      { id: 2, thumb: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80", title: "冰岛极光全记录｜此生必去", author: "Thomas看看世界", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", duration: "08:15", views: "8.7万", likes: 3210 },
      { id: 3, thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", title: "一分钟教你拍出电影感人像", author: "熊熊Bearie", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", duration: "04:30", views: "23.1万", likes: 6789 },
    ];
    setVideos(defaults);
    localStorage.setItem(STORAGE_VIDEOS, JSON.stringify(defaults));
  }, []);

  const addVideo = () => {
    const bvid = parseBvid(videoUrl);
    if (!bvid) { alert("请输入有效的B站视频链接或BV号"); return; }
    if (!videoTitle.trim()) { alert("请输入视频标题"); return; }
    const newVideo: VideoShare = {
      id: Date.now(),
      thumb: `https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80`,
      title: videoTitle,
      author: "社区投稿",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      duration: "投稿视频",
      views: "0",
      likes: 0,
    };
    const updated = [...videos, newVideo];
    setVideos(updated);
    localStorage.setItem(STORAGE_VIDEOS, JSON.stringify(updated));
    setVideoUrl(""); setVideoTitle(""); setShowForm(false);
  };

  return (
    <section className={`${styles.section} ${styles.sectionLight}`}>
      <div className={styles.sectionInner}>
        <RevealSection>
          <div className={styles.sectionLabel}>🎥 摄影视频分享</div>
          <h2 className={styles.sectionTitle}>精选摄影大片</h2>
          <p className={styles.sectionDesc}>来自社区成员的精彩摄影作品和创作视频。</p>
        </RevealSection>
        <RevealSection>
          <div className={styles.forumToolbar}>
            <button className={styles.postBtn} onClick={() => setShowForm(true)}>📤 分享视频</button>
          </div>
          <div className={styles.videoGrid}>
            {videos.map((v) => (
              <div key={v.id} className={styles.videoCard}>
                <div className={styles.videoThumb} style={{ backgroundImage: `url(${v.thumb})` }}>
                  <div className={styles.videoPlay}>▶</div>
                  <span className={styles.videoDuration}>{v.duration}</span>
                </div>
                <div className={styles.videoInfo}>
                  <h4 className={styles.videoTitle}>{v.title}</h4>
                  <div className={styles.videoAuthor}>
                    <div className={styles.videoAuthorAvatar} style={{ backgroundImage: `url(${v.avatar})` }} />
                    <span>{v.author}</span>
                  </div>
                  <div className={styles.videoStats}>
                    <span>👁️ {v.views}</span><span>❤️ {v.likes}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
      {showForm && (
        <div className={styles.formOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.formCard} onClick={(e) => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowForm(false)}>✕</button>
            <h3 className={styles.formTitle}>📤 分享B站视频</h3>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>B站视频链接 或 BV号</label>
              <input className={styles.formInput} placeholder="https://www.bilibili.com/video/BV1xxx 或 BV1xxx" value={videoUrl} onChange={(e) => setVideoUrl(e.target.value)} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>视频标题</label>
              <input className={styles.formInput} placeholder="给视频取个标题" value={videoTitle} onChange={(e) => setVideoTitle(e.target.value)} />
            </div>
            <div className={styles.formActions}>
              <button className={styles.formCancel} onClick={() => setShowForm(false)}>取消</button>
              <button className={styles.formSubmit} onClick={addVideo}>分享</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}


function CtaBanner() {
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.sectionInner}>
        <div className={styles.ctaBanner}>
          <h2 className={styles.ctaBannerTitle}>准备好开启你的摄影之旅了吗？</h2>
          <p className={styles.ctaBannerDesc}>立即注册，免费获取全部摄影教程</p>
          <button className={styles.ctaBannerBtn}>🎉 立即免费注册</button>
        </div>
      </div>
    </section>
  );
}

/* ============================
   Footer
   ============================ */
function Footer() {
  return (
    <footer id="about" className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrand}>
            <div className={styles.footerLogo}><span>📷</span><span>PhotoLearn</span></div>
            <p className={styles.footerDesc}>专注摄影教育，汇聚国际获奖摄影师，<br />为每一位热爱摄影的人提供最专业的学习体验。</p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)", marginTop: 12 }}>🌐 <a href={`https://${SITE_DOMAIN}`} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>{SITE_DOMAIN}</a></p>
          </div>
          <div>
            <h4 className={styles.footerColTitle}>课程</h4>
            <ul className={styles.footerLinks}>
              <li><a className={styles.footerLink} href="#">摄影基础</a></li>
              <li><a className={styles.footerLink} href="#">人像摄影</a></li>
              <li><a className={styles.footerLink} href="#">风光摄影</a></li>
              <li><a className={styles.footerLink} href="#">后期修图</a></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.footerColTitle}>关于</h4>
            <ul className={styles.footerLinks}>
              <li><a className={styles.footerLink} href="#">关于我们</a></li>
              <li><a className={styles.footerLink} href="#">讲师团队</a></li>
              <li><a className={styles.footerLink} href="#">帮助中心</a></li>
              <li><a className={styles.footerLink} href="#">商务合作</a></li>
            </ul>
          </div>
          <div>
            <h4 className={styles.footerColTitle}>法律</h4>
            <ul className={styles.footerLinks}>
              <li><a className={styles.footerLink} href="#">用户协议</a></li>
              <li><a className={styles.footerLink} href="#">隐私政策</a></li>
              <li><a className={styles.footerLink} href="#">版权声明</a></li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span className={styles.footerCopyright}>© 2026 PhotoLearn. All rights reserved.</span>
          <div className={styles.footerSocial}>
            <a className={styles.socialLink} href="#" aria-label="微信">💬</a>
            <a className={styles.socialLink} href="#" aria-label="微博">📱</a>
            <a className={styles.socialLink} href="#" aria-label="B站">▶️</a>
            <a className={styles.socialLink} href="#" aria-label="小红书">📕</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================
   Page
   ============================ */
export default function PhotographyPage() {
  const [darkroom, setDarkroom] = useState(false); // false = dark mode, true = light
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // allow body scrolling (global style has overflow:hidden)
  useEffect(() => {
    document.body.style.overflow = "auto";
    document.body.style.touchAction = "auto";
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, []);

  return (
    <div className={`${styles.page} ${darkroom ? styles.lightMode : ""}`}>
      <Navbar darkroom={darkroom} onToggleDarkroom={() => setDarkroom((d) => !d)} />
      <Hero />
      <CoursesSection onSelectCourse={setSelectedCourse} />
      <FeaturedSection />
      <GallerySection />
      <TestimonialsSection />
      <ForumSection />
      <VideoShareSection />
      <CtaBanner />
      <Footer />

      {selectedCourse && (
        <CourseDetailModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
        />
      )}
    </div>
  );
}
