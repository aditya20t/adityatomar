import React from 'react';
import { highlights } from '../data/profile';

const About: React.FC = () => {
    return (
        <div className="about">
            <p className="about-paragraph">
                I recently wrapped up an MS by Research in CSE at IIT Bombay, a title that sounds incredibly prestigious until you realize it mostly involved a 90/10 split between debugging obscure errors and wondering
                why I didn’t pick a career that happens outdoors. These days I’m an AI Engineer at DeepMechanix, teaching machines to read documents (CAD drawings included) and building the evaluation harness that catches them
                when they hallucinate with a level of creative flair that puts my post-hackathon delirium to shame. My existence is still a constant battle between minimizing cross-entropy loss and maximizing my own caffeine-to-blood ratio,
                primarily because my brain is essentially a transformer model that requires a steady stream of high-quality espresso to keep its attention mechanism from drifting.
            </p>
            <dl className="stats">
                {highlights.map(item => (
                    <div key={item.label} className="stat">
                        <dt className="stat-label">{item.label}</dt>
                        <dd className="stat-value">{item.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
};

export default About;
