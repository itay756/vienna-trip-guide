import React from 'react';
import { Lightbulb, Train, CreditCard, CalendarCheck, ChefHat, Shirt } from 'lucide-react';

const tipIcons = [Train, CreditCard, CalendarCheck, ChefHat, Shirt];

const Tips = ({ data }) => {
  return (
    <div className="list-view hide-scrollbar animate-fade-in">
      <h2 className="section-title">
        <Lightbulb size={24} color="var(--primary)" /> טיפים מעשיים
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {data.tips.map((tip, idx) => {
          const Icon = tipIcons[idx] || Lightbulb;
          return (
            <div key={idx} className="poi-card glass-panel" style={{ flexDirection: 'row', alignItems: 'flex-start', gap: '14px' }}>
              <div className="tip-icon-circle">
                <Icon size={20} />
              </div>
              <p style={{ fontSize: '0.95rem', flex: 1, margin: 0 }}>{tip}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tips;
