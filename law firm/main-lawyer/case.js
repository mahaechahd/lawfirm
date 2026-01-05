const cases = [
    {
        client: "John Doe",
        title: "Insurance Law Suit",
        creationDate: "2023-12-01",
        updateDate: "2023-12-15",
        description: "Case involving property dispute in downtown area."
    },
    {
        client: "Jane Smith",
        title: "Violation Law Suit",
        creationDate: "2023-11-20",
        updateDate: "2023-12-05",
        description: "Civil lawsuit regarding contract breach."
    },
    {
        client: "Mark Johnson",
        title: "Defamation Law Suit",
        creationDate: "2023-12-10",
        updateDate: "2023-12-18",
        description: "Criminal case involving financial fraud."
    },
    {
        client: "Ismail Elhamdani",
        title: "Defamation Law Suit",
        creationDate: "2023-05-16",
        updateDate: "2023-12-18",
        description: "Criminal case involving financial fraud."
    },
    {
        client: "Emily Davis",
        title: "Property Law Suit",
        creationDate: "2023-09-10",
        updateDate: "2023-12-22",
        description: "Case involving a tenant-landlord dispute in the city center."
    },
    {
        client: "Michael Brown",
        title: "Partnership Dispute",
        creationDate: "2023-10-05",
        updateDate: "2023-12-20",
        description: "Case involving the dissolution of a business partnership."
    },
    {
        client: "Sophia Wilson",
        title: "Intellectual Property Dispute",
        creationDate: "2023-08-12",
        updateDate: "2023-12-19",
        description: "Case regarding trademark infringement by a competitor."
    },
    {
        client: "James Lee",
        title: "Contract Law Suit",
        creationDate: "2023-06-25",
        updateDate: "2023-12-18",
        description: "Dispute over breach of contract for a construction project."
    },
    {
        client: "Olivia Garcia",
        title: "Employment Law Suit",
        creationDate: "2023-07-15",
        updateDate: "2023-12-21",
        description: "Case involving wrongful termination from a corporate job."
    },
    {
        client: "Liam Martinez",
        title: "Personal Injury Case",
        creationDate: "2023-11-01",
        updateDate: "2023-12-17",
        description: "Case involving injuries sustained from a vehicle accident."
    }
];


const container = document.getElementById('case-container');

function renderCards() {
    container.innerHTML = ''; // Clear existing cards
    cases.forEach((caseData, index) => {
        const cardContainer = document.createElement('div');
        cardContainer.className = 'card-container';

        const card = document.createElement('div');
        card.className = 'card';

        const front = document.createElement('div');
        front.className = 'card-front';
        front.innerHTML = `
            <h5>Client: ${caseData.client}</h5>
            <p>Title: ${caseData.title}</p>
            <p>Created: ${caseData.creationDate}</p>
            <p>Updated: ${caseData.updateDate}</p>
        `;

        const back = document.createElement('div');
        back.className = 'card-back';
        back.innerHTML = `
            <p>${caseData.description}</p>
            <button class="btn btn-primary" onclick="updateCase(${index})">Update Case</button>
        `;

        card.appendChild(front);
        card.appendChild(back);
        cardContainer.appendChild(card);
        container.appendChild(cardContainer);
    });
}

function updateCase(index) {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

    // Prompt the user for a new title and description
    const newTitle = prompt("Enter a new title for the case:", cases[index].title);
    const newDescription = prompt("Enter a new description for the case:", cases[index].description);

    // Update the title if the user provides a value
    if (newTitle && newTitle.trim() !== "") {
        cases[index].title = newTitle;
    }

    // Update the description if the user provides a value
    if (newDescription && newDescription.trim() !== "") {
        cases[index].description = newDescription;
    }

    // Always update the updateDate
    cases[index].updateDate = formattedDate;

    // Inform the user and re-render the cards
    alert(`Case for ${cases[index].client} updated!`);
    renderCards(); // Re-render the cards to reflect the updated values
}



// Initial render
renderCards();