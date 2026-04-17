import Link from 'next/link'
import React from 'react'

const Navbar = () => {
    const link = <>
        <li><Link href={'/food'}>foods</Link></li>
    </>
    return (
        <div>
            <div className="max-lg:collapse bg-base-200 shadow-sm w-full rounded-md">
                <div className="collapse-title navbar">
                    <div className="navbar-start">
                        <button className="btn btn-ghost text-xl">Foods</button>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1">
                            {link}
                        </ul>
                    </div>
                    <div className="navbar-end">
                        <input type="text" placeholder="Search" className="input input-bordered outline-hidden w-64 lg:w-auto" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar
