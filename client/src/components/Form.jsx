const Form = ({ onSubmit, formData, setFormData }) => {

    const onChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    return (
        <div className="max-w-md mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl border border-gray-100 transition-all hover:shadow-2xl">

            <div className="mb-8 text-center">

            </div>

            <form onSubmit={onSubmit} className="space-y-6">

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Full Name</label>
                    <input
                        type="text"
                        placeholder="Name"
                        name="name"
                        value={formData.name}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 placeholder:text-gray-400"
                        onChange={onChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Email Address</label>
                    <input
                        type="email"
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 placeholder:text-gray-400"
                        onChange={onChange}
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2 ml-1">Age</label>
                    <input
                        type="number"
                        placeholder="Age"
                        name="age"
                        value={formData.age}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-200 placeholder:text-gray-400"
                        onChange={onChange}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-4 bg-linear-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg hover:from-blue-700 hover:to-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-4"
                > Submit
                </button>
            </form>
        </div>
    )
}

export default Form