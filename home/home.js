const tableData = JSON.parse(localStorage.getItem("homeData")) || [];
document.getElementById("createBtn").onclick = () => {
    localStorage.removeItem("data");
    window.location.href = "../dragAndDrop/dragAndDrop.html";
}
const submitVal=localStorage.getItem("submittedValues")|| -1;

builderTable();

function builderTable() {

    let table = document.getElementById("tBody");
    let key = 0;
    for (let i = 0; i < tableData.length; i++) {
        if (tableData[i].isDeleted == false) {
            key = 1;
            break;
        }
    }
    if (key == 1) {
        table.innerHTML = "";
        tableData.forEach(element => {
            if (element.isDeleted == false) {
                table.innerHTML += `
                <tr >
                    <td>${element.id}</td>
                    <td>${element.formName}</td>
                    <td>
                    <div class="flex gap-2 justify-center mt-1 mb-1">
                        <button id="delete" class="deleteBtn" data-set="${element.id}" onclick="deleteForm(${element.id})"><i class="btn fa-solid fa-trash" ></i></button>
                        <button onclick="editTheExist(${element.id})"><i class="btn fa-solid fa-pen"></i></button>
                        <i class="fa-solid fa-eye mt-2 image" data-id="${element.id}"></i>
                        <button id="submitbtn"  onclick="submissionTable(${element.id})" class="bg-[#8B6343] rounded p-1 text-white">submissions</button>
                    </div>
                    </td>
                </tr>`
            }
        });

    }
    else {
        table.innerHTML = "";
        table.innerHTML += `<tr><td colspan="3"><i>Click createForm to create a new form</i></td></tr>`;
    }
}

function editTheExist(id) {
    const val=JSON.parse(localStorage.getItem("submittedValues"));
    if(val.some(obj=> obj.id== id))
    {
        alert("You can't modify the forms");
        return;
    }
    const url = `../dragAndDrop/dragAndDrop.html?id=${id}`;
    window.location.href = url;
}

function deleteForm(id) {
    let key=confirm("Are you sure want to delete the form");
    if(key)
    {
        const deleteElement = tableData.find(ele => ele.id == id);
        deleteElement.isDeleted = true
        localStorage.setItem("homeData", JSON.stringify(tableData));
        builderTable();
    }
    else
        return;
}

let img = document.getElementsByClassName("image");
Array.from(img).forEach(ele => {
    ele.addEventListener("click", (e) => {
        const url = `../preview/preview.html?id=${ele.getAttribute("data-id")}`;
        window.location.href = url;
    });
})

function submissionTable(id)
{
    
    const submissionVal=JSON.parse(localStorage.getItem("submittedValues")) || [];
    
    const submitVal=submissionVal.find(ele => ele.id==id);
    
    if(submitVal)
    {
        const url=`../submission/submission.html?id=${id}`;
        window.location.href=url;
    }
    else
        alert("No form is submitted");
    
}
// let change = document.getElementsByClassName("deleteBtn");  
// Array.from(change).forEach(ele => {
//   ele.addEventListener("click", (e) => {
//     document.getElementById("model").classList.remove("displaying");
//   });
// });

// function deleletForm() {
//     deleteForm(document.getElementById("delete").dataset.set);
//     document.getElementById("model").classList.add("displaying");
// }
// function cancelDelete() {
//     document.getElementById("model").classList.add("displaying");
// }