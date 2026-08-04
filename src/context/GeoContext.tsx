import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export interface CityInfo {
  name: string;
  inCity: string;
  factoryAddress: string;
  phone: string;
  deliveryTime: string;
}

export const CITIES_DATA: Record<string, CityInfo> = {
  'Москва': {
    name: 'Москва',
    inCity: 'в Москве',
    factoryAddress: 'г. Москва, ул. Складская, д. 6 (Швейный цех №1)',
    phone: '+7 (495) 120-88-95',
    deliveryTime: '2 часа'
  },
  'Санкт-Петербург': {
    name: 'Санкт-Петербург',
    inCity: 'в Санкт-Петербурге',
    factoryAddress: 'г. Санкт-Петербург, Лиговский пр-т, д. 140',
    phone: '+7 (812) 640-92-10',
    deliveryTime: '3 часа'
  },
  'Казань': {
    name: 'Казань',
    inCity: 'в Казани',
    factoryAddress: 'г. Казань, ул. Сары Садыковой, д. 59 (Швейный цех №2)',
    phone: '+7 (843) 210-44-12',
    deliveryTime: '2 часа'
  },
  'Екатеринбург': {
    name: 'Екатеринбург',
    inCity: 'в Екатеринбурге',
    factoryAddress: 'г. Екатеринбург, ул. Малышева, д. 51',
    phone: '+7 (343) 380-11-45',
    deliveryTime: '4 часа'
  },
  'Новосибирск': {
    name: 'Новосибирск',
    inCity: 'в Новосибирске',
    factoryAddress: 'г. Новосибирск, Красный проспект, д. 82',
    phone: '+7 (383) 290-77-80',
    deliveryTime: '4 часа'
  },
  'Краснодар': {
    name: 'Краснодар',
    inCity: 'в Краснодаре',
    factoryAddress: 'г. Краснодар, ул. Красная, д. 176',
    phone: '+7 (861) 205-33-90',
    deliveryTime: '3 часа'
  }
};

interface GeoContextType {
  currentCity: CityInfo;
  setCityByName: (cityName: string) => void;
}

const GeoContext = createContext<GeoContextType | undefined>(undefined);

export const GeoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentCity, setCurrentCity] = useState<CityInfo>(CITIES_DATA['Москва']);

  const setCityByName = (cityName: string) => {
    if (CITIES_DATA[cityName]) {
      setCurrentCity(CITIES_DATA[cityName]);
    }
  };

  return (
    <GeoContext.Provider value={{ currentCity, setCityByName }}>
      {children}
    </GeoContext.Provider>
  );
};

export const useGeo = () => {
  const context = useContext(GeoContext);
  if (!context) {
    throw new Error('useGeo must be used within a GeoProvider');
  }
  return context;
};
