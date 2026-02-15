
import Card from "./components/Card"
const App = () => {
  return (
    <div>
        <Card name="Itview" status="Active">
             <p>This is programmer card </p>
             <p>Its describe the information about programmer</p>
        </Card>
        <Card name="Abcd" status="Inactive">
            <p>This is second programmer</p>
        </Card>
        <Card name="Lmn" status="active" children="This is third programmer">
          
        </Card>
    </div>
  )
}

export default App