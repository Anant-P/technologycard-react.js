// Write your code here.
import './index.css'

const Card = props => {
  const {card} = props
  const {title, description, imgUrl, className} = card

  return (
    <li className={`card ${className}`}>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="img-box">
        <img src={imgUrl} alt={title} />
      </div>
    </li>
  )
}

export default Card
