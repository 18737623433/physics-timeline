import React, { useRef, useState, useEffect } from 'react';

import './App.css';
import { timelineSections } from './config';
import SectionDetail from './components/SectionDetail';
import TimelineNav from './components/TimelineNav';
import TimelineSelection from './components/TimelineSelection';

const App = () => {
  const [timelineList] = useState(timelineSections);

  useEffect(() => {
    const setVH = () => {
      document.documentElement.style.setProperty('--vh', window.innerHeight * 0.01 + 'px');
    };
    setVH();
    window.addEventListener('resize', setVH);
    return () => window.removeEventListener('resize', setVH);
  }, []);

  /* ---- 用于控制模态框显示的选中数据 ---- */
  const [selectedItem, setSelectedItem] = useState<any>(null);

  /* ---- 引用水平滚动容器：由 TimelineSelection 挂载，TimelineNav 联动使用 ---- */
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <div className="timeline-box">
      {/* 背景 */}
      <div className="timeline-box__bg" />

      {/* ====== 水平自由滚动区域 ====== */}
      <TimelineSelection
        timelineList={timelineList}
        sectionRef={sectionRef}
        onSelect={setSelectedItem}
      />

      {/* ====== 底部时间轴导航 ====== */}
      <TimelineNav timelineList={timelineList} sectionRef={sectionRef} />

      {/* ====== 事件详情模态框 ====== */}
      <SectionDetail
        isOpen={!!selectedItem}
        data={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
};

export default App;
