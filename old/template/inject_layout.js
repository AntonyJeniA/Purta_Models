const fs = require('fs');
const path = require('path');

const filesToUpdate = [
    "units.html",
    "groups.html",
    "sizes.html",
    "masterproducts.html",
    "leads.html",
    "requirementsbd.html",
    "salesanalysis.html",
    "address.html",
    "contacts.html",
    "design_uploads.html"
];

const headerSidebarHtml = `
    <!-- App Header -->
    <header class="app-header">
        <div class="header-left">
            <div class="header-logo">
                <img id="app-logo-img" src="https://purtainet.com/khaam_assets/data/master_logos/lng_449.png" alt="MNSP Logo">
            </div>
        </div>
        <div class="header-right">
            <button onclick="logout()" class="header-logout-btn">
                <i class="fa fa-power-off" style="font-size: 1.1rem;"></i> Logout
            </button>
        </div>
    </header>

    <div class="app-main">
        <aside class="app-sidebar">
            <ul id="sidebar-menu" class="sidebar-menu">
                <!-- Dynamically loaded from menus.json -->
            </ul>
        </aside>

        <main class="app-content">
`;

const footerScriptHtml = `
        </main>
    </div>

    <!-- Sidebar Menu loader -->
    <script>
        async function fetchMenus() {
            try {
                const res = await fetch('menus.json' + '?v=' + Date.now());
                const data = await res.json();
                if (data.success) {
                    const list = document.getElementById('sidebar-menu');
                    list.innerHTML = '';
                    data.content.forEach(category => {
                        // Category Header
                        if (category.category) {
                            const catHeader = document.createElement('li');
                            catHeader.className = 'menu-category';
                            catHeader.innerHTML = \\\`<i class="fa \${category.icon || 'fa-folder'}"></i> <span>\${category.category}</span>\\\`;
                            list.appendChild(catHeader);
                        }
                        
                        // Menu Items
                        if (category.items) {
                            category.items.forEach(menu => {
                                const li = document.createElement('li');
                                li.className = 'menu-item no-icon';
                                li.innerHTML = \\\`<span>\${menu.name}</span>\\\`;
                                
                                // Highlight active logic
                                if (window.location.href.toLowerCase().includes(menu.controller.toLowerCase())) {
                                    li.classList.add('active');
                                }
                                
                                li.onclick = () => {
                                    window.location.href = menu.controller + '.html';
                                };
                                list.appendChild(li);
                            });
                        }
                    });
                }
            } catch (e) { console.error('Error fetching menus:', e); }
        }

        function logout() {
            // Simplified logout for now
            alert("Logout clicked. Implement login flow here later.");
        }

        document.addEventListener('DOMContentLoaded', fetchMenus);
    </script>
`;

const dir = 'd:\\Purta_Models\\old\\template';

filesToUpdate.forEach(fileName => {
    const filePath = path.join(dir, fileName);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');

        // Check if already injected
        if (content.includes('class="app-header"')) {
            console.log(`Skipping ${fileName}, already injected.`);
            return;
        }

        // 1. Inject header/sidebar
        const startRegex = /(<div\s+(?:ng-controller="[^"]+"\s+)?class="(?:[a-zA-Z-\s]*\s)?mnsp_sub_main_container[^>]+>)/;
        if(startRegex.test(content)) {
             content = content.replace(startRegex, headerSidebarHtml + '$1');
        } else {
             console.log(`WARN: Could not find main container in ${fileName}`);
        }

        // 2. Inject footer script
        const endRegex = /<\/body>/;
        content = content.replace(endRegex, footerScriptHtml + '\n</body>');

        fs.writeFileSync(filePath, content);
        console.log(`Successfully injected layout into ${fileName}`);
    } else {
        console.log(`File not found: ${filePath}`);
    }
});
