let p=document.getElementById("p");
let Author=document.getElementById("Author");
let Myname=document.getElementById("Myname");

let names=["Dominic ","Nazareth","Mwaituka"];

let index =0;





 let maneno=[
     
         {
            neno:"To Every Action There Is Equal And Opposite Reaction Force",
            name:"DOMINIC Mwaituka"
        },

        {
            neno:"The Poor Is the Poor Even if has Got The Money",
            name:"George Thobias"
        },

        {
            neno:"Eat More The Slogan says More Beef More Meat",
            name:"ABEL STEPHANO"
        }
        

    ];



function quotes(){
    p.innerHTML=maneno[index%maneno.length].neno;
    Author.innerHTML=maneno[index%maneno.length].name;

      index++;
}



setInterval(quotes,4000)

