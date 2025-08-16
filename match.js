const numbers = [10,34,56,78,99];
for (let i = 0; i< numbers.length; i++){
    let number = numbers[i];
    console.log(number);
}

// another way
for (const number of numbers){
    console.log(number);


}

const products =[
    {id:1, name:'xiami phone one night', price:19000},
    {id:2, name:'iphone', price:19000},
    {id:3, name:'mac book air', price:119000},
    {id:4, name:'lenovo yoga laptop 2025', price:19000},
    {id:5, name:'dell inspiron laptop', price:19000},
    {id:6, name:'samsung Phone node 7', price:19000},
    {id:7, name:'nokeya', price:19000}

]
for(const product of products){
    console.log(product);
}




function matchProdutcs(products, search){
    const matched = [];
    for(const product of products){
        if(product.name.toLowerCase().includes(search.toLowerCase())){
            matched.push(product);
        }
    }
    return matched;
}
const result = matchProdutcs(products,'phone');
console.log(result);