import { useState } from "react";
import { CheckmarkOutline, CloseOutline } from "react-ionicons";
import supabase from "../../configs/supabase";
// import { ColumnData } from "../types";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ORGZ_ID = process.env.REACT_APP_ORGZ_ID
const BASE_URL = process.env.REACT_APP_SERVER_MODE === 'development'? process.env.REACT_APP_DEV_URL : process.env.REACT_APP_PROD_URL

let datas

// const [datas, setDatas] = useState([])

	const { data: products, error } = await supabase
									.from('orgz_products')
									.select('id,type,title,slug,thumbnail,price,views,rating,subcategory_id,promote_text,description,orgz_subcategory(name, code)')
									.eq('orgz_id', ORGZ_ID)
									.eq('type', 'classes')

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

	const deleteItem = async (id) => {
		const { data: orgz_products, error } = await supabase
																									.from('orgz_products')
																									.update({'deleted_at': new Date().toDateString()})
																									.eq('id', id)
																									.eq('orgz_id', ORGZ_ID)
																									.select()

		if(orgz_products && orgz_products.length > 0){

			toast.success('Berhasil, Berhasil menghapus produk')

			window.location.reload()

		}else{
			// setError(true)
			// setErrorMessage(error)
			toast('Gagal, gagal menghapus data produk item.')
		}

	}

 	export const data = {
			Type: {
			values: datas.map(product => product.type),
			classNames: (value) =>
				value === "Jane Smith" || value === "Emma Martinez"
					? "text-green-400 font-medium"
					: "text-white",
			},
			Title: {
				values: datas.map(product => product.title),
				renderValue: (value) => {
							return (
								// <div className='font-medium'>
									<Link to={`/admin/classes/${datas.map(product => product.id)}`}>{value}</Link>
								// </div>
							)
						}
			},
			Slug: {
				values: datas.map(product => '/' +product.slug),
				// classNames: (value) =>
				// 	typeof value === "string" && value.includes("john")
				// 		? "text-green-400 font-medium"
				// 		: "text-white",
			},
			// ToggleEventhumbnail: {
			// 	values: datas.map(product => product.type),
			// },
			Price: {
				values: datas.map(product => product.price),
				renderValue: (value) => {
					if (typeof value === "number") {
						return (
							<div className={`font-medium ${value == 0 ? "text-green-400" : "text-red-400"}`}>
								Rp{value.toLocaleString()}
							</div>
						);
					}
					return value;
				},
			},
			Views: {
				values: datas.map(product => product.views),
				renderValue: (value) => {
					return value > 10 ?
							(
								<div className='text-green-400'>
									{value}
								</div>
							)
							:
							(
								<div className='text-red-400'>
								{value == "" ? 0 : value}
								</div>
							)
				},
				renderBoolean: (value) =>
					value ? (
						<CheckmarkOutline
							cssClasses={"!text-green-400"}
							width={"30px"}
							height={"30px"}
						/>
					) : (
						<CloseOutline
							cssClasses={"!text-red-400"}
							width={"30px"}
							height={"30px"}
						/>
					),
			},
			Thumbnail: {
				values: datas.map(product => product.thumbnail || ''),
				renderValue: (value) =>
					<img src={value} className='rounded rounded-sm' width='200px' alt=""></img>
					// value ? (
					// 	<CheckmarkOutline
					// 		cssClasses={"!text-green-400"}
					// 		width={"30px"}
					// 		height={"30px"}
					// 	/>
					// )
					// : (
					// 	<CloseOutline
					// 		cssClasses={"!text-red-400"}
					// 		width={"30px"}
					// 		height={"30px"}
					// 	/>
					// ),
			},
			Subcategory: {
				values: datas.map(product => product.subcategory_name || '-'),
				renderBoolean: (value) =>
					value ? (
						<CheckmarkOutline
							cssClasses={"!text-green-400"}
							width={"30px"}
							height={"30px"}
						/>
					) : (
						<CloseOutline
							cssClasses={"!text-red-400"}
							width={"30px"}
							height={"30px"}
						/>
					),
			},
			Aksi: {
				values: datas.map(product => product.id || '-'),
				renderValue: (value) =>
					<>
					<div className="flex justify-center items-center gap-2">
						<button type='button' className="flex items-center justify-center w-full px-2 py-2 mb-2 text-sm font-medium bg-blue-500 text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
								onClick={() => window.location.href = `${BASE_URL}/admin/classes/detail/${value}`}
							>
								Detail
						</button>
						<button type='button' className="flex items-center justify-center w-full px-2 py-2 mb-2 text-sm font-medium bg-amber-400 text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
								onClick={() => window.location.href = `${BASE_URL}/admin/classes/edit/${value}`}
							>
								Edit
						</button>
						<button type='button' className="flex items-center justify-center w-full px-2 py-2 mb-2 text-sm font-medium bg-red-500 text-white transition rounded-lg bg-brand-500 shadow-theme-xs hover:bg-brand-600"
									onClick={() => deleteItem(value)}
								>
									Hapus
						</button>

					</div>
					</>
			}

			}


