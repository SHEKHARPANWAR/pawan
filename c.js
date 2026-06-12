let equipments =
JSON.parse(localStorage.getItem("equipments")) || [];

displayData(equipments);

function addEquipment(){

    const file =
    document.getElementById("document").files[0];

    let equipment = {

        asset:
        document.getElementById("asset").value,

        serial:
        document.getElementById("serial").value,

        calibration:
        document.getElementById("calibration").value,

        location:
        document.getElementById("location").value,

        owner:
        document.getElementById("owner").value,

        dept:
        document.getElementById("dept").value,

        documentName:
        file ? file.name : "",

        documentURL:
        file ? URL.createObjectURL(file) : ""
    };

    equipments.push(equipment);

    saveData();

    displayData(equipments);

    clearInputs();
}

function displayData(data){

    let table = "";

    data.forEach((eq,index)=>{

        table += `

        <tr>

            <td>${eq.asset}</td>

            <td>${eq.serial}</td>

            <td>${eq.calibration}</td>

            <td>${eq.location}</td>

            <td>${eq.owner}</td>

            <td>${eq.dept}</td>

            <td>

            ${
                eq.documentURL
                ?
                `<a href="${eq.documentURL}" target="_blank">
                View
                </a>`
                :
                "No File"
            }

            </td>

            <td>

                <button
                onclick="generateLabel(${index})">
                Print
                </button>

                <button
                class="delete-btn"
                onclick="deleteEquipment(${index})">
                Delete
                </button>

            </td>

        </tr>
        `;
    });

    document.getElementById("tableData")
    .innerHTML = table;

    document.getElementById("totalCount")
    .innerText = equipments.length;
}

function searchEquipment(){

    let value =
    document.getElementById("search")
    .value
    .toLowerCase();

    let filtered =
    equipments.filter(eq =>

        eq.asset.toLowerCase().includes(value)

        ||

        eq.serial.toLowerCase().includes(value)
    );

    displayData(filtered);
}

function generateLabel(index){

    const eq = equipments[index];

    const label = `

    <h3>Equipment Label</h3>

    <p><b>Asset:</b> ${eq.asset}</p>

    <p><b>Serial:</b> ${eq.serial}</p>

    <p><b>Calibration:</b> ${eq.calibration}</p>

    <p><b>Location:</b> ${eq.location}</p>

    <p><b>Owner:</b> ${eq.owner}</p>

    <p><b>Department:</b> ${eq.dept}</p>

    `;

    const labelDiv =
    document.getElementById("label");

    labelDiv.innerHTML = label;

    labelDiv.style.display = "block";

    window.print();
}

function deleteEquipment(index){

    equipments.splice(index,1);

    saveData();

    displayData(equipments);
}

function saveData(){

    localStorage.setItem(
        "equipments",
        JSON.stringify(equipments)
    );
}

function clearInputs(){

    document
    .querySelectorAll("input")
    .forEach(input => {

        if(input.type !== "file"){

            input.value = "";
        }
    });

    document
    .getElementById("document")
    .value = "";
}