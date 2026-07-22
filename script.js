document.getElementById("registrationform").addEventListener("submit",function(event){
   
    event.preventDefault();

    let name=document.getElementById("name").value;
    let eventName=document.getElementById("event").value;
    
    document.getElementById("message").innerHTML=
    "Registration Successful!"+name+".You Selected"+ eventName;
});