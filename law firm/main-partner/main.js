// Data Storage (Replace with a backend API in a real application)
let clients = [];
let cases = [];
let lawyers = [];

// DOM Elements
const clientsTable = document.getElementById("clientsTable").getElementsByTagName("tbody")[0];
const casesTable = document.getElementById("casesTable").getElementsByTagName("tbody")[0];
const lawyersTable = document.getElementById("lawyersTable").getElementsByTagName("tbody")[0];

const clientFormModal = document.getElementById("clientFormModal");
const caseFormModal = document.getElementById("caseFormModal");
const lawyerFormModal = document.getElementById("lawyerFormModal");

const clientForm = document.getElementById("clientForm");
const caseForm = document.getElementById("caseForm");
const lawyerForm = document.getElementById("lawyerForm");

// Helper Functions
function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(section => section.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}

function openClientForm(client = null) {
  if (client) {
    document.getElementById("clientId").value = client.id;
    document.getElementById("clientName").value = client.name;
    document.getElementById("clientEmail").value = client.email;
    document.getElementById("clientPhone").value = client.phone;
  } else {
    clientForm.reset();
    document.getElementById("clientId").value = ""; // Clear ID for new client
  }
  clientFormModal.style.display = "block";
}

function closeClientForm() {
  clientFormModal.style.display = "none";
}

function openCaseForm(caseData = null) {
  if (caseData) {
    document.getElementById("caseId").value = caseData.id;
    document.getElementById("caseName").value = caseData.name;
    document.getElementById("caseClient").value = caseData.clientId;
    document.getElementById("caseLawyer").value = caseData.lawyerId;
  } else {
    caseForm.reset();
    document.getElementById("caseId").value = ""; // Clear ID for new case
  }
  populateDropdowns();
  caseFormModal.style.display = "block";
}

function closeCaseForm() {
  caseFormModal.style.display = "none";
}

function openLawyerForm(lawyer = null) {
  if (lawyer) {
    document.getElementById("lawyerId").value = lawyer.id;
    document.getElementById("lawyerName").value = lawyer.name;
    document.getElementById("lawyerEmail").value = lawyer.email;
    document.getElementById("lawyerSpecialization").value = lawyer.specialization;
  } else {
    lawyerForm.reset();
    document.getElementById("lawyerId").value = ""; // Clear ID for new lawyer
  }
  lawyerFormModal.style.display = "block";
}

function closeLawyerForm() {
  lawyerFormModal.style.display = "none";
}

// Add Client
clientForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const id = document.getElementById("clientId").value || Date.now();
  const name = document.getElementById("clientName").value;
  const email = document.getElementById("clientEmail").value;
  const phone = document.getElementById("clientPhone").value;

  const clientIndex = clients.findIndex(client => client.id == id);
  if (clientIndex > -1) {
    clients[clientIndex] = { id, name, email, phone }; // Update existing client
  } else {
    clients.push({ id, name, email, phone }); // Add new client
  }
  updateClientsTable();
  closeClientForm();
});

// Update Clients Table
function updateClientsTable() {
  clientsTable.innerHTML = "";
  clients.forEach(client => {
    const row = clientsTable.insertRow();
    row.insertCell(0).innerText = client.id;
    row.insertCell(1).innerText = client.name;
    row.insertCell(2).innerText = client.email;
    row.insertCell(3).innerText = client.phone;
    const actionsCell = row.insertCell(4);
    actionsCell.innerHTML = `
      <button class="edit-button" data-id="${client.id}" data-type="client">Edit</button>
      <button onclick="deleteClient('${client.id}')">Delete</button>`;
  });
}

// Delete Client
function deleteClient(clientId) {
  clients = clients.filter(client => client.id != clientId);
  updateClientsTable();
}

// Add Case
caseForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const id = document.getElementById("caseId").value || Date.now();
  const name = document.getElementById("caseName").value;
  const clientId = document.getElementById("caseClient").value;
  const lawyerId = document.getElementById("caseLawyer").value;

  const caseIndex = cases.findIndex(caseItem => caseItem.id == id);
  if (caseIndex > -1) {
    cases[caseIndex] = { id, name, clientId, lawyerId }; // Update existing case
  } else {
    cases.push({ id, name, clientId, lawyerId }); // Add new case
  }
  updateCasesTable();
  closeCaseForm();
});

// Update Cases Table
function updateCasesTable() {
  casesTable.innerHTML = "";
  cases.forEach(caseItem => {
    const row = casesTable.insertRow();
    row.insertCell(0).innerText = caseItem.id;
    row.insertCell(1).innerText = caseItem.name;
    row.insertCell(2).innerText = clients.find(client => client.id == caseItem.clientId)?.name || "N/A";
    row.insertCell(3).innerText = lawyers.find(lawyer => lawyer.id == caseItem.lawyerId)?.name || "N/A";
    const actionsCell = row.insertCell(4);
    actionsCell.innerHTML = `
      <button class="edit-button" data-id="${caseItem.id}" data-type="case">Edit</button>
      <button onclick="deleteCase('${caseItem.id}')">Delete</button>`;
  });
}

// Delete Case
function deleteCase(caseId) {
  cases = cases.filter(caseItem => caseItem.id != caseId);
  updateCasesTable();
}

// Add Lawyer
lawyerForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const id = document.getElementById("lawyerId").value || Date.now();
  const name = document.getElementById("lawyerName").value;
  const email = document.getElementById("lawyerEmail").value;
  const specialization = document.getElementById("lawyerSpecialization").value;

  const lawyerIndex = lawyers.findIndex(lawyer => lawyer.id == id);
  if (lawyerIndex > -1) {
    lawyers[lawyerIndex] = { id, name, email, specialization }; // Update existing lawyer
  } else {
    lawyers.push({ id, name, email, specialization }); // Add new lawyer
  }
  updateLawyersTable();
  closeLawyerForm();
});

