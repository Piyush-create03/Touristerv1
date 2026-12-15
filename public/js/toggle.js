let toggle = document.querySelector("#toggle");


toggle.addEventListener("change",()=>{
    let taxInfo = document.querySelectorAll(".listing-price");


    taxInfo.forEach((item) =>{
        let price = Number(item.getAttribute("price"));
        if(toggle.checked){
            price = price + price * 0.18
            item.textContent = `₹${price.toLocaleString("en-IN")}/night`;  

        }
        else{
            item.innerHTML = `₹${price.toLocaleString("en-IN")}/night`;
        }

    })


})

