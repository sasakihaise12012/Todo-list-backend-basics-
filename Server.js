const db_connection = require('./db')
const express = require('express');
const cors = require('cors')
const bcrypt = require('bcrypt');
const app = express();
app.use(express.json());

app.use(cors());
//Port 3000

//supposed to be = req.body but now it needs to not use the api or the client but get results for debugging purposes of these lines by themselves



app.post('/users', async (req, res)=> {
try{

const {name, pw} = req.body;
console.log(req);

const result = await db_connection.query(

"INSERT INTO accounts(name, pw) VALUES ($1, $2)",
[name, pw]
);


res.json(result.rows);

} catch (err){

console.error('Woho you got an error!' + err.message);
res.status(500).json({error: 'server error'});
}
});

app.get('/', async (req, res) => {

//appears on the link: http://localhost:3000

try {

const result = await db_connection.query(
'SELECT * FROM accounts'
);

res.json(result.rows);

}catch (err){

console.error(error.message);
res.status(500).json({error: 'Server error at get'});
}

});



app.put('/users/:id', async (req, res) => {

try{

const id = req.body.id;
const password = req.body.pw

const salt_rounds = 10; //how hard to crack with relevance to how much computational resource it takes the harder it is to crack

const hashedPassword = await bcrypt.hash(password, salt_rounds);

await db_connection.query(
	"UPDATE accounts SET name = $1, pw = $2 WHERE id = $3",
	[req.body.name, hashedPassword, id]
	
);

}catch(error){

consolo.error("Wohoo error in put in ServerLogic", error);

}

});


app.delete('/users/:id', async (req, res) => {

try{

const id = req.body.id;
const table_name= req.body.name;

console.log("ID received: ", id );

//if(table_name == "accounts"){ //since the dependency *foreign key that does not accept null in the other table* should be deleted first from the other table, then the table needed to be deleted 
//the past line is most probably useless but it should be kept just to be cautious.
await db_connection.query(
	"DELETE from tasks WHERE fk = $1",
	[id]
	
);

await db_connection.query(
	"DELETE from accounts WHERE id = $1",
	[id]
	
);
 

//the following line should not exist.
/*await db_connection.query(
	"DELETE from tasks WHERE id = $1",
	[id]
	
);*/


}catch(error){

console.error("Wohoo error in DELETE in ServerLogic", error);

}

});




app.post('/register', async (req , res) => {

try{

const username = req.body.name;
const password = req.body.pw;
console.log("name recieved at server side?:", username);

const salt_rounds = 10; //how hard to crack with relevance to how much computational resource it takes the harder it is to crack

const hashedPassword = await bcrypt.hash(password, salt_rounds);
const identification=1;
const result = await db_connection.query("INSERT INTO accounts (name, pw) VALUES ($1, $2)", [username, hashedPassword]
);

res.json({
     message: "User created! wohoow!",
     user: result.rows[0]});

} catch(error){


console.error("Error at server logic at", error);
res.status(500).json({error: 'Damn!! at server logic registration failed.'});
//res.status(500).json({error: 'server error'});
}

});

app.post("/login", async (req, res) => {

try{

const username = req.body.name;
const password = req.body.pw;

const name_search = await db_connection.query('SELECT * FROM accounts WHERE name =$1', [username]);

if (name_search.rows.length ==0){

return res.status(401).json({error: "Invalid credentials *username not found through Server logic*",});
}
console.log("Error source probably?:", name_search);

const user = name_search.rows[0];

const isMatch = await bcrypt.compare(password, user.pw);

if(isMatch == false){

//console.log("isMatch value:", isMatch);

res.status(401).json({error: 'Invalid credentials while comparing the password'});
console.log("Login failed, unauthorized access!!");

}else{

res.json({output: "Login successful YAY!"});
console.log("Login successful!!");
//console.log("isMatch value:", isMatch);

}

}catch(error){

console.error("error at catch at server logic", error);
res.status(500).json({error: "Login failed",
})


}

});



app.listen(3000, () => {
	console.log('Server running on http://localhost:3000');

});