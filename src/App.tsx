import { Route, Routes } from "react-router-dom";

import { NotFound } from "@/components/NotFound";
import Home from "@/routes/index";
import Privacy from "@/routes/privacy";
import Support from "@/routes/support";
import Terms from "@/routes/terms";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/support" element={<Support />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
