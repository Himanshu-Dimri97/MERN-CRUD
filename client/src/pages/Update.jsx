import { useState } from "react"
import Form from "../components/Form"
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const Update = () => {
    const navigate = useNavigate();

    const { id } = useParams();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: ""
    });

    const fetchUser = async () => {
        try {
            const user = await axios(`http://localhost:3002/api/users/${id}`);
            setFormData(user.data);
        }
        catch (err) {
            console.log(err?.response?.data?.message || err.message);
        }
    }

    useState(() => {
        fetchUser();
    }, [])

    const onSubmit = async (e) => {
        e.preventDefault()
        try {
            const res = await axios.put(`http://localhost:3002/api/user/${id}`, formData);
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
            <Form formData={formData} setFormData={setFormData} onSubmit={onSubmit} />
        </div>
    )
}

export default Update