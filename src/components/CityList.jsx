
import Cityitem from './Cityitem';
import styles from './CityList.module.css';
import Message from './Message';
import Spinner from './Spinner';

export default function CityList({isLoading, cities}) {
    if(isLoading) return <Spinner/>
    if(!cities?.length){
        const message="Welcome to the Wise App,Please choose a city to get started";
        return <Message message={message}></Message>
    }
  return (
    <ul className={styles.cityList}>
        {
            cities.map(city=><Cityitem city={city} key={city.id}></Cityitem>)
        }
    </ul>
  )
}
