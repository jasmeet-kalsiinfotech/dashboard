document.addEventListener('DOMContentLoaded', function() {
  // Tab functionality
  const tabs = document.querySelectorAll('.tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Navigation functionality
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function() {
      navItems.forEach(nav => nav.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Search functionality
  const searchInput = document.querySelector('.search-bar input');
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    // Add search logic here
    console.log('Searching for:', searchTerm);
  });

  // Button interactions
  const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      const action = this.textContent.trim();
      console.log('Button clicked:', action);
      
      // Add specific button actions
      switch(action) {
        case 'Connect':
          console.log('Connecting to carrier...');
          break;
        case 'Suggest an Edit':
          console.log('Opening edit form...');
          break;
        case 'USA':
          console.log('Switching to USA view...');
          break;
        case 'Canada':
          console.log('Switching to Canada view...');
          break;
      }
    });
  });

  // Map zoom controls
  const zoomIn = document.querySelector('.zoom-in');
  const zoomOut = document.querySelector('.zoom-out');
  
  if (zoomIn) {
    zoomIn.addEventListener('click', function() {
      console.log('Zooming in...');
      // Add zoom in logic
    });
  }
  
  if (zoomOut) {
    zoomOut.addEventListener('click', function() {
      console.log('Zooming out...');
      // Add zoom out logic
    });
  }

  // Notification click
  const notifications = document.querySelector('.notifications');
  if (notifications) {
    notifications.addEventListener('click', function() {
      console.log('Opening notifications...');
      // Add notification panel logic
    });
  }

  // User avatar click
  const userAvatar = document.querySelector('.user-avatar');
  if (userAvatar) {
    userAvatar.addEventListener('click', function() {
      console.log('Opening user menu...');
      // Add user menu logic
    });
  }

  // Insight cards interaction
  const insightCards = document.querySelectorAll('.insight-card');
  insightCards.forEach(card => {
    card.addEventListener('click', function() {
      const title = this.querySelector('h4').textContent;
      console.log('Viewing insight:', title);
      // Add insight detail view logic
    });
  });

  // Equipment list interaction
  const equipmentRows = document.querySelectorAll('.equipment-row');
  equipmentRows.forEach(row => {
    row.addEventListener('click', function() {
      const className = this.children[0].textContent;
      console.log('Viewing equipment class:', className);
      // Add equipment detail view logic
    });
  });

  // Safety card interaction
  const safetyCards = document.querySelectorAll('.safety-card');
  safetyCards.forEach(card => {
    card.addEventListener('click', function() {
      const title = this.querySelector('h4').textContent;
      console.log('Viewing safety info:', title);
      // Add safety detail view logic
    });
  });

  // Add hover effects for interactive elements
  const interactiveElements = document.querySelectorAll('.insight-card, .safety-card, .equipment-row, .nav-item');
  interactiveElements.forEach(element => {
    element.style.cursor = 'pointer';
    element.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
      this.style.transition = 'transform 0.2s ease';
    });
    element.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Initialize tooltips for status badges
  const statusBadges = document.querySelectorAll('.badge, .status-badge');
  statusBadges.forEach(badge => {
    badge.addEventListener('mouseenter', function() {
      const tooltip = document.createElement('div');
      tooltip.className = 'tooltip';
      tooltip.textContent = this.textContent + ' - Click for details';
      tooltip.style.cssText = `
        position: absolute;
        background: #1a1b2e;
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 12px;
        z-index: 1000;
        border: 1px solid #2a3f5f;
        pointer-events: none;
      `;
      document.body.appendChild(tooltip);
      
      const rect = this.getBoundingClientRect();
      tooltip.style.left = rect.left + 'px';
      tooltip.style.top = (rect.top - 40) + 'px';
    });
    
    badge.addEventListener('mouseleave', function() {
      const tooltip = document.querySelector('.tooltip');
      if (tooltip) {
        tooltip.remove();
      }
    });
  });

  // Simulate real-time data updates
  setInterval(() => {
    const timestamp = document.querySelector('.timestamp');
    if (timestamp) {
      const now = new Date();
      const minutesAgo = Math.floor(Math.random() * 120) + 1;
      timestamp.textContent = `Updated ${minutesAgo} min ago`;
    }
  }, 30000); // Update every 30 seconds

  console.log('TransJet Cargo Dashboard initialized successfully');
});
