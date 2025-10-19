 import express from "express"

const app = express()




app.get('/api/products',(req,res) => {  
    const products = [
        {
            id: 1,
            price: 100,
            name : 'table wooden'
        },
        {
            id: 2,
            price: 200,
            name: 'table glass'

        },
        {
            id: 3,
            name : 'Atif khan',
            price : 200
        },
        {
            id: 4,
            name : "hilal ahmed",
            price : 300
        },
        {
            id : 5,
            name : "abdul basit",
            price : 500
        }
    ]

if (req.query.search) {
    const filterProducts = products.filter(products => products.name.includes(req.query.search))
    res.send(filterProducts);
    return;
}


setTimeout(() => {

 res.send(products);

},3000)
})

const port = process.env.PORT  || 8000 ;

app.listen(port,() => {
    console.log(`Server is Running on ${port} `);
    
})



export {app} 