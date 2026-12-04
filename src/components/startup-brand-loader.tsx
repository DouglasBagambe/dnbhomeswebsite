import { BrandMotion } from "./brand-loading";
import "./startup-brand-loader.css";

export function StartupBrandLoader() {
  return <div className="signature-startup" role="status" aria-label="Entering Homes">
    <BrandMotion startup />
  </div>;
}
