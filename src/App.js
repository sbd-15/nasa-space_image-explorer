import React, { useState } from 'react';
import SearchBar from "./components/SearchBar";
import Gallery from "./components/Gallery";
import Modal from "./components/Modal";   
import "./App.css";


function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const fetchNASAData = async () => {
    if (!query.trim()){
      setError("Search field cannot be empty.");
      return;
    }
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const response = await fetch(`https://images-api.nasa.gov/search?q=${query}&media_type=image`);

      const data = await response.json();
      const items = data.collection.items;

      if (!items || items.length === 0){
        setError("No images found.");
      }else{
        const extracted = items.slice(0,50).map((item) => ({
          img: item.links?.[0]?.href || null,
          title: item.data[0].title,
          desc: item.data[0].description,
        }));
        setResults(extracted);
      }
    }catch (err){
      setError("Failed to connect to NASA API.");
    }
    setLoading(false);

  };



  return (
  <div className="app-container">

    <h1 className="title">NASA Space Image Explorer</h1>

    <SearchBar 
      setQuery={setQuery} 
      fetchNASAData={fetchNASAData} 
    />

    <Gallery 
      loading={loading} 
      error={error} 
      results={results}
      setSelectedItem={setSelectedItem}
      setShowModal={setShowModal}
    />

    {showModal && (
      <Modal 
        item={selectedItem} 
        setShowModal={setShowModal}
      />
    )}

  </div>
);

}
export default App;
