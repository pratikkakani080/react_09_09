import axios from "axios";
import React, { useEffect, useState } from "react";
import { Api } from "../../lib/axios/config";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchProducts } from "../../lib/redux/slices/cartSlice";

function Products() {
  const dispatch = useDispatch();
  const cartItem = useSelector((store) => store.cart.cartItem);
  const products = useSelector(store => store.cart.products)
  // const cartItem = JSON.parse(localStorage.getItem("cart")) || [];
  const [loading, setLoading] = useState(false);
  // const [products, setProducts] = useState([]);

  useEffect(() => {
    // setLoading(true);
    // fetch("https://dummyjson.com/products")
    //   .then((res) => res.json())
    //   .then((response) => {
    //     setProducts(response.products);
    //     setLoading(false);
    //   })
    //   .catch((err) => {
    //     console.log(err);
    //   });
    // getProducts();
    dispatch(fetchProducts())
  }, []);

  // axios
  // const getProducts = async () => {
  //   try {
  //     const res = await Api.get("https://dummyjson.com/products");
  //     setProducts(res.products);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // async..await
  // try..catch
  // const getProducts = async () => {
  //   try {
  //     setLoading(true);
  //     let res = await fetch("https://dummyjson.com/products");
  //     let data = await res.json();
  //     setProducts(data.products);
  //     setLoading(false);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const getPosts = () => {
    fetch("https://jsonplaceholder.typicode.com/posts");
  };

  const createPost = () => {
    // axios
    Api.post("https://jsonplaceholder.typicode.com/posts", {
      title: "foo",
      body: "bar",
      userId: 1,
    });
    // fetch
    // fetch("https://jsonplaceholder.typicode.com/posts", {
    //   method: "POST",
    //   body: JSON.stringify({
    //     title: "foo",
    //     body: "bar",
    //     userId: 1,
    //   }),
    // });
  };

  const updatePost = () => {
    fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "PATCH", // PUT
      body: JSON.stringify({
        title: "foo",
      }),
    })
      .then((res) => res.json())
      .then((result) => {
        if (result) getPosts();
      });
  };

  const deletePost = () => {
    fetch("https://jsonplaceholder.typicode.com/posts/1", {
      method: "DELETE",
    });
  };

  if (loading) {
    return "loading";
  }

  const handleAddToCart = (el) => {
    let addedData = [...cartItem, el];
    console.log(addedData, el);

    (addedData.map((ele, i, ar) => {
      if (ele.id === el.id) {
        let e = { ...ele };
        e.quantity = e.quantity + 1 || 0;
        return e;
      }
      return ele;
    }),
      dispatch(addToCart(addedData)));
    localStorage.setItem("cart", JSON.stringify(addedData));
  };

  return (
    <>
      <button onClick={getPosts}>Get Post</button>
      <button onClick={createPost}>Create Post</button>
      <button onClick={updatePost}>Update Post</button>
      <button onClick={deletePost}>Delete Post</button>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((el, i) => {
          return (
            <div key={i}>
              <h4>{el.title}</h4>
              <img src={el.thumbnail} alt="img" />
              <span>{el.price}</span>
              <button onClick={() => handleAddToCart(el)}>Add to cart</button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Products;
