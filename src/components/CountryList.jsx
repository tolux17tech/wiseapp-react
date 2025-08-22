import CountryItem from './CountryItem';
import styles from './CountryList.module.css'
import Message from './Message';

export default function CountryList({isLoading, cities}) {
  if(isLoading) return <Spinner/>
    if(!cities?.length){
        const message="Welcome to the Wise App,Please choose a country to get started";
        return <Message message={message}></Message>
    }
    const countries=cities.reduce((arr, city)=>{
        if(!arr.map(el=>el.country).includes(city.country)){
            return [...arr, {country: city.country, emoji:city.emoji}]
        }
        else{
            return arr;
        }
    },[])

    console.log(countries);
  return (
    <ul className={styles.countryList}>
        {
            countries.map(country=><CountryItem country={country} key={country.country}></CountryItem>)
        }
    </ul>
  )
}
