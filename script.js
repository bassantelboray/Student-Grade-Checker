function checkGrade(){
    let grade = document.getElementById("grade").value;

    if(grade < 0 || grade > 100){
        alert("Invalid Grade");
    }
    else if(grade >= 90 && grade <= 100){
        alert("Excellent ⭐⭐⭐");
        
    }
    else if(grade >= 75 && grade <= 89){
        alert("Very Good ⭐⭐");

    }
    else if(grade >= 50 && grade <= 74){
        alert("Pass⭐");

    }

    else{
       alert("Fail ❌");
        

    }


  
}