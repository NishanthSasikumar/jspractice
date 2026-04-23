document.body.style.fontFamily = "Arial, Helvetica, sans-serif";
document.body.style.margin="0";
document.body.style.padding="0";

const header=document.createElement("header");
document.body.appendChild(header);
header.style.display="grid";
header.style.gridTemplateColumns="200px 1fr 100px";
header.style.alignItems="center";
header.style.padding="15px 40px";
header.style.borderBottom="1px solid grey";
const h1=document.createElement("h2");
h1.innerText="Pexels"

const input=document.createElement("input");
input.setAttribute("class","search-box");
input.setAttribute("type","text");
input.setAttribute("placeholder","Search photos");
input.style.width="90%";
input.style.padding="10px";
input.style.borderRadius="20px";
input.style.border="1px solid rgb(212, 177, 177)";

const button=document.createElement("button");
button.innerText="Join";
button.setAttribute("class","join");
button.style.background="black";
button.style.padding="10px";
button.style.color="white";
button.style.borderRadius="6px";

header.appendChild(h1);
header.appendChild(input);
header.appendChild(button);

const middle=document.createElement("div");
document.body.appendChild(middle);
middle.style.marginLeft="40px";
middle.style.marginTop="30px";
const h2=document.createElement("h2");
middle.appendChild(h2);
h2.innerText="Free Wildlife Photos";
const btn2=document.createElement("button");
middle.appendChild(btn2);
btn2.setAttribute("class","btn");
btn2.innerText="Photos";
const btn3=document.createElement("button");
middle.appendChild(btn3);
btn3.setAttribute("class","btn");
btn3.innerText="Videos";
Array.from(document.getElementsByClassName("btn")).forEach((el)=>{
    el.style.padding="15px";
    el.style.width="10%";
    el.style.fontSize="medium";
    el.style.marginTop="10px";
    el.style.marginRight="10px";
    el.style.borderRadius="20px";
});


const gallerysec=document.createElement("div");
document.body.appendChild(gallerysec);
gallerysec.style.display="grid";
gallerysec.style.gridTemplateColumns="repeat(4,1fr)";
gallerysec.style.gap="15px";
gallerysec.style.padding="30px";
const imgPart=["../src/giraffe.jpg","../src/deer.jpg","../src/elephant.jpg","../src/jellyfish.jpg","../src/zebra.jpg","../src/tiger.jpg","../src/bear.jpg","../src/fox.jpg","../src/fox2.jpg"];
for(let i=1;i<=9;i++)
{
    const div1=document.createElement("div");
    div1.setAttribute("class","photo");
    const image=document.createElement("img");
    if(i==1 || i==4 || i==6)
    {
        div1.classList.add("class","tall");
        div1.style.gridRow="span 2";
    }
    image.setAttribute("src",imgPart[i-1]);
    image.style.width="100%";
    image.style.borderRadius="10px";
    image.style.height="100%";
    div1.appendChild(image);
    gallerysec.appendChild(div1);
}



//form validation
const submit= document.querySelector('button[type="submit"]');
const firstName=document.getElementById("first");
const userName=document.getElementById("userName");
const terms=document.querySelector('input[name="terms"]');
const privacy=document.querySelector('input[name="privacy"]');
firstName.addEventListener("input",(e)=>{
    if(userName.value.length>3 && firstName.value.length>3 && terms.checked && privacy.checked)
        submit.disabled=false;
    else
        submit.disabled=true;
});

userName.addEventListener("input",(e)=>{
    if(userName.value.length>3 && firstName.value.length>3 && terms.checked && privacy.checked)
        submit.disabled=false;
    else
        submit.disabled=true;
})

terms.addEventListener("change",(e)=>{
    if(userName.value.length>3 && firstName.value.length>3 && terms.checked && privacy.checked)
         submit.disabled=false;
    else
        submit.disabled=true;
})

privacy.addEventListener("change",(e)=>{
    if(userName.value.length>3 && firstName.value.length>3 && terms.checked && privacy.checked)
         submit.disabled=false;
    else
        submit.disabled=true;
})


submit.addEventListener("click",()=>{
    const email=document.getElementById("email")
    if(!email.value.endsWith("@gmail.com"))
        window.alert("Email must be in the proper format");
    const phone=document.getElementById('phone');
    if(phone.value.length!=10)
        window.alert("Invalid phone number");
    const age=document.getElementById("ageUser");
    if(Number(age.value)<18 || Number(age.value)>60)
        window.alert("Candidate must between 18 and 60");
    const psd=document.getElementById("psd").value;
    let upper=false,lower=false,number=false,spe=false;
    for(let i=0;i<psd.length;i++)
    {
        if(psd[i]>='A' && psd[i]<='Z' && upper!=1)
            upper=true;
        else if(psd[i] >='a' && psd[i]<='z' && lower!=1)
            lower=true;
        else if(!isNaN(psd[i]) && number!=1)
            number=true;
        else
            spe=true;
    }
    if(!upper || !lower || !number || !spe)
        alert("Set a strong password");
     const selected = document.querySelector('input[name="gender"]:checked');
    if(!selected)
        alert("jhjh")
    
  
});


document.getElementById("form").addEventListener("submit",(e)=>{
    e.preventDefault();
})
