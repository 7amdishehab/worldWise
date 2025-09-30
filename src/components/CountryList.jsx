import styles from "./CountryList.module.css";
import Spinner from "./Spinner";
import Message from "./Message";
import CountryItem from "./CountryItem";
import useCities from "../hooks/useCities";

function CountryList() {
  const { cities, isLoading } = useCities();
  

  const countries = cities.reduce((arr, city) => {
    if (arr.some((el) => el.countryName === city.country)) return arr;
    return [...arr, { countryName: city.country, emoji: city.emoji }];
  }, []);

  if (isLoading) return <Spinner />;
  if (!countries || countries.length === 0)
    return <Message message="Add your first city by clicking on the map." />;

  return (
    <ul className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem key={country.countryName} country={country} />
      ))}
    </ul>
  );
}

export default CountryList;
