console.log("ADMIN JS LOADED");


let currentItems = [];


// ==========================
// LOGIN
// ==========================

function login(){


    let data = {

        username:
        document.getElementById("username").value,

        password:
        document.getElementById("password").value

    };



    fetch("/api/admin/login",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(data)

    })


    .then(res=>res.json())


    .then(result=>{


        console.log(result);



        if(result.success){


            document.getElementById("loginPage")
            .style.display="none";


            document.getElementById("dashboard")
            .style.display="block";


            loadItems();


        }

        else{


            document.getElementById("loginMessage")
            .innerHTML="Wrong username or password";


        }



    })

    .catch(err=>{

        console.log(err);

    });


}







// ==========================
// ADD ITEM
// ==========================


document
.getElementById("addForm")
.addEventListener(
"submit",
function(e){


e.preventDefault();



let formData = new FormData();



formData.append(
"category_id",
document.getElementById("category").value
);



formData.append(
"name",
document.getElementById("name").value
);



formData.append(
"description",
document.getElementById("description").value
);



formData.append(
"price",
document.getElementById("price").value
);




let image =
document.getElementById("image").files[0];



if(image){

formData.append(
"image",
image
);

}





fetch("/api/admin/add",{

method:"POST",

body:formData

})


.then(res=>res.json())


.then(result=>{


console.log(result);


alert("Food added");


document
.getElementById("addForm")
.reset();


loadItems();


});


});








// ==========================
// LOAD ITEMS
// ==========================


function loadItems(){


fetch("/api/admin/items")


.then(res=>res.json())


.then(data=>{


currentItems=data;



let box =
document.getElementById("items");



box.innerHTML="";




data.forEach(item=>{



box.innerHTML += `


<div class="item">


<div>


<h3>
${item.name}
</h3>


<p>
${item.category}
</p>


<p>
${item.price} ETB
</p>


</div>




<button onclick="editItem(${item.id})">

Edit

</button>




<button 
class="delete"
onclick="deleteItem(${item.id})">

Delete

</button>



</div>


`;



});



});


}








// ==========================
// EDIT ITEM
// ==========================


function editItem(id){


console.log("Editing:",id);



let selectedItem =
currentItems.find(
item=>item.id===id
);



if(!selectedItem){

return;

}



document
.getElementById("updateSection")
.style.display="block";



document
.getElementById("updateId")
.value=selectedItem.id;



document
.getElementById("updateName")
.value=selectedItem.name;



document
.getElementById("updateDescription")
.value=
selectedItem.description || "";



document
.getElementById("updatePrice")
.value=selectedItem.price;



document
.getElementById("updateCategory")
.value=selectedItem.category_id;



document
.getElementById("updateForm")
.dataset.oldImage=
selectedItem.image_url || "";



window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});


}








// ==========================
// UPDATE ITEM
// ==========================


document
.getElementById("updateForm")
.addEventListener(
"submit",
function(e){


e.preventDefault();



let formData=new FormData();



formData.append(
"category_id",
document.getElementById("updateCategory").value
);



formData.append(
"name",
document.getElementById("updateName").value
);



formData.append(
"description",
document.getElementById("updateDescription").value
);



formData.append(
"price",
document.getElementById("updatePrice").value
);




formData.append(
"old_image",
document
.getElementById("updateForm")
.dataset.oldImage
);





let image =
document
.getElementById("updateImage")
.files[0];



if(image){

formData.append(
"image",
image
);

}





let id =
document
.getElementById("updateId")
.value;





fetch("/api/admin/update/"+id,{

method:"PUT",

body:formData

})


.then(res=>res.json())


.then(result=>{


console.log(result);


alert("Updated successfully");


document
.getElementById("updateForm")
.reset();



document
.getElementById("updateSection")
.style.display="none";



loadItems();



});



});








// ==========================
// DELETE
// ==========================


function deleteItem(id){


if(!confirm("Delete this item?")){

return;

}



fetch(
"/api/admin/delete/"+id,
{

method:"DELETE"

}

)


.then(()=>{


loadItems();


});


}







// ==========================
// CANCEL UPDATE
// ==========================


function cancelUpdate(){


document
.getElementById("updateSection")
.style.display="none";


document
.getElementById("updateForm")
.reset();


}







// ==========================
// LOGOUT
// ==========================


function logout(){


location.reload();


}