
    async function sendData() {
	

    const data = {
    name: "John",
    pw: "1234",
    id: 12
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

const identify=20;

const Updated_data = {

name: 'Mr. Harankash',
pw: '101022', //old is 1234
id: 20

};

try{

const response = await fetch(`http://localhost:3000/users/${identify}`, {

method: "PUT",
headers: {
	"Content-Type": "application/json"
},
body: JSON.stringify(Updated_data)

});

const data = await response.json();

console.log("Updated:", data);

}catch(error){

console.log("*In a robotic voice* Error in PUT in FrontEND", error);

}


}


async function deleteData(){

identify = 20;
const body_sent = {

name: 'accounts',
pw: 'Useless', //old is 1234
id: 12

};

try{
const response = await fetch(`http://localhost:3000/users/${identify}`, {

method: "DELETE",
headers:{ "Content-Type": "application/json"},
body: JSON.stringify(body_sent)
});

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