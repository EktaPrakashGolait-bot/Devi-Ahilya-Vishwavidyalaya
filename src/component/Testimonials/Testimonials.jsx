import React, { useRef } from "react";
import "./Testimonials.css";
import next_icon from "../../assets/next_icon.png";
import back_icon from "../../assets/back_icon.png";
import user_icon1 from "../../assets/user_icon1.png";
import user_icon2 from "../../assets/user_icon2.jpg";
import user_icon3 from "../../assets/user_icon3.jpg";
import user_icon4 from "../../assets/user_icon4.jpg";
import user_icon5 from "../../assets/user_icon5.png";

// 
const Testimonials = () => {
  const slider = useRef();
  const tx = useRef(0);

  const slideForward = () => {
    if (tx.current > -50) {
      tx.current -= 40;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  };

  const slideBackward = () => {
    if (tx.current < 0) {
      tx.current += 20;
    }
    slider.current.style.transform = `translateX(${tx.current}%)`;
  };

  return (
    <div className="testimonials">
      <img src={next_icon} alt="" className="next-btn" onClick={slideForward} />
      <img src={back_icon} alt="" className="back-btn" onClick={slideBackward}/>      
      <div className="slider">
      <ul ref={slider}>
        <li>
          <div className="slide">
            <div className="User-Info">
              <img src={user_icon1} alt="" />
              <div>
                <h3>Ava Abraham</h3>
                <span>Devi Ahilya Vishwavidyalaya,India</span>
              </div>
            </div>
            <p>
             Devi Ahilya Vishwavidyalaya (DAVV) generally highlight its strong 
             academics with supportive faculty, good infrastructure including
              large campuses.
            </p>
          </div>
        </li>
      
        <li>
          <div className="slide">
            <div className="User-Info">
              <img src={user_icon2} alt="" />
              <div>
                <h3>Merry Jons</h3>
                <span>Devi Ahilya Vishwavidyalaya,India</span>
              </div>
            </div>
            <p>
               Devi Ahilya Vishwavidyalaya (DAVV) generally highlight its strong
                academics with supportive faculty, good infrastructure including
                 large campuses.
            </p>
          </div>
        </li>
      
        <li>
          <div className="slide">
            <div className="User-Info">
              <img src={user_icon3} alt="" />
              <div>
                <h3>Sophia Khanekaha</h3>
                <span>Devi Ahilya Vishwavidyalaya,India</span>
              </div>
            </div>
            <p>
               Devi Ahilya Vishwavidyalaya (DAVV) generally highlight its strong
                academics with supportive faculty, good infrastructure including
                 large campuses. 
            </p>
          </div>
        </li>
      
        <li>
          <div className="slide">
            <div className="User-Info">
              <img src={user_icon4} alt="" />
              <div>
                <h3>Olivia Neck</h3>
                <span>Devi Ahilya Vishwavidyalaya,India</span>
              </div>
            </div>
            <p>
              Devi Ahilya Vishwavidyalaya (DAVV) generally highlight its strong academics
               with supportive faculty, good infrastructure including large campuses.
          
          </p>
          </div>
        </li>
     
        <li>
          <div className="slide">
            <div className="User-Info">
              <img src={user_icon5} alt="" />
              <div>
                <h3>Amelia Kaif </h3>
                <span>Devi Ahilya Vishwavidyalaya,India</span>
              </div>
            </div>
            <p>              
              Devi Ahilya Vishwavidyalaya (DAVV) generally highlight its strong
              academics with supportive faculty, good infrastructure including large
              campuses.</p>
            </div>
        </li>
      </ul>
      </div>
    </div>
  );
};

export default Testimonials;
