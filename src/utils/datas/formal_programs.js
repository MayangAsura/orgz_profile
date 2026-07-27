import { useState } from "react";
import { CheckmarkOutline, CloseOutline } from "react-ionicons";
import supabase from "../../configs/supabase";
// import { ColumnData } from "../types";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { formatCurrency } from "utils/formatCurrency";

const ORGZ_ID = process.env.REACT_APP_ORGZ_ID

let datas = []


const { data: orgz_formal_programs, error } = await supabase
									.from('orgz_formal_programs')
									.select('id,title,slug,thumbnail,price,views,rating,subcategory_id,promote_text,description, orgz_subcategory(name, code), orgz_programs(title)')
									.eq('orgz_id', ORGZ_ID)
									.is('deleted_at', null)

if(orgz_formal_programs && orgz_formal_programs.length > 0){
	console.log('formal_programs--', orgz_formal_programs)

	datas = orgz_formal_programs.map(product => {return {id: product.id, type: product.type, title: product.title, slug: product.slug, thumbnail: product.thumbnail, price: product.price, views: product.views, rating:product.rating, subcategory_id: product.subcategory_id, subcategory_code: product.orgz_subcategory?.code, subcategory_name: product.orgz_subcategory?.name, program_title: product.orgz_programs.title}})

	console.log('formal_programs-', datas)
}else{
	// setError(true)
	// setErrorMessage(error)
	toast('Error retrive data from server.')
}

export const data= {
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
		classNames: (value) =>
			typeof value === "string" && value.includes("john")
				? "text-green-400 font-medium"
				: "text-white",
	},
	// ToggleEventhumbnail: {
	// 	values: datas.map(product => product.type),
	// },
	Price: {
		values: datas.map(product => product.price),
		renderValue: (value) => {
			if (typeof value === "number") {
				return (
					<div className={`font-medium ${value > 8000 ? "text-green-400" : "text-red-400"}`}>
						{formatCurrency(value, 'IDR')}
					</div>
				);
			}
			return value;
		},
	},
	Program: {
		values: datas.map(product => product.program_title),
		renderValue: (value) => {
			if (typeof value === "number") {
				return (
					<div className={`font-medium ${value > 8000 ? "text-green-400" : "text-red-400"}`}>
						${value.toLocaleString()}
					</div>
				);
			}
			return value;
		},
	},
	Views: {
		values: datas.map(product => product.views),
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
	}
};
