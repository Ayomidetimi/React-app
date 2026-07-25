import React from 'react';
import './Form.css';

const Item = ({ item }) => {
    return (
        <div className="item">
            <p><strong>Name:</strong> {item.name} {item.surname}</p>
            <p><strong>Email:</strong> {item.email}</p>
            <p><strong>Enquiry:</strong> {item.enquiry}</p>
        </div>
    );
};

export default Item;