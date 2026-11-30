import ProductNew from '../ProductNew.jsx';
import { TODDLERS_MULTI_PAGE } from '../../data/pdp/toddlersMultivitamin.js';

// /products/the-no-junk-toddlers-multivitamin
export default function ProductToddlersMultivitamin() {
  return <ProductNew page={TODDLERS_MULTI_PAGE} addOnDialog />;
}
