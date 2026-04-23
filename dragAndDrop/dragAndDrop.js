const dragItemsParent = document.getElementById("dragZone");
const dropZone = document.getElementById("dropZone");
const url = new URLSearchParams(window.location.search);
let index = url.get("id") || -1;
let formElements = JSON.parse(localStorage.getItem("data")) || [];


if (index != -1) {
    
    formElements = JSON.parse(localStorage.getItem("homeEdit")) || [];
    if(formElements.length>=1)
    {
        formElements = formElements.find(ele => ele.id == index);
        formElements=formElements.values;
        localStorage.setItem("data",JSON.stringify(formElements));
    }
}
let applyStyle = JSON.parse(localStorage.getItem("style")) || {};

const components = {
    text: "text",
    email: "email",
    password: "password",
    radio: "radio",
    checkbox: "checkbox",
    select: "select",
    file: "file",
    textarea: "textarea",
    submit : "submit"
};
const componentsEnum = Object.freeze(components);
stylingInPreview();
renderElements();

dragItemsParent.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("data-type", e.target.getAttribute("data-type"));
});

dropZone.addEventListener("dragover", (e) => e.preventDefault());

dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    const typeOne = e.dataTransfer.getData("data-type");
    formElements.push({
        formId: Date.now(),
        components: {
            id: Date.now(),
            type: typeOne,
            properties: {
                formName: "Forms",
                label: findTitle(typeOne),
                placeholder: `Enter your ${findTitle(typeOne)}`,
                options: [componentsEnum.text + "1", componentsEnum.text + "2"],
                labelStyles: {
                    color: "#6B5240",              
                    backgroundColor: "#FAF7F2",
                    padding: "4px 0px",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px"
                },
                inputStyles: {
                    color: "#2D2318",              
                    backgroundColor: "#FAF7F2",    
                    padding: "10px 12px",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "14px",
                    borderColor: "#C4AD96"         
                },
                backGroundColour: "#FAF7F2",       
                minValue: 0,
                maxValue: 100,
                readOnly: false,
                hideOnly: false,
                isRequired: false,
                createdAt: new Date(),
                modifiedAt: new Date(),

            }
        },

    });
    localStorage.setItem("data", JSON.stringify(formElements));
    if(index!==-1)
    {
        let tempval = JSON.parse(localStorage.getItem("homeEdit")) || [];
        tempval.find(ele => ele.id == index).values=formElements;
        // temphomeedit = JSON.parse(localStorage.getItem("homeEdit"));  
        // temphomeedit.find(ele => ele.id == index).values=formElements;
        // localStorage.setItem("homeEdit",JSON.stringify(temphomeedit))
        localStorage.setItem("homeEdit", JSON.stringify(tempval));
    }
    renderElements();
});



function findTitle(type) {
    switch (type) {
        case componentsEnum.text:
            return "Text Input";
        case componentsEnum.email:
            return "Email Input";
        case componentsEnum.password:
            return "Password Input";
        case componentsEnum.file:
            return "File Input";
        case componentsEnum.textarea:
            return "TextArea";
        case componentsEnum.radio:
            return "Radio";
        case componentsEnum.checkbox:
            return "CheckBox";
        case componentsEnum.select:
            return "Select";
        case componentsEnum.submit:
            return "submit";
        default: return "Input";
    }
}

function renderElements() {
    
    const submitBtn = document.getElementById("submit");
    const dropZoneInputs = document.getElementById("dropZoneInputs");

    dropZoneInputs.innerHTML = "";

    formElements.forEach(element => {
        const html = buildElementHTML(element.components);
        dropZoneInputs.innerHTML += html;

    });
    stylingInPreview();
}

function buildLabelStyle(labelStyles) {
    return [`color:${labelStyles.color || "inherit"}`, `background-color:${labelStyles.backgroundColor || "transparent"}`, `padding:${labelStyles.padding || "0px"}`,
    `font-family:${labelStyles.fontFamily || "inherit"}`, `font-size:${labelStyles.fontSize || "14px"}`
    ].join(";");
}

function buildInputStyle(inputStyles) {
    return [`color:${inputStyles.color || "inherit"}`, `background-color:${inputStyles.backgroundColor || "transparent"}`, `padding:${inputStyles.padding || "0px"}`,
    `font-family:${inputStyles.fontFamily || "inherit"}`, `font-size:${inputStyles.fontSize || "14px"}`, `border-color:${inputStyles.borderColor || "#000000"}`
    ].join(";");
}

