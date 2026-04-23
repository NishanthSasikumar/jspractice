const tempTitle = document.querySelector('input[type="text"]');
const tempAmount = document.querySelector('input[type="number"]');
const belowTitle = document.getElementById("ref");
let key = -1;
getValues();
let total = 0;
let actualTotal = 0;
tempAmount.addEventListener("input", (e) => {
    let val = Number(e.target.value);
    if (val < 0) {
        tempAmountamount.value = 0;
    }
    else {
        tempAmount.classList.remove("error")
        belowTitle.classList.add("small");
    }
});
tempTitle.addEventListener("input", (e) => {
    if (e.target.value.length > 0) {
        tempTitle.classList.remove("error")
        belowTitle.classList.add("small");
    }
});
let titleActual;
let amountActual;

function validate() {
    console.log(tempTitle.value);
    console.log(tempAmount.value);

    if (tempTitle.value.trim() === "") {
        tempTitle.classList.add("error")
        belowTitle.classList.remove("small");
        belowTitle.classList.add("error2");
        belowTitle.classList.remove("error3");
        return;
    }
    if (tempAmount.value === "") {
        tempAmount.classList.add("error");
        belowTitle.classList.remove("small");
        belowTitle.classList.add("error3");
        return;
    }
    titleActual = tempTitle.value;
    amountActual = tempAmount.value;

    tempTitle.value = "";
    tempAmount.value = "";
    if (key != -1) {
        const button = document.getElementById("add");
        button.innerHTML = "Add";
        update(key, false, titleActual.toLowerCase(), Number(amountActual) + Math.floor((Number(amountActual) / 100) * 5));
        key = -1;
    }
    else {
        postValues(titleActual.toLowerCase(), Number(amountActual) + Math.floor((Number(amountActual) / 100) * 5));
    }

}

function findCategory(cat) {
    if (cat >= 210)
        return "High";
    else if (cat >= 140)
        return "Medium";
    return "low";
}

function postValues(titleAct, amountAct) {
    fetch("https://69c625ddf272266f3eabfdc2.mockapi.io/api/v1/expenses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            id: total,
            title: titleAct,
            amount: amountAct,
            category: findCategory(amountAct),
            createdAt: new Date(),
            updatedAt: new Date(),
            isDeleted: false
        })
    }).then(() => {
        total++;
        getValues();
    }).catch(() => {
        console.error("error occured while posting");
    })
}

function getValues() {
    fetch("https://69c625ddf272266f3eabfdc2.mockapi.io/api/v1/expenses").then(res => res.json()).then(items => {
        const div = document.getElementById("div");
        const tot = document.querySelector(".dynamic");
        let tempTotal = 0;
        div.innerHTML =
            `<table id="table">
        <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>createdAt</th>
            <th>updatedAt</th>
            <th>Actions</th>
        </tr>
        </table>`

        items.forEach(element => {

            if (element.isDeleted == false) {
                tempTotal += element.amount;
                let table = document.getElementById("table");

                let time = new Date(element.createdAt);
                let timeUpdate = new Date(element.updatedAt);
                table.innerHTML = table.innerHTML + `
            <tr>
            <td>${element.title}</td>
            <td>${element.amount}</td>
            <td>${element.category}</td>
            <td>${time.toLocaleDateString()} ${time.toLocaleTimeString()}</td>
            <td>${timeUpdate.toLocaleDateString()} ${timeUpdate.toLocaleTimeString()}</td>
            <td>
                <button onclick="updateItem(${element.id})">Update</button>
                <button onclick="deleteItem(${element.id})">Delete</button>
            </td>
            </tr>`
            }
        }
        );
        tot.innerHTML = tempTotal;

    }).catch(error => {
        console.error(error);
    })
}

function updateItem(id) {
    belowTitle.classList.remove("error2");
    belowTitle.classList.remove("error3")
    tempAmount.classList.remove("error")
    belowTitle.classList.add("small");
    tempTitle.classList.remove("error");
    key = id;
    const button = document.getElementById("add");
    button.innerHTML = "Update";
    fetch(`https://69c625ddf272266f3eabfdc2.mockapi.io/api/v1/expenses/${id}`).then(res => res.json()).then(data => {
        tempTitle.value = data.title;
        tempAmount.value = data.amount;
        actualTotal -= data.amount;
    }).catch(() => {
        console.error("Error in updating the item");
    })
}
function update(id, isDel, titleAct, amountAct) {
    fetch(`https://69c625ddf272266f3eabfdc2.mockapi.io/api/v1/expenses/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: titleAct,
            amount: amountAct,
            category: findCategory(amountAct),
            updatedAt: new Date(),
            isDeleted: isDel
        })
    }).then(() => getValues()).catch(() => {
        console.error("Error in updating in db")
    })

}

function deleteItem(id) {
    fetch(`https://69c625ddf272266f3eabfdc2.mockapi.io/api/v1/expenses/${id}`).then(res => res.json()).then(data => {
        update(id, true);
    }).then(() => {
        getValues()
    }).catch(() => {
        console.error("Error in Deleting ");
    })
}

function clearAll() {
    fetch("https://69c625ddf272266f3eabfdc2.mockapi.io/api/v1/expenses").then(res => res.json()).then(items => {
        console.log(items);

        items.forEach(ele => {
            update(ele.id, true, ele.title, ele.amount);
        })
    }).then(() => {
        getValues(true);
    })
}