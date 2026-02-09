import Button from "./Button"
function Products({ title, price, imageUrl, counterFn, count }) { 
  return (
    <div>
       <img src={imageUrl} alt={title} />
       <h3>{title}</h3>
       <p>{price}</p>
       <Button/>
    </div>
  );
}


export default Products;