function buildElementHTML(element) {
    const { id, type, properties: p } = element;

    const requiredMark = p.isRequired ? "*" : "";
    const requiredAttr = p.isRequired ? "required" : "";
    const readOnlyAttr = p.readOnly ? "readonly" : "";
    const hiddenStyle = p.hideOnly ? "display:none;" : "";

    const divStyle = `background-color:${p.backGroundColour || "transparent"};${hiddenStyle}`;
    const labelStyle = buildLabelStyle(p.labelStyles);
    const inputStyle = buildInputStyle(p.inputStyles);

    const editBtn = `<button class="btn" onclick="editElements(${id})"><i class="fa-solid fa-pen"></i></button>`;
    const deleteBtn = `<button class="btn deleteOne mt-1" onclick="deleteElement(${id})"><i class="fa-solid fa-trash"></i></button>`;
    const addBtn = `<button class="btn addOne mt-1" onclick="addElements(${id})"><i class="fa fa-plus" aria-hidden="true"></i></button>`;

    switch (type) {
        case componentsEnum.text:
        case componentsEnum.email:
        case componentsEnum.password:
        case componentsEnum.file:
            const importClas = type != componentsEnum.file ? "border-black border-2" : ""            
            return `
            <div id="elementInput" style="${divStyle}">
                <h4 class="mb-1 text-xl font-bold text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                <input class="${importClas} w-full h-12 rounded" type="${type}" class="items" placeholder="${p.placeholder}" maxlength="${p.maxValue}" minlength="${p.minValue}" style="${inputStyle}"
                    ${requiredAttr} ${readOnlyAttr}/>
                ${deleteBtn} ${editBtn}
            </div>`;

        case componentsEnum.textarea:
            return `
            <div id="elementInput" style="${divStyle}">
                <h4 class="font-bold mb-1 text-xl text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                <textarea rows="5"  class="border-2 border-black w-full border-gray-300 rounded-lg" maxlength="${p.maxValue}" placeholder="${p.placeholder}" style="${inputStyle};width:100%"
                    ${requiredAttr} ${readOnlyAttr}></textarea>
                ${deleteBtn} ${editBtn}
            </div>`;

        case componentsEnum.select: {
            const options = p.options.map(o => `<option>${o}</option>`).join("");
            return `
            <div id="elementInput" style="${divStyle}"> <h4 class="font-bold mb-1 text-xl text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                <select class="border-2 border-black" style="${inputStyle}" ${requiredAttr}>${options}</select><br>
                ${deleteBtn} ${editBtn} ${addBtn}
            </div>`;
        }

        case componentsEnum.checkbox:
        case componentsEnum.radio: {
            const inputs = p.options.map(o =>
                `<input type="${type}" style="${inputStyle}" ${requiredAttr}/>${o}<br>`
            ).join("");
            return `
            <div id="elementInput" style="${divStyle}">
                <h4 class="font-bold mb-1 text-xl text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                ${inputs}
                ${deleteBtn} ${editBtn} ${addBtn}
            </div>`;

        }
        case componentsEnum.submit:
            const importClass = type != componentsEnum.file ? "border-black border-2" : ""
            return `
            <div id="elementInput" style="${divStyle}">
                <h4 class="mb-1 text-xl font-bold text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                <input class="${importClass} w-full h-12 rounded" type="${type}" value="${p.label}" class="items" style="${inputStyle}"
                ${requiredAttr} ${readOnlyAttr}/>
                ${deleteBtn} ${editBtn}
            </div>`; 
        default: return "";
    }
}
function deleteElement(id) {
    
    formElements = formElements.filter(ele => ele.components.id !== id)
    if(index!==-1)
    {
        temphomeedit = JSON.parse(localStorage.getItem("homeEdit"));  
        temphomeedit.find(ele => ele.id == index).values=formElements;
        localStorage.setItem("homeEdit",JSON.stringify(temphomeedit))
    }
    localStorage.setItem("data", JSON.stringify(formElements));
    renderElements();
}

let editedId = "";

function fontOptions(selected) {
    return ["Arial", "Verdana", "Georgia", "Courier New", "Roboto", "Times New Roman"].map(f =>
        `<option ${selected === f ? "selected" : ""}>${f}</option>`
    ).join("");
}

