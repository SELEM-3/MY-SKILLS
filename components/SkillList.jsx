import SkillCard from './SkillCard';
import { Layers } from 'lucide-react';

export default function SkillList({ skills, filterType, filterLevel, onDelete, onEdit }) {
  const filteredSkills = skills.filter((skill) => {
    const matchType = filterType === 'All' || skill.type === filterType;
    const matchLevel = filterLevel === 'All' || skill.level === filterLevel;
    return matchType && matchLevel;
  });

  if (filteredSkills.length === 0) {
    return (
      <div className="empty-state">
        <Layers size={48} />
        {skills.length === 0 ? (
          <>
            <h3>No skills added yet</h3>
            <p>Add your first skill above to get started!</p>
          </>
        ) : (
          <>
            <h3>No matching skills found</h3>
            <p>Try adjusting your filters to see more results.</p>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="skills-grid">
      {filteredSkills.map((skill) => (
        <SkillCard 
          key={skill.id} 
          skill={skill} 
          onDelete={onDelete}
          onEdit={onEdit} 
        />
      ))}
    </div>
  );
}
