import { BookOpen, Star, Edit2, Trash2 } from 'lucide-react';

export default function SkillCard({ skill, onDelete, onEdit }) {
  const isOffer = skill.type === 'Offer';

  return (
    <div className="skill-card">
      <div className="skill-card-header">
        <div className="skill-icon-title">
          <div className={`skill-icon-bg ${isOffer ? 'icon-bg-offer' : 'icon-bg-want'}`}>
            {isOffer ? <Star size={20} /> : <BookOpen size={20} />}
          </div>
          <h3 className="skill-name">{skill.name}</h3>
        </div>
        <div className="card-actions">
          {/* onEdit is not fully wired up to a form yet, just a placeholder as asked for 'Edit button' */}
          <button 
            className="btn-icon" 
            onClick={() => onEdit(skill)}
            aria-label="Edit skill"
          >
            <Edit2 size={16} />
          </button>
          <button 
            className="btn-icon delete" 
            onClick={() => onDelete(skill.id)}
            aria-label="Delete skill"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="tags-row">
        <span className={`tag ${isOffer ? 'tag-type-offer' : 'tag-type-want'}`}>
          {skill.type}
        </span>
        <span className={`tag tag-level-${skill.level.toLowerCase()}`}>
          {skill.level}
        </span>
      </div>
    </div>
  );
}
