import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useState } from 'react';
import { useEffect } from 'react';

function Home({ addToCart }) {
  const [products, setproducts] = useState([])
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setproducts(data))
      .catch((error) => console.log(error))
  }, [])
  return (<>
    <h4 className="text-center">PRODUCTS</h4>
    <div className='products d-flex justify-content-around align-items-center flex-wrap gap-4'>
     { products.map((product) => (
        <Card key={product.id} style={{ height:'450px', width:'20rem'}} className=' border-warning'>
          <Card.Img style={{height:'250px'}} variant="top" src={product.image} />
          <Card.Body>
            <Card.Title>{product.title}</Card.Title>
            <Card.Text>
             $ {product.price}
            </Card.Text>
            <Button onClick={()=> addToCart(product)} variant="primary">Add To Cart</Button>
          </Card.Body>
        </Card>
      ))}


    </div>
  </>
  )
}

export default Home