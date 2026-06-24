const Product = require("../models/productModel");

const productController = {


  createProduct:async(req,res)=>{

    const {name,description,price,image} = req.body;

    try {

      const product = await Product.create({
        name,
        description,
        price,
        image
      })

      res.status(201).json({
        message:"product created sucessfully",
        product
      })

    } catch (error) {

        console.log(error);
        res.status(500).json({
          message:"Internal Server Error"
        })
        
      
    }


  }


}


module.exports = productController;