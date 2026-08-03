import { useState } from 'react';
import { FILTERS } from '../constants/filters';
export const useFilters = () => { const [filter, setFilter] = useState(FILTERS[0]); return { filter, setFilter }; };