function editElements(id) {
    document.getElementById("model").classList.remove("displaying");
    const modelForm = document.getElementById("modelForm");
    modelForm.innerHTML = "";

    const el = findElement(id);
    const p = el.properties;
    const type = el.type;
    if(type===componentsEnum.submit)
    {
        document.getElementById("good").classList.add("top");
        modelForm.innerHTML = `
        <div class="flexReq">
            <label><input  type="checkbox" name="isRequired" ${p.isRequired ? "checked" : ""}/> Required</label>
            <label style="margin-left:10px"><input type="checkbox" name="readOnly" ${p.readOnly ? "checked" : ""}/> ReadOnly</label>
            <label style="margin-left:10px"><input type="checkbox" name="hideOnly" ${p.hideOnly ? "checked" : ""}/> Hidden</label>
        </div>
        <div class="impor">
            <label>Label</label>
            <input type="text" class="border-2 border-black" name="label"  id="modelFirst" value="${p.label}"/>
        </div>
        <input type="submit" class="bg-blue-200 p-1 rounded ml-[35%]" id="modalSubmit"/>`
        editedId = id;
        return;
    }
    modelForm.innerHTML = `
        <div class="flexReq">
            <label><input  type="checkbox" name="isRequired" ${p.isRequired ? "checked" : ""}/> Required</label>
            <label style="margin-left:10px"><input type="checkbox" name="readOnly" ${p.readOnly ? "checked" : ""}/> ReadOnly</label>
            <label style="margin-left:10px"><input type="checkbox" name="hideOnly" ${p.hideOnly ? "checked" : ""}/> Hidden</label>
        </div>
        <div class="impor">
            <label>Label</label>
            <input type="text" class="border-2 border-black" name="label"  id="modelFirst" value="${p.label}"/>
        </div>
        <div class="impor">
            <label>Placeholder </label>
            <input type="text"  class="border-2 border-black" name="placeholder"  id="modelSecond" value="${p.placeholder}"/>
        </div>
        <div class="impor">
            <label>Element BG &nbsp;</label>
            <input type="color"  class="border-2 border-black" name="bgColour" id="modelThird" value="${p.backGroundColour || "#ffffff"}"/>
        </div>
        <div class="impor">
            <label>Label Color &nbsp;</label>
            <input type="color"  class="border-2 border-black" name="labelColor" id="modelFourth" value="${p.labelStyles.color || "#000000"}"/>
        </div>
        <div class="impor">
            <label>Label BG &nbsp;</label>
            <input type="color"  class="border-2 border-black" name="labelBg" id="modelfivth" value="${p.labelStyles.backgroundColor || "#ffffff"}"/>
        </div>
        <div class="impor">
            <label>Label Padding &nbsp;</label>
            <input type="text"  class="border-2 border-black" name="labelPadding" placeholder="e.g. 4px" value="${p.labelStyles.padding || ""}"/>    
        </div>
        <div class="impor">
            <label>Label Font &nbsp;</label>
            <select name="labelFontFamily">${fontOptions(p.labelStyles.fontFamily)}</select>
        </div>
        <div class="impor">
            <label>Label Size &nbsp;</label>
            <input  class="border-2 border-black" type="number" name="labelFontSize" min="8" max="72" value="${parseInt(p.labelStyles.fontSize) || 14}"/>
        </div>
        <div class="impor">
            <label>Input Color &nbsp;</label>
            <input   type="color" name="inputColor" value="${p.inputStyles.color || "#000000"}"/>
        </div>
        <div class="impor">
            <label>Input BG &nbsp;</label>
            <input  class="border-2 border-black" type="color" name="inputBg" value="${p.inputStyles.backgroundColor || "#ffffff"}"/>  
        </div>
        <div class="impor">
            <label>Border Color &nbsp;</label>
            <input  class="border-2 border-black" type="color" name="borderColor" value="${p.inputStyles.borderColor || "#000000"}"/>
        </div>
        <div class="impor">
            <label>Input Padding &nbsp;</label>
            <input  class="border-2 border-black" type="text" name="inputPadding" placeholder="e.g. 4px" value="${p.inputStyles.padding || ""}"/>
        </div>
        <div class="impor">
            <label>Input Font &nbsp;</label>
            <select name="inputFontFamily">${fontOptions(p.inputStyles.fontFamily)}</select>
        </div>
        <div class="impor">
            <label>Input Size &nbsp;</label>
            <input  class="border-2 border-black" type="number" name="inputFontSize" min="8" max="72" value="${parseInt(p.inputStyles.fontSize) || 14}"/>
        </div>
        `;

    if ([componentsEnum.text, componentsEnum.email, componentsEnum.password, componentsEnum.textarea].includes(type)) {
        const typeSelector = type !== componentsEnum.textarea ? `
            <div class="impor">
                <label>Type</label>
                    <select name="modelType">
                        <option ${type === componentsEnum.text ? "selected" : ""}>text</option>
                        <option ${type === componentsEnum.email ? "selected" : ""}>email</option>
                        <option ${type === componentsEnum.password ? "selected" : ""}>password</option>
                    </select>
            </div>` : "";

        modelForm.innerHTML += `
            ${typeSelector}
            <div class="impor"><label>Max Length</label><input type="number" name="maxValue" min="0" value="${p.maxValue}"/></div>
            <div class="impor"><label>Min Length</label><input type="number" name="minValue" min="0" value="${p.minValue}"/></div>`;
    }
    else if ([componentsEnum.select, componentsEnum.checkbox, componentsEnum.radio].includes(type)) {
        const optionInputs = p.options.map(o =>
            `<input name="${id}Name" value="${o}"/><br>`
        ).join("");

        modelForm.innerHTML += `
            <div class="flexRow flex2">
                <label id="modelDiv">Options<br>${optionInputs}</label>
            </div>`;
    }

    modelForm.innerHTML += `<input type="submit" class="bg-blue-200 p-1 rounded ml-[35%]" id="modalSubmit"/>`;
    editedId = id;
}

