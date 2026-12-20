(function () {
    const btn = document.querySelector("#btn1");
    const btn2 = document.querySelector("#btn2");
    const div = document.querySelector("#res-table");
    const select = document.querySelector("#endpoint");

    function load(url) {
        div.innerHTML = "Loading...";
        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                if (!data.results) {
                    div.textContent = "Brak wynikow";
                    return;
                }

                const columns = Object.keys(data.results[0]);
                let html = "<table><tr>";
                columns.forEach((col) => {
                    html += `<th>${col}</th>`;
                });
                html += "</tr>";

                data.results.forEach((row) => {
                    html += "<tr>";
                    columns.forEach((col) => {
                        html += `<td>${row[col]}</td>`;
                    });
                    html += "</tr>";
                });

                html += "</table>";
                div.innerHTML = html;
            })
            .catch((error) => {
                div.textContent = `Blad ${error}`;
            });
    }

    btn.addEventListener("click", () => {
        load(`/${select.value}`);
    });

    btn2.addEventListener("click", () => {
        const datasetid = document.querySelector("#datasetid").value;
        const locationid = document.querySelector("#locationid").value;
        const startdate = document.querySelector("#startdate").value;
        const enddate = document.querySelector("#enddate").value;
        load(
            `/data?datasetid=${datasetid}&locationid=${locationid}&startdate=${startdate}&enddate=${enddate}`,
        );
    });
})();
