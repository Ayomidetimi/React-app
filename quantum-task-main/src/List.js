import React from 'react';
import Item from './Item';
import './Form.css';

const List = ({ items }) => {
    return (
        <div className="list">
            {items.map((item, index) => (
                <Item key={index} item={item} />
            ))}
        </div>
    );
};

export default List;