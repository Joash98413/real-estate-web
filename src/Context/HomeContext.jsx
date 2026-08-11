import React, { createContext, useContext, useMemo, useState } from 'react';
import { properties as defaultProperties } from '../data';

export const HomeContext = createContext(null);

export function HomeContextProvider({ children }) {
  const [allHomes] = useState(defaultProperties);
  const [searchFilters, setSearchFilters] = useState({
    query: '',
    location: 'default',
    country: 'default',
    propertyType: 'default',
    bedrooms: 'default',
    priceRange: 'default',
  });

  const homes = useMemo(() => {
    return allHomes.filter((home) => {
      if (searchFilters.query?.trim()) {
        const query = searchFilters.query.trim().toLowerCase();
        const combinedText = [
          home.title,
          home.address,
          home.description,
          home.location,
          home.country,
          home.type,
          ...(home.tags || []),
        ]
          .join(' ')
          .toLowerCase();

        if (!combinedText.includes(query)) {
          return false;
        }
      }

      if (searchFilters.location !== 'default' && home.location !== searchFilters.location) {
        return false;
      }

      if (searchFilters.country !== 'default' && home.country !== searchFilters.country) {
        return false;
      }

      if (searchFilters.propertyType !== 'default' && home.type !== searchFilters.propertyType) {
        return false;
      }

      if (searchFilters.bedrooms !== 'default') {
        if (searchFilters.bedrooms === '4+') {
          if (home.bedrooms < 4) return false;
        } else if (home.bedrooms !== Number(searchFilters.bedrooms)) {
          return false;
        }
      }

      if (searchFilters.priceRange !== 'default') {
        const price = home.price;
        const range = searchFilters.priceRange;

        if (range.endsWith('+')) {
          const min = Number(range.replace('+', ''));
          return price >= min;
        }

        const [min, max] = range.split('-').map(Number);
        return price >= min && price <= max;
      }

      return true;
    });
  }, [allHomes, searchFilters]);

  const value = useMemo(
    () => ({ allHomes, homes, searchFilters, setSearchFilters }),
    [allHomes, homes, searchFilters]
  );

  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
}

export function useHome() {
  return useContext(HomeContext);
}
