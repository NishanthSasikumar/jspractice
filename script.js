    // 4. Expense Manager

// Input:

// [
//   { title: "Food", amount: "200" },
//   { title: "Travel", amount: "50" }
// ]
// Expected Output:

// {
//   items: [
//     { title: "food", amount: 210, category: "high" },
//     { title: "travel", amount: 52.5, category: "low" }
//   ],
//   total: 262.5
// }
// Tasks:

// Lowercase titles
// Convert amount
// Add 5% tax
// Categorize
// Calculate total




const Exp=[{ title: "Food", amount: "2000" },{ title: "Travel", amount: "50" }];

const items=[];
let total=0;
function findCategory(cat)
{
    if(cat>=210)
        return "High";
    else if(cat>=140)
        return "Medium";
    return "low";
}
for(let obj of Exp)
{
    if(obj.title==="" || Object.is(Number(obj.amount),NaN))
        continue;
    let amt=Number(obj.amount);
    const temp={
        title:obj.title.toLowerCase(),
        amount:amt+(amt/100)*5,
    }
    temp.category=findCategory(temp.amount);
    total+=temp.amount;
    items.push(temp);
}
console.log(items);
console.log(`Total : ${total}`);
