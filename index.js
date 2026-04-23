
const amount = document.querySelector('input[type="number"]');
const belowTitle=document.getElementById("ref")
let title = document.querySelector('input[type="text"]');
let key = -1;
let sortTitleOrder = "desc";
let sortAmountOrder="desc";
let sortCreatedOrder="desc"
let sortUpdatedOrder="desc"
let items = [];
items = JSON.parse(localStorage.getItem("data")) || [];
let total = Number(JSON.parse(localStorage.getItem("total")) || "0");
let sample = "";
let deleted = Number(JSON.parse(localStorage.getItem("delete")) || "0");
if (items?.length != 0)
    read();
amount.addEventListener("input", (e) => {
    let val=Number(e.target.value);
    if (val < 0) {
        amount.value = 0;
    }
    else{
        amount.classList.remove("error3")
        amount.classList.remove("error")
        belowTitle.classList.add("small");
    }
});
title.addEventListener("input",(e)=>{
    if(e.target.value.length>0)
    {
        title.classList.remove("error")
        belowTitle.classList.add("small");
    }
});
function validate() {
    items = JSON.parse(localStorage.getItem("data")) || [];
    total = Number(JSON.parse(localStorage.getItem("total")) || "0")
    if (title.value.trim() === "") {
        title.classList.add("error")
        belowTitle.classList.remove("small");        
        belowTitle.classList.add("error2");
        return;
    }
    if (amount.value === "") {
        amount.classList.add("error");
        belowTitle.classList.remove("small");        
        belowTitle.classList.add("error3");
        return;
    }
    let tit = title.value.trim();
    let amt = amount.value;

    title.value = "";
    amount.value = "";
    if (key != -1) {
        const button = document.getElementById("add");
        button.innerHTML = "Add";   
        total = total - items[key - 1].amount;
        items[key - 1].title = tit.toLowerCase();
        if (items[key - 1].amount != Number(amt))
            items[key - 1].amount = Number(amt) + Math.floor((Number(amt) / 100) * 5);
        items[key - 1].category = findCategory(items[key - 1].amount)
        total = Number(total) + Number(items[key - 1].amount);
        items[key - 1].updatedAt = new Date();        
        console.log(items[key-1].updatedAt)
        reset();
        read();
        key = -1;
    }
    else
        create(tit, amt);
}

function findCategory(cat) {
    if (cat >= 210)
        return "High";
    else if (cat >= 140)
        return "Medium";
    return "low";
}
function create(tit, amt) {

    const temp = {
        id: items.length + 1,
        title: tit.toLowerCase(),
        amount: Number(amt) + Math.floor((Number(amt) / 100) * 5),
        createdAt: new Date(),
        updatedAt: new Date(),
        isDeleted: false
    }
    
    temp.category = findCategory(temp.amount);
    total += temp.amount;
    items.push(temp);
    reset();

    read();
}

