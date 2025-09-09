let jsonRes = 
   '{"fact":"A kitten will typically weigh about 3 ounces at birth.  The typical male housecat will weigh between  7 and 9 pounds, slightly less for female housecats.","length":153}'; 
//to convert string object into js object
let validRes = JSON.parse(jsonRes);
console.log(validRes.fact);



our first API Request
let url = "https://catfact.ninja/fact";
fetch(url)
.then((res) => {
   return res.json();
})
   .then((data) => {
      console.log(data);
   
})
.catch((err) => {
   console.log("ERROR -", err);

});

//u asyncsing fetch with async -wait
let url ="https://catfact.ninja/fact";
async function getFacts() {
   try {
      let res = await fetch(url);
      let data = await res.json();
      console.log(data2.fact);
      let res2 = await fetch(url);
      let data2 = await res2.json();
      console.log(data2.fact);
   } catch(e) {
      console.log("error-", e);
   }
   console.log("bye");

}