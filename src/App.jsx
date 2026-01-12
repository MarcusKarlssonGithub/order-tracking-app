import {useState, useEffect} from 'react';
function App() {
  
  const [list, setList] = useState([]);
  useEffect(() => {
    fetch("https://my.api.mockaroo.com/orders.json?key=e49e6840")
    .then(response => response.json())
    .then(data => setList(data))
    .catch(error => console.error("Error fetching data:", error));
  },[]);

  
  let rows = list.map((item) => (
    <tr key={item.id}>
      <td>{item.id}</td>
      <td>{item.eta}</td>
      <td>{item.status}</td>
      <td>{item.parcel_id}</td>
      <td>{item.sender}</td>
      <td>{item.last_updated}</td>  
    </tr>
  ));

  return (
    <table border="2">
      <thead>
        <tr>
          <th><h1>Current orders</h1></th>
          
        </tr>
        <tr>
          <th>Id</th>
          <th>ETA</th>
          <th>Status</th>
          <th>Parcel ID</th>
          <th>Sender</th>
          <th>Last updated</th>
        </tr>
      </thead>
      <tbody>
        {rows}
      </tbody>
    </table>
  );
}

export default App;
