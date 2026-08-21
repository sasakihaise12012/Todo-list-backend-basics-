
    async function sendData() {
	

   const username = document.getElementById("name_create").value;
   const password = document.getElementById("pw_create").value;
   const identification = document.getElementById("id_create").value;

   if (username == "" || password == "" || identification == ""){

   console.log("cannot allow an empty input here");
   return;

   }
  
    const data = {
    name: username,
    pw: password,
    id: identification
  };

  try {
    const response = await fetch('http://localhost:3000/users', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    console.log("Server response:", result);
  } catch (error) {
    console.error("Error:", error);
  }
	
}



async function modifyData(){

   const username = document.getElementById("name_modify").value;
   const password = document.getElementById("pw_modify").value;
   const identification = document.getElementById("id_modify").value;

   if (username == "" || password == "" || identification == ""){

   console.log("cannot allow an empty input here");
   return;

   }
  
    const data = {
    name: username,
    pw: password,
    id: identification
  };

try{

const response = await fetch(`http://localhost:3000/users/${identification}`, {

method: "PUT",
headers: {
	"Content-Type": "application/json"
},
body: JSON.stringify(data)

});

const result = await response.json();

console.log("Updated:", result);

}catch(error){

console.log("*In a robotic voice* Error in PUT in FrontEND", error);

}


}


async function deleteData(){



   const username = document.getElementById("name_delete").value;
   const password = document.getElementById("pw_delete").value;
   const identification = document.getElementById("id_delete").value;

   if (username == "" || password == "" || identification == ""){

   console.log("cannot allow an empty input here");
   return;

   }
  
    const data = {
    name: username,
    pw: password,
    id: identification
  };

console.log("Javascript code before try, id: ", identification);

try{
const response = await fetch(`http://localhost:3000/users/${identification}`, {

method: "DELETE",
headers:{ "Content-Type": "application/json"},
body: JSON.stringify(data)
});

console.log("Javascript code before catch , id: ", identification);

}catch(error){

console.log("ERROR DATA DOESN'T WANT TO BE DELETED *JOKING*", error);

}
}


async function login(){

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

const body_sent = {

name: username,
pw: password

};

try{

const response = await fetch(`http://localhost:3000/login`,{

method: "POST",
headers: {"Content-Type": "application/json"},
body: JSON.stringify(body_sent)
});

}catch(error){

console.log("Error at javascript regarding login", error);

}
}


async function register(){

const username = document.getElementById("new_username").value;
const password = document.getElementById("new_password").value;

const body_sent = {

name: username,
pw: password

};
console.log("name recieved at JAVASCRIPT side?:", username);
try{

const response = await fetch(`http://localhost:3000/register`,{

method: "POST",
headers: {"Content-Type": "application/json"},
body: JSON.stringify(body_sent)
});

}catch(error){

console.log("Error at javascript regarding registration", error);

}

}