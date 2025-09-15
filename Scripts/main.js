// let students = [
//     {
//     "name": "kavini",
//     "id": "CB015027",
//     "gender": "F",
//     },
//     {
//     "name": "ABC",
//     "id": "CB043527",
//     "gender": "M",
//     },
//     {
//     "name": "HJD",
//     "id": "CB01647",
//     "gender": "F",
//     },
//     {
//     "name": "DCC",
//     "id": "CB01747",
//     "gender": "M",
//     }
// ];
// let submitBtn = document.getElementById("submitBtn");

// submitBtn.addEventListener("click", printAllStudents);

// function printAllStudents() {
//     // Iterate each json object.
//     for (let i = 0; i<students.length; i++) {
//         console.log(students[i]["name"]);
//     }
// }

let directory = document.getElementById("directory");
const txtSelected = document.getElementById("selected");
const btnAddToSpeedDiall = document.getElementById("addToSpeedDial");
const btnCallSpeedDiall = document.getElementById("callSpeedDial");

let txtParas;
let selected;

btnAddToSpeedDiall.addEventListener("click", addToSpeedDial);
btnCallSpeedDiall.addEventListener("click", callSpeedDial);


getData();

function getData() {
    fetch("directory.json")  //
        .then(res => res.json() ) // .then-->what to do if the request is success  res.json --> convert strig to json
        .then(data => processData(data) )
        .catch(error => console.log(`Error - ${error}`) //.catch --> what to do if the request if unsuccessful
    );
}
function processData(data) {
    localStorage.clear();
    let dirList = "";
    for (let i=0; i < data.length; i++) {
        dirList += `<p class='entry'>${data[i]["name"]} (  
           ${data[i]["type"]} ) : ${data[i]["number"]}</p>`;
    }

    directory.innerHTML = dirList;

    //grabs a collection (array) of all the p tags
    txtParas = Array.from(document.getElementsByClassName("entry"));
    console.log(txtParas);
    txtParas.forEach(item => item.addEventListener("click", displaySelected));
}

function displaySelected() {
        for (let i = 0; i < txtParas.length; i++) {
        txtParas[i].classList.remove("highlight");
    }
    this.classList.add("highlight");
    selected = this.innerHTML;
    console.log(selected);
}
function addToSpeedDial() {
    localStorage.setItem("speedDial", selected)
    txtSelected.innerHTML = txtSelected;
}