
const Card = (props) => {
  return (
    <div>
        Hello Programmer :{props.name} you are {props.status}
        {props.children}
    </div>
  )
}

export default Card