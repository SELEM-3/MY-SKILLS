import { Filter } from 'lucide-react';

export default function FilterSection({ filterType, setFilterType, filterLevel, setFilterLevel }) {
  return (
    <div className="filter-section">
      <div className="filter-group">
        <Filter size={18} color="var(--primary)" />
        <label>Filters:</label>
      </div>
      
      <div className="filter-group">
        <label htmlFor="filter-type">Type:</label>
        <select 
          id="filter-type" 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="All">All Types</option>
          <option value="Offer">Offer</option>
          <option value="Want">Want</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-level">Level:</label>
        <select 
          id="filter-level" 
          value={filterLevel} 
          onChange={(e) => setFilterLevel(e.target.value)}
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>
    </div>
  );
}
