let title=document.getElementById(`title`);
let price=document.getElementById(`price`);
let taxes=document.getElementById(`taxes`);
let ads=document.getElementById(`ads`);
let discount=document.getElementById(`discount`);
let total=document.getElementById(`total`);
let count=document.getElementById(`count`);
let category=document.getElementById(`category`);
let submit=document.getElementById(`submit`);


let mood=`create`;
let tmp;
//get total

function getTotal(){
  if(price.value != ""){
    let result= (+price.value + +taxes.value + +ads.value) - +discount.value;
    total.innerHTML = 'Total:' +result;
    total.style.background = `#040`;
  }
  else{
    total.innerHTML = "Total:";
    total.style.background = `#a00d02`;
  }

}

//create product
let datapro;
if(localStorage.product!=null){
  datapro = JSON.parse(localStorage.product);
}
else{

    datapro = [];
}


submit.onclick = function(){
   let newpro = {
       title:title.value,
       price:price.value,
       taxes:taxes.value,
       ads:ads.value,
       discount:discount.value,
       total:total.innerHTML,
       count:count.value,
       category:category.value
       
   };
if(title.value != ''
   && price.value != '' 
   && category.value !='' 
   && count.value < 100){

     if(mood === `create`){
        if(count.value>1){
           for(let i=0; i<count.value;i++){
              datapro.push(newpro);
     }
   }
      else{
      datapro.push(newpro);
   }
  }
  else{

    datapro[tmp ] = newpro;
    mood = `create`;
    submit.innerHTML = `create`;
    count.style.display = `block`;

  }
    cleardata();
}


 localStorage.setItem(`product`,JSON.stringify(datapro));

 showdata();
}

//clear inputs

function cleardata(){
    title.value=``;
    price.value=``;
    taxes.value=``;
    ads.value=``;
    discount.value=``;
    total.innerHTML=``;
    count.value=``;
    category.value=``;
}
//read
function showdata(){
  getTotal();

  let table=``;
  for(let i= 0 ; i<datapro.length ; i++){

    table+= `
    <tr>
     <td>${i+1}</td>
     <td>${datapro[i].title}</td>
     <td>${datapro[i].price}</td>
     <td>${datapro[i].taxes}</td>
     <td>${datapro[i].ads}</td>

     <td>${datapro[i].discount}</td>
     <td>${datapro[i].total}</td>
     <td>${datapro[i].category}</td>
     <td>
     <button  onclick="updateData( ${i})" id="update">update</button>
     </td>
     <td>
     <button onclick="deleteData( ${i} )" id="delete">delete</button>
     </td>
     
    
    </tr>
    `;
  }
document.getElementById(`tbody`).innerHTML=table;
let btnDelete = document.getElementById(`deleteAll`);
if (datapro.length>0){
btnDelete.innerHTML = `

<button onclick="deleteAll()">delete All(${datapro.length})</button>
`
}
else{

  btnDelete.innerHTML=``;
}


}
showdata()

//delete

function deleteData(i){
datapro.splice(i,1);
localStorage.product=JSON.stringify(datapro);
showdata()


}

//deleteall

function deleteAll(){
  localStorage.clear();
  datapro.splice(0);
  showdata();
}

//update

function updateData(i){
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  taxes.value = datapro[i].taxes;
  ads.value = datapro[i].ads;
  discount.value = datapro[i].discount;
  getTotal();
  count.style.display=`none`;
  category.value = datapro[i].category;
  submit.innerHTML=`update`;
  mood = `update`;
  tmp = i;
  scroll({
    top:0,
    behavior:`smooth`,

  })
  
}
//search
let searchmood=`title`;

function getsearchmood(id){
 
let search=document.getElementById(`search`);

  if(id==`searchTitle`){
    searchmood=`title`;
    search.placeholder=`search by title`;
  }
  else{
    searchmood=`category`;
    search.placeholder=`search  by category`;
  }
  search.focus()
}

function searchData(value){
  let table=``;
 if(searchmood == `title`){
    
    for(let i =0; i < datapro.length; i++){
      if(datapro[i].title.toLowerCase().startsWith(value.toLowerCase())){
         table += `
    <tr>
     <td>${i+1}</td>
     <td>${datapro[i].title}</td>
     <td>${datapro[i].price}</td>
     <td>${datapro[i].taxes}</td>
     <td>${datapro[i].ads}</td>

     <td>${datapro[i].discount}</td>
     <td>${datapro[i].total}</td>
     <td>${datapro[i].category}</td>
     <td>
     <button  onclick="updateData( ${i})" id="update">update</button>
     </td>
     <td>
     <button onclick="deleteData( ${i} )" id="delete">delete</button>
     </td>
     
    </tr>
    `;
  }
      }
    }
 
 else{

    for(let i =0; i<datapro.length; i++){
      if(datapro[i].category.toLowerCase().startsWith(value.toLowerCase())){
         table += `
    <tr>
     <td>${i+1}</td>
     <td>${datapro[i].title}</td>
     <td>${datapro[i].price}</td>
     <td>${datapro[i].taxes}</td>
     <td>${datapro[i].ads}</td>

     <td>${datapro[i].discount}</td>
     <td>${datapro[i].total}</td>
     <td>${datapro[i].category}</td>
     <td>
     <button  onclick="updateData( ${i})" id="update">update</button>
     </td>
     <td>
     <button onclick="deleteData( ${i} )" id="delete">delete</button>
     </td>
    
    
    </tr>
    `;

 }

}

 }
 document.getElementById(`tbody`).innerHTML=table;
}













//clean data