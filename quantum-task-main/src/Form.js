import React from 'react';
import { useState } from 'react';
import './Form.css';

const Form = ({ addItem }) => {
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [enquiry, setEnquiry] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        const newEntry = { name, surname, email, enquiry };
        addItem(newEntry); 

        setName("");
        setSurname("");
        setEmail("");
        setEnquiry("");

    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Name:</label>
                <input  type="text" id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
                <label htmlFor="surname">Surname:</label>
                <input type="text" id="surname" name="surname" value={surname} onChange={(e) => setSurname(e.target.value)} />
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
                <label htmlFor="enquiry">Enquiry:</label>
                <textarea id="enquiry" name="enquiry" rows="4" cols="50" value={enquiry} onChange={(e) => setEnquiry(e.target.value)}></textarea>
            </div>
            <button type="submit" onSubmit={handleSubmit} >SUBMIT</button>
        </form>
    );
};

export default Form;