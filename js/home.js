const url='https://node-crud-api-0n4d.onrender.com';
let usersBlock=document.getElementById('users');

// to read all data

async function readUsers(){
    await fetch(`${url}/api/user`,{
        method:'GET',
        headers:{
            'Content-Type':'application/json'
    }
    }).then(res=>res.json())
    .then(res => {
    console.log('output =', res)
    printUsers(res.users)
    })
    .catch(err => {
    console.log(err?.message)
    })

}

readUsers();

//delete user
async function deleteuser(id) {
    if(window.confirm("Are you sure to delete user?")){
    await fetch(`${url}/api/user/delete/${id}`,{
        method:"DELETE",
        headers:{
            "content-Type":"application/json"
        }
    }).then(out=> out.json())
    .then(res=>{
        alert(res?.msg);
        window.location.reload();
    }).catch(err=> console.error(err?.response?.msg))
}

}

// to print the user data
function printUsers(data){
    data.forEach(item => {
        usersBlock.innerHTML +=`<div class="card">
        <div class="card-header">
            <h5> ${item.name} </h5>
        </div>
        <div class="card-body">
                <p>
                    <strong> Email: </strong>
                    <span>${item?.email} <br></span>
                </P>
                <p>
                <strong> Phone: </strong>
                    <span> ${item?.mobile} <br></span>
                </p>     
            </div>
        <div class="card-footer">
                <a href="update.html?userId=${item?._id}" class+"btn info">Edit</a>
                <button onclick="deleteuser('${item._id}')" class="btn danger">Delete</button>
        </div>
    </div>`  
    })
}
