// Local In-Memory dataset for isolated Frontend evaluation
let complaints = [
  {
    id: 1,
    residentName: "Ananya Roy",
    flatNumber: "B-104",
    contactInfo: "9876543210",
    category: "Plumbing",
    priority: "High",
    description: "Tap leak in main bathroom.",
    status: "Pending",
    date: new Date().toLocaleDateString()
  },
  {
    id: 2,
    residentName: "Karan Patel",
    flatNumber: "A-501",
    contactInfo: "9123456789",
    category: "Internet / Wi-Fi",
    priority: "Medium",
    description: "Wi-Fi router on 5th floor disconnected.",
    status: "Resolved",
    date: new Date().toLocaleDateString()
  }
];

// DOM Elements
const complaintForm = document.getElementById('complaint-form');
const complaintsList = document.getElementById('complaintsList');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');

// Helper Function: Display Notification Alerts
function showAlert(message, type, target = 'form') {
  const alertBox = target === 'form' 
    ? document.getElementById('form-alert') 
    : document.getElementById('list-alert');

  if (!alertBox) return;

  alertBox.textContent = message;
  alertBox.className = `alert alert-${type}`;
  
  setTimeout(() => {
    alertBox.className = 'alert hidden';
  }, 3000);
}

// Render Complaints to DOM
function renderComplaints() {
  const query = searchInput.value.toLowerCase();
  const filter = statusFilter.value;

  const filtered = complaints.filter(c => {
    const matchesSearch = c.residentName.toLowerCase().includes(query) ||
                          c.flatNumber.toLowerCase().includes(query) ||
                          c.category.toLowerCase().includes(query);
    const matchesStatus = filter === 'ALL' || c.status === filter;
    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    complaintsList.innerHTML = `<p style="color:#777; padding: 10px;">No complaints found.</p>`;
    return;
  }

  complaintsList.innerHTML = filtered.map(c => `
    <div class="complaint-item">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <h3>${c.category} <span class="badge bg-${c.status.replace(' ', '-')}">${c.status}</span></h3>
        <small>${c.date}</small>
      </div>
      <p><strong>Resident:</strong> ${c.residentName} (${c.flatNumber}) | 📞 ${c.contactInfo}</p>
      <p><strong>Priority:</strong> ${c.priority}</p>
      <p><strong>Description:</strong> ${c.description}</p>
      <div style="margin-top: 10px;">
        ${c.status !== 'Resolved' ? `<button onclick="updateStatus(${c.id}, 'Resolved')" class="btn btn-status">Mark Resolved</button>` : ''}
        <button onclick="deleteComplaint(${c.id})" class="btn btn-delete">Delete</button>
      </div>
    </div>
  `).join('');
}

// Submit Form Handler (Alert displays on the LEFT)
complaintForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const residentName = document.getElementById('residentName').value.trim();
  const flatNumber = document.getElementById('flatNumber').value.trim();
  const contactInfo = document.getElementById('contactInfo').value.trim();
  const category = document.getElementById('category').value;
  const priority = document.getElementById('priority').value;
  const description = document.getElementById('description').value.trim();

  // Basic Validation
  if (!residentName || !flatNumber || !contactInfo || !category || !description) {
    showAlert("Please fill out all required fields.", "error", "form");
    return;
  }

  const newComplaint = {
    id: Date.now(),
    residentName,
    flatNumber,
    contactInfo,
    category,
    priority,
    description,
    status: "Pending",
    date: new Date().toLocaleDateString()
  };

  complaints.unshift(newComplaint);
  renderComplaints();
  complaintForm.reset();
  showAlert("Complaint submitted successfully!", "success", "form");
});

// Update Status Action (Alert displays on the RIGHT)
function updateStatus(id, newStatus) {
  const item = complaints.find(c => c.id === id);
  if (item) {
    item.status = newStatus;
    renderComplaints();
    showAlert(`Status updated to ${newStatus}`, "success", "list");
  }
}

// Delete Action (Alert displays on the RIGHT)
function deleteComplaint(id) {
  complaints = complaints.filter(c => c.id !== id);
  renderComplaints();
  showAlert("Complaint removed successfully.", "success", "list");
}

// Event Listeners for Live Search & Filtering
searchInput.addEventListener('input', renderComplaints);
statusFilter.addEventListener('change', renderComplaints);

// Initial Execution
renderComplaints();