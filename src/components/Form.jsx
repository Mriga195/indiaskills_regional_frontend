import { useState } from "react";
import "./Form.css"

const formData = []

const Form = () => {
    const [data, setData] = useState({
        Name: "",
        Email: "",
        Mobile: "",
        City: ""
    })

    const handleChange = (e) => {
        const {name, value} = e.target;

        setData({
            ...data,
            [name]: value
        })

    }

    const handleSubmit = (e) => {
        e.preventDefault()

        formData.push(data)

        console.log(formData)


        setData({
        Name: "",
        Email: "",
        Mobile: "",
        City: ""
    })
    }

    return (
        <form action="" className="form bg-white p-12 rounded-[3rem] shadow-xl border border-slate-100 flex flex-col " onSubmit={handleSubmit}>
            <div className="field ">
            <label htmlFor="name" className="Name text-2xl font-bold mb-4">Name</label>
            <input type="text" name="Name" value={data.Name} onChange={handleChange}/>
            </div>

            <div className="field">
            <label htmlFor="email" className="Email text-2xl font-bold mb-4">Email</label>
            <input type="text" name="Email"  value={data.Email}  onChange={handleChange}/>
            </div>

            <div className="field">
            <label htmlFor="mobile" className="Mobile text-2xl font-bold mb-4">Mobile</label>
            <input type="text" name="Mobile"  value={data.Mobile}  onChange={handleChange}/>
            </div>

            <div className="field">
            <label htmlFor="city" className="City text-2xl font-bold mb-4">City</label>
            <input type="text" name="City"  value={data.City}  onChange={handleChange}/>
            </div>


            <button className="mt-auto w-full py-4 rounded-2xl bg-slate-100 font-bold hover:bg-green-600 hover:text-white transition-all hover:bg-green-600">Submit</button>
        </form>
    )
}

export default Form;