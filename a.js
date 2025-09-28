let url = "https://catfact.ninja/fact";

// fetch(url)             //fetch function return a promise
//   .then((res) =>{
//     return res.json();      //data comes in readable form
//   })
//   .then((data) =>{
//     console.log("data1 =", data.fact);     //data is print
//     return fetch(url);                     //again req
//   })
//   .then((res) =>{                          //response agya request ka
//     return res.json();
//   })
//   .then((data2) =>{
//     console.log("data2 =", data2.fact);    //data2 ko nhi print    
//   })
//   .catch((err) =>{
//     console.log("Error -", err);
//   });

//fetch with await/async

async function getFacts() {
    let res = await fetch(url);    //res = response 
    let data = await res.json();   //data m store kra liye
    console.log(data,fact);

    let res2 = await fetch(url);    //res = response 
    let data2 = await res2.json();   //data m store kra liye
    console.log(data2,fact);
}