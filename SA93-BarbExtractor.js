(function () {
    const world = "sa93";
    const url = `https://${world}.tribalwars.ae/map/village.txt`;

    function createModal(content, count) {
        const modal = document.createElement("div");
        modal.style = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #f4e4bc;
            padding: 20px;
            border: 3px solid #8b5a2b;
            z-index: 99999;
            width: 600px;
            max-height: 500px;
            overflow-y: auto;
            font-size: 14px;
        `;

        modal.innerHTML = `
            <h2 style="margin-top:0;text-align:center;">القرى البربرية غير المحجوزة – SA93</h2>
            <textarea id="barbList" style="width:100%;height:300px;">${content}</textarea>
            <br><br>
            <button id="copyBtn" style="padding:8px 15px;">نسخ القائمة</button>
            <span style="float:right;">عدد القرى: ${count}</span>
        `;

        document.body.appendChild(modal);

        document.getElementById("copyBtn").onclick = function () {
            const txt = document.getElementById("barbList");
            txt.select();
            document.execCommand("copy");
            alert("تم نسخ القائمة");
        };
    }

    $.get(url, function (data) {
        const lines = data.trim().split("\n");
        let result = [];

        lines.forEach(line => {
            const parts = line.split(",");
            const id = parts[0];
            const name = parts[1];
            const x = parts[2];
            const y = parts[3];
            const owner = parts[4];

            if (owner === "0") {
                result.push(`[coord]${x}|${y}[/coord]`);
            }
        });

        result.sort();

        createModal(result.join("\n"), result.length);
    });
})();