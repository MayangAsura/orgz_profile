import {useState, useEffect} from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { StarIcon } from '@heroicons/react/20/solid'
import Navbar from '../components/Navbars/AuthNavbar'
import Modal from '../components/Modals/Modal'
import Footer from '../components/Footers/Footer'
import MultiTextInput from '../components/Texts/MultiText.js'
import { CheckCircleIcon, TrashIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { FaRegCircleXmark} from 'react-icons/fa6'
import DOMPurify from 'dompurify'
import axios from 'axios'
import supabase from '../configs/supabase'
import { toast } from 'react-toastify'

import { formatCurrency } from "../utils/formatCurrency";
import { formatDate } from '../utils/formatIndonesiaDate'

const product = {
  name: 'At Tibyan Jilid 1',
  price: '35000',
  href: '#',
  breadcrumbs: [
    { id: 1, name: 'Men', href: '#' },
    { id: 2, name: 'Clothing', href: '#' },
  ],
  images: [
    {
      src: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/Talaqqi.png',
      alt: 'Two each of gray, white, and black shirts laying flat.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
      alt: 'Model wearing plain black basic tee.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
      alt: 'Model wearing plain gray basic tee.',
    },
    {
      src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
      alt: 'Model wearing plain white basic tee.',
    },
  ],
  colors: [
    { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
    { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
    { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
  ],
  packets: [
    { name: 'Satu Orang', code: '1p', is_stock: true, additional_amount: 0 },
    { name: 'Berdua', code: '2p', is_stock: true, additional_amount: -5000 },
    { name: 'Kelompok berLima', code: '5p', is_stock: true, additional_amount: -8000 },
    // { name: 'XS', is_stock: true },
    // { name: 'S', is_stock: true },
    // { name: 'M', is_stock: true },
    // { name: 'L', is_stock: true },
    // { name: 'XL', is_stock: true },
    // { name: '2XL', is_stock: true },
    // { name: '3XL', is_stock: true },
  ],
  description:
    'Kelas At Tibyan Jilid 1 adalah kelas ',
    // The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.
  highlights: [
    'Kelas Materi Terstruktur',
    'Menggunakan Kitab At Tibyan',
    'Pertemuan tiga kali per pekan',
    'Online via zoom',
    // 'Ultra-soft 100% cotton',
  ],
  details:
    'Bersama Al Ustadzah Reza Hafidzhahullah',
    // The 6-Pack includes two black, two white, and two heather gray Basic Tees. Sign up for our subscription service and be the first to get new, exciting colors, like our upcoming "Charcoal Gray" limited release.
}

const availableClass = [
  {name: "Daurah Bedah Hukum Tajwid Part 2 : Kaidah Ghoribul Qur'an (Bacaan Gharib dalam Al Qur'an)", slug:`daurah-bedah-hukum-tajwid-part-2-:-kaidah-ghoribul-qur'an-(bacaan-gharib-dalam-al-qur'an)`, subcategory_id: '05660552-2764-4ecd-859b-9a3dbe7964aa', type: 'dewasa', thumbnails: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/af8361e6-11ff-4800-b996-f2d567a7e56d-1795702738677.pnghttps://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/af8361e6-11ff-4800-b996-f2d567a7e56d-1795702738877.png', description: "Pemateri : 🎙 Ustadzah Rabiatul Adawiah, S.Pd., C.P.S حفظها الله, ⁠Pewaris sanad Qiraah Hafs 'an Ashim, ⁠Pewaris sanad matan Tuhfatul Athfal dan kitab mutun ilmiyyah lainnya, ⁠Pengajar berpengalaman di ± 7 lembaga Al-Qur'an online & offline, ⁠Pemateri aktif pada dauroh Al-Qur'an dan pelatihan public speaking muslimah", rating: 4, created_at: formatDate('2026-11-26 14:19:00.018405+00'), views: 20, price: 35000, promoteText: ["Muslimah usia diatas 15 tahun", "Mendapat izin dari suami/orangtua", "Pemula dalam bacaan Al Qur'an", "Materi sistematis", "Menyelesaikan pembelajaran sampai selesai", "Memiliki aplikasi zoom", "Tidak untuk coba-coba"],
    packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
        ]
  },
  {name: "KELAS KHUSUS QOIDAH NURONIYAH", slug:'kelas-khusus-qoidah-nuroniyah', subcategory_id: '83c62071-ab45-4e85-80c2-ce875f37f1f9', type: 'dewasa', thumbnails: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/af8361e6-11ff-4800-b996-f2d567a7e56d-1795702738677.png', description: "Metode Qoidah Nuroniyah adalah salah satu metode pembelajaran Al Qur'an yang ditekankan untuk pemula. Metode ini tidak mengedepankan kecepatan tetapi lebih kepada penguasaan tajwid sejak awal.", rating: 4, created_at: formatDate('2026-11-26 14:19:00.018405+00'), views: 20, price: 125000, promoteText: ["Muslimah usia diatas 15 tahun", "Mendapat izin dari suami/orangtua", "Pemula dalam bacaan Al Qur'an", "Materi sistematis", "Menyelesaikan pembelajaran sampai selesai", "Memiliki aplikasi zoom", "Tidak untuk coba-coba"],
    packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
        ]
  },
  {name: `"Daurah Parenting : Remaja Butuh Didengar "Membangun Komunikasi yang Menguatkan, bukan Menghakimi"`, slug:'daurah-parenting-remaja-butuh-didengar', subcategory_id: 'dd52a298-033f-42a9-ab4a-d11a9c8f537c', type: 'dewasa', thumbnails: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/af8361e6-11ff-4800-b996-f2d567a7e56d-1795702738876.png', description: "Bersama Pemateri : 🎙 Kak Yogi Kusprayogi, M.Psi, Psikolog, ⁠Psikolog Klinis, ⁠Founder Usamah Edu, ⁠Yayasan Anak Muslim Ceria", rating: 4, created_at: formatDate('2026-11-27 18:09:16.5557+00'), views: 20, price: 35000, promoteText: ["✨ Sertifikat Elektronik"," ✨ Rekaman Materi","✨ Ilmu Yang Bermanfaat","✨ Ukhuwah Islamiyah","🔺Diskon 5k untuk Alumni seluruh dauroh RQA 🔺"],
    packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
        ]
  },
]

const reviews = { href: '#', average: 4, totalCount: 117 }

const _availableClass = [
    {
        title: "KELAS KHUSUS QOIDAH NURONIYAH",
        slug: 'tilawah-dan-tadabbur-al-quran-1256',
        type: 'Remaja dan Anak-Anak',
        description: "⁠Metode Qoidah Nuroniyah adalah salah satu metode pembelajaran Al Qur'an yang ditekankan untuk pemula. Metode ini tidak mengedepankan kecepatan tetapi lebih kepada penguasaan tajwid sejak awal."
        // . /nPERSYARATAN: /n
    // •⁠ ⁠Muslimah usia diatas 15 tahun ⁠Mendapat izin dari suami/orangtua
//   ⁠Pemula dalam bacaan Al Qur'an
// •⁠  ⁠Bersedia mematuhi peraturan Lembaga
// •⁠  ⁠Menyelesaikan pembelajaran sampai selesai
// •⁠  ⁠Memiliki aplikasi zoom
// •⁠  ⁠Tidak untuk coba-coba
,
        price: '15000',
        href: '#',
        breadcrumbs: [
            { id: 1, name: 'Men', href: '#' },
            { id: 2, name: 'Men', href: '#' },
            { id: 3, name: 'Clothing', href: '#' },
        ],
        images: [
            {
            src: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/Talaqqi.png',
            alt: 'Two each of gray, white, and black shirts laying flat.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
            alt: 'Model wearing plain black basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
            alt: 'Model wearing plain gray basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
            alt: 'Model wearing plain white basic tee.',
            },
        ],
        colors: [
            { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
            { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
            { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
        ],
        packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
            // { name: 'XS', is_stock: true },
            // { name: 'S', is_stock: true },
            // { name: 'M', is_stock: true },
            // { name: 'L', is_stock: true },
            // { name: 'XL', is_stock: true },
            // { name: '2XL', is_stock: true },
            // { name: '3XL', is_stock: true },
        ],
        // description:
        //     'Kelas At Tibyan Jilid 1 adalah kelas ',
            // The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.
        highlights: [
            'Kelas Materi Terstruktur',
            'Menggunakan Kitab At Tibyan',
            'Pertemuan tiga kali per pekan',
            'Online via zoom',
            // 'Ultra-soft 100% cotton',
        ],
        details:
            'Bersama Al Ustadzah Reza Hafidzhahullah',
        promoteText: ["Sisa Kuota 16 Thalibah", "Hanya tersedia 3 Kelas untuk program Tahsin", "Kelas Interaktif", "Materi sistematis"]},
    {
        title: "Tilawah dan Tadabbur Al Qur'an",
        slug: 'tilawah-dan-tadabbur-al-quran-1256',
        type: 'Remaja dan Anak-Anak',
        description: "Jadwal: Selasa, 12.30 wib bersama ustadzah pengampu Ustadzah Reza Hafidzahullah",
        price: '15000',
        href: '#',
        breadcrumbs: [
            { id: 1, name: 'Men', href: '#' },
            { id: 2, name: 'Men', href: '#' },
            { id: 3, name: 'Clothing', href: '#' },
        ],
        images: [
            {
            src: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/Talaqqi.png',
            alt: 'Two each of gray, white, and black shirts laying flat.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
            alt: 'Model wearing plain black basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
            alt: 'Model wearing plain gray basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
            alt: 'Model wearing plain white basic tee.',
            },
        ],
        colors: [
            { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
            { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
            { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
        ],
        packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
            // { name: 'XS', is_stock: true },
            // { name: 'S', is_stock: true },
            // { name: 'M', is_stock: true },
            // { name: 'L', is_stock: true },
            // { name: 'XL', is_stock: true },
            // { name: '2XL', is_stock: true },
            // { name: '3XL', is_stock: true },
        ],
        // description:
        //     'Kelas At Tibyan Jilid 1 adalah kelas ',
            // The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.
        highlights: [
            'Kelas Materi Terstruktur',
            'Menggunakan Kitab At Tibyan',
            'Pertemuan tiga kali per pekan',
            'Online via zoom',
            // 'Ultra-soft 100% cotton',
        ],
        details:
            'Bersama Al Ustadzah Reza Hafidzhahullah',
        promoteText: ["Sisa Kuota 16 Thalibah", "Hanya tersedia 3 Kelas untuk program Tahsin", "Kelas Interaktif", "Materi sistematis"]},
    {title: "Tadrib & Ahkam Tajwid", slug:'tadrib-tadabbur-ahkam-tajwid-1257', type: 'Dewasa', description: "Jadwal: Selasa, 12.30 wib bersama ustadzah pengampu Ustadzah Reza Hafidzahullah", promoteText: ["Sisa Kuota 16 Thalibah", "Hanya tersedia 3 Kelas untuk program Tahsin", "Kelas Interaktif", "Materi sistematis"],
        price: '35000',
        href: '#',
        breadcrumbs: [
            { id: 1, name: 'Men', href: '#' },
            { id: 2, name: 'Men', href: '#' },
            { id: 3, name: 'Clothing', href: '#' },
        ],
        images: [
            {
            src: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/Talaqqi.png',
            alt: 'Two each of gray, white, and black shirts laying flat.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg',
            alt: 'Two each of gray, white, and black shirts laying flat.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
            alt: 'Model wearing plain black basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
            alt: 'Model wearing plain gray basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
            alt: 'Model wearing plain white basic tee.',
            },
        ],
        colors: [
            { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
            { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
            { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
        ],
        packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
            // { name: 'XS', is_stock: true },
            // { name: 'S', is_stock: true },
            // { name: 'M', is_stock: true },
            // { name: 'L', is_stock: true },
            // { name: 'XL', is_stock: true },
            // { name: '2XL', is_stock: true },
            // { name: '3XL', is_stock: true },
        ],
        // description:
        //     'Kelas At Tibyan Jilid 1 adalah kelas ',
            // The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.
        highlights: [
            'Kelas Materi Terstruktur',
            'Menggunakan Kitab At Tibyan',
            'Pertemuan tiga kali per pekan',
            'Online via zoom',
            // 'Ultra-soft 100% cotton',
        ],
        details:
            'Bersama Al Ustadzah Reza Hafidzhahullah'
    },
    {title: "Aisar", type: 'Dewasa', slug:'aisar', description: "Jadwal: Selasa, 12.30 wib bersama ustadzah pengampu Ustadzah Reza Hafidzahullah", promoteText: ["Sisa Kuota 16 Thalibah", "Hanya tersedia 3 Kelas untuk program Tahsin", "Kelas Interaktif", "Materi sistematis"],
        price: '35000',
        href: '#',
        breadcrumbs: [
            { id: 1, name: 'Men', href: '#' },
            { id: 2, name: 'Men', href: '#' },
            { id: 3, name: 'Clothing', href: '#' },
        ],
        images: [
            {
            src: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/Talaqqi.png',
            // src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg',
            alt: 'Two each of gray, white, and black shirts laying flat.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
            alt: 'Model wearing plain black basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
            alt: 'Model wearing plain gray basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
            alt: 'Model wearing plain white basic tee.',
            },
        ],
        colors: [
            { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
            { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
            { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
        ],
        packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'3p', is_stock: true, additional_amount: -8000 },
            // { name: 'XS', is_stock: true },
            // { name: 'S', is_stock: true },
            // { name: 'M', is_stock: true },
            // { name: 'L', is_stock: true },
            // { name: 'XL', is_stock: true },
            // { name: '2XL', is_stock: true },
            // { name: '3XL', is_stock: true },
        ],
        // description:
        //     'Kelas At Tibyan Jilid 1 adalah kelas ',
            // The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.
        highlights: [
            'Kelas Materi Terstruktur',
            'Menggunakan Kitab At Tibyan',
            'Pertemuan tiga kali per pekan',
            'Online via zoom',
            // 'Ultra-soft 100% cotton',
        ],
        details:
            'Bersama Al Ustadzah Reza Hafidzhahullah',
    },
    {title: "Daurah/Kajian Ilmu Syar'i", slug: 'daurah-kajian-ilmu-syari', type: 'Dewasa', description: "Jadwal: Selasa, 12.30 wib bersama ustadzah pengampu Ustadzah Reza Hafidzahullah", promoteText: ["Sisa Kuota 16 Thalibah", "Hanya tersedia 3 Kelas untuk program Tahsin", "Kelas Interaktif", "Materi sistematis"],
        price: '35000',
        href: '#',
        breadcrumbs: [
            { id: 1, name: 'Men', href: '#' },
            { id: 2, name: 'Men', href: '#' },
            { id: 3, name: 'Clothing', href: '#' },
        ],
        images: [
            {
            src: 'https://dqninibrhfyreiclhile.supabase.co/storage/v1/object/public/backpage/products/Talaqqi.png',
            alt: 'Two each of gray, white, and black shirts laying flat.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg',
            alt: 'Model wearing plain black basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg',
            alt: 'Model wearing plain gray basic tee.',
            },
            {
            src: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg',
            alt: 'Model wearing plain white basic tee.',
            },
        ],
        colors: [
            { id: 'white', name: 'White', classes: 'bg-white checked:outline-gray-400' },
            { id: 'gray', name: 'Gray', classes: 'bg-gray-200 checked:outline-gray-400' },
            { id: 'black', name: 'Black', classes: 'bg-gray-900 checked:outline-gray-900' },
        ],
        packets: [
            { name: 'Satu Orang', code:'1p', is_stock: true, additional_amount: 0 },
            { name: 'Berdua', code:'2p', is_stock: true, additional_amount: -5000 },
            { name: 'Kelompok berLima', code:'5p', is_stock: true, additional_amount: -8000 },
            // { name: 'XS', is_stock: true },
            // { name: 'S', is_stock: true },
            // { name: 'M', is_stock: true },
            // { name: 'L', is_stock: true },
            // { name: 'XL', is_stock: true },
            // { name: '2XL', is_stock: true },
            // { name: '3XL', is_stock: true },
        ],
        // description:
        //     'Kelas At Tibyan Jilid 1 adalah kelas ',
            // The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options. Feeling adventurous? Put on a heather gray tee. Want to be a trendsetter? Try our exclusive colorway: "Black". Need to add an extra pop of color to your outfit? Our white tee has you covered.
        highlights: [
            'Kelas Materi Terstruktur',
            'Menggunakan Kitab At Tibyan',
            'Pertemuan tiga kali per pekan',
            'Online via zoom',
            // 'Ultra-soft 100% cotton',
        ],
        details:
            'Bersama Al Ustadzah Reza Hafidzhahullah'
    },
    // {title: "T", type: 'Remaja dan Anak-Anak', description: "Jadwal: Selasa, 12.30 wib bersama ustadzah pengampu Ustadzah Reza Hafidzahullah", promoteText: ["Sisa Kuota 16 Thalibah", "Hanya tersedia 3 Kelas untuk program Tahsin", "Kelas Interaktif", "Materi sistematis"]},
  ]
  const promo_codes = [
    {
        id: '1', code: 'DESEMBERCERIA', rules: { packet: '5p', category: 'white'}, discount_amount: '10', discount_nominal: 25000
    },
    {
        id: '2', code: 'DESEMBERMEMANFAATKANWAKTULUANGDENGANBAIK', rules: { packet: '5p', category: 'gray'}, discount_amount: '10', discount_nominal: 25000
    }
  ]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

const PAYMENT_URL = process.env.REACT_APP_SERVER_MODE === 'development'? process.env.REACT_APP_LOCAL_SERVER_URL : process.env.REACT_APP_PROD_SERVER_URL
const ORGZ_ID = process.env.REACT_APP_ORGZ_ID

export default function DetailClass() {
    const location = useLocation()
    const id = useParams().id

    const queries = useSearchParams()

    const {order_id, result } = queries

    // const id = location.pathname.split("/")[2]
    const [class_data, setClassData] = useState([])
    const [order_data, setOrderData] = useState({})
    const [modal_open, setModalOpen] = useState(false)
    const [form_order, setFormOrder] = useState({
        names: [],
        phone_number: '',
        packet: class_data?.packets?.length > 0? class_data?.packets[0].code : '1p' ,
        promo_code: '',
        discount: 0,
        total_price: class_data?.price,
        class_name: class_data?.name,
        class_id: id,
        admin_fee: 0
    })
    const [name, setName] = useState("")
    const [isValidPromoCode, setIsValidPromoCode] = useState(false)
    const [checkPromoMessage, setCheckPromoMessage] = useState('')
    const [checkPromoColor, setCheckPromoColor] = useState('[#14873e]')
    const [checkPromoIcon, setCheckPromoIcon] = useState(CheckCircleIcon)
    const [errorMessage, setErrorMessage] = useState('')
    const [snap, setSnap] = useState(window.snap || "")
    // const names, phone_number, packet, promo_code, discount, total_price, class_name
    const navigate = useNavigate()

    useEffect(() => {
        console.log('id', id)
        if(id){
            const data = availableClass.filter(i =>  i.slug == id)[0]
            // getProduct(id)
            setClassData(data)
            console.log(class_data)
        }

        if(order_id && result == 200){
            toast.success("Alhamdulillah, Pembayaran Anda terkonfirmasi berhasil!.")

            setTimeout(() => {
                navigate("/class/"+ id)

            }, 2000);
        }

        // if(modal_open)
        // console.log(modal_open)
        console.log('class_data', class_data, id, form_order.packet)
        // if(form_order.names){
        //     console.log('form_order', form_order)
        //     const new_names = form_order.names.map((name,key) => form_order.names.join(`${key+1}${name}%0A`))
        //     form_order.names = new_names
        // // setModalOpen(true)
        //     // window.location.href= ``
        // }
        // const new_names = form_order.names.map([name,key] => )
        console.log(form_order.names.join(", "))

    }, [id, class_data, form_order.names, form_order.packet, name, order_id, result])

    const getProduct = async (id) => {
        try {

            const {orgz_products, error } = await supabase.from('orgz_products')
                                                .select('*, orgz_product_packets(orgz_packets(code, name, is_stock))')
                                                .eq('slug', id)
                                                .eq('orgz_id', ORGZ_ID)
                                                .is('orgz_product_packets.deleted_at', null)
                                                .is('orgz_product_packets.orgz_packets.deleted_at', null)
                                                .is('deleted_at', null)


            if(orgz_products.length > 0 ){

                setClassData(orgz_products[0])

                console.log('class_data', class_data)
            }

        } catch (error) {
            toast.error("Failed, Failed to get product")

        }
    }

    const classNames = (...classes) => {
        return classes.filter(Boolean).join(' ')
    }

    const checkPromoCode = async () => {
        // || form_order.category == ''
        setIsValidPromoCode(false)
        setCheckPromoMessage('')
        setCheckPromoColor('')
        // setCheckPromoIcon('')
        const code = form_order.promo_code
        const includes = promo_codes.filter(promo_code => promo_code.rules.packet.includes(form_order.packet))
        console.log(form_order.packet, code, includes)
        if(form_order.packet === '' ){
            setIsValidPromoCode(false)
            setCheckPromoColor('[#ef4a44]')
            setCheckPromoIcon(XMarkIcon)
            setCheckPromoMessage(` Mohon pilih kategori kelas dan paket terlebih dahulu.`)
            // <XMarkIcon></XMarkIcon>,

        }
        // && promo_code.rules.includes(form_order.category)
        if(promo_codes.filter(promo_code => promo_code.code === code && promo_code.rules.packet.includes(form_order.packet)).length > 0){
            setIsValidPromoCode(true)
            setCheckPromoColor('[#14873e]')
            const promo_code = promo_codes.find(promo_code => promo_code.code == code)
            form_order.discount = promo_code.discount_amount
            form_order.total_price = class_data.price - promo_code.discount_nominal
            setCheckPromoMessage(` Kupon valid. Anda mendapat potongan sebesar ${form_order.discount}%.`)
            // setCheckPromoMessage(`Kupon valid. Anda mendapat potongan sebesar ${form_order.discount}%.`)

        }else{
            setIsValidPromoCode(false)
            setCheckPromoColor('[#ef4a44]')
            setCheckPromoIcon(XMarkIcon)
            setCheckPromoMessage(` Kupon tidak valid.`)
            // <XMarkIcon></XMarkIcon>,
        }
        console.log(code, isValidPromoCode, checkPromoMessage)

    }

    const handleNewNames = (newName) => {
        setErrorMessage('')
        console.log('name from handlenewnames', newName, form_order.names.length)
        if(newName && form_order.names.length < parseInt(form_order.packet.slice(0,1))){
            if(!form_order.names.find(value => value.toLowerCase() === newName.toLowerCase())){
                setFormOrder({...form_order, names: [...form_order.names, newName]})
            }else{
                setErrorMessage('Anda tidak dapat menambahkan nama yang sama')
            }

            // form_order.names.push(name)
        }else{
            setErrorMessage('Nama melebihi jumlah kuota.')

        }
            // setFormOrder(form_order => form_order.names.push(name))
        console.log('form_order', form_order)
    }
    const handleFormData = (name, value) => {
        setErrorMessage('')
        console.log('name', name,value)
        if(name){
            if(Array.isArray(form_order[name])){
                if(!form_order.names.find(_name => _name.toLowerCase() === value.toLowerCase())){
                    form_order[name].push(value)
                }else{
                    setErrorMessage('Anda tidak dapat menambahkan nama yang sama')
                }
                // setFormOrder()
            }else{
                setFormOrder(form_order => ({...form_order, [name]: value}))
                console.log('form_order', form_order)
                // form_order[name] = value
            }

        }
    }

    const handleRegist = () => {
        const new_names = form_order.names.map((name,key) => form_order.names.join(`${key+1}${name}%0A`))
        console.log(new_names)
        // setModalOpen(true)
        window.location.href= `https://api.whatsapp.com/send?phone=6285216527392&text=Assalamu%27alaikum%2C%20tim%20RQA%2C%20ana%20ingin%20mendaftar%20kelas%20-${form_order.class_name}-%20untuk%20paket%20-${form_order.packet}-%3A%0A${new_names}%0ANomor%20WA%3A%20-${form_order.phone_number}-%0AKode%20Promo%3A%20-${form_order.promo_code}-%20(-Rp-${form_order.discount}-)%20%0ATotal%20Bayar%3A%20-${form_order.total_price}-%0A%0AJazaakumullahu%20khayran.`
        // navigate(`https://api.whatsapp.com/send?phone=6285216527392&text=Assalamu%27alaikum%2C%20tim%20RQA%2C%20ana%20ingin%20mendaftar%20kelas%20-${class_name}-%20untuk%20paket%20-${packet}-%3A%0A${new_names}%0ANomor%20WA%3A%20-${phone_number}-%0ATotal%20Bayar%3A%20Rp-${total_price}-%0AJazaakumullahu%20khayran.`)
        // 1.%20Nama%201%0A2.%20Nama%202
    }

    const handlePay = async () => {
        console.log('form_order', form_order.names)
        const new_names = name? name : form_order.names.map((name,key) => form_order.names.join(`${key+1``}${name}%0A`))
        // const new_names = form_order.names.map((name,key) => form_order.names.join(`${key+1}${name}%0A`))
        // console.log('new_names', new_names, ORGZ_ID)
        form_order.names.push(name)

        const data = {
            total_price: form_order.total_price || class_data.price,
            participants: form_order.names,
            phone_number: form_order.phone_number,
            class_name: form_order.class_name,
            class_id: form_order.class_id,
            packet: form_order.packet,
            category: form_order.category,
            type: 'CLASS',
            amount: 1,
            discount: form_order.discount || 0,
            promo_code: form_order.promo_code,
            admin_fee: form_order.admin_fee
            // const { price, payment_method, va_number, full_name, class_name, packet, category } = req.body
        }

        console.log('data', data)
        try {
            await axios.post(`${PAYMENT_URL}/api/payments/request-invoices`, data, { headers: {
                OI: ORGZ_ID
            }})
                            .then(result => {
                                console.log('result', result.data.data.token)
                                if(result.status == 200){
                                    console.log(result.status)
                                    setFormOrder((form_order, key) => key==='name'? {...form_order, names: []} : {...form_order, [key]: ""})
                                    setName("")
                                    console.log('form_order:', form_order)

                                    setModalOpen(false)

                                    const payment_url = result.data.data.payment_url
                                    const payment_transaction_date = result.data.data.transaction_date
                                    // const payment_expired_at = result.data.data.expired_at

                                    snap.pay(result.data.data.token, {
                                        onSuccess: function(result){
                                            console.log('success');
                                            console.log(result);
                                            toast.success('Pembayaran Berhasil!, Anda akan mendapatkan ringkasan pembayaran')
                                            window.location.href= `https://api.whatsapp.com/send?phone=62${form_order.phone_number?.slice(1,form_order.phone_number.length)}&text=Bismillah%2C%20Alhamdulllah%20Anda%20sudah%20terdaftar%20di%20kelas%20-${form_order.class_name??class_data?.name}-%20untuk%20paket%20-${form_order.packet}-.%0APeserta%20Terdaftar%3A%0A${new_names}%0ANomor%20WA%3A%20-${form_order.phone_number}-%0AKode%20Promo%3A%20-${form_order.promo_code}-%20(-Rp-${form_order.discount}-)%20%0ATotal%20Bayar%3A%20-${form_order.total_price??class_data?.price}-%0A%0AJazaakumullahu%20khayran.`
                                            // window.location.href= `https://api.whatsapp.com/send?phone=${form_order.phone_number}&text=Assalamu%27alaikum%2C%20tim%20RQA%2C%20ana%20ingin%20mendaftar%20kelas%20-${form_order.class_name}-%20untuk%20paket%20-${form_order.packet}-%3A%0A${new_names}%0ANomor%20WA%3A%20-${form_order.phone_number}-%0AKode%20Promo%3A%20-${form_order.promo_code}-%20(-Rp-${form_order.discount}-)%20%0ATotal%20Bayar%3A%20-${form_order.total_price}-%0A%0AJazaakumullahu%20khayran.`
                                            // navigate('/order-history')
                                        },
                                        onPending: function(result){
                                            console.log('pending');console.log(result);
                                            // toast.info('Navigating to order history')
                                            window.location.href= `https://api.whatsapp.com/send?phone=62${form_order.phone_number?.slice(0,1)}&text=Bismillah%2C%20Jazaakumullahu%20khayran%20telah%20mendaftar%20di%20kelas%20-${form_order.class_name??class_data?.name}-%20untuk%20paket%20-${form_order.packet}-.%0ABerikut%20invoice%20pembayaran%20kelas%3A%0A%0A%3D%3DInvoice%3D%3D%0ATanggal%20Transaksi%3A%20-${formatDate(payment_transaction_date)}-%0APeserta%20Terdaftar%3A%0A${new_names}0ANomor%20WA%3A%20-${form_order.phone_number}-%0AKode%20Promo%3A%20-${form_order.promo_code}-%20(-Rp-${form_order.discount}-)%20%0A%0ATotal%20Bayar%3A%20-${form_order.total_price??class_data?.price}-%0AHalaman%20Pembayaran%3A%20-${payment_url}-%0A%0A!%3A%20Mohon%20lakukan%20pembayaran%20sebelum%20waktu%20tenggat%20yang%20tertera%20di%20halaman%20pembayaran.%0A%0AJazaakumullahu%20khayran.`
                                            // navigate('/order-history')
                                        },
                                        onError: function(result){
                                            console.log('error');console.log(result);
                                            toast.error('Error, Error request invoice')
                                        },
                                        onClose: function(){
                                        console.log('customer closed the popup without finishing the payment');

                                        window.location.reload()
                                        // navigate('/order-history')
                                        }
                                    })
                                    }
                                // }
                                    // navigate(result.data)

                            })
                            .catch(error => {
                                console.log(error)
                            })

        } catch (error) {
            console.log(error)
        }
        // https://api.whatsapp.com/send?phone=6285216527392&text=Assalamu%27alaikum%2C%20tim%20RQA%2C%20ana%20ingin%20mendaftar%20kelas%20-${form_order.class_name}-%20untuk%20paket%20-${form_order.packet}-%3A%0A${form_order.names}%0A%0ANomor%20WA%3A%20${form_order.phone_number}%0AKode%20Promo%3A%20${form_order.promo_code?form_order.promo_code`(${form_order.discount}%)`:'-'}%20%20%0ATotal%20Bayar%3A%20Rp${formatCurrency(form_order?.total_price, 'IDR')}%0A%0AJazaakumullahu%20khayran.
    }
  return (
    <>
        <Navbar transparent={false} />
        <main>
        <div className="bg-white mt-12">
        <div className="pt-6">
            {/* <nav aria-label="Breadcrumb">
            <ol role="list" className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
                {product.breadcrumbs.map((breadcrumb) => (
                <li key={breadcrumb.id}>
                    <div className="flex items-center">
                    <a href={breadcrumb.href} className="mr-2 text-sm font-medium text-gray-900">
                        {breadcrumb.name}
                    </a>
                    <svg
                        fill="currentColor"
                        width={16}
                        height={20}
                        viewBox="0 0 16 20"
                        aria-hidden="true"
                        className="h-5 w-4 text-gray-300"
                    >
                        <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                    </svg>
                    </div>
                </li>
                ))}
                <li className="text-sm">
                <a href={product.href} aria-current="page" className="font-medium text-gray-500 hover:text-gray-600">
                    {product.name}
                </a>
                </li>
            </ol>
            </nav> */}

            {/* Image gallery */}
            <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:max-w-7xl lg:grid-cols-2 lg:gap-8 lg:px-8">
                {/* lg:grid  */}
            {/* <img
                alt={product.images[0].alt}
                src={product.images[0].src}
                className="row-span-2 aspect-[3/4] size-full rounded-lg object-cover max-lg:hidden"
            /> */}
            <img
                // alt={class_data.thumbnail}
                src={class_data.thumbnails}
                className="w-full size-full rounded-lg object-cover max-lg:hidden"
                // col-start-2 aspect-[3/2]
            />
            {/* <img
                alt={product.images[2].alt}
                src={product.images[2].src}
                className="col-start-2 row-start-2 size-full rounded-lg object-cover max-lg:hidden"
            /> */}
            {/* <img
                alt={product.images[3].alt}
                src={product.images[3].src}
                className="row-span-2 aspect-[4/5] size-full object-cover sm:rounded-lg lg:aspect-[3/4]"
            /> */}
            </div>

            {/* Product info */}
            <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
            <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{class_data.name}</h1>
            </div>

            {/* Options */}
            <div className="mt-4 lg:row-span-3 lg:mt-0">
                <h2 className="sr-only">Product information</h2>
                <p className="text-3xl tracking-tight text-gray-900">{`${formatCurrency(class_data?.price, 'IDR')}`}</p>

                {/* Reviews */}
                <div className="mt-6">
                <h3 className="sr-only">Reviews</h3>
                <div className="flex items-center">
                    <div className="flex items-center">
                    {[0, 1, 2, 3, 4].map((rating) => (
                        <StarIcon
                        key={rating}
                        aria-hidden="true"
                        className={classNames(
                            reviews.average > rating ? 'text-gray-900' : 'text-gray-200',
                            'size-5 shrink-0',
                        )}
                        />
                    ))}
                    </div>
                    <p className="sr-only">{reviews.average} out of 5 stars</p>
                    <a href={reviews.href} className="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                    {reviews.totalCount} reviews
                    </a>
                </div>
                </div>

                <form className="mt-10">
                {/* Colors */}
                {/* <div>
                    <h3 className="text-sm font-medium text-gray-900">Color</h3>

                    <fieldset aria-label="Choose a color" className="mt-4">
                    <div className="flex items-center gap-x-3">
                        {class_data?.colors.map((color) => (
                        <div
                            key={color.id}
                            className="flex rounded-full outline outline-1 -outline-offset-1 outline-black/10"
                        >
                            <input
                                defaultValue={color.id}
                                defaultChecked={color === class_data?.colors[0]}
                                name="color"
                                aria-label={color.name}
                                onChange={(e) => handleFormData('category', e.target.value)}
                                className={classNames(
                                    color.classes,
                                    'size-8 appearance-none rounded-full forced-color-adjust-none checked:outline checked:outline-2 checked:outline-offset-2 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]',
                                )}
                            />
                        </div>
                        ))}
                    </div>
                    </fieldset>
                </div> */}

                {/* Sizes */}
                <div className="mt-10">
                    <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900">Paket</h3>
                    {/* <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        Size guide
                    </a> */}
                    </div>

                    <fieldset aria-label="Choose a size" className="mt-4">
                        <div className="grid grid-cols-4 gap-3">
                            {class_data?.packets?.length > 0 && class_data?.packets.map((packet) => (
                            <label
                                key={packet.code}
                                aria-label={packet.name}
                                className="group relative flex items-center justify-center rounded-md border border-gray-300 bg-white p-3 has-[:checked]:border-indigo-600 has-[:disabled]:border-gray-400 has-[:checked]:bg-indigo-600 has-[:disabled]:bg-gray-200 has-[:disabled]:opacity-25 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-indigo-600"
                            >
                                <input
                                    defaultValue={packet.code}
                                    defaultChecked={packet === class_data?.packets[0]}
                                    name="packet"
                                    type="radio"
                                    disabled={!packet.is_stock}
                                    onClick={() => handleFormData('packet', packet.code)}
                                    className="inset-0 checked:appearance-none appearance-none absolute disabled:cursor-not-allowed"
                                />
                                <span className="text-sm font-medium uppercase text-gray-900 group-has-[:checked]:text-white">
                                {packet.name}
                                </span>
                            </label>
                            ))}
                            {/* {class_data?.orgz_product_packets.map((packet) => (
                            <label
                                key={packet.orgz_packets.code}
                                aria-label={packet.orgz_packets.name}
                                className="group relative flex items-center justify-center rounded-md border border-gray-300 bg-white p-3 has-[:checked]:border-indigo-600 has-[:disabled]:border-gray-400 has-[:checked]:bg-indigo-600 has-[:disabled]:bg-gray-200 has-[:disabled]:opacity-25 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-indigo-600"
                            >
                                <input
                                    defaultValue={packet.orgz_packets.code}
                                    defaultChecked={packet.orgz_packets === class_data?.orgz_product_packets[0]}
                                    name="packet"
                                    type="radio"
                                    disabled={!packet.orgz_packets.is_stock}
                                    onClick={() => handleFormData('packet', packet.orgz_packets.code)}
                                    className="inset-0 checked:appearance-none appearance-none absolute disabled:cursor-not-allowed"
                                />
                                <span className="text-sm font-medium uppercase text-gray-900 group-has-[:checked]:text-white">
                                {packet.orgz_packets.name}
                                </span>
                            </label>
                            ))} */}
                        </div>
                    </fieldset>
                </div>

                {/* Coupon */}
                <div className="mt-10">
                    <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-gray-900">Kupon</h3>
                    {/* <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                        Size guide
                    </a> */}
                    </div>

                    <fieldset aria-label="Choose a size" className="mt-4">
                    <div className="flex justify-center">
                        {/* {class_data?.packets.map((packet) => ( */}
                        <label
                            className="group relative w-2/3 items-center justify-center rounded-md border border-gray-300 bg-white has-[:checked]:border-indigo-600 has-[:disabled]:border-gray-400 mr-3 has-[:checked]:bg-indigo-600 has-[:disabled]:bg-gray-200 has-[:disabled]:opacity-25 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-indigo-600"
                        >
                            <input
                            // defaultValue={packet.id}
                            // defaultChecked={packet === class_data?.packets[0]}
                                name="promo_code"
                                type="text"
                                // disabled={!packet.is_stock}
                                onChange={(e) => handleFormData('promo_code', e.target.value)}
                                className="block w-full rounded-md px-2 border-gray-200 absolute inset-0 appearance-none focus:outline focus:outline-0 disabled:cursor-not-allowed focus:ring-blue-400"
                            />
                            {/* <span className="text-sm font-medium uppercase text-gray-900 group-has-[:checked]:text-white">
                            {packet.name}
                            </span> */}

                        </label>

                            <button type='button' className='flex-grow w-1/3 text-white bg-blue-500 focus:bg-blue-500 rounded-md p-4 focus:ring-1 focus:ring-offset-2' onClick={() => checkPromoCode()} >Cek Kupon</button>
                        {/* <div className="mb-4"> */}
                            {/* <label htmlFor="promo_code" className="block mb-2.5 text-sm font-medium text-heading">No. Telepon (No WhatsApp Aktif)</label>
                            <input type="text" id="promo_code" onChange={(e) => handleFormData('category', e.target.value)} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="example@company.com" required /> */}

                        </div>
                            <span className={`flex py-2 items-center text-sm text-${checkPromoColor}`}>
                                {checkPromoMessage?
                                    isValidPromoCode ?
                                    (<CheckCircleIcon className='w-5'></CheckCircleIcon> )
                                    :
                                    (<FaRegCircleXmark className='w-5'></FaRegCircleXmark> )
                                : ''}
                                {checkPromoMessage}
                                 {/* {checkPromoMessage && }
                                 {checkPromoMessage} */}
                            </span>
                        {/* ))} */}
                    {/* </div> */}
                    </fieldset>
                </div>

                {/* Coupon */}
                <div className="mt-10">
                    <div className="flex items-center justify-between">
                        {form_order.promo_code && isValidPromoCode && (
                            <>
                            <p className='text-base'>
                                Harga
                            </p>
                            <p className='text-2xl'>
                                <p className='text-xl line-through'>
                                    {`${formatCurrency(class_data?.price, 'IDR')}`}
                                </p>
                                {`${formatCurrency(form_order?.total_price, 'IDR')}`}
                            </p>
                            </>
                        )}
                    </div>
                </div>


                <button
                    type="button"
                    data-modal-target="authentication-modal" data-modal-toggle="authentication-modal"
                    className="my-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 disabled:bg-gray-500 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    onClick={() => setModalOpen(true)}
                    disabled={form_order.packet === ''}

                >
                    Daftar Sekarang
                </button>
                </form>
            </div>
            {/* {modal_open && ( */}
            <Modal isOpen={modal_open} form_order={form_order} onClose={() => setModalOpen(false)} >
                {/* Coupon */}
                <div className="mt-2">
                    <div className="flex items-center justify-between">
                            <p className='text-sm font-medium'>
                                Paket
                            </p>
                            <p className='text-sm font-bold'>
                                {class_data.packets?.find(packet => packet.code === form_order.packet)?.name}
                            </p>
                    </div>
                </div>
                <form action="#" className="pt-4 md:pt-6">
                    {form_order.packet === '1p' && (
                        <div className="mb-4">
                            <label htmlFor="names" className="block mb-2.5 text-sm font-medium text-heading">Nama</label>
                            <input type="text" id="names" onChange={(e) => setName(e.target.value)} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Nama peserta" required />
                        </div>
                    )}
                    {/* // <div className="mb-4">
                        //     <label htmlFor="names" className="block mb-2.5 text-sm font-medium text-heading">Nama</label>
                        //     <input type="text" id="names" onChange={(e) => setFormOrder({names: [...form_order.names, e.target.value]})} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Nama peserta" required />
                        // </div> */}
                    {(form_order.packet === '2p' || form_order.packet === '5p') && (

                        // <div className='flex justify-center'>
                        <>
                            <MultiTextInput handleNewNames={handleNewNames} setName={setName} name={name} label='Nama' errorMessage={errorMessage}></MultiTextInput>
                        </>

                        // </div>

                    )}
                    {/* <input key={i} type='text' value={values[i]} onChange={(e) => handleInput(e,i) } /> */}
                    {/* inputs.push(); */}
                    <div className="mt-10">
                    {
                        form_order.names && form_order.names.length > 0 && (
                            <ul className='mb-8'>
                                {form_order.names.map ((name, key) => (
                                    <ol key={key+1} className='flex justify-between items-center rounded-md bg-green-200 text-xl border-green-100 mb-2 p-2 '>{key+1}. {name} <TrashIcon className='w-5 cursor-pointer' onClick={() => setFormOrder({...form_order, names : form_order.names.filter(value => value !== name)})}></TrashIcon> </ol>

                                ))}
                            </ul>
                        )
                    }

                    </div>
                    {/* names, phone_number, packet, promo_code, discount, total_price, class_name */}
                    <div className="mb-4">
                        <label htmlFor="phone_number" className="block mb-2.5 text-sm font-medium text-heading">No. Telepon (No WhatsApp Aktif)</label>
                        <input type="text" id="phone_number" onChange={(e) => handleFormData('phone_number', e.target.value)} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="08123456789" required />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="domicile" className="block mb-2.5 text-sm font-medium text-heading">Kota Domisili</label>
                        <select type="text" id="domicile" onChange={(e) => handleFormData('domicile', e.target.value)} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body">
                            <option value="005">Jepara </option>
                        </select>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="job" className="block mb-2.5 text-sm font-medium text-heading">Pekerjaan/Kegiatan</label>
                        <input type="text" id="job" onChange={(e) => handleFormData('job', e.target.value)} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="Swasta" required />
                    </div>
                    {/* Divider */}
                    <div className="border-b border-default">

                    </div>

                    <div className="mt-2">
                        <div className="flex items-center justify-between">
                            {form_order.promo_code && (
                                <>
                                <p className='text-sm font-medium'>
                                    Kode Promo
                                </p>
                                <p className='text-sm p-2 bg-green-400 rounded-md'>
                                    <CheckCircleIcon className='w-5 inline'></CheckCircleIcon> {form_order.promo_code}
                                </p>
                                </>
                            )}
                            {/* {form_order.promo_code && ( */}
                            {/* )}  */}
                        </div>
                    </div>
                    {/* Coupon */}
                    <div className="mt-2">
                        <div className="flex items-center justify-between">
                            <p className='text-sm'>
                                Diskon
                            </p>
                            <p className='text-base'>
                                {/* {promo_codes.find(promo_code => promo_code.code === form_order.promo_code)} */}
                                {form_order.promo_code? `${form_order.discount}%(Rp${promo_codes.find(promo_code => promo_code.code === form_order.promo_code).discount_nominal?.toLocaleString("id-ID")})` : '0%'}
                            </p>
                        </div>
                    </div>
                    {/* Coupon */}
                    <div className="mt-2">
                        <div className="flex items-center justify-between">
                            <p className='text-sm'>
                                Total Harga
                            </p>
                            <p className='text-2xl'>
                                {`${formatCurrency(class_data?.price, 'IDR')}`}
                            </p>
                        </div>
                    </div>
                    {/* <div className="mb-4">
                        <label htmlFor="discount" className="block mb-2.5 text-sm font-medium text-heading">No. Telepon (No WhatsApp Aktif)</label>
                        <input type="text" id="discount" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="example@company.com" required />
                    </div> */}
                    {/* <div>
                        <label htmlFor="password" className="block mb-2.5 text-sm font-medium text-heading">Your password</label>
                        <input type="password" id="password" className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder="•••••••••" required />
                    </div> */}
                    {/* <div className="flex items-start my-6">
                        <div className="flex items-center">
                            <input id="checkbox-remember" type="checkbox" value="" className="w-4 h-4 border border-default-medium rounded-xs bg-neutral-secondary-medium focus:ring-2 focus:ring-brand-soft"/>
                            <label for="checkbox-remember" className="ms-2 text-sm font-medium text-heading">Remember me</label>
                        </div>
                        <a href="#" className="ms-auto text-sm font-medium text-fg-brand hover:underline">Lost Password?</a>
                    </div> */}

                    {/* <a
                        href={`https://api.whatsapp.com/send?phone=6285216527392&text=Assalamu%27alaikum%2C%20tim%20RQA%2C%20ana%20ingin%20mendaftar%20kelas%20-${form_order.class_name}-%20untuk%20paket%20-${form_order.packet}-%3A%0A${form_order.names}%0A%0ANomor%20WA%3A%20${form_order.phone_number}%0AKode%20Promo%3A%20${form_order.promo_code?form_order.promo_code`(${form_order.discount}%)`:'-'}%20%20%0ATotal%20Bayar%3A%20Rp${formatCurrency(form_order?.total_price, 'IDR')}%0A%0AJazaakumullahu%20khayran.`}
                        className="block text-white text-center text-base bg-amber-600 box-border border border-transparent rounded-md my-3 hover:bg-amber-700 focus:ring-4 focus:ring-brand-medium shadow-xs leading-5 rounded-base font-medium px-4 py-2.5 focus:outline-none w-full mb-3">Daftar</a> */}
                        <button type='button' onClick={handlePay} className="block text-white text-center text-base bg-amber-600 box-border border border-transparent rounded-md my-3 hover:bg-amber-700 focus:ring-4 focus:ring-brand-medium shadow-xs leading-5 rounded-base font-medium px-4 py-2.5 focus:outline-none w-full mb-3">Bayar</button>
                    {/* <div className="text-sm font-medium text-bo dy">Not registered? <a href="#" className="text-fg-brand hover:underline">Create account</a></div> */}
                </form>
            </Modal>
                {/* // <button data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
                // Toggle modal
                // </button> */}
            {/* )} */}

            <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6">
                {/* Description and details */}
                <div>
                <h3 className="sr-only">Description</h3>

                    <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(class_data?.description) }} />;

                    {/* <div className="space-y-6">
                        <p className="text-base text-gray-900">{class_data?.description}</p>
                    </div> */}
                </div>

                <div className="mt-10">
                <h3 className="text-sm font-medium text-gray-900">Highlights</h3>

                <div className="mt-4">
                    <ul role="list" className="list-disc space-y-2 pl-4 text-sm">
                    {class_data?.promoteText?.map((highlight) => (
                        <li key={highlight} className="text-gray-400">
                        <span className="text-gray-600">{highlight}</span>
                        </li>
                    ))}
                    </ul>
                </div>
                </div>

                <div className="mt-10">
                <h2 className="text-sm font-medium text-gray-900">Details</h2>

                <div className="mt-4 space-y-6">
                    <p className="text-sm text-gray-600">{class_data?.details}</p>
                </div>
                </div>
            </div>
            </div>
        </div>
        </div>

        </main>
        <Footer />
    </>
  )
}
