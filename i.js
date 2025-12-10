
async function get() {
    try {
        let res=await fetch('https://fakestoreapi.com/products')
        if(!res.ok){
            throw new Error("something wrong")
        }
        let data=await res.json();
        console.log(data);
        set(data)

    } catch (error) {
        console.log(error.message);
    }
}

function set(data){
    let container=document.getElementById("main")
    data.forEach(val => {
        let child=document.createElement("div")
        child.innerHTML=`<h3> Id ${val.id}</h3>
        <p> title ${val.title}</p>
        <image src=" ${val.image}">`
        container.appendChild(child)
        
        
    });
}
get();