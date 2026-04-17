"use client"
import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import { FaStar } from 'react-icons/fa'

const FoodsPages = () => {

    const [food, setFood] = useState([])       
    const [loading, setLoading] = useState(false)
    const [searchInp, setsearchInp] = useState('')

    const [searching, setsearching] = useState('')
    const [category, setcategory] = useState('')
    

    const fetchFood = async(category='',search='') => {
        
        setLoading(true)
        const res=await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/foods?category=${category}&search=${search}`)
        const data=await res.json()
        setFood(data.data)
        setLoading(false)
    }

    useEffect(() => {
        fetchFood(category,searching)
    }, [searching,category])

    // 🔍 Search
    const handlerSearch = () => {
        setsearching(searchInp)
    }

    // 🧾 Category Filter
    const handlerFilter = (e) => {
        const value=e.target.value
        setcategory(value)
    }

    if (loading) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <span className="loading loading-spinner text-error scale-150"></span>
            </div>
        )
    }

    return (
        <div className='max-w-7xl mx-auto p-10'>
            <h1 className='text-4xl font-bold text-center mb-10'>🍴 Our Foods</h1>

            {/* Search + Filter */}
            <div className="flex flex-col md:flex-row gap-4 justify-between mb-10">
                <input
                    type="text"
                    value={searchInp}
                    onChange={e => setsearchInp(e.target.value)}
                    placeholder="Search food..."
                    className="input input-bordered w-full md:w-1/3 outline-hidden"
                />

                <button
                    onClick={handlerSearch}
                    className="btn bg-emerald-600 text-white hover:bg-emerald-700">
                    Search
                </button>

                <select
                    className="select select-bordered w-full md:w-1/4 outline-hidden"
                    value={category}
                    onChange={handlerFilter}>
                    <option value="">All Categories</option>
                    <option value="burger">Burger</option>
                    <option value="beverage">Shake</option>
                    <option value="biriyani">biriyani</option>
                    <option value="dish">dish</option>
                    <option value="Soup">Soup</option>
                </select>
            </div>

            {/* Cards */}
            <div className='grid md:grid-cols-3 gap-8'>
                {food.map(item => (
                    <div
                        key={item.id}
                        className='rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:-translate-y-2'
                    >
                        <Image
                            src={item.image_link}
                            alt={item.dish_name}
                            width={150}
                            height={200}
                            className='h-90 w-auto object-cover'
                        />

                        <div className='p-5 space-y-3'>
                            <h2 className='text-2xl font-bold'>{item.dish_name}</h2>
                            <p className='text-gray-500'>{item.category}</p>

                            <div className='flex justify-between items-center'>
                                <p className='text-emerald-600 font-bold text-xl'>
                                    ৳ {item.price}
                                </p>

                                <div className='flex items-center gap-1 text-amber-400'>
                                    <FaStar />
                                    <span className='text-black font-semibold'>
                                        {item.rating}
                                    </span>
                                </div>
                            </div>

                            <button className='w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition'>
                                Order Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FoodsPages