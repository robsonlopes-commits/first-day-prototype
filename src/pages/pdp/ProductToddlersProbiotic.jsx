import ProductLegacy from '../ProductLegacy.jsx';
import { TODDLERS_PROBIOTIC_PAGE } from '../../data/pdp/toddlersProbiotic.js';

// /products/toddlers-3-in-1-probiotic
export default function ProductToddlersProbiotic() {
  return <ProductLegacy page={TODDLERS_PROBIOTIC_PAGE} addOnDialog />;
}