function findElement(id) {
    console.log(formElements);
    console.log(id);
    console.log(formElements.find(ele => ele.formId == id).components);
    
    return (formElements.find(ele => ele.formId == id).components);
}

document.getElementById("modelForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {};
    for (let [key, value] of formData.entries()) {
        if (!data[key]) data[key] = value;
        else if (Array.isArray(data[key])) data[key].push(value);
        else data[key] = [data[key], value];
    }
    const el = findElement(editedId);

    const p = el.properties;

    p.isRequired = data["isRequired"];
    p.readOnly = data["readOnly"];
    p.hideOnly = data["hideOnly"];

    if (data["label"])
        p.label = data["label"].replace("<", "&lt;").replace(">", "&gt;");
    if (data["placeholder"])
        p.placeholder = data["placeholder"].replace("<", "&lt;").replace(">", "&gt;");
    if (data["bgColour"])
        p.backGroundColour = data["bgColour"];

    if (data["labelColor"])
        p.labelStyles.color = data["labelColor"];
    if (data["labelBg"])
        p.labelStyles.backgroundColor = data["labelBg"];
    if (data["labelPadding"])
        p.labelStyles.padding = data["labelPadding"];
    if (data["labelFontFamily"])
        p.labelStyles.fontFamily = data["labelFontFamily"];
    if (data["labelFontSize"])
        p.labelStyles.fontSize = data["labelFontSize"] + "px";

    if (data["inputColor"])
        p.inputStyles.color = data["inputColor"];
    if (data["inputBg"])
        p.inputStyles.backgroundColor = data["inputBg"];
    if (data["inputPadding"])
        p.inputStyles.padding = data["inputPadding"];
    if (data["inputFontFamily"])
        p.inputStyles.fontFamily = data["inputFontFamily"];
    if (data["inputFontSize"])
        p.inputStyles.fontSize = data["inputFontSize"] + "px";
    if (data["borderColor"])
        p.inputStyles.borderColor = data["borderColor"];

    if (data["minValue"])
        p.minValue = data["minValue"];
    if (data["maxValue"])
        p.maxValue = data["maxValue"];
    if (data["modelType"])
        el.type = data["modelType"].toLowerCase();

    if (data[`${editedId}Name`]) {
        const raw = Array.isArray(data[`${editedId}Name`]) ? data[`${editedId}Name`] : [data[`${editedId}Name`]];
        p.options = raw
            .filter(o => o !== "")
            .map(o => o.replace("<", "&lt;").replace(">", "&gt;"));
    }

    localStorage.setItem("data", JSON.stringify(formElements));
    document.getElementById("model").classList.add("displaying");
    renderElements();
});

function addElements(id) {
    const raw = prompt("Enter option value:");
    if (!raw || raw.trim() === "") {
        alert("Enter a valid input");
        return;
    }
    const option = raw.replace("<", "&lt;").replace(">", "&gt;");
    const el = findElement(id);
    if (el.properties.options.includes(option)) {
        alert("Duplicates are not allowed");
        return;
    }
    el.properties.options.push(option);
    localStorage.setItem("data", JSON.stringify(formElements));
    renderElements();
}

const modelStyle = document.getElementById("modelStyle");

function styleAppear() {
    applyStyle = {
        fontfamilyStyle: "sans-serif",
        backgroundColorStyle: "#ffffff",
        colorStyle: "#000000",
        inputColorStyle: "#ffffff",
        submitColor: "#ffffff"
    };
    localStorage.setItem("style", JSON.stringify(applyStyle));
    modelStyle.classList.remove("displaying");
}

