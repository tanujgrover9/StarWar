export interface Person {
  gender: string;
  name: string;
  height: string; 
  mass: string; 
  birth_year: string;
  homeworld: string; 
  films: string[];
  species: string[]; 
  url: string;
  created: string;
}

export interface Planet {
  name: string;
  terrain: string;
  climate: string;
  population: string;
  url: string;
}