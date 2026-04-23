fetch("https://dummyjson.com/posts").then(res=>res.json()).then(data=>{
    let items=data.posts;
    console.log(items);
    let table=document.getElementById("table");
    items.forEach(element => {
        const tr=document.createElement("tr");
        const id=document.createElement("td");
        const title=document.createElement("td");
        const body=document.createElement("td");
        const tags=document.createElement("td");
        const reactions=document.createElement("td");
        const views=document.createElement("td");
        const userId=document.createElement("td");
        id.innerText=element.id;
        title.innerText=element.title;
        body.innerHTML=element.body;
        tags.innerText=element.tags;
        views.innerText=element.views;
        userId.innerText=element.userId;
        reactions.innerHTML=`likes : ${element.reactions.likes} dislikes : ${element.reactions.dislikes}`;
        tr.appendChild(id);
        tr.appendChild(title);
        tr.appendChild(body);
        tr.appendChild(tags);
        tr.appendChild(reactions);
        tr.appendChild(views);
        tr.appendChild(userId);
        table.appendChild(tr);
    });
}).catch(error =>{
    console.error(error);
})
