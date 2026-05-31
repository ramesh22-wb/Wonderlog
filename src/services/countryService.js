const COUNTRIES_API = 'https://restcountries.com/v3.1';

const FIELDS = 'name,cca3,region,area,population,flags,capital,languages,currencies';

export const countryService = {
  async getAllCountries() {
    try {
      const response = await fetch(`${COUNTRIES_API}/all?fields=${FIELDS}`);
      if (!response.ok) throw new Error('Failed to fetch countries');
      return await response.json();
    } catch (error) {
      console.error('Error fetching countries:', error);
      throw error;
    }
  },

  async getCountryByCode(code) {
    try {
      const response = await fetch(`${COUNTRIES_API}/alpha/${code}?fields=${FIELDS}`);
      if (!response.ok) throw new Error('Country not found');
      return await response.json();
    } catch (error) {
      console.error('Error fetching country:', error);
      throw error;
    }
  }
};
