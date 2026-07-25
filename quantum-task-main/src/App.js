import { useState, useEffect } from 'react';
import Form from './Form.js';
import Item from './Item.js';
import List from './List.js';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        const formatted = data.map((user) => ({
          name: user.name,
          surname: "",
          email: user.email,
          enquiry: "Sample data from API"
        }));
        setItems(formatted);
        setLoading(false);
      });
  }, []);

  function addItem(newItem) {
    setItems([...items, newItem]);
  }

  return (
    <div className="App">
      <main>
        <Form addItem={addItem} />
        {loading ? <p>Loading...</p> : <List items={items} />}
      </main>
    </div>
  );
}

export default App;
