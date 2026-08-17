const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Temporary In-Memory Database Array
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
    createdAt: new Date()
  }
];

// ---------------- REST API ENDPOINTS ----------------

// 1. GET /api/complaints - Retrieve all complaints
app.get('/api/complaints', (req, res) => {
  const { status } = req.query;
  if (status) {
    const filtered = complaints.filter(c => c.status.toLowerCase() === status.toLowerCase());
    return res.status(200).json(filtered);
  }
  res.status(200).json(complaints);
});

// 2. GET /api/complaints/:id - Retrieve a specific complaint
app.get('/api/complaints/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ error: "Complaint record not found" });
  }

  res.status(200).json(complaint);
});

// 3. POST /api/complaints - Create a new complaint
app.post('/api/complaints', (req, res) => {
  const { residentName, flatNumber, contactInfo, category, priority, description } = req.body;

  // Input Validation
  if (!residentName || !flatNumber || !contactInfo || !category || !description) {
    return res.status(400).json({ error: "Missing required fields in request body" });
  }

  const newComplaint = {
    id: complaints.length ? complaints[complaints.length - 1].id + 1 : 1,
    residentName,
    flatNumber,
    contactInfo,
    category,
    priority: priority || "Medium",
    description,
    status: "Pending",
    createdAt: new Date()
  };

  complaints.push(newComplaint);
  res.status(201).json({ message: "Complaint created successfully", data: newComplaint });
});

// 4. PUT /api/complaints/:id - Update complaint details or status
app.put('/api/complaints/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const complaint = complaints.find(c => c.id === id);

  if (!complaint) {
    return res.status(404).json({ error: "Complaint not found to update" });
  }

  const { status, priority, description } = req.body;

  if (status) complaint.status = status;
  if (priority) complaint.priority = priority;
  if (description) complaint.description = description;

  res.status(200).json({ message: "Complaint updated successfully", data: complaint });
});

// 5. DELETE /api/complaints/:id - Delete a complaint
app.delete('/api/complaints/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = complaints.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Complaint not found to delete" });
  }

  const deletedItem = complaints.splice(index, 1);
  res.status(200).json({ message: "Complaint deleted successfully", deleted: deletedItem[0] });
});

// Start Express Server
app.listen(PORT, () => {
  console.log(`Apartment Management Backend API active at http://localhost:${PORT}`);
});