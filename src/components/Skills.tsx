import React from 'react';

const skillCategories = [
    {
        title: "Artificial Intelligence",
        skills: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Transformers", "RAG Pipeline", "Agentic AI", "LLM Fine-tuning"]
    },
    {
        title: "Engineering & Tools",
        skills: ["Python", "PyTorch", "TensorFlow", "HuggingFace", "FAISS", "React", "TypeScript", "Git", "Docker"]
    }
];

const Skills: React.FC = () => {
    return (
        <div className="skills-groups">
            {skillCategories.map((category) => (
                <div key={category.title} className="skills-group">
                    <h3 className="label">{category.title}</h3>
                    <ul className="chip-list">
                        {category.skills.map((skill) => (
                            <li key={skill} className="chip">{skill}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default Skills;
