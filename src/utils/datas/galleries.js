import { useState } from "react";
import { CheckmarkOutline, CloseOutline } from "react-ionicons";
import supabase from "../../configs/supabase";
// import { ColumnData } from "../types";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const ORGZ_ID = process.env.REACT_APP_ORGZ_ID

let datas = []



    const { data: galleries, error } = await supabase
                      .from('orgz_galleries')
                      .select('*')
                      .eq('orgz_id', ORGZ_ID)
                      .is('deleted_at', null)

    if(galleries && galleries.length > 0){
      console.log('galleries--', galleries)

      datas = galleries
      // datas = galleries.map(gallery => {return {type: gallery.type, title: gallery.title, slug: gallery.slug, thumbnail: gallery.thumbnail, price: gallery.price, views: gallery.views, rating:gallery.rating, subcategory_id: gallery.subcategory_id, subcategory_code: gallery.orgz_subcategory.code, subcategory_name: gallery.orgz_subcategory.name}})

      console.log('galleries-', datas)
    }else{
      // setError(true)
      // setErrorMessage(error)
      toast('Error retrive data from server.')
    }

  export const data = {
      'Nama': {
        values: datas.map(gallery => gallery.name),
        classNames: (value) =>
          value === "Jane Smith" || value === "Emma Martinez"
            ? "text-green-400 font-medium"
            : "text-gray-600",
        renderValue: (value) => {
          return (
            // <div className='font-medium'>
              <Link to={`/admin/galleries/${value}`}>{value}</Link>
            // </div>
          )
        }
      },
      'Description': {
        values: datas.map(gallery => gallery.description || '-'),
        classNames: (value) =>
          value === "Jane Smith" || value === "Emma Martinez"
            ? "text-green-400 font-medium"
            : "text-gray-600",
      },
      'Image': {
        values: datas.map(gallery => gallery.file_url),
        classNames: (value) =>
          value === "Jane Smith" || value === "Emma Martinez"
            ? "text-green-400 font-medium"
            : "text-gray-600",
        returnValue: (value) => {
          return (
            <img src={value} alt="-" width={'15%'}/>
          )
        }
      },
      'Diadakan Pada': {
        values: datas.map(gallery => gallery.held_at),
      },
      Promo: {
        values: datas.map(gallery => gallery.promo_code || '-'),
      },
      'Biaya Admin': {
        values: datas.map(gallery => gallery.admin_fee || '-'),
        renderValue: (value) => {
          return (
              <div className={`font-medium px-3 py-2 m-3 rounded-sm bg-green-500`}>
                {value}
              </div>
            );
        }
      }
    };

