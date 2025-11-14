import React, { useEffect, useState } from 'react';

const usedata = () => {
    const [categories, setCategories] = useState([])
    useEffect(() => {
        fetch("/category.json")
            .then(res => res.json())
            .then(data => setCategories(data))
    }, [])
    const [products, setproducts] = useState([])
    useEffect(() => {
        fetch("/products.json")
            .then(res => res.json())
            .then(data => setproducts(data))
    }, [])
    return{categories,products}
};

export default usedata;