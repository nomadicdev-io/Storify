import { Database } from "bun:sqlite";
import countries from "../resources/country.json";

const db = new Database("db.sqlite");

db.run("PRAGMA journal_mode = WAL;");

db.run(`
    CREATE TABLE IF NOT EXISTS countries (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      name      TEXT    NOT NULL,
      capital   TEXT    NOT NULL,
      continent TEXT    NOT NULL,
      population INTEGER NOT NULL,
      currency  TEXT    NOT NULL,
      official_languages TEXT    NOT NULL,
      phone_code TEXT    NOT NULL,
      flag TEXT    NOT NULL,
      iso TEXT    NOT NULL UNIQUE
    )
`);

const countriesList = db.query(`SELECT * FROM countries`).all()

if(countriesList.length === 0) {
    const insertCountries = db.prepare(`
        INSERT INTO countries (
            name, capital, continent, population, currency, official_languages, phone_code, flag, iso
        ) VALUES (
            $name, $capital, $continent, $population, $currency, $officialLanguages, $phone_code, $flag, $iso
        )
    `)
    await Promise.all(countries.map(async (item) => {
        insertCountries.run({
            $name: item.name,
            $capital: item.capital,
            $continent: item.continent,
            $population: item.population,
            $currency: item.currency.code,
            $officialLanguages: item.officialLanguages,
            $phone_code: item.phoneCode,
            $flag: item.flag,
            $iso: item.iso
        })
    }))
}



export default db;