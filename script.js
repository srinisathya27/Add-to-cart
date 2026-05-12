var data = [
    {
        img : "https://images.meesho.com/images/products/406416140/reeql_512.avif?width=512",
        para : "Latest Mens Analog Watches Silver Stainless Chain green dial and boys analog watch",
        h4:"899",
        but1:"4.3",
        h5:"28832 Ratings",
        b1:"ADD TO CART",
        
    },
     {
        img : "https://images.meesho.com/images/products/473462324/qvyp2_512.avif?width=512",
        para : "Mens silver black watch for boys stylish men for watch boys watch men",
        h4:"999",
        but1:"4.5",
        h5:"28832 Ratings",
        b1:"ADD TO CART"
       
    },
    {
        img : "https://images.meesho.com/images/products/415873875/ptgyp_512.avif?width=512",
        para : "Latest Mens Analog Watches Brown striped Chain  dial and boys analog watch",
        h4:"799",
        but1:"4.4",
        h5:"28832 Ratings",
        b1:"ADD TO CART"
    }
]

var result = document.getElementById("result")
    for(let f of data){
        result.innerHTML += `<div class="container" id="result">
        <div class="main">
        <img src="${f.img}" alt="">
        <p>${f.para}</p>
        <h4><i class="fa-solid fa-indian-rupee-sign"></i>${f.h4}</h4>
        <div class="m1">
        <button>${f.but1}<i class="fa-regular fa-star"></i></button><h5><i class="fa-brands fa-asymmetrik"></i>${f.h5}</h5>
        </div>
        <button class="b1" onclick="add('${f.img}','${f.para}','${f.h4}','${f.but1}','${f.h5}')"><i class="fa-brands fa-bitbucket"></i>ADD TO CART</button>
        </div>
        </div>`
    }
function add(a,b,c,d,e){    
     document.getElementById("cart").innerHTML += `<div class="pro" id="result">
                                <div class="data">
                                    <img src="${a}" alt="">
                                    <p>${b}</p>
                                    <h4><i class="fa-solid fa-indian-rupee-sign"></i>${c}</h4>
                                    <div class="m1">
                                        <button>${d}<i class="fa-regular fa-star"></i></button><h5><i class="fa-brands fa-asymmetrik"></i>${e}</h5>
                                    </div>
                                </div>
                            </div>`
}

