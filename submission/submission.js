const submissionTable = document.getElementById("submissionTable");
const values = JSON.parse(localStorage.getItem("submittedValues")) || [];
let params = new URLSearchParams(window.location.search);
const id = params.get("id");
const submitValues = values.find(element => element.id === id);
let key=0;
renderElements();
function renderElements() {
    let headerRow=document.getElementById("tableHead");
    headerRow.innerHTML="";
    headerRow.innerHTML+=`
    <tr id="headerRow">`
    let important=document.getElementById("headerRow");
    important.innerHTML="";
    important.innerHTML+=`<th class="bg-[#8B6343] text-white">ID</th>`
    const fieldKey= Object.keys(submitValues.submission[0].submissionValues[0]);
    let len=fieldKey.length+2;
    console.log(len);
    
    fieldKey.forEach(element =>{
        const fieldName = element.split("&")[0].trim();
        important.innerHTML+=`<th class="bg-[#8B6343] text-white">${fieldName}</th>`
    })
    important.innerHTML+=`<th class="bg-[#8B6343] text-white">Action</th>`
    headerRow+=`</tr>`
    let body=document.getElementById("tableBody");
    body.innerHTML="";
    submitValues.submission.forEach(element=>{
        if(element.isDeleted==false){
        let row=document.createElement("tr");
        let val1=document.createElement("td");
        val1.textContent=element.thisFormId;
        row.appendChild(val1)
        const fieldValues= Object.values(element.submissionValues[0]);
        fieldValues.forEach(ele=>{
            const temp=document.createElement("td");
            temp.textContent=ele;
            row.appendChild(temp);
        })
        
        const btn=document.createElement("td");
        btn.innerHTML=`<button onclick="deleteElement(${element.thisFormId})"><i class="fa-solid fa-trash" ></i></button>`
        row.appendChild(btn);
        body.appendChild(row);
    key=1;}
    });
    if(key==0)
    {
        let row=document.createElement("tr");
        let val = document.createElement("td");
        val.colSpan=len;
        val.textContent="No Form Submissions";
        row.appendChild(val);
        body.appendChild(row);
    }
}

function deleteElement(formId) {
    let val=submitValues.submission.find(ele => ele.thisFormId==formId);
    val.isDeleted=true;
    localStorage.setItem("submittedValues", JSON.stringify(values));
    renderElements();
}
