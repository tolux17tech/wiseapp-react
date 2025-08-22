import { useParams, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";

function Map() {
const [searchParams, setSearhParams]= useSearchParams();

const {id}=useParams();

const lat=searchParams.get('lat')
const lng=searchParams.get('lng')

  return <div className={styles.mapContainer}>
    <h1>Position</h1>
    <h1>Lat {lat}</h1>
    <h1>Lng {lng}</h1>
    <h1>ID {id}</h1>
  </div>;
}

export default Map;
