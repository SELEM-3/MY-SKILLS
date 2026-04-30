import { useState, useEffect } from 'react';
import SkillForm from './components/SkillForm';
import FilterSection from './components/FilterSection';
import SkillList from './components/SkillList';
import './App.css';

// Importing the new assets
import mainLogo from './assets/SkillBridge_logo_with_skill_icons-removebg-preview.png';
import backgroundPattern from './assets/background_v2.png';

function App() {
  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem('my-skills');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [filterType, setFilterType] = useState('All');
  const [filterLevel, setFilterLevel] = useState('All');

  // Save to local storage whenever skills change
  useEffect(() => {
    localStorage.setItem('my-skills', JSON.stringify(skills));
  }, [skills]);

  const addSkill = (newSkill) => {
    const id = crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substr(2, 9);
    setSkills([...skills, { ...newSkill, id }]);
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter(s => s.id !== id));
  };

  const editSkill = (skillToEdit) => {
    // In a full implementation, this could open a modal or populate the main form.
    // For now we'll do a simple prompt for the name just to demonstrate functionality.
    const newName = prompt('Update skill name:', skillToEdit.name);
    if (newName && newName.trim()) {
      setSkills(skills.map(s => 
        s.id === skillToEdit.id ? { ...s, name: newName.trim() } : s
      ));
    }
  };

  return (
    <>
      <div 
        className="bg-animation-container"
        style={{
          backgroundImage: `url("${backgroundPattern}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
      </div>
      <div className="app-container">

      <header className="app-header leaderboard-header">
        <div className="auth-side-logo">
          <img src={mainLogo} alt="SkillBridge Logo" className="main-logo" />
        </div>
        <h1>My Skills</h1>
        <p>Manage your skills and learning goals</p>
      </header>

      <main className="main-content auth-card">
        <SkillForm onAddSkill={addSkill} />
        
        {skills.length > 0 && (
          <FilterSection 
            filterType={filterType}
            setFilterType={setFilterType}
            filterLevel={filterLevel}
            setFilterLevel={setFilterLevel}
          />
        )}

        <SkillList 
          skills={skills}
          filterType={filterType}
          filterLevel={filterLevel}
          onDelete={deleteSkill}
          onEdit={editSkill}
        />
      </main>
    </div>
    </>
  );
}

export default App;
