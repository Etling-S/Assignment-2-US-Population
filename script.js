(function () {
    const apiUrl = "https://api.datausa.io/tesseract/data.jsonrecords?cube=acs_yg_total_population_5&measures=Population&drilldowns=Year";

    function fetchData() {
        fetch(apiUrl)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(result => {
                const populationData = result.data;

                // Sort by Year ascending
                populationData.sort((a, b) => a.Year - b.Year);

                displayData(populationData);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
                document.getElementById("data-container").innerHTML =
                    "<p>Error fetching data.</p>";
            });
    }

    function displayData(data) {
        const container = document.getElementById("data-container");

        const table = document.createElement("table");

        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");

        const yearHeader = document.createElement("th");
        yearHeader.textContent = "Year";

        const populationHeader = document.createElement("th");
        populationHeader.textContent = "Population";

        headerRow.appendChild(yearHeader);
        headerRow.appendChild(populationHeader);
        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement("tbody");

        data.forEach(item => {
            const row = document.createElement("tr");

            const yearCell = document.createElement("td");
            yearCell.textContent = item.Year;

            const populationCell = document.createElement("td");
            populationCell.textContent = item.Population.toLocaleString();

            row.appendChild(yearCell);
            row.appendChild(populationCell);
            tbody.appendChild(row);
        });

        table.appendChild(tbody);
        container.appendChild(table);
    }

    // Run when page loads
    document.addEventListener("DOMContentLoaded", fetchData);

})();