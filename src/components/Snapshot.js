import Link from "next/link";
import SnapShotter from '../js';

// import boot from 'bootstrap';
import SearchBox from '../components/SearchBox';
const Snapshot = () => {
  return (
    <section id="snapshot" style={{"marginTop": "111px"}}>
      {/* About Shortcode */}
      <div className="fn_cs_about">
      
            <h3 className="fn__maintitle" data-text="Cat Revolution">
              Cat Revolution
            </h3>
           
           <SnapShotter />
        
      </div>
    
    </section>
  );
};
export default Snapshot;
