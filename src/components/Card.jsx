import { Bookmark } from 'lucide-react';

const Card = ({props}) => {
    

    return (
    <div className='card'>
      <div className="top">
        <img src={props.imgUrl} alt="logo" />
        <button>Save <Bookmark size={12}/></button>
      </div>
      <div className="center">
        <div className='firstLine'>
            <h3>{props.organization}</h3> 
            <p>{props.postedAt}</p>
        </div>
        <div className='position'>
            <h2>{props.position}</h2>
        </div>        
        <div className='tags'>
            {props.tags && props.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
            ))}
        </div>
        
      </div>
      <div className="bottom">
        <span>
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
        </span>
        <button id='apply-now'>Apply Now</button>
      </div>
    </ div>
    )
}

export default Card