let columns = [];

// Load columns dynamically from JSON structure
fetch("/api/farmers")
  .then(res => res.json())
  .then(data => {
    if (data.length > 0) {
      columns = Object.keys(data[0]).map(name => ({ name }));
    }
  });

function searchKatha() {
  const katha = document.getElementById("kathaInput").value.trim();
  if (!katha) return alert("Enter Khatha No");

  fetch(`/api/farmers?khatha=${encodeURIComponent(katha)}`)
    .then(res => res.json())
    .then(results => {
      if (!results.length) {
        alert("No record found");
        return;
      }

      const data = results[0];

      dataForm.classList.remove("hidden");
      farmerFields.innerHTML = "";
      landFields.innerHTML = "";
      cropFields.innerHTML = "";
      otherFields.innerHTML = "";

      columns.forEach(col => {
        const val = data[col.name] || "";

        const field = `
          <div class="field">
            <label>${col.name.replace(/_/g, " ").toUpperCase()}</label>
            <input id="${col.name}" value="${val}">
          </div>
        `;

        if (
          ["Farmer Name", "Father Name", "Aadhaar Number", "Phone Number", "Mobile"]
            .includes(col.name)
        ) {
          farmerFields.innerHTML += field;
        }
        else if (
          ["Khatha No", "Survey No/LP No", "Area Sown", "Village"]
            .includes(col.name)
        ) {
          landFields.innerHTML += field;
        }
        else if (
          ["Crop Name", "Variety Name", "Crop Nature"]
            .includes(col.name)
        ) {
          cropFields.innerHTML += field;
        }
        else {
          otherFields.innerHTML += field;
        }
      });

      const k = document.getElementById("Khatha No");
      if (k) k.classList.add("highlight");
    });
}

/* ---------- Disabled in Vercel JSON Mode ---------- */

function saveData() {
  alert("Saving is disabled in this version");
}

function downloadExcel() {
  alert("Excel download will be added next");
}

function downloadPDF() {
  alert("PDF download will be added next");
}

/* ---------- Navigation ---------- */

function goBack() {
  dataForm.classList.add("hidden");
}

function refreshApp() {
  location.reload();
}