// Update Lawyers Table
function updateLawyersTable() {
  lawyersTable.innerHTML = "";
  lawyers.forEach(lawyer => {
    const row = lawyersTable.insertRow();
    row.insertCell(0).innerText = lawyer.id;
    row.insertCell(1).innerText = lawyer.name;
    row.insertCell(2).innerText = lawyer.email;
    row.insertCell(3).innerText = lawyer.specialization;
    const actionsCell = row.insertCell(4);
    actionsCell.innerHTML = `
      <button class="edit-button" data-id="${lawyer.id}" data-type="lawyer">Edit</button>
      <button onclick="deleteLawyer('${lawyer.id}')">Delete</button>`;
  });
}

// Delete Lawyer
function deleteLawyer(lawyerId) {
  lawyers = lawyers.filter(lawyer => lawyer.id != lawyerId);
  updateLawyersTable();
}

// Populate Dropdowns for Cases
function populateDropdowns() {
  const clientDropdown = document.getElementById("caseClient");
  const lawyerDropdown = document.getElementById("caseLawyer");

  clientDropdown.innerHTML = clients.map(client => `<option value="${client.id}">${client.name}</option>`).join("");
  lawyerDropdown.innerHTML = lawyers.map(lawyer => `<option value="${lawyer.id}">${lawyer.name}</option>`).join("");
}

// Global Event Listener for Edit Buttons
document.addEventListener("click", function(event) {
  if (event.target.classList.contains("edit-button")) {
    const id = event.target.dataset.id;
    const type = event.target.dataset.type;

    if (type === "client") {
      const client = clients.find(client => client.id == id);
      openClientForm(client);
    } else if (type === "case") {
      const caseData = cases.find(caseItem => caseItem.id == id);
      openCaseForm(caseData);
    } else if (type === "lawyer") {
      const lawyer = lawyers.find(lawyer => lawyer.id == id);
      openLawyerForm(lawyer);
    }
  }
});

// Initialize Data (Optional: Add some sample data)
function initializeData() {
  clients = [
    { id: 1, name: "John Doe", email: "john@example.com", phone: "123-456-7890" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "987-654-3210" }
  ];
  lawyers = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", specialization: "Criminal Law" },
    { id: 2, name: "Bob Brown", email: "bob@example.com", specialization: "Corporate Law" }
  ];
  cases = [
    { id: 1, name: "Case 1", clientId: 1, lawyerId: 1 },
    { id: 2, name: "Case 2", clientId: 2, lawyerId: 2 }
  ];
  updateClientsTable();
  updateCasesTable();
  updateLawyersTable();
  populateDropdowns();
}

// Call initializeData on page load
window.onload = initializeData;


// dashboard

document.addEventListener('DOMContentLoaded', function() {
  const clientsData = [12, 19, 3, 5, 2, 3];
  const casesData = [2, 3, 20, 5, 1, 4];
  const lawyersData = [3, 10, 13, 15, 22, 30];

  const clientsChart = new Chart(document.getElementById('clientsCanvas'), {
      type: 'bar',
      data: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June'],
          datasets: [{
              label: 'Clients',
              data: clientsData,
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1
          }]
      },
      options: {
          scales: {
              y: {
                  beginAtZero: true
              }
          }
      }
  });

  const casesChart = new Chart(document.getElementById('casesCanvas'), {
      type: 'line',
      data: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June'],
          datasets: [{
              label: 'Cases',
              data: casesData,
              backgroundColor: 'rgba(153, 102, 255, 0.2)',
              borderColor: 'rgba(153, 102, 255, 1)',
              borderWidth: 1
          }]
      },
      options: {
          scales: {
              y: {
                  beginAtZero: true
              }
          }
      }
  });

  const lawyersChart = new Chart(document.getElementById('lawyersCanvas'), {
      type: 'pie',
      data: {
          labels: ['January', 'February', 'March', 'April', 'May', 'June'],
          datasets: [{
              label: 'Lawyers',
              data: lawyersData,
              backgroundColor: [
                  'rgba(255, 99, 132, 0.2)',
                  'rgba(54, 162, 235, 0.2)',
                  'rgba(255, 206, 86, 0.2)',
                  'rgba(75, 192, 192, 0.2)',
                  'rgba(153, 102, 255, 0.2)',
                  'rgba(255, 159, 64, 0.2)'
              ],
              borderColor: [
                  'rgba(255, 99, 132, 1)',
                  'rgba(54, 162, 235, 1)',
                  'rgba(255, 206, 86, 1)',
                  'rgba(75, 192, 192, 1)',
                  'rgba(153, 102, 255, 1)',
                  'rgba(255, 159, 64, 1)'
              ],
              borderWidth: 1
          }]
      },
      options: {
          responsive: true,
          plugins: {
              legend: {
                  position: 'top',
              },
              tooltip: {
                  callbacks: {
                      label: function(context) {
                          let label = context.label || '';
                          if (label) {
                              label += ': ';
                          }
                          if (context.parsed !== null) {
                              label += context.parsed;
                          }
                          return label;
                      }
                  }
              }
          }
      }
  });

  const clientsCtx = document.getElementById('clientsCanvas').getContext('2d');
  const casesCtx = document.getElementById('casesCanvas').getContext('2d');
  const lawyersCtx = document.getElementById('lawyersCanvas').getContext('2d');
});