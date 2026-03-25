document.addEventListener('DOMContentLoaded', () => {
    // --- Versioning ---
    const currentVersion = "1.1.0"; // Current version number
    const versionNumberSpan = document.getElementById('version-number');
    if (versionNumberSpan) {
        versionNumberSpan.textContent = `(v${currentVersion})`;
    }

    // --- Resource Directory ---
    const resourceSearchInput = document.getElementById('resource-search');
    const resourceCategoriesDiv = document.getElementById('resource-categories');
    const resourceListDiv = document.getElementById('resource-list');

    let allResources = [];
    let currentFilter = 'all';

    // Function to load OSINT resources
    async function loadResources() {
        try {
            const response = await fetch('data/resources.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allResources = await response.json();
            renderResources();
            populateCategories();
        } catch (error) {
            console.error("Error loading resources:", error);
            resourceListDiv.innerHTML = "<p>Error loading resources. Please try again later.</p>";
        }
    }

    // Function to render resources based on search and filter
    function renderResources(filter = 'all', searchTerm = '') {
        resourceListDiv.innerHTML = ''; // Clear previous results
        const filteredResources = allResources.filter(resource => {
            const matchesSearch = resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  resource.categories.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesFilter = filter === 'all' || resource.categories.includes(filter);
            return matchesSearch && matchesFilter;
        });

        if (filteredResources.length === 0) {
            resourceListDiv.innerHTML = "<p>No resources found matching your criteria.</p>";
            return;
        }

        filteredResources.forEach(resource => {
            const resourceElement = document.createElement('div');
            resourceElement.innerHTML = `
                <h3>${resource.name}</h3>
                <p>${resource.description}</p>
                <a href="${resource.url}" target="_blank" rel="noopener noreferrer">Visit &rarr;</a>
                <p><small>Categories: ${resource.categories.join(', ')}</small></p>
            `;
            resourceListDiv.appendChild(resourceElement);
        });
    }

    // Function to populate category buttons
    function populateCategories() {
        const categories = new Set(['all']);
        allResources.forEach(resource => {
            resource.categories.forEach(cat => categories.add(cat));
        });

        resourceCategoriesDiv.innerHTML = ''; // Clear previous buttons
        categories.forEach(cat => {
            const button = document.createElement('button');
            button.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
            if (cat === 'all') button.classList.add('active');
            button.addEventListener('click', () => {
                currentFilter = cat;
                document.querySelectorAll('#resource-categories button').forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                renderResources(currentFilter, resourceSearchInput.value);
            });
            resourceCategoriesDiv.appendChild(button);
        });
    }

    // Event listener for resource search input
    resourceSearchInput.addEventListener('input', () => {
        renderResources(currentFilter, resourceSearchInput.value);
    });

    // --- Username Format Checker ---
    const usernameInput = document.getElementById('username-input');
    const platformSelect = document.getElementById('platform-select');
    const checkUsernameBtn = document.getElementById('check-username-btn');
    const usernameResultP = document.getElementById('username-result');

    let usernameRules = {};

    async function loadUsernameRules() {
        try {
            const response = await fetch('data/username_rules.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            usernameRules = await response.json();
            populatePlatformSelect();
        } catch (error) {
            console.error("Error loading username rules:", error);
            usernameResultP.textContent = "Error loading username rules.";
            usernameResultP.style.color = "#e74c3c";
        }
    }

    function populatePlatformSelect() {
        Object.keys(usernameRules).forEach(platform => {
            const option = document.createElement('option');
            option.value = platform;
            option.textContent = platform.charAt(0).toUpperCase() + platform.slice(1);
            platformSelect.appendChild(option);
        });
    }

    checkUsernameBtn.addEventListener('click', () => {
        const username = usernameInput.value.trim();
        const selectedPlatform = platformSelect.value;

        if (!username) {
            usernameResultP.textContent = "Please enter a username.";
            usernameResultP.style.color = "#e74c3c";
            return;
        }
        if (!selectedPlatform) {
            usernameResultP.textContent = "Please select a platform.";
            usernameResultP.style.color = "#e74c3c";
            return;
        }

        const rules = usernameRules[selectedPlatform];
        if (!rules) {
            usernameResultP.textContent = "Rules not found for this platform.";
            usernameResultP.style.color = "#e74c3c";
            return;
        }

        let isValid = true;
        let message = "";

        // Check length
        if (username.length < rules.minLength || username.length > rules.maxLength) {
            isValid = false;
            message = `Username must be between ${rules.minLength} and ${rules.maxLength} characters. `;
        }

        // Check allowed characters
        const regex = new RegExp(rules.allowedCharsRegex);
        if (!regex.test(username)) {
            isValid = false;
            message += `Username contains invalid characters. Allowed: ${rules.allowedCharsRegex.replace(/\\/g, '')}.`;
        }

        if (isValid) {
            usernameResultP.textContent = `✅ Username format is valid for ${selectedPlatform}.`;
            usernameResultP.style.color = "#2ecc71";
        } else {
            usernameResultP.textContent = `❌ ${message}`;
            usernameResultP.style.color = "#e74c3c";
        }
    });

    // --- Password Strength Checker ---
    const passwordInput = document.getElementById('password-input');
    const passwordStrengthP = document.getElementById('password-strength');

    function checkPasswordStrength() {
        const password = passwordInput.value;
        let strength = 0;
        const messages = {
            0: "Weak",
            1: "Moderate",
            2: "Strong"
        };
        const colors = {
            0: "#e74c3c", // Weak - Red
            1: "#f39c12", // Moderate - Orange
            2: "#2ecc71"  // Strong - Green
        };

        // Check length
        if (password.length >= 8) strength++;
        // Check for number
        if (/\d/.test(password)) strength++;
        // Check for special character
        if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++;
        // Check for uppercase letter
        if (/[A-Z]/.test(password)) strength++;

        // Assign strength level and message
        let strengthLevel = "Weak";
        let displayColor = colors[0];

        if (strength >= 4) {
            strengthLevel = "Strong";
            displayColor = colors[2];
        } else if (strength >= 2) {
            strengthLevel = "Moderate";
            displayColor = colors[1];
        }

        passwordStrengthP.textContent = `Strength: ${strengthLevel}`;
        passwordStrengthP.style.color = displayColor;
    }

    passwordInput.addEventListener('input', checkPasswordStrength);

    // --- Changelog ---
    const changelogContentDiv = document.getElementById('changelog-content');

    // Sample changelog entries (will be dynamically loaded or extended)
    const changelogEntries = [
        {
            version: "1.1.0",
            date: "2024-03-26",
            changes: [
                "Added version number display in header.",
                "Implemented Changelog section with sample entry.",
                "Refined OSINT resources for better 'People Search' relevance."
            ]
        },
        {
            version: "1.0.0",
            date: "2024-03-25",
            changes: [
                "Initial release of OSINT Lite (static edition).",
                "Included OSINT Resource Directory, Username Format Checker, Password Strength Checker, and Useful Links."
            ]
        }
    ];

    function renderChangelog() {
        changelogContentDiv.innerHTML = ''; // Clear previous content
        changelogEntries.forEach(entry => {
            const entryDiv = document.createElement('div');
            entryDiv.innerHTML = `
                <h3>v${entry.version} (${entry.date})</h3>
                <ul>
                    ${entry.changes.map(change => `<li>${change}</li>`).join('')}
                </ul>
            `;
            changelogContentDiv.appendChild(entryDiv);
        });
    }

    // --- Initial Load ---
    loadResources();
    loadUsernameRules();
    renderChangelog(); // Render the changelog

});
