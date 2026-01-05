// Database of clients
const db = {
    clients: [
        { id: 1, name: "John Doe", email: "john.doe1@example.com", phone: "123-456-7890" },
        { id: 2, name: "Jane Smith", email: "jane.smith2@example.com", phone: "987-654-3210" },
        { id: 3, name: "Alice Johnson", email: "alice.johnson3@example.com", phone: "555-555-5555" },
        { id: 4, name: "Robert Brown", email: "robert.brown4@example.com", phone: "321-654-9870" },
        { id: 5, name: "Emily Davis", email: "emily.davis5@example.com", phone: "654-321-7890" },
        { id: 6, name: "Michael Wilson", email: "michael.wilson6@example.com", phone: "789-123-4560" },
        { id: 7, name: "Sarah Miller", email: "sarah.miller7@example.com", phone: "234-567-8901" },
        { id: 8, name: "David Moore", email: "david.moore8@example.com", phone: "876-543-2109" },
        { id: 9, name: "Laura Taylor", email: "laura.taylor9@example.com", phone: "345-678-9012" },
        { id: 10, name: "James Anderson", email: "james.anderson10@example.com", phone: "210-987-6543" },
        { id: 11, name: "Olivia Thomas", email: "olivia.thomas11@example.com", phone: "678-901-2345" },
        { id: 12, name: "Matthew Jackson", email: "matthew.jackson12@example.com", phone: "543-210-8765" },
        { id: 13, name: "Sophia White", email: "sophia.white13@example.com", phone: "789-012-3456" },
        { id: 14, name: "Anthony Harris", email: "anthony.harris14@example.com", phone: "456-789-0123" },
        { id: 15, name: "Mia Martin", email: "mia.martin15@example.com", phone: "123-456-7899" },
    ]
};

// Populate client table
const clientTable = document.getElementById('clientTable');
db.clients.forEach(client => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${client.name}</td>
        <td>${client.email}</td>
        <td>${client.phone}</td>
        <td>
            <button onclick="updateClient(${client.id})" class="btn btn-warning update">Update</button>
            <button onclick="sendClient(${client.id})" class="btn btn-primary send">Send</button>
        </td>
    `;
    clientTable.appendChild(row);
});
// Populate client table
function displayClients() {
    const clientTable = document.getElementById('clientTable');
    clientTable.innerHTML = ''; // Clear existing rows

    db.clients.forEach(client => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>${client.phone}</td>
            <td>
                <button onclick="updateClient(${client.id})" class="btn btn-warning update">Update</button>
                <button onclick="sendClient(${client.id})" class="btn btn-primary send">Send</button>
            </td>
        `;
        clientTable.appendChild(row);
    });
}
// update client
function updateClient(id) {
    const client = db.clients.find(client => client.id === id);

    if (client) {
        const newName = prompt("Enter new name:", client.name);
        const newEmail = prompt("Enter new email:", client.email);
        const newPhone = prompt("Enter new phone number:", client.phone);

        if (newName !== null) client.name = newName;
        if (newEmail !== null) client.email = newEmail;
        if (newPhone !== null) client.phone = newPhone;

        displayClients();
    } else {
        alert("Client not found.");
    }
}

// Initial population of the table
displayClients();

// send message to client
function sendClient(id) {
    // Find the client by ID
    const client = db.clients.find(client => client.id === id);

    if (client) {
        // Prompt for a message
        const message = prompt("Enter your message to the client:");

        if (message !== null && message !== "") {
            // Prompt for a document (file upload)
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = '.pdf,.doc,.docx,.txt'; // Accept specific file types
            fileInput.onchange = (event) => {
                const file = event.target.files[0];

                if (file) {
                    // Simulate sending the message and document
                    console.log(`Sending message to ${client.name} (${client.email}):`);
                    console.log(`Message: ${message}`);
                    console.log(`Document: ${file.name}`);

                    // Display confirmation
                    alert(`Message and document sent to ${client.name} (${client.email}).`);
                } else {
                    alert('No document selected. Message not sent.');
                }
            };

            // Trigger the file input dialog
            fileInput.click();
        } else {
            alert('Message not sent. No message entered.');
        }
    } else {
        alert("Client not found.");
    }
}




