import React from 'react';
import ImageCard from "./ImageCard";


const Gallery = ({ loading, error, results, setSelectedItem, setShowModal }) => {

    if(loading)
        return <p className="loading-text">Loading NASA images...</p>;
    if (error){
        return <p className="error-text">{error}</p>;
    }
    return (
        <div className = "gallery-grid">
            {results.length === 0 ? (
                <p className= "placeholder-text">Discover the unknown - start searching.</p>
            ) : (
                results.map((item, index) => (
                    <ImageCard key={index} img = {item.img} title={item.title} desc={item.desc} onClick={() => {setSelectedItem(item); setShowModal(true);}}></ImageCard>
                ))
            )}
            

        </div>
    );
};

export default Gallery;