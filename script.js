//input accessing.........................

const inputName=document.querySelector("#name");
const inputCourse=document.querySelector("#course");
const inputSearch=document.querySelector("#search");

//input storage............................

    let storeName;
    let storeCourse;
    let storeSearch;
    let id;
    

//access buttons..........................

const btnAdd=document.querySelector("#addStd");
const btnSort=document.querySelector("#sortStd");
const btnRemove=document.querySelector("#removeAllStd");
const btnCount=document.querySelector("#countStd");
const btnList=document.querySelector("#listStd");



//parent accessing

const parent=document.querySelector(".container");
const disInput=document.querySelector(".disInput");



const addstudent=()=>{
       
    
    //div and child access.................................

    const stdCard=document.createElement("div");
     stdCard.id=id;
    const btnDiv=document.createElement("div");
    const text1=document.createElement("h4");
    const text2=document.createElement("h4");
    const delBtn=document.createElement("button");
    const editBtn=document.createElement("button"); 

    // classes..................................
    const classes=()=>{
        stdCard.className="stdCard";
        btnDiv.className="btnDiv";
        delBtn.className="btnJs";
        editBtn.className="btnJs";
    }

     //input storage............................
        storeName=inputName.value;
        storeCourse=inputCourse.value;


    //InnerText.....................................

    const innerData=()=>{
        text1.innerText="Name: "+storeName;
        text2.innerText="Course: "+storeCourse;
        delBtn.innerText="Delete";
        editBtn.innerText="Edit Name";
        inputName.value="";
        inputCourse.value="";
    }

     //delete div...............................
    delBtn.addEventListener("click",()=>{
            romoveCard(stdCard.id);
        });

    const romoveCard=(id)=>{
        document.getElementById(id).remove();
          const index=array.findIndex(card=>card.id===Number(id));
          if(index !== -1){
            array.splice(index,1);
          }
          console.log(index)

        }

    //Edit Name.........................

    editBtn.addEventListener("click",()=>{
        text1.contentEditable=true;
        text2.contentEditable=true;

});

    //appending....................................
    
    const appeding=()=>{
        parent.append(stdCard);
        stdCard.append(text1);
        stdCard.append(text2);
        stdCard.append(btnDiv);
        btnDiv.append(delBtn);
        btnDiv.append(editBtn);
    }





    //function calling....................
appeding();
classes();
innerData();


}
const array=[];
const studentDetails=[];

btnAdd.addEventListener("click",()=>{
     //input storage............................
     storeName=inputName.value;
     storeCourse=inputCourse.value;
     id=Date.now();
     
     if (storeName.trim()=="" && storeCourse.trim()=="") {
        alert("Enter Student data...")
        return;
     }
     if(storeName.trim()==""){
        alert("Enter Student Name...")
        return;
     }
      if(storeCourse.trim()==""){
        alert("Enter Student Course...")
        return;
     }

     
     const obj={
        id:id,
        name:storeName,
        course:storeCourse
     }

    //array storage........................

    array.push(obj);
    studentDetails.push(obj);
    console.log(array);
    console.log(array.length);



    //function calling.........

    addstudent();


});

btnRemove.addEventListener("click",()=>{
    if(array==""){
        alert("Enter Student Data...");
        return;
    }
    parent.innerHTML="";
    array.length=0;
    disInput.innerHTML="";
});

btnSort.addEventListener("click",()=>{
    if(array==""){
        alert("NO Data found!...")
        disInput.innerHTML=""
        return;
    }
    else{
    const allNames=array.map((stdName)=>{
        return stdName.name
    });
    disInput.innerText="Sorted Student Names : "+allNames.sort();    
    }
    
});

btnCount.addEventListener("click",()=>{
    if(array==""){
        alert("NO Data found!...");
        disInput.innerHTML="";
        return;
    }
    disInput.innerText="Student count : "+array.length;
});

const studentListDisplay = () =>{
    if(array==""){
        alert("NO Data found!...");
        disInput.innerHTML="";
        return;
    }
     disInput.innerText="list of Students"+studentDetails.name;
}
btnList.addEventListener("click",()=>{
    if(array==""){
        alert("Invalid Data!.")
        return;
    }
    array.forEach((key)=>{
    const h1Name=document.createElement("h3");
    const h1Course=document.createElement("h3");
    disInput.append(h1Name);
    disInput.append(h1Course);

    h1Name.innerText="Name:"+key.name;
    h1Course.innerText="Course:"+key.course;
    
});
});
