import React, { useState, useEffect } from 'react';
import './SectionDetail.css';

interface SectionDetailProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  onPrev?: () => void;
  onNext?: () => void;
}

const SectionDetail: React.FC<SectionDetailProps> = ({ isOpen, onClose, data }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // 每次切换 data 时重置图集索引
  useEffect(() => {
    setActiveIndex(0);
  }, [data]);

  if (!isOpen || !data) return null;

  // 兼容原本的字符串形式和现在的数组形式
  const images = Array.isArray(data.img) ? data.img : (data.img ? [data.img] : []);

  return (
    <div className="section-detail-overlay" onClick={onClose}>
      <div className="section-detail-modal" onClick={e => e.stopPropagation()}>

        <div className="section-detail-content">
          {/* 左侧：图片区与相册控制区 */}
          {data.type !== 'text' && (
            <div className="section-detail-left">
              {images.length > 0 && (
                <img src={images[activeIndex]} alt={data.title} className="section-detail-main-img" />
              )}

              {/* 底部缩略图和左右箭头 */}
              <div className="section-detail-gallery-controls">
                <div className="section-detail-thumbnails">
                  {images.map((imgSrc, idx) => (
                    <img
                      key={idx}
                      src={imgSrc}
                      className={`thumbnail ${idx === activeIndex ? 'active' : ''}`}
                      alt={`thumb-${idx}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                      }}
                    />
                  ))}
                </div>
                <div className="section-detail-arrows">
                  <button
                    disabled={images.length <= 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
                    }}
                  >&lt;</button>
                  <button
                    disabled={images.length <= 1}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
                    }}
                  >&gt;</button>
                </div>
              </div>
            </div>
          )}

          {/* 右侧：文案区 style={{ marginBottom: data.type !== 'text' ? '48px' : '0' }}*/}
          <div className="section-detail-info" >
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
