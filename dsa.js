const DSA_DATA = [
  {
    topic: "Arrays",
    problems: [
      { id: "arr1", title: "Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum" },
      { id: "arr2", title: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock" },
      { id: "arr3", title: "Contains Duplicate", difficulty: "Easy", link: "https://leetcode.com/problems/contains-duplicate" },
      { id: "arr4", title: "Maximum Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-subarray" }
    ]
  },
  {
    topic: "Linked List",
    problems: [
      { id: "ll1", title: "Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list" },
      { id: "ll2", title: "Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle" },
      { id: "ll3", title: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists" }
    ]
  },
  {
    topic: "Binary Trees",
    problems: [
      { id: "tree1", title: "Invert Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/invert-binary-tree" },
      { id: "tree2", title: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree" },
      { id: "tree3", title: "Binary Tree Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal" }
    ]
  }
];

function updateProgress() {
  const checkboxes = document.querySelectorAll('.problem-checkbox');
  const checked = document.querySelectorAll('.problem-checkbox:checked');
  const percent = (checked.length / checkboxes.length) * 100;
  
  document.getElementById('progress-percent').innerText = `${Math.round(percent)}% Complete`;
  document.getElementById('progress-fill').style.width = `${percent}%`;
  document.getElementById('progress-stats').innerText = `${checked.length} / ${checkboxes.length} Solved`;
}

function saveProgress(id, checked) {
  let progress = JSON.parse(localStorage.getItem('dsa_progress') || '{}');
  progress[id] = checked;
  localStorage.setItem('dsa_progress', JSON.stringify(progress));
}

function loadProgress() {
  let progress = JSON.parse(localStorage.getItem('dsa_progress') || '{}');
  Object.keys(progress).forEach(id => {
    const checkbox = document.getElementById(id);
    if (checkbox) checkbox.checked = progress[id];
  });
  updateProgress();
}

function renderDSASheet() {
  const container = document.getElementById('dsa-container');
  container.innerHTML = '';

  DSA_DATA.forEach(section => {
    const topicEl = document.createElement('div');
    topicEl.className = 'glass topic-section animate-fade-in';
    topicEl.innerHTML = `
      <div class="topic-header" onclick="toggleSection('${section.topic}')">
        <h3>${section.topic}</h3>
        <span id="label-${section.topic.replace(/\s+/g, '')}">${section.problems.length} Problems</span>
      </div>
      <div class="problem-list" id="list-${section.topic.replace(/\s+/g, '')}">
        ${section.problems.map(prob => `
          <div class="problem-row">
            <div style="display: flex; align-items: center; gap: 12px;">
              <input type="checkbox" id="${prob.id}" class="problem-checkbox" onchange="handleTaskChange(this)">
              <label for="${prob.id}">${prob.title}</label>
            </div>
            <div style="display: flex; align-items: center; gap: 16px;">
              <span class="difficulty ${prob.difficulty.toLowerCase()}">${prob.difficulty}</span>
              <a href="${prob.link}" target="_blank" class="btn btn-outline" style="padding: 4px 12px; font-size: 0.8rem;">Solve</a>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    container.appendChild(topicEl);
  });
  loadProgress();
}

function handleTaskChange(checkbox) {
  saveProgress(checkbox.id, checkbox.checked);
  updateProgress();
}

function toggleSection(topic) {
  const list = document.getElementById(`list-${topic.replace(/\s+/g, '')}`);
  list.style.display = list.style.display === 'none' ? 'block' : 'none';
}

document.addEventListener('DOMContentLoaded', renderDSASheet);
