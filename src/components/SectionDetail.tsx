import React from 'react';
import './SectionDetail.css';

interface SectionDetailProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
}

const SectionDetail: React.FC<SectionDetailProps> = ({ isOpen, onClose, data }) => {
  if (!isOpen || !data) return null;

  return (
    <div className="section-detail-overlay" onClick={onClose}>
      <div className="section-detail-modal" onClick={e => e.stopPropagation()}>

        <div className="section-detail-content">
          {/* 左侧：图片区 —— 文字型条目不渲染 */}
          {data.type !== 'text' && (
            <div className="section-detail-left">
              <img src={data.img} alt={data.title} className="section-detail-main-img" />
            </div>
          )}

          {/* 右侧：文案区 —— 文字型条目自动占满 */}
          <div className="section-detail-info">
            <h2 className="section-detail-title">{data.title}</h2>
            <div className="section-detail-text">
              <p>{data.description}</p>
              <p>{data.detail}</p>
            </div>
          </div>
        </div>

        {/* 底部：关闭按钮位于右下角 */}
        <div className="section-detail-footer">
          <button className="section-detail-close-btn" onClick={onClose}>✕ CLOSE</button>
        </div>

      </div>
    </div>
  );
};

export default SectionDetail;
