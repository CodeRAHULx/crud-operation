import Product from "../models/productSchema.js";

export const createproduct = async (req, res) => {
  try {
    const { name, price, brand, category } = req.body;
    const product = await Product.create({
      name,
      price,
      brand,
      category,
    });
    return res.status(201).json(product);
  } catch (error) {
    console.error("from function:", error);
    return res.status(500).json({ error: "Failed to create product" });
  }
};

 export const getproduct = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    console.log("error is for get products", error.message);
  }
};

export const updateproduct = async (req, res)=>{
    try{
        const{id} = req.params;

        const updateproduct = await Product.findByIdAndUpdate(id,
            req.body,
            {new:true}
        );

        res.json(updateproduct);
    }
    catch(error){
        console.log(error.message);
    }
}

export const deleteproduct = async(req,res)=>{
    try{
        const{id} = req.params;
         await Product.findByIdAndDelete(id);
        
         res.json("product deleted");
    }catch(error){
        console.log(error.message);
    }
}