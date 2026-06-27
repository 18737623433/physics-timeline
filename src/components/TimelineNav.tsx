import React, { useMemo, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import './TimelineNav.css';

/** 相邻 nav-item 之间的固定像素间距 —— 调整此值可缩放整条时间轴 */
const ITEM_SPACING = 600;
/** 导航条左右两侧留白 (px) */
const NAV_PADDING = 120;

interface TimelineNavProps {
  timelineList: Array<{
    id: string;
    startYear: number;
    year: string;
    img: string;
    title: string;
    description: string;
    detail: string;
  }>;
  sectionRef: React.RefObject<HTMLDivElement>;
}

const TimelineNav: React.FC<TimelineNavProps> = ({ timelineList, sectionRef }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = timelineList.length;

  /* ---- 等间距定位：第 i 个 nav-item 的位置 = i × ITEM_SPACING ---- */
  const navPositions = useMemo(
    () => timelineList.map((_, index) => index * ITEM_SPACING),
    [timelineList],
  );

  /** 轨道总长度：第一个点到最后一个点的像素距离 */
  const trackWidth = (count - 1) * ITEM_SPACING;

  /* ---- framer-motion：追踪水平滚动进度 0→1 ---- */
  const { scrollXProgress } = useScroll({ container: sectionRef });

  /* ---- 根据滚动进度推导 nav 的 translateX ----
   * 等间距布局下，nav 位置与 progress 成正比，直接线性映射即可。
   */
  const navX = useTransform(scrollXProgress, (progress) => {
    const viewportWidth =
      typeof window !== 'undefined' ? window.innerWidth : 1000;
    // 与 motion.div 的实际 width 保持一致，保证首尾留白对称
    const innerWidth = trackWidth + NAV_PADDING * 2;
    const maxScroll = Math.max(0, innerWidth - viewportWidth);
    return -progress * maxScroll;
  });

  /* ---- 监听滚动进度 → 更新 activeIndex ---- */
  useMotionValueEvent(scrollXProgress, 'change', (latest) => {
    const idx = Math.round(latest * (count - 1));
    setActiveIndex(Math.min(Math.max(idx, 0), count - 1));
  });

  /* ---- 点击 nav-item → 平滑滚到对应 section ---- */
  const handleNavClick = (index: number) => {
    if (!sectionRef.current) return;
    const sectionWidth = sectionRef.current.clientWidth; // 每个 section = 100vw
    sectionRef.current.scrollTo({
      left: index * sectionWidth,
      behavior: 'smooth',
    });
  };

  return (
    <div className="timeline-nav">
      <motion.div
        className="timeline-nav__inner"
        style={{ x: navX, width: trackWidth + NAV_PADDING * 2 }}
      >
        <div
          className="nav-track"
          style={{
            left: NAV_PADDING - 80,
            width: trackWidth + 160
          }}
        />

        {timelineList.map((item, index) => (
          <div
            className={`nav-item${index === activeIndex ? ' active' : ''}`}
            key={item.id}
            onClick={() => handleNavClick(index)}
            style={{ left: navPositions[index] + NAV_PADDING }}
          >
            {/* 轨道上的长方形色块 */}
            <div className="nav-pill">
              <div className="year">{item.year}</div>
              {/* 悬浮在时间线上方的事件文案与图标 */}
              <div className="nav-event-title">
                <div className="nav-event-icon" />
                <span>{item.title}</span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TimelineNav;
