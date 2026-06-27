import React from 'react';
import './TimelineSelection.css';

interface TimelineSelectionItem {
  id: string;
  startYear: number;
  year: string;
  img: string;
  title: string;
  description: string;
  detail: string;
  type?: 'image' | 'text';
}

interface TimelineSelectionProps {
  timelineList: TimelineSelectionItem[];
  sectionRef: React.RefObject<HTMLDivElement>;
  onSelect: (item: TimelineSelectionItem) => void;
}

const TimelineSelection: React.FC<TimelineSelectionProps> = ({
  timelineList,
  sectionRef,
  onSelect,
}) => {
  return (
    <div ref={sectionRef} className="timeline-section">
      {timelineList.map((item) => (
        <section className="timeline-slide" key={item.id}>
          {item?.type === 'text' || !item.img ? (
            <div
              className="timeline-slide__text"
              onClick={() => onSelect(item)}
            >
              <h2 className="timeline-slide__title">{item.title}</h2>
              <p className="timeline-slide__desc">{item.description}</p>
            </div>
          ) : (
            <img
              className="timeline-slide__img"
              src={item.img[0]}
              alt={item.title}
              onClick={() => onSelect(item)}
            />
          )}
        </section>
      ))}
    </div>
  );
};

export default TimelineSelection;
