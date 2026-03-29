const MOCK_JOBS = [
  { id: 1, title: 'Software Engineering Intern', company: 'Google', location: 'Mountain View, CA', type: 'Full-time', salary: '$120k - $150k', tags: ['React', 'Node.js', 'Go'] },
  { id: 2, title: 'Backend Developer', company: 'Amazon', location: 'Seattle, WA', type: 'Remote', salary: '$140k - $180k', tags: ['Java', 'Spring Boot', 'AWS'] },
  { id: 3, title: 'Frontend Specialist', company: 'Meta', location: 'Menlo Park, CA', type: 'Full-time', salary: '$130k - $160k', tags: ['TypeScript', 'GraphQL', 'Next.js'] },
  { id: 4, title: 'Junior Data Analyst', company: 'Microsoft', location: 'Redmond, WA', type: 'Hybrid', salary: '$90k - $110k', tags: ['Python', 'SQL', 'Tableau'] },
  { id: 5, title: 'Cybersecurity Engineer', company: 'Palantir', location: 'New York, NY', type: 'Full-time', salary: '$150k - $200k', tags: ['C++', 'Rust', 'Security'] },
];

function createJobCard(job) {
  const card = document.createElement('div');
  card.className = 'glass job-card animate-fade-in';
  card.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
      <div>
        <h3 style="font-size: 1.25rem; margin-bottom: 4px;">${job.title}</h3>
        <p style="color: var(--primary); font-weight: 600;">${job.company}</p>
      </div>
      <span class="btn-outline" style="padding: 4px 12px; font-size: 0.8rem; border-radius: 20px;">${job.type}</span>
    </div>
    <div style="margin-top: 16px; display: flex; align-items: center; gap: 16px; color: var(--text-muted); font-size: 0.9rem;">
      <span style="display: flex; align-items: center; gap: 4px;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        ${job.location}
      </span>
      <span style="display: flex; align-items: center; gap: 4px;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
        ${job.salary}
      </span>
    </div>
    <div style="margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap;">
      ${job.tags.map(tag => `<span style="background: var(--glass-bg); padding: 4px 10px; border-radius: 6px; font-size: 0.75rem; border: 1px solid var(--glass-border);">${tag}</span>`).join('')}
    </div>
    <div style="margin-top: 24px;">
      <button class="btn btn-primary" style="width: 100%; justify-content: center;">Apply Now</button>
    </div>
  `;
  return card;
}

function renderJobs(jobs) {
  const container = document.getElementById('jobs-container');
  container.innerHTML = '';
  if (jobs.length === 0) {
    container.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 40px;">No jobs found. Try a different search.</p>';
    return;
  }
  jobs.forEach(job => {
    container.appendChild(createJobCard(job));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderJobs(MOCK_JOBS);

  const searchInput = document.getElementById('search-jobs');
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = MOCK_JOBS.filter(job => 
      job.title.toLowerCase().includes(query) || 
      job.company.toLowerCase().includes(query) ||
      job.tags.some(tag => tag.toLowerCase().includes(query))
    );
    renderJobs(filtered);
  });
});
