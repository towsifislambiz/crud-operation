let name=document.querySelector(".name")
let ne=document.querySelector(".ne")
let caption=document.querySelector(".caption")
let ce=document.querySelector(".ce")
let postBtn=document.querySelector(".postBtn")
let allpost=document.querySelector(".allpost")
let editBtn2=document.querySelector(".editBtn2")

let arr=[]
let indexstore;


postBtn.addEventListener("click",()=>{
if(!name.value){
    ne.innerHTML="Plese Inter Your Name"
}else if(!caption.value){
    ce.innerHTML="Plese Inter Your Name"

}else{
        arr.push({
        name:name.value,
        caption:caption.value
    })

    allpost.innerHTML=""

    display()

    name.value=""
    caption.value=""
    ne.innerHTML=""
    ce.innerHTML=""
    
}
    



})

editBtn2.addEventListener("click",()=>{

if(!name.value){
    ne.innerHTML="Plase Inter Your Name"
}else if(!caption.value){
    ce.innerHTML="Plase Inter Your Name"
}else{
        arr[indexstore].name = name.value
    arr[indexstore].caption = caption.value
    allpost.innerHTML=""
    display()

    name.value=""
    caption.value=""
    ne.innerHTML=""
    ce.innerHTML=""

    
        postBtn.style.display="inline-block"
        editBtn2.style.display="none"
}

})


function display(){
    arr.map((item)=>{
        allpost.innerHTML+=`<div class="card mt-5" style="width: 18rem;">
      <div class="card-body">
        <h5 class="card-title">${item.name}</h5>
        <p class="card-text">${item.caption}</p>
        <button class="btn btn-primary editBtn">Edit</button>
        <button class="btn btn-danger deleteBtn">Delete</button>
      </div>
    </div>`
    })


    // delete btn start
let deleteBtn=document.querySelectorAll(".deleteBtn")
let allarr=Array.from(deleteBtn)

allarr.map((item,index)=>{
    item.addEventListener("click",()=>{
        

        arr.splice(index,1)

        allpost.innerHTML=""

        display()
        
    })
})

    // delete btn end


    // Edit btn start
let editBtn=document.querySelectorAll(".editBtn")
let allarr2=Array.from(editBtn)
let cards=document.querySelectorAll(".card")

allarr2.map((item,index)=>{
    item.addEventListener("click",()=>{
       
        name.value = arr[index].name

        caption.value = arr[index].caption

        postBtn.style.display="none"
        editBtn2.style.display="inline-block"

        indexstore=index

        cards[index].style.display="none"

        
        
    })
})

    // Edit btn end

}