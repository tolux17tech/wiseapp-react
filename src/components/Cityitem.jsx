import React from 'react'
import styles from './Cityitem.module.css'
import { Link } from 'react-router-dom';

export default function Cityitem({city}) {
    const {cityName, emoji, date, id, position}=city;
    const {lng,lat}=position;

    return (
    <li>
        <Link to={`${id}?lat=${lat}&lng=${lng}`} className={styles.cityItem}>
        <span className={styles.emoji}>{emoji}</span>
        <h3 className={styles.name}>{cityName}</h3>
        <time className={styles.date}>{new Date(date).toLocaleDateString()}</time>
        <button className={styles.deleteBtn}>&times;</button>
        </Link>
    </li>
  )
}
