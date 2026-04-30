import { useState } from 'react';
import { PlusCircle } from 'lucide-react';

export default function SkillForm({ onAddSkill }) {
  const [name, setName] = useState('');
  const [type, setType] = useState('Offer');
  const [level, setLevel] = useState('Beginner');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    onAddSkill({
      name: name.trim(),
      type,
      level
    });
    
    setName('');
    // keep previous type/level to make adding multiple easier
  };

  return (
    <div className="form-card">
      <h2 className="form-title">
        <PlusCircle size={20} color="var(--primary)" />
        Add New Skill
      </h2>
      <form onSubmit={handleSubmit} className="form-group-row">
        <div className="form-group">
          <label htmlFor="skill-name">Skill Name</label>
          <input 
            id="skill-name"
            type="text" 
            placeholder="e.g. React, UI Design..." 
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="skill-type">Type</label>
          <select 
            id="skill-type" 
            value={type} 
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Offer">Offer</option>
            <option value="Want">Want</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="skill-level">Level</label>
          <select 
            id="skill-level" 
            value={level} 
            onChange={(e) => setLevel(e.target.value)}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
        <button type="submit" className="btn-primary">
          <PlusCircle size={18} />
          Add Skill
        </button>
      </form>
    </div>
  );
}
