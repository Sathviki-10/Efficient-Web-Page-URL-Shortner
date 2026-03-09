window.onload = function () {

    let urlMap = new Map();
    const table = document.getElementById("urlTable");
    const totalUrls = document.getElementById("totalUrls");
    const totalClicks = document.getElementById("totalClicks");

    let rowsPerPage = 10;
    let currentPage = 1;

    // Load from localStorage
    if (localStorage.getItem("urls")) {
        urlMap = new Map(JSON.parse(localStorage.getItem("urls")));
        renderTable();
        updateStats();
    }

    document.getElementById("shortBtn").onclick = function () {

        let longUrl = document.getElementById("longUrl").value;
        let custom = document.getElementById("customCode").value;
        let expiryTime = document.getElementById("expiry").value;

        if (!longUrl) return alert("Enter URL");

        try { new URL(longUrl); }
        catch { return alert("Invalid URL"); }

        let shortCode = custom || Math.random().toString(36).substring(2, 8);

        if (urlMap.has(shortCode)) return alert("Code exists");

        urlMap.set(shortCode, {
            original: longUrl,
            clicks: 0,
            created: Date.now(),
            expiry: expiryTime ? Date.now() + expiryTime * 1000 : null
        });

        renderTable();
        updateStats();
        showMessage("Short URL Created!");
    };

    // Copy All
    document.getElementById("copyAllBtn").onclick = function () {
        let allLinks = "";
        urlMap.forEach((v, k) => {
            allLinks += "https://short.ly/" + k + "\n";
        });
        navigator.clipboard.writeText(allLinks);
        showMessage("All URLs Copied!");
    };

    // Most Clicked
    document.getElementById("mostClickedBtn").onclick = function () {
        if (urlMap.size === 0) return;

        let max = [...urlMap.entries()]
            .sort((a, b) => b[1].clicks - a[1].clicks)[0];

        alert("Most Clicked:\nhttps://short.ly/" + max[0] +
              "\nClicks: " + max[1].clicks);
    };

    // Recently Added
    document.getElementById("recentBtn").onclick = function () {
        if (urlMap.size === 0) return;

        let recent = [...urlMap.entries()]
            .sort((a, b) => b[1].created - a[1].created)[0];

        alert("Recent URL:\nhttps://short.ly/" + recent[0]);
    };

    // Auto Expiry Check Every 1 Second
    setInterval(() => {
        let changed = false;

        urlMap.forEach((value, key) => {
            if (value.expiry && Date.now() > value.expiry) {
                urlMap.delete(key);
                changed = true;
            }
        });

        if (changed) {
            renderTable();
            updateStats();
        }

        updateCountdown();
    }, 1000);

    function renderTable() {
        table.innerHTML = headerHTML();

        let entries = [...urlMap.entries()];
        let start = (currentPage - 1) * rowsPerPage;
        let end = start + rowsPerPage;

        entries.slice(start, end).forEach(([key]) => addRow(key));
    }

    function addRow(shortCode) {

        let data = urlMap.get(shortCode);
        let row = table.insertRow();
        let shortUrl = "https://short.ly/" + shortCode;

        let shortCell = row.insertCell(0);
        let link = document.createElement("a");
        link.innerText = shortUrl;
        link.href = data.original;
        link.target = "_blank";

        link.onclick = function () {
            data.clicks++;
            row.cells[2].innerText = data.clicks;
            updateStats();
        };

        shortCell.appendChild(link);

        row.insertCell(1).innerText = data.original;
        row.insertCell(2).innerText = data.clicks;

        let expiryCell = row.insertCell(3);
        expiryCell.innerText = data.expiry ?
            Math.max(0, Math.floor((data.expiry - Date.now()) / 1000)) + " sec"
            : "No Expiry";

        row.insertCell(4).innerHTML =
            "<button onclick='this.parentElement.parentElement.remove()'>Delete</button>";
    }

    function updateCountdown() {
        let rows = table.getElementsByTagName("tr");

        for (let i = 1; i < rows.length; i++) {
            let shortUrl = rows[i].cells[0].innerText.split("/").pop();
            let data = urlMap.get(shortUrl);
            if (data && data.expiry) {
                rows[i].cells[3].innerText =
                    Math.max(0, Math.floor((data.expiry - Date.now()) / 1000)) + " sec";
            }
        }
    }

    function updateStats() {
        totalUrls.innerText = urlMap.size;

        let clicks = 0;
        urlMap.forEach(v => clicks += v.clicks);
        totalClicks.innerText = clicks;

        localStorage.setItem("urls", JSON.stringify([...urlMap]));
    }

    function headerHTML() {
        return `
        <tr>
            <th>Short URL</th>
            <th>Original URL</th>
            <th>Clicks</th>
            <th>Expiry</th>
            <th>Actions</th>
        </tr>`;
    }

    function showMessage(msg) {
        alert(msg);
    }
};