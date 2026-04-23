const parent=document.getElementById("drag");
const drop=document.getElementById("dropId");
parent.addEventListener("dragstart",(e)=>{
    console.log(e.target.id);
    e.dataTransfer.setData("text/plain",e.target.id);
})
drop.addEventListener("dragover",(e)=>{
    e.preventDefault();
});
drop.addEventListener("drop",(e)=>{
    e.preventDefault();
    const id=e.dataTransfer.getData("text/plain");
    const val=document.getElementById(id);
    if(id=="drag1")
    {
        const input=document.createElement("input");
        input.classList.add("input")
        drop.appendChild(input);
    }
    else if(id=="drag2")
    {
        const select=document.createElement("select");
        const opt1=document.createElement("option");
        opt1.innerText="ABCD";
        const opt2=document.createElement("option");
        opt2.innerText="EFGH";
        const opt3=document.createElement("option");
        opt3.innerText="IJKL";
        select.appendChild(opt1);
        select.appendChild(opt2);
        select.appendChild(opt3);
        drop.appendChild(select);
    }
    else 
    {
        let div=document.createElement("div");
        div.innerHTML=`
        <input type="radio" name="gender">Male
        <input type="radio" name="gender">Female
        `
        drop.appendChild(div);
        val.style.display="flex";
        val.style.flexDirection="column";
        val.innerHTML=radio;
    }
    // drop.appendChild(val);
})