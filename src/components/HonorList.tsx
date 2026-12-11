import React from 'react';
import type { Honor } from '../data/types';

/** A compact list of titled lines, used for teaching roles and awards. */
const HonorList: React.FC<{ items: Honor[] }> = ({ items }) => (
    <ul className="honor-list">
        {items.map(item => (
            <li key={item.title} className="honor-item">
                <p className="honor-title">{item.title}</p>
                <p className="honor-detail">{item.detail}</p>
            </li>
        ))}
    </ul>
);

export default HonorList;
