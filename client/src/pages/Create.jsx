import Form from '../components/Form'
import axios from "axios";
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const Create = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: ""
    })
    const onSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.post("http://localhost:3002/api/user", formData);
            setFormData({
                name: "",
                email: "",
                age: ""
            })
            navigate("/");
        }
        catch (err) {
            console.log(err.response?.data?.message || err.message);
        }
    }

    return (
        <div>
            <Form onSubmit={onSubmit} formData={formData} setFormData={setFormData} />
        </div>
    )
}

export default Create;