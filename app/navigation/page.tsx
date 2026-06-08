"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import styles from "./navigation.module.scss";

/* ---------- constants ---------- */
const CATEGORIES = [
  {
    icon: "💬",
    name: "对话聊天",
    items: [
      { icon: "🤖", title: "新对话", desc: "开始一个新的 AI 对话", href: "/new-chat", tag: "new" as const },
      { icon: "💭", title: "聊天", desc: "继续或查看已有对话", href: "/chat", tag: "hot" as const },
      { icon: "🔍", title: "搜索对话", desc: "快速搜索历史聊天记录", href: "/search-chat", tag: "new" as const },
    ],
  },
  {
    icon: "🎭",
    name: "角色与面具",
    items: [
      { icon: "🎭", title: "面具市场", desc: "浏览和创建角色面具", href: "/masks", tag: "hot" as const },
      { icon: "🧩", title: "插件市场", desc: "扩展 AI 能力的插件", href: "/plugins", tag: undefined },
    ],
  },
  {
    icon: "🔧",
    name: "工具与设置",
    items: [
      { icon: "⚙️", title: "设置", desc: "配置应用、模型和偏好", href: "/settings", tag: undefined },
      { icon: "🎨", title: "AI 绘画", desc: "Stable Diffusion 图像生成", href: "/sd", tag: "beta" as const },
      { icon: "🔗", title: "MCP 市场", desc: "连接外部工具与服务", href: "/mcp-market", tag: "new" as const },
    ],
  },
  {
    icon: "📸",
    name: "更多",
    items: [
      { icon: "📸", title: "摄影学习", desc: "专业摄影在线课程平台", href: "/photography", tag: "new" as const },
      { icon: "🏠", title: "返回首页", desc: "回到 NextChat 主界面", href: "/", tag: undefined },
    ],
  },
];

interface CardItem {
  icon: string;
  title: string;
  desc: string;
  href: string;
  tag?: "new" | "hot" | "beta";
}

const tagClassMap: Record<string, string> = {
  new: styles.tagNew,
  hot: styles.tagHot,
  beta: styles.tagBeta,
};

const tagLabelMap: Record<string, string> = {
  new: "New",
  hot: "Hot",
  beta: "Beta",
};

/* ---------- NavCard ---------- */
function NavCard({ icon, title, desc, href, tag }: CardItem) {
  return (
    <Link href={href} className={styles.card}>
      <span className={styles.cardIcon} aria-hidden="true">
        {icon}
      </span>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDesc}>{desc}</p>
      </div>
      <div className={styles.cardFooter}>
        {tag && <span className={`${styles.cardTag} ${tagClassMap[tag]}`}>{tagLabelMap[tag]}</span>}
        <span className={styles.cardArrow}>→</span>
      </div>
    </Link>
  );
}

/* ---------- Page ---------- */
export default function NavigationPage() {
  const [search, setSearch] = useState("");

  // allow body scrolling (global style has overflow:hidden)
  useEffect(() => {
    document.body.style.overflow = "auto";
    document.body.style.touchAction = "auto";
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, []);

  const filtered = useMemo(() => {
    if (!search.trim()) return CATEGORIES;
    const q = search.toLowerCase();
    return CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (i) =>
          i.title.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q),
      ),
    })).filter((cat) => cat.items.length > 0);
  }, [search]);

  return (
    <div className={styles.container}>
      {/* hero */}
      <section className={styles.hero}>
        <div className={styles.badge}>✨ NextChat Portal</div>
        <h1 className={styles.title}>
          AI <span>学习进化</span>引擎
        </h1>
        <p className={styles.subtitle}>
          中专技术交流、深度 AI 教程、实战视频干货，一站式获取。
        </p>

        {/* search */}
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔎</span>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="搜索功能…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      {/* category cards */}
      {filtered.map((cat) => (
        <section key={cat.name} className={styles.category}>
          <div className={styles.categoryHeader}>
            <span className={styles.categoryIcon}>{cat.icon}</span>
            <h2 className={styles.categoryTitle}>{cat.name}</h2>
            <span className={styles.categoryCount}>{cat.items.length} 项</span>
          </div>
          <div className={styles.grid}>
            {cat.items.map((item) => (
              <NavCard key={item.title} {...item} />
            ))}
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <div className={styles.emptyState}>
          <p>没有找到匹配的功能 😕 试试其他关键词</p>
        </div>
      )}
    </div>
  );
}
