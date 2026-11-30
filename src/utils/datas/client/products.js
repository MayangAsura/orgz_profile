import { useState } from "react";
import { CheckmarkOutline, CloseOutline } from "react-ionicons";
import supabase from "../../../configs/supabase";
// import { ColumnData } from "../types";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ORGZ_ID = process.env.REACT_APP_ORGZ_ID

let datas

// const [datas, setDatas] = useState([])

	const {data: products, error} = await supabase.from("orgz_products")
                                          .select('*')
                                          .eq('orgz_id', ORGZ_ID)
                                          .is('deleted_at', null)
                                          .limit(6)

		// setProducts(orgz_products)

		// console.log('orgz_products', orgz_products)

		// console.log('products', products)

		// if(orgz_products.length > 0){

		// 	console.log('masuk')

		// 	setProducts(orgz_products)

		// 	console.log('products', products)
		// }

	if(products && products.length > 0){
		console.log('products--', products)

		datas = products.map(product => {return {id: product.id, type: product.type, title: product.title, slug: product.slug, thumbnail: product.thumbnail, price: product.price, views: product.views, rating:product.rating, subcategory_id: product.subcategory_id, subcategory_code: product.orgz_subcategory?.code, subcategory_name: product.orgz_subcategory?.name}})

		console.log('products-', datas)
	}else{
		// setError(true)
		// setErrorMessage(error)
		toast('Error retrive data from server.', error)
	}
	const types = datas['type']

	console.log('types', types)

 	export const data = datas


