import React, { useState, useEffect } from "react";
import "../component/css/blog.css";

function Blog() {
  const [temples, setTemples] = useState([]);

  useEffect(() => {
    const templeData = [
      { 
        id: 1, 
        name: "Meenakshi Amman Temple - Madurai", 
        desc: "A historic Hindu temple dedicated to Goddess Meenakshi and Lord Sundareswarar.", 
        img: "https://th.bing.com/th/id/R.dba823ecfc97948d3fa66071cd309e19?rik=T0%2b7HSxQBp1hng&riu=http%3a%2f%2fwww.findmytemple.com%2fimages%2fArticle_Images%2fT246_madurai_meenatchi_amman_temple2.png&ehk=f4NrY3aqApLVICLYqHngBJGtVROTOM6WeZhifPeRb6E%3d&risl=1&pid=ImgRaw&r=0"
      },
      { 
        id: 2, 
        name: "Brihadeeswarar Temple - Thanjavur", 
        desc: "A UNESCO World Heritage site built by Raja Raja Chola I in the 11th century.", 
        img: "https://www.tripvaani.com/wp-content/uploads/2020/05/Temple-Tower.jpg"
      },
      { 
        id: 3, 
        name: "Ramanathaswamy Temple - Rameswaram", 
        desc: "Famous for its longest temple corridor and sacred Jyotirlinga shrine.", 
        img: "https://i.pinimg.com/originals/2a/dc/73/2adc73313f4b38ab132971ed3a33c4cc.jpg"
      }
    ];
    setTemples(templeData);
  }, []);

  return (
    <section className="blogs" id="blogs">
      <h2>Famous Temples</h2>
      <div className="blog-list">
        {temples.map((temple) => (
          <div key={temple.id} className="blog-card">
            <img src={temple.img} alt={temple.name} className="blog-img" />
            <h3>{temple.name}</h3>
            <p>{temple.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
