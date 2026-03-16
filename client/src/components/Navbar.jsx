import { Link } from "react-router-dom"

const Navbar = () => {
    return (
        <div className='bg-black'>
            <div className='container mx-auto text-lg  flex justify-between items-center px-6 py-3'>
                <Link to="/" className="text-lg text-white font-medium">SIMPLE CRUD</Link>
                <Link to="/create" className="flex items-center px-3 py-1.5 bg-green-600 text-white border border-green-500 rounded-md font-medium">
                    Add
                </Link>
            </div>
        </div>

    )
}

export default Navbar