// document.getElementById("styleForm").addEventListener("submit", (e) => {
//     e.preventDefault();
//     const data = Object.fromEntries(new FormData(e.target).entries());
//     applyStyle = {
//         fontfamilyStyle: data["font"],
//         backgroundColorStyle: data["colourPicker"],
//         colorStyle: data["fontcolour"],
//         inputColorStyle: data["inputColour"],
//         submitColor: data["submitColor"]
//     };
//     modelStyle.classList.add("displaying");
//     localStorage.setItem("style", JSON.stringify(applyStyle));
//     stylingInPreview();
// });

function stylingInPreview() {
    // const formEl = document.getElementById("form");
    // formEl.style.fontFamily = `${applyStyle.fontfamilyStyle || "sans-serif"}, sans-serif`;
    // formEl.style.backgroundColor = applyStyle.backgroundColorStyle || "#ffffff";
    // formEl.style.color = applyStyle.colorStyle || "#000000";

    // document.querySelectorAll("#formInputs #elementInput").forEach(ele => {
    //     ele.style.backgroundColor = applyStyle.inputColorStyle || "#ffffff";
    // });

    // const styleSubmit = document.getElementById("submit");
    // if (styleSubmit) styleSubmit.style.backgroundColor = applyStyle.submitColor || "#ffffff";
}

// document.getElementById("formData").addEventListener("submit", (e) => {
//     e.preventDefault();
//     const formValues = Object.fromEntries(new FormData(e.target).entries());
// });

function reset() {
    applyStyle = {
        fontfamilyStyle: "sans-serif",
        backgroundColorStyle: "#ffffff",
        colorStyle: "#000000",
        inputColorStyle: "#ffffff",
        submitColor: "#ffffff"
    };
    localStorage.setItem("style", JSON.stringify(applyStyle));
    stylingInPreview();
}

function updateHome() {
    
    if(JSON.parse(localStorage.getItem("data")).length<1)
    {
        document.getElementById("savebtn").disabled=true;
        alert("Drag and drop to create a new form");
        document.getElementById("savebtn").disabled=false;
        return;
    }
    
    const importName = document.getElementById("formName");    
    
    importName.classList.remove("displaying");
    document.getElementById("formInput").value = formElements[formElements.length - 1].components.properties.formName;
}

function formSubmitfunc() {
    const dataSet = JSON.parse(localStorage.getItem("homeData")) || [];

    if (document.getElementById("formInput").value == "") {
        alert("Give proper Name");
        document.getElementById("formName").classList.add("displaying");
        return;
    }

    formElements[formElements.length - 1].components.properties.formName = document.getElementById("formInput").value.replace("<","&lt;").replace(">","&gt;");

    const dataValues = {
        id: Date.now(),
        values: formElements
    }

    if (index != -1) {
        formElements[0].components.properties.modifiedAt = new Date();
        let TempformElements = JSON.parse(localStorage.getItem("homeEdit"));
        TempformElements.forEach(ele => {
            if (ele.id == index)
                ele.values = formElements;
        });
        localStorage.setItem("homeEdit", JSON.stringify(TempformElements));
        let tempdataset = JSON.parse(localStorage.getItem("homeData"));
        tempdataset.forEach(ele => {
            if (ele.id == index)
                ele.formName = formElements[formElements.length - 1].components.properties.formName;
        });
        localStorage.setItem("homeData", JSON.stringify(tempdataset));

    }
    else {
        dataSet.push({
            id: dataValues.id,
            formName: formElements[formElements.length - 1].components.properties.formName,
            isDeleted: false
        });
        let tempHomeEdit = JSON.parse(localStorage.getItem("homeEdit")) || [];

        if(index!==-1)
            tempHomeEdit=tempHomeEdit.values;
        tempHomeEdit.push(dataValues);
        localStorage.setItem("homeEdit", JSON.stringify(tempHomeEdit));
        localStorage.setItem("homeData", JSON.stringify(dataSet));
    }
    localStorage.removeItem("data");
    formElements = [];
    renderElements();
    window.history.back();
}

const pre = document.getElementById("datum");
pre.addEventListener("click", (e) => {
    if(JSON.parse(localStorage.getItem("data")).length<1)
    {
        document.getElementById("datum").disabled=true;
        alert("Drag and drop to create a new form");
        document.getElementById("datum").disabled=false;
        return;
    }

    let url = `../preview/preview.html?id=${pre.getAttribute("id")}`;
    if (index != -1) {
        const tempValues = JSON.parse(localStorage.getItem("homeData"));
        const valuesImport = tempValues.find(ele => ele.id == index);
        url = `../preview/preview.html?id=${valuesImport.id}&isit=yes`;
    }
    window.location.href = url;
})