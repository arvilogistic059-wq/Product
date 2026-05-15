// window.addEventListener("DOMContentLoaded", () => {
//     const access = localStorage.getItem("accessToken");
//     if (access) {
//         window.location.href = "main.html";
//     } else {
//         window.location.href = "login.html";
//     }
// });
function logOut() {
    localStorage.clear();
    window.location.href = "login.html";
}

async function getProducts() {
    const res = await fetch("https://dummyjson.com/products");

    if (res.ok && res.status === 200) {
        const data = await res.json();
        viewProducts(data.products);
    }
}

getProducts();

const container = document.getElementById("container")
function viewProducts(data) {
    console.log(data);
    data.forEach((item) => {
        const card = document.createElement("div");
        card.className = `w-[300px] h-[400px] rounded-[10px] shadow-[0_4px_20px_rgba(0,0,0,0.25)]`;


        const img = document.createElement("div")
        img.className=`w- h-[200px] flex items-center justify-center`
        img.innerHTML = `<img src="${item.images[0]}" alt="${item.title}"  class="w-full h-full "/>`
        
        const info = document.createElement("div");
        info.className = `ml-[30px] mt-[40px] flex flex-col gap-[5px]`;
        info.innerHTML = `<p class="text-left"><b>brand:</b> ${item.brand}</p>
                           <p class="text-left"><b>Price:</b> ${item.price}</p>
                           <p class="text-left"><b>Category:</b> ${item.category}</p>`
        
        card.appendChild(img)
        card.appendChild(info)
        container.appendChild(card)
       
        
    })
    
    
}

