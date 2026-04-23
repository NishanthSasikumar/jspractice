const parentForDrag = document.getElementById("dragZone");
const drop = document.getElementById("dropZone");
let formElements = JSON.parse(localStorage.getItem("data")) || [];


renderElements();
if (formElements.length > 0)
    renderElements()
parentForDrag.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("type", e.target.getAttribute("data-type"));
});
drop.addEventListener("dragover", (e) => {
    e.preventDefault();
});
drop.addEventListener("drop", (e) => {
    const type = e.dataTransfer.getData("type");

    formElements.push({
        id: Date.now(),
        title: findTitle(type),
        type: type,
        options: [],

    })
    localStorage.setItem("data", JSON.stringify(formElements));
    renderElements();
});
function renderElements() {

    const div = document.getElementById("dropZoneInputs");
    const form = document.getElementById("formInputs");
    div.innerHTML = "";
    form.innerHTML = "";
    const tempFormElements = JSON.parse(localStorage.getItem("data")) || [];

    if (tempFormElements.length > 0)
        document.getElementById("submit").classList.remove("displaying");
    else
        document.getElementById("submit").classList.add("displaying");
    tempFormElements.forEach(element => {
        let ele = findElement(element.type, element.id, element.title);
        const type = element.type;
        if (type === 'select') {

            const options = element.options;
            if (options.length > 0) {
                options.forEach(value => {
                    ele += `<option>${value}</option>`
                })
            }
            ele += `</select><br>`
        }
        else if (type === 'checkbox' || type === "radio") {
            const options = element.options;
            if (options.length > 0) {
                options.forEach(value => {
                    ele += `<input type=${type} name="${element.title}"/> ${value}<br>`
                })
            }
        }
        div.innerHTML += ele + `<button class="btn" onclick="deleteElement(${element.id})" >Delete</button>
        <button class="btn" onclick="editElement(${element.id})" class="editBtn" >Edit</button>
        </div>`;
        form.innerHTML += ele;

    });
}
function findElement(type, id, title) {
    if (type === "email" || type === "text" || type === "number")
        return `
        <div id="elementInput">
            <h4>${title}</h4>
            <input type="${type}" placeholder="Enter ${title}" id="${id}" class="items " name="${id}" />
        `;
    else if (type === "textarea")
        return `
    <div id="elementInput">
    <h4>${title}</h4>
    <textarea rows="6" id="${id}"  name="${id}"></textarea> `
    else if (type === "select") {
        return `
        <div  id="elementInput" >
        <h4>${title}   <button onclick="addElements(${id})">+</button></h4>
        <select id="${id}"  name="${id}">
        `
    }
    else if (type === "radio") {
        return `
        <div>
        <h4 id="h4">${title}  <button onclick="addElements(${id})">+</button></h4>
        `
    }
    else if (type === "checkbox") {
        return `
        <div>
            <h4>${title}   <button onclick="addElements(${id})">+</button></h4>  `
    }
}
function deleteElement(id) {
    formElements = formElements.filter(element => element.id != id);
    if (formElements.length == 0) {
        document.getElementById("submit").classList.add("displaying")
    }
    localStorage.setItem("data", JSON.stringify(formElements));
    renderElements();
}

const userForm = document.getElementById("formData");
userForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(userForm);
    const formValues = Object.fromEntries(formData.entries());
    console.log("Form Data Captured:", formValues);
});

function findTitle(type) {
    switch (type) {
        case "text":
        case "number":
        case "email":
            return `${type[0].toUpperCase()}${type.slice(1)} Input`;
        case "radio":
            return `Radio`;
        case "select":
            return "Select";
        case "textarea":
            return "TextArea";
        default:
            return "chcekbox";
    }
}

// function editElement(id) {
//     document.getElementById("modalParent").style.display="block";
//     const value = prompt("Enter valid title");
//     if (value == "") {
//         alert("Enter a valid title");
//         return;
//     }
//     formElements.forEach(ele => {
//         if (ele.id == id) {
//             ele.title = value;
//         }
//     });
//     localStorage.setItem("data", JSON.stringify(formElements));
//     renderElements();

// }

function addElements(id) {

    const option = prompt();
    if (option === "") {
        alert("Enter a valid Input")
        return;
    }
    formElements.forEach(ele => {
        if (ele.id == id) {
            ele.options.push(option)

        }
    });
    localStorage.setItem("data", JSON.stringify(formElements));
    renderElements();
}

let forModelSubmit = 0;
function editElement(id) {
    document.getElementById("modelParent").style.display="block";

    forModelSubmit = id
    const modelBox = document.getElementById("modalBox");
    modelBox.innerHTML = "";
    formElements.forEach(element => {
        if (element.id == id) {
            const title = document.createElement("input");
            title.name="tit"
            title.className="modelItems"
            title.value = element.title;
            modelBox.appendChild(title);
            if (element.options.length > 0) {
                element.options.forEach(val => {
                    const tempInput = document.createElement("input");
                    tempInput.value = val;
                    tempInput.name = val;
                    tempInput.className="modelItems"
                    modelBox.appendChild(tempInput);

                });
            }
        }
    })
    const submit = document.createElement("button");
    submit.innerHTML = "Submit";
    submit.id = "submitModel";
    modelBox.appendChild(submit)
}

// const userForm = document.getElementById("formData");
// userForm.addEventListener("submit", (e) => {
//     e.preventDefault();
//     const formData = new FormData(userForm);
//     const formValues = Object.fromEntries(formData.entries()); 
//     console.log("Form Data Captured:", formValues);
// });

const modelSubmit = document.getElementById("modalBox");
modelSubmit.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = forModelSubmit;
    let key1 = 0;
    const ele = formElements.find(e => e.id === id);
    const formData = new FormData(modelSubmit);
    console.log(formData);
    
    ele.options = [];
    console.log(ele);
    for (let [key, value] of formData.entries()) {
        value=value.replace("<","&lt;").replace(">","&gt;");
        if(value.trim=="")
            alert("Enter a valid name")
        console.log(value);
        if (key1 == 0) {
            ele.title = value;
            key1=1;
        }
        else
            ele.options.push(value);
    }
    localStorage.setItem("data", JSON.stringify(formElements));
    document.getElementById("modelParent").style.display="none";
    renderElements();
});