function read() {
    const tot = document.querySelector(".dynamic");
    tot.innerText = JSON.parse(localStorage.getItem("total"));
    
    const div = document.getElementById("div");
    div.innerHTML = "";

    if (items.length != deleted) {

        div.innerHTML = `
        <table id="tempTable">
            <tr>
                <th>Title
                    <button id="btn1Title" ${sortTitleOrder === "asc" ? 'class="active"' : ''}>↑</button>
                    <button id="btn2Title" ${sortTitleOrder === "desc" ? 'class="active"' : ''}>↓</button>
                </th>
                <th>Amount(Tax Included)
                    <button id="btn3Amount" ${sortAmountOrder === "asc" ? 'class="active"' : ''}>↑</button>
                    <button id="btn4Amount" ${sortAmountOrder === "desc" ? 'class="active"' : ''}>↓</button>
                </th>
                <th>Category
                    
                </th>
                <th>CreatedAt
                    <button id="btn5Created" ${sortCreatedOrder === "asc" ? 'class="active"' : ''}>↑</button>
                    <button id="btn6Created" ${sortCreatedOrder === "desc" ? 'class="active"' : ''}>↓</button></th>
                <th>UpdatedAt
                  <button id="btn7Created" ${sortUpdatedOrder === "asc" ? 'class="active"' : ''}>↑</button>
                    <button id="btn8Created" ${sortUpdatedOrder === "desc" ? 'class="active"' : ''}>↓</button></th>
                </th>
                <th>Actions</th>
            </tr>
        </table>`;

        const btn1 = document.getElementById("btn1Title");
        const btn2 = document.getElementById("btn2Title");

        btn1.addEventListener("click", () => {
            sortTitleOrder = "asc";
            ascendingTitleSort();
        });

        btn2.addEventListener("click", () => {
            sortTitleOrder = "desc";
            descendingTitleSort();
        });

        const btn3=document.getElementById("btn3Amount");
        const btn4=document.getElementById("btn4Amount"); 

        btn3.addEventListener("click",()=>{
            sortAmountOrder="asc";    
            ascendingAmountSort();
        })
        btn4.addEventListener("click",()=>{
            sortAmountOrder="desc";
            descendingAmountSort();
        })

        const btn5=document.getElementById("btn5Created");
        const btn6=document.getElementById("btn6Created");
        
        btn5.addEventListener("click",()=>{
            sortCreatedOrder="asc";
            ascendingCreatedSort("createdAt");
            
        })
        btn6.addEventListener("click",()=>{
            sortCreatedOrder="desc";
            descendingCreatedSort("createdAt");
        })
        const btn7=document.getElementById("btn7Created");
        const btn8=document.getElementById("btn8Created");
        btn7.addEventListener("click",()=>{
            sortUpdatedOrder="asc";
            ascendingCreatedSort("createdAt");
            
        })
        btn8.addEventListener("click",()=>{
            sortUpdatedOrder="desc";
            descendingCreatedSort("createdAt");
        })

        const table = document.getElementById("tempTable");

        for (let i = 0; i < items.length; i++) {
            if (!items[i].isDeleted) {

                const row = document.createElement("tr");

                let time = new Date(items[i].createdAt);
                let timeUpdate = new Date(items[i].updatedAt);

                row.innerHTML = `
                    <td>${items[i].title}</td>
                    <td>${items[i].amount}</td>
                    <td>${items[i].category}</td>
                    <td>${time.toLocaleDateString()} ${time.toLocaleTimeString()}</td>
                    <td>${timeUpdate.toLocaleDateString()} ${timeUpdate.toLocaleTimeString()}</td>
                    <td>
                        <button  onclick="updateItem(${items[i].id})">Update</button>
                        <button id=delete(${items[i].id}) onclick="deleteItem(${items[i].id})">Delete</button>
                    </td>
                `;

                table.appendChild(row);
            }
        }
    }
}

function updateItem(id) {
    key = id;
    const button = document.getElementById("add");
    button.innerHTML = "Update";
    title.value = items[id - 1].title;
    amount.value = items[id - 1].amount;
    
    if (sample != "")
        document.getElementById(sample).disabled = false;
    sample = "delete("+ id +")";
    
    let dele = document.getElementById(sample);
    dele.disabled = true;

}
function deleteItem(idDel) {

    total -= items[idDel - 1].amount;
    items[idDel - 1].isDeleted = true;
    deleted++;
    items[idDel - 1].id = 0;
    for (let i = idDel - 1; i < items.length; i++) {
        items[i].idDel = items[i].id - 1;
    }
    reset();
    read();

}

function clearAll() {
    amount.value = "";
    title.value = "";
    deleted = items.length;
    total = 0;
    for (let i = 0; i < items.length; i++)
        items[i].isDeleted = true;
    const button = document.getElementById("add");
    button.innerHTML = "Add";
    key = -1;
    reset();
    read();
}

function ascendingAmountSort(){
    items.sort((a,b)=> {return a.amount-b.amount});
    reset();
    read();
}
function descendingAmountSort(){
    items.sort((a,b)=> {return b.amount-a.amount});
 reset();
    read();
    
}
function ascendingTitleSort() {
    items.sort((a, b) => a.title.localeCompare(b.title));
    reset();
    read();
}

function descendingTitleSort() {
    items.sort((a, b) => b.title.localeCompare(a.title));
    reset();
    read();
}
function ascendingCreatedSort(time){
    items.sort((a,b) =>{
        return new Date(a[time])-new Date(b[time]);
    });
     reset();
    read();
}
function descendingCreatedSort(time)
{
    items.sort((a,b)=>{
        return new Date(b[time])-new Date(a[time]);
    })
    reset();
    read();
}
function reset() {
    localStorage.setItem("data", JSON.stringify(items));
    localStorage.setItem("total", JSON.stringify(total));
    localStorage.setItem("delete", JSON.stringify(deleted));
}
// localStorage.clear();