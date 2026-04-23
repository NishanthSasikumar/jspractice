
const preview = document.getElementById("preview");

const params = new URLSearchParams(window.location.search);
let index = params.get("id");
let localData = JSON.parse(localStorage.getItem("homeEdit"));
let head = ""

if (index == "datum" || params.has("isit")) {
    localData = JSON.parse(localStorage.getItem("data"));
    head = localData[0].components.properties.formName;
    localData = localData;
}

const components = {
    text: "text",
    email: "email",
    password: "password",
    radio: "radio",
    checkbox: "checkbox",
    select: "select",
    file: "file",
    textarea: "textarea",
    submit: "submit"
};
const componentsEnum = Object.freeze(components);
let formElements = "";
if (index == "datum" || params.has("isit"))
    formElements = localData;
else
    formElements = localData.find(ele => ele.id == index).values;



renderElements();
function renderElements() {
    preview.innerHTML += `
        <h1 class="font-bold text-2xl text-gray-800">${(head === "") ? formElements[formElements.length - 1].components.properties.formName : head}</h1>
    `

    formElements.forEach(element => {
        const html = buildElementHTML(element.components, element.formId);
        preview.innerHTML += html;
    });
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


function buildElementHTML(element, formId) {
    const { id, type, properties: p } = element;
    const requiredMark = p.isRequired ? "*" : "";
    const requiredAttr = p.isRequired ? "required" : "";
    const readOnlyAttr = p.readOnly ? "readonly" : "";
    const hiddenStyle = p.hideOnly ? "display:none;" : "";

    const divStyle = `background-color:${p.backGroundColour || "transparent"};${hiddenStyle}`;
    const labelStyle = buildLabelStyle(p.labelStyles);
    const inputStyle = buildInputStyle(p.inputStyles);


    switch (type) {
        case componentsEnum.text:
        case componentsEnum.email:
        case componentsEnum.password:
        case componentsEnum.file:
            const importClas = type != componentsEnum.file ? "border-black border-2" : ""
            return `
            <div id="elementInput" class="border-2 rounded-2" style="${divStyle}">
                <h4 class="mb-1 text-xl font-bold text-gray-600 placeholder-gray-400 " style="${labelStyle}">${p.label}${requiredMark}</h4>
                <input class="${importClas} w-full border-gray-300 rounded-lg h-12" type="${type}" name="${p.label+"&"+formId}" class="items" placeholder="${p.placeholder}" maxlength="${p.maxValue}" minlength="${p.minValue}" style="${inputStyle}"
                    ${requiredAttr} ${readOnlyAttr}/>        
            </div>`;

        case componentsEnum.textarea:
            return `
            <div id="elementInput" style="${divStyle}">
                <h4 class="font-bold mb-1 text-xl text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                <textarea rows="5" class="border-2 border-black w-full border-gray-300 rounded-lg" name="${p.label+"&"+formId}" maxlength="${p.maxValue}" placeholder="${p.placeholder}" style="${inputStyle};width:100%"
                    ${requiredAttr} ${readOnlyAttr}></textarea>
            </div>`;

        case componentsEnum.select: {
            const options = p.options.map(o => `<option class="accent-blue-500">${o}</option>`).join("");
            return `
            <div  id="elementInput" style="${divStyle}"> <h4 class="font-bold mb-1 text-xl text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                <select class="border-2 border-black"  name="${p.label+"&"+formId}" style="${inputStyle}" ${requiredAttr}>${options}</select><br>

            </div>`;
        }

        case componentsEnum.checkbox:
        case componentsEnum.radio: {
            const inputs = p.options.map(o =>
                `<input type="${type}" style="${inputStyle}"  name="${p.label+"&"+formId}" value="${o}" class="border-gray-300"" ${requiredAttr}/>${o}<br>`
            ).join("");
            return `
            <div id="elementInput" style="${divStyle}">
                <h4 class="font-bold mb-1 text-xl text-gray-600 placeholder-gray-400" style="${labelStyle}">${p.label}${requiredMark}</h4>
                ${inputs}
            </div>`;
        }
        case componentsEnum.submit:
            const data = JSON.parse(localStorage.getItem("data"));
            const importClass = type != componentsEnum.file ? "border-black border-2" : ""
            return `
            <div id="elementInput"  class=" text-white">
                <input class="${importClass} ml-[38%] w-[80px] bg-[#8B6343] h-12 rounded"  name="${p.label+"&"+formId}" type="${type}" value="${p.label}" class="items" id="previewSubmit" data-display="${index}"
                ${requiredAttr} ${readOnlyAttr}/>
            </div>`;
        default: return "";
    }
}
//  style="${divStyle}"

let submitId;

if (index !== "datum") {
    const importSubmit = document.getElementById("preview");

    importSubmit.addEventListener("submit", (e) => {
        e.preventDefault();
        submitId = document.getElementById("previewSubmit").dataset.display;
        const formData = new FormData(importSubmit);
        let data = {};
        for (let [key, value] of formData.entries()) {
            if (!data[key]) {
                data[key] = value;
            } else if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        }
        storeSubmittedValues(data);
        location.reload();
    })

    function storeSubmittedValues(data) {
        const localValues = JSON.parse(localStorage.getItem("submittedValues")) || [];
        const isSubmitted = localValues.find(ele => ele.id == submitId);
        let temp = {
            id: submitId,
            submission: [{
                thisFormId: Date.now(),
                createdAt: Date.now(),
                updatedAt: Date.now(),
                isDeleted: false,
                submissionValues: []
            }]
        }
        temp.submission[0].submissionValues.push(data);         
        if (isSubmitted)
            isSubmitted.submission.push(temp.submission[0]);
        else
            localValues.push(temp);
        localStorage.setItem("submittedValues", JSON.stringify(localValues));
    }
}
else {
    const importSubmit = document.getElementById("preview");
    importSubmit.addEventListener("submit", (e) => {
        e.preventDefault();
    })
}