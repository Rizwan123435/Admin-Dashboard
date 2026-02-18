
/* COUNTER ANIMATION */

let userCount = 0;

let interval = setInterval(()=>{

userCount += 25;
document.getElementById("users").innerText = userCount;

if(userCount>=1240) clearInterval(interval);

},20);


/* CHART */

const ctx = document.getElementById('myChart');

new Chart(ctx, {
type:'line',
data:{
labels:['Jan','Feb','Mar','Apr','May','Jun'],
datasets:[{
label:'Sales',
data:[12,19,3,5,2,10],
borderColor:'blue',
fill:false
}]
}
});


/* TABLE DATA */

let users = [
{name:'Shareef',email:'shareef@gmail.com',status:'Active'},
{name:'Ali',email:'ali@gmail.com',status:'Pending'},
{name:'Sara',email:'sara@gmail.com',status:'Active'},
{name:'John',email:'john@gmail.com',status:'Inactive'}
];

let table = document.getElementById("userTable");

users.forEach(u=>{

table.innerHTML += `
<tr>
<td>${u.name}</td>
<td>${u.email}</td>
<td>${u.status}</td>
</tr>
`;

});
